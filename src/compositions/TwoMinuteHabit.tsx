import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Sequence,
  Easing,
} from 'remotion';
import {PersianText} from '../components/PersianText';

const ACCENT = '#00e676';
const WHITE = '#f2f2f2';
const MUTED = '#8a8a8a';

const tOf = (frame: number, len: number) =>
  interpolate(frame, [0, Math.max(1, len - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

const Line: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  width?: number;
  opacity?: number;
}> = ({x1, y1, x2, y2, progress, width = 6, opacity = 1}) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={ACCENT}
      strokeWidth={width}
      strokeLinecap="round"
      opacity={opacity}
      strokeDasharray={len}
      strokeDashoffset={len * (1 - progress)}
    />
  );
};

// 1. Hook — question pulses, line breaks
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 140;
  const t = tOf(frame, len);
  const pulse = 1 + Math.sin(frame / 8) * 0.04 * t;
  const textIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <Line x1={180} y1={1180} x2={480} y2={1180} progress={t} width={8} />
        <Line x1={600} y1={1180} x2={900} y2={1180} progress={t} width={8} />
        {/* gap grows slightly */}
        <circle cx={540} cy={1180} r={8 + t * 10} stroke={ACCENT} strokeWidth={4} fill="none" opacity={0.5 + t * 0.5} />
      </svg>
      <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', opacity: textIn}}>
        <div style={{transform: `scale(${pulse})`}}>
          <PersianText text="مغزت با هدف بزرگ" fontSize={48} color={MUTED} weight={500} />
        </div>
        <div style={{height: 28}} />
        <PersianText text="نمی‌جنگه" fontSize={56} color={WHITE} weight={700} />
        <div style={{height: 40}} />
        <PersianText text="با شروع می‌جنگه." fontSize={58} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 2. Habits die before forming — cross-out
const SceneDie: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 130;
  const t = tOf(frame, len);
  const textIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <Line x1={220} y1={980} x2={860} y2={1100} progress={t} width={10} opacity={0.9} />
      </svg>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="بیشتر عادت‌ها" fontSize={50} color={WHITE} weight={600} />
        <div style={{height: 20}} />
        <PersianText text="قبل از شکل گرفتن" fontSize={48} color={MUTED} weight={500} />
        <div style={{height: 20}} />
        <PersianText text="می‌میرن." fontSize={64} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 3. Rule: under 2 minutes — underline draws full beat
const SceneRule: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 150;
  const t = tOf(frame, len);
  const textIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const scale = interpolate(t, [0, 1], [0.94, 1.06]);

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <Line x1={200} y1={1120} x2={880} y2={1120} progress={t} width={8} />
      </svg>
      <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="قانون ساده" fontSize={42} color={MUTED} weight={500} />
        <div style={{height: 36}} />
        <div style={{transform: `scale(${scale})`}}>
          <PersianText text="کمتر از ۲ دقیقه" fontSize={64} color={ACCENT} weight={700} />
        </div>
        <div style={{height: 24}} />
        <PersianText text="آن‌قدر کوچک که مقاومت نکند" fontSize={40} color={WHITE} weight={500} />
      </div>
    </AbsoluteFill>
  );
};

// 4. Examples — three lines stack in over full beat
const SceneExamples: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 160;
  const t = tOf(frame, len);
  const textIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  const items = [
    {label: 'ورزش', action: 'فقط کفش را بپوش'},
    {label: 'کتاب', action: 'فقط یک صفحه'},
    {label: 'نظم', action: 'فقط یک ظرف'},
  ];

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {items.map((_, i) => {
          const local = interpolate(t, [i / 3, (i + 0.9) / 3], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = 780 + i * 220;
          return (
            <g key={i} opacity={local}>
              <Line x1={160} y1={y + 70} x2={160 + 760 * local} y2={y + 70} progress={1} width={5} opacity={0.5} />
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="مثال" fontSize={40} color={MUTED} weight={500} />
      </div>
      {items.map((item, i) => {
        const local = interpolate(t, [i / 3, (i + 0.85) / 3], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const y = 700 + i * 220;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: y,
              width: '100%',
              textAlign: 'center',
              opacity: local,
              transform: `translateY(${(1 - local) * 24}px)`,
            }}
          >
            <PersianText text={item.label} fontSize={36} color={MUTED} weight={500} />
            <div style={{height: 8}} />
            <PersianText text={item.action} fontSize={48} color={WHITE} weight={700} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 5. Goal = permission to start — gap closes into a single point path
const ScenePermission: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 150;
  const t = tOf(frame, len);
  const textIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  // path draws forward
  const pathLen = 700;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <path
          d="M190 1200 C 360 1100, 500 1280, 890 1120"
          stroke={ACCENT}
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={pathLen}
          strokeDashoffset={pathLen * (1 - t)}
        />
        <circle
          cx={190 + t * 700}
          cy={1200 - Math.sin(t * Math.PI) * 40}
          r={12}
          fill={ACCENT}
        />
      </svg>
      <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="هدف این نیست که ۲ دقیقه کافی باشد" fontSize={40} color={MUTED} weight={500} />
        <div style={{height: 32}} />
        <PersianText text="هدف این است که" fontSize={44} color={WHITE} weight={600} />
        <div style={{height: 16}} />
        <PersianText text="مغز اجازهٔ شروع بدهد" fontSize={54} color={ACCENT} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// 6. CTA
const SceneCta: React.FC = () => {
  const frame = useCurrentFrame();
  const len = 170;
  const t = tOf(frame, len);
  const textIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const scale = interpolate(t, [0, 1], [0.96, 1.08]);

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <Line x1={240} y1={1280} x2={840} y2={1280} progress={t} width={8} />
        <Line x1={340} y1={1320} x2={740} y2={1320} progress={Math.max(0, t * 1.2 - 0.2)} width={5} opacity={0.5} />
      </svg>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', opacity: textIn}}>
        <PersianText text="عادت بزرگ از انگیزه نیست" fontSize={42} color={MUTED} weight={500} />
        <div style={{height: 28}} />
        <PersianText text="از شروع‌های کوچک است" fontSize={48} color={WHITE} weight={600} />
        <div style={{height: 48}} />
        <div style={{transform: `scale(${scale})`}}>
          <PersianText text="امروز فقط ۲ دقیقه" fontSize={58} color={ACCENT} weight={700} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const TwoMinuteHabit: React.FC = () => {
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
      <Sequence from={140} durationInFrames={130}>
        <SceneDie />
      </Sequence>
      <Sequence from={270} durationInFrames={150}>
        <SceneRule />
      </Sequence>
      <Sequence from={420} durationInFrames={160}>
        <SceneExamples />
      </Sequence>
      <Sequence from={580} durationInFrames={150}>
        <ScenePermission />
      </Sequence>
      <Sequence from={730} durationInFrames={170}>
        <SceneCta />
      </Sequence>
    </AbsoluteFill>
  );
};
