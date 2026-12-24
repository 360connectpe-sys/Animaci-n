import React from 'react';
import {Composition, Still} from 'remotion';
import {PortadaSolito} from './Portada';
import {SolitoVideo} from './SolitoVideo';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const RootSolito: React.FC = () => <><Composition id="Solito" component={SolitoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} /><Still id="Portada" component={PortadaSolito} width={W} height={H} /></>;
