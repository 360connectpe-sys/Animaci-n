import React from 'react';
import {Composition, Still} from 'remotion';
import {BaileVideo} from './BaileVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const RootBaile: React.FC = () => (
  <>
    <Composition id="Baile" component={BaileVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Still id="PortadaA-UltimoBaile" component={CoverA} width={W} height={H} />
    <Still id="PortadaB-Recuerdos" component={CoverB} width={W} height={H} />
    <Still id="PortadaC-DosSillas" component={CoverC} width={W} height={H} />
  </>
);
