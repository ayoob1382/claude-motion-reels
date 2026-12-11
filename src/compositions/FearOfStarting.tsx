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
const WHITE = '#f0f0f0';

// =====================================================
// Explainer-video skill rules applied:
// - Subject fills ~80% of frame
// - Few words on screen
// - Continuous motion, no chrome
// - One visual world throughout
// =====================================================

// Simple large stick figure
const Figure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: 'stand' | 'walk' | 'hesitate' | 'reach';
  opacity?: number;
}> = ({x, y, scale = 1, pose = 'stand', opacity = 1}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 12) * 3;

  const legL =
    pose === 'walk'
      ? 25 + Math.sin(frame / 6) * 18
      : pose === 'hesitate'
        ? 10 + Math.sin(frame / 8) * 6
        : 15;
  const legR =
    pose === 'walk'
      ? 25 - Math.sin(frame / 6) * 18
      : pose === 'hesitate'
        ? 10 - Math.sin(frame / 8) * 6
        : 15;

  const armR =
    pose === 'reach' ? -50 : pose === 'hesitate' ? 20 + Math.sin(frame / 10) * 8 : 25;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={opacity}
      stroke={ACCENT}
      strokeWidth={6}
      strokeLinecap="round"
      fill="none"
    >
      {/* head */}
      <circle cx={0} cy={-90} r={28} />
      {/* body */}
      <line x1={0} y1={-62} x2={0} y2={30} />
      {/* arms */}
      <line x1={0} y1={-30} x2={-40} y2={10 + sway} />
      <line x1={0} y1={-30} x2={40} y2={armR} />
      {/* legs */}
      <line x1={0} y1={30} x2={-legL} y2={100} />
      <line x1={0} y1={30} x2={legR} y2={100} />
    </g>
  );
};

// -----------------------------------------------------
// Scene 1: Hesitation in front of a big closed door
// -----------------------------------------------------
const SceneHesitation: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16}, from: 0, to: 1});
  const doorScale = interpolate(frame, [0, 40], [0.85, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Large closed door – fills most of the frame */}
        <g transform={`translate(540, 980) scale(${doorScale})`}>
          <rect
            x={-220}
            y={-320}
            width={440}
            height={640}
            rx={12}
            stroke={ACCENT}
            strokeWidth={8}
            fill="none"
            opacity={enter}
          />
          {/* handle */}
          <circle cx={140} cy={20} r={18} stroke={ACCENT} strokeWidth={6} fill="none" opacity={enter} />
          <line x1={140} y1={20} x2={170} y2={20} stroke={ACCENT} strokeWidth={6} opacity={enter} />
        </g>

        <Figure x={540} y={1480} scale={1.35} pose="hesitate" opacity={enter} />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 220,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [25, 55], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="شروع نمی‌کنیم" fontSize={56} color={WHITE} weight={700} />
        <div style={{height: 16}} />
        <PersianText text="چون آماده نیستیم" fontSize={40} color="#aaaaaa" weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------
// Scene 2: Circle that never completes
// -----------------------------------------------------
const SceneNeverReady: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 160], [0.12, 0.78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const r = 260;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - progress);

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle
          cx={540}
          cy={1000}
          r={r}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={14}
          fill="none"
        />
        <circle
          cx={540}
          cy={1000}
          r={r}
          stroke={ACCENT}
          strokeWidth={14}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 540 1000)"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [15, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="آمادگی کامل" fontSize={52} color={WHITE} weight={700} />
        <div style={{height: 14}} />
        <PersianText text="هیچ‌وقت نمیاد" fontSize={44} color={ACCENT} weight={600} />
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------
// Scene 3: First step + path lights up
// -----------------------------------------------------
const SceneFirstStep: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = spring({frame: frame - 15, fps, config: {damping: 14}, from: 0, to: 1});
  const pathDraw = interpolate(frame, [30, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Wide glowing path */}
        <path
          d="M140 1400 Q340 1280 540 1200 T940 1050"
          stroke={ACCENT}
          strokeWidth={10}
          fill="none"
          strokeDasharray={1200}
          strokeDashoffset={1200 * (1 - pathDraw)}
          strokeLinecap="round"
          opacity={0.95}
        />

        <Figure
          x={180 + step * 280}
          y={1380 - step * 90}
          scale={1.4}
          pose="walk"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 240,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 35], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="شروع کردن" fontSize={56} color={WHITE} weight={700} />
        <div style={{height: 14}} />
        <PersianText text="باعث آمادگی می‌شه" fontSize={42} color="#bbbbbb" weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------
// Scene 4: Imperfect crooked line
// -----------------------------------------------------
const SceneImperfect: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [8, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <path
          d="M120 1100 C260 980, 380 1220, 520 1080 S720 980, 860 1140 S980 1220, 1000 1180"
          stroke={ACCENT}
          strokeWidth={12}
          fill="none"
          strokeDasharray={1400}
          strokeDashoffset={1400 * (1 - draw)}
          strokeLinecap="round"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 45], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="اولین قدم" fontSize={56} color={WHITE} weight={700} />
        <div style={{height: 14}} />
        <PersianText text="همیشه ناقصه" fontSize={48} color={ACCENT} weight={600} />
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------
// Scene 5: Leaving zero
// -----------------------------------------------------
const SceneLeaveZero: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const move = spring({frame: frame - 20, fps, config: {damping: 15}, from: 0, to: 1});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Big origin point */}
        <circle cx={200} cy={1200} r={22} stroke={ACCENT} strokeWidth={7} fill="none" />
        <text
          x={200}
          y={1280}
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize={32}
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          صفر
        </text>

        {/* Growing line */}
        <line
          x1={200}
          y1={1200}
          x2={200 + move * 520}
          y2={1200 - move * 160}
          stroke={ACCENT}
          strokeWidth={8}
          strokeLinecap="round"
        />

        <Figure
          x={200 + move * 520}
          y={1200 - move * 160}
          scale={1.35}
          pose="walk"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 240,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [15, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="همون قدم ناقص" fontSize={48} color={WHITE} weight={700} />
        <div style={{height: 14}} />
        <PersianText text="تو رو جدا می‌کنه" fontSize={44} color="#bbbbbb" weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------
// Scene 6: Door opens + final call
// -----------------------------------------------------
const SceneStartNow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const open = spring({frame: frame - 15, fps, config: {damping: 14}, from: 0, to: 1});
  const glow = 0.1 + Math.sin(frame / 16) * 0.06;

  return (
    <AbsoluteFill>
      {/* Soft glow behind door */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,230,118,${glow}) 0%, transparent 70%)`,
          top: '42%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Door frame – large */}
        <rect
          x={300}
          y={720}
          width={480}
          height={620}
          rx={10}
          stroke={ACCENT}
          strokeWidth={8}
          fill="none"
        />

        {/* Opening door panel */}
        <path
          d={`M300 720 L${300 + 420 * open} ${720 - 40 * open} L${300 + 420 * open} ${1340 - 40 * open} L300 1340 Z`}
          stroke={ACCENT}
          strokeWidth={6}
          fill="none"
          opacity={0.95}
        />

        <Figure
          x={540}
          y={1450}
          scale={1.4}
          pose="walk"
          opacity={interpolate(frame, [35, 60], [0, 1], {extrapolateRight: 'clamp'})}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 240,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [25, 50], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="منتظر نباش" fontSize={48} color="#aaaaaa" weight={500} />
        <div style={{height: 20}} />
        <PersianText text="شروع کن." fontSize={64} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// =====================================================
// Main Composition
// =====================================================
export const FearOfStarting: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050505',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={150}>
        <SceneHesitation />
      </Sequence>

      <Sequence from={150} durationInFrames={180}>
        <SceneNeverReady />
      </Sequence>

      <Sequence from={330} durationInFrames={180}>
        <SceneFirstStep />
      </Sequence>

      <Sequence from={510} durationInFrames={150}>
        <SceneImperfect />
      </Sequence>

      <Sequence from={660} durationInFrames={170}>
        <SceneLeaveZero />
      </Sequence>

      <Sequence from={830} durationInFrames={190}>
        <SceneStartNow />
      </Sequence>
    </AbsoluteFill>
  );
};
