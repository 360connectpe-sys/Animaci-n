import React from 'react';
import {Composition} from 'remotion';
import {Video666} from './Video666';
import {FPS, FRAMES, H, W} from './data/timeline';
export const Root666: React.FC = () => <Composition id="S666" component={Video666} defaultProps={{}} durationInFrames={FRAMES} fps={FPS} width={W} height={H} />;
