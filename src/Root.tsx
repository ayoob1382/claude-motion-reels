import React from 'react';
import {Composition} from 'remotion';
import {MinimalReel} from './compositions/MinimalReel';
import {SmallHabits} from './compositions/SmallHabits';
import {AutoConceptReel} from './compositions/AutoConceptReel';
import {FearOfStarting} from './compositions/FearOfStarting';
import {KnowingVsDoing} from './compositions/KnowingVsDoing';
import {TwoMinuteHabit} from './compositions/TwoMinuteHabit';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TwoMinuteHabit"
        component={TwoMinuteHabit}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KnowingVsDoing"
        component={KnowingVsDoing}
        durationInFrames={910}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FearOfStarting"
        component={FearOfStarting}
        durationInFrames={940}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AutoConceptReel"
        component={AutoConceptReel}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SmallHabits"
        component={SmallHabits}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MinimalReel"
        component={MinimalReel}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: 'عنوان تست',
          subtitle: 'این یک موشن گرافیک تست یک دقیقه‌ای است',
        }}
      />
    </>
  );
};
