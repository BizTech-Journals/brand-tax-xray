import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { MacBookScene } from './components/MacBookScene';
import { Shot1VsCode } from './components/Shot1VsCode';
import { Shot2LivingAscii } from './components/Shot2LivingAscii';
import { Shot3CommentBrand } from './components/Shot3CommentBrand';
import { Shot4FollowPill } from './components/Shot4FollowPill';
import { TopHookCaption } from './components/TopHookCaption';

export const BrandTaxReel: React.FC = () => {
  const frame = useCurrentFrame(); // Global 0..740 (741 frames @ 30fps = 24.70s)

  // 0.60s (18-frame) smooth cross-fade from Shot 2 into Shot 3 starting at frame 591 (19.70s)
  const shot3FadeIn = interpolate(frame, [591, 608], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#070b14' }}>
      {/* Audio Track: 117.5 BPM F-major instrumental + 3 UI SFX */}
      <Audio src={staticFile('audio/bgm_118bpm.mp3')} volume={0.88} />
      <Audio src={staticFile('audio/sfx_mix.wav')} volume={0.95} />

      {/* SHOT #1 (0.00s - 4.30s | Global Frames 0 - 128 | Duration: 129) */}
      <Sequence from={0} durationInFrames={129}>
        <AbsoluteFill>
          <MacBookScene screenGlowColor="rgba(103, 232, 249, 0.14)">
            <Shot1VsCode />
          </MacBookScene>
          <TopHookCaption
            line1="My brain at 2am"
            line2="let's do something unnecessary.."
            localFrame={frame}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT #2 (4.30s - 19.70s | Global Frames 129 - 590 | Duration: 462, overlapping 18 frames into Shot 3 for cross-fade) */}
      <Sequence from={129} durationInFrames={480}>
        <AbsoluteFill
          style={{
            opacity: frame >= 591 ? 1 - shot3FadeIn : 1,
          }}
        >
          <MacBookScene screenGlowColor="rgba(245, 197, 66, 0.22)">
            <Shot2LivingAscii />
          </MacBookScene>
          <TopHookCaption
            line1="And somehow"
            line2="it turned interesting.."
            localFrame={Math.max(0, frame - 129)}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT #3 (19.70s - 22.60s | Global Frames 591 - 677 | Duration: 87) */}
      <Sequence from={591} durationInFrames={87}>
        <AbsoluteFill style={{ opacity: shot3FadeIn }}>
          <Shot3CommentBrand />
        </AbsoluteFill>
      </Sequence>

      {/* SHOT #4 (22.60s - 24.70s | Global Frames 678 - 740 | Duration: 63) */}
      <Sequence from={678} durationInFrames={63}>
        <AbsoluteFill>
          <Shot4FollowPill />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
