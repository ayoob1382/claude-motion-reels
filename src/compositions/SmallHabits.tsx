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

// ==================== Shared neon style ====================
const NEON = '#00ff78';
const stroke = (color = NEON, width = 3) => ({
  stroke: color,
  strokeWidth: width,
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

// ==================== Stick Figure variants ====================
const StickFigure: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  color?: string;
  pose?: 'stand' | 'walk' | 'read' | 'lookUp' | 'happy';
}> = ({x = 0, y = 0, scale = 1, color = NEON, pose = 'stand'}) => {
  const armL =
    pose === 'walk'
      ? 'M50 55 L30 75'
      : pose === 'read'
        ? 'M50 55 L35 70'
        : pose === 'lookUp'
          ? 'M50 55 L35 40'
          : pose === 'happy'
            ? 'M50 55 L30 45'
            : 'M50 55 L30 75';
  const armR =
    pose === 'walk'
      ? 'M50 55 L70 75'
      : pose === 'read'
        ? 'M50 55 L65 70'
        : pose === 'lookUp'
          ? 'M50 55 L65 40'
          : pose === 'happy'
            ? 'M50 55 L70 45'
            : 'M50 55 L70 75';
  const legL = pose === 'walk' ? 'M50 90 L35 125' : 'M50 90 L35 125';
  const legR = pose === 'walk' ? 'M50 90 L65 125' : 'M50 90 L65 125';

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <circle cx="50" cy="25" r="16" {...stroke(color, 3.5)} />
      <line x1="50" y1="41" x2="50" y2="90" {...stroke(color, 3.5)} />
      <path d={armL} {...stroke(color, 3.5)} />
      <path d={armR} {...stroke(color, 3.5)} />
      <path d={legL} {...stroke(color, 3.5)} />
      <path d={legR} {...stroke(color, 3.5)} />
    </g>
  );
};

// ==================== Scene 1: Overwhelmed by big goal (0-5s) ====================
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 14}, from: 0, to: 1});
  const mountainHeight = interpolate(frame, [10, 60], [40, 220], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [120, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Big mountain */}
        <path
          d={`M200 1400 L540 ${1400 - mountainHeight} L880 1400 Z`}
          {...stroke(NEON, 4)}
          style={{opacity: enter}}
        />
        {/* Tiny person at bottom */}
        <g style={{opacity: enter}}>
          <StickFigure x={490} y={1280} scale={0.7} pose="lookUp" />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [40, 70], [0, 1], {extrapolateRight: 'clamp'}),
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

// ==================== Scene 2: Small seed grows (5-14s) ====================
const SceneSeed: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const seedScale = spring({frame, fps, config: {damping: 12}, from: 0, to: 1});
  const stemHeight = interpolate(frame, [40, 160], [0, 120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leafOpacity = interpolate(frame, [100, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [230, 270], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Ground line */}
        <line x1="200" y1="1200" x2="880" y2="1200" {...stroke('rgba(255,255,255,0.25)', 2)} />

        {/* Seed */}
        <ellipse
          cx="540"
          cy="1190"
          rx={14 * seedScale}
          ry={10 * seedScale}
          {...stroke(NEON, 3)}
        />

        {/* Stem */}
        <line
          x1="540"
          y1="1190"
          x2="540"
          y2={1190 - stemHeight}
          {...stroke(NEON, 3.5)}
        />

        {/* Leaves */}
        <g style={{opacity: leafOpacity}}>
          <path
            d={`M540 ${1190 - stemHeight} Q500 ${1170 - stemHeight} 480 ${1190 - stemHeight + 10}`}
            {...stroke(NEON, 3)}
          />
          <path
            d={`M540 ${1190 - stemHeight} Q580 ${1170 - stemHeight} 600 ${1190 - stemHeight + 10}`}
            {...stroke(NEON, 3)}
          />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 320,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [30, 60], [0, 1], {extrapolateRight: 'clamp'}),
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

// ==================== Scene 3: Books stacking (14-25s) ====================
const SceneBooks: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const books = [0, 1, 2, 3, 4, 5];
  const fadeOut = interpolate(frame, [280, 330], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <StickFigure x={200} y={1050} scale={1.1} pose="read" />

        {/* Stacking books */}
        {books.map((i) => {
          const appear = interpolate(frame, [20 + i * 25, 45 + i * 25], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = 1300 - i * 38;
          return (
            <g key={i} style={{opacity: appear}}>
              <rect
                x={480}
                y={y}
                width={160}
                height={32}
                rx={4}
                {...stroke(NEON, 2.5)}
              />
              <line x1={500} y1={y + 16} x2={620} y2={y + 16} {...stroke(NEON, 1.5)} />
            </g>
          );
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="هر روز فقط ۲ صفحه کتاب" fontSize={40} color="#ffffff" weight={600} />
        <div style={{height: 18}} />
        <PersianText text="بعد از یک سال → ۲۴ کتاب" fontSize={44} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 4: Footsteps path (25-35s) ====================
const SceneWalk: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [250, 300], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const steps = Array.from({length: 9}, (_, i) => i);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Path line */}
        <path
          d="M180 1400 Q400 1350 540 1300 T900 1200"
          {...stroke('rgba(0,255,120,0.25)', 3)}
        />

        {/* Footsteps appearing one by one */}
        {steps.map((i) => {
          const t = i / 8;
          const x = 180 + t * 720;
          const y = 1400 - t * 200 + Math.sin(t * 6) * 20;
          const appear = interpolate(frame, [15 + i * 18, 35 + i * 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <g key={i} style={{opacity: appear}} transform={`translate(${x},${y}) rotate(${-15 + t * 20})`}>
              <ellipse cx="0" cy="0" rx="14" ry="8" {...stroke(NEON, 2.5)} />
            </g>
          );
        })}

        {/* Walking figure at the end */}
        <g
          style={{
            opacity: interpolate(frame, [140, 170], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <StickFigure x={820} y={1080} scale={0.9} pose="walk" />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [10, 40], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText text="هر روز فقط ۱۰ دقیقه پیاده‌روی" fontSize={38} color="#ffffff" weight={600} />
        <div style={{height: 16}} />
        <PersianText text="بعد از یک سال → بیش از ۶۰ ساعت" fontSize={40} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 5: Snowball / compound growth (35-46s) ====================
const SceneSnowball: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const radius = interpolate(frame, [0, 220], [20, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const x = interpolate(frame, [0, 220], [200, 700], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [280, 330], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Ground */}
        <line x1="100" y1="1450" x2="980" y2="1450" {...stroke('rgba(255,255,255,0.2)', 2)} />

        {/* Growing snowball */}
        <circle cx={x} cy={1450 - radius} r={radius} {...stroke(NEON, 4)} />

        {/* Small figure pushing at the beginning */}
        <g
          style={{
            opacity: interpolate(frame, [0, 40, 100, 140], [1, 1, 0.3, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <StickFigure x={120} y={1280} scale={0.85} pose="walk" />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 280,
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
        <div style={{height: 20}} />
        <PersianText
          text="ولی بعداً نتایجش انفجاری می‌شه"
          fontSize={40}
          color={NEON}
          weight={700}
        />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 6: 1% better steps (46-53s) ====================
const SceneOnePercent: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [180, 210], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const steps = [0, 1, 2, 3, 4, 5, 6];

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {steps.map((i) => {
          const appear = interpolate(frame, [10 + i * 18, 30 + i * 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const x = 180 + i * 110;
          const y = 1300 - i * 55;
          return (
            <g key={i} style={{opacity: appear}}>
              <rect x={x} y={y} width={90} height={22} rx={4} {...stroke(NEON, 2.5)} />
            </g>
          );
        })}

        {/* Figure climbing */}
        <g
          style={{
            opacity: interpolate(frame, [100, 130], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <StickFigure x={820} y={900} scale={0.9} pose="happy" />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 280,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [15, 45], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="نیازی نیست از فردا آدم کاملاً متفاوتی بشی"
          fontSize={36}
          color="#cccccc"
          weight={400}
        />
        <div style={{height: 20}} />
        <PersianText text="فقط کافیه ۱٪ بهتر از دیروز باشی" fontSize={44} color={NEON} weight={700} />
      </div>
    </AbsoluteFill>
  );
};

// ==================== Scene 7: Strong closing (53-60s) ====================
const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({frame, fps, config: {damping: 14}, from: 0.5, to: 1});
  const glow = 0.08 + Math.sin(frame / 16) * 0.05;

  return (
    <AbsoluteFill>
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,255,120,${glow}) 0%, transparent 70%)`,
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <g transform={`translate(440, 980) scale(${scale})`}>
          <StickFigure x={0} y={0} scale={1.3} pose="happy" color={NEON} />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 320,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [20, 50], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <PersianText
          text="عادت‌های کوچک رو دست‌کم نگیر"
          fontSize={44}
          color="#ffffff"
          weight={700}
        />
        <div style={{height: 28}} />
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
