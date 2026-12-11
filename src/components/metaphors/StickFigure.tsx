import React from 'react';

const NEON = '#00ff78';

type Pose = 'stand' | 'walk' | 'read' | 'lookUp' | 'happy' | 'push';

type Props = {
  scale?: number;
  color?: string;
  pose?: Pose;
};

export const StickFigure: React.FC<Props> = ({
  scale = 1,
  color = NEON,
  pose = 'stand',
}) => {
  const armL =
    pose === 'walk' || pose === 'push'
      ? 'M50 55 L28 78'
      : pose === 'read'
        ? 'M50 55 L32 72'
        : pose === 'lookUp'
          ? 'M50 55 L32 38'
          : pose === 'happy'
            ? 'M50 55 L28 42'
            : 'M50 55 L30 78';

  const armR =
    pose === 'walk'
      ? 'M50 55 L72 78'
      : pose === 'push'
        ? 'M50 55 L78 70'
        : pose === 'read'
          ? 'M50 55 L68 72'
          : pose === 'lookUp'
            ? 'M50 55 L68 38'
            : pose === 'happy'
              ? 'M50 55 L72 42'
              : 'M50 55 L70 78';

  const legL = pose === 'walk' ? 'M50 92 L32 128' : 'M50 92 L34 128';
  const legR = pose === 'walk' ? 'M50 92 L68 128' : 'M50 92 L66 128';

  return (
    <svg width={100 * scale} height={150 * scale} viewBox="0 0 100 140" style={{overflow: 'visible'}}>
      <circle cx="50" cy="24" r="16" stroke={color} strokeWidth="3.5" fill="none" />
      <line x1="50" y1="40" x2="50" y2="92" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d={armL} stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d={armR} stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d={legL} stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d={legR} stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
};
