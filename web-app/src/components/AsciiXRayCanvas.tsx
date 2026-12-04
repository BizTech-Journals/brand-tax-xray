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

const CYCLE_POOL = ['$', '%', '₹', '+', '#', '@', '18%', '62%', '26%'];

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
  const ripplesRef = useRef<RipplePulse[]>([]);
  const lastHoverLayerRef = useRef<EconomicsLayerId | null>(null);
  const [floatingCard, setFloatingCard] = useState<{
    x: number;
    y: number;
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
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(320, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const render = (now: number) => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Clean radial midnight backdrop glow behind logo
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        12,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.52
      );
      bgGrad.addColorStop(0, 'rgba(245, 197, 66, 0.11)');
      bgGrad.addColorStop(0.55, 'rgba(33, 40, 69, 0.35)');
      bgGrad.addColorStop(1, 'rgba(20, 35, 61, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Prune expired touch/click ripples
      ripplesRef.current = ripplesRef.current.filter((rp) => now - rp.bornAt < 1400);

      const padX = width * 0.06;
      const padY = height * 0.06;
      const drawW = width - padX * 2;
      const drawH = height - padY * 2;
      const cellW = drawW / GRID_COLS;
      const cellH = drawH / GRID_ROWS;
      const baseFontSize = Math.max(7, Math.min(cellW * 1.16, cellH * 0.94));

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

        let x = padX + (cell.col + 0.5) * cellW;
        let y = padY + (cell.row + 0.5) * cellH;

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
          const push = proximity * proximity * (pointerRef.current.active ? 16 : 5) * (0.5 + 0.5 * wave);
          const angle = Math.atan2(dy, dx);
          x += Math.cos(angle) * push;
          y += Math.sin(angle) * push;
          scaleBoost += proximity * (pointerRef.current.active ? 0.58 : 0.22);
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
            x += Math.cos(ang) * band * 14;
            y += Math.sin(ang) * band * 14;
            scaleBoost += band * 0.45;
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
    const rx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    pointerRef.current = { x: rx, y: ry, active: true };

    if (spawnRing) {
      ripplesRef.current.push({ x: rx, y: ry, bornAt: performance.now() });
    }

    // Find closest silhouette cell to reveal floating unit-economics card
    const padRatio = 0.06;
    const gridCol = Math.round(((rx - padRatio) / (1 - padRatio * 2)) * GRID_COLS - 0.5);
    const gridRow = Math.round(((ry - padRatio) / (1 - padRatio * 2)) * GRID_ROWS - 0.5);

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
      setFloatingCard({
        x: Math.max(18, Math.min(82, rx * 100)),
        y: Math.max(16, Math.min(78, ry * 100)),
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
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3.6] sm:aspect-[16/11] rounded-2xl border border-[#F5C542]/25 bg-[#0e192d]/90 shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden touch-none select-none cursor-crosshair"
      onPointerDown={(e) => {
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        updatePointerFromClient(e.clientX, e.clientY, true);
      }}
      onPointerMove={(e) => updatePointerFromClient(e.clientX, e.clientY, false)}
      onPointerLeave={clearPointer}
      onPointerUp={clearPointer}
      onPointerCancel={clearPointer}
    >
      {/* Top terminal bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 rounded-full bg-[#14233D]/85 border border-white/10 px-3 py-1 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#589358] animate-pulse" />
          <span className="font-mono-code text-[11px] tracking-wide text-[#F4EBDD]/90">
            LIVE MATRIX · {TOTAL_CELLS.toLocaleString()} CELLS
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#14233D]/85 border border-[#F5C542]/25 px-3 py-1 backdrop-blur-md">
          <span className="font-mono-code text-[11px] text-[#F5C542]">
            DRAG / HOVER TO X-RAY
          </span>
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Floating Unit-Economics X-Ray Card */}
      {floatingCard && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[125%] w-56 rounded-xl border bg-[#14233D]/95 p-3 shadow-2xl backdrop-blur-md transition-transform duration-75"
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
            <span className="font-mono-code text-xs font-bold text-[#F4EBDD]">
              {floatingCard.layer.percent}% · {floatingCard.layer.amount}
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-[#F4EBDD]/85">
            {floatingCard.layer.description}
          </p>
        </div>
      )}

      {/* Bottom HUD telemetry */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="rounded-lg bg-[#14233D]/90 border border-[#F5C542]/20 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono-code text-[10px] sm:text-xs font-semibold tracking-wider text-[#F5C542] animate-hud-pulse">
            {study.formulaNote}
          </span>
        </div>
        <span className="font-mono-code text-[10px] text-[#F4EBDD]/60 bg-[#14233D]/75 px-2.5 py-1 rounded-md">
          {study.brand.toUpperCase()} // {study.product.toUpperCase()}
        </span>
      </div>
    </div>
  );
};
