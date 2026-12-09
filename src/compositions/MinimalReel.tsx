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

// ---------- Scene 1: Title Entrance (0 → 12s) ----------
const Scene1: React.FC<{title: string; subtitle: string}> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const titleY = spring({frame, fps, config: {damping: 180}, from: 60, to: 0});

  const figureScale = spring({
    frame: frame - 18,
    fps,
    config: {damping: 12},
    from: 0,
    to: 1,
  });

  // continuous subtle bounce after entrance
  const bounce = frame > 50 ? Math.sin((frame - 50) / 18) * 6 : 0;

  const lineProgress = interpolate(frame, [35, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subOpacity = interpolate(frame, [55, 90], [0, 1], {extrapolateRight: 'clamp'});

  // fade out near end of scene
  const sceneFade = interpolate(frame, [300, 360], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: sceneFade}}>
      <div style={{opacity: titleOpacity, transform: `translateY(${titleY}px)`, marginBottom: 50}}>
        <PersianText text={title} fontSize={64} color="#ffffff" weight={700} />
      </div>

      <div style={{transform: `scale(${Math.max(0, figureScale)}) translateY(${bounce}px)`, marginBottom: 35}}>
        <StickFigure color="#00ff78" size={180} />
      </div>

      <div style={{width: 320, height: 4, marginBottom: 45}}>
        <NeonLine progress={lineProgress} color="#00ff78" />
      </div>

      <div style={{opacity: subOpacity, maxWidth: 850, textAlign: 'center'}}>
        <PersianText text={subtitle} fontSize={34} color="#bbbbbb" weight={400} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 2: Icons + Concept (12 → 28s) ----------
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 16}, from: 0, to: 1});

  const icon1 = interpolate(frame, [10, 40], [0, 1], {extrapolateRight: 'clamp'});
  const icon2 = interpolate(frame, [40, 70], [0, 1], {extrapolateRight: 'clamp'});
  const icon3 = interpolate(frame, [70, 100], [0, 1], {extrapolateRight: 'clamp'});

  const textOpacity = interpolate(frame, [110, 150], [0, 1], {extrapolateRight: 'clamp'});
  const textY = spring({frame: frame - 110, fps, config: {damping: 160}, from: 40, to: 0});

  const sceneFade = interpolate(frame, [420, 480], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneFade,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{transform: `scale(${enter})`, marginBottom: 70}}>
        <PersianText text="سه مرحله ساده" fontSize={52} color="#ffffff" weight={700} />
      </div>

      <div style={{display: 'flex', gap: 55, marginBottom: 80}}>
        {[icon1, icon2, icon3].map((op, i) => (
          <div
            key={i}
            style={{
              opacity: op,
              transform: `scale(${op}) translateY(${Math.sin((frame + i * 20) / 15) * 8}px)`,
            }}
          >
            <svg width="90" height="90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#00ff78"
                strokeWidth="3.5"
                fill="none"
                style={{filter: 'drop-shadow(0 0 10px #00ff78)'}}
              />
              <text
                x="50"
                y="60"
                textAnchor="middle"
                fill="#00ff78"
                fontSize="32"
                fontWeight="700"
              >
                {i + 1}
              </text>
            </svg>
          </div>
        ))}
      </div>

      <div style={{opacity: textOpacity, transform: `translateY(${textY}px)`, maxWidth: 800}}>
        <PersianText
          text="ایده → ساخت → انتشار"
          fontSize={40}
          color="#00ff78"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 3: Stick figure focus (28 → 42s) ----------
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({frame, fps, config: {damping: 14}, from: 0.3, to: 1.15});
  const rotate = interpolate(frame, [0, 200], [0, 8], {extrapolateRight: 'clamp'});

  const textOpacity = interpolate(frame, [80, 130], [0, 1], {extrapolateRight: 'clamp'});
  const textY = spring({frame: frame - 80, fps, config: {damping: 150}, from: 50, to: 0});

  // continuous pulse
  const pulse = 1 + Math.sin(frame / 12) * 0.04;

  const sceneFade = interpolate(frame, [360, 420], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: sceneFade}}>
      <div
        style={{
          transform: `scale(${scale * pulse}) rotate(${rotate}deg)`,
          marginBottom: 50,
        }}
      >
        <StickFigure color="#00ff78" size={220} />
      </div>

      <div style={{opacity: textOpacity, transform: `translateY(${textY}px)`, maxWidth: 880}}>
        <PersianText
          text="انیمیشن پیوسته و روان"
          fontSize={44}
          color="#ffffff"
          weight={700}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 4: Final strong message (42 → 58s) ----------
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const mainOpacity = interpolate(frame, [0, 40], [0, 1], {extrapolateRight: 'clamp'});
  const mainY = spring({frame, fps, config: {damping: 140}, from: 70, to: 0});

  const lineProgress = interpolate(frame, [50, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subOpacity = interpolate(frame, [100, 150], [0, 1], {extrapolateRight: 'clamp'});

  // strong glow pulse
  const glow = 0.1 + Math.sin(frame / 20) * 0.06;

  return (
    <AbsoluteFill>
      {/* strong ambient glow */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,255,120,${glow}) 0%, transparent 65%)`,
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div style={{opacity: mainOpacity, transform: `translateY(${mainY}px)`, marginBottom: 40}}>
        <PersianText
          text="موتور آماده است"
          fontSize={68}
          color="#ffffff"
          weight={800}
        />
      </div>

      <div style={{width: 380, height: 5, marginBottom: 50}}>
        <NeonLine progress={lineProgress} color="#00ff78" />
      </div>

      <div style={{opacity: subOpacity, maxWidth: 900, textAlign: 'center'}}>
        <PersianText
          text="می‌تونیم ریل‌های واقعی بسازیم"
          fontSize={38}
          color="#00ff78"
          weight={600}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Main Composition ----------
export const MinimalReel: React.FC<Props> = ({title, subtitle}) => {
  const frame = useCurrentFrame();

  // global progress bar
  const progress = frame / 1800;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Scene 1: 0-12s (0-360 frames) */}
      <Sequence from={0} durationInFrames={360}>
        <Scene1 title={title} subtitle={subtitle} />
      </Sequence>

      {/* Scene 2: 12-28s (360-840 frames) */}
      <Sequence from={360} durationInFrames={480}>
        <Scene2 />
      </Sequence>

      {/* Scene 3: 28-42s (840-1260 frames) */}
      <Sequence from={840} durationInFrames={420}>
        <Scene3 />
      </Sequence>

      {/* Scene 4: 42-60s (1260-1800 frames) */}
      <Sequence from={1260} durationInFrames={540}>
        <Scene4 />
      </Sequence>

      {/* Global progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 420,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.12)',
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
