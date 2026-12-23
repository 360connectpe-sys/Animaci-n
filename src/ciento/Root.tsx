import React from 'react';
import {Composition} from 'remotion';
import {CientoVideo} from './CientoVideo';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const RootCiento: React.FC = () => <Composition id="Ciento" component={CientoVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />;
