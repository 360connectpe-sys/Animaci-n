import React from 'react';
import {Composition, Still} from 'remotion';
import {FuerzaVideo} from './FuerzaVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const FuerzaRoot: React.FC = () => (
  <>
    <Composition id="ExcesosSoloVoz" component={FuerzaVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Composition id="ExcesosConMusica" component={FuerzaVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Still id="PortadaA-EntreDosVidas" component={CoverA} width={W} height={H} />
    <Still id="PortadaB-Libertad" component={CoverB} width={W} height={H} />
    <Still id="PortadaC-SentimientosOcultos" component={CoverC} width={W} height={H} />
  </>
);
