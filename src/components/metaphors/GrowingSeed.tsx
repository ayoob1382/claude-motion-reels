import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const NEON = '#00ff78';

type Props = {
  progress?: number;
};

export const GrowingSeed: React.FC<Props> = ({progress}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const localProgress =
    progress ??
    interpolate(frame, [0, 90], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const seedScale = spring({
    frame,
    fps,
    config: {damping: 12},
    from: 0,
    to: 1,
  });

  const stem = localProgress * 140;
  const leafOpacity = interpolate(localProgress, [0.45, 0.7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width="300" height="280" viewBox="0 0 300 280">
      <line x1="30" y1="240" x2="270" y2="240" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
      <ellipse cx="150" cy="235" rx={16 * seedScale} ry={11 * seedScale} stroke={NEON} strokeWidth="3" fill="none" />
      <line x1="150" y1="235" x2="150" y2={235 - stem} stroke={NEON} strokeWidth="3.5" strokeLinecap="round" />
      <g opacity={leafOpacity}>
        <path d={`M150 ${235 - stem} Q110 ${215 - stem} 95 ${235 - stem + 15}`} stroke={NEON} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d={`M150 ${235 - stem} Q190 ${215 - stem} 205 ${235 - stem + 15}`} stroke={NEON} strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
