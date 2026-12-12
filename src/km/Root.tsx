import React from 'react';
import {Composition, Still} from 'remotion';
import {KmVideo} from './KmVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const KmRoot: React.FC = () => (
  <>
    <Composition id="KmSoloVoz" component={KmVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Composition id="KmConMusica" component={KmVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Still id="PortadaA-ElAbrazo" component={CoverA} width={W} height={H} />
    <Still id="PortadaB-LugarSeguro" component={CoverB} width={W} height={H} />
    <Still id="PortadaC-MismaLuna" component={CoverC} width={W} height={H} />
  </>
);
