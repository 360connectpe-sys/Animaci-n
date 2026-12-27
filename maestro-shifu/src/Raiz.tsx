import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
export const Raiz: React.FC = () => <Composition id="MaestroShifu" component={Video} width={1080} height={1920} fps={30} durationInFrames={750} />;
