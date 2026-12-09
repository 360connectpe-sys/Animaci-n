import React from 'react';
import {Composition} from 'remotion';
import {LaCancionVideo} from './LaCancionVideo';
import {DURATION_FRAMES, FPS} from './data/timeline';

export const LaCancionRoot: React.FC = () => <Composition id="LaCancionVideo" component={LaCancionVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />;
