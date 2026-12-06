import React from 'react';
import {AbsoluteFill} from 'remotion';
import {prog} from '../../por-esos-ojos/core/anim';
import {BENCH, Park, ParkFront} from '../components/ParkBackground';
import {RainLayer} from '../components/RainLayer';
import {Expression, StickmanBoy, StickmanGirl} from '../components/Stickman';
import {T, clip, saying, talk, wordTime} from '../data/timeline';
import {HER_X, HIM_X, SEATED} from './Scene1';
import {Cam, C, Plane, camKf} from './Stage';

/** 2 — The intimate talk: shot / reverse shot, blurred bokeh park behind, then the two-shot. */
export const Scene2: React.FC<{t: number}> = ({t}) => {
  const e2 = clip('E2');
  const h2 = clip('H2');
  const e3 = clip('E3');
  const contigo = wordTime('H2', 'contigo');
  const shotB = h2.from - 0.15; // on him
  const shotC = wordTime('H2', 'pero') - 0.25; // two-shot as he turns to her
  const shotD = e3.from - 0.2;
  let cam: Cam;
  if (t < shotB) cam = camKf(t - T.s2, [[0, C(HER_X - 40, 1300, 1.85)], [shotB - T.s2, C(HER_X - 30, 1290, 1.98)]]);
  else if (t < shotC) cam = camKf(t - shotB, [[0, C(HIM_X + 30, 1300, 1.85)], [shotC - shotB, C(HIM_X + 30, 1285, 2.05)]]);
  else if (t < shotD) cam = camKf(t - shotC, [[0, C(540, 1330, 1.45)], [shotD - shotC, C(540, 1320, 1.58)]]);
  else cam = camKf(t - shotD, [[0, C(560, 1320, 1.6)], [T.s3 - shotD, C(565, 1310, 1.78)]]);

  // him
  const turned = prog(t, contigo - 0.9, contigo - 0.2);
  let himExpr: Expression = 'thoughtful';
  if (t < h2.from) himExpr = 'neutral';
  if (saying('caos', t, 0.5) || saying('colapso', t, 0.7)) himExpr = 'sad';
  if (t > contigo - 0.9) himExpr = saying('frio', t, 2) ? 'smile' : 'tender';
  if (t > e3.from) himExpr = 'calm';
  const himGaze = t < h2.from ? {x: 0.6, y: 0} : turned > 0.5 ? {x: 1, y: 0} : {x: -0.2, y: -0.5};
  // her
  const lean = prog(t, e3.from + 0.3, e3.from + 1.6);
  let herExpr: Expression = t < e2.to ? 'worried' : 'tender';
  if (t > h2.from && t < contigo - 0.6) herExpr = 'worried';
  if (t > e3.from) herExpr = 'tender';
  const sigh = t > e3.from && t < e3.from + 1.4 ? 0.85 : t > e3.to - 0.6 ? 0.4 : 0;
  const warm = 0.6 + 0.5 * prog(t, e3.from, e3.to);
  const cold = t > e3.from ? 0 : 0.5;
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={7}>
        <Park t={t} mode={0} rain={1} />
      </Plane>
      <RainLayer t={t} intensity={0.85} layers={['far', 'mid']} />
      <Plane cam={cam}>
        <StickmanBoy x={HIM_X} y={BENCH.feetY} t={t} seed={1} pose={{...SEATED, handL: {x: -46, y: -150}, handR: {x: 50, y: -150}, tilt: 4 * turned + 3 * lean, headX: 6 * lean}} expression={himExpr} gaze={himGaze} talk={talk('el', t)} vapor={talk('el', t) > 0 ? cold : 0} rim={warm} lightSide={1} />
        <StickmanGirl x={HER_X} y={BENCH.feetY} t={t} seed={2} pose={{...SEATED, handL: {x: -50, y: -150}, handR: {x: 46, y: -150}, tilt: -12 * lean, headX: -42 * lean, lean: -4 * lean}} expression={herExpr} gaze={lean > 0.3 ? {x: -0.4, y: 0.3} : {x: -1, y: 0}} closeEyes={sigh} talk={talk('ella', t)} vapor={talk('ella', t) > 0 ? cold : 0} rim={warm} lightSide={-1} />
        <ParkFront t={t} mode={0} rain={1} roof={false} />
      </Plane>
    </AbsoluteFill>
  );
};
