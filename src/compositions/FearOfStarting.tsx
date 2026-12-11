import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from 'remotion';
import {PersianText} from '../components/PersianText';

const ACCENT = '#00e676';
const WHITE = '#f2f2f2';
const MUTED = '#9a9a9a';

/**
 * Built strictly by skills/persian-motion-explainer/SKILL.md
 * - Subject fills ~70-85% of active frame
 * - Short on-screen text
 * - Continuous meaningful motion
 * - No progress bar / step numbers
 */

const Figure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: 'stand' | 'walk' | 'hesitate' | 'reach';
  opacity?: number;
}> = ({x, y, scale = 1, pose = 'stand', opacity = 1}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 11) * 4;

  const legL =
    pose === 'walk'
      ? 28 + Math.sin(frame / 5.5) * 22
      : pose === 'hesitate'
        ? 12 + Math.sin(frame / 9) * 8
        : 18;
  const legR =
    pose === 'walk'
      ? 28 - Math.sin(frame / 5.5) * 22
      : pose === 'hesitate'
        ? 12 - Math.sin(frame / 9) * 8
        : 18;
  const armR =
    pose === 'reach' ? -55 : pose === 'hesitate' ? 18 + Math.sin(frame / 10) * 10 : 28;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={opacity}
      stroke={ACCENT}
      strokeWidth={7}
      strokeLinecap="round"
      fill="none"
    >
      <circle cx={0} cy={-110} r={34} />
      <line x1={0} y1={-76} x2={0} y2={40} />
      <line x1={0} y1={-35} x2={-48} y2={15 + sway} />
      <line x1={0} y1={-35} x2={48} y2={armR} />
      <line x1={0} y1={40} x2={-legL} y2={120} />
      <line x1={0} y1={40} x2={legR} y2={120} />
    </g>
  );
};

// 1. Closed door + hesitation
const SceneHesitation: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 15}, from: 0, to: 1});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Large door ~80% of useful width */}
        <g opacity={enter}>
          <rect
            x={200}
            y={520}
            width={680}
            height={900}
            rx={16}
            stroke={ACCENT}
            strokeWidth={10}
            fill="none"
          />
          <circle cx={780} cy={1000} r={22} stroke={ACCENT} strokeWidth={8} fill="none" />
          <line x1={780} y1={1000} x2={820} y2={1000} stroke={ACCENT} strokeWidth={8} />
        </g>
        <Figure x={540} y={1550} scale={1.55} pose="hesitate" opacity={enter} />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 160,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 45], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="شروع نمی‌کنیم" fontSize={58} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="چون آماده نیستیم" fontSize={40} color={MUTED} weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// 2. Incomplete circle
const SceneNeverReady: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 150], [0.1, 0.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const r = 320;
  const c = 2 * Math.PI * r;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle cx={540} cy={1020} r={r} stroke="rgba(255,255,255,0.12)" strokeWidth={16} fill="none" />
        <circle
          cx={540}
          cy={1020}
          r={r}
          stroke={ACCENT}
          strokeWidth={16}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
          strokeLinecap="round"
          transform="rotate(-90 540 1020)"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 200,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [12, 35], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="آمادگی کامل" fontSize={56} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="هیچ‌وقت نمیاد" fontSize={48} color={ACCENT} weight={600} />
      </div>
    </AbsoluteFill>
  );
};

// 3. First step + path lights
const SceneFirstStep: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = spring({frame: frame - 12, fps, config: {damping: 13}, from: 0, to: 1});
  const pathDraw = interpolate(frame, [25, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <path
          d="M80 1450 Q300 1280 540 1180 T1000 1000"
          stroke={ACCENT}
          strokeWidth={12}
          fill="none"
          strokeDasharray={1400}
          strokeDashoffset={1400 * (1 - pathDraw)}
          strokeLinecap="round"
        />
        <Figure
          x={120 + step * 320}
          y={1420 - step * 120}
          scale={1.55}
          pose="walk"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 170,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 32], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="شروع کردن" fontSize={58} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="باعث آمادگی می‌شه" fontSize={42} color={MUTED} weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// 4. Crooked imperfect line
const SceneImperfect: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [8, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <path
          d="M60 1150 C220 980, 360 1280, 520 1100 S740 980, 900 1180 S1020 1280, 1040 1220"
          stroke={ACCENT}
          strokeWidth={14}
          fill="none"
          strokeDasharray={1600}
          strokeDashoffset={1600 * (1 - draw)}
          strokeLinecap="round"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 200,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [18, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="اولین قدم" fontSize={58} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="همیشه ناقصه" fontSize={50} color={ACCENT} weight={600} />
      </div>
    </AbsoluteFill>
  );
};

// 5. Leave zero
const SceneLeaveZero: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const move = spring({frame: frame - 18, fps, config: {damping: 14}, from: 0, to: 1});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle cx={160} cy={1180} r={28} stroke={ACCENT} strokeWidth={8} fill="none" />
        <text
          x={160}
          y={1265}
          textAnchor="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize={34}
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          صفر
        </text>
        <line
          x1={160}
          y1={1180}
          x2={160 + move * 620}
          y2={1180 - move * 200}
          stroke={ACCENT}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <Figure
          x={160 + move * 620}
          y={1180 - move * 200}
          scale={1.5}
          pose="walk"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 180,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [12, 35], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="همون قدم ناقص" fontSize={52} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="تو رو جدا می‌کنه" fontSize={44} color={MUTED} weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// 6. Door opens + CTA
const SceneStartNow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const open = spring({frame: frame - 12, fps, config: {damping: 13}, from: 0, to: 1});
  const glow = 0.12 + Math.sin(frame / 15) * 0.05;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,230,118,${glow}) 0%, transparent 70%)`,
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x={220} y={560} width={640} height={820} rx={14} stroke={ACCENT} strokeWidth={10} fill="none" />
        <path
          d={`M220 560 L${220 + 560 * open} ${560 - 50 * open} L${220 + 560 * open} ${1380 - 50 * open} L220 1380 Z`}
          stroke={ACCENT}
          strokeWidth={8}
          fill="none"
        />
        <Figure
          x={540}
          y={1520}
          scale={1.55}
          pose="walk"
          opacity={interpolate(frame, [30, 55], [0, 1], {extrapolateRight: 'clamp'})}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 170,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 45], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="منتظر نباش" fontSize={48} color={MUTED} weight={500} />
        <div style={{height: 16}} />
        <PersianText text="شروع کن." fontSize={68} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

export const FearOfStarting: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050505',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={140}>
        <SceneHesitation />
      </Sequence>
      <Sequence from={140} durationInFrames={160}>
        <SceneNeverReady />
      </Sequence>
      <Sequence from={300} durationInFrames={160}>
        <SceneFirstStep />
      </Sequence>
      <Sequence from={460} durationInFrames={140}>
        <SceneImperfect />
      </Sequence>
      <Sequence from={600} durationInFrames={160}>
        <SceneLeaveZero />
      </Sequence>
      <Sequence from={760} durationInFrames={180}>
        <SceneStartNow />
      </Sequence>
    </AbsoluteFill>
  );
};
