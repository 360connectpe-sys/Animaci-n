import React from 'react';
import {Composition} from 'remotion';
import {VuelveVideo} from './Video';
import {FPS, FRAMES, H, W} from './data/timeline';
export const RootVuelve: React.FC = () => <Composition id="Vuelve" component={VuelveVideo} durationInFrames={FRAMES} fps={FPS} width={W} height={H} />;
