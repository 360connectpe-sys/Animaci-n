import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Defs} from '../../por-esos-ojos/core/camera';
import {FACE, faceAt, mixFace} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {HeartPop, Person} from '../../aquelnap/components/Cast';
import {AVENUE_Y, Glow, NeonAvenue, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {CAR_SEAT, CarFrame} from '../../lacancion/env/Places';
import {PARK, SunsetPark} from '../../alasnoches/env/Rooms';
import {Banner} from '../../alasnoches/components/Phone';
import {cl, laugh, talking} from '../../alasnoches/scenes/common';
import {KEY, PARTY, ROMANCE, SCENES, SONG, wordAt, wordEnd} from '../data/timeline';
import {Crush, Dancer, Ex, Friend, Him, dancePose} from '../components/Cast';
import {BAR, CLUB, Club, ClubBar, Concert, DRESS, DressingRoom, STAGE, Sparkles, clubHue} from '../env/Club';

const P = PARTY;
const R = ROMANCE;
const sc = (i: number) => SCENES[i - 1];
const HEAD = (feetY: number, s = 1) => feetY - 563 * s; // head centre of a standing character

/* ------------------------------------------------------------------ shared club crowd */
export const ClubCrowd: React.FC<{t: number; gap?: [number, number]; energy?: number; rows?: number; front?: boolean}> = ({t, gap = [380, 700], energy = 1, rows = 2, front = true}) => (
  <g>
    {rows > 1 &&
      Array.from({length: 13}).map((_, k) => {
        const x = -620 + k * 190 + (k % 2) * 40;
        return <Dancer key={`b${k}`} i={k + 5} x={x} y={1560} s={0.6} t={t} seed={40 + k} face={FACE.happy} talk={laugh(t, 0, 999, 0.4) * (k % 3 === 0 ? 1 : 0)} pose={dancePose(t, k + 5, energy)} gaze={{x: Math.sin(t * 0.7 + k) * 0.6, y: 0}} shadow={false} rim={1.4} rimColor={clubHue(t, k)} lightSide={k % 2 ? 1 : -1} />;
      })}
    {front &&
      Array.from({length: 8}).map((_, k) => {
        const x = -480 + k * 260;
        if (x > gap[0] && x < gap[1]) return null;
        return <Dancer key={`m${k}`} i={k} x={x} y={1690} s={0.82} t={t} seed={60 + k} face={k % 2 ? FACE.happy : FACE.smile} pose={dancePose(t, k, energy)} gaze={{x: x < 540 ? 0.4 : -0.4, y: 0}} shadow={false} rim={1.5} rimColor={clubHue(t, k + 2)} lightSide={x < 540 ? 1 : -1} />;
      })}
  </g>
);

/** Warm bokeh that the club lights turn into when he remembers (transition device). */
const BokehMorph: React.FC<{t: number; k: number}> = ({t, k}) => {
  if (k <= 0.01 || k >= 0.99) return null;
  const a = Math.sin(k * Math.PI);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920}>
        <Defs />
        {Array.from({length: 26}).map((_, i) => {
          const x = (i * 211) % 1080;
          const y = (i * 347) % 1920;
          const r = 40 + ((i * 37) % 90) * (0.6 + k);
          const c = mix(clubHue(t, i), [R.orange, R.yellow, R.pink, R.cream][i % 4], k);
          return <circle key={i} cx={x + Math.sin(t + i) * 20} cy={y} r={r} fill={c} opacity={0.45 * a} filter="url(#blur8)" />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Featured line (big, centred, top third). */
export const Feature: React.FC<{lines: [string, string?][]; k: number; top?: number; size?: number}> = ({lines, k, top = 300, size = 78}) =>
  k <= 0.01 ? null : (
    <div style={{position: 'absolute', top, left: 60, right: 140, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.12, opacity: k, transform: `translateY(${(1 - k) * 24}px) scale(${0.94 + 0.06 * k})`, filter: `blur(${(1 - k) * 6}px)`}}>
      {lines.map(([txt, c], i) => (
        <div key={i} style={{color: c ?? '#fff', WebkitTextStroke: '10px #120A2A', paintOrder: 'stroke fill', textShadow: `0 7px 0 #120A2A, 0 0 34px ${c ?? 'rgba(255,255,255,0.5)'}`}}>
          {txt}
        </div>
      ))}
    </div>
  );

/* ================================================================== 01 — hook: the party, then a smile that fades into a memory */
export const S01: React.FC<{t: number}> = ({t}) => {
  const alguna = wordAt(1, 'alguna');
  const solo = wordAt(1, 'solo');
  const toda = wordAt(1, 'toda');
  const mem = solo - 0.25;
  const memK = prog(t, mem - 0.15, mem + 0.55);
  const energy = lerp(1, 0.15, prog(t, alguna - 0.6, alguna + 0.4));
  const cam = camKf(t, [
    [0, C(540, 1180, 1.05)],
    [2.0, C(540, 1200, 1.35)],
    [alguna - 0.3, C(540, HEAD(CLUB.feetY) + 120 / 2.1, 2.1)],
    [mem + 0.4, C(540, HEAD(CLUB.feetY) + 110 / 2.5, 2.5)],
  ]);
  const face = faceAt(t, [
    [0, 'happy'],
    [1.6, 'happy', {smile: 0.9}],
    [alguna - 0.8, 'smile', {smile: 0.55}],
    [alguna + 0.2, 'smile', {smile: 0.25, lid: 0.15}],
    [solo, 'wistful', {smile: 0.05}],
  ]);
  const gaze = t < alguna - 0.4 ? {x: Math.sin(t * 1.3) * 0.5, y: 0} : {x: lerp(0.2, 0.45, prog(t, alguna - 0.4, alguna + 0.6)), y: -0.25};
  // dolly through the crowd: two dancers slide out of frame in the foreground
  const pass = prog(t, 0, 2.1);
  // memory (warm): a hug on a rooftop at sunset
  const hug = prog(t, mem + 0.2, mem + 0.9);
  const mcam = camKf(t, [
    [mem, C(560, 1230, 1.5)],
    [sc(1).to + 0.4, C(520, 1200, 1.75)],
  ]);
  return (
    <AbsoluteFill>
      {memK < 1 && (
        <AbsoluteFill>
          <Plane cam={cam} blur={Math.max(0, (cam.zoom - 1.6) * 3.2)}>
            <Club t={t} dim={prog(t, alguna, mem) * 0.6} />
            <ClubCrowd t={t} energy={lerp(1, 0.8, energy)} />
          </Plane>
          <Plane cam={cam}>
            <Friend i={0} x={255} y={CLUB.feetY} t={t} seed={21} face={faceAt(t, [[0, 'happy'], [alguna, 'smile']])} talk={laugh(t, 0.2, 2.6, 1)} pose={dancePose(t, 2, 0.7)} gaze={{x: 0.6, y: 0}} rim={1.6} rimColor={clubHue(t, 1)} lightSide={1} />
            <Friend i={3} x={835} y={CLUB.feetY} t={t} seed={24} face={FACE.happy} talk={laugh(t, 0.8, 2.4, 0.8)} pose={dancePose(t, 7, 0.9)} gaze={{x: -0.6, y: 0}} rim={1.6} rimColor={clubHue(t, 3)} lightSide={-1} />
            <Him x={540} y={CLUB.feetY} t={t} seed={3} face={face} talk={laugh(t, 0.3, 2.2, 0.9)} gaze={gaze} pose={dancePose(t, 1, energy)} rim={1.8} rimColor={clubHue(t, 0)} lightSide={-1} />
          </Plane>
          <Plane cam={C(540, 960, 1)} blur={9}>
            <g opacity={1 - pass}>
              <Dancer i={4} x={lerp(240, -380, pass)} y={2350} s={1.7} t={t} seed={81} face={FACE.happy} pose={dancePose(t, 4)} shadow={false} rim={2} rimColor={P.fuchsia} />
              <Dancer i={9} x={lerp(860, 1460, pass)} y={2380} s={1.75} t={t} seed={82} face={FACE.smile} pose={dancePose(t, 9)} shadow={false} rim={2} rimColor={P.cyan} lightSide={-1} />
            </g>
          </Plane>
          <Plane cam={cam}>
            <Sparkles t={t} n={26} />
          </Plane>
        </AbsoluteFill>
      )}
      {memK > 0 && (
        <AbsoluteFill style={{opacity: memK}}>
          <Plane cam={mcam}>
            <Rooftop t={t} dawn={0.72} />
            <Glow x={560} y={1150} r={420} c={R.orange} o={0.3} />
            <Him x={lerp(400, 470, hug)} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[mem, 'happy'], [mem + 0.8, 'tender', {blush: 0.9}]])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 7 * hug, headX: 12 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}}} rim={1.8} rimColor={R.orange} lightSide={1} />
            <Ex x={lerp(720, 650, hug)} y={ROOF_Y} t={t} seed={7} face={faceAt(t, [[mem, 'happy'], [mem + 0.8, 'tender']])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -8 * hug, headX: -12 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}}} rim={1.8} rimColor={R.yellow} lightSide={-1} />
            <HeartPop x={560} y={1060} k={prog(t, toda - 0.2, toda + 1.2)} s={1.2} color={R.pink} />
          </Plane>
          <Feature lines={[['¿SIEMPRE', '#fff'], ['FUE ASÍ?', KEY.gold]]} k={prog(t, toda - 0.3, toda + 0.25)} top={250} size={92} />
        </AbsoluteFill>
      )}
      <BokehMorph t={t} k={prog(t, mem - 0.5, mem + 0.9)} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — the song: his phone lights up with the player */
export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const fuerza = wordAt(2, 'fuerza');
  const card = prog(t, t0 + 0.2, fuerza - 0.1);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1150, 1.55)],
    [sc(2).to + 0.3, C(540, 1180, 1.7)],
  ]);
  const beat = Math.max(0, Math.sin(t * 3.4 * Math.PI)) ** 3;
  const float = Math.sin(t * 1.4) * 10;
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={4 + card * 8}>
        <Club t={t} dim={0.35} />
        <ClubCrowd t={t} energy={0.8} />
        <Him x={540} y={CLUB.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'wistful'], [fuerza, 'smile', {smile: 0.3}]])} phone={1} gaze={{x: 0, y: 0.75}} pose={{tilt: 4}} rim={1.6} rimColor={P.violet} lightSide={-1} />
      </Plane>
      {/* warm/orange haze borrowed from the cover's flame */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, rgba(255,140,40,${0.28 * card}) 0%, rgba(120,20,80,${0.25 * card}) 45%, rgba(5,3,20,${0.55 * card}) 100%)`}} />
      <div style={{position: 'absolute', top: 250 + (1 - card) * 420 + float, left: 140, width: 800, opacity: card, transform: `scale(${0.6 + 0.4 * card})`, transformOrigin: '50% 100%'}}>
        <div style={{borderRadius: 48, padding: 34, background: 'linear-gradient(160deg, rgba(40,16,60,0.92), rgba(12,6,30,0.95))', border: '3px solid rgba(255,190,120,0.45)', boxShadow: `0 0 ${60 + beat * 40}px rgba(255,140,60,0.55), 0 30px 60px rgba(0,0,0,0.6)`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONT, fontWeight: 800, fontSize: 24, color: '#F6D6B8', letterSpacing: 4}}>
            <span>REPRODUCIENDO</span>
            <span>LO QUE FUIMOS</span>
          </div>
          <div style={{position: 'relative', marginTop: 24, borderRadius: 30, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
            <Img src={staticFile('fuerza/images/portada.jpg')} style={{width: 732, height: 732, display: 'block'}} />
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${110 + t * 30}deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0) 60%)`}} />
          </div>
          <div style={{marginTop: 26, fontFamily: MONT, fontWeight: 900, fontSize: 84, color: '#fff', letterSpacing: 4, textShadow: '0 0 30px rgba(255,140,60,0.8)'}}>{SONG.title}</div>
          <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 38, color: '#FFB46A', letterSpacing: 8}}>{SONG.artist}</div>
          <div style={{marginTop: 22, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.18)'}}>
            <div style={{width: `${18 + (t - t0) * 6}%`, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, #FF8A3D, #FF3B4E)'}} />
          </div>
          <div style={{display: 'flex', gap: 10, alignItems: 'flex-end', height: 70, marginTop: 20}}>
            {Array.from({length: 24}).map((_, i) => (
              <div key={i} style={{flex: 1, borderRadius: 6, height: `${20 + 80 * Math.abs(Math.sin(t * 5 + i * 0.6)) * (0.5 + 0.5 * beat)}%`, background: i % 3 ? '#FF8A3D' : '#FFD166'}} />
            ))}
          </div>
        </div>
      </div>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={30} colors={['#FFB46A', '#FFD166', '#FF3B4E', '#ffffff']} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — the disappointment: a sunset walk, then she walks away */
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const decep = wordAt(3, 'decepción');
  const cambia = wordAt(3, 'cambia');
  const manera = wordAt(3, 'manera');
  const amor = wordAt(3, 'amor');
  const stop = cambia - 0.2;
  const release = cambia + 0.7;
  const leave = manera - 0.1;
  const sp = 120;
  const hx = t < stop ? 860 + (t - t0) * sp : 860 + (stop - t0) * sp;
  const exX = t < stop ? hx + 220 : t < leave ? hx + 220 + prog(t, release - 0.3, leave) * 40 : hx + 260 + (t - leave) * 210;
  const walkingHim = t < stop - 0.1 ? (t - t0) * 6 : undefined;
  const walkingEx = t < stop - 0.1 || t > leave ? (t - t0) * 6.2 : undefined;
  const hold = 1 - prog(t, release - 0.3, release + 0.3);
  const cold = prog(t, cambia, amor + 0.6);
  const cam = camKf(t, [
    [t0 - 0.3, C(980, 1260, 1.15)],
    [stop, C(hx + 120, 1250, 1.3)],
    [leave + 0.6, C(hx + 60, HEAD(PARK.feetY) + 100 / 2.0, 2.0)],
    [sc(3).to + 0.3, C(hx + 120, 1240, 1.25)],
  ]);
  const face = faceAt(t, [
    [t0, 'happy'],
    [decep - 0.3, 'smile'],
    [cambia, 'smile', {smile: 0.25}],
    [release, 'confused'],
    [leave + 0.4, 'insecure'],
    [manera + 0.8, 'sad'],
    [amor + 0.6, 'sad', {lid: 0.35, wet: 0.35}],
  ]);
  const exFace = faceAt(t, [
    [t0, 'happy'],
    [decep, 'smile', {smile: 0.2}],
    [cambia, 'wistful'],
    [release, 'sad'],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={Math.max(0, (cam.zoom - 1.5) * 4)}>
        <SunsetPark t={t} />
        {[
          [0, 300, 70, 0.5],
          [2, 2100, -90, 0.48],
        ].map(([i, x0, v, s]) => (
          <Person key={i} i={i} x={x0 + (t - t0) * v} y={PARK.feetY - 300} s={s} t={t} seed={30 + i} expression="neutral" walking={(t - t0) * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} shadow={false} rim={1} rimColor={R.orange} />
        ))}
      </Plane>
      <Plane cam={cam}>
        <Ex x={exX} y={PARK.feetY} t={t} seed={7} face={exFace} walking={walkingEx} gaze={t < leave ? {x: lerp(-0.6, -0.2, prog(t, cambia, release)), y: lerp(0, 0.6, prog(t, cambia, release))} : {x: 0.5, y: 0.4}} pose={{tilt: -4, handL: {x: lerp(-96, -160, hold), y: lerp(-274, -300, hold)}}} rim={1.6} rimColor={R.yellow} lightSide={-1} back={t > leave + 0.5} />
        <Him x={hx} y={PARK.feetY} t={t} seed={3} face={face} walking={walkingHim} gaze={t < stop ? {x: 0.6, y: 0} : t < leave + 0.3 ? {x: 0.7, y: 0.1} : {x: lerp(0.7, 0.2, prog(t, manera, amor)), y: lerp(0.1, 0.7, prog(t, manera, amor))}} pose={{tilt: lerp(0, 8, prog(t, manera, amor)), handR: {x: lerp(96, 160, hold), y: lerp(-274, -300, hold)}}} rim={1.6} rimColor={mix(R.orange, '#7FA6FF', cold)} lightSide={1} />
      </Plane>
      {/* warm → cold grade */}
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(20,40,120,${0.45 * cold}), rgba(10,20,70,${0.35 * cold}))`, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: `rgba(90,120,255,${0.12 * cold})`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — new stage: the mirror, a jacket, a message from friends */
export const S04: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(4).from;
  const futuro = wordAt(4, 'futuro');
  const pero = wordAt(4, 'pero');
  const presente = wordAt(4, 'presente');
  const sin = wordAt(4, 'sin');
  const sentim = wordAt(4, 'sentimientos.');
  const hair = prog(t, pero + 0.1, pero + 0.5) * (1 - prog(t, presente - 0.1, presente + 0.3));
  const jacket = prog(t, presente, sin + 0.5);
  const turn = sentim - 0.6; // turns from the mirror to the camera with the phone
  const msg = sentim - 0.2;
  const ghost = prog(t, futuro - 0.4, futuro + 0.3) * (1 - prog(t, pero - 0.2, pero + 0.6));
  const D = DRESS;
  const mx = D.mirrorX + D.mirrorW / 2;
  const ruffle = Math.sin(t * 14) * 18 * hair;
  const handHair = {x: lerp(96, 70, hair) + ruffle * 0.3, y: lerp(-274, -690, hair)};
  const reflFace = faceAt(t, [
    [t0, 'wistful'],
    [futuro, 'tender', {smile: 0.25}],
    [pero, 'neutral'],
    [presente, 'smile', {smile: 0.45}],
    [sin + 0.4, 'smile', {smile: 0.7}],
  ]);
  const mirrorK = 1 - prog(t, turn - 0.1, turn + 0.3);
  const walk = sc(4).to - 0.9;
  const x = t < walk ? 560 : 560 + (t - walk) * 520;
  const cam = camKf(t, [
    [t0 - 0.3, C(mx - 60, 1080, 1.2)],
    [pero, C(mx - 30, 1060, 1.32)],
    [turn, C(mx - 40, 1070, 1.3)],
    [turn + 0.4, C(600, 1160, 1.55)],
    [sc(4).to + 0.3, C(x + 120, 1200, 1.3)],
  ]);
  const reflection = (
    <g transform={`translate(${2 * mx} 0) scale(-1 1)`}>
      <g opacity={ghost}>
        <Glow x={mx - 120} y={1100} r={240} c={R.orange} o={0.5} />
        <Ex x={mx - 150} y={D.mirrorY + D.mirrorH + 40} s={0.9} t={t} seed={7} face={FACE.tender} gaze={{x: 0.5, y: 0}} pose={{tilt: 6}} rim={2} rimColor={R.yellow} lightSide={1} shadow={false} />
      </g>
      <Him x={mx + 40} y={D.mirrorY + D.mirrorH + 60} s={0.95} t={t} seed={3} face={reflFace} gaze={{x: 0, y: 0}} pose={{handL: {x: -handHair.x, y: handHair.y}, tilt: -3}} jacket={{k: jacket, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.4} rimColor={P.fuchsia} lightSide={1} shadow={false} />
    </g>
  );
  const phoneFace = faceAt(t, [
    [turn, 'smile', {smile: 0.5}],
    [msg + 0.2, 'surprise', {mouthO: 0, smile: 0.3}],
    [msg + 0.8, 'happy'],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <DressingRoom t={t} reflection={reflection} phoneGlow={1 - mirrorK} />
        {mirrorK > 0.02 && (
          <g opacity={mirrorK}>
            <Him x={mx - 230} y={D.feetY + 330} s={1.2} t={t} seed={3} back face={reflFace} pose={{handR: handHair}} rim={1.4} rimColor={P.fuchsia} lightSide={-1} />
          </g>
        )}
        {mirrorK < 0.98 && (
          <g opacity={1 - mirrorK}>
            <Him x={x} y={D.feetY + 60} s={1.04} t={t} seed={3} face={phoneFace} phone={t < walk ? 1 : 0} walking={t > walk ? (t - walk) * 7 : undefined} gaze={t < msg + 1 ? {x: 0, y: 0.75} : {x: 0.6, y: 0}} jacket={{k: 1, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.4} rimColor={P.fuchsia} lightSide={1} />
          </g>
        )}
      </Plane>
      <Banner top={170} k={prog(t, msg, msg + 0.3)} app="Mensajes" title="Leo 🔥 · Los de siempre" body="¿Salimos hoy? Ya vamos por ti 🚗" glow={P.fuchsia} />
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — nightlife montage */
/** a) «Sales de fiesta»: in the car, city lights sliding over their faces. */
export const S05car: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1380, 1.3)],
    [t1 + 0.3, C(560, 1370, 1.4)],
  ]);
  const bump = Math.sin(t * 13) * 2;
  const sweep = ((t * 0.9) % 1) * 2600 - 800;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <rect x={-1300} y={-900} width={3700} height={3600} fill="#0B0820" />
        {/* rear window: city lights streaming away */}
        <rect x={-200} y={420} width={1480} height={700} rx={60} fill="#120C38" stroke={INK} strokeWidth={10} />
        <svg x={-200} y={420} width={1480} height={700} viewBox="-200 420 1480 700" overflow="hidden">
          {Array.from({length: 26}).map((_, i) => {
            const y = 500 + ((i * 97) % 560);
            const x = ((((i * 331 - t * (600 + (i % 4) * 200)) % 1800) + 1800) % 1800) - 300;
            return <rect key={i} x={x} y={y} width={60 + (i % 5) * 40} height={8 + (i % 3) * 6} rx={6} fill={clubHue(i * 0.7, i)} opacity={0.7} filter="url(#blur4)" />;
          })}
        </svg>
        {/* back seat friends */}
        <Friend i={1} x={330} y={1720} s={0.82} t={t} seed={22} face={FACE.happy} talk={laugh(t, t0, t1, 0.9)} pose={{seat: 1, seatH: 150, tilt: 6 + bump, bob: Math.abs(Math.sin(t * 6)) * 6}} gaze={{x: 0.4, y: 0}} rim={1.4} rimColor={P.cyan} shadow={false} />
        <Friend i={3} x={760} y={1720} s={0.82} t={t} seed={24} face={FACE.happy} talk={laugh(t, t0 + 0.3, t1, 0.8)} pose={{seat: 1, seatH: 150, tilt: -5 - bump, handR: {x: 160, y: -560 + Math.sin(t * 8) * 30}}} gaze={{x: -0.3, y: 0}} rim={1.4} rimColor={P.fuchsia} lightSide={-1} shadow={false} />
        {/* seat backs */}
        <rect x={-80} y={1500} width={500} height={520} rx={80} fill="#1A1430" stroke={INK} strokeWidth={8} />
        <rect x={660} y={1500} width={500} height={520} rx={80} fill="#1A1430" stroke={INK} strokeWidth={8} />
        <Friend i={2} x={190} y={CAR_SEAT.feetY} t={t} seed={23} face={FACE.smile} talk={talking(t, t0, t1, 0.6)} pose={{seat: 1, seatH: CAR_SEAT.seatH, tilt: 3, handL: {x: -60, y: -300}, handR: {x: 60, y: -300}}} gaze={{x: 0.3, y: 0}} rim={1.4} rimColor={P.cyan} />
        <Him x={760} y={CAR_SEAT.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile'], [t0 + 0.6, 'happy']])} talk={laugh(t, t0 + 0.5, t1, 0.9)} pose={{seat: 1, seatH: CAR_SEAT.seatH, tilt: -4 + Math.sin(t * 6.8) * 4, bob: Math.abs(Math.sin(t * 6.8)) * 8, handR: {x: 180, y: -520 + Math.sin(t * 6.8) * 40}}} gaze={{x: -0.5, y: 0}} jacket={{k: 1, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.6} rimColor={P.fuchsia} lightSide={-1} />
        <CarFrame t={t} />
        <Glow x={540} y={1300} r={700} c={P.violet} o={0.3} />
        <Glow x={760} y={1350} r={300} c={P.fuchsia} o={0.25} />
        {/* light sweeping across the cabin */}
        <rect x={sweep} y={300} width={220} height={1600} fill={clubHue(t * 0.8, 3)} opacity={0.16} transform={`skewX(-18)`} filter="url(#blur24)" style={{mixBlendMode: 'screen'}} />
      </Plane>
    </AbsoluteFill>
  );
};

/** b) «conoces nuevas personas»: at the bar. */
export const S05bar: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(470, 1180, 1.32)],
    [t1 + 0.3, C(620, 1180, 1.38)],
  ]);
  const shake = prog(t, t0 + 0.2, t0 + 0.45) * (1 - prog(t, t0 + 0.9, t0 + 1.1));
  const sh = Math.sin(t * 18) * 14 * shake;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <ClubBar t={t} />
        <Him x={330} y={BAR.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile'], [t0 + 0.7, 'happy']])} talk={talking(t, t0 + 0.1, t0 + 0.9, 0.8) + laugh(t, t0 + 1.0, t1, 0.7)} gaze={{x: 0.7, y: 0}} pose={{tilt: 4, handR: {x: lerp(96, 230, shake), y: lerp(-274, -330, shake) + sh}}} jacket={{k: 1, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.6} rimColor={P.cyan} lightSide={1} />
        <Dancer i={3} x={650} y={BAR.feetY} t={t} seed={51} face={faceAt(t, [[t0, 'smile'], [t0 + 0.8, 'happy']])} talk={laugh(t, t0 + 0.9, t1, 0.8)} gaze={{x: -0.7, y: 0}} pose={{tilt: -4, handL: {x: lerp(-96, -220, shake), y: lerp(-274, -330, shake) - sh}}} rim={1.6} rimColor={P.fuchsia} lightSide={-1} />
        <Dancer i={7} x={880} y={BAR.feetY} t={t} seed={52} face={FACE.happy} talk={laugh(t, t0 + 0.4, t1, 0.7)} gaze={{x: -0.6, y: 0}} pose={{tilt: -6, handR: {x: 140, y: -560}}} rim={1.6} rimColor={P.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/** c) «disfrutas con tus amigos»: a concert selfie. */
export const S05concert: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1330, 1.18)],
    [t1 + 0.3, C(540, 1300, 1.3)],
  ]);
  const flash = Math.max(0, 1 - Math.abs(t - (t0 + 0.7)) / 0.12);
  const jump = (i: number) => Math.abs(Math.sin(t * 6.6 + i)) * 26;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Concert t={t} />
        <Friend i={2} x={230} y={STAGE.feetY} t={t} seed={23} face={FACE.happy} talk={laugh(t, t0, t1, 1)} pose={{bob: jump(1), tilt: 6, handL: {x: -150, y: -700}, handR: {x: 140, y: -320}}} gaze={{x: 0.2, y: -0.1}} rim={1.6} rimColor={clubHue(t, 1)} />
        <Friend i={3} x={850} y={STAGE.feetY} t={t} seed={24} face={FACE.happy} talk={laugh(t, t0 + 0.2, t1, 1)} pose={{bob: jump(2), tilt: -6, handR: {x: 150, y: -700}}} gaze={{x: -0.2, y: -0.1}} rim={1.6} rimColor={clubHue(t, 2)} lightSide={-1} />
        <Friend i={0} x={700} y={STAGE.feetY + 40} t={t} seed={21} face={FACE.happy} talk={laugh(t, t0, t1, 0.8)} pose={{bob: jump(3), tilt: -4}} gaze={{x: -0.3, y: 0}} rim={1.6} rimColor={clubHue(t, 3)} lightSide={-1} />
        <Him x={460} y={STAGE.feetY + 40} t={t} seed={3} face={FACE.happy} talk={laugh(t, t0 + 0.1, t1, 0.9)} pose={{bob: jump(0), tilt: 5, handR: {x: 170, y: -720}}} gaze={{x: 0.35, y: -0.4}} jacket={{k: 1, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.8} rimColor={clubHue(t, 0)} />
        <g transform={`translate(${460 + 170} ${STAGE.feetY + 40 - 720 - jump(0)}) rotate(-10)`}>
          <rect x={-30} y={-80} width={60} height={110} rx={12} fill="#0B0D14" stroke={INK} strokeWidth={6} />
        </g>
      </Plane>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={40} />
      </Plane>
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.75}} />
    </AbsoluteFill>
  );
};

/** d) «haces planes sin dar explicaciones»: walking the avenue with the group. */
export const S05walk: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const sp = 150;
  const base = -100 + (t - t0) * sp;
  const cam = camKf(t, [
    [t0 - 0.3, C(base + 360 - 0.3 * sp, 1250, 1.08)],
    [t1 + 0.3, C(base + 360 + (t1 - t0 + 0.6) * sp, 1250, 1.12)],
  ]);
  const camX = lerp(-100 + 360, -100 + 360 + (t1 - t0) * sp, prog(t, t0, t1));
  const point = prog(t, t0 + 1.2, t0 + 1.6) * (1 - prog(t, t0 + 2.6, t0 + 3.0));
  return (
    <AbsoluteFill>
      <Plane cam={{...cam, x: camX}}>
        <NeonAvenue t={t} />
        {[
          [5, 1500, -90],
          [8, -800, 70],
        ].map(([i, x0, v]) => (
          <Dancer key={i} i={i} x={x0 + (t - t0) * v} y={AVENUE_Y - 130} s={0.7} t={t} seed={90 + i} face={FACE.smile} walking={(t - t0) * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} shadow={false} rim={0.8} rimColor={P.fuchsia} />
        ))}
        <Friend i={1} x={base + 40} y={AVENUE_Y} t={t} seed={22} face={FACE.happy} talk={laugh(t, t0 + 0.3, t1, 0.7)} walking={(t - t0) * 6.1 + 1} gaze={{x: 0.6, y: 0}} rim={1.2} rimColor={P.cyan} />
        <Him x={base + 300} y={AVENUE_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t0 + 1.5, 'smile', {smile: 0.7}]])} talk={laugh(t, t0 + 0.5, t1, 0.8)} walking={(t - t0) * 6.1} gaze={{x: lerp(-0.4, 0.5, prog(t, t0 + 1.2, t0 + 1.6)), y: 0}} jacket={{k: 1, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.4} rimColor={P.fuchsia} />
        <Friend i={2} x={base + 560} y={AVENUE_Y} t={t} seed={23} face={FACE.happy} talk={talking(t, t0, t0 + 2, 0.8)} walking={(t - t0) * 6.1 + 2} gaze={{x: -0.4, y: 0}} pose={{handR: {x: lerp(96, 230, point), y: lerp(-274, -560, point)}}} rim={1.4} rimColor={P.gold} lightSide={-1} />
        <Friend i={0} x={base + 800} y={AVENUE_Y} t={t} seed={21} face={FACE.happy} talk={laugh(t, t0 + 1, t1, 0.8)} walking={(t - t0) * 6.1 + 3} gaze={{x: -0.6, y: 0}} rim={1.4} rimColor={P.fuchsia} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — no rush to fall in love: terrace chat */
export const S06: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(6).from;
  const prisa = wordAt(6, 'prisa');
  const ilus = wordAt(6, 'ilusionarte');
  const manana = wordAt(6, 'mañana');
  const vida = wordEnd(6, 'vida.');
  const cam = camKf(t, [
    [t0 - 0.3, C(420, 1180, 1.25)],
    [prisa + 0.4, C(520, 1150, 1.45)],
    [ilus, C(600, 1170, 1.5)],
    [sc(6).to + 0.3, C(700, 1160, 1.35)],
  ]);
  const tuck = prog(t, prisa + 0.2, prisa + 0.6) * (1 - prog(t, prisa + 1.4, prisa + 1.8));
  const phoneHer = prog(t, manana - 0.2, manana + 0.2) * (1 - prog(t, vida - 0.3, vida + 0.1));
  const face = faceAt(t, [
    [t0, 'smile', {smile: 0.5}],
    [prisa, 'happy'],
    [prisa + 1.2, 'smile', {smile: 0.45}],
    [ilus + 0.3, 'smile', {smile: 0.35, lid: 0.15}],
    [manana + 0.4, 'smile', {smile: 0.3, browUp: 0.1}],
  ]);
  const herFace = faceAt(t, [
    [t0, 'happy'],
    [prisa + 0.3, 'tender', {blush: 1}],
    [ilus, 'happy'],
    [manana, 'smile'],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={1.5}>
        <Rooftop t={t} dawn={0} />
      </Plane>
      <Plane cam={cam}>
        <Him x={420} y={ROOF_Y} t={t} seed={3} face={face} talk={talking(t, t0 + 0.2, t0 + 1.4, 0.7) + laugh(t, prisa + 0.1, prisa + 1.0, 0.7)} gaze={t < manana ? {x: 0.7, y: 0} : {x: lerp(0.7, -0.2, prog(t, manana, manana + 0.6)), y: -0.15}} pose={{tilt: 4, handL: {x: -120, y: -330}, handR: {x: 110, y: -330}}} jacket={{k: 1, color: '#2B6CFF', shade: '#1E4FC4'}} rim={1.6} rimColor={P.gold} lightSide={1} />
        <Crush x={700} y={ROOF_Y} t={t} seed={8} face={herFace} talk={laugh(t, prisa, prisa + 1.0, 0.8) + talking(t, ilus - 0.4, manana - 0.3, 0.6)} closeEyes={t > prisa && t < prisa + 0.9 ? 0.7 : 0} gaze={phoneHer > 0.5 ? {x: 0, y: 0.75} : {x: -0.7, y: 0}} phone={phoneHer} pose={{tilt: -6 - 4 * tuck, handR: {x: lerp(96, 100, tuck), y: lerp(-274, -640, tuck)}}} rim={1.6} rimColor={P.gold} lightSide={-1} />
        {/* paper cups */}
        <g transform={`translate(${420 - 120} ${ROOF_Y - 330})`}>
          <path d="M -24 -60 L 24 -60 L 18 10 L -18 10 Z" fill="#FFF2D8" stroke={INK} strokeWidth={5} />
          <rect x={-24} y={-40} width={48} height={16} fill={P.fuchsia} />
        </g>
        <HeartPop x={700} y={ROOF_Y - 820} k={prog(t, prisa + 0.3, prisa + 1.5)} s={0.8} />
      </Plane>
    </AbsoluteFill>
  );
};

export {HEAD, mixFace, interpolate, kf, cl};
