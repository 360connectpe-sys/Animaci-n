import React from 'react';
import {Composition, Still} from 'remotion';
import {MirarteVideo} from './MirarteVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const MirarteRoot: React.FC = () => (
  <>
    <Composition id="MirarteSinMusica" component={MirarteVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Composition id="MirarteConMusica" component={MirarteVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Still id="Portada1-VolverAMirarte" component={CoverA} width={W} height={H} />
    <Still id="Portada2-DosPerspectivas" component={CoverB} width={W} height={H} />
    <Still id="Portada3-SegundaOportunidad" component={CoverC} width={W} height={H} />
  </>
);
