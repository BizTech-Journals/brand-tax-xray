import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { StarryNightBackdrop } from './StarryNightBackdrop';

const SPARKLE_POSITIONS = [
  { dx: -195, dy: -58, size: 28, delay: 0 },
  { dx: 192, dy: -62, size: 30, delay: 2 },
  { dx: -210, dy: 42, size: 22, delay: 3 },
  { dx: 205, dy: 46, size: 24, delay: 1 },
  { dx: -90, dy: -82, size: 20, delay: 4 },
  { dx: 105, dy: -80, size: 22, delay: 2 },
];

export const Shot3CommentBrand: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..86 (19.70s -> 22.60s)
  const { fps } = useVideoConfig();

  // Bubble pops in at local frames 15..32 with typing dots
  const bubblePop = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.65 },
  });

  const bubbleOpacity = interpolate(frame, [14, 19], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isBrandRevealed = frame >= 33;

  // Snap-open bounce when BRAND text appears at local frame 33
  const snapBounce = isBrandRevealed
    ? spring({
        frame: frame - 33,
        fps,
        config: { damping: 10, stiffness: 260, mass: 0.6 },
      })
    : 0;

  const bubbleScale = !isBrandRevealed
    ? interpolate(bubblePop, [0, 1], [0.55, 1])
    : interpolate(snapBounce, [0, 1], [0.92, 1.04]);

  const cardContent = (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <div
        style={{
          fontSize: 46,
          fontWeight: 900,
          color: '#2e2530',
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
        }}
      >
        comment
      </div>
      <div
        style={{
          marginTop: 6,
          fontSize: 90,
          fontWeight: 900,
          color: '#e75131',
          lineHeight: 1.0,
          letterSpacing: '0.02em',
        }}
      >
        BRAND
      </div>
      <div
        style={{
          marginTop: 10,
          fontSize: 42,
          fontWeight: 700,
          color: '#2e2530',
          lineHeight: 1.15,
        }}
      >
        to get the link
      </div>
    </div>
  );

  const bottomContent =
    frame >= 14 ? (
      <div
        style={{
          position: 'relative',
          opacity: bubbleOpacity,
          transform: `scale(${bubbleScale})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Burst star sparkles on BRAND reveal (local frames 33..86) */}
        {isBrandRevealed &&
          SPARKLE_POSITIONS.map((sp, idx) => {
            const age = Math.max(0, frame - 33 - sp.delay);
            const burst = interpolate(age, [0, 10, 34], [0, 1.15, 0.85], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const burstOpacity = interpolate(age, [0, 4, 38, 52], [0, 1, 0.9, 0.35], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <svg
                key={idx}
                width={sp.size}
                height={sp.size}
                viewBox="0 0 24 24"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${sp.dx * Math.min(1, burst)}px), calc(-50% + ${sp.dy * Math.min(1, burst)}px)) scale(${burst}) rotate(${age * 4}deg)`,
                  opacity: burstOpacity,
                  pointerEvents: 'none',
                }}
              >
                <path
                  d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z"
                  fill="#F5C542"
                />
              </svg>
            );
          })}

        {/* Rounded Cream Chat Bubble */}
        <div
          style={{
            position: 'relative',
            minWidth: isBrandRevealed ? 290 : 196,
            height: 102,
            padding: '0 44px',
            borderRadius: 51,
            background: '#F4EBDD',
            boxShadow: '0 18px 44px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Speech tail */}
          <div
            style={{
              position: 'absolute',
              bottom: -10,
              left: 44,
              width: 24,
              height: 24,
              background: '#F4EBDD',
              borderBottomRightRadius: 16,
              transform: 'rotate(24deg)',
            }}
          />

          {!isBrandRevealed ? (
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              {[0, 1, 2].map((dotIdx) => {
                const bounce = Math.sin((frame - 15) * 0.48 - dotIdx * 1.1) * 7;
                return (
                  <span
                    key={dotIdx}
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      background: '#2e2530',
                      opacity: 0.72,
                      transform: `translateY(${bounce}px)`,
                    }}
                  />
                );
              })}
            </div>
          ) : (
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 48,
                fontWeight: 900,
                letterSpacing: '0.03em',
                color: '#e75131',
              }}
            >
              BRAND
            </span>
          )}
        </div>
      </div>
    ) : null;

  return (
    <StarryNightBackdrop cardContent={cardContent} bottomContent={bottomContent}>
      <div
        style={{
          position: 'absolute',
          top: '95.5%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: "'Inter', sans-serif",
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: '0.02em',
          color: '#F4EBDD',
          opacity: 0.55,
          zIndex: 25,
        }}
      >
        @biz_tech_journals
      </div>
    </StarryNightBackdrop>
  );
};
