import { BRAND_CASE_STUDIES, BrandId, EconomicsLayerId } from '../data/brandEconomics';

export interface AsciiCell {
  index: number;
  col: number;
  row: number;
  nx: number; // normalized [-1, 1]
  ny: number; // normalized [-1, 1]
  char: string;
  layer: EconomicsLayerId;
  color: string;
  baseOpacity: number;
  phase: number;
  edgeFactor: number; // 1 near silhouette edge, 0 deep inside
}

export const GRID_COLS = 74;
export const GRID_ROWS = 55;
export const TOTAL_CELLS = GRID_COLS * GRID_ROWS; // 4,070 deterministic matrix cells

const CORE_GLYPHS = ['$', '%', '₹', '+', '18%', '62%', '26%', '#', '@'];

function hash2d(col: number, row: number, seed: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function sdCircle(px: number, py: number, cx: number, cy: number, r: number): number {
  return Math.hypot(px - cx, py - cy) - r;
}

function sdBox(px: number, py: number, bx: number, by: number): number {
  const dx = Math.abs(px) - bx;
  const dy = Math.abs(py) - by;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
}

function sdEllipseRotated(
  px: number,
  py: number,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  angleRad: number
): number {
  const dx = px - cx;
  const dy = py - cy;
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const ux = dx * c + dy * s;
  const uy = -dx * s + dy * c;
  return Math.hypot(ux / rx, uy / ry) - 1;
}

function sdSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  radius: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h) - radius;
}

/**
 * Signed distance for iconic Apple bitten-apple silhouette.
 * Negative = inside silhouette.
 */
function sdfApple(x: number, y: number): number {
  // Slight vertical shift to center leaf + body cleanly
  const py = y - 0.06;

  // Upper twin lobes
  const topLeft = sdCircle(x, py, -0.21, -0.13, 0.34);
  const topRight = sdCircle(x, py, 0.21, -0.13, 0.34);

  // Lower twin lobes
  const botLeft = sdCircle(x, py, -0.17, 0.34, 0.24);
  const botRight = sdCircle(x, py, 0.17, 0.34, 0.24);

  // Mid-body bridge (tapers slightly downwards)
  const taperWidth = 0.48 - 0.11 * Math.max(-0.2, py);
  const midBridge = sdBox(x, py - 0.08, taperWidth, 0.28);

  // Combine main body
  let body = Math.min(topLeft, topRight, botLeft, botRight, midBridge);

  // Carve subtle top & bottom apple clefts
  const topCleft = sdCircle(x, py, 0, -0.50, 0.17);
  const botCleft = sdCircle(x, py, 0, 0.65, 0.16);
  body = Math.max(body, -topCleft, -botCleft);

  // Iconic right-side circular bite
  const bite = sdCircle(x, py, 0.59, -0.02, 0.265);
  body = Math.max(body, -bite);

  // Tilted detached leaf at top right
  const leaf = sdEllipseRotated(x, py, 0.10, -0.60, 0.19, 0.085, -0.72) * 0.14;

  return Math.min(body, leaf);
}

/**
 * Signed distance for Starbucks Venti cup + lid + sleeve + steam.
 */
function sdfStarbucks(x: number, y: number): number {
  // Tapered cup body: y in [-0.28, 0.72]
  const cupNormY = (y + 0.28) / 1.0;
  const halfWidth = 0.42 - 0.13 * Math.max(0, Math.min(1, cupNormY));
  const cupBody = sdBox(x, y - 0.22, halfWidth, 0.48);

  // Flat/domed lid rim at y = -0.31
  const lidRim = sdBox(x, y + 0.30, 0.47, 0.065);
  const lidTop = sdBox(x, y + 0.39, 0.40, 0.045);

  // Straw / sip spout
  const straw = sdSegment(x, y, 0.16, -0.42, 0.26, -0.72, 0.04);

  // Rising steam curl on left
  const steam1 = sdSegment(x, y, -0.18, -0.50, -0.25, -0.68, 0.028);
  const steam2 = sdSegment(x, y, -0.02, -0.54, 0.03, -0.74, 0.028);

  const solidCup = Math.min(cupBody, lidRim, lidTop, straw, steam1, steam2);

  // Carve inner siren ring subtle relief inside sleeve so cup emblem reads crisply
  const outerRing = Math.abs(sdCircle(x, y, 0, 0.20, 0.20)) - 0.022;
  const innerRing = sdCircle(x, y, 0, 0.20, 0.12);
  if (y > -0.03 && y < 0.43) {
    // Hollow ring groove between sleeve and siren crest
    const ringCut = Math.max(outerRing, -innerRing);
    if (ringCut < 0 && sdCircle(x, y, 0, 0.20, 0.175) > 0) {
      return 0.03;
    }
  }

  return solidCup;
}

/**
 * Signed distance for Rolex Coronet Crown + Submariner Diver Bezel.
 */
function sdfRolex(x: number, y: number): number {
  // Lower diver bezel ring centered at (0, 0.26)
  const bezelOuter = sdCircle(x, y, 0, 0.26, 0.46);
  const bezelInner = sdCircle(x, y, 0, 0.26, 0.24);
  const bezelRing = Math.max(bezelOuter, -bezelInner);

  // Watch dial hands inside bezel
  const hourHand = sdSegment(x, y, 0, 0.26, -0.13, 0.15, 0.025);
  const minHand = sdSegment(x, y, 0, 0.26, 0.16, 0.12, 0.022);
  const centerPin = sdCircle(x, y, 0, 0.26, 0.045);

  // Iconic 5-point Rolex Coronet crown floating above bezel (y: -0.70 .. -0.22)
  const crownBase = sdEllipseRotated(x, y, 0, -0.26, 0.29, 0.065, 0) * 0.11;
  const spike1 = sdSegment(x, y, -0.23, -0.28, -0.35, -0.56, 0.032);
  const spike2 = sdSegment(x, y, -0.12, -0.29, -0.19, -0.64, 0.032);
  const spike3 = sdSegment(x, y, 0.0, -0.30, 0.0, -0.69, 0.034);
  const spike4 = sdSegment(x, y, 0.12, -0.29, 0.19, -0.64, 0.032);
  const spike5 = sdSegment(x, y, 0.23, -0.28, 0.35, -0.56, 0.032);

  // Crown pearl tips
  const tip1 = sdCircle(x, y, -0.36, -0.58, 0.055);
  const tip2 = sdCircle(x, y, -0.19, -0.66, 0.055);
  const tip3 = sdCircle(x, y, 0.0, -0.71, 0.06);
  const tip4 = sdCircle(x, y, 0.19, -0.66, 0.055);
  const tip5 = sdCircle(x, y, 0.36, -0.58, 0.055);

  return Math.min(
    bezelRing,
    hourHand,
    minHand,
    centerPin,
    crownBase,
    spike1,
    spike2,
    spike3,
    spike4,
    spike5,
    tip1,
    tip2,
    tip3,
    tip4,
    tip5
  );
}

export function evaluateBrandSdf(brandId: BrandId, nx: number, ny: number): number {
  switch (brandId) {
    case 'apple':
      return sdfApple(nx, ny);
    case 'starbucks':
      return sdfStarbucks(nx, ny);
    case 'rolex':
      return sdfRolex(nx, ny);
  }
}

/**
 * Generates a deterministic 4,070-cell (74x55) matrix where silhouette cells
 * are proportionally partitioned into COGS, Ops/Craft, and Brand Tax layers.
 */
export function buildBrandAsciiMatrix(brandId: BrandId): AsciiCell[] {
  const study = BRAND_CASE_STUDIES[brandId];
  const cells: AsciiCell[] = [];
  const activeIndices: { index: number; ySort: number; sdf: number }[] = [];

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const index = row * GRID_COLS + col;
      // Aspect-corrected normalized coordinates: char cell ~ 0.62 aspect ratio
      const nx = ((col + 0.5) / GRID_COLS - 0.5) * 2.05;
      const ny = ((row + 0.5) / GRID_ROWS - 0.5) * 2.0;

      const sdf = evaluateBrandSdf(brandId, nx, ny);
      const isSilhouette = sdf <= 0;

      if (isSilhouette) {
        activeIndices.push({
          index,
          // Sort bottom-to-top + subtle diagonal for clean stratified layers
          ySort: 1 - (ny + 1) / 2 + nx * 0.06,
          sdf,
        });
      }

      cells.push({
        index,
        col,
        row,
        nx,
        ny,
        char: CORE_GLYPHS[(col * 7 + row * 13) % CORE_GLYPHS.length],
        layer: 'brandTax',
        color: '#1e3358',
        baseOpacity: isSilhouette ? 0.96 : 0.08,
        phase: hash2d(col, row, 3) * Math.PI * 2,
        edgeFactor: isSilhouette ? Math.max(0, 1 - Math.abs(sdf) / 0.12) : 0,
      });
    }
  }

  // Sort active silhouette cells bottom-to-top so COGS sits at the foundation,
  // R&D/Ops sits in the middle, and Brand Tax crowns the top proportionally.
  activeIndices.sort((a, b) => a.ySort - b.ySort);

  const totalActive = activeIndices.length;
  const cogsCutoff = Math.round((study.layers.cogs.percent / 100) * totalActive);
  const opsCutoff = cogsCutoff + Math.round((study.layers.ops.percent / 100) * totalActive);
  const ecoCutoff = opsCutoff + Math.round((study.layers.ecosystem.percent / 100) * totalActive);

  for (let i = 0; i < totalActive; i++) {
    const item = activeIndices[i];
    const cell = cells[item.index];

    let layerId: EconomicsLayerId = 'brandTax';
    if (i < cogsCutoff) {
      layerId = 'cogs';
    } else if (i < opsCutoff) {
      layerId = 'ops';
    } else if (i < ecoCutoff) {
      layerId = 'ecosystem';
    }

    const layer = study.layers[layerId];
    const r = hash2d(cell.col, cell.row, 11);
    const tokenPool = r < 0.35 ? CORE_GLYPHS : layer.tokens;
    const rawToken = tokenPool[Math.floor(hash2d(cell.col, cell.row, 19) * tokenPool.length)];
    // Keep grid cells crisp single-character width on canvas, using single chars + occasional numeric micro-tags
    const char = rawToken.length > 1 && hash2d(cell.col, cell.row, 29) > 0.22 ? rawToken[0] : rawToken;

    cell.layer = layerId;
    cell.color = layer.color;
    cell.char = char;
    cell.baseOpacity = 0.86 + cell.edgeFactor * 0.14;
  }

  // Background ambient micro-telemetry grid (very subtle)
  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    if (cell.baseOpacity < 0.2) {
      const r = hash2d(cell.col, cell.row, 41);
      cell.char = r > 0.7 ? '+' : r > 0.4 ? '$' : '%';
      cell.color = '#2b436e';
      cell.baseOpacity = 0.11 + r * 0.08;
    }
  }

  return cells;
}

export function getSilhouetteCells(cells: AsciiCell[]): AsciiCell[] {
  return cells.filter((c) => c.baseOpacity > 0.25);
}
