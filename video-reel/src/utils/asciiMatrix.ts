export type EconomicsLayerId = 'cogs' | 'ops' | 'ecosystem' | 'brandTax';

export interface AsciiCell {
  index: number;
  col: number;
  row: number;
  nx: number;
  ny: number;
  char: string;
  layer: EconomicsLayerId;
  color: string;
  baseOpacity: number;
  phase: number;
  edgeFactor: number;
  scatterX: number;
  scatterY: number;
  scatterAngle: number;
  scatterRadius: number;
}

export const GRID_COLS = 74;
export const GRID_ROWS = 55;
export const TOTAL_CELLS = GRID_COLS * GRID_ROWS; // 4,070 cells

export const CORE_GLYPHS = ['$', '%', '₹', '+', '18%', '62%', '26%', '#', '@'];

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

function sdfApple(x: number, y: number): number {
  const py = y - 0.06;
  const topLeft = sdCircle(x, py, -0.21, -0.13, 0.34);
  const topRight = sdCircle(x, py, 0.21, -0.13, 0.34);
  const botLeft = sdCircle(x, py, -0.17, 0.34, 0.24);
  const botRight = sdCircle(x, py, 0.17, 0.34, 0.24);
  const taperWidth = 0.48 - 0.11 * Math.max(-0.2, py);
  const midBridge = sdBox(x, py - 0.08, taperWidth, 0.28);

  let body = Math.min(topLeft, topRight, botLeft, botRight, midBridge);
  const topCleft = sdCircle(x, py, 0, -0.50, 0.17);
  const botCleft = sdCircle(x, py, 0, 0.65, 0.16);
  body = Math.max(body, -topCleft, -botCleft);

  const bite = sdCircle(x, py, 0.59, -0.02, 0.265);
  body = Math.max(body, -bite);

  const leaf = sdEllipseRotated(x, py, 0.10, -0.60, 0.19, 0.085, -0.72) * 0.14;
  return Math.min(body, leaf);
}

const LAYER_COLORS: Record<EconomicsLayerId, string> = {
  cogs: '#F4EBDD',
  ops: '#e75131',
  ecosystem: '#67e8f9',
  brandTax: '#F5C542',
};

const LAYER_TOKENS: Record<EconomicsLayerId, string[]> = {
  cogs: ['$', '#', '28%', '₹', '+', '18%'],
  ops: ['%', '15%', '@', '+', '$', '26%'],
  ecosystem: ['@', '22%', '+', '$', '#', '%'],
  brandTax: ['$', '35%', '@', '#', '%', '₹', '62%'],
};

export function buildAppleBrandAsciiMatrix(): AsciiCell[] {
  const cells: AsciiCell[] = [];
  const activeIndices: { index: number; ySort: number }[] = [];

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const index = row * GRID_COLS + col;
      const nx = ((col + 0.5) / GRID_COLS - 0.5) * 2.05;
      const ny = ((row + 0.5) / GRID_ROWS - 0.5) * 2.0;

      const sdf = sdfApple(nx, ny);
      const isSilhouette = sdf <= 0;

      if (isSilhouette) {
        activeIndices.push({
          index,
          ySort: 1 - (ny + 1) / 2 + nx * 0.06,
        });
      }

      const r1 = hash2d(col, row, 7);
      const r2 = hash2d(col, row, 17);
      const angle = r1 * Math.PI * 2;
      const radius = 0.35 + r2 * 0.85;

      cells.push({
        index,
        col,
        row,
        nx,
        ny,
        char: CORE_GLYPHS[(col * 7 + row * 13) % CORE_GLYPHS.length][0],
        layer: 'brandTax',
        color: '#253b63',
        baseOpacity: isSilhouette ? 0.96 : 0.10,
        phase: hash2d(col, row, 3) * Math.PI * 2,
        edgeFactor: isSilhouette ? Math.max(0, 1 - Math.abs(sdf) / 0.12) : 0,
        scatterX: Math.cos(angle) * radius,
        scatterY: Math.sin(angle) * radius,
        scatterAngle: angle,
        scatterRadius: radius,
      });
    }
  }

  activeIndices.sort((a, b) => a.ySort - b.ySort);
  const totalActive = activeIndices.length;
  const cogsCutoff = Math.round(0.28 * totalActive);
  const opsCutoff = cogsCutoff + Math.round(0.15 * totalActive);
  const ecoCutoff = opsCutoff + Math.round(0.22 * totalActive);

  for (let i = 0; i < totalActive; i++) {
    const cell = cells[activeIndices[i].index];
    let layerId: EconomicsLayerId = 'brandTax';
    if (i < cogsCutoff) layerId = 'cogs';
    else if (i < opsCutoff) layerId = 'ops';
    else if (i < ecoCutoff) layerId = 'ecosystem';

    const r = hash2d(cell.col, cell.row, 11);
    const pool = r < 0.36 ? CORE_GLYPHS : LAYER_TOKENS[layerId];
    const token = pool[Math.floor(hash2d(cell.col, cell.row, 19) * pool.length)];

    cell.layer = layerId;
    cell.color = LAYER_COLORS[layerId];
    cell.char = token.length > 1 && hash2d(cell.col, cell.row, 29) > 0.2 ? token[0] : token;
    cell.baseOpacity = 0.88 + cell.edgeFactor * 0.12;
  }

  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    if (cell.baseOpacity < 0.25) {
      const r = hash2d(cell.col, cell.row, 41);
      cell.char = r > 0.68 ? '+' : r > 0.36 ? '$' : '%';
      cell.color = '#2b436e';
      cell.baseOpacity = 0.10 + r * 0.08;
    }
  }

  return cells;
}
