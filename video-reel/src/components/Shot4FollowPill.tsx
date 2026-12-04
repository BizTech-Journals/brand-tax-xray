import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { StarryNightBackdrop } from './StarryNightBackdrop';

const FOLLOW_SPARKLES = [
  { dx: -195, dy: -46, size: 28 },
  { dx: 195, dy: -48, size: 28 },
  { dx: -215, dy: 34, size: 22 },
  { dx: 215, dy: 36, size: 22 },
  { dx: 0, dy: -74, size: 24 },
];

export const Shot4FollowPill: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..62 (22.60s -> 24.70s)

  // 0.10s (3-frame) crisp Gaussian blur snap: blur(10px) -> blur(0px)
  const blurPx = interpolate(frame, [0, 3], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pill state switches at local frame 29 (23.56s, synced to SFX 3 at 23.55s)
  const isFollowing = frame >= 29;

  // Simulated click scale: 1 -> 0.91 -> 1.05 -> 1.0
  const pillScale =
    frame < 27
      ? 1
      : interpolate(frame, [27, 29, 34, 40], [1, 0.91, 1.05, 1.0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  // Simulated cursor gliding in to click the pill around frame 16..35
  const cursorVisible = frame >= 12 && frame <= 46;
  const cursorX = interpolate(frame, [12, 27], [130, 48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [12, 27], [96, 18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorOpacity = interpolate(frame, [12, 17, 38, 46], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardContent = (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <div
        style={{
          fontSize: 80,
          fontWeight: 900,
          color: '#e75131',
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
        }}
      >
        follow
      </div>
      <div
        style={{
          marginTop: 8,
          fontSize: 54,
          fontWeight: 900,
          color: '#2e2530',
          lineHeight: 1.1,
          letterSpacing: '-0.015em',
        }}
      >
        for more
      </div>
    </div>
  );

  const bottomContent = (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Animated #F5C542 star sparkles on conversion */}
      {isFollowing &&
        FOLLOW_SPARKLES.map((sp, idx) => {
          const age = frame - 29;
          const burst = interpolate(age, [0, 8, 28], [0.2, 1.12, 0.92], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const op = interpolate(age, [0, 4, 24, 33], [0, 1, 0.95, 0.45], {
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
                transform: `translate(calc(-50% + ${sp.dx * burst}px), calc(-50% + ${sp.dy * burst}px)) scale(${burst}) rotate(${age * 5}deg)`,
                opacity: op,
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

      {/* Pill Button */}
      <div
        style={{
          transform: `scale(${pillScale})`,
          minWidth: 320,
          height: 98,
          padding: '0 48px',
          borderRadius: 999,
          background: isFollowing ? '#589358' : '#e75131',
          boxShadow: isFollowing
            ? '0 18px 46px rgba(88, 147, 88, 0.45)'
            : '0 18px 46px rgba(231, 81, 49, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background-color 90ms ease',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 38,
            fontWeight: 700,
            color: '#FFFFFF',
            letterSpacing: '0.01em',
          }}
        >
          {isFollowing ? 'following' : '+ follow'}
        </span>
      </div>

      {/* Simulated Pointer / Tap Cursor */}
      {cursorVisible && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(${cursorX}px, ${cursorY}px) scale(${frame >= 27 && frame <= 31 ? 0.86 : 1})`,
            opacity: cursorOpacity,
            pointerEvents: 'none',
            zIndex: 30,
            filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.55))',
          }}
        >
          <svg width="36" height="42" viewBox="0 0 28 32" fill="none">
            <path
              d="M3 2L3 25L9.5 19.5L14 29L18 27.2L13.4 17.8L22 17.5L3 2Z"
              fill="#FFFFFF"
              stroke="#14233D"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );

  return (
    <StarryNightBackdrop
      cardContent={cardContent}
      bottomContent={bottomContent}
      blurPx={blurPx}
    >
      {/* Subtle bottom handle watermark at y: 96%, opacity: 0.7 */}
      <div
        style={{
          position: 'absolute',
          top: '96%',
          left: 0,
          right: 0,
          transform: 'translateY(-50%)',
          textAlign: 'center',
          fontFamily: "'Inter', sans-serif",
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: '0.02em',
          color: '#F4EBDD',
          opacity: 0.7,
          zIndex: 25,
        }}
      >
        @biz_tech_journals
      </div>
    </StarryNightBackdrop>
  );
};
