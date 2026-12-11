import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

const NEON = '#00ff78';

type Props = {
  progress?: number;
};

export const Snowball: React.FC<Props> = ({progress}) => {
  const frame = useCurrentFrame();

  const p =
    progress ??
    interpolate(frame, [0, 120], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const radius = 18 + p * 110;
  const x = 40 + p * 220;

  return (
    <svg width="400" height="280" viewBox="0 0 400 280">
      <line x1="10" y1="240" x2="390" y2="240" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      <circle cx={x} cy={240 - radius} r={radius} stroke={NEON} strokeWidth="4" fill="none" />
    </svg>
  );
};
