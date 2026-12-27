import React from 'react';
import {Composition} from 'remotion';
import {ValeriaVideo} from './Video';
import {FPS, FRAMES, H, W} from './data/timeline';
export const RootValeria: React.FC = () => <Composition id="Cantante" component={ValeriaVideo} durationInFrames={FRAMES} fps={FPS} width={W} height={H} />;
