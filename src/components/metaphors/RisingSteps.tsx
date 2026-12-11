import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

const NEON = '#00ff78';

type Props = {
  count?: number;
  progress?: number;
};

export const RisingSteps: React.FC<Props> = ({count = 7, progress}) => {
  const frame = useCurrentFrame();
  const steps = Array.from({length: count}, (_, i) => i);

  return (
    <svg width="420" height="320" viewBox="0 0 420 320">
      {steps.map((i) => {
        const appear =
          progress !== undefined
            ? interpolate(progress, [i / count, (i + 0.5) / count], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : interpolate(frame, [8 + i * 14, 24 + i * 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

        const x = 30 + i * 52;
        const y = 260 - i * 32;

        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="48"
            height="18"
            rx="3"
            stroke={NEON}
            strokeWidth="2.5"
            fill="none"
            opacity={appear}
          />
        );
      })}
    </svg>
  );
};
