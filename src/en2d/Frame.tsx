import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Defs} from './props/Props';
export const Frame: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{background: '#111A38'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080" fontFamily="Montserrat"><Defs />{children}</svg></AbsoluteFill>;
