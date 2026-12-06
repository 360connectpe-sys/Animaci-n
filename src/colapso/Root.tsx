import React from 'react';
import {Composition, Still} from 'remotion';
import {ColapsoVideo} from './ColapsoVideo';
import {DURATION_FRAMES, FPS} from './data/timeline';
import {RigSheet} from './scenes/RigSheet';

export const ColapsoRoot: React.FC = () => (
  <>
    <Composition id="ColapsoVideo" component={ColapsoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />
    <Still id="ColapsoRig" component={RigSheet} width={1080} height={1920} />
  </>
);
