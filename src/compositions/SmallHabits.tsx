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

// ========== Scene 1: Hook (0-3s / 0-90 frames) ==========
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opacity = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
  const y = spring({frame, fps, config: {damping: 160}, from: 40, to: 0});
  const fadeOut = interpolate(frame, [70, 90], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: opacity * fadeOut, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `translateY(${y}px)`, maxWidth: 900, textAlign: 'center', padding: '0 40px'}}>
        <PersianText
          text="اکثر آدم‌ها فکر می‌کنن برای تغییر زندگی باید یه انقلاب بزرگ راه بندازن."
          fontSize={42}
          color="#ffffff"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// ========== Scene 2: Core Idea (3-10s / 90-300 frames) ==========
const SceneCore: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const scale = spring({frame, fps, config: {damping: 14}, from: 0.7, to: 1});
  const fadeOut = interpolate(frame, [180, 210], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: opacity * fadeOut, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${scale})`, maxWidth: 920, textAlign: 'center', padding: '0 30px'}}>
        <PersianText
          text="اما واقعیت اینه:"
          fontSize={36}
          color="#aaaaaa"
          weight={400}
        />
        <div style={{height: 30}} />
        <PersianText
          text="تغییرهای بزرگ، از عادت‌های خیلی کوچیک شروع می‌شن."
          fontSize={48}
          color="#00ff78"
          weight={700}
        />
      </div>
    </AbsoluteFill>
  );
};

// ========== Scene 3: Examples (10-22s / 300-660 frames) ==========
const SceneExamples: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bookOpacity = interpolate(frame, [0, 25], [0, 1], {extrapolateRight: 'clamp'});
  const bookY = spring({frame, fps, config: {damping: 150}, from: 50, to: 0});

  const walkOpacity = interpolate(frame, [120, 150], [0, 1], {extrapolateRight: 'clamp'});
  const walkY = spring({frame: frame - 120, fps, config: {damping: 150}, from: 50, to: 0});

  const fadeOut = interpolate(frame, [320, 360], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: fadeOut, justifyContent: 'center', alignItems: 'center', gap: 60}}>
      {/* Book example */}
      <div style={{opacity: bookOpacity, transform: `translateY(${bookY}px)`, textAlign: 'center'}}>
        <PersianText text="هر روز فقط ۲ صفحه کتاب" fontSize={40} color="#ffffff" weight={600} />
        <div style={{height: 16}} />
        <PersianText text="بعد از یک سال → ۲۴ کتاب" fontSize={44} color="#00ff78" weight={700} />
      </div>

      {/* Walk example */}
      <div style={{opacity: walkOpacity, transform: `translateY(${walkY}px)`, textAlign: 'center'}}>
        <PersianText text="هر روز فقط ۱۰ دقیقه پیاده‌روی" fontSize={40} color="#ffffff" weight={600} />
        <div style={{height: 16}} />
        <PersianText text="بعد از یک سال → بیش از ۶۰ ساعت حرکت" fontSize={42} color="#00ff78" weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ========== Scene 4: Compound Effect (22-35s / 660-1050 frames) ==========
const SceneCompound: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opacity = interpolate(frame, [0, 25], [0, 1], {extrapolateRight: 'clamp'});
  const scale = spring({frame, fps, config: {damping: 16}, from: 0.6, to: 1});

  // growing bar to show compound effect
  const barWidth = interpolate(frame, [40, 280], [40, 700], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [350, 390], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: opacity * fadeOut, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${scale})`, textAlign: 'center', maxWidth: 900}}>
        <PersianText
          text="عادت‌های کوچک مثل بهره‌ی مرکب عمل می‌کنن"
          fontSize={42}
          color="#ffffff"
          weight={700}
        />
        <div style={{height: 50}} />
        <PersianText
          text="اولش هیچی به چشم نمیاد..."
          fontSize={34}
          color="#aaaaaa"
          weight={400}
        />
        <div style={{height: 20}} />
        <PersianText
          text="ولی بعد از مدتی، نتایجش انفجاری می‌شه"
          fontSize={38}
          color="#00ff78"
          weight={600}
        />

        {/* Growing neon bar */}
        <div style={{marginTop: 60, width: 720, height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4}}>
          <div
            style={{
              width: barWidth,
              height: '100%',
              backgroundColor: '#00ff78',
              borderRadius: 4,
              boxShadow: '0 0 16px #00ff78',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ========== Scene 5: 1% Better (35-45s / 1050-1350 frames) ==========
const SceneOnePercent: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const figureScale = spring({frame, fps, config: {damping: 13}, from: 0.4, to: 1});
  const bounce = Math.sin(frame / 14) * 7;

  const textOpacity = interpolate(frame, [40, 80], [0, 1], {extrapolateRight: 'clamp'});

  const fadeOut = interpolate(frame, [260, 300], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: opacity * fadeOut, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${figureScale}) translateY(${bounce}px)`, marginBottom: 40}}>
        <StickFigure color="#00ff78" size={200} />
      </div>

      <div style={{opacity: textOpacity, textAlign: 'center', maxWidth: 900}}>
        <PersianText
          text="نیازی نیست از فردا آدم کاملاً متفاوتی بشی"
          fontSize={36}
          color="#cccccc"
          weight={400}
        />
        <div style={{height: 24}} />
        <PersianText
          text="فقط کافیه ۱٪ بهتر از دیروز باشی"
          fontSize={48}
          color="#00ff78"
          weight={700}
        />
      </div>
    </AbsoluteFill>
  );
};

// ========== Scene 6: Strong Closing (45-60s / 1350-1800 frames) ==========
const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opacity = interpolate(frame, [0, 25], [0, 1], {extrapolateRight: 'clamp'});
  const y = spring({frame, fps, config: {damping: 150}, from: 50, to: 0});

  const lineProgress = interpolate(frame, [40, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const finalOpacity = interpolate(frame, [120, 160], [0, 1], {extrapolateRight: 'clamp'});

  const glow = 0.09 + Math.sin(frame / 18) * 0.05;

  return (
    <AbsoluteFill style={{opacity, justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          position: 'absolute',
          width: 750,
          height: 750,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,255,120,${glow}) 0%, transparent 68%)`,
          top: '38%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div style={{transform: `translateY(${y}px)`, textAlign: 'center', maxWidth: 920}}>
        <PersianText
          text="عادت‌های کوچک رو دست‌کم نگیر"
          fontSize={46}
          color="#ffffff"
          weight={700}
        />

        <div style={{width: 360, height: 4, margin: '36px auto'}}>
          <NeonLine progress={lineProgress} color="#00ff78" />
        </div>

        <div style={{opacity: finalOpacity}}>
          <PersianText
            text="چون همون‌ها هستن که در نهایت، سرنوشتت رو می‌سازن."
            fontSize={40}
            color="#00ff78"
            weight={600}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ========== Main Composition ----------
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
      <Sequence from={0} durationInFrames={90}>
        <SceneHook />
      </Sequence>

      <Sequence from={90} durationInFrames={210}>
        <SceneCore />
      </Sequence>

      <Sequence from={300} durationInFrames={360}>
        <SceneExamples />
      </Sequence>

      <Sequence from={660} durationInFrames={390}>
        <SceneCompound />
      </Sequence>

      <Sequence from={1050} durationInFrames={300}>
        <SceneOnePercent />
      </Sequence>

      <Sequence from={1350} durationInFrames={450}>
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
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: 2,
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            backgroundColor: '#00ff78',
            borderRadius: 2,
            boxShadow: '0 0 10px #00ff78',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
