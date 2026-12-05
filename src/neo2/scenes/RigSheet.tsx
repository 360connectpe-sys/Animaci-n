import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EX, Person, pose, walkCycle} from '../rig/Person';

const names = Object.keys(EX) as (keyof typeof EX)[];
export const RigSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#cfc8c0'}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {names.slice(0, 11).map((n, i) => (
        <g key={n}>
          <Person who={i % 2 ? 'her' : 'him'} x={110 + (i % 4) * 280} y={330 + Math.floor(i / 4) * 330} s={0.5} p={pose()} e={EX[n]} t={0.3} uid={`r${i}`} />
          <text x={110 + (i % 4) * 280} y={350 + Math.floor(i / 4) * 330} textAnchor="middle" fontSize={24} fontFamily="Inter">{n}</text>
        </g>
      ))}
      <Person who="him" x={200} y={1880} s={0.85} p={pose({...walkCycle(1.2)})} e={EX.joy} t={0.3} uid="w1" />
      <Person who="her" x={480} y={1880} s={0.85} p={pose({seated: true, handL: {x: -60, y: -120}, handR: {x: 60, y: -120}})} e={EX.tender} t={0.3} uid="w2" />
      <Person who="stranger" x={760} y={1880} s={0.85} p={pose({...walkCycle(4.4), handR: {x: 150, y: -420, bend: 'down'}})} e={EX.surprise} t={0.3} uid="w3" />
      <Person who="her" x={960} y={1880} s={0.85} p={pose({...walkCycle(2.6)})} e={EX.sad} t={0.3} uid="w4" />
    </svg>
  </AbsoluteFill>
);
