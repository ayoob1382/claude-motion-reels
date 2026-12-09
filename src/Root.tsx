import React from 'react';
import {Composition} from 'remotion';
import {MinimalReel} from './compositions/MinimalReel';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MinimalReel"
        component={MinimalReel}
        durationInFrames={150} // 5 seconds at 30fps
        fps={30}
        width={1080}
        height={1920} // Instagram Reels vertical
        defaultProps={{
          title: 'عنوان تست',
          subtitle: 'این یک موشن گرافیک تست است',
        }}
      />
    </>
  );
};
