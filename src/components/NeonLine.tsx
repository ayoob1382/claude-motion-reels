import React from 'react';

type Props = {
  progress: number; // 0 to 1
  color?: string;
  height?: number;
};

export const NeonLine: React.FC<Props> = ({
  progress,
  color = '#00ff78',
  height = 4,
}) => {
  return (
    <div
      style={{
        width: '100%',
        height,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: height,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: `${Math.max(0, Math.min(1, progress)) * 100}%`,
          height: '100%',
          backgroundColor: color,
          borderRadius: height,
          boxShadow: `0 0 12px ${color}, 0 0 24px ${color}40`,
          transition: 'none',
        }}
      />
    </div>
  );
};
