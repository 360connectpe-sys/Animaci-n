import React from 'react';
import {Composition, Still} from 'remotion';
import {EsperarteVideo} from './EsperarteVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const EsperarteRoot: React.FC = () => (
  <>
    <Composition id="EsperarteConMusica" component={EsperarteVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Composition id="EsperarteSinMusica" component={EsperarteVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Still id="Portada1-MeAcostumbraste" component={CoverA} width={W} height={H} />
    <Still id="Portada2-CuandoQuerias" component={CoverB} width={W} height={H} />
    <Still id="Portada3-HorasASilencio" component={CoverC} width={W} height={H} />
  </>
);
