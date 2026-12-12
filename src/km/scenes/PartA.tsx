import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {FACE, faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {Her, Him} from '../../aquelnap/components/Cast';
import {Glow} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {Blanket, HER_ROOM, HerRoom, HisRoom, PARK, ROOM, SunsetPark} from '../../alasnoches/env/Rooms';
import {Banner} from '../../alasnoches/components/Phone';
import {Band, Dissolve, Screen, laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y, Sparkles} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {BOND, COVER, KEY, NIGHT, SCENES, SONG, WARM, wordAt} from '../data/timeline';
import {DistanceMap, Rain, Umbrella} from '../env/World';

const N = NIGHT;
const Wm = WARM;
const sc = (i: number) => SCENES[i - 1];
export const JACKET = {k: 1, color: '#3E6B5A', shade: '#2C5040'};
export const SEAT_HEAD = ROOM.feetY - (ROOM.bedSeat + 214 + 119);
const BENCH_SEAT = 174;
const BENCH_HEAD = PARK.feetY - (BENCH_SEAT + 333);

/** Night tint for her (dusk-coloured) room. */
export const NightTint: React.FC<{k?: number}> = ({k = 1}) => <AbsoluteFill style={{background: `rgba(30,30,110,${0.42 * k})`, mixBlendMode: 'multiply'}} />;
/** Soft organic seam between two split halves. */
export const Seam: React.FC<{y: number; t: number; c?: string}> = ({y, t, c = BOND.lavender}) => (
  <Screen>
    <path d={`M 0 ${y} Q 270 ${y + Math.sin(t * 1.3) * 18} 540 ${y} T 1080 ${y}`} stroke={c} strokeWidth={6} fill="none" />
    <path d={`M 0 ${y} Q 270 ${y + Math.sin(t * 1.3) * 18} 540 ${y} T 1080 ${y}`} stroke={c} strokeWidth={50} fill="none" opacity={0.25} filter="url(#blur14)" />
  </Screen>
);

/* ================================================================== 01 — the hug he needs (imagined) */
export const S01: React.FC<{t: number}> = ({t}) => {
  const abrazo = wordAt(1, 'abrazo');
  const no = wordAt(1, 'no');
  const contigo = wordAt(1, 'contigo?');
  const appear = prog(t, 0.5, abrazo - 0.1);
  const hug = prog(t, abrazo - 0.2, abrazo + 0.5);
  const reach = prog(t, no - 0.5, no - 0.1);
  const gone = prog(t, no, contigo + 0.5);
  const warm = hug * (1 - gone);
  const open = t > contigo + 0.2;
  const cam = camKf(t, [
    [0, C(560, 1120, 1.05)],
    [abrazo, C(620, 1110, 1.45)],
    [contigo, C(620, SEAT_HEAD + 120 / 2.1, 2.1)],
    [sc(1).to + 0.3, C(600, SEAT_HEAD + 100 / 2.45, 2.45)],
  ]);
  const face = faceAt(t, [
    [0, 'neutral'],
    [0.9, 'wistful'],
    [abrazo - 0.2, 'wistful', {lid: 0.2}],
    [abrazo + 0.6, 'tender', {smile: 0.3}],
    [no + 0.2, 'tender', {smile: 0.35}],
    [contigo + 0.3, 'confused'],
    [contigo + 1.0, 'sad', {lid: 0.2, wet: 0.25}],
  ]);
  const herX = 735;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={0} clock="2:14" lamp={0.8} monitor={0.15} warm={warm * 0.9} />
        {appear > 0 && gone < 1 && (
          <g opacity={appear * (1 - gone)}>
            <Glow x={herX} y={1250} r={300} c={BOND.lavender} o={0.45 * (1 - hug * 0.4)} />
            <Her x={herX} y={ROOM.feetY} t={t} seed={7} face={faceAt(t, [[0.5, 'tender'], [abrazo + 0.4, 'tender', {smile: 0.4}]])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: -10 * hug, headX: -16 * hug, handL: {x: lerp(-96, -300, hug), y: lerp(-404, -560, hug)}}} rim={2.2} rimColor={BOND.lavender} lightSide={-1} shadow={false} />
          </g>
        )}
        <Him x={540} y={ROOM.feetY} t={t} seed={3} face={face} closeEyes={hug > 0.7 && !open ? 1 : 0} phone={1 - hug} gaze={t < abrazo ? {x: 0, y: 0.75} : open ? {x: 0.8, y: 0.05} : {x: 0.6, y: 0}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 2 + 8 * hug * (1 - gone), headX: 10 * hug * (1 - gone), handR: {x: lerp(96, 230, reach * (1 - gone)), y: lerp(-404, -560, reach * (1 - gone))}}} rim={1.4} rimColor={warm > 0.3 ? Wm.gold : N.cyan} lightSide={1} shadow={false} />
        <Blanket t={t} y={70} warm={warm} />
        <Dissolve x={herX} y={ROOM.feetY - 380} w={300} h={620} k={gone * 1.3} t={t} color={BOND.lavender} />
      </Plane>
      <AbsoluteFill style={{background: `rgba(255,170,90,${0.18 * warm})`, mixBlendMode: 'soft-light'}} />
      <Feature lines={[['EL ABRAZO', '#fff'], ['QUE MÁS NECESITAS…', KEY.hug]]} k={prog(t, 0.25, 0.75) * (1 - prog(t, sc(1).to - 0.6, sc(1).to - 0.1))} top={240} size={76} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — the song: the photo on his phone becomes the cover */
const CoupleThumb: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="ct-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={Wm.sunset} />
        <stop offset="1" stopColor={Wm.pink} />
      </linearGradient>
    </defs>
    <rect width={400} height={400} fill="url(#ct-bg)" />
    <circle cx={300} cy={110} r={50} fill="#FFE6A8" />
    {[[150, '#17141F', '#141022'], [250, '#EEDDBF', '#3E2418']].map(([x, top, hair], i) => (
      <g key={i}>
        <rect x={(x as number) - 55} y={250} width={110} height={170} rx={50} fill={top as string} stroke={INK} strokeWidth={6} />
        <circle cx={x as number} cy={200} r={62} fill="#FFF8EF" stroke={INK} strokeWidth={6} />
        <path d={`M ${(x as number) - 62} 200 Q ${(x as number) - 60} 130 ${x} 136 Q ${(x as number) + 60} 130 ${(x as number) + 62} 200 Q ${x} 160 ${(x as number) - 62} 200 Z`} fill={hair as string} stroke={INK} strokeWidth={5} />
        <path d={`M ${(x as number) - 22} 205 q 8 -8 16 0 M ${(x as number) + 6} 205 q 8 -8 16 0 M ${(x as number) - 16} 228 q 16 14 32 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const habla = wordAt(2, 'habla');
  const cancion = wordAt(2, 'canción');
  const grow = prog(t, t0 - 0.2, t0 + 1.0);
  const swap = prog(t, habla - 0.2, habla + 0.6);
  const titles = prog(t, cancion - 0.4, cancion + 0.3);
  const w = lerp(150, 700, grow);
  const top = lerp(1150, 260, grow);
  const float = Math.sin(t * 1.3) * 8 * grow;
  return (
    <AbsoluteFill>
      <Plane cam={C(540, 1080, 1.05)} blur={6}>
        <DistanceMap t={t} line={0.4 + 0.6 * prog(t, t0, sc(2).to)} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 38%, rgba(231,162,212,${0.35 * grow}) 0%, rgba(58,34,96,${0.45 * grow}) 55%, rgba(10,6,30,${0.5 * grow}) 100%)`}} />
      <div style={{position: 'absolute', top: top + float, left: (1080 - w) / 2 - 40, width: w}}>
        <div style={{position: 'relative', width: w, height: w, borderRadius: lerp(18, 36, grow), overflow: 'hidden', border: `${lerp(10, 4, grow)}px solid ${grow < 0.6 ? '#0B0D14' : 'rgba(255,255,255,0.6)'}`, boxShadow: `0 0 ${50 + 30 * Math.sin(t * 3)}px rgba(231,162,212,0.6), 0 30px 60px rgba(0,0,0,0.55)`}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - swap}}>
            <CoupleThumb />
          </div>
          <Img src={staticFile('km/images/portada.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: swap}} />
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${110 + t * 25}deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 60%)`}} />
        </div>
        <div style={{opacity: titles, transform: `translateY(${(1 - titles) * 20}px)`, textAlign: 'center', marginTop: 28, fontFamily: MONT}}>
          <div style={{fontWeight: 900, fontSize: 104, color: '#fff', letterSpacing: 4, WebkitTextStroke: '9px #1E1236', paintOrder: 'stroke fill', textShadow: `0 0 34px ${COVER.pink}`}}>{SONG.title}</div>
          <div style={{fontWeight: 800, fontSize: 40, color: COVER.pink, letterSpacing: 12}}>{SONG.artist}</div>
          <div style={{fontWeight: 800, fontSize: 22, color: '#E8E0FF', letterSpacing: 8, marginTop: 10, opacity: 0.85}}>LO QUE FUIMOS</div>
          <div style={{display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'flex-end', height: 44, marginTop: 14}}>
            {Array.from({length: 18}).map((_, i) => <div key={i} style={{width: 10, borderRadius: 4, height: `${25 + 75 * Math.abs(Math.sin(t * 4.5 + i * 0.6))}%`, background: i % 2 ? COVER.pink : BOND.lavender}} />)}
          </div>
        </div>
      </div>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={26} colors={['#FFFFFF', COVER.pink, BOND.lavender, COVER.cloud]} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — two rooms, two cities, the kilometres between them */
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const persona = wordAt(3, 'persona');
  const conoce = wordAt(3, 'conoce');
  const mapT = persona - 0.3;
  const mapK = prog(t, mapT - 0.3, mapT + 0.4);
  const cam = camKf(t, [
    [mapT - 0.2, C(540, 1060, 2.2)],
    [mapT + 1.4, C(540, 1050, 1.0)],
    [sc(3).to - 0.6, C(540, 1050, 0.98)],
    [sc(3).to + 0.4, C(200, 1220, 1.7)],
  ]);
  const look = (d: number) => faceAt(t, [[t0, 'wistful'], [t0 + 0.6 + d, 'tender', {smile: 0.2}], [mapT, 'wistful']]);
  return (
    <AbsoluteFill>
      {mapK < 1 && (
        <AbsoluteFill style={{opacity: 1 - mapK, transform: `scale(${1 - 0.15 * mapK})`}}>
          <Band top={0} height={958}>
            <Plane cam={C(ROOM.x, 1080 + 480 / 1.55, 1.55)}>
              <HisRoom t={t} v={2} clock="21:47" lamp={0.7} monitor={0.3} />
              <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={look(0)} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 5}} rim={1.3} rimColor={N.cyan} lightSide={1} shadow={false} />
              <Blanket t={t} y={70} />
            </Plane>
          </Band>
          <Band top={962} height={958}>
            <Plane cam={C(300, 900, 1.55)}>
              <HerRoom t={t} />
              <Her x={300} y={HER_ROOM.feetY} t={t} seed={7} face={look(0.25)} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -5}} rim={1.3} rimColor={BOND.rose} lightSide={-1} shadow={false} />
            </Plane>
            <NightTint k={0.7} />
          </Band>
          <Seam y={960} t={t} />
        </AbsoluteFill>
      )}
      {mapK > 0 && (
        <AbsoluteFill style={{opacity: mapK}}>
          <Plane cam={cam}>
            <DistanceMap t={t} line={prog(t, mapT + 0.4, conoce + 0.8)} label={prog(t, conoce + 0.5, conoce + 1.0)} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — the one who knows you: sunset bench */
export const S04: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(4).from;
  const mal = wordAt(4, 'mal,');
  const incluso = wordAt(4, 'incluso');
  const aparentar = wordAt(4, 'aparentar');
  const bien = wordAt(4, 'bien,');
  const notice = prog(t, t0 + 0.4, t0 + 1.0);
  const hand = prog(t, mal - 0.2, mal + 0.3);
  const hug = prog(t, aparentar - 0.1, aparentar + 0.6);
  const cam = camKf(t, [
    [t0 - 0.3, C(470, 1290, 1.4)],
    [mal, C(520, BENCH_HEAD + 120 / 1.7, 1.7)],
    [aparentar, C(560, BENCH_HEAD + 120 / 1.75, 1.75)],
    [sc(4).to + 0.3, C(620, BENCH_HEAD + 120 / 1.65, 1.65)],
  ]);
  const face = faceAt(t, [
    [t0, 'smile', {smile: 0.35}],
    [t0 + 0.9, 'insecure', {smile: 0.25}],
    [mal + 0.2, 'insecure', {smile: 0.15, lid: 0.15}],
    [incluso + 0.4, 'sad', {lid: 0.2}],
    [aparentar + 0.4, 'tender', {smile: 0.15}],
    [bien, 'tender', {smile: 0.3, lid: 0.3}],
  ]);
  const herFace = faceAt(t, [
    [t0, 'smile'],
    [t0 + 0.8, 'confused', {browUp: 0.3}],
    [mal + 0.3, 'tender', {browUp: 0.35, browIn: 0.4}],
    [aparentar + 0.3, 'tender', {smile: 0.35}],
  ]);
  const fidget = Math.sin(t * 5) * 10 * (1 - hug);
  const hx = 400;
  const sx = lerp(690, 650, hug);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={0.6}>
        <SunsetPark t={t} />
        {/* a cyclist and a walker passing behind */}
        <Dancer i={5} x={-300 + (t - t0) * 260} y={PARK.feetY - 330} s={0.46} t={t} seed={130} face={FACE.smile} walking={(t - t0) * 9} gaze={{x: 0.6, y: 0}} shadow={false} />
        <Dancer i={13} x={1500 - (t - t0) * 70} y={PARK.feetY - 320} s={0.46} t={t} seed={131} face={FACE.smile} walking={(t - t0) * 6} gaze={{x: -0.6, y: 0}} shadow={false} />
      </Plane>
      <Plane cam={cam}>
        <Him x={hx} y={PARK.feetY} t={t} seed={3} face={face} closeEyes={hug > 0.8 ? 1 : 0} gaze={t < aparentar ? {x: lerp(0.5, -0.3, notice), y: lerp(0, 0.55, prog(t, incluso, aparentar))} : {x: 0.4, y: 0.1}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: lerp(3, 9, hug), headX: 12 * hug, handL: {x: -60 + fidget, y: -300}, handR: {x: 60 - fidget, y: -300}}} jacket={JACKET} rim={1.8} rimColor={Wm.sunset} lightSide={1} />
        <Her x={sx} y={PARK.feetY} t={t} seed={7} face={herFace} talk={talking(t, incluso, aparentar, 0.5)} closeEyes={hug > 0.8 ? 1 : 0} gaze={{x: -0.75, y: 0.1}} pose={{seat: 1, seatH: BENCH_SEAT, tilt: lerp(-4, -10, Math.max(notice, hug)), headX: -14 * hug, handL: hug > 0.05 ? {x: lerp(-96, -320, hug), y: lerp(-300, -540, hug)} : {x: lerp(-96, -250, hand), y: lerp(-300, -545, hand)}}} rim={1.8} rimColor={Wm.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — a bad day: rain, a worrying message, the desk, the contact */
export const S05street: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const sp = 105;
  const x = 160 + (t - t0) * sp;
  const cam = camKf(t, [
    [t0 - 0.3, C(0, 1230, 1.1)],
    [t1 + 0.3, C(0, 1150, 1.5)],
  ]);
  const camX = x + 160;
  return (
    <AbsoluteFill>
      <Plane cam={{...cam, x: camX}} blur={1}>
        <CityStreet t={t} dawn={0.08} />
        {[
          [4, 1500, -110, '#FF6A8A'],
          [9, -500, 90, '#5AB0FF'],
          [2, 2000, -80, '#FFD166'],
        ].map(([i, x0, v, c]) => {
          const px = (x0 as number) + (t - t0) * (v as number);
          return (
            <g key={i as number}>
              <Dancer i={i as number} x={px} y={STREET_Y - 120} s={0.72} t={t} seed={140 + (i as number)} face={FACE.neutral} walking={(t - t0) * 6 + (i as number)} gaze={{x: (v as number) > 0 ? 0.6 : -0.6, y: 0}} pose={{handR: {x: 60, y: -330}}} shadow={false} rim={1} rimColor="#9DB8FF" />
              <Umbrella x={px} y={STREET_Y - 120} s={0.72} c={c as string} t={t} i={i as number} />
            </g>
          );
        })}
      </Plane>
      <Plane cam={{...cam, x: camX}}>
        <Him x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'tired', {bags: 0.3}], [t0 + 1.5, 'tired', {bags: 0.4, lid: 0.3}]])} walking={(t - t0) * 5.2} gaze={{x: 0.2, y: 0.55}} pose={{tilt: 6, lean: 3, handL: {x: -80, y: -260}, handR: {x: 80, y: -260}}} wet={0.6} jacket={JACKET} rim={1.2} rimColor="#9DB8FF" lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(40,70,140,0.18)', mixBlendMode: 'multiply'}} />
      <Rain t={t} />
    </AbsoluteFill>
  );
};

export const S05news: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const read = prog(t, t0 + 0.2, t0 + 0.5);
  const head = prog(t, t0 + 1.6, t0 + 2.1);
  const cam = camKf(t, [
    [t0 - 0.3, C(ROOM.deskX + 230, 1250, 1.5)],
    [t1 + 0.3, C(ROOM.deskX + 260, 1220, 1.7)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={3} clock="18:20" lamp={0.6} monitor={0.9} day={0.25} />
        <Him x={ROOM.deskX + 360} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'tired', {bags: 0.3}], [t0 + 0.6, 'insecure', {browIn: 0.5, bags: 0.3}], [t0 + 1.8, 'tired', {bags: 0.4, lid: 0.35}]])} phone={read * (1 - head)} gaze={head > 0.5 ? {x: 0, y: 0.8} : {x: 0, y: 0.75}} pose={{seat: 1, seatH: ROOM.deskSeat, tilt: 6 + 8 * head, lean: 4 * head, ...(head > 0.05 ? {handL: {x: -90, y: lerp(-300, -470, head)}, handR: {x: 90, y: lerp(-300, -470, head)}} : {})}} rim={1.3} rimColor={N.cyan} lightSide={-1} shadow={false} />
      </Plane>
      <Banner top={180} k={prog(t, t0 + 0.25, t0 + 0.5) * (1 - prog(t, t0 + 1.5, t0 + 1.8))} app="Correo" title="Asunto: Resultado" body="Lamentamos informarte que…" glow={NIGHT.cyan} />
    </AbsoluteFill>
  );
};

/** Back outside in the rain: he looks for her contact. */
export const S05contact: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const phone = prog(t, t0 + 0.1, t0 + 0.5);
  const card = prog(t, t0 + 0.6, t0 + 1.0);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1300, 1.6)],
    [t0 + 1.0, C(540, 1330, 2.3)],
    [t1 + 0.3, C(540, 1240, 2.15)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={2}>
        <CityStreet t={t} dawn={0.08} />
      </Plane>
      <Plane cam={cam}>
        <Him x={540} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'tired', {bags: 0.4}], [t0 + 1.0, 'wistful', {bags: 0.35}], [t1 - 0.6, 'sad', {lid: 0.2, wet: 0.3}]])} phone={phone} gaze={{x: 0, y: 0.75}} pose={{tilt: 5}} wet={0.7} jacket={JACKET} rim={1.4} rimColor="#BFD3FF" lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(40,70,140,0.18)', mixBlendMode: 'multiply'}} />
      <Rain t={t} k={0.8} />
      {card > 0.01 && (
        <div style={{position: 'absolute', top: 240, left: 150, width: 700, opacity: card, transform: `translateY(${(1 - card) * 30}px)`, borderRadius: 40, padding: '30px 34px', background: 'rgba(16,14,40,0.88)', border: '3px solid rgba(201,182,255,0.5)', boxShadow: `0 0 40px ${BOND.lavender}66`, fontFamily: MONT, color: '#fff', display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{width: 110, height: 110, borderRadius: 55, background: `linear-gradient(160deg, ${Wm.pink}, ${BOND.lavender})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50}}>🤍</div>
          <div>
            <div style={{fontWeight: 900, fontSize: 40}}>Mi lugar seguro</div>
            <div style={{fontWeight: 700, fontSize: 26, color: '#BFB8E8', marginTop: 6}}>a 1004 km · en línea</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — a screen is not a hug: the video call */
export const S06: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(6).from;
  const pero = wordAt(6, 'pero');
  const reemplazar = wordAt(6, 'reemplazar');
  const abrazo = wordAt(6, 'abrazo.');
  const reach = prog(t, pero + 0.3, pero + 1.1);
  const mem = prog(t, reemplazar - 0.3, reemplazar + 0.4) * (1 - prog(t, abrazo + 0.4, abrazo + 1.1));
  const lg = laugh(t, t0 + 0.8, t0 + 2.6, 1) + laugh(t, t0 + 3.4, pero - 0.4, 0.7);
  const himFace = faceAt(t, [
    [t0, 'smile'],
    [t0 + 0.7, 'happy'],
    [pero, 'tender', {smile: 0.4}],
    [pero + 1.2, 'wistful', {smile: 0.2}],
    [abrazo + 0.8, 'tender', {smile: 0.3, wet: 0.25}],
  ]);
  const herFace = faceAt(t, [
    [t0, 'happy'],
    [pero, 'tender', {smile: 0.45}],
    [pero + 1.2, 'wistful', {smile: 0.25}],
  ]);
  const timer = 3121 + Math.floor((t - t0) * 31);
  const tm = `${Math.floor(timer / 60)}:${String(timer % 60).padStart(2, '0')}`;
  return (
    <AbsoluteFill style={{background: '#160E2A'}}>
      <AbsoluteFill style={{opacity: 1 - mem}}>
        <Band top={0} height={958}>
          <Plane cam={C(ROOM.x, 1080 + 480 / 1.6, 1.6)}>
            <HisRoom t={t} v={1} clock="23:41" lamp={0.8} monitor={0.1} warm={0.3} />
            <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={himFace} talk={lg + talking(t, t0 + 2.6, t0 + 3.4, 0.7)} phone={1 - reach} gaze={reach > 0.5 ? {x: 0, y: 0.6} : {x: 0, y: 0.5}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 4, bob: lg ? Math.abs(Math.sin(t * 11)) * 4 : 0, ...(reach > 0.05 ? {handR: {x: lerp(96, 120, reach), y: lerp(-404, -150, reach)}} : {})}} rim={1.5} rimColor={BOND.blue} lightSide={1} shadow={false} />
            <Blanket t={t} y={70} />
          </Plane>
        </Band>
        <Band top={962} height={958}>
          <Plane cam={C(300, 900, 1.6)}>
            <HerRoom t={t} />
            <Her x={300} y={HER_ROOM.feetY} t={t} seed={7} face={herFace} talk={lg * 1.1 + talking(t, t0 + 2.3, t0 + 3.3, 0.7)} phone={1 - reach} gaze={{x: 0, y: reach > 0.5 ? -0.6 : 0.5}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -4, bob: lg ? Math.abs(Math.sin(t * 11 + 1)) * 5 : 0, ...(reach > 0.05 ? {handL: {x: lerp(-96, -80, reach), y: lerp(-404, -760, reach)}} : {})}} rim={1.5} rimColor={BOND.rose} lightSide={-1} shadow={false} />
          </Plane>
          <NightTint k={0.55} />
        </Band>
        <Seam y={960} t={t} c={BOND.blue} />
        {/* call UI */}
        <Screen>
          {[0, 962].map((y, i) => (
            <g key={i} transform={`translate(60 ${y + 110})`}>
              <rect x={0} y={-36} width={210} height={58} rx={29} fill="rgba(12,10,34,0.7)" />
              <circle cx={30} cy={-7} r={10} fill="#21FD8A" opacity={0.6 + 0.4 * Math.sin(t * 4)} />
              <text x={52} y={4} fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={28} fill="#fff">{tm}</text>
            </g>
          ))}
          {/* two palms against the glass, almost touching across the seam */}
          {reach > 0.05 &&
            [0, 1].map((i) => (
              <g key={i} opacity={reach} transform={`translate(${540 + (i ? 26 : -26)} ${960 + (i ? 70 : -70) + (1 - reach) * (i ? 300 : -300)}) scale(${i ? 1 : 1} ${i ? -1 : 1})`}>
                <ellipse cx={0} cy={-40} rx={74} ry={92} fill="#FFF8EF" stroke={INK} strokeWidth={7} />
                {[-48, -18, 14, 44].map((fx, k) => <rect key={k} x={fx - 12} y={-180 + Math.abs(fx) * 0.5} width={26} height={90} rx={13} fill="#FFF8EF" stroke={INK} strokeWidth={6} />)}
              </g>
            ))}
          <circle cx={540} cy={960} r={60 + 20 * Math.sin(t * 3)} fill={BOND.lavender} opacity={0.35 * reach} filter="url(#blur14)" />
        </Screen>
      </AbsoluteFill>
      {mem > 0.01 && (
        <AbsoluteFill style={{opacity: mem, transform: `scale(${1.08 - 0.08 * mem})`}}>
          <Plane cam={C(560, 1180, 1.55)}>
            <SunsetPark t={t} />
            <Him x={470} y={PARK.feetY} t={t} seed={3} face={FACE.tender} closeEyes={1} gaze={{x: 0.7, y: 0}} pose={{tilt: 8, headX: 12, handR: {x: 240, y: -460}}} jacket={JACKET} rim={2} rimColor={Wm.sunset} lightSide={1} />
            <Her x={640} y={PARK.feetY} t={t} seed={7} face={FACE.tender} closeEyes={1} gaze={{x: -0.7, y: 0}} pose={{tilt: -9, headX: -12, handL: {x: -240, y: -440}}} rim={2} rimColor={Wm.gold} lightSide={-1} />
          </Plane>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(255,214,170,0.5) 100%)'}} />
        </AbsoluteFill>
      )}
      <Feature lines={[['UNA PANTALLA', '#fff'], ['NO REEMPLAZA', '#fff'], ['UN ABRAZO', KEY.hug]]} k={prog(t, abrazo - 0.1, abrazo + 0.4) * (1 - prog(t, sc(6).to - 0.3, sc(6).to + 0.1))} top={250} size={74} />
    </AbsoluteFill>
  );
};
