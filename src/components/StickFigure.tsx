import React from 'react';

type Props = {
  color?: string;
  size?: number;
};

export const StickFigure: React.FC<Props> = ({
  color = '#00ff78',
  size = 160,
}) => {
  const stroke = Math.max(3, size * 0.035);

  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 100 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Head */}
      <circle
        cx="50"
        cy="25"
        r="18"
        stroke={color}
        strokeWidth={stroke}
        fill="none"
      />
      {/* Body */}
      <line
        x1="50"
        y1="43"
        x2="50"
        y2="90"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
      {/* Arms */}
      <line
        x1="50"
        y1="55"
        x2="25"
        y2="75"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="55"
        x2="75"
        y2="75"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
      {/* Legs */}
      <line
        x1="50"
        y1="90"
        x2="30"
        y2="125"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="90"
        x2="70"
        y2="125"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
    </svg>
  );
};
