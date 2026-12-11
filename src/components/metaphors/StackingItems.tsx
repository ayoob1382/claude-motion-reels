import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

const NEON = '#00ff78';

type Props = {
  count?: number;
  progress?: number;
};

export const StackingItems: React.FC<Props> = ({count = 6, progress}) => {
  const frame = useCurrentFrame();
  const items = Array.from({length: count}, (_, i) => i);

  return (
    <svg width="280" height="320" viewBox="0 0 280 320">
      {items.map((i) => {
        const appear =
          progress !== undefined
            ? interpolate(progress, [i / count, (i + 0.6) / count], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : interpolate(frame, [10 + i * 18, 30 + i * 18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

        const y = 280 - i * 36;

        return (
          <g key={i} opacity={appear}>
            <rect x="60" y={y} width="160" height="28" rx="4" stroke={NEON} strokeWidth="2.5" fill="none" />
            <line x1="80" y1={y + 14} x2="200" y2={y + 14} stroke={NEON} strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
};
