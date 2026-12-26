import React from 'react';
import {Composition, Still} from 'remotion';
import {Portada} from './Portada';
import {YogurcitoVideo} from './YogurcitoVideo';
import {FPS, FRAMES, H, W} from './data/timeline';
export const RootYogurcito: React.FC = () => <>
  <Composition id="YogurcitoCompleta" component={YogurcitoVideo} defaultProps={{version: 'completa' as const}} durationInFrames={FRAMES.completa} fps={FPS} width={W} height={H} />
  <Composition id="YogurcitoEstado" component={YogurcitoVideo} defaultProps={{version: 'estado' as const}} durationInFrames={FRAMES.estado} fps={FPS} width={W} height={H} />
  <Still id="YogurcitoPortada" component={Portada} width={W} height={H} />
</>;
