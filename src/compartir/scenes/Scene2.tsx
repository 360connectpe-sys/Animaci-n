import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Partner, Protagonist} from '../components/Toon';
import {AlbumCoverCard} from '../components/AlbumCoverCard';
import {Room} from '../env/Places';
import {C, Stage} from './Stage';

/** 2 — The song: blurred warm room, the cover card springs in, the couple calm below. */
export const Scene2: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const glance = lt > 4.2 && lt < 6.6;
  return (
    <AbsoluteFill>
      <Stage cam={C(540, 1100, 1.0 + lt * 0.004)} grade="#ffb45e" gradeAmt={0.25}>
        <g filter="url(#cp-blur)">
          <Room t={t} mood="evening" />
        </g>
        <rect x={-600} y={-400} width={2300} height={2800} fill="#2a1622" opacity={0.35} />
        <Protagonist x={400} y={1650} s={0.8} t={t} seed={2} expression={glance ? 'tender' : 'smile'} facing={glance ? 'right' : 'front'} warmLight={0.6} />
        <Partner x={680} y={1650} s={0.8} t={t} seed={5} expression={glance ? 'tender' : 'smile'} facing={glance ? 'left' : 'front'} warmLight={0.6} lightSide={-1} />
      </Stage>
      <AlbumCoverCard t={t} since={8.4} size={500} cx={540} cy={640} />
    </AbsoluteFill>
  );
};
