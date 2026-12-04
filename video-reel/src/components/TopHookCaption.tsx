import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

interface TopHookCaptionProps {
  line1: string;
  line2: string;
  localFrame: number;
}

export const TopHookCaption: React.FC<TopHookCaptionProps> = ({
  line1,
  line2,
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.7 },
  });

  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enter, [0, 1], [18, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '15%',
        left: 0,
        right: 0,
        transform: `translateY(${translateY}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 64px',
        zIndex: 30,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
          color: '#FFFFFF',
          textShadow: '0 6px 26px rgba(0, 0, 0, 0.7)',
        }}
      >
        {line1}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.25,
          letterSpacing: '-0.01em',
          color: '#F5C542',
          textShadow: '0 4px 18px rgba(0, 0, 0, 0.8)',
        }}
      >
        {line2}
      </div>
    </div>
  );
};
