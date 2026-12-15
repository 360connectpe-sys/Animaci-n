import React from 'react';
import {AbsoluteFill} from 'remotion';
import {MONT} from '../../aquelnap/fonts';
import {INK} from '../../colapso/components/Stickman';
import {CAFE2, CafeChair, CafeTable2, CafeWarm, HER_ROOM, HerRoom, HisRoom, PARK, ROOM, SunsetPark} from '../../alasnoches/env/Rooms';
import {laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer, Friend} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {Rain, Umbrella} from '../../km/env/World';
import {APART, KEY, LOVE, MEET, SCENES, wordAt} from '../data/timeline';
import {HerNow, HerPast, HimNow, HimPast, NOW_JACKET} from '../components/Cast';
import {C, FACE, GoldenHug, Iris, Photo, Plane, camKf, cut, eyeAt, faceAt, lerp, prog} from './common';

const sc = (i: number) => SCENES[i - 1];
const HEAD = STREET_Y - 563;
export const BENCH_SEAT = 174;

/* ------------------------------------------------------------------ the street where they meet again (sunset) */
export const MeetStreet: React.FC<{t: number; t0: number; slow?: number; dusk?: number}> = ({t, t0, slow = 0, dusk = 0.62}) => {
  const tc = t - slow * 0.6 * Math.max(0, t - t0);
  return (
    <g>
      <CityStreet t={tc} dawn={dusk} />
      {[
        [2, -500, 90, 0.66],
        [6, 1700, -80, 0.64],
        [11, 300, -60, 0.6],
        [14, 900, 70, 0.62],
      ].map(([i, x0, v, s]) => (
        <Dancer key={i} i={i} x={x0 + (tc - t0) * v} y={STREET_Y - 150} s={s} t={tc} seed={200 + i} face={FACE.neutral} walking={(tc - t0) * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} shadow={false} rim={1} rimColor={MEET.orange} />
      ))}
    </g>
  );
};

/* ================================================================== 01 — hook: seeing her again */
export const S01: React.FC<{t: number}> = ({t}) => {
  const ojos = wordAt(1, 'ojos');
  const persona = wordAt(1, 'persona');
  const nunca = wordAt(1, 'nunca');
  const stop = 1.5;
  const hx = t < stop ? 200 + t * 150 : 200 + stop * 150 - 0 + prog(t, stop, stop + 0.6) * 30;
  const herStop = ojos + 0.4;
  const sx = t < herStop ? 1250 - t * 210 : 1250 - herStop * 210;
  const lift = prog(t, ojos - 0.3, ojos + 0.2);
  const flash = prog(t, ojos + 0.25, ojos + 0.35) * (1 - prog(t, ojos + 0.75, ojos + 0.9));
  const shots: [number, ReturnType<typeof C>][] = [
    [0, C(hx + 180, 1240, 1.15)],
    [stop - 0.05, C(hx + 40, HEAD + 10, 2.9)],
    [ojos + 0.9, C(sx, HEAD + 20, 2.5)],
    [persona + 0.9, C(hx, HEAD + 20, 2.4)],
    [nunca + 0.3, C((hx + sx) / 2, 1190, 1.4)],
  ];
  const cam = t < stop - 0.05 ? C(hx + 180, 1240, 1.15) : cut(t, shots);
  const his = faceAt(t, [
    [0, 'neutral'],
    [stop - 0.2, 'neutral', {wide: 0.3}],
    [stop + 0.3, 'surprise', {mouthO: 0.25, wide: 0.8}],
    [ojos + 0.9, 'surprise', {mouthO: 0.15, wide: 0.5}],
    [nunca, 'tender', {smile: 0.25, wide: 0.3}],
  ]);
  const hers = faceAt(t, [
    [0, 'neutral'],
    [ojos, 'surprise', {mouthO: 0.15, wide: 0.6}],
    [persona + 0.6, 'tender', {smile: 0.2}],
    [nunca + 0.8, 'wistful', {smile: 0.1}],
  ]);
  const sil = prog(t, ojos - 0.4, ojos + 0.3);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={cam.zoom > 2 ? 4 : 0.5}>
        <MeetStreet t={t} t0={0} slow={prog(t, ojos, ojos + 0.6)} />
      </Plane>
      <Plane cam={cam}>
        <g style={{filter: `brightness(${lerp(0.25, 1, sil)})`}}>
          <HerNow x={sx} y={STREET_Y} t={t} seed={7} face={hers} walking={t < herStop ? t * 6 : undefined} gaze={{x: lerp(-0.4, -0.8, lift), y: lerp(0.5, 0, lift)}} rim={2.2} rimColor={MEET.orange} lightSide={-1} />
        </g>
        <HimNow x={hx} y={STREET_Y} t={t} seed={3} face={his} phone={1 - prog(t, stop - 0.3, stop + 0.1)} walking={t < stop ? t * 6 : undefined} gaze={t < stop - 0.4 ? {x: 0, y: 0.7} : {x: 0.8, y: 0}} jacket={NOW_JACKET} rim={2} rimColor={MEET.orange} lightSide={1} />
      </Plane>
      {flash > 0 && (
        <AbsoluteFill style={{opacity: flash}}>
          <GoldenHug t={t} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, rgba(255,230,180,0.9), rgba(255,180,90,0) 70%)', opacity: 0.6 * Math.max(0, 1 - Math.abs(t - (ojos + 0.3)) / 0.18), mixBlendMode: 'screen'}} />
      <Feature lines={[['VOLVERTE A VER…', '#fff']]} k={prog(t, 0.2, 0.6)} top={220} size={74} />
      <div style={{position: 'absolute', top: 320, left: 60, right: 140, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 40, color: MEET.gold, opacity: prog(t, persona, persona + 0.5), textShadow: '0 3px 14px rgba(20,8,40,0.95)'}}>FUE RECORDAR TODO LO QUE FUIMOS</div>
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — a follower's story: the photo comes alive */
export const FirstMeeting: React.FC<{t: number; t0: number; hold?: number}> = ({t, t0, hold = 0}) => {
  const walkT = t0 + 2.0;
  const walking = t > walkT;
  const x = walking ? 400 + (t - walkT) * 110 : 400;
  const fidget = Math.sin(t * 5) * 14 * (1 - prog(t, t0 + 1.2, t0 + 1.8));
  const brush = prog(t, walkT + 1.0, walkT + 1.2) * (1 - prog(t, walkT + 1.3, walkT + 1.5));
  const handHold = Math.max(hold, prog(t, walkT + 1.7, walkT + 2.1));
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1330, 1.35)],
    [walkT, C(560, 1300, 1.5)],
    [t0 + 5.0, C(x + 180, 1320, 1.4)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <SunsetPark t={t} />
        <HimPast x={x} y={PARK.feetY + 130} t={t} seed={3} face={faceAt(t, [[t0, 'insecure', {smile: 0.2, blush: 1}], [t0 + 1.0, 'smile', {smile: 0.45, blush: 1}], [walkT + 1.8, 'happy', {blush: 0.9}]])} talk={talking(t, t0 + 0.3, t0 + 1.2, 0.5)} walking={walking ? (t - walkT) * 5.8 : undefined} gaze={t < t0 + 0.9 ? {x: 0.2, y: 0.5} : {x: 0.7, y: 0}} pose={{tilt: 4, ...(walking ? {} : {handL: {x: -40 + fidget, y: -310}, handR: {x: 40 - fidget, y: -310}}), ...(walking ? {handR: {x: lerp(96, 105, Math.max(brush, handHold)), y: -280}} : {})}} rim={1.8} rimColor={LOVE.sunset} lightSide={1} />
        <HerPast x={x + 220} y={PARK.feetY + 130} t={t} seed={7} face={faceAt(t, [[t0, 'smile', {smile: 0.5}], [t0 + 0.8, 'happy'], [walkT + 1.8, 'tender', {smile: 0.6, blush: 1}]])} talk={laugh(t, t0 + 1.0, t0 + 1.7, 0.6)} walking={walking ? (t - walkT) * 5.8 + 0.3 : undefined} gaze={{x: -0.7, y: 0}} pose={{tilt: -8, ...(walking ? {handL: {x: lerp(-96, -115, Math.max(brush, handHold)), y: -280}} : {})}} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: `rgba(255,200,110,${0.12 + 0.12 * handHold})`, mixBlendMode: 'soft-light'}} />
    </AbsoluteFill>
  );
};

export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const into = prog(t, sc(2).to - 0.9, sc(2).to + 0.1);
  const settle = prog(t, t0 - 0.3, t0 + 0.6);
  const hx = 200 + 1.5 * 150 + 30;
  const eye = eyeAt(hx, STREET_Y, 1);
  return (
    <AbsoluteFill>
      {/* from his eye… */}
      {settle < 1 && (
        <AbsoluteFill style={{opacity: 1 - settle}}>
          <Plane cam={C(eye.x, eye.y, lerp(3, 7, settle))}>
            <MeetStreet t={t} t0={0} />
            <HimNow x={hx} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[0, 'tender', {smile: 0.25, wide: 0.3}]])} gaze={{x: 0.8, y: 0}} jacket={NOW_JACKET} rim={2} rimColor={MEET.orange} />
          </Plane>
        </AbsoluteFill>
      )}
      {/* …to a photo on a warm table */}
      <AbsoluteFill style={{opacity: settle, background: 'radial-gradient(circle at 50% 40%, #A86A3E 0%, #6E3E22 60%, #3A1E10 100%)'}}>
        {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * 220 + 40, height: 3, background: 'rgba(0,0,0,0.18)'}} />)}
        <div style={{position: 'absolute', left: 620, top: 180, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,220,150,0.55), rgba(255,220,150,0) 70%)'}} />
        <Photo k={1 - into} x={540} y={920} w={600} rot={-4} sepia={0.15 * (1 - into)}>
          <FirstMeeting t={t} t0={sc(3).from} />
        </Photo>
        <div style={{position: 'absolute', top: 1310, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: '#FFF1D6', opacity: settle * (1 - into), textShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>
          ✎ HISTORIA SOLICITADA POR UN SEGUIDOR
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — falling in love (park, first conversation) */
export const S03: React.FC<{t: number}> = ({t}) => <FirstMeeting t={t} t0={sc(3).from} />;

/* ================================================================== 04 — when everything was beautiful (montage) */
export const S04cafe: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const funny = prog(t, t0 + 0.1, t0 + 0.3) * (1 - prog(t, t0 + 0.7, t0 + 0.9));
  const lg = laugh(t, t0 + 0.45, t1, 1);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1270, 1.32)], [t1 + 0.3, C(560, 1250, 1.45)]])}>
        <CafeWarm t={t} warm={1} />
        <CafeChair x={CAFE2.himX} warm={1} />
        <CafeChair x={CAFE2.herX} warm={1} />
        <HerPast x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={FACE.happy} talk={lg} closeEyes={lg > 0 ? 0.6 : 0} gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -6 + Math.sin(t * 11) * 3 * (lg > 0 ? 1 : 0), handR: {x: 110, y: -300}}} rim={1.6} rimColor={LOVE.gold} lightSide={-1} />
        <HimPast x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={funny > 0.5 ? {...FACE.surprise, mouthO: 1, browUp: 1, wide: 1} : FACE.happy} talk={laugh(t, t0 + 0.9, t1, 0.7)} gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4 + funny * 8, handR: {x: 95, y: -290}}} rim={1.6} rimColor={LOVE.sunset} lightSide={1} />
        <CafeTable2 t={t} warm={1} steam={0} />
        {[430, 660].map((x, i) => [0, 1, 2].map((k) => <circle key={`${i}${k}`} cx={x + Math.sin(t * 2 + k + i) * 14} cy={1560 - ((t * 60 + k * 40) % 120)} r={16 + k * 6} fill="#fff" opacity={0.2} filter="url(#blur8)" />))}
      </Plane>
    </AbsoluteFill>
  );
};

export const S04rain: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 200 + (t - t0) * 230;
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 120, y: 1220, zoom: 1.3}}>
        <CityStreet t={t} dawn={0.3} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-200 + i * 520} cy={STREET_Y + 40 + (i % 2) * 30} rx={150} ry={22} fill="#BFD8FF" opacity={0.35} />)}
        <HimPast x={x} y={STREET_Y - Math.abs(Math.sin(t * 9)) * 10} t={t} seed={3} face={FACE.happy} talk={laugh(t, t0, t1, 0.9)} walking={(t - t0) * 9} gaze={{x: 0.6, y: -0.1}} pose={{handR: {x: 110, y: -560}}} rim={1.4} rimColor={LOVE.gold} />
        <HerPast x={x + 200} y={STREET_Y - Math.abs(Math.sin(t * 9 + 1)) * 10} t={t} seed={7} face={FACE.happy} talk={laugh(t, t0 + 0.1, t1, 1)} walking={(t - t0) * 9 + 0.4} gaze={{x: -0.5, y: 0}} pose={{handL: {x: -120, y: -300}}} rim={1.4} rimColor={LOVE.gold} lightSide={-1} />
        <Umbrella x={x + 60} y={STREET_Y + 60} s={1.05} c={LOVE.sunset} t={t} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(60,90,160,0.12)', mixBlendMode: 'multiply'}} />
      <Rain t={t} k={0.7} />
    </AbsoluteFill>
  );
};

export const S04photo: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const funny = prog(t, t0 + 0.15, t0 + 0.35) * (1 - prog(t, t0 + 0.8, t0 + 1.0));
  const flash = Math.max(0, 1 - Math.abs(t - (t0 + 0.55)) / 0.08);
  return (
    <AbsoluteFill>
      <Plane cam={C(500, 1160, 1.6)}>
        <SunsetPark t={t} />
        <HimPast x={460} y={PARK.feetY + 120} t={t} seed={3} face={funny > 0.5 ? {...FACE.surprise, mouthO: 1, browUp: 1, wide: 1} : FACE.happy} talk={laugh(t, t0 + 0.8, t1, 1)} gaze={{x: -0.4, y: -0.4}} pose={{tilt: 8, headX: 10, handL: {x: -210, y: -720}}} rim={1.6} rimColor={LOVE.sunset} />
        <HerPast x={670} y={PARK.feetY + 120} t={t} seed={7} face={FACE.happy} talk={laugh(t, t0 + 0.5, t1, 1.1)} closeEyes={t > t0 + 0.7 ? 0.7 : 0} gaze={{x: lerp(-0.5, -0.9, funny), y: -0.2}} pose={{tilt: -10, headX: -14}} rim={1.6} rimColor={LOVE.gold} lightSide={-1} />
        <g transform={`translate(250 ${PARK.feetY + 120 - 720}) rotate(8)`}>
          <rect x={-30} y={-80} width={60} height={110} rx={12} fill="#0B0D14" stroke={INK} strokeWidth={6} />
        </g>
      </Plane>
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.8}} />
    </AbsoluteFill>
  );
};

export const S04bench: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const lean = prog(t, t0 + 0.1, t0 + 0.6);
  const hand = prog(t, t0 + 0.6, t0 + 1.0);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1290, 1.35)], [t1 + 0.3, C(540, 1270, 1.5)]])}>
        <SunsetPark t={t} />
        <HimPast x={420} y={PARK.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile'], [t0 + 0.8, 'tender', {smile: 0.5}]])} gaze={{x: 0.3, y: -0.3}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: 3, handR: {x: lerp(60, 150, hand), y: -300}}} rim={1.8} rimColor={LOVE.sunset} />
        <HerPast x={650} y={PARK.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile'], [t0 + 0.7, 'tender', {smile: 0.5}]])} closeEyes={lean > 0.6 ? 0.6 : 0} gaze={{x: -0.3, y: -0.3}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: lerp(-2, -12, lean), headX: lerp(0, -14, lean), handL: {x: lerp(-60, -80, hand), y: -300}}} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — the day she left (same bench, cloudy) */
export const Cloudy: React.FC<{k?: number}> = ({k = 1}) => (
  <>
    <AbsoluteFill style={{background: `rgba(60,80,120,${0.55 * k})`, mixBlendMode: 'multiply'}} />
    <AbsoluteFill style={{background: `rgba(150,170,200,${0.18 * k})`, mixBlendMode: 'screen'}} />
  </>
);
export const S05: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(5).from;
  const fue = wordAt(5, 'fue,');
  const cada = wordAt(5, 'cada');
  const continuar = wordAt(5, 'continuar');
  const reach = prog(t, t0 + 0.5, t0 + 1.0) * (1 - prog(t, fue - 0.2, fue + 0.2));
  const stand = prog(t, fue - 0.3, fue + 0.4);
  const lookBack = prog(t, cada - 0.6, cada - 0.2) * (1 - prog(t, cada + 0.2, cada + 0.5));
  const go = Math.max(0, t - (cada + 0.4));
  const sx = 660 + go * 190;
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1270, 1.5)],
    [fue, C(560, 1260, 1.45)],
    [cada + 0.4, C(600, 1230, 1.3)],
    [sc(5).to + 0.3, C(560, 1150, 0.95)],
  ]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'saturate(0.6)'}}>
        <Plane cam={cam}>
          <SunsetPark t={t} />
          <HimPast x={400} y={PARK.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'confused'], [fue, 'insecure'], [cada + 0.5, 'sad', {lid: 0.2}], [continuar + 0.6, 'sad', {lid: 0.35, wet: 0.35}]])} gaze={go > 0.3 ? {x: 0.8, y: 0.1} : {x: 0.7, y: 0.1}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: lerp(4, 9, prog(t, cada, continuar)), handR: {x: lerp(60, 170, reach), y: -300}}} rim={1.2} rimColor={APART.cyan} />
          <HerPast x={sx} y={PARK.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'sad', {lid: 0.2}], [fue, 'sad', {lid: 0.3}], [cada - 0.4, 'wistful']])} back={go > 0.5} walking={go > 0.05 ? (t - t0) * 5 : undefined} gaze={lookBack > 0.5 ? {x: -0.8, y: 0} : {x: -0.2, y: 0.7}} pose={{seat: 1 - stand, seatH: BENCH_SEAT, tilt: -5, handL: {x: -60 + Math.sin(t * 4) * 8 * (1 - stand), y: -300}, handR: {x: 60, y: -300}}} rim={1.2} rimColor={APART.cyan} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
      <Cloudy />
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — time goes by */
export const S06walk: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 200 + (t - t0) * 170;
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 160, y: 1240, zoom: 1.2}}>
        <CityStreet t={t} dawn={0} day={1} />
        <HimNow x={x} y={STREET_Y} t={t} seed={3} face={FACE.neutral} headphones={1} walking={(t - t0) * 6.2} gaze={{x: 0.4, y: 0.1}} jacket={NOW_JACKET} rim={1} rimColor="#FFF2C8" />
      </Plane>
    </AbsoluteFill>
  );
};
export const S06desk: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const day = 0.4 + 0.6 * Math.sin(prog(t, t0, t1) * Math.PI);
  return (
    <AbsoluteFill>
      <Plane cam={C(ROOM.deskX + 230, 1250, 1.45)}>
        <HisRoom t={t} v={3} clock={t < (t0 + t1) / 2 ? '9:10' : '21:40'} lamp={1 - day} monitor={0.9} day={day} cal={Math.floor((t - t0) * 6)} />
        <HimNow x={ROOM.deskX + 360} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'neutral'], [t1 - 0.3, 'tired', {bags: 0.3}]])} gaze={{x: -0.6, y: 0.3}} pose={{seat: 1, seatH: ROOM.deskSeat, tilt: 4, handL: {x: -110, y: -290}, handR: {x: 40 + Math.sin(t * 14) * 10, y: -300}}} rim={1.2} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S06her: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => (
  <AbsoluteFill>
    <Plane cam={C(400, 1150, 1.4)}>
      <HerRoom t={t} />
      <HerNow x={400} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile'], [t0 + 0.4, 'happy']])} talk={laugh(t, t0 + 0.3, t1, 0.8)} phone={1} gaze={{x: 0, y: 0.6}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -6}} rim={1.4} rimColor={LOVE.pink} lightSide={-1} shadow={false} />
    </Plane>
  </AbsoluteFill>
);
export const S06friends: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => (
  <AbsoluteFill>
    <Plane cam={C(540, 1260, 1.3)}>
      <CafeWarm t={t} warm={0.5} />
      <Friend i={0} x={250} y={CAFE2.feetY} t={t} seed={21} face={FACE.happy} talk={laugh(t, t0, t1, 0.9)} gaze={{x: 0.6, y: 0}} rim={1.4} rimColor={LOVE.gold} />
      <HimNow x={540} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t1 - 0.4, 'smile', {smile: 0.3}]])} talk={laugh(t, t0 + 0.2, t1 - 0.4, 0.7)} gaze={{x: -0.4, y: 0}} jacket={NOW_JACKET} rim={1.4} rimColor={LOVE.gold} />
      <Friend i={2} x={830} y={CAFE2.feetY} t={t} seed={23} face={FACE.happy} talk={laugh(t, t0 + 0.1, t1, 0.8)} gaze={{x: -0.6, y: 0}} rim={1.4} rimColor={LOVE.gold} lightSide={-1} />
    </Plane>
  </AbsoluteFill>
);
/** Back on the same street at sunset (echo of the hook), until he sees her. */
export const S06street: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 120 + (t - t0) * 150;
  const see = prog(t, t1 - 0.8, t1 - 0.3);
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 180, y: 1240, zoom: 1.15}}>
        <MeetStreet t={t} t0={t0} />
        <HerNow x={1500 - (t - t0) * 210} y={STREET_Y} t={t} seed={7} face={FACE.neutral} walking={(t - t0) * 6} gaze={{x: -0.6, y: 0.4}} rim={2.2} rimColor={MEET.orange} lightSide={-1} />
        <HimNow x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'neutral'], [t1 - 0.5, 'surprise', {mouthO: 0.15, wide: 0.6}]])} phone={1 - see} walking={(t - t0) * 6} gaze={see > 0.5 ? {x: 0.8, y: 0} : {x: 0, y: 0.7}} jacket={NOW_JACKET} rim={2} rimColor={MEET.orange} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — looking into her eyes again */
export const REUNION = {hx: 410, sx: 700};
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const mirarla = wordAt(7, 'mirarla');
  const ojos = wordAt(7, 'ojos');
  const todos = wordAt(7, 'todos');
  const recuerdos = wordAt(7, 'recuerdos');
  const regresaran = wordAt(7, 'regresaran.');
  const {hx, sx} = REUNION;
  const eye = eyeAt(hx, STREET_Y, 1);
  const shots: [number, ReturnType<typeof C>][] = [
    [t0 - 0.3, C((hx + sx) / 2, 1200, 1.3)],
    [mirarla - 0.2, C(hx + 40, 1140, 2.0)],
    [ojos, C(sx - 40, 1140, 2.0)],
    [todos - 0.1, C(hx, HEAD + 15, 3.0)],
    [recuerdos - 0.1, C(sx, HEAD + 15, 3.0)],
    [regresaran - 0.2, C(eye.x, eye.y, 5.5)],
  ];
  const cam = cut(t, shots, 0.04);
  const bokeh = prog(t, t0, todos);
  const iris = prog(t, regresaran + 0.15, sc(7).to + 0.3);
  const his = faceAt(t, [
    [t0, 'surprise', {wide: 0.4, mouthO: 0.1}],
    [mirarla, 'tender', {smile: 0.2, wide: 0.3}],
    [todos, 'tender', {smile: 0.35, wide: 0.5}],
  ]);
  const hers = faceAt(t, [
    [t0, 'surprise', {wide: 0.6, mouthO: 0.15}],
    [ojos + 0.3, 'tender', {smile: 0.15, wide: 0.3}],
    [recuerdos, 'tender', {smile: 0.25}],
  ]);
  const tense = Math.sin(t * 6) * 6 * (1 - prog(t, mirarla, ojos));
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={2 + bokeh * 10}>
        <MeetStreet t={t} t0={t0} slow={0.7} />
      </Plane>
      <Plane cam={cam}>
        <HimNow x={hx} y={STREET_Y} t={t} seed={3} face={his} gaze={{x: 0.85, y: 0}} pose={{tilt: 3, handL: {x: -100 + tense, y: -290}, handR: {x: 100 - tense, y: -290}}} jacket={NOW_JACKET} rim={2.2} rimColor={MEET.orange} lightSide={1} />
        <HerNow x={sx} y={STREET_Y} t={t} seed={7} face={hers} gaze={{x: -0.85, y: 0}} pose={{tilt: -4}} rim={2.2} rimColor={MEET.magenta} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(20,10,50,${0.45 * bokeh}) 100%)`}} />
      <Iris k={iris}>
        <GoldenHug t={t} />
      </Iris>
    </AbsoluteFill>
  );
};
