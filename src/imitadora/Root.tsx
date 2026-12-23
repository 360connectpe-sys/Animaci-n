import React from 'react';
import {Composition, Still} from 'remotion';
import {ImitadoraVideo} from './ImitadoraVideo';
import {Portada} from './covers/Cover';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const RootImitadora: React.FC = () => (<><Composition id="Imitadora" component={ImitadoraVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} /><Still id="Portada" component={Portada} width={W} height={H} /></>);
