import React from 'react';
import {Composition, Still} from 'remotion';
import {MeJaloVideo} from './MeJaloVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

/** Picture only: the two sound tracks (with and without the song) are built by audio/mix.py and muxed afterwards. */
export const MeJaloRoot: React.FC = () => (
  <>
    <Composition id="MeJalo" component={MeJaloVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="Portada1-EntreMillonesDeOjos" component={CoverA} width={W} height={H} />
    <Still id="Portada2-OtrosOjos" component={CoverB} width={W} height={H} />
    <Still id="Portada3-NuncaSeOlvidan" component={CoverC} width={W} height={H} />
  </>
);
