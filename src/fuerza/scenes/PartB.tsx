import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {FACE, faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {HeartPop} from '../../aquelnap/components/Cast';
import {Beach, Glow, ROOF_Y, Rooftop, SAND_Y} from '../../aquelnap/env/World';
import {StringLights} from '../../lacancion/env/Places';
import {CAFE2, CafeChair, CafeTable2, CafeWarm} from '../../alasnoches/env/Rooms';
import {laugh, talking} from '../../alasnoches/scenes/common';
import {FREE, PARTY, ROMANCE, SCENES, wordAt} from '../data/timeline';
import {Dancer, Dream, Friend, Him, dancePose} from '../components/Cast';
import {CLUB, CityStreet, Club, GYM, Gym, Mountain, STREET_Y, Sparkles, VIEW, clubHue} from '../env/Club';
import {ClubCrowd, HEAD} from './PartA';

const P = PARTY;
const R = ROMANCE;
const sc = (i: number) => SCENES[i - 1];
const JACKET = {k: 1, color: '#2B6CFF', shade: '#1E4FC4'};

/* ================================================================== 07 — people think he stopped believing (club, wide → closer) */
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const pensar = wordAt(7, 'pensar');
  const amor = wordAt(7, 'amor,');
  const realidad = wordAt(7, 'realidad');
  const nudge = prog(t, pensar - 0.3, pensar + 0.1) * (1 - prog(t, amor + 0.2, amor + 0.6));
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1150, 1.05)],
    [amor, C(540, 1170, 1.2)],
    [realidad, C(540, 1190, 1.35)],
    [sc(7).to + 0.3, C(540, HEAD(CLUB.feetY) + 130 / 1.9, 1.9)],
  ]);
  const face = faceAt(t, [
    [t0, 'happy'],
    [pensar, 'smile', {smile: 0.7, browUp: 0.2}],
    [amor + 0.3, 'smile', {smile: 0.6}],
    [realidad, 'smile', {smile: 0.35}],
    [sc(7).to, 'smile', {smile: 0.15, lid: 0.15}],
  ]);
  const energy = lerp(0.9, 0.35, prog(t, realidad - 0.4, sc(7).to));
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={Math.max(0, (cam.zoom - 1.3) * 4)}>
        <Club t={t} />
        <ClubCrowd t={t} gap={[260, 820]} />
        {/* a couple slow-dancing in the back: what people think he no longer wants */}
        <g>
          <Dancer i={1} x={1060} y={1600} s={0.66} t={t} seed={71} face={FACE.tender} closeEyes={1} pose={{tilt: 8, headX: 10, handR: {x: 200, y: -460}}} gaze={{x: 0.6, y: 0}} shadow={false} rim={1.6} rimColor={P.fuchsia} />
          <Dancer i={6} x={1180} y={1600} s={0.66} t={t} seed={72} face={FACE.tender} closeEyes={1} pose={{tilt: -8, headX: -10, handL: {x: -200, y: -450}}} gaze={{x: -0.6, y: 0}} shadow={false} rim={1.6} rimColor={P.fuchsia} lightSide={-1} />
        </g>
      </Plane>
      <Plane cam={cam}>
        <Friend i={3} x={300} y={CLUB.feetY} t={t} seed={24} face={faceAt(t, [[t0, 'happy'], [pensar, 'smile', {browUp: 0.3, smile: 0.7}]])} talk={talking(t, pensar - 0.3, amor + 0.4, 0.8)} gaze={{x: lerp(0.7, 1, nudge), y: 0}} pose={{...dancePose(t, 3, 0.5 * (1 - nudge)), ...(nudge > 0.05 ? {handR: {x: lerp(96, 300, nudge), y: lerp(-274, -470, nudge)}} : {})}} rim={1.6} rimColor={clubHue(t, 2)} />
        <Him x={540} y={CLUB.feetY} t={t} seed={3} face={face} talk={laugh(t, amor - 0.2, amor + 0.7, 0.7)} gaze={t < pensar ? {x: Math.sin(t) * 0.4, y: 0} : t < realidad ? {x: lerp(-0.6, 0.5, prog(t, amor - 0.3, amor + 0.3)), y: 0} : {x: 0.15, y: 0.1}} pose={{...dancePose(t, 1, energy), ...(t > pensar && t < realidad ? {handL: {x: -170, y: -470}, handR: {x: 170, y: -470}} : {})}} jacket={JACKET} rim={1.8} rimColor={clubHue(t, 0)} lightSide={-1} />
        <Friend i={1} x={790} y={CLUB.feetY} t={t} seed={22} face={FACE.happy} talk={laugh(t, amor - 0.1, amor + 0.8, 0.8)} pose={dancePose(t, 6, 0.8)} gaze={{x: -0.5, y: 0}} rim={1.6} rimColor={clubHue(t, 3)} lightSide={-1} />
      </Plane>
      <Plane cam={cam}>
        <Sparkles t={t} n={22} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — behind the party: close on him, the room keeps moving */
export const S08: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(8).from;
  const actitud = wordAt(8, 'actitud');
  const todavia = wordAt(8, 'todavía');
  const deseo = wordAt(8, 'deseo');
  const especial = wordAt(8, 'especial.');
  const look = prog(t, deseo - 0.3, deseo + 0.6);
  const cam = camKf(t, [
    [t0 - 0.3, C(560, HEAD(CLUB.feetY) + 130 / 1.95, 1.95)],
    [actitud, C(540, HEAD(CLUB.feetY) + 110 / 2.3, 2.3)],
    [todavia, C(530, HEAD(CLUB.feetY) + 90 / 2.6, 2.6)],
    [sc(8).to + 0.3, C(520, HEAD(CLUB.feetY) + 60 / 2.4, 2.4)],
  ]);
  const face = faceAt(t, [
    [t0, 'smile', {smile: 0.15, lid: 0.15}],
    [t0 + 1.2, 'wistful'],
    [actitud, 'wistful', {lid: 0.3}],
    [todavia - 0.2, 'tired', {bags: 0.2, smile: 0}],
    [deseo, 'hope', {smile: 0.05}],
    [especial, 'hope', {smile: 0.25, wet: 0.25}],
  ]);
  const gaze = t < actitud ? {x: lerp(0.5, -0.5, prog(t, t0 + 0.3, actitud)), y: 0} : t < deseo - 0.2 ? {x: -0.1, y: 0.6} : {x: lerp(-0.1, 0.25, look), y: lerp(0.6, -0.7, look)};
  // the party slows around him (focus pull)
  const slow = prog(t, t0 + 0.8, actitud + 0.8);
  const tc = t - slow * 0.55 * (t - (t0 + 0.8)); // background time runs slower
  const gold = prog(t, deseo, especial + 0.6);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={6 + slow * 6}>
        <Club t={tc} dim={slow * 0.5} warm={gold * 0.5} />
        <ClubCrowd t={tc} gap={[300, 780]} energy={1 - slow * 0.5} />
      </Plane>
      <Plane cam={cam}>
        <Dancer i={4} x={240} y={CLUB.feetY} t={tc} seed={61} face={FACE.happy} pose={dancePose(tc, 4)} gaze={{x: 0.3, y: 0}} rim={1.6} rimColor={clubHue(tc, 1)} />
        <Dancer i={11} x={850} y={CLUB.feetY} t={tc} seed={62} face={FACE.happy} pose={dancePose(tc, 11)} gaze={{x: -0.3, y: 0}} rim={1.6} rimColor={clubHue(tc, 2)} lightSide={-1} />
        <Him x={540} y={CLUB.feetY} t={t} seed={3} face={face} gaze={gaze} pose={{tilt: lerp(2, 7, prog(t, actitud, todavia)) - 6 * look, lean: 1}} jacket={JACKET} rim={1.8} rimColor={mix(clubHue(tc, 0), R.yellow, gold)} lightSide={-1} />
      </Plane>
      {/* one light among all of them turns warm and grows: «alguien especial» */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 62% 22%, rgba(255,214,140,${0.85 * gold}) 0%, rgba(255,150,90,${0.35 * gold}) ${8 + gold * 22}%, rgba(0,0,0,0) ${20 + gold * 40}%)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: `rgba(8,4,30,${0.25 * slow * (1 - gold)})`}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — the person he imagines (warm, dreamy) */
const DreamFrame: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(255,190,140,0.32) 85%, rgba(255,230,200,0.55) 100%)`}}>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${t * 20}deg, rgba(255,240,214,0) 40%, rgba(255,240,214,0.08) 50%, rgba(255,240,214,0) 60%)`}} />
  </AbsoluteFill>
);

/** a) «llegue sin tener que buscarlo»: they cross paths under warm lights and both smile. */
export const S09meet: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const meet = t0 + 1.25;
  const hx = t < meet ? 160 + (t - t0) * 190 : 160 + (meet - t0) * 190;
  const dx = t < meet ? 1000 - (t - t0) * 210 : 1000 - (meet - t0) * 210;
  const turn = prog(t, meet - 0.3, meet + 0.3);
  const cam = camKf(t, [
    [t0 - 0.3, C(560, 1220, 1.2)],
    [meet, C(560, 1190, 1.35)],
    [t1 + 0.3, C(560, 1150, 1.55)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={1}>
        <CityStreet t={t} dawn={0.55} />
        <StringLights t={t} x0={-500} x1={540} y={420} sag={120} n={12} color={R.yellow} k={1} />
        <StringLights t={t} x0={540} x1={1600} y={420} sag={120} n={12} color={R.yellow} k={1} />
        <Glow x={560} y={900} r={600} c={R.orange} o={0.35} />
      </Plane>
      <Plane cam={cam}>
        <Him x={hx} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'neutral'], [meet - 0.2, 'surprise', {mouthO: 0}], [meet + 0.5, 'smile', {smile: 0.6, blush: 0.8}]])} walking={t < meet ? (t - t0) * 6.4 : undefined} gaze={{x: lerp(0, 0.8, turn), y: 0}} jacket={JACKET} rim={1.8} rimColor={R.orange} />
        <Dream x={dx} y={STREET_Y} t={t} seed={9} face={faceAt(t, [[t0, 'smile'], [meet + 0.2, 'happy', {blush: 1}]])} walking={t < meet ? (t - t0) * 6.6 : undefined} gaze={{x: lerp(-0.2, -0.8, turn), y: 0}} closeEyes={t > meet + 0.4 && t < meet + 0.7 ? 1 : 0} pose={{tilt: -4 * turn, handR: {x: lerp(96, 110, turn), y: lerp(-274, -600, turn * (1 - prog(t, meet + 0.9, meet + 1.3)))}}} rim={1.8} rimColor={R.yellow} lightSide={-1} />
        <HeartPop x={560} y={STREET_Y - 760} k={prog(t, meet + 0.4, meet + 1.6)} />
      </Plane>
      <DreamFrame t={t} />
    </AbsoluteFill>
  );
};

/** b) «que te devuelva las ganas de enamorarte»: a coffee and a real laugh. */
export const S09cafe: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1260, 1.3)],
    [t1 + 0.3, C(560, 1230, 1.45)],
  ]);
  const lg = laugh(t, t0 + 0.4, t1, 1);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CafeWarm t={t} warm={1} />
        <CafeChair x={CAFE2.himX} warm={1} />
        <CafeChair x={CAFE2.herX} warm={1} />
        <Dream x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={9} face={faceAt(t, [[t0, 'smile'], [t0 + 0.4, 'happy', {blush: 0.9}]])} talk={lg} closeEyes={lg > 0 ? 0.6 : 0} gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -6 + Math.sin(t * 11) * 3 * (lg > 0 ? 1 : 0), bob: lg > 0 ? Math.abs(Math.sin(t * 11)) * 5 : 0, handR: {x: 110, y: -300}}} rim={1.6} rimColor={R.yellow} lightSide={-1} />
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile'], [t0 + 0.5, 'happy']])} talk={laugh(t, t0 + 0.6, t1, 0.9)} gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4 + Math.sin(t * 10) * 2, bob: Math.abs(Math.sin(t * 10)) * 4, handR: {x: 95, y: -290}}} jacket={JACKET} rim={1.6} rimColor={R.orange} lightSide={1} />
        <CafeTable2 t={t} warm={1} steam={0} />
      </Plane>
      <DreamFrame t={t} />
    </AbsoluteFill>
  );
};

/** c) «construir algo verdadero»: sunset, travel bags, a spontaneous hug. */
export const S09beach: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const hug = prog(t, t0 + 0.7, t0 + 1.3);
  const cam = camKf(t, [
    [t0 - 0.3, C(560, 1150, 1.1)],
    [t1 + 0.3, C(540, 1180, 1.45)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Beach t={t} sun={1} />
        {/* backpacks: they are travelling together */}
        {[
          [150, '#D9663F'],
          [960, '#2B6CFF'],
        ].map(([x, c], i) => (
          <g key={i} transform={`translate(${x} ${SAND_Y})`}>
            <rect x={-70} y={-170} width={140} height={170} rx={40} fill={c as string} stroke={INK} strokeWidth={6} />
            <rect x={-46} y={-90} width={92} height={60} rx={16} fill="#000" opacity={0.18} />
            <path d="M -40 -170 Q 0 -220 40 -170" stroke={INK} strokeWidth={8} fill="none" />
          </g>
        ))}
        <Him x={lerp(380, 460, hug)} y={SAND_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t0 + 1.2, 'tender', {blush: 0.8}]])} talk={laugh(t, t0, t0 + 0.8, 0.8)} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 7 * hug, headX: 12 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}}} rim={2} rimColor={R.orange} lightSide={1} />
        <Dream x={lerp(720, 645, hug)} y={SAND_Y} t={t} seed={9} face={faceAt(t, [[t0, 'happy'], [t0 + 1.2, 'tender']])} talk={laugh(t, t0 + 0.1, t0 + 0.8, 0.8)} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -8 * hug, headX: -12 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}}} rim={2} rimColor={R.yellow} lightSide={-1} />
        <HeartPop x={560} y={SAND_Y - 760} k={prog(t, t0 + 1.2, t0 + 2.4)} s={1.1} color={R.pink} />
      </Plane>
      <DreamFrame t={t} />
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — enjoying his independence (bright, open) */
/** a) gym */
export const S10gym: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const rep = (Math.sin((t - t0) * 4.2 - Math.PI / 2) + 1) / 2;
  const cam = camKf(t, [
    [t0 - 0.3, C(520, 1250, 1.25)],
    [t1 + 0.3, C(560, 1220, 1.4)],
  ]);
  const hand = {x: 150, y: lerp(-300, -560, rep)};
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Gym t={t} />
        <Him x={540} y={GYM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.5}], [t0 + 1, 'happy']])} gaze={{x: 0.5, y: -0.1 + 0.2 * rep}} pose={{tilt: 3, bob: rep * 4, handR: hand, handL: {x: -110, y: -290}}} rim={1.2} rimColor="#FFF2C8" lightSide={-1} />
        <g transform={`translate(${540 + hand.x} ${GYM.feetY + hand.y - rep * 4})`}>
          <rect x={-60} y={-18} width={120} height={36} rx={8} fill="#2A3448" stroke={INK} strokeWidth={5} />
          <rect x={-80} y={-34} width={30} height={68} rx={8} fill="#FF4F6A" stroke={INK} strokeWidth={5} />
          <rect x={50} y={-34} width={30} height={68} rx={8} fill="#FF4F6A" stroke={INK} strokeWidth={5} />
        </g>
      </Plane>
    </AbsoluteFill>
  );
};

/** b) walking the city in daylight with headphones */
export const S10walk: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 300 + (t - t0) * 170;
  const cam = camKf(t, [
    [t0 - 0.3, C(x - 0.3 * 170 + 200, 1250, 1.2)],
    [t1 + 0.3, C(300 + (t1 - t0 + 0.3) * 170 + 200, 1250, 1.2)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={{...cam, x: x + 200}}>
        <CityStreet t={t} dawn={0} day={1} />
        {[
          [2, 1500, -100],
          [10, -300, 60],
        ].map(([i, x0, v]) => (
          <Dancer key={i} i={i} x={x0 + (t - t0) * v} y={STREET_Y - 120} s={0.72} t={t} seed={100 + i} face={FACE.smile} walking={(t - t0) * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} shadow={false} />
        ))}
        <Him x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t0 + 0.8, 'smile', {smile: 0.85}]])} closeEyes={t > t0 + 0.9 && t < t0 + 1.3 ? 1 : 0} headphones={1} walking={(t - t0) * 6.8} gaze={{x: 0.4, y: -0.1}} pose={{tilt: Math.sin(t * 6.8) * 4}} rim={1} rimColor="#FFF2C8" />
      </Plane>
    </AbsoluteFill>
  );
};

/** c) a coffee on his own, smiling at the window */
export const S10cafe: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const sip = prog(t, t0 + 0.8, t0 + 1.2) * (1 - prog(t, t0 + 1.8, t0 + 2.2));
  const cam = camKf(t, [
    [t0 - 0.3, C(420, 1250, 1.35)],
    [t1 + 0.3, C(440, 1220, 1.5)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CafeWarm t={t} warm={0.95} />
        <CafeChair x={CAFE2.himX} warm={0.5} />
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.4}], [t0 + 1.4, 'smile', {smile: 0.7}]])} closeEyes={sip > 0.6 ? 0.8 : 0} gaze={{x: 0.6, y: -0.25}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 3, handR: {x: lerp(95, 60, sip), y: lerp(-290, -520, sip)}}} rim={1.2} rimColor={FREE.gold} lightSide={1} />
        <CafeTable2 t={t} warm={0.6} steam={0} />
      </Plane>
    </AbsoluteFill>
  );
};

/** d) the viewpoint: happiness does not depend on anyone */
export const S10view: React.FC<{t: number; t0: number; t1: number; felicidad: number}> = ({t, t0, t1, felicidad}) => {
  const arms = prog(t, felicidad - 0.2, felicidad + 0.5);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1300, 1.45)],
    [felicidad, C(540, 1250, 1.2)],
    [t1 + 0.3, C(540, 1120, 0.92)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Mountain t={t} />
        <Him x={540} y={VIEW.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.5}], [felicidad, 'happy'], [felicidad + 1.5, 'smile', {smile: 0.85}]])} closeEyes={arms > 0.6 && t < felicidad + 1.6 ? 1 : 0} gaze={{x: 0, y: -0.3}} pose={{tilt: -2, handL: {x: lerp(-96, -260, arms), y: lerp(-274, -640, arms)}, handR: {x: lerp(96, 260, arms), y: lerp(-274, -640, arms)}}} rim={1.2} rimColor="#FFF2C8" lightSide={1} />
      </Plane>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={16} colors={['#FFFFFF', FREE.gold, FREE.green]} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — a different stage: rooftop party, new people, memories */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const conociendo = wordAt(11, 'conociendo');
  const creando = wordAt(11, 'creando');
  const disfr = wordAt(11, 'disfrutando');
  const join = prog(t, conociendo - 0.2, conociendo + 0.6);
  const five = prog(t, conociendo + 0.6, conociendo + 0.9) * (1 - prog(t, conociendo + 1.2, conociendo + 1.5));
  const selfie = prog(t, creando - 0.3, creando + 0.1) * (1 - prog(t, disfr - 0.2, disfr + 0.2));
  const flash = Math.max(0, 1 - Math.abs(t - (creando + 0.35)) / 0.1);
  const arms = prog(t, disfr, disfr + 0.5);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1180, 1.0)],
    [conociendo, C(620, 1200, 1.12)],
    [creando, C(560, 1230, 1.3)],
    [sc(11).to + 0.3, C(540, 1150, 1.05)],
  ]);
  const photos = [0, 1, 2].map((i) => prog(t, creando + 0.5 + i * 0.25, creando + 0.9 + i * 0.25));
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Rooftop t={t} dawn={0.1} />
        <StringLights t={t} x0={-300} x1={1380} y={300} sag={70} n={18} color={P.fuchsia} k={0.8} />
        {[-180, 1260].map((x, i) => <Dancer key={x} i={i + 12} x={x} y={ROOF_Y - 60} s={0.8} t={t} seed={110 + i} face={FACE.happy} talk={laugh(t, t0, 999, 0.6)} pose={dancePose(t, i + 12, 0.8)} gaze={{x: i ? -0.5 : 0.5, y: 0}} shadow={false} rim={1.4} rimColor={P.gold} />)}
        <Friend i={1} x={200} y={ROOF_Y} t={t} seed={22} face={FACE.happy} talk={laugh(t, t0 + 0.4, 999, 0.7)} pose={dancePose(t, 2, 0.7)} gaze={{x: 0.5, y: 0}} rim={1.6} rimColor={P.gold} />
        <Him x={460} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [creando, 'happy'], [disfr, 'smile', {smile: 0.9}]])} talk={laugh(t, t0 + 0.2, creando - 0.3, 0.7)} gaze={selfie > 0.5 ? {x: 0.1, y: -0.4} : {x: lerp(0, 0.7, join), y: 0}} pose={selfie > 0.05 ? {tilt: 4, handR: {x: 140, y: lerp(-274, -720, selfie)}} : arms > 0.02 ? {handL: {x: -250 * arms - 96 * (1 - arms), y: lerp(-274, -650, arms)}, handR: {x: 250 * arms + 96 * (1 - arms), y: lerp(-274, -650, arms)}} : {...dancePose(t, 1, 0.6), handR: {x: lerp(96, 250, five), y: lerp(-274, -560, five)}}} jacket={JACKET} rim={1.7} rimColor={P.gold} />
        <Dancer i={2} x={lerp(1150, 740, join)} y={ROOF_Y} t={t} seed={113} face={faceAt(t, [[t0, 'smile'], [conociendo + 0.4, 'happy']])} talk={talking(t, conociendo, conociendo + 1.2, 0.7) + laugh(t, conociendo + 1.2, 999, 0.6)} walking={t < conociendo + 0.6 ? (t - t0) * 6 : undefined} gaze={{x: -0.7, y: 0}} pose={{tilt: -4, handL: {x: lerp(-96, -250, five), y: lerp(-274, -560, five)}}} rim={1.6} rimColor={P.fuchsia} lightSide={-1} />
        <Friend i={0} x={960} y={ROOF_Y} t={t} seed={21} face={FACE.happy} talk={laugh(t, t0, 999, 0.7)} pose={dancePose(t, 5, 0.7)} gaze={{x: -0.5, y: 0}} rim={1.6} rimColor={P.fuchsia} lightSide={-1} />
        {selfie > 0.05 && (
          <g transform={`translate(${600} ${ROOF_Y - 720}) rotate(-8)`}>
            <rect x={-30} y={-80} width={60} height={110} rx={12} fill="#0B0D14" stroke={INK} strokeWidth={6} />
          </g>
        )}
      </Plane>
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.8}} />
      {/* polaroids from the selfie drop in */}
      {photos.map((k, i) =>
        k <= 0 ? null : (
          <div key={i} style={{position: 'absolute', left: 130 + i * 250, top: 240 + (1 - k) * -300 + (i % 2) * 40, width: 230, height: 270, background: '#FFF6E6', borderRadius: 8, boxShadow: '0 16px 30px rgba(0,0,0,0.45)', transform: `rotate(${(-8 + i * 8) * k}deg)`, opacity: k * (1 - prog(t, sc(11).to - 0.4, sc(11).to)), padding: 14}}>
            <div style={{width: '100%', height: 190, borderRadius: 4, background: [`linear-gradient(160deg, ${P.fuchsia}, ${P.violet})`, `linear-gradient(160deg, ${FREE.sky}, ${FREE.green})`, `linear-gradient(160deg, ${P.gold}, ${R.orange})`][i], display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 10, paddingBottom: 14, boxSizing: 'border-box'}}>
              {[0, 1, 2].map((h) => <div key={h} style={{width: 46, height: 46, borderRadius: 23, background: '#FFF8EF', border: '4px solid #0E0E16'}} />)}
            </div>
          </div>
        ),
      )}
    </AbsoluteFill>
  );
};
