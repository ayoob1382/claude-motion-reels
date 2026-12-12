import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from 'remotion';
import {PersianText} from '../components/PersianText';

const ACCENT = '#00e676';
const WHITE = '#f2f2f2';
const MUTED = '#9a9a9a';

/** Skill v2: primary motion runs for FULL scene duration. No enter-then-freeze. */

const progressOf = (frame: number, len: number) =>
  interpolate(frame, [0, Math.max(1, len - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

const Figure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  walk?: boolean;
  opacity?: number;
}> = ({x, y, scale = 1, walk = false, opacity = 1}) => {
  const frame = useCurrentFrame();
  const phase = walk ? frame / 5 : 0;
  const legL = walk ? 22 + Math.sin(phase) * 24 : 16;
  const legR = walk ? 22 - Math.sin(phase) * 24 : 16;
  const arm = walk ? Math.sin(phase) * 16 : 8;
  const bob = walk ? Math.abs(Math.sin(phase)) * 6 : 0;

  return (
    <g
      transform={`translate(${x}, ${y - bob}) scale(${scale})`}
      opacity={opacity}
      stroke={ACCENT}
      strokeWidth={7}
      strokeLinecap="round"
      fill="none"
    >
      <circle cx={0} cy={-110} r={34} />
      <line x1={0} y1={-76} x2={0} y2={40} />
      <line x1={0} y1={-35} x2={-48} y2={18 + arm} />
      <line x1={0} y1={-35} x2={48} y2={18 - arm} />
      <line x1={0} y1={40} x2={-legL} y2={120} />
      <line x1={0} y1={40} x2={legR} y2={120} />
    </g>
  );
};

// 1. Map + figure — figure paces in place (stuck with knowledge)
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 150;
  const t = progressOf(frame, len);
  // continuous left-right pace across whole beat
  const pace = Math.sin(frame / 14) * 40;
  const textIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <g transform="translate(540, 780)">
          <rect
            x={-300}
            y={-220}
            width={600}
            height={440}
            rx={14}
            stroke={ACCENT}
            strokeWidth={8}
            fill="none"
            opacity={0.5 + t * 0.5}
          />
          <path
            d="M-200 -90 L-60 50 L100 -70 L220 30"
            stroke={ACCENT}
            strokeWidth={6}
            fill="none"
            strokeDasharray={600}
            strokeDashoffset={600 * (1 - t)}
          />
          <circle cx={-200} cy={-90} r={12} stroke={ACCENT} strokeWidth={5} fill="none" />
          <circle cx={220} cy={30} r={12} stroke={ACCENT} strokeWidth={5} fill="none" />
        </g>
        <Figure x={540 + pace} y={1480} scale={1.5} walk />
      </svg>
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="می‌دونی باید چیکار کنی" fontSize={46} color={WHITE} weight={700} />
        <div style={{height: 12}} />
        <PersianText text="پس چرا نمی‌کنی؟" fontSize={52} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 2. Books stack continuously across the whole beat
const SceneWrongBelief: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 150;
  const t = progressOf(frame, len);
  const count = 4;
  const textIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {Array.from({length: count}).map((_, i) => {
          // each book starts appearing spread across full duration
          const local = interpolate(t, [i / count, (i + 0.85) / count], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = 1280 - i * 95;
          return (
            <g key={i} opacity={local} transform={`translate(540, ${y + (1 - local) * 40})`}>
              <rect
                x={-210}
                y={-38}
                width={420}
                height={72}
                rx={8}
                stroke={ACCENT}
                strokeWidth={7}
                fill="none"
              />
              <line x1={-170} y1={-8} x2={170} y2={-8} stroke={ACCENT} strokeWidth={4} opacity={0.45} />
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="فکر می‌کنی مشکل" fontSize={44} color={MUTED} weight={500} />
        <div style={{height: 10}} />
        <PersianText text="کمبود اطلاعاته" fontSize={52} color={WHITE} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 3. Gap opens for the full beat
const SceneGap: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 150;
  const t = progressOf(frame, len);
  const gap = interpolate(t, [0, 1], [30, 240]);
  const textIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  const left = 540 - 120 - gap / 2;
  const right = 540 + 120 + gap / 2;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <circle cx={left} cy={1020} r={100} stroke={ACCENT} strokeWidth={8} fill="none" />
        <text x={left} y={1032} textAnchor="middle" fill={WHITE} fontSize={34} fontFamily="Vazirmatn, Tahoma, sans-serif">
          دانستن
        </text>
        <circle cx={right} cy={1020} r={100} stroke={ACCENT} strokeWidth={8} fill="none" />
        <text x={right} y={1032} textAnchor="middle" fill={WHITE} fontSize={34} fontFamily="Vazirmatn, Tahoma, sans-serif">
          انجام
        </text>
        <line
          x1={left + 105}
          y1={1020}
          x2={right - 105}
          y2={1020}
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={6}
          strokeDasharray="14 12"
        />
      </svg>
      <div style={{position: 'absolute', top: 180, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="مشکل اصلی" fontSize={42} color={MUTED} weight={500} />
        <div style={{height: 10}} />
        <PersianText text="فاصله‌ی دانستن و انجامه" fontSize={46} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 4. Map path draws full beat; ground path stays dim; figure idle sway
const SceneMapOnly: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 150;
  const t = progressOf(frame, len);
  const textIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const sway = Math.sin(frame / 16) * 12;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect x={160} y={460} width={760} height={440} rx={14} stroke={ACCENT} strokeWidth={8} fill="none" />
        <path
          d="M260 700 Q420 560 540 680 T820 620"
          stroke={ACCENT}
          strokeWidth={7}
          fill="none"
          strokeDasharray={900}
          strokeDashoffset={900 * (1 - t)}
          strokeLinecap="round"
        />
        <path
          d="M180 1420 Q400 1320 540 1280 T920 1180"
          stroke="rgba(0,230,118,0.2)"
          strokeWidth={10}
          fill="none"
          strokeDasharray="18 14"
        />
        <Figure x={240 + sway} y={1500} scale={1.45} walk={false} />
      </svg>
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="تا قدم برنداری" fontSize={50} color={WHITE} weight={700} />
        <div style={{height: 10}} />
        <PersianText text="روی نقشه می‌مونی" fontSize={44} color={MUTED} weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// 5. Orbit walk in circle — NOT whole-SVG rotate
const SceneSpin: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 140;
  const textIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  // continuous orbit for full beat
  const angle = (frame / len) * Math.PI * 2 * 1.25;
  const r = 160;
  const cx = 540;
  const cy = 1120;
  const x = cx + Math.cos(angle) * r;
  const y = cy + Math.sin(angle) * r * 0.55;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <ellipse
          cx={cx}
          cy={cy}
          rx={r}
          ry={r * 0.55}
          stroke="rgba(0,230,118,0.25)"
          strokeWidth={5}
          fill="none"
          strokeDasharray="12 12"
        />
        <Figure x={x} y={y} scale={1.4} walk />
      </svg>
      <div style={{position: 'absolute', top: 180, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="فقط یاد گرفتن" fontSize={50} color={WHITE} weight={700} />
        <div style={{height: 10}} />
        <PersianText text="یعنی درجا زدن" fontSize={48} color={ACCENT} weight={600} />
      </div>
    </AbsoluteFill>
  );
};

// 6. Walk + path draw for full beat
const SceneOneStep: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 170;
  const t = progressOf(frame, len);
  const textIn = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  const x = 140 + t * 620;
  const y = 1320 - t * 160;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <path
          d="M100 1340 Q320 1200 540 1140 T980 980"
          stroke={ACCENT}
          strokeWidth={12}
          fill="none"
          strokeDasharray={1400}
          strokeDashoffset={1400 * (1 - t)}
          strokeLinecap="round"
        />
        <Figure x={x} y={y} scale={1.5} walk />
      </svg>
      <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="این بار یاد نگیر" fontSize={44} color={MUTED} weight={500} />
        <div style={{height: 14}} />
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
      <Sequence from={0} durationInFrames={150}>
        <SceneHook />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <SceneWrongBelief />
      </Sequence>
      <Sequence from={300} durationInFrames={150}>
        <SceneGap />
      </Sequence>
      <Sequence from={450} durationInFrames={150}>
        <SceneMapOnly />
      </Sequence>
      <Sequence from={600} durationInFrames={140}>
        <SceneSpin />
      </Sequence>
      <Sequence from={740} durationInFrames={170}>
        <SceneOneStep />
      </Sequence>
    </AbsoluteFill>
  );
};
