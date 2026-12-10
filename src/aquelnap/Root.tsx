import React from 'react';
import {Composition, Still} from 'remotion';
import {AquelNapVideo} from './AquelNapVideo';
import {CoverA, CoverB, CoverC} from './covers/Covers';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';

export const AquelNapRoot: React.FC = () => (
  <>
    <Composition id="AquelNapVideo" component={AquelNapVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
    <Still id="PortadaA-Cosmica" component={CoverA} width={W} height={H} />
    <Still id="PortadaB-Romantica" component={CoverB} width={W} height={H} />
    <Still id="PortadaC-Emocional" component={CoverC} width={W} height={H} />
  </>
);
