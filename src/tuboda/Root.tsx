import React from 'react';
import {Composition} from 'remotion';
import {TuBodaVideo} from './TuBodaVideo';
import {DURATION_FRAMES, FPS} from './data/timeline';

export const TuBodaRoot: React.FC = () => <Composition id="TuBodaVideo" component={TuBodaVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />;
