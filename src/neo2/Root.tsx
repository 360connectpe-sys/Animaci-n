import React from 'react';
import {Composition, Still} from 'remotion';
import {RigSheet} from './scenes/RigSheet';
import {NEO2_FRAMES, NeoFilmV2} from './scenes/Film';

export const Neo2Root: React.FC = () => (
  <>
    <Composition id="NeoRoneoV2" component={NeoFilmV2} durationInFrames={NEO2_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="RigSheet" component={RigSheet} width={1080} height={1920} />
  </>
);
