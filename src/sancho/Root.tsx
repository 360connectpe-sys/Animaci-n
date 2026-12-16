import React from 'react';
import {Composition, Still} from 'remotion';
import {SanchoVideo} from './SanchoVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const SanchoRoot: React.FC = () => (
  <>
    <Composition id="SanchoConMusica" component={SanchoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Composition id="SanchoSinMusica" component={SanchoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Still id="Portada1-YaTeniaPareja" component={CoverA} width={W} height={H} />
    <Still id="Portada2-AmorORefugio" component={CoverB} width={W} height={H} />
    <Still id="Portada3-AventuraAmor" component={CoverC} width={W} height={H} />
  </>
);
