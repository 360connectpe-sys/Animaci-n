import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Expression, StickmanBoy, StickmanGirl} from '../components/Stickman';

const EX: Expression[] = ['neutral', 'smile', 'grin', 'calm', 'tender', 'sad', 'worried', 'thoughtful', 'pout', 'tired'];
export const RigSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#4a5a78'}}>
    <svg width={1080} height={1920}>
      {EX.map((e, i) => (
        <g key={e} transform={`translate(${(i % 4) * 270 + 135} ${Math.floor(i / 4) * 420 + 400}) scale(0.5)`}>
          {i % 2 ? <StickmanGirl x={0} y={0} t={1} seed={i} expression={e} talk={i > 7 ? 0.7 : 0} coveredByPolo={i === 9 ? 1 : 0} /> : <StickmanBoy x={0} y={0} t={1} seed={i} expression={e} hasPolo={i < 6} wet={i >= 6 ? 1 : 0} talk={i === 8 ? 0.8 : 0} />}
          <text y={70} textAnchor="middle" fill="#fff" fontSize={40} fontFamily="Inter">{e}</text>
        </g>
      ))}
      <g transform="translate(400 1650) scale(0.5)"><StickmanBoy x={0} y={0} t={1} seed={3} expression="grin" talk={0.9} pose={{seat: 1}} /></g>
      <g transform="translate(700 1650) scale(0.5)"><StickmanGirl x={0} y={0} t={1} seed={4} expression="sad" talk={0.5} pose={{seat: 1}} /></g>
    </svg>
  </AbsoluteFill>
);
