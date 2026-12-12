import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {FACE, faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {Her, Him} from '../../aquelnap/components/Cast';
import {AVENUE_Y, CityAbove, NeonAvenue, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {StringLights} from '../../lacancion/env/Places';
import {Blanket, CAFE2, CafeChair, CafeTable2, CafeWarm, HER_ROOM, HerRoom, HisRoom, PARK, ROOM, SunsetPark} from '../../alasnoches/env/Rooms';
import {Banner} from '../../alasnoches/components/Phone';
import {Band, laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y, Sparkles} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {BOND, COVER, FPS, HOPE, KEY, NIGHT, SCENES, SONG, WARM, wordAt} from '../data/timeline';
import {BusStop, DistanceMap, Suitcase, TERM, Terminal} from '../env/World';
import {JACKET, NightTint, SEAT_HEAD, Seam} from './PartA';

const N = NIGHT;
const Wm = WARM;
const sc = (i: number) => SCENES[i - 1];
const BENCH_SEAT = 174;

/** Warm "memory" vignette. */
const MemFrame: React.FC = () => <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(255,214,170,0.35) 100%)'}} />;

/* ================================================================== 07 — all the moments together (montage) */
export const S07walk: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 200 + (t - t0) * 150;
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 140, y: 1230, zoom: 1.2}}>
        <CityStreet t={t} dawn={0.6} />
        <Him x={x} y={STREET_Y} t={t} seed={3} face={FACE.happy} talk={talking(t, t0 + 0.3, t1, 0.6)} walking={(t - t0) * 6.3} gaze={{x: 0.6, y: 0}} pose={{handR: {x: 150, y: -290}}} jacket={JACKET} rim={1.6} rimColor={Wm.sunset} />
        <Her x={x + 230} y={STREET_Y} t={t} seed={7} face={FACE.happy} talk={laugh(t, t0 + 0.6, t1, 0.8)} walking={(t - t0) * 6.3 + 0.3} gaze={{x: -0.6, y: 0}} pose={{handL: {x: -80, y: -290}}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
      </Plane>
      <MemFrame />
    </AbsoluteFill>
  );
};

export const S07cafe: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const lg = laugh(t, t0 + 0.3, t1, 1);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1260, 1.3)], [t1 + 0.3, C(560, 1240, 1.42)]])}>
        <CafeWarm t={t} warm={1} />
        <CafeChair x={CAFE2.himX} warm={1} />
        <CafeChair x={CAFE2.herX} warm={1} />
        <Her x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={FACE.happy} talk={lg} closeEyes={lg > 0 ? 0.6 : 0} gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -6 + Math.sin(t * 11) * 3 * (lg > 0 ? 1 : 0), handR: {x: 110, y: -300}}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={FACE.happy} talk={laugh(t, t0 + 0.4, t1, 0.8)} gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4 + Math.sin(t * 10) * 2, handR: {x: 95, y: -290}}} rim={1.6} rimColor={Wm.sunset} lightSide={1} />
        <CafeTable2 t={t} warm={1} steam={0} />
        {[430, 660].map((x, i) => [0, 1, 2].map((k) => <circle key={`${i}${k}`} cx={x + Math.sin(t * 2 + k + i) * 14} cy={1560 - ((t * 60 + k * 40) % 120)} r={16 + k * 6} fill="#fff" opacity={0.18} filter="url(#blur8)" />))}
      </Plane>
      <MemFrame />
    </AbsoluteFill>
  );
};

export const S07selfie: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const funny = prog(t, t0 + 0.2, t0 + 0.4) * (1 - prog(t, t0 + 0.75, t0 + 0.9));
  const flash = Math.max(0, 1 - Math.abs(t - (t0 + 0.6)) / 0.08);
  return (
    <AbsoluteFill>
      <Plane cam={C(470, 1160, 1.6)}>
        <SunsetPark t={t} />
        <Him x={460} y={PARK.feetY + 120} t={t} seed={3} face={funny > 0.5 ? {...FACE.surprise, mouthO: 1, browUp: 1} : FACE.happy} talk={laugh(t, t0 + 0.9, t1, 1)} closeEyes={t > t0 + 0.9 ? 0.5 : 0} gaze={{x: -0.4, y: -0.4}} pose={{tilt: 8, headX: 10, handL: {x: -210, y: -720}}} jacket={JACKET} rim={1.6} rimColor={Wm.sunset} />
        <Her x={660} y={PARK.feetY + 120} t={t} seed={7} face={FACE.happy} talk={laugh(t, t0 + 0.7, t1, 1.1)} closeEyes={t > t0 + 0.8 ? 0.7 : 0} gaze={{x: lerp(-0.6, -0.8, funny), y: -0.3}} pose={{tilt: -10, headX: -14}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
        <g transform={`translate(250 ${PARK.feetY + 120 - 720}) rotate(8)`}>
          <rect x={-30} y={-80} width={60} height={110} rx={12} fill="#0B0D14" stroke={INK} strokeWidth={6} />
        </g>
      </Plane>
      <MemFrame />
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.8}} />
    </AbsoluteFill>
  );
};

export const S07night: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 260 + (t - t0) * 120;
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 120, y: 1200, zoom: 1.25}}>
        <NeonAvenue t={t} />
        <StringLights t={t} x0={-600} x1={700} y={520} sag={120} n={14} color={Wm.gold} k={1} />
        <StringLights t={t} x0={700} x1={2000} y={520} sag={120} n={14} color={Wm.gold} k={1} />
        <Him x={x} y={AVENUE_Y} t={t} seed={3} face={FACE.happy} walking={(t - t0) * 5.6} gaze={{x: 0.6, y: -0.2}} pose={{handR: {x: 150, y: -290}}} jacket={JACKET} rim={1.6} rimColor={Wm.gold} />
        <Her x={x + 230} y={AVENUE_Y} t={t} seed={7} face={FACE.tender} walking={(t - t0) * 5.6 + 0.3} gaze={{x: -0.2, y: -0.4}} pose={{handL: {x: -80, y: -290}}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(255,170,90,0.12)', mixBlendMode: 'soft-light'}} />
      <MemFrame />
    </AbsoluteFill>
  );
};

/** e) an ordinary hug that freezes and becomes the photo he holds today. */
export const S07hug: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const hug = prog(t, t0, t0 + 0.5);
  const freeze = Math.min(t, t0 + 0.9);
  const shrink = prog(t, t0 + 1.0, t0 + 1.7);
  const ease = shrink * shrink * (3 - 2 * shrink);
  const photoW = lerp(1080, 330, ease);
  const photoH = lerp(1920, 400, ease);
  const left = lerp(0, 540 - 330 / 2 - 40, ease);
  const top = lerp(0, 820, ease);
  return (
    <AbsoluteFill>
      {shrink > 0 && (
        <Plane cam={C(540, 1250, 1.6)}>
          <HisRoom t={t} v={2} clock="0:58" lamp={0.8} monitor={0} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0 + 1.2, 'tender', {smile: 0.25}], [t1, 'wistful', {smile: 0.15}]])} gaze={{x: 0, y: 0.6}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 4, handL: {x: -90, y: -470}, handR: {x: 90, y: -470}}} rim={1.4} rimColor={N.cyan} lightSide={1} shadow={false} />
          <Blanket t={t} y={70} />
        </Plane>
      )}
      <div style={{position: 'absolute', left, top, width: photoW, height: photoH, padding: lerp(0, 16, ease), paddingBottom: lerp(0, 58, ease), background: '#FFF8EC', borderRadius: lerp(0, 8, ease), boxShadow: ease > 0 ? '0 20px 40px rgba(0,0,0,0.5)' : undefined, transform: `rotate(${-4 * ease}deg)`, boxSizing: 'border-box', overflow: 'hidden', filter: `sepia(${0.35 * prog(t, t0 + 0.9, t0 + 1.4)}) saturate(${1 - 0.15 * ease})`}}>
        <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${lerp(1, (330 - 32) / 1080, ease)})`, transformOrigin: '0 0'}}>
            <AbsoluteFill>
              <Plane cam={camKf(freeze, [[t0 - 0.3, C(560, 1230, 1.45)], [t0 + 0.9, C(560, 1200, 1.65)]])}>
                <SunsetPark t={freeze} />
                <Him x={lerp(400, 470, hug)} y={PARK.feetY} t={freeze} seed={3} face={faceAt(freeze, [[t0, 'happy'], [t0 + 0.5, 'tender']])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 8 * hug, headX: 12 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}}} jacket={JACKET} rim={2} rimColor={Wm.sunset} lightSide={1} />
                <Her x={lerp(720, 640, hug)} y={PARK.feetY} t={freeze} seed={7} face={faceAt(freeze, [[t0, 'happy'], [t0 + 0.5, 'tender']])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -9 * hug, headX: -12 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}}} rim={2} rimColor={Wm.gold} lightSide={-1} />
              </Plane>
            </AbsoluteFill>
          </div>
        </div>
      </div>
      {ease < 0.6 && <MemFrame />}
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — when you had them close (everyday moments) */
export const S08bus: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const offer = prog(t, t0 + 0.4, t0 + 0.8);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1250, 1.2)], [t1 + 0.3, C(560, 1230, 1.32)]])}>
        <CityStreet t={t} dawn={0} day={0.75} />
        <BusStop x={540} feetY={STREET_Y} t={t} />
        <Him x={430} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'neutral'], [t0 + 0.8, 'smile']])} talk={laugh(t, t0 + 0.9, t1, 0.6)} gaze={{x: lerp(0, 0.7, offer), y: 0}} pose={{tilt: 3}} jacket={JACKET} rim={1} rimColor={Wm.gold} />
        <Her x={660} y={STREET_Y} t={t} seed={7} face={FACE.happy} talk={talking(t, t0 + 0.3, t0 + 0.9, 0.6)} gaze={{x: -0.7, y: 0}} pose={{tilt: -5, handL: {x: lerp(-96, -190, offer), y: lerp(-274, -380, offer)}}} rim={1} rimColor={Wm.gold} lightSide={-1} />
        <g opacity={offer} transform={`translate(${660 - lerp(96, 190, offer)} ${STREET_Y - lerp(274, 380, offer)})`}>
          <path d="M -30 0 L 30 0 L 22 70 L -22 70 Z" fill="#E2343F" stroke={INK} strokeWidth={5} />
          {[-18, -6, 6, 18].map((x, i) => <rect key={i} x={x - 4} y={-40 + (i % 2) * 8} width={8} height={44} fill="#FFD166" stroke={INK} strokeWidth={2} />)}
        </g>
      </Plane>
      <MemFrame />
    </AbsoluteFill>
  );
};

export const S08quiet: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => (
  <AbsoluteFill>
    <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1290, 1.4)], [t1 + 0.3, C(540, 1270, 1.55)]])}>
      <SunsetPark t={t} />
      <Him x={420} y={PARK.feetY} t={t} seed={3} face={FACE.neutral} phone={1} gaze={{x: 0, y: 0.75}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: 4}} jacket={JACKET} rim={1.6} rimColor={Wm.sunset} />
      <Her x={655} y={PARK.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'neutral'], [t0 + 0.8, 'tender', {smile: 0.3}]])} closeEyes={t > t0 + 0.7 ? 0.6 : 0} gaze={{x: -0.4, y: 0.4}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: -10, headX: -10}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
    </Plane>
    <MemFrame />
  </AbsoluteFill>
);

/** «nos vemos mañana»: a calm goodbye… and his face today, understanding. */
export const S08bye: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const now = prog(t, t1 - 0.95, t1 - 0.55);
  const herX = 700 + Math.max(0, t - (t0 + 0.4)) * 160;
  const wave = Math.sin(t * 9) * 40;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - now}}>
        <Plane cam={C(560, 1230, 1.25)}>
          <CityStreet t={t} dawn={0.85} />
          <Him x={400} y={STREET_Y} t={t} seed={3} face={FACE.smile} talk={talking(t, t0, t0 + 0.5, 0.6)} gaze={{x: 0.7, y: 0}} pose={{handR: {x: 170, y: -640 + wave * 0.5}}} jacket={JACKET} rim={1.8} rimColor={Wm.sunset} />
          <Her x={herX} y={STREET_Y} t={t} seed={7} face={FACE.happy} walking={t > t0 + 0.4 ? (t - t0) * 6 : undefined} gaze={{x: -0.7, y: 0}} pose={{handL: {x: -170, y: -640 - wave * 0.5}}} rim={1.8} rimColor={Wm.gold} lightSide={-1} />
        </Plane>
        <MemFrame />
      </AbsoluteFill>
      {now > 0 && (
        <AbsoluteFill style={{opacity: now}}>
          <Plane cam={C(560, SEAT_HEAD + 90 / 2.3, 2.3)}>
            <HisRoom t={t} v={2} clock="1:12" lamp={0.6} monitor={0} />
            <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t1 - 0.9, 'wistful'], [t1, 'tender', {smile: 0.15, lid: 0.2}]])} gaze={{x: 0.4, y: 0.2}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6}} rim={1.4} rimColor={N.cyan} lightSide={1} shadow={false} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — the goodbye at the terminal */
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const convierte = wordAt(9, 'convierte');
  const abrazo = wordAt(9, 'abrazo');
  const deseo = wordAt(9, 'deseo.');
  const near = prog(t, t0 + 0.6, convierte - 0.1);
  const hug = prog(t, convierte - 0.1, convierte + 0.5) * (1 - prog(t, deseo + 0.1, deseo + 0.6));
  const hold = t > deseo ? prog(t, deseo + 0.2, deseo + 0.5) * (1 - prog(t, deseo + 0.8, deseo + 1.1)) : 0;
  const leave = Math.max(0, t - (deseo + 0.85));
  const hx = lerp(330, 450, near);
  const sx = lerp(760, 640, near) + leave * 210;
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1220, 1.15)],
    [convierte, C(545, 1170, 1.45)],
    [deseo, C(555, 1150, 1.62)],
    [sc(9).to + 0.4, C(600, 1220, 1.25)],
  ]);
  const blurBg = 2 + 7 * hug;
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={blurBg}>
        <Terminal t={t} dim={hug * 0.6} />
        {[
          [3, -300, 120, 0.7],
          [8, 1700, -100, 0.68],
          [11, 900, -60, 0.64],
        ].map(([i, x0, v, s]) => (
          <g key={i}>
            <Dancer i={i} x={x0 + (t - t0) * v} y={TERM.feetY - 200} s={s} t={t} seed={150 + i} face={FACE.neutral} walking={(t - t0) * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} pose={{handR: {x: 130, y: -260}}} shadow={false} />
            <g transform={`translate(${x0 + (t - t0) * v} ${TERM.feetY - 200}) scale(${s})`}>
              <Suitcase x={(v > 0 ? 1 : -1) * 150} y={-260} c={['#FF8FA8', '#7FE3F0', '#FFD166'][i % 3]} />
            </g>
          </g>
        ))}
      </Plane>
      <Plane cam={cam}>
        <Him x={hx} y={TERM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.3}], [convierte - 0.3, 'wistful', {smile: 0.2}], [abrazo, 'tender'], [deseo + 0.5, 'sad', {lid: 0.2, wet: 0.35}]])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 8 * hug, headX: 12 * hug, handR: hug > 0.02 ? {x: lerp(96, 250, hug), y: lerp(-274, -480, hug)} : {x: lerp(96, 190, hold), y: lerp(-274, -320, hold)}}} jacket={JACKET} rim={1.4} rimColor={Wm.sunset} lightSide={1} />
        <Her x={sx} y={TERM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile', {smile: 0.35}], [convierte - 0.3, 'wistful', {smile: 0.25}], [abrazo, 'tender'], [deseo + 0.5, 'sad', {lid: 0.15, wet: 0.3}]])} closeEyes={hug > 0.6 ? 1 : 0} walking={leave > 0.25 ? (t - t0) * 5.5 : undefined} gaze={leave > 0.5 ? {x: -0.6, y: 0} : {x: -0.7, y: 0}} back={leave > 1.2} pose={{tilt: -9 * hug, headX: -12 * hug, handL: hug > 0.02 ? {x: lerp(-96, -250, hug), y: lerp(-274, -460, hug)} : {x: lerp(-96, -190, hold), y: lerp(-274, -320, hold)}, handR: {x: 130, y: -290}}} rim={1.4} rimColor={Wm.gold} lightSide={-1} />
        <Suitcase x={sx + 130} y={TERM.feetY - 290} c={BOND.lavender} tilt={leave > 0.25 ? -8 : 0} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 40%, rgba(10,8,30,${0.45 * hug}) 100%)`}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — so much love, so much distance: two streets */
export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const tanto = wordAt(10, 'tanto');
  const no = wordAt(10, 'no', 1);
  const juntos = wordAt(10, 'juntos,');
  const look = prog(t, tanto - 0.6, tanto - 0.1) * (1 - prog(t, no - 0.6, no - 0.2));
  const meet = prog(t, no - 0.5, no + 0.2) * (1 - prog(t, juntos + 0.6, juntos + 1.1));
  const gap = 60 * (1 - meet);
  const x = 200 + (t - t0) * 120;
  const walk = (t - t0) * 5.4;
  const face = faceAt(t, [[t0, 'wistful'], [tanto, 'tender', {smile: 0.25}], [no, 'wistful', {lid: 0.2}]]);
  const reach = prog(t, no - 0.2, no + 0.5);
  return (
    <AbsoluteFill style={{background: '#0A0820'}}>
      <Band top={0} height={960 - gap}>
        <Plane cam={{x: x + 120, y: 1220 + 480 / 1.3, zoom: 1.3}}>
          <CityStreet t={t} dawn={0.12} />
          <Him x={x} y={STREET_Y} t={t} seed={3} face={face} walking={walk} gaze={{x: 0.4, y: lerp(0.1, -0.8, look)}} pose={{tilt: 2, handR: {x: lerp(96, 150, reach), y: lerp(-274, -120, reach)}}} jacket={JACKET} rim={1.5} rimColor={N.cyan} />
        </Plane>
      </Band>
      <Band top={960 + gap} height={960 - gap}>
        <Plane cam={{x: x + 120, y: 1200 - 480 / 1.3, zoom: 1.3}}>
          <NeonAvenue t={t + 3} />
          <Her x={x} y={AVENUE_Y} t={t} seed={7} face={faceAt(t, [[t0, 'wistful'], [tanto + 0.1, 'tender', {smile: 0.25}], [no + 0.1, 'wistful', {lid: 0.2}]])} walking={walk + 0.2} gaze={{x: 0.4, y: lerp(0.1, -0.8, look)}} pose={{tilt: -2, handL: {x: lerp(-96, -60, reach), y: lerp(-274, -720, reach)}}} rim={1.5} rimColor={BOND.rose} lightSide={-1} />
        </Plane>
      </Band>
      <Seam y={960} t={t} c={meet > 0.5 ? BOND.white : BOND.lavender} />
      {/* fingertips almost touching across the seam */}
      {reach > 0.05 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: 18}).map((_, i) => (
            <circle key={i} cx={540 + Math.sin(i * 2.1 + t * 2) * 90} cy={960 + Math.cos(i * 1.7 + t * 1.5) * 50} r={3 + (i % 3) * 2} fill="#fff" opacity={0.6 * reach * (0.5 + 0.5 * Math.sin(t * 3 + i))} />
          ))}
          <circle cx={540} cy={960} r={40} fill={BOND.white} opacity={0.3 * meet} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — still our safe place */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const personas = wordAt(11, 'personas');
  const siguen = wordAt(11, 'siguen');
  const msg = personas - 0.2;
  const relax = prog(t, msg + 0.4, siguen);
  const split = prog(t, siguen - 0.5, siguen + 0.3);
  const face = faceAt(t, [
    [t0, 'tired', {bags: 0.35, lid: 0.3}],
    [msg + 0.3, 'surprise', {mouthO: 0, bags: 0.3}],
    [msg + 1.0, 'tender', {smile: 0.3, bags: 0.2}],
    [siguen, 'tender', {smile: 0.55}],
  ]);
  const topH = lerp(1920, 958, split);
  return (
    <AbsoluteFill style={{background: '#120C28'}}>
      <Band top={0} height={topH}>
        <Plane cam={camKf(t, [[t0 - 0.3, C(560, 1170, 1.35)], [msg + 0.8, C(560, SEAT_HEAD + 120 / 1.9, 1.9)], [siguen + 0.4, C(ROOM.x, 1300, 1.6)]])}>
          <HisRoom t={t} v={1} clock="22:30" lamp={0.4 + 0.5 * relax} monitor={0} warm={0.55 * relax} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={face} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: lerp(9, 3, relax), lean: lerp(3, 0, relax)}} rim={1.5} rimColor={relax > 0.5 ? Wm.gold : N.cyan} lightSide={1} shadow={false} />
          <Blanket t={t} y={70} warm={relax * 0.6} />
        </Plane>
      </Band>
      {split > 0 && (
        <Band top={962} height={958}>
          <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - split) * 960}px)`}}>
            <Plane cam={C(300, 900, 1.6)}>
              <HerRoom t={t} />
              <Her x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[siguen - 0.3, 'tender', {smile: 0.45}]])} phone={1} gaze={{x: 0, y: 0.6}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -6}} rim={1.6} rimColor={BOND.rose} lightSide={-1} shadow={false} />
            </Plane>
            <NightTint k={0.4} />
          </div>
        </Band>
      )}
      {split > 0 && <Seam y={960} t={t} c={HOPE.gold} />}
      <Banner top={150} k={prog(t, msg, msg + 0.3) * (1 - prog(t, siguen - 0.4, siguen))} app="Mensajes" title="Mi lugar seguro 🤍" body="Estoy aquí para ti" glow={BOND.lavender} />
      <Feature lines={[['HAY PERSONAS QUE SIGUEN', '#fff'], ['SIENDO NUESTRO', '#fff'], ['LUGAR SEGURO', KEY.safe]]} k={prog(t, siguen, siguen + 0.5)} top={120} size={52} />
    </AbsoluteFill>
  );
};

/* ================================================================== 12 — under the same moon */
export const S12: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(12).from;
  const a = wordAt(12, '¿a');
  const abrazar = wordAt(12, 'abrazar');
  const rise = a - 0.1;
  const her = rise + 1.3;
  const pano = abrazar + 0.6;
  const stage = t < rise ? 0 : t < her ? 1 : t < pano ? 2 : 3;
  const fade = (s: number, b: number) => prog(t, s - 0.35, s + 0.2) * (b ? 1 - prog(t, b - 0.35, b + 0.2) : 1);
  return (
    <AbsoluteFill style={{background: '#070A26'}}>
      {stage <= 1 && (
        <AbsoluteFill style={{opacity: 1 - prog(t, rise - 0.3, rise + 0.3)}}>
          <Plane cam={camKf(t, [[t0 - 0.3, C(560, SEAT_HEAD + 130 / 2.2, 2.2)], [rise, C(560, SEAT_HEAD + 150 / 1.6, 1.6)]])}>
            <HisRoom t={t} v={0} clock="0:40" lamp={0.3} monitor={0} />
            <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'wistful'], [t0 + 0.8, 'tender', {smile: 0.2}]])} gaze={{x: 0.6, y: -0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: -6}} rim={1.8} rimColor={N.moon} lightSide={1} shadow={false} />
            <Blanket t={t} y={70} />
          </Plane>
        </AbsoluteFill>
      )}
      {stage >= 1 && stage <= 2 && (
        <AbsoluteFill style={{opacity: fade(rise, her + 0.1)}}>
          <Plane cam={camKf(t, [[rise - 0.3, C(540, 1500, 1.0)], [her + 0.3, C(900, 300, 0.85)]])}>
            <CityAbove t={t} />
          </Plane>
        </AbsoluteFill>
      )}
      {stage >= 2 && stage <= 3 && (
        <AbsoluteFill style={{opacity: fade(her, pano + 0.1)}}>
          <Plane cam={camKf(t, [[her - 0.3, C(560, 900, 1.0)], [pano, C(560, 1170, 1.4)]])}>
            <Rooftop t={t} dawn={0} />
            <Her x={560} y={ROOF_Y} t={t} seed={7} face={faceAt(t, [[her, 'wistful'], [her + 0.7, 'tender', {smile: 0.25}]])} gaze={{x: 0.4, y: -0.75}} pose={{tilt: 6, handL: {x: -110, y: -330}, handR: {x: 110, y: -330}}} rim={2} rimColor={N.moon} lightSide={1} />
          </Plane>
        </AbsoluteFill>
      )}
      {stage === 3 && (
        <AbsoluteFill style={{opacity: fade(pano, 0)}}>
          <Plane cam={camKf(t, [[pano - 0.3, C(540, 1000, 1.15)], [sc(12).to + 0.6, C(540, 960, 1.0)]])}>
            <DistanceMap t={t} line={1} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** The final question (scene 12), large and progressive. */
export const FinalQuestion: React.FC<{t: number}> = ({t}) => {
  const y = wordAt(12, 'y');
  const a = wordAt(12, '¿a');
  const esta = wordAt(12, 'está');
  const end = sc(12).to;
  if (t < y - 0.2 || t > end + 0.4) return null;
  const out = 1 - prog(t, end - 0.1, end + 0.35);
  const L = (at: number) => prog(t, at - 0.1, at + 0.45);
  const st = {WebkitTextStroke: '10px #120A2A', paintOrder: 'stroke fill'} as const;
  const rows: [string, number, string, number][] = [
    ['Y TÚ…', y, '#fff', 54],
    ['¿A CUÁNTOS', a, '#fff', 84],
    ['KILÓMETROS', a + 0.4, KEY.dist, 96],
    ['ESTÁ ESA PERSONA?', esta, KEY.hug, 70],
  ];
  return (
    <div style={{position: 'absolute', top: 230, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900, opacity: out}}>
      {rows.map(([txt, at, c, size], i) => {
        const k = L(at);
        return (
          <div key={i} style={{fontSize: size, lineHeight: 1.12, color: c, ...st, textShadow: `0 7px 0 #120A2A, 0 0 30px ${c === '#fff' ? 'rgba(255,255,255,0.3)' : c}`, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, filter: `blur(${(1 - k) * 6}px)`}}>
            {txt}
          </div>
        );
      })}
    </div>
  );
};

/* ================================================================== 13 — close: the moon becomes the song card */
export const S13: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(13).from;
  const que = wordAt(13, '¿qué');
  const interp = wordAt(13, 'interpretamos');
  const card = prog(t, t0 - 0.2, t0 + 0.7);
  const pop = (at: number) => spring({frame: Math.max(0, (t - at) * FPS), fps: FPS, config: {damping: 14, stiffness: 160}});
  const L = (at: number) => prog(t, at - 0.1, at + 0.45);
  const st = {WebkitTextStroke: '10px #1A0E30', paintOrder: 'stroke fill'} as const;
  const typing = Math.floor(t * 3) % 4;
  return (
    <AbsoluteFill>
      <Plane cam={C(540, 960 - card * 120, 1.0)} blur={card * 3}>
        <DistanceMap t={t} line={1} />
      </Plane>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(20,10,40,${0.45 * card}), rgba(58,34,96,${0.35 * card}))`}} />
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={22} colors={['#FFFFFF', COVER.pink, BOND.lavender]} />
      </Plane>
      <div style={{position: 'absolute', top: lerp(250, 230, card), left: 0, right: 80, display: 'flex', justifyContent: 'center', opacity: card}}>
        <div style={{width: lerp(210, 420, card), height: lerp(210, 420, card), borderRadius: lerp(210, 30, card), overflow: 'hidden', boxShadow: `0 0 ${50 + 20 * Math.sin(t * 3)}px ${COVER.pink}`, border: '4px solid rgba(255,255,255,0.7)', transform: `rotate(${Math.sin(t * 0.9) * 2}deg)`}}>
          <Img src={staticFile('km/images/portada.jpg')} style={{width: '100%', height: '100%'}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 690, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, opacity: card}}>
        <div style={{fontWeight: 900, fontSize: 96, color: '#fff', letterSpacing: 4, ...st, textShadow: `0 7px 0 #1A0E30, 0 0 30px ${COVER.pink}`}}>{SONG.title}</div>
        <div style={{fontWeight: 900, fontSize: 40, color: COVER.pink, letterSpacing: 12}}>{SONG.artist}</div>
      </div>
      <div style={{position: 'absolute', top: 960, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 62, opacity: L(que), transform: `scale(${0.85 + 0.15 * pop(que)})`, color: '#fff', ...st, textShadow: `0 7px 0 #1A0E30, 0 0 26px ${N.cyan}`}}>
        ¿QUÉ <span style={{color: N.cyan}}>CANCIÓN</span> SIGUE?
      </div>
      <div style={{position: 'absolute', top: 1110, left: 50, right: 130, display: 'flex', justifyContent: 'center', opacity: L(t0 + 0.1)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 30px', borderRadius: 40, background: 'rgba(255,255,255,0.95)', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', transform: `scale(${0.8 + 0.2 * pop(t0 + 0.1)})`}}>
          <svg width={64} height={58} viewBox="0 0 70 64">
            <path d="M 8 6 L 62 6 Q 66 6 66 10 L 66 42 Q 66 46 62 46 L 30 46 L 16 58 L 18 46 L 8 46 Q 4 46 4 42 L 4 10 Q 4 6 8 6 Z" fill={KEY.hug} stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((i) => <circle key={i} cx={20 + i * 15} cy={26} r={5} fill="#fff" opacity={typing > i ? 1 : 0.35} />)}
          </svg>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: '#1A1030'}}>CUÉNTAMELO EN LOS COMENTARIOS</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1290, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, opacity: L(interp)}}>
        <div style={{fontWeight: 900, fontSize: 58, letterSpacing: 8, color: '#fff', ...st, textShadow: `0 6px 0 #1A0E30, 0 0 30px ${BOND.lavender}`}}>LO QUE FUIMOS</div>
        <div style={{fontWeight: 800, fontSize: 36, color: BOND.white, marginTop: 6, textShadow: '0 3px 12px rgba(10,4,40,0.9)'}}>@terecordehoy</div>
      </div>
    </AbsoluteFill>
  );
};
