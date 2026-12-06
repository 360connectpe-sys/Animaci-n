import React from 'react';
import {Composition} from 'remotion';
import {CompartirVideo} from './CompartirVideo';
import {DURATION_FRAMES, FPS} from './data/timeline';

export const CompartirRoot: React.FC = () => (
  <Composition id="CompartirVideo" component={CompartirVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />
);
