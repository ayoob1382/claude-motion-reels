import React from 'react';

type Props = {
  text: string;
  fontSize?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
};

export const PersianText: React.FC<Props> = ({
  text,
  fontSize = 40,
  color = '#ffffff',
  weight = 400,
  style = {},
}) => {
  return (
    <div
      style={{
        fontSize,
        color,
        fontWeight: weight,
        direction: 'rtl',
        textAlign: 'center',
        lineHeight: 1.4,
        letterSpacing: '-0.02em',
        textShadow: '0 0 20px rgba(0,255,120,0.15)',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
