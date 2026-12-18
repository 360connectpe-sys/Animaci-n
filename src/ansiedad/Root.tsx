import React from 'react';
import {Composition, Still} from 'remotion';
import {AnsiedadVideo} from './AnsiedadVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const AnsiedadRoot: React.FC = () => (
  <>
    <Composition id="AnsiedadConMusica" component={AnsiedadVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: true}} />
    <Composition id="AnsiedadSinMusica" component={AnsiedadVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} defaultProps={{music: false}} />
    <Still id="Portada1-DobleVida" component={CoverA} width={W} height={H} />
    <Still id="Portada2-Notificacion" component={CoverB} width={W} height={H} />
    <Still id="Portada3-Reflejo" component={CoverC} width={W} height={H} />
  </>
);
