import React from 'react';
import {Partner, Protagonist} from '../components/Toon';
import {Bokeh} from '../env/Places';
import {C, Stage, camKf} from './Stage';

/** 6 — Peace in a look: intimate close-up, warm side light, bokeh; only breath, blinks and a quiet smile. */
export const Scene6: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const content = (lt > 3.4 && lt < 5.0) || lt > 7.6;
  const cam = camKf(lt, [
    [0, C(540, 1240, 1.8)],
    [9, C(540, 1230, 1.95)],
  ]);
  return (
    <Stage cam={cam} grade="#ffb45e" gradeAmt={0.2}>
      <Bokeh t={t} />
      <Protagonist x={400} y={1760} t={t} seed={12} expression={content ? 'calm' : 'smile'} facing="right" warmLight={0.9} lightSide={-1} pose={{tilt: 3}} />
      <Partner x={680} y={1760} t={t} seed={13} expression={content ? 'tender' : 'smile'} facing="left" warmLight={0.9} lightSide={1} pose={{tilt: -3}} />
    </Stage>
  );
};
