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
import {GrowingSeed} from '../components/metaphors/GrowingSeed';
import {Snowball} from '../components/metaphors/Snowball';
import {StackingItems} from '../components/metaphors/StackingItems';
import {RisingSteps} from '../components/metaphors/RisingSteps';
import {StickFigure} from '../components/metaphors/StickFigure';

const NEON = '#00ff78';

// =====================================================
// 1. Script broken into concept-tagged segments
//    (This is the only place humans define content)
// =====================================================
type Concept =
  | 'overwhelm'
  | 'small-start'
  | 'stacking'
  | 'path'
  | 'compound'
  | 'one-percent'
  | 'closing';

type Segment = {
  concept: Concept;
  text: string;
  subtext?: string;
  durationInFrames: number;
};

const SCRIPT: Segment[] = [
  {
    concept: 'overwhelm',
    text: 'اکثر آدم‌ها فکر می‌کنن\nباید یه انقلاب بزرگ راه بندازن',
    durationInFrames: 150,
  },
  {
    concept: 'small-start',
    text: 'اما تغییرهای بزرگ\nاز عادت‌های خیلی کوچیک شروع می‌شن',
    durationInFrames: 270,
  },
  {
    concept: 'stacking',
    text: 'هر روز فقط ۲ صفحه کتاب',
    subtext: 'بعد از یک سال → ۲۴ کتاب',
    durationInFrames: 300,
  },
  {
    concept: 'path',
    text: 'هر روز فقط ۱۰ دقیقه پیاده‌روی',
    subtext: 'بعد از یک سال → بیش از ۶۰ ساعت',
    durationInFrames: 300,
  },
  {
    concept: 'compound',
    text: 'عادت‌های کوچک مثل بهره‌ی مرکب\nاولش هیچی به چشم نمیاد...',
    subtext: 'ولی بعداً نتایجش انفجاری می‌شه',
    durationInFrames: 330,
  },
  {
    concept: 'one-percent',
    text: 'نیازی نیست از فردا آدم کاملاً متفاوتی بشی',
    subtext: 'فقط کافیه ۱٪ بهتر از دیروز باشی',
    durationInFrames: 240,
  },
  {
    concept: 'closing',
    text: 'عادت‌های کوچک رو دست‌کم نگیر',
    subtext: 'چون همون‌ها هستن که\nدر نهایت سرنوشتت رو می‌سازن',
    durationInFrames: 210,
  },
];

// =====================================================
// 2. Skill logic: concept → visual metaphor
//    (This is the decision engine)
// =====================================================
const MetaphorForConcept: React.FC<{concept: Concept; localFrame: number}> = ({
  concept,
  localFrame,
}) => {
  const {fps} = useVideoConfig();

  switch (concept) {
    case 'overwhelm': {
      const h = interpolate(localFrame, [8, 55], [40, 260], {extrapolateRight: 'clamp'});
      const enter = spring({frame: localFrame, fps, config: {damping: 14}, from: 0, to: 1});
      return (
        <div style={{position: 'absolute', inset: 0}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
            <path
              d={`M140 1500 L540 ${1500 - h} L940 1500 Z`}
              stroke={NEON}
              strokeWidth="4"
              fill="none"
              opacity={enter}
            />
          </svg>
          <div style={{position: 'absolute', left: '50%', top: 1320, transform: 'translateX(-50%)', opacity: enter}}>
            <StickFigure scale={0.9} pose="lookUp" />
          </div>
        </div>
      );
    }

    case 'small-start':
      return (
        <div style={{position: 'absolute', left: '50%', top: 1000, transform: 'translateX(-50%)'}}>
          <GrowingSeed />
        </div>
      );

    case 'stacking':
      return (
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 160, top: 1080}}>
            <StickFigure scale={1.2} pose="read" />
          </div>
          <div style={{position: 'absolute', left: 540, top: 1000}}>
            <StackingItems count={6} />
          </div>
        </div>
      );

    case 'path': {
      const steps = Array.from({length: 10}, (_, i) => i);
      return (
        <div style={{position: 'absolute', inset: 0}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
            <path
              d="M120 1480 Q400 1400 540 1320 T960 1180"
              stroke="rgba(0,255,120,0.2)"
              strokeWidth="3"
              fill="none"
            />
            {steps.map((i) => {
              const t = i / 9;
              const x = 120 + t * 840;
              const y = 1480 - t * 280 + Math.sin(t * 6) * 20;
              const appear = interpolate(localFrame, [10 + i * 15, 28 + i * 15], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx="14"
                  ry="8"
                  stroke={NEON}
                  strokeWidth="2.5"
                  fill="none"
                  opacity={appear}
                />
              );
            })}
          </svg>
          <div
            style={{
              position: 'absolute',
              left: 880,
              top: 1080,
              opacity: interpolate(localFrame, [120, 150], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <StickFigure scale={1} pose="walk" />
          </div>
        </div>
      );
    }

    case 'compound':
      return (
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: '50%', top: 1080, transform: 'translateX(-50%)'}}>
            <Snowball />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 100,
              top: 1220,
              opacity: interpolate(localFrame, [0, 40, 100, 140], [1, 1, 0.3, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <StickFigure scale={0.95} pose="push" />
          </div>
        </div>
      );

    case 'one-percent':
      return (
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: '50%', top: 1000, transform: 'translateX(-50%)'}}>
            <RisingSteps count={7} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 800,
              top: 920,
              opacity: interpolate(localFrame, [90, 120], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <StickFigure scale={1} pose="happy" />
          </div>
        </div>
      );

    case 'closing': {
      const scale = spring({
        frame: localFrame,
        fps,
        config: {damping: 13},
        from: 0.4,
        to: 1,
      });
      const glow = 0.09 + Math.sin(localFrame / 15) * 0.05;
      return (
        <div style={{position: 'absolute', inset: 0}}>
          <div
            style={{
              position: 'absolute',
              width: 700,
              height: 700,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(0,255,120,${glow}) 0%, transparent 70%)`,
              top: '42%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 1050,
              transform: `translateX(-50%) scale(${scale})`,
            }}
          >
            <StickFigure scale={1.4} pose="happy" />
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};

// =====================================================
// 3. Generic scene renderer (no manual design)
// =====================================================
const ConceptScene: React.FC<{segment: Segment}> = ({segment}) => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(
    frame,
    [segment.durationInFrames - 35, segment.durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      {/* Visual decided by skill */}
      <MetaphorForConcept concept={segment.concept} localFrame={frame} />

      {/* Text support */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          width: '100%',
          textAlign: 'center',
          opacity: textOpacity,
          padding: '0 40px',
        }}
      >
        <PersianText text={segment.text} fontSize={40} color="#ffffff" weight={600} />
        {segment.subtext && (
          <>
            <div style={{height: 18}} />
            <PersianText text={segment.subtext} fontSize={42} color={NEON} weight={700} />
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// =====================================================
// 4. Main composition – just plays the script
// =====================================================
export const AutoConceptReel: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = SCRIPT.reduce((sum, s) => sum + s.durationInFrames, 0);
  const progress = frame / totalFrames;

  let from = 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        fontFamily: 'Vazirmatn, Tahoma, sans-serif',
        overflow: 'hidden',
      }}
    >
      {SCRIPT.map((segment, i) => {
        const start = from;
        from += segment.durationInFrames;

        return (
          <Sequence key={i} from={start} durationInFrames={segment.durationInFrames}>
            <ConceptScene segment={segment} />
          </Sequence>
        );
      })}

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
