import React from 'react';
import {Composition} from 'remotion';
import {VoodooVideo} from './VoodooVideo';
import {DURATION_FRAMES, FPS, H, W} from './data/timeline';
export const RootVoodoo: React.FC = () => <Composition id="Voodoo" component={VoodooVideo} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />;
