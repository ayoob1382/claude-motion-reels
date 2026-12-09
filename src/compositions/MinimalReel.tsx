import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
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

  // ========== Scene 1: Title Entrance (0-12s) ==========
  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const titleY = spring({
    frame,
    fps,
    config: {damping: 200},
    from: 50,
    to: 0,
  });

  const figureScale = spring({
    frame: frame - 20,
    fps,
    config: {damping: 14},
    from: 0,
    to: 1,
  });

  const lineProgress = interpolate(frame, [40, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ========== Scene 2: Floating icons (12-28s) ==========
  const icon1Opacity = interpolate(frame, [360, 400], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const icon2Opacity = interpolate(frame, [400, 440], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const icon3Opacity = interpolate(frame, [440, 480], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ========== Scene 3: New text (28-42s) ==========
  const midTextOpacity = interpolate(frame, [840, 900], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const midTextY = spring({
    frame: frame - 840,
    fps,
    config: {damping: 180},
    from: 30,
    to: 0,
  });

  // ========== Scene 4: Final message (42-55s) ==========
  const finalOpacity = interpolate(frame, [1260, 1320], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle continuous glow pulse
  const glowIntensity = 0.06 + Math.sin(frame / 40) * 0.03;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,255,120,${glowIntensity}) 0%, transparent 70%)`,
          top: '28%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* ===== Main Title (always visible after entrance) ===== */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 40,
          zIndex: 10,
        }}
      >
        <PersianText text={title} fontSize={62} color="#ffffff" weight={700} />
      </div>

      {/* Stick Figure */}
      <div
        style={{
          transform: `scale(${Math.max(0, figureScale)})`,
          marginBottom: 30,
          opacity: interpolate(frame, [0, 30, 1700, 1800], [0, 1, 1, 0.3], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <StickFigure color="#00ff78" size={170} />
      </div>

      {/* Neon Line */}
      <div style={{width: 300, height: 4, marginBottom: 50}}>
        <NeonLine progress={lineProgress} color="#00ff78" />
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: interpolate(frame, [60, 100], [0, 1], {
            extrapolateRight: 'clamp',
          }),
          maxWidth: 820,
          textAlign: 'center',
          marginBottom: 60,
        }}
      >
        <PersianText text={subtitle} fontSize={32} color="#bbbbbb" weight={400} />
      </div>

      {/* ===== Floating Icons Section ===== */}
      <div
        style={{
          display: 'flex',
          gap: 50,
          marginTop: 20,
          opacity: icon1Opacity,
        }}
      >
        <div style={{opacity: icon1Opacity, transform: `scale(${icon1Opacity})`}}>
          <svg width="70" height="70" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" stroke="#00ff78" strokeWidth="3" fill="none" />
            <text x="50" y="58" textAnchor="middle" fill="#00ff78" fontSize="28">۱</text>
          </svg>
        </div>
        <div style={{opacity: icon2Opacity, transform: `scale(${icon2Opacity})`}}>
          <svg width="70" height="70" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" stroke="#00ff78" strokeWidth="3" fill="none" />
            <text x="50" y="58" textAnchor="middle" fill="#00ff78" fontSize="28">۲</text>
          </svg>
        </div>
        <div style={{opacity: icon3Opacity, transform: `scale(${icon3Opacity})`}}>
          <svg width="70" height="70" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" stroke="#00ff78" strokeWidth="3" fill="none" />
            <text x="50" y="58" textAnchor="middle" fill="#00ff78" fontSize="28">۳</text>
          </svg>
        </div>
      </div>

      {/* ===== Mid Text ===== */}
      <div
        style={{
          position: 'absolute',
          bottom: 380,
          opacity: midTextOpacity,
          transform: `translateY(${midTextY}px)`,
          maxWidth: 900,
          textAlign: 'center',
        }}
      >
        <PersianText
          text="موتور رندر با موفقیت کار می‌کند"
          fontSize={38}
          color="#00ff78"
          weight={600}
        />
      </div>

      {/* ===== Final Message ===== */}
      <div
        style={{
          position: 'absolute',
          bottom: 220,
          opacity: finalOpacity,
          maxWidth: 900,
          textAlign: 'center',
        }}
      >
        <PersianText
          text="آماده ساخت ریل‌های واقعی"
          fontSize={42}
          color="#ffffff"
          weight={700}
        />
      </div>

      {/* Progress indicator at bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          width: 400,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: 2,
        }}
      >
        <div
          style={{
            width: `${(frame / 1800) * 100}%`,
            height: '100%',
            backgroundColor: '#00ff78',
            borderRadius: 2,
            boxShadow: '0 0 8px #00ff78',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
