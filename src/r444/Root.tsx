import React from 'react';
import {Composition, Still} from 'remotion';
import {Video444} from './Video444';
import {CoverAlt, CoverMain} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const Root444: React.FC = () => (
  <>
    <Composition id="R444" component={Video444} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Still id="Portada1-444Remix" component={CoverMain} width={W} height={H} />
    <Still id="Portada2-444Remix-SinFrase" component={CoverAlt} width={W} height={H} />
  </>
);
