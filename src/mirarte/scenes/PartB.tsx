import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {AVENUE_Y, NeonAvenue} from '../../aquelnap/env/World';
import {CAFE2, CafeChair, CafeTable2, CafeWarm, HER_ROOM, HerRoom, PARK, SunsetPark} from '../../alasnoches/env/Rooms';
import {Band, talking} from '../../alasnoches/scenes/common';
import {CityStreet, STREET_Y, Sparkles} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {NightTint, Seam} from '../../km/scenes/PartA';
import {FRAG, FRAG_LINES, HURT, KEY, LOVE, MEET, SCENES, wordAt} from '../data/timeline';
import {HerNow, HerPast, HimNow, HimPast, NOW_JACKET} from '../components/Cast';
import {C, FACE, GoldenHug, HUG_CAM, Photo, Plane, Thought, camKf, cut, eyeAt, faceAt, lerp, prog} from './common';
import {FirstMeeting, MeetStreet, REUNION, S04bench, S04cafe, S04photo, S04rain} from './PartA';

const sc = (i: number) => SCENES[i - 1];
const HEAD = STREET_Y - 563;
const CAFE_HEAD = CAFE2.feetY - (CAFE2.seatH + 333);

/* ================================================================== 08 — the requested fragment (no narration) */
export const S08: React.FC<{t: number}> = ({t}) => {
  const {from, to} = FRAG;
  const memA = from + 3.1;
  const hugA = from + 6.6;
  const back = to - 1.0;
  const {hx, sx} = REUNION;
  const golden = prog(t, from + 0.5, memA);
  // a) both faces, camera creeping in, present lights turning gold
  const faces = t < memA + 0.2;
  // b) memories, each ~0.55 s, all moving
  const mems: [number, (tt: number) => React.ReactNode][] = [
    [memA, (tt) => <FirstMeeting t={tt - memA + sc(3).from + 0.6} t0={sc(3).from} />],
    [memA + 0.6, (tt) => <FirstMeeting t={tt - memA - 0.6 + sc(3).from + 4.1} t0={sc(3).from} />],
    [memA + 1.2, (tt) => <S04cafe t={tt - memA - 1.2 + 15.5} t0={15.3} t1={17.0} />],
    [memA + 1.8, (tt) => <S04rain t={tt - memA - 1.8 + 17.2} t0={17.0} t1={18.4} />],
    [memA + 2.4, (tt) => <S04photo t={tt - memA - 2.4 + 18.6} t0={18.4} t1={19.7} />],
    [memA + 3.0, (tt) => <S04bench t={tt - memA - 3.0 + 20.4} t0={19.7} t1={21.0} />],
  ];
  const hug = prog(t, hugA - 0.2, hugA + 0.3);
  const orbit = prog(t, hugA, back);
  const toNow = prog(t, back - 0.35, back + 0.35);
  return (
    <AbsoluteFill>
      {faces && (
        <AbsoluteFill>
          <Plane cam={camKf(t, [[from - 0.3, C((hx + sx) / 2, HEAD + 40, 2.0)], [memA, C((hx + sx) / 2, HEAD + 20, 2.45)]])} blur={10}>
            <MeetStreet t={t} t0={from} slow={0.8} />
          </Plane>
          <AbsoluteFill style={{background: `rgba(255,190,110,${0.3 * golden})`, mixBlendMode: 'soft-light'}} />
          <Plane cam={camKf(t, [[from - 0.3, C((hx + sx) / 2, HEAD + 40, 2.0)], [memA, C((hx + sx) / 2, HEAD + 20, 2.45)]])}>
            <HimNow x={hx} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[from, 'tender', {smile: 0.35}], [from + 1.5, 'tender', {smile: 0.45, wet: 0.2}]])} gaze={{x: 0.85, y: 0}} pose={{tilt: 4}} jacket={NOW_JACKET} rim={2.4} rimColor={lerp(0, 1, golden) > 0.5 ? MEET.gold : MEET.orange} lightSide={1} />
            <HerNow x={sx} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[from, 'tender', {smile: 0.25}], [from + 1.8, 'wistful', {smile: 0.2, wet: 0.2}]])} gaze={{x: -0.85, y: t > from + 2.2 && t < from + 2.6 ? 0.3 : 0}} pose={{tilt: -4}} rim={2.4} rimColor={MEET.magenta} lightSide={-1} />
          </Plane>
        </AbsoluteFill>
      )}
      {mems.map(([a, node], i) => {
        const b = a + 0.6;
        if (t < a - 0.1 || t > b + 0.1) return null;
        const k = prog(t, a - 0.1, a + 0.08) * (1 - prog(t, b - 0.02, b + 0.1));
        return (
          <AbsoluteFill key={i} style={{opacity: k}}>
            {node(t)}
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(255,210,150,0.45) 100%)'}} />
          </AbsoluteFill>
        );
      })}
      {t > hugA - 0.3 && (
        <AbsoluteFill style={{opacity: prog(t, hugA - 0.3, hugA) * (1 - toNow)}}>
          <GoldenHug t={t} hug={0.4 + 0.6 * hug} cam={C(HUG_CAM.x + Math.sin(orbit * Math.PI) * 120 - 60, HUG_CAM.y, HUG_CAM.zoom * (1 + 0.12 * orbit))} />
        </AbsoluteFill>
      )}
      {toNow > 0 && (
        <AbsoluteFill style={{opacity: toNow}}>
          <Plane cam={C((hx + sx) / 2, 1190, 1.45)} blur={6}>
            <MeetStreet t={t} t0={from} />
          </Plane>
          <Plane cam={C((hx + sx) / 2, 1190, 1.45)}>
            <HimNow x={hx} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[back, 'tender', {smile: 0.3}]])} gaze={{x: 0.85, y: 0}} jacket={NOW_JACKET} rim={2.2} rimColor={MEET.orange} lightSide={1} />
            <HerNow x={sx} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[back, 'wistful', {smile: 0.2}]])} gaze={{x: -0.85, y: 0}} rim={2.2} rimColor={MEET.magenta} lightSide={-1} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** Lyrics of the requested fragment (elegant white with gold details), lower third, away from the eyes. */
export const FragmentLyrics: React.FC<{t: number}> = ({t}) => {
  if (t < FRAG.from || t > FRAG.to + 0.2) return null;
  const out = 1 - prog(t, FRAG.to - 0.4, FRAG.to + 0.1);
  const i = FRAG_LINES.reduce((a, l, k) => (t >= l.at - 0.15 ? k : a), -1);
  if (i < 0) return null;
  const l = FRAG_LINES[i];
  const nextAt = FRAG_LINES[i + 1]?.at ?? FRAG.to;
  const k = prog(t, l.at - 0.15, l.at + 0.45) * (1 - prog(t, nextAt - 0.3, nextAt - 0.05)) * out;
  return (
    <div style={{position: 'absolute', top: 1440, left: 70, right: 150, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 14}px)`, filter: `blur(${(1 - k) * 5}px)`}}>
      <div style={{height: 2, width: 220 * k, margin: '0 auto 18px', background: 'linear-gradient(90deg, rgba(255,214,140,0), #FFD68C, rgba(255,214,140,0))'}} />
      <div style={{fontFamily: MONT, fontStyle: 'italic', fontWeight: 800, fontSize: 70, letterSpacing: 1, color: l.gold ? '#FFE3A8' : '#FFFFFF', WebkitTextStroke: '8px rgba(26,12,40,0.9)', paintOrder: 'stroke fill', textShadow: '0 5px 0 rgba(26,12,40,0.9), 0 0 34px rgba(255,200,120,0.55)'}}>{l.text}</div>
      <div style={{fontFamily: MONT, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: '#FFD68C', marginTop: 14, opacity: 0.85}}>✦</div>
    </div>
  );
};

/* ================================================================== 09 — he feels like that boy again */
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const instante = wordAt(9, 'instante,');
  const chico = wordAt(9, 'chico');
  const primera = wordAt(9, 'primera');
  const {hx, sx} = REUNION;
  const ghost = prog(t, instante - 0.2, instante + 0.5) * (1 - prog(t, chico - 0.5, chico - 0.2));
  const past = t >= chico - 0.25 && t < primera - 0.1;
  const step = prog(t, primera + 0.3, sc(9).to);
  const hxx = hx + step * 120;
  const shots: [number, ReturnType<typeof C>][] = [
    [t0 - 0.3, C(hx + 20, HEAD + 30, 2.6)],
    [primera - 0.1, C(hx + 40, HEAD + 30, 2.5)],
    [primera + 0.4, C((hx + sx) / 2 + 40, 1190, 1.45)],
  ];
  const cam = cut(t, shots, 0.03);
  const smile = faceAt(t, [[t0, 'tender', {smile: 0.35}], [instante + 0.5, 'smile', {smile: 0.6, blush: 0.8}], [primera + 0.4, 'smile', {smile: 0.5}]]);
  return (
    <AbsoluteFill>
      {!past && (
        <AbsoluteFill>
          <Plane cam={cam} blur={cam.zoom > 2 ? 8 : 3}>
            <MeetStreet t={t} t0={t0} slow={0.5} />
          </Plane>
          <Plane cam={cam}>
            <g opacity={0.55 * ghost}>
              <HimPast x={hx - 18} y={STREET_Y - 6} t={t} seed={3} face={smile} gaze={{x: 0.85, y: 0}} rim={2.4} rimColor={LOVE.gold} lightSide={1} shadow={false} />
            </g>
            <HimNow x={hxx} y={STREET_Y} t={t} seed={3} face={smile} walking={step > 0.02 && step < 0.98 ? (t - t0) * 4.5 : undefined} gaze={{x: 0.85, y: 0}} jacket={NOW_JACKET} rim={2.2} rimColor={MEET.orange} lightSide={1} />
            <HerNow x={sx} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[t0, 'wistful', {smile: 0.2}], [primera + 0.5, 'tender', {smile: 0.3}]])} gaze={{x: -0.85, y: 0}} rim={2.2} rimColor={MEET.magenta} lightSide={-1} />
          </Plane>
        </AbsoluteFill>
      )}
      {past && (
        <AbsoluteFill>
          <Plane cam={C(400 + 20, PARK.feetY + 130 - 563 + 30, 2.6)}>
            <SunsetPark t={t} />
            <HimPast x={400} y={PARK.feetY + 130} t={t} seed={3} face={smile} gaze={{x: 0.7, y: 0}} rim={1.8} rimColor={LOVE.sunset} lightSide={1} />
            <HerPast x={620} y={PARK.feetY + 130} t={t} seed={7} face={FACE.happy} gaze={{x: -0.7, y: 0}} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
          </Plane>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(255,210,150,0.45) 100%)'}} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — a second chance: walking, then the café */
export const CafeNight: React.FC<{t: number; hisHand: number; herHand: number; warmHim?: number; cool?: number; herFace: ReturnType<typeof faceAt>; hisFace: ReturnType<typeof faceAt>; hisGaze?: {x: number; y: number}; herGaze?: {x: number; y: number}; herTilt?: number; talk?: number}> = ({t, hisHand, herHand, warmHim = 0.5, cool = 0, herFace, hisFace, hisGaze = {x: 0.85, y: 0}, herGaze = {x: -0.85, y: 0}, herTilt = -5, talk = 0}) => (
  <g>
    <CafeWarm t={t} warm={0.45} />
    <CafeChair x={CAFE2.himX} warm={0.4} />
    <CafeChair x={CAFE2.herX} warm={0.4} />
    <HerNow x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={herFace} gaze={herGaze} pose={{seat: 1, seatH: CAFE2.seatH, tilt: herTilt, handL: {x: lerp(-95, -230, herHand), y: lerp(-290, -305, herHand)}}} rim={1.8} rimColor={cool > 0.5 ? HURT.lavender : MEET.magenta} lightSide={-1} />
    <HimNow x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={hisFace} talk={talk} gaze={hisGaze} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4, lean: 3 * hisHand, handR: {x: lerp(95, 250, hisHand), y: lerp(-290, -305, hisHand)}}} jacket={NOW_JACKET} rim={1.4 + warmHim} rimColor={MEET.gold} lightSide={1} />
    <CafeTable2 t={t} warm={0.5} steam={0} />
    {[430, 660].map((x, i) => [0, 1].map((k) => <circle key={`${i}${k}`} cx={x + Math.sin(t * 2 + k + i) * 12} cy={1560 - ((t * 50 + k * 50) % 110)} r={14 + k * 6} fill="#fff" opacity={0.16} filter="url(#blur8)" />))}
  </g>
);

export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const quiso = wordAt(10, 'quería', 1);
  const demostrarle = wordAt(10, 'demostrarle');
  const sit = quiso - 0.3;
  const hand = prog(t, demostrarle, demostrarle + 0.8);
  const x = 150 + (t - t0) * 120;
  if (t < sit) {
    return (
      <AbsoluteFill>
        <Plane cam={{x: x + 130, y: 1220, zoom: 1.35}}>
          <CityStreet t={t} dawn={0.3} />
          <HimNow x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.4}], [t0 + 1.2, 'happy']])} talk={talking(t, t0 + 0.2, sit, 0.7)} walking={(t - t0) * 5.4} gaze={{x: 0.7, y: 0}} pose={{handL: {x: -110, y: -330 + Math.sin(t * 5) * 30}}} jacket={NOW_JACKET} rim={1.8} rimColor={MEET.orange} />
          <HerNow x={x + 220} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[t0, 'neutral', {smile: 0.2}], [t0 + 1.0, 'smile', {smile: 0.4}]])} walking={(t - t0) * 5.4 + 0.3} gaze={{x: -0.6, y: 0.1}} rim={1.8} rimColor={MEET.magenta} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[sit - 0.3, C(545, 1290, 1.35)], [demostrarle, C(500, 1290, 1.55)], [sc(10).to + 0.3, C(470, CAFE_HEAD + 60, 2.1)]])}>
        <CafeNight t={t} hisHand={hand} herHand={0} warmHim={0.4 + 0.6 * hand} herFace={faceAt(t, [[sit, 'smile', {smile: 0.35}]])} hisFace={faceAt(t, [[sit, 'smile', {smile: 0.5}], [demostrarle + 0.4, 'hope', {smile: 0.4}]])} talk={talking(t, sit + 0.3, sc(10).to - 0.2, 0.6)} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 30% 45%, rgba(255,200,120,${0.25 * hand}), rgba(0,0,0,0) 55%)`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — but she was afraid */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const miedo = wordAt(11, 'miedo.');
  const fade = prog(t, t0, miedo + 0.6);
  const eye = eyeAt(CAFE2.herX, CAFE2.feetY, -1, CAFE2.seatH);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(CAFE2.herX - 20, CAFE_HEAD + 30, 2.5)], [sc(11).to + 0.3, C(eye.x, eye.y + 30, 3.6)]])}>
        <CafeNight t={t} hisHand={1} herHand={0.1 * Math.sin(t * 3) + 0.1} cool={fade} herFace={faceAt(t, [[t0, 'smile', {smile: 0.35}], [t0 + 0.7, 'wistful', {smile: 0.1}], [miedo + 0.2, 'insecure', {smile: 0, browIn: 0.5}]])} hisFace={faceAt(t, [[t0, 'hope', {smile: 0.4}]])} herGaze={t < t0 + 0.6 ? {x: -0.85, y: 0} : {x: -0.6, y: 0.75}} herTilt={-5 - 4 * fade} />
      </Plane>
      <AbsoluteFill style={{background: `rgba(110,90,200,${0.28 * fade})`, mixBlendMode: 'multiply'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 12 — two people, two memories */
export const S12: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(12).from;
  const ella = wordAt(12, 'ella');
  const llorado = wordAt(12, 'llorado.');
  const merge = prog(t, llorado + 0.5, sc(12).to + 0.2);
  const his: [number, (tt: number) => React.ReactNode][] = [
    [t0, (tt) => <FirstMeeting t={tt - t0 + 13.4} t0={sc(3).from} />],
    [t0 + 2.0, (tt) => <S04cafe t={tt - t0 - 2.0 + 15.6} t0={15.3} t1={17.0} />],
    [t0 + 4.0, (tt) => <GoldenHug t={tt} />],
  ];
  return (
    <AbsoluteFill style={{background: '#120C28'}}>
      <Band top={0} height={958}>
        {his.map(([a, node], i) => {
          const b = his[i + 1]?.[0] ?? sc(12).to + 1;
          if (t < a - 0.2 || t > b + 0.2) return null;
          return (
            <AbsoluteFill key={i} style={{opacity: prog(t, a - 0.2, a + 0.1) * (1 - prog(t, b - 0.1, b + 0.2)), transform: 'translateY(-300px)'}}>
              {node(t)}
            </AbsoluteFill>
          );
        })}
        <AbsoluteFill style={{background: 'rgba(255,190,110,0.12)', mixBlendMode: 'soft-light'}} />
      </Band>
      <Band top={962} height={958}>
        <Plane cam={camKf(t, [[t0 - 0.3, C(300, 900, 1.5)], [llorado, C(300, 1000, 2.1)]])}>
          <HerRoom t={t} />
          <HerPast x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'wistful'], [ella, 'sad', {lid: 0.2}], [llorado - 0.5, 'cry', {tear: 0.2}], [llorado + 0.6, 'cry', {tear: 0.75}]])} phone={1 - prog(t, ella, ella + 0.6)} gaze={t < ella ? {x: 0, y: 0.7} : {x: 0.3, y: 0.4}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -8}} rim={1.4} rimColor={HURT.lavender} lightSide={-1} shadow={false} />
        </Plane>
        <NightTint k={0.85} />
        <AbsoluteFill style={{background: 'rgba(90,110,170,0.25)', mixBlendMode: 'multiply'}} />
      </Band>
      <Seam y={960} t={t} c={HURT.lavender} />
      <div style={{position: 'absolute', top: 60, left: 60, fontFamily: MONT, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: '#FFE3A8', opacity: 0.85}}>LO QUE ÉL RECUERDA</div>
      <div style={{position: 'absolute', top: 1022, left: 60, fontFamily: MONT, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: HURT.lavender, opacity: 0.9}}>LO QUE ELLA RECUERDA</div>
      {merge > 0 && (
        <AbsoluteFill style={{opacity: merge}}>
          <Plane cam={C(545, 1290, 1.4)}>
            <CafeNight t={t} hisHand={1} herHand={0.15} cool={1} herFace={faceAt(t, [[t0, 'insecure', {smile: 0}]])} hisFace={faceAt(t, [[t0, 'hope', {smile: 0.3}]])} herGaze={{x: -0.6, y: 0.7}} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 13 — the problem with second chances (two imaginations) */
export const S13: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(13).from;
  const problema = wordAt(13, 'problema');
  const segundas = wordAt(13, 'segundas');
  const hisK = prog(t, t0 + 0.4, t0 + 0.8) * (1 - prog(t, segundas - 0.3, segundas));
  const herK = prog(t, segundas - 0.3, segundas + 0.1) * (1 - prog(t, sc(13).to - 0.4, sc(13).to));
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(545, 1330, 1.3)], [sc(13).to + 0.3, C(545, 1400, 1.55)]])}>
        <CafeNight t={t} hisHand={1} herHand={0.15} cool={1} herFace={faceAt(t, [[t0, 'insecure'], [segundas, 'sad', {lid: 0.2}]])} hisFace={faceAt(t, [[t0, 'hope', {smile: 0.4}], [problema, 'tender', {smile: 0.45}]])} talk={talking(t, t0 + 0.2, problema, 0.6)} herGaze={{x: -0.5, y: 0.6}} />
      </Plane>
      <Thought k={hisK} x={330} y={520} r={250} tint="rgba(255,214,150,0.75)">
        <AbsoluteFill style={{transform: 'translateY(-180px)'}}>
          <FirstMeeting t={t - t0 + 13.2} t0={sc(3).from} hold={1} />
        </AbsoluteFill>
      </Thought>
      <Thought k={herK} x={750} y={520} r={250} tint="rgba(170,160,230,0.75)">
        <AbsoluteFill style={{transform: 'translateY(-160px)'}}>
          <Plane cam={C(300, 1040, 1.55)}>
            <HerRoom t={t} />
            <HerNow x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'sad', {lid: 0.3, wet: 0.4}]])} gaze={{x: 0.2, y: 0.5}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -10}} rim={1.4} rimColor={HURT.lavender} lightSide={-1} shadow={false} />
          </Plane>
          <NightTint k={0.9} />
        </AbsoluteFill>
      </Thought>
    </AbsoluteFill>
  );
};

/* ================================================================== 14 — love and trust: two hands on the table */
const HandsOnTable: React.FC<{t: number; his: number; her: number; twitch: number}> = ({t, his, her, twitch}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <defs>
      <linearGradient id="hot-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6E4024" />
        <stop offset="1" stopColor="#3E2010" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#hot-wood)" />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M 0 ${120 + i * 140} Q 540 ${100 + i * 140 + Math.sin(i) * 30} 1080 ${130 + i * 140}`} stroke="#2A1408" strokeWidth={3} opacity={0.35} fill="none" />)}
    <circle cx={880} cy={420} r={130} fill="#F6EEDF" stroke={INK} strokeWidth={8} />
    <circle cx={880} cy={420} r={90} fill="#6A3A20" />
    {[0, 1, 2].map((k) => <circle key={k} cx={880 + Math.sin(t * 2 + k) * 20} cy={300 - ((t * 50 + k * 40) % 120)} r={20 + k * 8} fill="#fff" opacity={0.16} filter="url(#blur8)" />)}
    <ellipse cx={540} cy={1000} rx={500} ry={300} fill="#FFC27A" opacity={0.12} />
    <g transform="translate(540 1020) scale(1.5) translate(-540 -1020)">
    {/* his hand (dark-blue sleeve) from the left */}
    <g transform={`translate(${lerp(-40, 380, his)} 1020)`}>
      <rect x={-500} y={-70} width={430} height={140} rx={50} fill={NOW_JACKET.color} stroke={INK} strokeWidth={9} />
      <ellipse cx={0} cy={0} rx={95} ry={80} fill="#FFF8EF" stroke={INK} strokeWidth={9} />
      {[-48, -16, 16, 48].map((y, k) => <rect key={k} x={70} y={y - 15} width={70 - Math.abs(y) * 0.25} height={30} rx={15} fill="#FFF8EF" stroke={INK} strokeWidth={7} />)}
      <rect x={-10} y={-100} width={60} height={30} rx={15} fill="#FFF8EF" stroke={INK} strokeWidth={7} transform="rotate(-30)" />
    </g>
    {/* her hand (lavender sleeve) from the right */}
    <g transform={`translate(${lerp(1120, 760, her)} 1030) scale(-1 1)`}>
      <rect x={-500} y={-70} width={430} height={140} rx={50} fill="#C9B6FF" stroke={INK} strokeWidth={9} />
      <ellipse cx={0} cy={0} rx={90} ry={76} fill="#FFF8EF" stroke={INK} strokeWidth={9} />
      {[-46, -15, 15, 46].map((y, k) => (
        <rect key={k} x={66} y={y - 14} width={(64 - Math.abs(y) * 0.25) * (1 - 0.35 * twitch * (k % 2 ? Math.abs(Math.sin(t * 6 + k)) : 1))} height={28} rx={14} fill="#FFF8EF" stroke={INK} strokeWidth={7} />
      ))}
    </g>
    </g>
    <circle cx={lerp(380, 760, 0.5) + 30} cy={1025} r={60} fill="#FFF1D6" opacity={0.25 * Math.max(0, his - 0.5) * Math.max(0, her - 0.2)} filter="url(#blur14)" />
  </svg>
);

export const S14: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(14).from;
  const mientras = wordAt(14, 'mientras');
  const miedo = wordAt(14, 'miedo');
  const dano = wordAt(14, 'daño.');
  const faceCut = miedo - 0.1;
  const back = dano - 0.6;
  const his = t < back ? lerp(0.45, 0.95, prog(t, t0, mientras)) : lerp(0.95, 0.35, prog(t, back + 0.4, sc(14).to));
  const her = lerp(0.1, 0.55, prog(t, t0 + 1.2, mientras + 0.3)) * (1 - 0.35 * prog(t, mientras + 0.5, miedo));
  const twitch = prog(t, mientras, mientras + 0.6);
  if (t >= faceCut && t < back) {
    const herShot = t < faceCut + 0.9;
    return (
      <AbsoluteFill>
        <Plane cam={herShot ? C(CAFE2.herX - 20, CAFE_HEAD + 20, 2.7) : C(CAFE2.himX + 20, CAFE_HEAD + 20, 2.7)}>
          <CafeNight t={t} hisHand={0.9} herHand={0.35} cool={1} herFace={faceAt(t, [[faceCut, 'insecure'], [faceCut + 0.3, 'tender', {smile: 0.15, wet: 0.35, browIn: 0.4}]])} hisFace={faceAt(t, [[faceCut, 'hope', {smile: 0.3}], [faceCut + 1.1, 'tender', {smile: 0.25}]])} herGaze={{x: -0.85, y: -0.05}} hisGaze={{x: 0.85, y: 0}} />
        </Plane>
        <AbsoluteFill style={{background: herShot ? 'rgba(120,110,210,0.22)' : 'rgba(255,190,110,0.18)', mixBlendMode: herShot ? 'multiply' : 'soft-light'}} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <HandsOnTable t={t} his={his} her={her} twitch={twitch} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 40%, rgba(10,6,25,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 15 — love intact, trust not the same */
export const S15: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(15).from;
  const pero = wordAt(15, 'pero');
  const confianza = wordAt(15, 'confianza');
  const photoK = prog(t, pero - 0.2, pero + 0.2) * (1 - prog(t, confianza - 0.1, confianza + 0.2));
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(545, CAFE_HEAD + 60, 1.9)], [sc(15).to + 0.3, C(545, CAFE_HEAD + 50, 2.15)]])}>
        <CafeNight t={t} hisHand={0.3} herHand={0.2} cool={1} warmHim={0.8} herFace={faceAt(t, [[t0, 'wistful', {smile: 0.2, wet: 0.3}], [confianza, 'tender', {smile: 0.15, browIn: 0.35, wet: 0.35}]])} hisFace={faceAt(t, [[t0, 'tender', {smile: 0.25}], [confianza, 'wistful', {smile: 0.2, wet: 0.2}]])} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(255,190,110,0.16) 0%, rgba(255,190,110,0) 45%, rgba(120,110,220,0) 55%, rgba(120,110,220,0.2) 100%)'}} />
      {photoK > 0.01 && (
        <AbsoluteFill style={{opacity: photoK, background: 'rgba(30,16,10,0.55)'}}>
          <Photo k={1} x={540} y={880} w={560} rot={-5} sepia={0.35} crease={1}>
            <GoldenHug t={t} />
          </Photo>
        </AbsoluteFill>
      )}
      <Feature lines={[['EL AMOR PUEDE', '#fff'], ['SEGUIR INTACTO…', KEY.love]]} k={prog(t, t0 + 0.6, t0 + 1.1) * (1 - prog(t, pero - 0.3, pero))} top={240} size={70} />
      <Feature lines={[['PERO LA CONFIANZA', KEY.trust], ['YA NO ES LA MISMA', '#fff']]} k={prog(t, confianza - 0.1, confianza + 0.4)} top={240} size={66} />
    </AbsoluteFill>
  );
};

/* ================================================================== 16 — open ending at the crossroads */
export const S16: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(16).from;
  const vida = wordAt(16, 'vida');
  const frente = wordAt(16, 'frente');
  const alguna = wordAt(16, 'alguna');
  const todo = wordAt(16, 'todo…');
  const stop = vida - 0.2;
  const x = t < stop ? 200 + (t - t0) * 120 : 200 + (stop - t0) * 120;
  const leave = Math.max(0, t - (frente + 0.2));
  const halt = alguna + 0.1;
  const sxBase = x + 230;
  const sx = t < halt ? sxBase + leave * 180 : sxBase + (halt - (frente + 0.2)) * 180;
  const turn = prog(t, alguna + 0.3, todo);
  const cam = camKf(t, [
    [t0 - 0.3, C(x + 130, 1220, 1.3)],
    [stop, C(x + 160, 1200, 1.35)],
    [frente + 0.4, C(x + 260, 1220, 1.2)],
    [sc(16).to + 0.3, C(x + 280, 1160, 1.05)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <NeonAvenue t={t} />
        {/* crosswalk */}
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={x + 120 + i * 70} y={AVENUE_Y + 20} width={40} height={120} fill="#FFFFFF" opacity={0.35} transform={`skewX(-20)`} />)}
        <HimNow x={x} y={AVENUE_Y} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.3}], [stop + 0.3, 'tender', {smile: 0.3}], [frente + 0.5, 'wistful', {smile: 0.15}], [todo, 'hope', {smile: 0.25, wide: 0.3}]])} walking={t < stop ? (t - t0) * 5 : undefined} gaze={{x: 0.85, y: turn > 0.6 ? -0.1 : 0.1}} jacket={NOW_JACKET} rim={1.8} rimColor={MEET.orange} />
        <HerNow x={sx} y={AVENUE_Y} t={t} seed={7} face={faceAt(t, [[t0, 'smile', {smile: 0.25}], [stop + 0.3, 'tender', {smile: 0.3}], [alguna + 0.4, 'wistful', {smile: 0.15}]])} back={leave > 0.4 && turn < 0.5} walking={t < stop ? (t - t0) * 5 + 0.3 : leave > 0.05 && t < halt ? (t - t0) * 5 : undefined} gaze={{x: -0.85, y: 0}} rim={1.8} rimColor={MEET.magenta} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 17 — final question */
export const S17: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(17).from;
  const s16 = sc(16);
  const vida = wordAt(16, 'vida');
  const frente = wordAt(16, 'frente');
  const alguna = wordAt(16, 'alguna');
  const stop = vida - 0.2;
  const x = 200 + (stop - s16.from) * 120;
  const sx = x + 230 + (alguna + 0.1 - (frente + 0.2)) * 180;
  const up = prog(t, t0, sc(17).to);
  return (
    <AbsoluteFill>
      <Plane cam={C((x + sx) / 2, lerp(1150, 900, up), lerp(1.05, 0.7, up))}>
        <NeonAvenue t={t} />
        <HimNow x={x} y={AVENUE_Y} t={t} seed={3} face={faceAt(t, [[t0, 'hope', {smile: 0.25}]])} gaze={{x: 0.85, y: -0.1}} jacket={NOW_JACKET} rim={1.8} rimColor={MEET.orange} />
        <HerNow x={sx} y={AVENUE_Y} t={t} seed={7} face={faceAt(t, [[t0, 'wistful', {smile: 0.15}]])} gaze={{x: -0.85, y: 0}} rim={1.8} rimColor={MEET.magenta} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(14,10,40,${0.6 * up}) 0%, rgba(14,10,40,${0.2 * up}) 60%, rgba(14,10,40,0) 100%)`}} />
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={16} colors={['#FFFFFF', MEET.gold, MEET.magenta]} />
      </Plane>
    </AbsoluteFill>
  );
};

export const FinalQuestion: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(17).from;
  if (t < t0 - 0.1) return null;
  const v = wordAt(17, '¿volverías');
  const o = wordAt(17, 'o');
  const L = (at: number) => prog(t, at - 0.1, at + 0.45);
  const st = {WebkitTextStroke: '10px #140A2A', paintOrder: 'stroke fill'} as const;
  return (
    <>
      <div style={{position: 'absolute', top: 520, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
        <div style={{fontSize: 82, lineHeight: 1.1, color: '#fff', ...st, textShadow: `0 7px 0 #140A2A, 0 0 30px ${KEY.back}`, opacity: L(v), transform: `translateY(${(1 - L(v)) * 18}px)`}}>
          ¿VOLVERÍAS A <span style={{color: KEY.back}}>INTENTARLO?</span>
        </div>
        <div style={{fontSize: 60, lineHeight: 1.12, marginTop: 30, color: '#fff', ...st, textShadow: `0 7px 0 #140A2A, 0 0 30px ${KEY.mem}`, opacity: L(o), transform: `translateY(${(1 - L(o)) * 18}px)`}}>
          ¿O TE QUEDARÍAS CON LOS <span style={{color: KEY.mem}}>RECUERDOS?</span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 250, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, opacity: L(o + 1.6)}}>
        <div style={{fontWeight: 900, fontSize: 48, letterSpacing: 8, color: '#fff', textShadow: '0 4px 16px rgba(10,4,40,0.95)'}}>LO QUE FUIMOS</div>
        <div style={{fontWeight: 800, fontSize: 30, color: MEET.gold, marginTop: 4, textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>@terecordehoy</div>
      </div>
    </>
  );
};

