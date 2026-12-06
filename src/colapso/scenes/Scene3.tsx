import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {BENCH, Park, ParkFront} from '../components/ParkBackground';
import {RainLayer} from '../components/RainLayer';
import {HeldPolo, Pose, StickmanBoy, StickmanGirl, toBody} from '../components/Stickman';
import {T, clip, talk, wordTime} from '../data/timeline';
import {HER_X, HIM_X} from './Scene1';
import {Cam, C, Plane, camKf} from './Stage';

const step = (ph: number) => ({
  liftL: Math.max(0, Math.sin(ph)) ** 1.3,
  liftR: Math.max(0, -Math.sin(ph)) ** 1.3,
  bob: 4 * Math.abs(Math.cos(ph)) - 3,
  lean: 2 * Math.sin(ph),
});

/**
 * 3 — The rain won't stop: they stand up, he pulls off his polo and throws it over her head, she
 * protests, he smiles and they run off together (lateral tracking shot). `mt` is motion time
 * (slows down when the memory starts to dissolve).
 */
export const Scene3: React.FC<{t: number; mt: number}> = ({t, mt}) => {
  const h3 = clip('H3');
  const e4 = clip('E4');
  const tSi = wordTime('H3', 'si');
  const tToma = wordTime('H3', 'toma');
  const tPolo = wordTime('H3', 'polo');
  const tAnda = wordTime('H4', 'anda');
  const rise = prog(mt, tSi - 0.1, tSi + 0.9);
  const seat = 1 - rise;
  // walking
  const walkD = Math.max(0, mt - tAnda - 0.15) * 300;
  const ph = (mt - tAnda) * 2 * Math.PI * 1.25;
  const close = prog(mt, tSi + 0.9, tToma - 1.4); // step closer after standing
  let hisX = lerp(HIM_X, 425, close);
  let herX = lerp(HER_X, 695, close);
  hisX += walkD;
  herX += walkD;
  const walking = mt > tAnda + 0.15;
  const st = walking ? step(ph) : {};
  const st2 = walking ? step(ph + 0.5) : {};
  const Y = BENCH.feetY;
  const base: Pose = {seat, seatH: BENCH.seatH};
  // his arms: take polo off over the head, then throw it over her head
  const up = prog(mt, tToma - 1.5, tToma - 0.9);
  const down = prog(mt, tToma - 0.5, tToma + 0.2);
  const reach = prog(mt, tPolo - 0.7, tPolo - 0.15);
  const back = prog(mt, tPolo + 0.5, tPolo + 1.2);
  const hasPolo = mt < tToma - 0.7;
  const sy = -444;
  let him: Pose = {...base, ...st, tilt: 3};
  const restL = {x: -96, y: sy + 170 + (1 - rise) * 80};
  const restR = {x: 96, y: sy + 170 + (1 - rise) * 80};
  const L = (a: {x: number; y: number}, b: {x: number; y: number}, k: number) => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k)});
  let hL = restL;
  let hR = restR;
  if (mt > tToma - 1.5 && !walking) {
    const over = {x: -38, y: sy - 230};
    const overR = {x: 38, y: sy - 230};
    const chest = {x: -60, y: sy + 70};
    const chestR = {x: 60, y: sy + 70};
    const toHer = {x: 60, y: sy - 60};
    const toHerR = {x: 150, y: sy - 80};
    hL = L(L(L(restL, over, up), chest, down), toHer, reach);
    hR = L(L(L(restR, overR, up), chestR, down), toHerR, reach);
    hL = L(hL, restL, back);
    hR = L(hR, {x: 120, y: sy + 150}, back);
  }
  if (walking) {
    hR = toBody(hisX, Y, 1, {...base, ...st}, herX - 70, Y - 444 + 40);
    hL = {x: -96 + 14 * Math.sin(ph), y: sy + 165};
  }
  him = {...him, handL: hL, handR: hR};
  const handW = (h: {x: number; y: number}) => ({x: hisX + h.x, y: Y + h.y});
  const mid = {x: (handW(hL).x + handW(hR).x) / 2, y: (handW(hL).y + handW(hR).y) / 2};
  // the polo in the air: from his hands in an arc onto her head
  const fly = prog(mt, tPolo - 0.15, tPolo + 0.35);
  const herHeadTop = {x: herX, y: Y - 444 - 240};
  const poloPos = {x: lerp(mid.x, herHeadTop.x, fly), y: lerp(mid.y - 20, herHeadTop.y + 60, fly) - Math.sin(fly * Math.PI) * 120};
  const showHeld = mt > tToma - 0.7 && fly < 1;
  const drape = prog(mt, tPolo + 0.25, tPolo + 0.6);
  // her
  const shake = mt > e4.from && mt < e4.from + 0.9 ? Math.sin((mt - e4.from) * 18) * 10 : 0;
  const her: Pose = {
    ...base,
    ...st2,
    tilt: shake * 0.5,
    headX: shake,
    handL: drape > 0.5 ? {x: -44, y: sy + 30} : {x: -96, y: sy + 170},
    handR: drape > 0.5 ? (mt > e4.from && mt < e4.to + 0.4 ? {x: 150, y: sy + 120} : {x: 44, y: sy + 30}) : {x: 96, y: sy + 170},
  };
  const wet = prog(mt, tToma, tToma + 3);
  const herExpr = mt > e4.from - 0.2 && mt < e4.to + 0.5 ? 'worried' : drape > 0 ? 'tender' : t < h3.from + 1.4 ? 'smile' : 'neutral';
  const himExpr = mt > e4.to ? 'grin' : mt > tToma - 1.5 && mt < tToma ? 'neutral' : 'smile';
  // camera
  const midX = (hisX + herX) / 2;
  let cam: Cam;
  if (!walking)
    cam = camKf(mt, [
      [T.s3, C(540, 1300, 1.25)],
      [tSi - 0.1, C(540, 1290, 1.28)],
      [tSi + 1.0, C(560, 1170, 1.12)],
      [tToma - 1.5, C(565, 1150, 1.22)],
      [tPolo + 1.2, C(565, 1120, 1.32)],
      [e4.from, C(600, 1140, 1.4)],
      [tAnda, C(585, 1160, 1.3)],
    ]);
  else {
    const k = prog(mt, tAnda + 0.15, tAnda + 1.3);
    cam = {x: lerp(585, midX + 60, k), y: 1160, zoom: lerp(1.3, 1.12, k)};
  }
  const benchFirst = rise > 0.5;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Park t={t} mode={0} rain={1} span={[-600, 3200]} />
        {benchFirst && <ParkFront t={mt} mode={0} rain={1.3} roof={false} />}
      </Plane>
      <RainLayer t={mt} intensity={1.35} wind={0.24} layers={['far', 'mid']} splashY={[1620, 1900]} />
      <Plane cam={cam}>
        <StickmanGirl x={herX} y={Y} t={mt} seed={2} pose={her} expression={herExpr} gaze={{x: -1, y: 0}} talk={talk('ella', t)} coveredByPolo={drape} rim={0.5} lightSide={-1} wet={0.2} />
        <StickmanBoy x={hisX} y={Y} t={mt} seed={1} hasPolo={hasPolo} pose={him} expression={himExpr} gaze={mt > tToma - 1.5 && mt < tToma - 0.5 ? {x: 0, y: -0.3} : {x: 1, y: 0}} talk={talk('el', t)} wet={wet} rim={0.5} lightSide={1} />
        {showHeld && <HeldPolo x={poloPos.x} y={poloPos.y} rot={-20 + 40 * fly} w={1 - 0.2 * Math.sin(fly * Math.PI)} />}
        {!benchFirst && <ParkFront t={mt} mode={0} rain={1.3} roof={false} />}
        <ParkFront t={mt} mode={0} rain={1.3} bench={false} />
      </Plane>
      <RainLayer t={mt} intensity={1.35} wind={0.24} layers={['near']} />
    </AbsoluteFill>
  );
};
