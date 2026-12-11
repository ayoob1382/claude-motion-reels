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
import {GrowingSeed} from '../components/metaphors/GrowingSeed';
import {Snowball} from '../components/metaphors/Snowball';
import {StackingItems} from '../components/metaphors/StackingItems';
import {RisingSteps} from '../components/metaphors/RisingSteps';
import {StickFigure} from '../components/metaphors/StickFigure';

const NEON = '#00ff78';

// ==================== Scene 1: Big goal feels overwhelming ====================
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 14}, from: 0, to: 1});
  const mountainH = interpolate(frame, [8, 55], [30, 240], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [115, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <path
          d={`M160 1450 L540 ${1450 - mountainH} L920 1450 Z`}
          stroke={NEON}
          strokeWidth="4"
          fill="none"
          opacity={enter}
        />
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
        <StickFigure scale={0.85} pose="lookUp" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [35, 65], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="اکثر آدم‌ها فکر می‌کنن\nباید یه انقلاب بزرگ راه بندازن"
          fontSize={40}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 2: Small habit = Growing seed ====================
const SceneSeed: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [220, 270], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 980,
          transform: 'translateX(-50%)',
        }}
      >
        <GrowingSeed />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [25, 55], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="اما تغییرهای بزرگ\nاز عادت‌های خیلی کوچیک شروع می‌شن"
          fontSize={42}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 3: Daily reading → Stacking books ====================
const SceneBooks: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [280, 330], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <div
        style={{
          position: 'absolute',
          left: 180,
          top: 1050,
        }}
      >
        <StickFigure scale={1.15} pose="read" />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 520,
          top: 980,
        }}
      >
        <StackingItems count={6} />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 240,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="هر روز فقط ۲ صفحه کتاب" fontSize={40} color="#ffffff" weight={600} />
        <div style={{height: 16}} />
        <PersianText text="بعد از یک سال → ۲۴ کتاب" fontSize={44} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 4: Daily walk → Path of footsteps ====================
const SceneWalk: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [250, 300], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const steps = Array.from({length: 10}, (_, i) => i);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <path
          d="M140 1420 Q380 1360 540 1300 T940 1180"
          stroke="rgba(0,255,120,0.22)"
          strokeWidth="3"
          fill="none"
        />

        {steps.map((i) => {
          const t = i / 9;
          const x = 140 + t * 800;
          const y = 1420 - t * 240 + Math.sin(t * 7) * 18;
          const appear = interpolate(frame, [12 + i * 16, 30 + i * 16], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="13"
              ry="7"
              stroke={NEON}
              strokeWidth="2.5"
              fill="none"
              opacity={appear}
              transform={`rotate(${-12 + t * 18}, ${x}, ${y})`}
            />
          );
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 860,
          top: 1080,
          opacity: interpolate(frame, [130, 160], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <StickFigure scale={0.95} pose="walk" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 240,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="هر روز فقط ۱۰ دقیقه پیاده‌روی" fontSize={38} color="#ffffff" weight={600} />
        <div style={{height: 14}} />
        <PersianText text="بعد از یک سال → بیش از ۶۰ ساعت" fontSize={40} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 5: Compound effect = Snowball ====================
const SceneSnowball: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [280, 330], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1050,
          transform: 'translateX(-50%)',
        }}
      >
        <Snowball />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 1180,
          opacity: interpolate(frame, [0, 30, 90, 130], [1, 1, 0.4, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <StickFigure scale={0.9} pose="push" />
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
          text="عادت‌های کوچک مثل بهره‌ی مرکب\nاولش هیچی به چشم نمیاد..."
          fontSize={38}
          color="#ffffff"
          weight={600}
        />
        <div style={{height: 18}} />
        <PersianText text="ولی بعداً نتایجش انفجاری می‌شه" fontSize={40} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 6: 1% better = Rising steps ====================
const SceneOnePercent: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [170, 210], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 980,
          transform: 'translateX(-50%)',
        }}
      >
        <RisingSteps count={7} />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 780,
          top: 920,
          opacity: interpolate(frame, [90, 120], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <StickFigure scale={0.95} pose="happy" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [12, 42], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="نیازی نیست از فردا آدم کاملاً متفاوتی بشی"
          fontSize={36}
          color="#cccccc"
          weight={400}
        />
        <div style={{height: 18}} />
        <PersianText text="فقط کافیه ۱٪ بهتر از دیروز باشی" fontSize={44} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 7: Closing ====================
const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({frame, fps, config: {damping: 13}, from: 0.4, to: 1});
  const glow = 0.09 + Math.sin(frame / 15) * 0.05;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,255,120,${glow}) 0%, transparent 70%)`,
          top: '42%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 1020,
          transform: `translateX(-50%) scale(${scale})`,
        }}
      >
        <StickFigure scale={1.4} pose="happy" />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 300,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [18, 48], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="عادت‌های کوچک رو دست‌کم نگیر"
          fontSize={44}
          color="#ffffff"
          weight={700}
        />
        <div style={{height: 26}} />
        <PersianText
          text="چون همون‌ها هستن که\nدر نهایت سرنوشتت رو می‌سازن"
          fontSize={40}
          color={NEON}
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Main Composition ====================
export const SmallHabits: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / 1800;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={150}>
        <SceneHook />
      </Sequence>

      <Sequence from={150} durationInFrames={270}>
        <SceneSeed />
      </Sequence>

      <Sequence from={420} durationInFrames={330}>
        <SceneBooks />
      </Sequence>

      <Sequence from={750} durationInFrames={300}>
        <SceneWalk />
      </Sequence>

      <Sequence from={1050} durationInFrames={330}>
        <SceneSnowball />
      </Sequence>

      <Sequence from={1380} durationInFrames={210}>
        <SceneOnePercent />
      </Sequence>

      <Sequence from={1590} durationInFrames={210}>
        <SceneClosing />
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
            width: `${progress * 100}%`,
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
