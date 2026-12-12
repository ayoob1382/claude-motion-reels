import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';

/**
 * Visual contract (user):
 * - ~90% line art carries the story
 * - ~10% type: 1–2 words only, complementary label
 * - Subject fills most of the frame
 * - Continuous progress motion per beat (no enter-then-freeze)
 */

const BG = '#070707';
const LINE = '#F5F5F5';
const ACCENT = '#3DFF9A';
const DIM = '#3A3A3A';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const Label: React.FC<{text: string; opacity: number; accent?: boolean}> = ({
  text,
  opacity,
  accent,
}) => (
  <div
    style={{
      opacity,
      color: accent ? ACCENT : LINE,
      fontSize: 44,
      fontWeight: 800,
      fontFamily: 'Vazirmatn, Tahoma, sans-serif',
      letterSpacing: '-0.03em',
      direction: 'rtl',
      textAlign: 'center',
    }}
  >
    {text}
  </div>
);

/* ─── Beat 1: path grows then snaps (habits die) ─── */
const PathSnap: React.FC<{t: number}> = ({t}) => {
  const draw = interpolate(t, [0, 0.45], [0, 1], clamp);
  const gap = interpolate(t, [0.45, 0.85], [0, 110], clamp);
  const xFade = interpolate(t, [0.5, 0.75], [0, 1], clamp);
  const wobble = Math.sin(t * 18) * (t > 0.45 && t < 0.9 ? 6 : 0);

  return (
    <svg width={900} height={900} viewBox="0 0 900 900">
      {/* day ticks */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 80 + i * 120;
        const on = draw > i / 7;
        return (
          <g key={i} opacity={on ? 1 : 0.15}>
            <circle cx={x} cy={450} r={10} fill={i < 3 ? ACCENT : DIM} />
          </g>
        );
      })}
      {/* left segment */}
      <line
        x1={80}
        y1={450 + wobble}
        x2={440 - gap / 2}
        y2={450 + wobble}
        stroke={ACCENT}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={400}
        strokeDashoffset={400 * (1 - draw)}
      />
      {/* right segment */}
      <line
        x1={460 + gap / 2}
        y1={450 - wobble}
        x2={800}
        y2={450 - wobble}
        stroke={ACCENT}
        strokeWidth={14}
        strokeLinecap="round"
        opacity={draw}
      />
      {/* X break */}
      <g opacity={xFade} stroke={LINE} strokeWidth={12} strokeLinecap="round">
        <line x1={400} y1={400} x2={500} y2={500} />
        <line x1={500} y1={400} x2={400} y2={500} />
      </g>
    </svg>
  );
};

/* ─── Beat 2: wall grows around START node, GOAL stays open ─── */
const FearWall: React.FC<{t: number}> = ({t}) => {
  const wall = interpolate(t, [0.1, 0.9], [0, 1], clamp);
  const bars = 12;
  return (
    <svg width={900} height={1100} viewBox="0 0 900 1100">
      {/* GOAL — open circle */}
      <circle cx={250} cy={520} r={120} fill="none" stroke={DIM} strokeWidth={10} />
      <circle cx={250} cy={520} r={18} fill={DIM} />
      {/* START — center */}
      <circle cx={650} cy={520} r={18} fill={ACCENT} />
      {/* expanding cage around START */}
      {Array.from({length: bars}).map((_, i) => {
        const a = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const inner = 70;
        const outer = 70 + wall * 160;
        const x1 = 650 + Math.cos(a) * inner;
        const y1 = 520 + Math.sin(a) * inner;
        const x2 = 650 + Math.cos(a) * outer;
        const y2 = 520 + Math.sin(a) * outer;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={ACCENT}
            strokeWidth={10}
            strokeLinecap="round"
            opacity={0.35 + wall * 0.65}
          />
        );
      })}
      {/* ring */}
      <circle
        cx={650}
        cy={520}
        r={70 + wall * 160}
        fill="none"
        stroke={ACCENT}
        strokeWidth={6}
        opacity={0.25 + wall * 0.4}
      />
    </svg>
  );
};

/* ─── Beat 3: giant rectangle shrinks to tiny square ─── */
const ShrinkBlock: React.FC<{t: number}> = ({t}) => {
  const s = interpolate(t, [0.05, 0.95], [1, 0.18], clamp);
  const w = 720 * s;
  const h = 720 * s;
  const corner = 40 * s;
  return (
    <svg width={900} height={1100} viewBox="0 0 900 1100">
      <rect
        x={(900 - w) / 2}
        y={(1100 - h) / 2}
        width={w}
        height={h}
        rx={corner}
        fill="none"
        stroke={ACCENT}
        strokeWidth={Math.max(6, 16 * s)}
      />
      {/* inner crosshatch fades as it shrinks */}
      <g opacity={interpolate(t, [0, 0.55], [0.35, 0], clamp)} stroke={DIM} strokeWidth={4}>
        <line x1={200} y1={350} x2={700} y2={750} />
        <line x1={700} y1={350} x2={200} y2={750} />
        <line x1={200} y1={550} x2={700} y2={550} />
        <line x1={450} y1={300} x2={450} y2={800} />
      </g>
    </svg>
  );
};

/* ─── Beat 4: three stacked heavy bars collapse to dots ─── */
const ThreeCollapse: React.FC<{t: number}> = ({t}) => {
  const items = [0, 1, 2];
  return (
    <svg width={900} height={1100} viewBox="0 0 900 1100">
      {items.map((i) => {
        const local = interpolate(t, [i * 0.22, i * 0.22 + 0.4], [0, 1], clamp);
        const w = interpolate(local, [0, 1], [640, 28], clamp);
        const y = 280 + i * 220;
        return (
          <g key={i}>
            <rect
              x={(900 - w) / 2}
              y={y}
              width={w}
              height={90}
              rx={20}
              fill="none"
              stroke={ACCENT}
              strokeWidth={12}
            />
            {/* residual dot when collapsed */}
            <circle
              cx={450}
              cy={y + 45}
              r={14}
              fill={ACCENT}
              opacity={interpolate(local, [0.7, 1], [0, 1], clamp)}
            />
          </g>
        );
      })}
    </svg>
  );
};

/* ─── Beat 5: sealed door swings open, path draws out ─── */
const DoorOpen: React.FC<{t: number}> = ({t}) => {
  const open = interpolate(t, [0.05, 0.55], [0, 1], clamp);
  const path = interpolate(t, [0.4, 0.95], [0, 1], clamp);
  const doorW = interpolate(open, [0, 1], [220, 36], clamp);
  return (
    <svg width={900} height={1100} viewBox="0 0 900 1100">
      {/* frame — large */}
      <rect x={240} y={180} width={420} height={620} rx={16} fill="none" stroke={DIM} strokeWidth={14} />
      {/* door leaf shrinking open to the left edge */}
      <rect
        x={250}
        y={195}
        width={doorW}
        height={590}
        rx={10}
        fill="#0b0b0b"
        stroke={ACCENT}
        strokeWidth={12}
      />
      {/* handle */}
      <circle cx={250 + doorW - 28} cy={490} r={14} fill={ACCENT} opacity={1 - open * 0.5} />
      {/* path shooting forward */}
      <path
        d={`M460 800 C 520 ${800 - path * 120}, 620 ${700 - path * 80}, ${460 + path * 320} ${620 - path * 160}`}
        fill="none"
        stroke={ACCENT}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={500}
        strokeDashoffset={500 * (1 - path)}
      />
      <circle
        cx={460 + path * 320}
        cy={620 - path * 160}
        r={16}
        fill={ACCENT}
        opacity={path}
      />
    </svg>
  );
};

/* ─── Beat 6: check draws big ─── */
const BigCheck: React.FC<{t: number}> = ({t}) => {
  const draw = interpolate(t, [0.1, 0.85], [0, 1], clamp);
  return (
    <svg width={900} height={900} viewBox="0 0 100 100">
      <path
        d="M18 52 L40 74 L82 26"
        fill="none"
        stroke={ACCENT}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={140}
        strokeDashoffset={140 * (1 - draw)}
      />
    </svg>
  );
};

// timings @30fps — 30s total
// 0-150 path | 150-300 wall | 300-480 shrink | 480-660 collapse | 660-810 door | 810-900 check

export const TwoMinuteHabit: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      {/* 1 PATH SNAP — label: می‌میرد */}
      <Sequence from={0} durationInFrames={150}>
        {(() => {
          const f = frame;
          const t = interpolate(f, [0, 140], [0, 1], clamp);
          const labelIn = spring({frame: f - 90, fps, config: {damping: 14, stiffness: 120}});
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <PathSnap t={t} />
              <div style={{position: 'absolute', bottom: 220}}>
                <Label text="می‌میرد" opacity={Math.max(0, labelIn)} accent />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 2 FEAR WALL — label: شروع */}
      <Sequence from={150} durationInFrames={150}>
        {(() => {
          const f = frame - 150;
          const t = interpolate(f, [0, 140], [0, 1], clamp);
          const labelIn = spring({frame: f - 20, fps, config: {damping: 14, stiffness: 120}});
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <FearWall t={t} />
              <div style={{position: 'absolute', bottom: 180}}>
                <Label text="شروع" opacity={Math.max(0, labelIn)} accent />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 3 SHRINK — label: ۲ دقیقه */}
      <Sequence from={300} durationInFrames={180}>
        {(() => {
          const f = frame - 300;
          const t = interpolate(f, [0, 170], [0, 1], clamp);
          const labelIn = spring({frame: f - 100, fps, config: {damping: 14, stiffness: 120}});
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <ShrinkBlock t={t} />
              <div style={{position: 'absolute', bottom: 180}}>
                <Label text="۲ دقیقه" opacity={Math.max(0, labelIn)} accent />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 4 THREE COLLAPSE — label: کوچک */}
      <Sequence from={480} durationInFrames={180}>
        {(() => {
          const f = frame - 480;
          const t = interpolate(f, [0, 170], [0, 1], clamp);
          const labelIn = spring({frame: f - 90, fps, config: {damping: 14, stiffness: 120}});
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <ThreeCollapse t={t} />
              <div style={{position: 'absolute', bottom: 160}}>
                <Label text="کوچک" opacity={Math.max(0, labelIn)} accent />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 5 DOOR — label: اجازه */}
      <Sequence from={660} durationInFrames={150}>
        {(() => {
          const f = frame - 660;
          const t = interpolate(f, [0, 140], [0, 1], clamp);
          const labelIn = spring({frame: f - 70, fps, config: {damping: 14, stiffness: 120}});
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <DoorOpen t={t} />
              <div style={{position: 'absolute', bottom: 160}}>
                <Label text="اجازه" opacity={Math.max(0, labelIn)} accent />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 6 CHECK — label: امروز */}
      <Sequence from={810} durationInFrames={90}>
        {(() => {
          const f = frame - 810;
          const t = interpolate(f, [0, 80], [0, 1], clamp);
          const labelIn = spring({frame: f - 30, fps, config: {damping: 14, stiffness: 120}});
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <div style={{width: 700, height: 700}}>
                <BigCheck t={t} />
              </div>
              <div style={{position: 'absolute', bottom: 220}}>
                <Label text="امروز" opacity={Math.max(0, labelIn)} accent />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>
    </AbsoluteFill>
  );
};
