import React from 'react';
import {Composition, Still} from 'remotion';
import {AtrapadoVideo} from './AtrapadoVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const AtrapadoRoot: React.FC = () => (
  <>
    <Composition id="AtrapadoConMusica" component={AtrapadoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Composition id="AtrapadoSinMusica" component={AtrapadoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Still id="Portada1-DemasiadoJoven" component={CoverA} width={W} height={H} />
    <Still id="Portada2-SentirmeBien" component={CoverB} width={W} height={H} />
    <Still id="Portada3-UnaVida" component={CoverC} width={W} height={H} />
  </>
);
