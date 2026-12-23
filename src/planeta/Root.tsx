import React from 'react';
import {Composition, Still} from 'remotion';
import {PlanetaVideo} from './PlanetaVideo';
import {Portada} from './covers/Cover';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const RootPlaneta: React.FC = () => <><Composition id="Planeta" component={PlanetaVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} /><Still id="Portada" component={Portada} width={W} height={H} /></>;
