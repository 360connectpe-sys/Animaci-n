import React from 'react';
import {prog} from '../../por-esos-ojos/core/anim';
import {Protagonist} from '../components/Toon';
import {Room} from '../env/Places';
import {C, Stage, camKf} from './Stage';

/** 1 — Apertura: by the big window with a steaming cup, warm diagonal light, slow breathing. */
export const Scene1: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const look = lt > 3.2 && lt < 5.4;
  const cam = camKf(lt, [
    [0, C(600, 1250, 1.22)],
    [8.5, C(590, 1230, 1.3)],
  ]);
  return (
    <Stage cam={cam} grade="#ffb45e" gradeAmt={0.18}>
      <Room t={t} mood="evening" />
      <Protagonist x={600} y={1760} t={t} seed={1} cup expression={look ? 'smile' : 'calm'} facing={look ? 'up' : 'front'} warmLight={0.8 + 0.2 * prog(lt, 0, 3)} lightSide={-1} pose={{tilt: look ? -3 : 2}} />
    </Stage>
  );
};
