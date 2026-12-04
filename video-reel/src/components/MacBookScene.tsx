import React from 'react';
import { useCurrentFrame } from 'remotion';

interface MacBookSceneProps {
  children: React.ReactNode;
  screenGlowColor?: string;
}

const KEY_ROWS = [
  ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', '⏻'],
  ['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'delete'],
  ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
  ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'return'],
  ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'shift'],
  ['fn', '⌃', '⌥', '⌘', 'space', '⌘', '⌥', '◀', '▲▼', '▶'],
];

export const MacBookScene: React.FC<MacBookSceneProps> = ({
  children,
  screenGlowColor = 'rgba(245, 197, 66, 0.16)',
}) => {
  const frame = useCurrentFrame();

  // Subtle handheld 2am phone camera micro-drift (±4px, continuous across Shot 1 & Shot 2)
  const driftX = Math.sin(frame * 0.043) * 3.1 + Math.cos(frame * 0.019) * 0.9;
  const driftY = Math.cos(frame * 0.037) * 2.9 + Math.sin(frame * 0.023) * 1.1;
  const driftRot = Math.sin(frame * 0.029) * 0.32;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 75% 24%, rgba(245, 197, 66, 0.12) 0%, rgba(20, 35, 61, 0.55) 38%, #070b14 82%)',
        overflow: 'hidden',
      }}
    >
      {/* Dim late-night desk surface texture & warm lamp ambiance */}
      <div
        style={{
          position: 'absolute',
          inset: -80,
          background:
            'radial-gradient(ellipse at 26% 78%, rgba(33, 40, 69, 0.55) 0%, transparent 55%), radial-gradient(ellipse at 82% 18%, rgba(245, 197, 66, 0.09) 0%, transparent 45%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle warm desk lamp corner halo */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -140,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 197, 66, 0.14) 0%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Screen spill illumination onto desk */}
      <div
        style={{
          position: 'absolute',
          left: '8%',
          top: '34%',
          width: 920,
          height: 840,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${screenGlowColor} 0%, transparent 70%)`,
          filter: 'blur(55px)',
          transform: `translate(${driftX * 0.6}px, ${driftY * 0.6}px)`,
        }}
      />

      {/* 2.5D / CSS-3D Angled MacBook Pro Chassis (~21deg counter-clockwise) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '57%',
          transform: `translate(-50%, -50%) translate(${driftX}px, ${driftY}px) perspective(1650px) rotateX(10deg) rotateY(-8deg) rotateZ(${-21 + driftRot}deg)`,
          transformStyle: 'preserve-3d',
          width: 960,
        }}
      >
        {/* Display Lid */}
        <div
          style={{
            position: 'relative',
            width: 960,
            height: 610,
            borderRadius: '26px 26px 10px 10px',
            background: 'linear-gradient(155deg, #2b313e 0%, #141821 45%, #0c0f15 100%)',
            padding: 16,
            boxShadow:
              '0 38px 90px rgba(0, 0, 0, 0.88), 0 0 0 1.5px rgba(255, 255, 255, 0.14), inset 0 1px 2px rgba(255,255,255,0.22)',
          }}
        >
          {/* Inner glossy bezel */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 14,
              background: '#050811',
              overflow: 'hidden',
              boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* MacBook Pro top webcam notch + macOS menu strip */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 22,
                background: '#090b10',
                zIndex: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                fontWeight: 600,
                color: 'rgba(244, 235, 221, 0.55)',
              }}
            >
              <span> &nbsp; Code &nbsp; View &nbsp; Run</span>
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 108,
                  height: 18,
                  background: '#05070b',
                  borderBottomLeftRadius: 8,
                  borderBottomRightRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#1c2a3a',
                    boxShadow: '0 0 4px rgba(88, 147, 88, 0.55)',
                  }}
                />
              </div>
              <span>2:14 AM &nbsp; 98%</span>
            </div>

            {/* Active Screen Content (positioned cleanly below macOS notch strip) */}
            <div style={{ position: 'absolute', top: 22, left: 0, right: 0, bottom: 0 }}>{children}</div>

            {/* Subtle glass diagonal glare reflection */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 30%, transparent 48%, rgba(255,255,255,0.025) 100%)',
                pointerEvents: 'none',
                zIndex: 35,
              }}
            />
          </div>
        </div>

        {/* Hinge Bar */}
        <div
          style={{
            margin: '0 auto',
            width: 840,
            height: 16,
            background: 'linear-gradient(180deg, #090b10 0%, #232834 55%, #0e1118 100%)',
            borderRadius: 4,
            boxShadow: '0 4px 12px rgba(0,0,0,0.7)',
          }}
        />

        {/* Lower Unibody Keyboard Deck & Backlit Keys */}
        <div
          style={{
            position: 'relative',
            width: 1008,
            marginLeft: -24,
            height: 365,
            borderRadius: '10px 10px 30px 30px',
            background: 'linear-gradient(180deg, #252a36 0%, #171b24 45%, #11141c 100%)',
            padding: '20px 64px 22px',
            transformOrigin: 'top center',
            transform: 'rotateX(52deg)',
            boxShadow:
              '0 44px 80px rgba(0, 0, 0, 0.92), inset 0 1px 1px rgba(255,255,255,0.18), 0 0 0 1px rgba(255,255,255,0.09)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              gap: 18,
              height: 215,
            }}
          >
            <div
              style={{
                width: 44,
                borderRadius: 6,
                background:
                  'radial-gradient(rgba(0,0,0,0.65) 1.2px, transparent 1.2px) 0 0 / 5px 5px',
                opacity: 0.7,
              }}
            />

            <div
              style={{
                flex: 1,
                borderRadius: 10,
                background: '#0b0e14',
                padding: 8,
                boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.85)',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              {KEY_ROWS.map((row, rIdx) => (
                <div
                  key={rIdx}
                  style={{
                    display: 'flex',
                    gap: 5,
                    flex: rIdx === 0 ? 0.72 : 1,
                  }}
                >
                  {row.map((keyLabel, kIdx) => {
                    const isSpace = keyLabel === 'space';
                    const isWide =
                      keyLabel === 'delete' ||
                      keyLabel === 'tab' ||
                      keyLabel === 'caps' ||
                      keyLabel === 'return' ||
                      keyLabel === 'shift';
                    return (
                      <div
                        key={`${rIdx}-${kIdx}`}
                        style={{
                          flex: isSpace ? 5.2 : isWide ? 1.7 : 1,
                          borderRadius: 4,
                          background: 'linear-gradient(180deg, #1b202b 0%, #131720 100%)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          boxShadow:
                            '0 0 10px rgba(244, 235, 221, 0.08), inset 0 1px 0 rgba(255,255,255,0.09)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 9,
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 600,
                          color: 'rgba(244, 235, 221, 0.42)',
                          textShadow: '0 0 6px rgba(244, 235, 221, 0.35)',
                        }}
                      >
                        {isSpace ? '' : keyLabel}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div
              style={{
                width: 44,
                borderRadius: 6,
                background:
                  'radial-gradient(rgba(0,0,0,0.65) 1.2px, transparent 1.2px) 0 0 / 5px 5px',
                opacity: 0.7,
              }}
            />
          </div>

          <div
            style={{
              margin: '10px auto 0',
              width: 310,
              height: 102,
              borderRadius: 10,
              background: 'linear-gradient(180deg, #181c26 0%, #131720 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.65)',
            }}
          />
        </div>
      </div>

      {/* Soft cinematic vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 52%, transparent 46%, rgba(4, 7, 14, 0.78) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
