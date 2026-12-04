import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  buildAppleBrandAsciiMatrix,
  CORE_GLYPHS,
  GRID_COLS,
  GRID_ROWS,
} from '../utils/asciiMatrix';

const SCREEN_W = 928;
const SCREEN_H = 556;

const BREAKDOWN_LAYERS = [
  { label: 'Hardware / COGS', pct: 28, amount: '$280', color: '#F4EBDD' },
  { label: 'R&D & Ops', pct: 15, amount: '$150', color: '#e75131' },
  { label: 'Ecosystem Lock-In', pct: 22, amount: '$220', color: '#67e8f9' },
  { label: 'Pure Brand Tax', pct: 35, amount: '$349', color: '#F5C542' },
];

export const Shot2LivingAscii: React.FC = () => {
  const frame = useCurrentFrame(); // local frame 0..461 (4.30s -> 19.70s)
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const matrix = useMemo(() => buildAppleBrandAsciiMatrix(), []);

  // Phase 1 (0..66): Swirl inward with Easing.out(Easing.cubic)
  const convergeProgress = interpolate(frame, [0, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Shift matrix smoothly left when 4-layer card appears beside it at frame 366 (16.50s)
  const logoShiftX = interpolate(frame, [366, 386], [0, -118], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Phase 3 (366..461): Authentic macOS cursor sweep across the shifted logo center
  const cursorActive = frame >= 360;
  const cursorT = interpolate(frame, [366, 461], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const cursorNormX =
    frame < 366
      ? interpolate(frame, [352, 366], [0.12, 0.24], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0.24 + cursorT * 0.34 + Math.sin(cursorT * Math.PI * 2) * 0.04;

  const cursorNormY =
    frame < 366
      ? interpolate(frame, [352, 366], [0.78, 0.56], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0.56 - Math.sin(cursorT * Math.PI * 1.35) * 0.17 + (cursorT - 0.5) * 0.08;

  const cursorOpacity = interpolate(frame, [352, 364], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const hudOpacity = interpolate(frame, [28, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Floating 4-layer pricing breakdown card & bottom CTA pill reveal at frame 366
  const cardSpring = spring({
    frame: Math.max(0, frame - 366),
    fps,
    config: { damping: 16, stiffness: 155, mass: 0.75 },
  });
  const cardOpacity = interpolate(frame, [366, 378], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardTranslateX = interpolate(cardSpring, [0, 1], [34, 0]);

  const bottomHudFade = interpolate(frame, [360, 372], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaPillOpacity = interpolate(frame, [372, 386], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaGlowPulse = 0.55 + 0.45 * Math.sin((frame - 366) * 0.22);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = 2;
    const w = SCREEN_W;
    const h = SCREEN_H - 42; // minus browser chrome
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Subtle deep navy backdrop & central radial glow centered behind logo
    const glowCenterX = w * 0.5 + logoShiftX;
    const bg = ctx.createRadialGradient(glowCenterX, h * 0.48, 20, glowCenterX, h * 0.48, w * 0.45);
    bg.addColorStop(0, 'rgba(245, 197, 66, 0.14)');
    bg.addColorStop(0.5, 'rgba(20, 35, 61, 0.72)');
    bg.addColorStop(1, '#091121');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const padX = w * 0.16;
    const padY = h * 0.08;
    const drawW = w - padX * 2;
    const drawH = h - padY * 2 - 34;
    const cellW = drawW / GRID_COLS;
    const cellH = drawH / GRID_ROWS;
    const baseFont = Math.min(cellW * 1.18, cellH * 0.96);

    const ptrX = cursorNormX * w;
    const ptrY = cursorNormY * h;
    const timeSec = frame / 30;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < matrix.length; i++) {
      const cell = matrix[i];
      const isSilhouette = cell.baseOpacity > 0.25;

      const targetX = padX + (cell.col + 0.5) * cellW + (isSilhouette ? logoShiftX : logoShiftX * 0.35);
      const targetY = padY + (cell.row + 0.5) * cellH;

      let x = targetX;
      let y = targetY;

      // Phase 1: Swirling inward lock-in (local frames 0..66)
      if (convergeProgress < 1) {
        const inv = 1 - convergeProgress;
        const swirlAngle = cell.scatterAngle + inv * (isSilhouette ? 3.2 : 1.6);
        const swirlDist = cell.scatterRadius * inv * (isSilhouette ? 390 : 210);
        x += Math.cos(swirlAngle) * swirlDist;
        y += Math.sin(swirlAngle) * swirlDist * 0.78;
      }

      // Phase 2: Living shimmer & luminance wave (local frames 66..366+)
      let waveGlow = 0;
      if (isSilhouette) {
        const sweepDiag = (cell.nx * 0.7 + cell.ny * 0.5) - ((timeSec * 0.95) % 3.2 - 1.6);
        waveGlow = Math.exp(-sweepDiag * sweepDiag * 6.5) * 0.45;
      }

      // Phase 3: Interactive radial physics ripple wave from macOS cursor (local frames 366..461)
      let scaleBoost = 1;
      let rippleGlow = 0;
      if (frame >= 364) {
        const dx = x - ptrX;
        const dy = y - ptrY;
        const dist = Math.hypot(dx, dy);
        const rippleRadius = 150;
        if (dist < rippleRadius) {
          const proximity = 1 - dist / rippleRadius;
          const ringWave = Math.sin(dist * 0.085 - timeSec * 14);
          const push = proximity * proximity * 19 * (0.55 + 0.45 * ringWave);
          const ang = Math.atan2(dy, dx);
          x += Math.cos(ang) * push;
          y += Math.sin(ang) * push;
          scaleBoost += proximity * 0.65;
          rippleGlow = proximity;
        }
      }

      let displayChar = cell.char;
      if (isSilhouette) {
        const shimmerBucket = Math.floor(timeSec * 6 + cell.phase * 2);
        if (rippleGlow > 0.36 || (waveGlow > 0.28 && (cell.col + cell.row + shimmerBucket) % 7 === 0)) {
          const idx = (cell.col * 3 + cell.row * 5 + shimmerBucket) % CORE_GLYPHS.length;
          displayChar = CORE_GLYPHS[idx][0];
        } else if (displayChar.length > 1) {
          displayChar = displayChar[0];
        }
      }

      const pulse = isSilhouette ? 0.86 + 0.14 * Math.sin(timeSec * 3.4 + cell.phase) : 1;
      const alpha = Math.min(
        1,
        cell.baseOpacity * pulse * (0.45 + 0.55 * convergeProgress) + waveGlow * 0.35 + rippleGlow * 0.45
      );

      ctx.font = `${isSilhouette ? 700 : 500} ${(baseFont * scaleBoost).toFixed(1)}px "JetBrains Mono", monospace`;
      if (isSilhouette && (rippleGlow > 0.42 || waveGlow > 0.38)) {
        ctx.fillStyle = '#FFFFFF';
      } else {
        ctx.fillStyle = cell.color;
      }
      ctx.globalAlpha = alpha;
      ctx.fillText(displayChar, x, y);
    }

    // Subtle concentric ripple ring indicator under cursor
    if (frame >= 366) {
      const ringR = 24 + ((frame - 366) % 24) * 5.2;
      const ringAlpha = Math.max(0, 1 - ((frame - 366) % 24) / 24) * 0.42;
      ctx.globalAlpha = ringAlpha;
      ctx.strokeStyle = '#F5C542';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ptrX, ptrY, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  }, [frame, matrix, convergeProgress, logoShiftX, cursorNormX, cursorNormY]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#091121',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Browser Top Chrome */}
      <div
        style={{
          height: 42,
          background: '#11192c',
          borderBottom: '1px solid rgba(255,255,255,0.09)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#e75131' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#F5C542' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#589358' }} />
        </div>

        {/* Address Bar */}
        <div
          style={{
            width: 440,
            height: 26,
            borderRadius: 7,
            background: '#0a1120',
            border: '1px solid rgba(245, 197, 66, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11.5,
            color: '#F4EBDD',
          }}
        >
          <span style={{ color: '#589358' }}>●</span>
          <span>http://localhost:5173</span>
          <span style={{ color: 'rgba(244,235,221,0.45)' }}>— Brand Tax X-Ray</span>
        </div>

        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10.5,
            fontWeight: 700,
            color: '#F5C542',
          }}
        >
          4,070 NODES
        </div>
      </div>

      {/* Viewport */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />

        {/* Top-left Brand Badge inside app */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 18,
            padding: '5px 12px',
            borderRadius: 999,
            background: 'rgba(20, 35, 61, 0.88)',
            border: '1px solid rgba(245, 197, 66, 0.35)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            fontWeight: 700,
            color: '#F5C542',
            opacity: hudOpacity,
          }}
        >
          BizTech Journals // Brand Tax X-Ray
        </div>

        {/* Top-right compact telemetry when 4-layer card is active */}
        {frame >= 366 && (
          <div
            style={{
              position: 'absolute',
              top: 14,
              right: 22,
              padding: '5px 12px',
              borderRadius: 999,
              background: 'rgba(14, 25, 45, 0.9)',
              border: '1px solid rgba(245, 197, 66, 0.32)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: 700,
              color: '#F4EBDD',
              opacity: cardOpacity,
            }}
          >
            RETAIL: <span style={{ color: '#FFFFFF' }}>$999</span> · BRAND TAX:{' '}
            <span style={{ color: '#F5C542' }}>57%</span>
          </div>
        )}

        {/* Sleek Floating 4-Layer Pricing Breakdown Card beside the logo (16.50s-19.70s) */}
        {frame >= 366 && (
          <div
            style={{
              position: 'absolute',
              right: 22,
              top: 74,
              width: 320,
              borderRadius: 16,
              background: 'rgba(14, 25, 45, 0.94)',
              border: '1.5px solid rgba(245, 197, 66, 0.42)',
              boxShadow: '0 22px 54px rgba(0, 0, 0, 0.72), 0 0 28px rgba(245, 197, 66, 0.14)',
              padding: '16px 18px',
              opacity: cardOpacity,
              transform: `translateX(${cardTranslateX}px)`,
              zIndex: 20,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
                paddingBottom: 8,
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  color: '#F5C542',
                }}
              >
                4-LAYER X-RAY SPLIT
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#F4EBDD',
                }}
              >
                $999 RETAIL
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {BREAKDOWN_LAYERS.map((item, idx) => {
                const barGrow = interpolate(frame, [370 + idx * 4, 392 + idx * 4], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });
                return (
                  <div key={item.label}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: 13,
                        fontWeight: 700,
                        marginBottom: 4,
                      }}
                    >
                      <span style={{ color: '#F4EBDD', display: 'flex', alignItems: 'center', gap: 7 }}>
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: item.color,
                            display: 'inline-block',
                          }}
                        />
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          color: item.color,
                          fontWeight: 800,
                        }}
                      >
                        {item.pct}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        width: '100%',
                        borderRadius: 999,
                        background: 'rgba(255,255,255,0.08)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${item.pct * barGrow}%`,
                          borderRadius: 999,
                          background: item.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom HUD Telemetry (0..366) */}
        {frame < 374 && (
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '7px 18px',
              borderRadius: 10,
              background: 'rgba(14, 25, 45, 0.92)',
              border: '1px solid rgba(245, 197, 66, 0.32)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: '#F4EBDD',
              whiteSpace: 'nowrap',
              opacity: hudOpacity * bottomHudFade,
            }}
          >
            RETAIL: <span style={{ color: '#FFFFFF' }}>$999</span> &nbsp;|&nbsp; COGS:{' '}
            <span style={{ color: '#F4EBDD' }}>28%</span> &nbsp;|&nbsp; BRAND TAX:{' '}
            <span style={{ color: '#F5C542' }}>57%</span>
          </div>
        )}

        {/* Highlighted Bottom Browser UI Pill (16.50s-19.70s) */}
        {frame >= 368 && (
          <div
            style={{
              position: 'absolute',
              bottom: 13,
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '7px 20px',
              borderRadius: 999,
              background: 'linear-gradient(90deg, rgba(245, 197, 66, 0.22) 0%, rgba(231, 81, 49, 0.18) 100%)',
              border: `1.5px solid rgba(245, 197, 66, ${0.55 + ctaGlowPulse * 0.4})`,
              boxShadow: `0 0 ${14 + ctaGlowPulse * 14}px rgba(245, 197, 66, 0.28)`,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.01em',
              color: '#F4EBDD',
              whiteSpace: 'nowrap',
              opacity: ctaPillOpacity,
              zIndex: 22,
            }}
          >
            Interactive Tool:{' '}
            <span style={{ color: '#F5C542' }}>Test Your Own Product&apos;s Brand Tax -&gt;</span>
          </div>
        )}

        {/* Authentic macOS Pointer Cursor sweeping across screen */}
        {cursorActive && (
          <div
            style={{
              position: 'absolute',
              left: `${cursorNormX * 100}%`,
              top: `${cursorNormY * 100}%`,
              opacity: cursorOpacity,
              transform: 'translate(-4px, -3px)',
              pointerEvents: 'none',
              zIndex: 25,
              filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.65))',
            }}
          >
            <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
              <path
                d="M3 2L3 25L9.5 19.5L14 29L18 27.2L13.4 17.8L22 17.5L3 2Z"
                fill="#0D0F14"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
