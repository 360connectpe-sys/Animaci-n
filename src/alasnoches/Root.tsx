import React from 'react';
import {Composition, Still} from 'remotion';
import {ALasNochesVideo} from './ALasNochesVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const ALasNochesRoot: React.FC = () => (
  <>
    <Composition id="ALasNochesVideo" component={ALasNochesVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="PortadaA-Jardin" component={CoverA} width={W} height={H} />
    <Still id="PortadaB-CamaVacia" component={CoverB} width={W} height={H} />
    <Still id="PortadaC-UltimaNoche" component={CoverC} width={W} height={H} />
  </>
);
