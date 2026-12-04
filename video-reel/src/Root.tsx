import React from 'react';
import { Composition } from 'remotion';
import { BrandTaxReel } from './BrandTaxReel';
import './style.css';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BrandTaxReel"
      component={BrandTaxReel}
      durationInFrames={741}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
