import React from 'react';
import {Composition} from 'remotion';
import {NeoFilm, NEO_FRAMES} from './scenes/Film';

export const NeoRoot: React.FC = () => (
  <Composition id="NeoRoneo" component={NeoFilm} durationInFrames={NEO_FRAMES} fps={60} width={1080} height={1920} />
);
