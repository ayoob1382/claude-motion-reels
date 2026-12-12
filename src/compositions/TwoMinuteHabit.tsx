import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';

const BG = '#050505';
const FG = '#F2F2F2';
const MUTED = '#8A8A8A';
const ACCENT = '#39FF88';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const TypeBlock: React.FC<{
  lines: {t: string; color?: string; size?: number}[];
  opacity: number;
  y?: number;
}> = ({lines, opacity, y = 0}) => (
  <div
    style={{
      opacity,
      transform: `translateY(${y}px)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
      textAlign: 'center',
      padding: '0 72px',
      direction: 'rtl',
      fontFamily: 'Vazirmatn, Tahoma, sans-serif',
    }}
  >
    {lines.map((l, i) => (
      <div
        key={i}
        style={{
          color: l.color ?? FG,
          fontSize: l.size ?? 52,
          fontWeight: 700,
          lineHeight: 1.25,
          letterSpacing: '-0.02em',
        }}
      >
        {l.t}
      </div>
    ))}
  </div>
);

/** Path day1→day7 that snaps in the middle */
const BrokenPath: React.FC<{progress: number}> = ({progress}) => {
  const gap = interpolate(progress, [0.25, 0.7], [0, 90], clamp);
  const fadeEnds = interpolate(progress, [0.55, 1], [1, 0.25], clamp);
  return (
    <svg width={720} height={120} viewBox="0 0 720 120" style={{overflow: 'visible'}}>
      <line x1={40} y1={60} x2={360 - gap} y2={60} stroke={ACCENT} strokeWidth={6} strokeLinecap="round" opacity={fadeEnds} />
      <line x1={360 + gap} y1={60} x2={680} y2={60} stroke={ACCENT} strokeWidth={6} strokeLinecap="round" opacity={fadeEnds} />
      {progress > 0.35 && (
        <>
          <line x1={340} y1={30} x2={380} y2={90} stroke={ACCENT} strokeWidth={5} opacity={interpolate(progress, [0.35, 0.55], [0, 1], clamp)} />
          <line x1={380} y1={30} x2={340} y2={90} stroke={ACCENT} strokeWidth={5} opacity={interpolate(progress, [0.35, 0.55], [0, 1], clamp)} />
        </>
      )}
      <text x={40} y={100} fill={MUTED} fontSize={22} fontFamily="Vazirmatn, sans-serif">روز ۱</text>
      <text x={620} y={100} fill={MUTED} fontSize={22} fontFamily="Vazirmatn, sans-serif">روز ۷</text>
    </svg>
  );
};

/** Goal open vs Start walled */
const GoalVsStart: React.FC<{wall: number}> = ({wall}) => {
  const r = 8 + wall * 18;
  return (
    <svg width={900} height={320} viewBox="0 0 900 320">
      {/* Goal — open */}
      <rect x={80} y={80} width={280} height={160} rx={16} fill="none" stroke={MUTED} strokeWidth={4} />
      <text x={220} y={170} textAnchor="middle" fill={FG} fontSize={36} fontFamily="Vazirmatn, sans-serif" fontWeight={700}>
        هدف
      </text>
      {/* Start — walled */}
      <rect x={540} y={80} width={280} height={160} rx={16} fill="none" stroke={ACCENT} strokeWidth={4} />
      <text x={680} y={170} textAnchor="middle" fill={FG} fontSize={36} fontFamily="Vazirmatn, sans-serif" fontWeight={700}>
        شروع
      </text>
      {/* Wall bars growing around start */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const cx = 680 + Math.cos(a) * (90 + r);
        const cy = 160 + Math.sin(a) * (70 + r * 0.6);
        return (
          <line
            key={i}
            x1={680 + Math.cos(a) * 70}
            y1={160 + Math.sin(a) * 50}
            x2={cx}
            y2={cy}
            stroke={ACCENT}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.4 + wall * 0.6}
          />
        );
      })}
    </svg>
  );
};

/** Big block shrinks to small 2-min box */
const ShrinkRule: React.FC<{t: number}> = ({t}) => {
  const scale = interpolate(t, [0, 1], [1, 0.28], clamp);
  const labelOpacity = interpolate(t, [0.55, 0.85], [0, 1], clamp);
  const bigOpacity = interpolate(t, [0.4, 0.75], [1, 0], clamp);
  return (
    <div style={{position: 'relative', width: 520, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          width: 480,
          height: 260,
          border: `5px solid ${ACCENT}`,
          borderRadius: 20,
          transform: `scale(${scale})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(57,255,136,0.04)',
        }}
      >
        <div style={{opacity: bigOpacity, color: FG, fontSize: 40, fontWeight: 700, fontFamily: 'Vazirmatn, sans-serif', direction: 'rtl'}}>
          ۱ ساعت ورزش
        </div>
        <div
          style={{
            position: 'absolute',
            opacity: labelOpacity,
            color: ACCENT,
            fontSize: 48,
            fontWeight: 800,
            fontFamily: 'Vazirmatn, sans-serif',
            direction: 'rtl',
          }}
        >
          ۲ دقیقه
        </div>
      </div>
    </div>
  );
};

/** Before → after line shrink for examples */
const ExampleRow: React.FC<{before: string; after: string; t: number}> = ({before, after, t}) => {
  const w = interpolate(t, [0, 1], [420, 120], clamp);
  const showAfter = interpolate(t, [0.45, 0.75], [0, 1], clamp);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        marginBottom: 28,
        direction: 'rtl',
        fontFamily: 'Vazirmatn, sans-serif',
      }}
    >
      <div style={{color: MUTED, fontSize: 28, opacity: 1 - showAfter * 0.7}}>{before}</div>
      <div style={{width: w, height: 5, background: ACCENT, borderRadius: 3}} />
      <div style={{color: ACCENT, fontSize: 36, fontWeight: 700, opacity: showAfter}}>{after}</div>
    </div>
  );
};

/** Door opens then path draws */
const PermissionDoor: React.FC<{t: number}> = ({t}) => {
  const open = interpolate(t, [0, 0.55], [0, 1], clamp);
  const path = interpolate(t, [0.45, 1], [0, 1], clamp);
  const doorAngle = open * 55;
  return (
    <svg width={700} height={360} viewBox="0 0 700 360">
      {/* Frame */}
      <rect x={250} y={40} width={200} height={260} rx={8} fill="none" stroke={MUTED} strokeWidth={5} />
      {/* Door panel rotating open (fake perspective with width) */}
      <g transform={`translate(250,40)`}>
        <rect
          x={0}
          y={0}
          width={200 * (1 - open * 0.75)}
          height={260}
          rx={6}
          fill="#0a0a0a"
          stroke={ACCENT}
          strokeWidth={5}
        />
      </g>
      {/* Path after open */}
      <path
        d={`M350 300 C 350 ${300 - path * 40}, 480 ${220 - path * 20}, ${350 + path * 280} ${180 - path * 40}`}
        fill="none"
        stroke={ACCENT}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={400}
        strokeDashoffset={400 * (1 - path)}
      />
      <circle cx={350 + path * 280} cy={180 - path * 40} r={8} fill={ACCENT} opacity={path} />
    </svg>
  );
};

const CheckMark: React.FC<{t: number}> = ({t}) => {
  const draw = interpolate(t, [0, 1], [0, 1], clamp);
  return (
    <svg width={220} height={220} viewBox="0 0 100 100">
      <path
        d="M18 52 L40 74 L82 28"
        fill="none"
        stroke={ACCENT}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={120}
        strokeDashoffset={120 * (1 - draw)}
      />
    </svg>
  );
};

// —— Beats (frames @ 30fps) ——
// 0-120 hook | 120-240 conflict | 240-390 rule | 390-630 examples | 630-780 permission | 780-900 cta

export const TwoMinuteHabit: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: BG, justifyContent: 'center', alignItems: 'center'}}>
      {/* 1 HOOK — path breaks */}
      <Sequence from={0} durationInFrames={120}>
        {(() => {
          const f = frame;
          const enter = spring({frame: f, fps, config: {damping: 16, stiffness: 120}});
          const p = interpolate(f, [20, 100], [0, 1], clamp);
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 48}}>
              <TypeBlock
                opacity={enter}
                y={(1 - enter) * 30}
                lines={[
                  {t: '۹۰٪ عادت‌ها', size: 56},
                  {t: 'قبل از روز ۳ می‌میرن', color: ACCENT, size: 56},
                ]}
              />
              <BrokenPath progress={p} />
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 2 CONFLICT — wall around start */}
      <Sequence from={120} durationInFrames={120}>
        {(() => {
          const f = frame - 120;
          const enter = spring({frame: f, fps, config: {damping: 16, stiffness: 120}});
          const wall = interpolate(f, [15, 95], [0, 1], clamp);
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 36}}>
              <TypeBlock
                opacity={enter}
                lines={[
                  {t: 'مغز از هدف نمی‌ترسد', size: 44, color: MUTED},
                  {t: 'از شروع می‌ترسد', size: 56, color: ACCENT},
                ]}
              />
              <div style={{opacity: enter}}>
                <GoalVsStart wall={wall} />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 3 RULE — shrink */}
      <Sequence from={240} durationInFrames={150}>
        {(() => {
          const f = frame - 240;
          const enter = spring({frame: f, fps, config: {damping: 16, stiffness: 120}});
          const shrink = interpolate(f, [25, 130], [0, 1], clamp);
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 40}}>
              <TypeBlock
                opacity={enter}
                lines={[
                  {t: 'قانون ساده', size: 36, color: MUTED},
                  {t: 'کمتر از ۲ دقیقه', size: 58, color: ACCENT},
                ]}
              />
              <div style={{opacity: enter}}>
                <ShrinkRule t={shrink} />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 4 EXAMPLES */}
      <Sequence from={390} durationInFrames={240}>
        {(() => {
          const f = frame - 390;
          const enter = spring({frame: f, fps, config: {damping: 18, stiffness: 110}});
          const t1 = interpolate(f, [10, 70], [0, 1], clamp);
          const t2 = interpolate(f, [70, 130], [0, 1], clamp);
          const t3 = interpolate(f, [130, 200], [0, 1], clamp);
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <div style={{opacity: enter, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <TypeBlock opacity={1} lines={[{t: 'مثال', size: 32, color: MUTED}]} />
                <div style={{height: 28}} />
                <ExampleRow before="باشگاه کامل" after="فقط کفش" t={t1} />
                <ExampleRow before="کتاب ۲۰۰ صفحه" after="فقط ۱ صفحه" t={t2} />
                <ExampleRow before="مرتب‌کردن خانه" after="فقط ۱ ظرف" t={t3} />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 5 PERMISSION — door + path */}
      <Sequence from={630} durationInFrames={150}>
        {(() => {
          const f = frame - 630;
          const enter = spring({frame: f, fps, config: {damping: 16, stiffness: 120}});
          const t = interpolate(f, [10, 130], [0, 1], clamp);
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 28}}>
              <TypeBlock
                opacity={enter}
                lines={[
                  {t: 'هدف کافی‌بودن نیست', size: 36, color: MUTED},
                  {t: 'اجازهٔ شروع است', size: 54, color: ACCENT},
                ]}
              />
              <div style={{opacity: enter}}>
                <PermissionDoor t={t} />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* 6 CTA */}
      <Sequence from={780} durationInFrames={120}>
        {(() => {
          const f = frame - 780;
          const enter = spring({frame: f, fps, config: {damping: 14, stiffness: 130}});
          const check = interpolate(f, [20, 80], [0, 1], clamp);
          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 36}}>
              <TypeBlock
                opacity={enter}
                y={(1 - enter) * 24}
                lines={[
                  {t: 'امروز یک عادت را', size: 44},
                  {t: '۲ دقیقه‌ای کن', size: 60, color: ACCENT},
                ]}
              />
              <div style={{opacity: enter}}>
                <CheckMark t={check} />
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>
    </AbsoluteFill>
  );
};
