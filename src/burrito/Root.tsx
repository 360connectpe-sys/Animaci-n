import React from 'react';
import {Composition} from 'remotion';
import {BurritoVideo} from './BurritoVideo';
import {DURATION_FRAMES, FPS, H, W} from './base';
export const RootBurrito: React.FC = () => <Composition id="Burrito" component={BurritoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true, text: true}} />;
