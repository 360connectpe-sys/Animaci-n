import React from 'react';
import {Composition} from 'remotion';
import {CaperuzaVideo} from './CaperuzaVideo';
import {DURATION_FRAMES, FPS} from './data/timeline';

export const CaperuzaRoot: React.FC = () => <Composition id="CaperuzaVideo" component={CaperuzaVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />;
