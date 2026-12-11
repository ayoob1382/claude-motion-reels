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
 * Pipeline: YouTube-style topic/script → persian-motion-explainer scenario → Remotion
 * Topic: فاصله بین دانستن و انجام دادن
 */

const Figure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: 'stand' | 'walk' | 'spin' | 'hold';
  opacity?: number;
}> = ({x, y, scale = 1, pose = 'stand', opacity = 1}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 11) * 4;
  const spin = pose === 'spin' ? (frame * 6) % 360 : 0;

  const legL =
    pose === 'walk'
      ? 28 + Math.sin(frame / 5.5) * 22
      : pose === 'spin'
        ? 18 + Math.sin(frame / 4) * 10
        : 18;
  const legR =
    pose === 'walk'
      ? 28 - Math.sin(frame / 5.5) * 22
      : pose === 'spin'
        ? 18 - Math.sin(frame / 4) * 10
        : 18;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale}) rotate(${spin})`}
      opacity={opacity}
      stroke={ACCENT}
      strokeWidth={7}
      strokeLinecap="round"
      fill="none"
    >
      <circle cx={0} cy={-110} r={34} />
      <line x1={0} y1={-76} x2={0} y2={40} />
      <line x1={0} y1={-35} x2={-48} y2={15 + sway} />
      <line
        x1={0}
        y1={-35}
        x2={pose === 'hold' ? 55 : 48}
        y2={pose === 'hold' ? -20 : 28}
      />
      <line x1={0} y1={40} x2={-legL} y2={120} />
      <line x1={0} y1={40} x2={legR} y2={120} />
    </g>
  );
};

// 1. Knows but doesn't act — map in hand, frozen
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14}, from: 0, to: 1});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Large map */}
        <g opacity={enter} transform="translate(540, 820)">
          <rect x={-280} y={-200} width={560} height={400} rx={12} stroke={ACCENT} strokeWidth={8} fill="none" />
          <path d="M-180 -80 L-40 40 L80 -60 L200 20" stroke={ACCENT} strokeWidth={6} fill="none" opacity={0.7} />
          <circle cx={-180} cy={-80} r={12} stroke={ACCENT} strokeWidth={5} fill="none" />
          <circle cx={200} cy={20} r={12} stroke={ACCENT} strokeWidth={5} fill="none" />
        </g>
        <Figure x={540} y={1450} scale={1.5} pose="hold" opacity={enter} />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 160,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [18, 42], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="می‌دونی باید چیکار کنی" fontSize={48} color={WHITE} weight={700} />
        <div style={{height: 14}} />
        <PersianText text="پس چرا نمی‌کنی؟" fontSize={52} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 2. Wrong belief — stacking knowledge
const SceneWrongBelief: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const books = [0, 1, 2, 3].map((i) => {
    const t = spring({
      frame: frame - i * 12,
      fps,
      config: {damping: 14},
      from: 0,
      to: 1,
    });
    return {i, t};
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {books.map(({i, t}) => (
          <g
            key={i}
            opacity={t}
            transform={`translate(540, ${1180 - i * 90}) scale(${0.9 + t * 0.1})`}
          >
            <rect
              x={-200}
              y={-40}
              width={400}
              height={70}
              rx={8}
              stroke={ACCENT}
              strokeWidth={7}
              fill="none"
            />
            <line x1={-160} y1={-10} x2={160} y2={-10} stroke={ACCENT} strokeWidth={4} opacity={0.5} />
          </g>
        ))}
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 180,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 30], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="فکر می‌کنی مشکل" fontSize={44} color={MUTED} weight={500} />
        <div style={{height: 12}} />
        <PersianText text="کمبود اطلاعاته" fontSize={54} color={WHITE} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 3. The real gap
const SceneGap: React.FC = () => {
  const frame = useCurrentFrame();
  const gap = interpolate(frame, [10, 90], [40, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle cx={280} cy={1000} r={90} stroke={ACCENT} strokeWidth={8} fill="none" />
        <text
          x={280}
          y={1012}
          textAnchor="middle"
          fill={WHITE}
          fontSize={32}
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          دانستن
        </text>

        <circle cx={800} cy={1000} r={90} stroke={ACCENT} strokeWidth={8} fill="none" />
        <text
          x={800}
          y={1012}
          textAnchor="middle"
          fill={WHITE}
          fontSize={32}
          fontFamily="Vazirmatn, Tahoma, sans-serif"
        >
          انجام
        </text>

        {/* Gap visual */}
        <line
          x1={380}
          y1={1000}
          x2={380 + gap}
          y2={1000}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={6}
          strokeDasharray="16 12"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 200,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [8, 28], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="مشکل اصلی" fontSize={44} color={MUTED} weight={500} />
        <div style={{height: 12}} />
        <PersianText text="فاصله‌ی دانستن و انجامه" fontSize={48} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 4. Map lit, ground path dark until step
const SceneMapOnly: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14}, from: 0, to: 1});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Bright map */}
        <g opacity={enter}>
          <rect x={180} y={480} width={720} height={420} rx={14} stroke={ACCENT} strokeWidth={8} fill="none" />
          <path
            d="M280 700 Q400 600 540 680 T800 640"
            stroke={ACCENT}
            strokeWidth={6}
            fill="none"
            opacity={0.85}
          />
        </g>

        {/* Dim ground path */}
        <path
          d="M200 1400 Q400 1320 540 1280 T900 1200"
          stroke="rgba(0,230,118,0.18)"
          strokeWidth={10}
          fill="none"
          strokeDasharray="20 16"
        />

        <Figure x={260} y={1480} scale={1.45} pose="stand" opacity={enter} />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 160,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [12, 32], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="تا قدم برنداری" fontSize={50} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="روی نقشه می‌مونی" fontSize={46} color={MUTED} weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// 5. Spinning in place — habit of only learning
const SceneSpin: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14}, from: 0, to: 1});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle
          cx={540}
          cy={1100}
          r={180}
          stroke="rgba(0,230,118,0.2)"
          strokeWidth={6}
          fill="none"
          strokeDasharray="14 14"
        />
        <Figure x={540} y={1100} scale={1.5} pose="spin" opacity={enter} />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 200,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 30], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="فقط یاد گرفتن" fontSize={50} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="یعنی درجا زدن" fontSize={48} color={ACCENT} weight={600} />
      </div>
    </AbsoluteFill>
  );
};

// 6. One step — CTA
const SceneOneStep: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = spring({frame: frame - 15, fps, config: {damping: 13}, from: 0, to: 1});
  const pathDraw = interpolate(frame, [20, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <path
          d="M120 1300 Q320 1180 540 1120 T960 1000"
          stroke={ACCENT}
          strokeWidth={12}
          fill="none"
          strokeDasharray={1400}
          strokeDashoffset={1400 * (1 - pathDraw)}
          strokeLinecap="round"
        />
        <Figure
          x={160 + step * 300}
          y={1280 - step * 90}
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
        <PersianText text="این بار یاد نگیر" fontSize={46} color={MUTED} weight={500} />
        <div style={{height: 16}} />
        <PersianText text="یه قدم بردار." fontSize={60} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

export const KnowingVsDoing: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050505',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} durationInFrames={140}>
        <SceneHook />
      </Sequence>
      <Sequence from={140} durationInFrames={150}>
        <SceneWrongBelief />
      </Sequence>
      <Sequence from={290} durationInFrames={150}>
        <SceneGap />
      </Sequence>
      <Sequence from={440} durationInFrames={150}>
        <SceneMapOnly />
      </Sequence>
      <Sequence from={590} durationInFrames={140}>
        <SceneSpin />
      </Sequence>
      <Sequence from={730} durationInFrames={170}>
        <SceneOneStep />
      </Sequence>
    </AbsoluteFill>
  );
};
