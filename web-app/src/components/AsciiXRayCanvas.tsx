import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BRAND_CASE_STUDIES,
  BrandId,
  EconomicsLayer,
  EconomicsLayerId,
} from '../data/brandEconomics';
import {
  AsciiCell,
  buildBrandAsciiMatrix,
  GRID_COLS,
  GRID_ROWS,
  TOTAL_CELLS,
} from '../utils/asciiMatrix';

interface AsciiXRayCanvasProps {
  brandId: BrandId;
  highlightedLayer: EconomicsLayerId | null;
  onActiveLayerHover: (layer: EconomicsLayer | null) => void;
}

interface RipplePulse {
  x: number;
  y: number;
  bornAt: number;
}

interface GridLayout {
  width: number;
  height: number;
  originX: number;
  originY: number;
  drawW: number;
  drawH: number;
}

const CYCLE_POOL = ['$', '%', '₹', '+', '#', '@', '18%', '62%', '26%'];
const MATRIX_ASPECT = 1.32;

function computeGridLayout(width: number, height: number): GridLayout {
  const padX = Math.max(8, width * (width < 520 ? 0.03 : 0.05));
  const padY = Math.max(6, height * (width < 520 ? 0.035 : 0.05));
  const availW = Math.max(1, width - padX * 2);
  const availH = Math.max(1, height - padY * 2);

  let drawW = availW;
  let drawH = drawW / MATRIX_ASPECT;
  if (drawH > availH) {
    drawH = availH;
    drawW = drawH * MATRIX_ASPECT;
  }

  return {
    width,
    height,
    originX: (width - drawW) * 0.5,
    originY: (height - drawH) * 0.5,
    drawW,
    drawH,
  };
}

export const AsciiXRayCanvas: React.FC<AsciiXRayCanvasProps> = ({
  brandId,
  highlightedLayer,
  onActiveLayerHover,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const matrix = useMemo<AsciiCell[]>(() => buildBrandAsciiMatrix(brandId), [brandId]);
  const study = BRAND_CASE_STUDIES[brandId];

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const layoutRef = useRef<GridLayout>({
    width: 340,
    height: 260,
    originX: 10,
    originY: 10,
    drawW: 320,
    drawH: 240,
  });
  const ripplesRef = useRef<RipplePulse[]>([]);
  const lastHoverLayerRef = useRef<EconomicsLayerId | null>(null);
  const [floatingCard, setFloatingCard] = useState<{
    x: number;
    y: number;
    flipBelow: boolean;
    layer: EconomicsLayer;
  } | null>(null);

  // Trigger a welcome ripple when switching brands
  useEffect(() => {
    ripplesRef.current.push({ x: 0.5, y: 0.48, bornAt: performance.now() });
    setFloatingCard(null);
  }, [brandId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layoutRef.current = computeGridLayout(w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const render = (now: number) => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (width < 2 || height < 2) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const layout = computeGridLayout(width, height);
      layoutRef.current = layout;

      ctx.clearRect(0, 0, width, height);

      // Clean radial midnight backdrop glow behind logo
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        10,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.52
      );
      bgGrad.addColorStop(0, 'rgba(245, 197, 66, 0.11)');
      bgGrad.addColorStop(0.55, 'rgba(33, 40, 69, 0.35)');
      bgGrad.addColorStop(1, 'rgba(20, 35, 61, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Prune expired touch/click ripples
      ripplesRef.current = ripplesRef.current.filter((rp) => now - rp.bornAt < 1400);

      const { originX, originY, drawW, drawH } = layout;
      const cellW = drawW / GRID_COLS;
      const cellH = drawH / GRID_ROWS;
      const baseFontSize = Math.max(3.8, Math.min(cellW * 1.15, cellH * 0.92));

      // Ambient idle auto-wave when pointer isn't active
      const autoX = 0.5 + Math.cos(now * 0.0008) * 0.24;
      const autoY = 0.48 + Math.sin(now * 0.0011) * 0.18;

      const px = pointerRef.current.active ? pointerRef.current.x : autoX;
      const py = pointerRef.current.active ? pointerRef.current.y : autoY;
      const ptrPxX = px * width;
      const ptrPxY = py * height;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < matrix.length; i++) {
        const cell = matrix[i];
        const isSilhouette = cell.baseOpacity > 0.25;

        let x = originX + (cell.col + 0.5) * cellW;
        let y = originY + (cell.row + 0.5) * cellH;

        const dx = x - ptrPxX;
        const dy = y - ptrPxY;
        const dist = Math.hypot(dx, dy);

        // Live radial physics ripple wave
        const rippleRadius = Math.min(width, height) * (pointerRef.current.active ? 0.28 : 0.18);
        let scaleBoost = 1;
        let glowBoost = 0;

        if (dist < rippleRadius) {
          const proximity = 1 - dist / rippleRadius;
          const wave = Math.sin(dist * 0.085 - now * 0.011);
          const push = proximity * proximity * (pointerRef.current.active ? 14 : 4) * (0.5 + 0.5 * wave);
          const angle = Math.atan2(dy, dx);
          x += Math.cos(angle) * push;
          y += Math.sin(angle) * push;
          scaleBoost += proximity * (pointerRef.current.active ? 0.52 : 0.2);
          glowBoost = proximity;
        }

        // Expanding click/tap ring impulses
        for (let r = 0; r < ripplesRef.current.length; r++) {
          const rp = ripplesRef.current[r];
          const age = (now - rp.bornAt) / 1000;
          const ringR = age * Math.max(width, height) * 0.65;
          const rx = rp.x * width;
          const ry = rp.y * height;
          const rDist = Math.hypot(x - rx, y - ry);
          const band = Math.exp(-Math.pow((rDist - ringR) / 28, 2)) * (1 - age / 1.4);
          if (band > 0.02) {
            const ang = Math.atan2(y - ry, x - rx);
            x += Math.cos(ang) * band * 12;
            y += Math.sin(ang) * band * 12;
            scaleBoost += band * 0.42;
            glowBoost = Math.max(glowBoost, band);
          }
        }

        // Layer dimming if user isolated a specific economics layer
        let opacity = cell.baseOpacity;
        if (isSilhouette) {
          const shimmer = 0.88 + 0.12 * Math.sin(now * 0.0032 + cell.phase);
          opacity *= shimmer;
          if (highlightedLayer && cell.layer !== highlightedLayer) {
            opacity *= 0.22;
          }
        }

        // Subtle character cycling shimmer on active cells
        let displayChar = cell.char;
        if (isSilhouette && glowBoost > 0.45) {
          const idx = Math.floor((now * 0.012 + cell.col + cell.row) % CYCLE_POOL.length);
          displayChar = CYCLE_POOL[idx][0];
        } else if (displayChar.length > 1) {
          displayChar = displayChar[0];
        }

        const fontSize = baseFontSize * scaleBoost;
        ctx.font = `${isSilhouette ? 700 : 500} ${fontSize.toFixed(1)}px "JetBrains Mono", monospace`;

        if (isSilhouette && glowBoost > 0.35) {
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = Math.min(1, opacity + glowBoost * 0.4);
        } else {
          ctx.fillStyle = cell.color;
          ctx.globalAlpha = Math.min(1, opacity + glowBoost * 0.25);
        }

        ctx.fillText(displayChar, x, y);
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationFrameId);
      ro.disconnect();
    };
  }, [matrix, highlightedLayer]);

  const updatePointerFromClient = (clientX: number, clientY: number, spawnRing = false) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const rx = Math.max(0, Math.min(1, localX / rect.width));
    const ry = Math.max(0, Math.min(1, localY / rect.height));

    pointerRef.current = { x: rx, y: ry, active: true };

    if (spawnRing) {
      ripplesRef.current.push({ x: rx, y: ry, bornAt: performance.now() });
    }

    const { originX, originY, drawW, drawH } = layoutRef.current;
    const gridCol = Math.round(((localX - originX) / drawW) * GRID_COLS - 0.5);
    const gridRow = Math.round(((localY - originY) / drawH) * GRID_ROWS - 0.5);

    let matchedCell: AsciiCell | null = null;
    for (let dr = -2; dr <= 2 && !matchedCell; dr++) {
      for (let dc = -2; dc <= 2 && !matchedCell; dc++) {
        const c = gridCol + dc;
        const r = gridRow + dr;
        if (c >= 0 && c < GRID_COLS && r >= 0 && r < GRID_ROWS) {
          const candidate = matrix[r * GRID_COLS + c];
          if (candidate && candidate.baseOpacity > 0.25) {
            matchedCell = candidate;
          }
        }
      }
    }

    if (matchedCell) {
      const layer = study.layers[matchedCell.layer];
      if (lastHoverLayerRef.current !== layer.id) {
        lastHoverLayerRef.current = layer.id;
        onActiveLayerHover(layer);
      }
      const clampedY = Math.max(12, Math.min(86, ry * 100));
      setFloatingCard({
        x: Math.max(28, Math.min(72, rx * 100)),
        y: clampedY,
        flipBelow: clampedY < 42,
        layer,
      });
    }
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
    lastHoverLayerRef.current = null;
    onActiveLayerHover(null);
    setFloatingCard(null);
  };

  return (
    <div className="w-full max-w-full rounded-2xl border border-[#F5C542]/25 bg-[#0e192d]/90 shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col">
      {/* Top terminal bar (non-overlapping in-flow header so full matrix stays untruncated on mobile) */}
      <div className="px-2.5 sm:px-3 pt-2.5 sm:pt-3 pb-1 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#14233D]/90 border border-white/10 px-2 sm:px-3 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#589358] animate-pulse shrink-0" />
          <span className="font-mono-code text-[9.5px] sm:text-[11px] tracking-wide text-[#F4EBDD]/90 whitespace-nowrap">
            LIVE MATRIX · {TOTAL_CELLS.toLocaleString()} CELLS
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-[#14233D]/90 border border-[#F5C542]/25 px-2 sm:px-3 py-1 backdrop-blur-md">
          <span className="font-mono-code text-[9.5px] sm:text-[11px] text-[#F5C542] whitespace-nowrap">
            <span className="sm:hidden">TAP / DRAG X-RAY</span>
            <span className="hidden sm:inline">DRAG / HOVER TO X-RAY</span>
          </span>
        </div>
      </div>

      {/* Aspect-locked Live Matrix Stage */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3.1] sm:aspect-[16/10.5] overflow-hidden touch-none select-none cursor-crosshair"
        onPointerDown={(e) => {
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          updatePointerFromClient(e.clientX, e.clientY, true);
        }}
        onPointerMove={(e) => updatePointerFromClient(e.clientX, e.clientY, false)}
        onPointerLeave={clearPointer}
        onPointerUp={clearPointer}
        onPointerCancel={clearPointer}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Floating Unit-Economics X-Ray Card */}
        {floatingCard && (
          <div
            className={`pointer-events-none absolute z-20 -translate-x-1/2 w-48 sm:w-56 rounded-xl border bg-[#14233D]/95 p-2.5 sm:p-3 shadow-2xl backdrop-blur-md transition-transform duration-75 ${
              floatingCard.flipBelow ? 'translate-y-[18%]' : '-translate-y-[118%]'
            }`}
            style={{
              left: `${floatingCard.x}%`,
              top: `${floatingCard.y}%`,
              borderColor: floatingCard.layer.color,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono-code text-[10px] font-bold uppercase tracking-wider"
                style={{ color: floatingCard.layer.color }}
              >
                {floatingCard.layer.shortLabel}
              </span>
              <span className="font-mono-code text-[11px] sm:text-xs font-bold text-[#F4EBDD]">
                {floatingCard.layer.percent}% · {floatingCard.layer.amount}
              </span>
            </div>
            <p className="mt-1 text-[10px] sm:text-[11px] leading-snug text-[#F4EBDD]/85">
              {floatingCard.layer.description}
            </p>
          </div>
        )}
      </div>

      {/* Bottom HUD telemetry (cleanly wraps on small screens without covering logo or forcing horizontal scroll) */}
      <div className="px-3 pb-3 pt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 bg-[#0b1426]/60 pointer-events-none">
        <div className="max-w-full rounded-lg bg-[#14233D]/90 border border-[#F5C542]/20 px-2.5 sm:px-3 py-1.5">
          <span className="block font-mono-code text-[10px] sm:text-xs font-semibold tracking-wide text-[#F5C542] animate-hud-pulse whitespace-normal break-words">
            {study.formulaNote}
          </span>
        </div>
        <span className="font-mono-code text-[10px] text-[#F4EBDD]/65 bg-[#14233D]/75 px-2.5 py-1 rounded-md shrink-0">
          {study.brand.toUpperCase()} // {study.product.toUpperCase()}
        </span>
      </div>
    </div>
  );
};
