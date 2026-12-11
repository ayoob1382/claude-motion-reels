import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';
import {PersianText} from '../components/PersianText';
import {StickFigure} from '../components/metaphors/StickFigure';

const NEON = '#00ff78';

// =====================================================
// Skill-decided scenes for "ترس از شروع"
// =====================================================

// 1. آدم جلوی در بسته (تعلل و ترس)
const SceneHesitation: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14}, from: 0, to: 1});
  const fadeOut = interpolate(frame, [130, 160], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        {/* Closed door */}
        <rect
          x="380"
          y="900"
          width="320"
          height="420"
          rx="8"
          stroke={NEON}
          strokeWidth="4"
          fill="none"
          opacity={enter}
        />
        {/* Door handle */}
        <circle cx="650" cy="1120" r="12" stroke={NEON} strokeWidth="3" fill="none" opacity={enter} />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1280,
          transform: 'translateX(-50%)',
          opacity: enter,
        }}
      >
        <StickFigure scale={1.1} pose="stand" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [30, 60], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="اکثر کارها رو شروع نمی‌کنیم\nچون فکر می‌کنیم باید آماده باشیم"
          fontSize={40}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// 2. دایره‌ای که هیچ‌وقت کامل نمی‌شه (آمادگی کامل نمیاد)
const SceneNeverReady: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 180], [0.15, 0.82], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [200, 240], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference * (1 - progress);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <circle
          cx="540"
          cy="1100"
          r={radius}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="6"
          fill="none"
        />
        <circle
          cx="540"
          cy="1100"
          r={radius}
          stroke={NEON}
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
          transform="rotate(-90 540 1100)"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 50], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="اما آمادگی کامل\nهیچ‌وقت نمیاد"
          fontSize={44}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// 3. یه قدم برمی‌داره و مسیر روشن می‌شه
const SceneFirstStep: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = spring({frame: frame - 20, fps, config: {damping: 12}, from: 0, to: 1});
  const pathProgress = interpolate(frame, [40, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [220, 260], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        {/* Path that lights up */}
        <path
          d="M200 1300 Q400 1250 540 1200 T880 1100"
          stroke={NEON}
          strokeWidth="4"
          fill="none"
          strokeDasharray="800"
          strokeDashoffset={800 * (1 - pathProgress)}
          strokeLinecap="round"
          opacity={0.9}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 180 + step * 120,
          top: 1180,
        }}
      >
        <StickFigure scale={1.1} pose="walk" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [15, 45], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="شروع کردن خودش\nباعث آمادگی می‌شه"
          fontSize={42}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// 4. خط کج و ناقص (اولین قدم ناقصه)
const SceneImperfect: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [10, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [180, 220], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <path
          d="M200 1100 C300 1050, 380 1180, 480 1120 S650 1080, 780 1150 S900 1200, 920 1180"
          stroke={NEON}
          strokeWidth="5"
          fill="none"
          strokeDasharray="900"
          strokeDashoffset={900 * (1 - draw)}
          strokeLinecap="round"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 50], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="اولین قدم همیشه\nنامرتب و ناقصه"
          fontSize={44}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// 5. جدا شدن از نقطه صفر
const SceneLeaveZero: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const move = spring({frame: frame - 30, fps, config: {damping: 14}, from: 0, to: 1});
  const fadeOut = interpolate(frame, [200, 240], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        {/* Origin point */}
        <circle cx="280" cy="1200" r="10" stroke={NEON} strokeWidth="3" fill="none" />
        <text x="280" y="1250" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="22">
          صفر
        </text>

        {/* Moving line */}
        <line
          x1="280"
          y1="1200"
          x2={280 + move * 420}
          y2={1200 - move * 80}
          stroke={NEON}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 220 + move * 420,
          top: 1080 - move * 80,
        }}
      >
        <StickFigure scale={1} pose="walk" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 50], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="همون قدم ناقص\nتنها چیزیه که تو رو جدا می‌کنه"
          fontSize={40}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// 6. در باز می‌شه + دعوت به عمل
const SceneStartNow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const doorOpen = spring({frame: frame - 20, fps, config: {damping: 16}, from: 0, to: 1});
  const glow = 0.08 + Math.sin(frame / 14) * 0.05;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,255,120,${glow}) 0%, transparent 70%)`,
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        {/* Door frame */}
        <rect x="390" y="920" width="300" height="400" rx="6" stroke={NEON} strokeWidth="4" fill="none" />

        {/* Opening door (perspective-ish) */}
        <path
          d={`M390 920 L${390 + 280 * doorOpen} ${920 - 30 * doorOpen} L${390 + 280 * doorOpen} ${1320 - 30 * doorOpen} L390 1320 Z`}
          stroke={NEON}
          strokeWidth="3"
          fill="none"
          opacity={0.9}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1280,
          transform: 'translateX(-50%)',
          opacity: interpolate(frame, [40, 70], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <StickFigure scale={1.2} pose="walk" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [30, 60], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="منتظر کامل شدن نباش" fontSize={40} color="#cccccc" weight={500} />
        <div style={{height: 20}} />
        <PersianText text="شروع کن." fontSize={52} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// =====================================================
// Main Composition
// =====================================================
export const FearOfStarting: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = 160 + 240 + 260 + 220 + 240 + 240; // ~45s
  const progress = frame / totalFrames;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={160}>
        <SceneHesitation />
      </Sequence>

      <Sequence from={160} durationInFrames={240}>
        <SceneNeverReady />
      </Sequence>

      <Sequence from={400} durationInFrames={260}>
        <SceneFirstStep />
      </Sequence>

      <Sequence from={660} durationInFrames={220}>
        <SceneImperfect />
      </Sequence>

      <Sequence from={880} durationInFrames={240}>
        <SceneLeaveZero />
      </Sequence>

      <Sequence from={1120} durationInFrames={240}>
        <SceneStartNow />
      </Sequence>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 400,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.12)',
          borderRadius: 2,
        }}
      >
        <div
          style={{
            width: `${Math.min(progress * 100, 100)}%`,
            height: '100%',
            backgroundColor: NEON,
            borderRadius: 2,
            boxShadow: `0 0 10px ${NEON}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
