import React from 'react';
import {prog} from '../../por-esos-ojos/core/anim';
import {Partner, Protagonist, ToonPose, toBody} from '../components/Toon';
import {Street} from '../../neo2/env/outdoors';
import {WarmLeaves} from '../env/Places';
import {C, Stage, camKf} from './Stage';

const step = (ph: number): ToonPose => ({
  liftL: Math.max(0, Math.sin(ph)) ** 1.4,
  liftR: Math.max(0, -Math.sin(ph)) ** 1.4,
  bob: 3 * Math.abs(Math.cos(ph)) - 2,
  lean: 1.5 * Math.sin(ph),
  tilt: -1.5 * Math.sin(ph),
});

/** 4 — Walking together down a quiet street at dusk; lamps turn on; parallax and leaves. */
export const Scene4: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const ph = lt * 2 * Math.PI * 0.75;
  const Y = 1720;
  const hx = 430;
  const sx = 650;
  const mid = {x: 540, y: Y - 280 + 5 * Math.sin(ph)};
  const he0 = step(ph);
  const she0 = step(ph + 0.4);
  const he: ToonPose = {...he0, handR: toBody(hx, Y, 1, he0, mid.x, mid.y)};
  const she: ToonPose = {...she0, handL: toBody(sx, Y, 1, she0, mid.x, mid.y)};
  const glance = lt > 2.4 && lt < 5.2;
  const cam = camKf(lt, [
    [0, C(540, 1250, 1.08)],
    [9, C(540, 1230, 1.18)],
  ]);
  return (
    <Stage cam={cam} grade="#ff9a5e" gradeAmt={0.18 - 0.08 * prog(lt, 4, 9)}>
      <Street t={t} zc={-0.34 * lt} sunset={1 - 0.45 * prog(lt, 3, 9)} lampsOn={prog(lt, 2.5, 6)} t0={26} />
      <Protagonist x={hx} y={Y} t={t} seed={8} pose={he} expression={glance ? 'tender' : 'smile'} facing={glance ? 'right' : 'front'} warmLight={0.7} lightSide={1} />
      <Partner x={sx} y={Y} t={t} seed={9} pose={she} expression={glance && lt > 3.2 ? 'happy' : 'calm'} facing={lt > 3.2 && lt < 5.2 ? 'left' : 'front'} warmLight={0.7} lightSide={-1} />
      <WarmLeaves t={t} />
    </Stage>
  );
};
