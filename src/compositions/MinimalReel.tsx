import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {NeonLine} from '../components/NeonLine';
import {StickFigure} from '../components/StickFigure';
import {PersianText} from '../components/PersianText';

type Props = {
  title: string;
  subtitle: string;
};

export const MinimalReel: React.FC<Props> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Entrance animations
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const titleY = spring({
    frame,
    fps,
    config: {damping: 200},
    from: 40,
    to: 0,
  });

  const figureScale = spring({
    frame: frame - 15,
    fps,
    config: {damping: 15},
    from: 0,
    to: 1,
  });

  const lineProgress = interpolate(frame, [30, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame, [50, 75], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
      }}
    >
      {/* Subtle ambient glow */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0,255,120,0.08) 0%, transparent 70%)',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 60,
          zIndex: 10,
        }}
      >
        <PersianText
          text={title}
          fontSize={64}
          color="#ffffff"
          weight={700}
        />
      </div>

      {/* Stick figure */}
      <div
        style={{
          transform: `scale(${figureScale})`,
          marginBottom: 40,
        }}
      >
        <StickFigure color="#00ff78" size={180} />
      </div>

      {/* Animated neon underline */}
      <div style={{width: 320, height: 4, marginBottom: 40}}>
        <NeonLine progress={lineProgress} color="#00ff78" />
      </div>

      {/* Subtitle */}
      <div style={{opacity: subtitleOpacity, maxWidth: 800, textAlign: 'center'}}>
        <PersianText
          text={subtitle}
          fontSize={36}
          color="#cccccc"
          weight={400}
        />
      </div>
    </AbsoluteFill>
  );
};
