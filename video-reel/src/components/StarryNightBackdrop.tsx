import React from 'react';
import { useCurrentFrame } from 'remotion';

interface StarryNightBackdropProps {
  children: React.ReactNode;
  cardContent: React.ReactNode;
  bottomContent: React.ReactNode;
  blurPx?: number;
}

const STARS = [
  { x: 11, y: 11, size: 18, phase: 0.2 },
  { x: 24, y: 18, size: 12, phase: 1.4 },
  { x: 38, y: 9, size: 14, phase: 2.1 },
  { x: 54, y: 15, size: 11, phase: 0.8 },
  { x: 67, y: 8, size: 16, phase: 2.7 },
  { x: 16, y: 27, size: 13, phase: 1.9 },
  { x: 45, y: 24, size: 10, phase: 0.5 },
  { x: 9, y: 66, size: 15, phase: 2.4 },
  { x: 89, y: 61, size: 17, phase: 1.1 },
  { x: 15, y: 82, size: 12, phase: 0.9 },
  { x: 84, y: 79, size: 14, phase: 2.9 },
  { x: 72, y: 27, size: 11, phase: 1.7 },
  { x: 30, y: 74, size: 10, phase: 0.3 },
];

export const StarryNightBackdrop: React.FC<StarryNightBackdropProps> = ({
  children,
  cardContent,
  bottomContent,
  blurPx = 0,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #101c34 0%, #14233D 42%, #212845 100%)',
        overflow: 'hidden',
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {/* Subtle textured midnight grain & soft moonlight wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 80% 16%, rgba(223, 199, 182, 0.16) 0%, transparent 45%), radial-gradient(rgba(244, 235, 221, 0.05) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px',
          pointerEvents: 'none',
        }}
      />

      {/* Twinkling 4-point stars */}
      {STARS.map((st, idx) => {
        const twinkle = 0.45 + 0.55 * Math.sin(frame * 0.12 + st.phase);
        const scale = 0.8 + 0.3 * Math.sin(frame * 0.12 + st.phase);
        return (
          <svg
            key={idx}
            width={st.size}
            height={st.size}
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              left: `${st.x}%`,
              top: `${st.y}%`,
              opacity: twinkle * 0.88,
              transform: `translate(-50%, -50%) scale(${scale})`,
            }}
          >
            <path
              d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z"
              fill={idx % 3 === 0 ? '#F5C542' : '#F4EBDD'}
            />
          </svg>
        );
      })}

      {/* Cute Warm Cream/Gold Smiling Moon (Top-Right) */}
      <div
        style={{
          position: 'absolute',
          top: '9%',
          right: '10%',
          width: 170,
          height: 170,
          transform: `translateY(${Math.sin(frame * 0.06) * 4}px)`,
        }}
      >
        {/* Outer soft #dfc7b6 glow */}
        <div
          style={{
            position: 'absolute',
            inset: -38,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(223, 199, 182, 0.42) 0%, rgba(245, 197, 66, 0.12) 48%, transparent 74%)',
          }}
        />
        <svg width="170" height="170" viewBox="0 0 170 170" style={{ position: 'relative' }}>
          <defs>
            <radialGradient id="moonFill" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF7E8" />
              <stop offset="65%" stopColor="#F4EBDD" />
              <stop offset="100%" stopColor="#dfc7b6" />
            </radialGradient>
          </defs>
          <circle cx="85" cy="85" r="70" fill="url(#moonFill)" />
          {/* Subtle craters */}
          <circle cx="52" cy="54" r="9" fill="#dfc7b6" opacity="0.32" />
          <circle cx="116" cy="112" r="11" fill="#dfc7b6" opacity="0.28" />
          <circle cx="115" cy="55" r="6" fill="#dfc7b6" opacity="0.25" />
          {/* Happy closed/smiling eyes */}
          <path
            d="M55 78 Q63 70 71 78"
            fill="none"
            stroke="#2e2530"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M99 78 Q107 70 115 78"
            fill="none"
            stroke="#2e2530"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Subtle rosy cheeks */}
          <ellipse cx="52" cy="91" rx="9" ry="5.5" fill="#e75131" opacity="0.28" />
          <ellipse cx="118" cy="91" rx="9" ry="5.5" fill="#e75131" opacity="0.28" />
          {/* Gentle warm smile */}
          <path
            d="M73 95 Q85 107 97 95"
            fill="none"
            stroke="#2e2530"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Center Taped Cream Paper Card (x: 11%-89%, y: 34%-60%, rotated -1.5deg) */}
      <div
        style={{
          position: 'absolute',
          left: '11%',
          right: '11%',
          top: '34%',
          height: '26%',
          transform: 'rotate(-1.5deg)',
          zIndex: 15,
        }}
      >
        {/* Top-left semi-transparent masking tape strip */}
        <div
          style={{
            position: 'absolute',
            top: -26,
            left: 34,
            width: 146,
            height: 46,
            background: 'rgba(244, 230, 198, 0.72)',
            borderLeft: '2px dashed rgba(46,37,48,0.12)',
            borderRight: '2px dashed rgba(46,37,48,0.12)',
            transform: 'rotate(-24deg)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
            zIndex: 20,
          }}
        />
        {/* Top-right semi-transparent masking tape strip */}
        <div
          style={{
            position: 'absolute',
            top: -24,
            right: 34,
            width: 146,
            height: 46,
            background: 'rgba(244, 230, 198, 0.72)',
            borderLeft: '2px dashed rgba(46,37,48,0.12)',
            borderRight: '2px dashed rgba(46,37,48,0.12)',
            transform: 'rotate(22deg)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
            zIndex: 20,
          }}
        />

        {/* #F4EBDD Textured Paper Card */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 18,
            background:
              'radial-gradient(circle at 20% 20%, #faf4e8 0%, #F4EBDD 65%, #eadcc7 100%)',
            boxShadow:
              '0 28px 65px rgba(4, 10, 24, 0.65), 0 6px 16px rgba(0,0,0,0.35)',
            padding: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Subtle dashed inner border */}
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 12,
              border: '3px dashed rgba(46, 37, 48, 0.24)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '20px 32px',
            }}
          >
            {cardContent}
          </div>
        </div>
      </div>

      {/* Interactive Bubble / Pill Slot (y: 68%) */}
      <div
        style={{
          position: 'absolute',
          top: '68%',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        {bottomContent}
      </div>

      {/* Subtle Dark-Navy Mountain Silhouettes along bottom (y: 93%-100%) */}
      <svg
        viewBox="0 0 1080 180"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '8.5%',
          zIndex: 5,
        }}
      >
        <path
          d="M0 180 L0 95 L145 48 L295 104 L465 36 L650 100 L820 42 L970 92 L1080 56 L1080 180 Z"
          fill="#0c162b"
        />
        <path
          d="M0 180 L0 120 L210 74 L390 128 L575 68 L765 124 L935 76 L1080 112 L1080 180 Z"
          fill="#091122"
        />
      </svg>

      {children}
    </div>
  );
};
