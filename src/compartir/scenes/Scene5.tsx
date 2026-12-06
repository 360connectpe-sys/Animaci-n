import React from 'react';
import {prog} from '../../por-esos-ojos/core/anim';
import {Partner, Protagonist} from '../components/Toon';
import {Room, SOFA} from '../env/Places';
import {C, Stage, camKf} from './Stage';

/** 5 — Lowering the guard: night window with the city twinkling, warm lamp; he rests his head toward her. */
export const Scene5: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const rest = prog(lt, 6.0, 7.2);
  const seat = {seated: true, seatH: SOFA.seatH, handL: {x: -46, y: -150}, handR: {x: 46, y: -150}};
  const cam = camKf(lt, [
    [0, C(545, 1330, 1.12)],
    [10.6, C(545, 1300, 1.3)],
  ]);
  return (
    <Stage cam={cam} grade="#26305c" gradeAmt={0.25}>
      <Room t={t} mood="night" furniture="sofa" />
      <Protagonist x={400} y={SOFA.feetY} t={t} seed={10} pose={{...seat, tilt: 11 * rest, headX: 34 * rest, lean: 3 * rest}} expression={rest > 0.5 ? 'calm' : lt > 1.6 ? 'thoughtful' : 'neutral'} facing={rest > 0.5 ? 'front' : 'up'} warmLight={0.6} lightSide={1} />
      <Partner x={690} y={SOFA.feetY} t={t} seed={11} pose={{...seat, tilt: -4 * rest}} expression={rest > 0.6 ? 'tender' : 'smile'} facing={lt > 2.2 && rest < 0.6 ? 'left' : 'front'} warmLight={0.6} lightSide={1} />
    </Stage>
  );
};
