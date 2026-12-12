import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {FACE, faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {Glow, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {HisRoom, ROOM} from '../../alasnoches/env/Rooms';
import {FPS, FREE, KEY, PARTY, ROMANCE, SCENES, SONG, wordAt} from '../data/timeline';
import {Dancer, Ex, Him} from '../components/Cast';
import {CityStreet, STREET_Y, Sparkles} from '../env/Club';
import {Feature, HEAD, S05car, S05concert} from './PartA';
import {S10view, S11} from './PartB';

const P = PARTY;
const R = ROMANCE;
const sc = (i: number) => SCENES[i - 1];
const JACKET = {k: 1, color: '#2B6CFF', shade: '#1E4FC4'};
const SEATED_HEAD = ROOM.feetY - (ROOM.bedSeat + 214 + 119);

/* ================================================================== 12 — back home at dawn: freedom or distraction? */
export const S12: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(12).from;
  const posib = wordAt(12, 'posibilidad');
  const distr = wordAt(12, 'distracciones');
  const evitar = wordAt(12, 'evitar');
  const lastimo = wordAt(12, 'lastimó.');
  const enter = t0 + 0.15;
  const drop = posib - 0.15; // leaves phone + keys on the nightstand
  const sit0 = posib + 0.75;
  const sit = prog(t, sit0, sit0 + 0.6);
  const xIn = 1700;
  const xStand = 1140;
  const xSeat = 940;
  const x = t < drop ? lerp(xIn, xStand, prog(t, enter, drop)) : lerp(xStand, xSeat, prog(t, drop + 0.55, sit0));
  const walking = (t > enter && t < drop - 0.05) || (t > drop + 0.55 && t < sit0) ? (t - t0) * 6.2 : undefined;
  const reach = prog(t, drop - 0.1, drop + 0.2) * (1 - prog(t, drop + 0.35, drop + 0.6));
  const onStand = prog(t, drop + 0.15, drop + 0.3);
  const ghost = prog(t, evitar, lastimo) * (1 - prog(t, lastimo + 0.9, sc(12).to + 0.3));
  const cam = camKf(t, [
    [t0 - 0.3, C(1320, 1150, 1.0)],
    [drop, C(1150, 1150, 1.08)],
    [sit0 + 0.5, C(860, 1120, 1.12)],
    [distr + 0.6, C(800, SEATED_HEAD + 80 / 1.6, 1.6)],
    [sc(12).to + 0.3, C(820, SEATED_HEAD + 70 / 1.95, 1.95)],
  ]);
  const face = faceAt(t, [
    [t0, 'smile', {smile: 0.35, bags: 0.3}],
    [drop, 'tired', {bags: 0.4, smile: 0.1}],
    [sit0 + 0.4, 'wistful', {bags: 0.4}],
    [distr, 'wistful', {bags: 0.4, lid: 0.25}],
    [evitar, 'tired', {bags: 0.45, lid: 0.3}],
    [lastimo, 'sad', {bags: 0.45, wet: 0.3}],
  ]);
  const gaze = t < sit0 ? {x: -0.5, y: 0.1} : t < distr ? {x: -0.85, y: -0.25} : t < evitar ? {x: -0.4, y: 0.5} : {x: -0.85, y: -0.2};
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} day={0} v={1} clock="4:12" lamp={0.35} monitor={0} door={prog(t, t0 - 0.2, enter + 0.3)} doorLight={0.25 * (1 - prog(t, drop, drop + 1))} />
        {/* his own ghost memory reflected in the window glass */}
        <g opacity={0.42 * ghost}>
          <Glow x={620} y={900} r={200} c={R.orange} o={0.6} />
          <Ex x={620} y={1150} s={0.5} t={t} seed={7} back walking={(t - evitar) * 5} rim={2} rimColor={R.yellow} shadow={false} />
        </g>
        <Him x={x} y={ROOM.feetY} t={t} seed={3} face={face} walking={walking} gaze={gaze} pose={{seat: sit, seatH: ROOM.bedSeat, tilt: t > sit0 ? -5 : 2, lean: t > sit0 ? -2 : 0, handR: {x: lerp(96, 200, reach), y: lerp(-274, -150 - (ROOM.feetY - 1430) * 0.1, reach)}}} jacket={JACKET} rim={1.5} rimColor={P.cyan} lightSide={-1} />
        {/* phone + keys left on the nightstand */}
        <g opacity={onStand} transform="translate(1180 1432)">
          <rect x={-40} y={-12} width={80} height={14} rx={5} fill="#0B0D14" stroke={INK} strokeWidth={4} />
          <circle cx={70} cy={-6} r={14} fill="none" stroke="#E8C870" strokeWidth={5} />
          <rect x={80} y={-10} width={36} height={10} rx={3} fill="#E8C870" stroke={INK} strokeWidth={3} />
        </g>
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 13 — dawn walk: he stopped chasing it */
export const S13: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(13).from;
  const amor = wordAt(13, 'amor.');
  const algunas = wordAt(13, 'algunas');
  const persig = wordAt(13, 'perseguirlo');
  const natural = wordAt(13, 'naturalmente.');
  const sp = 120;
  const x = 200 + (t - t0) * sp;
  const dawn = lerp(0.35, 1, prog(t, t0, natural));
  const cam = camKf(t, [
    [t0 - 0.3, C(0, 1240, 1.1)],
    [algunas, C(0, HEAD(STREET_Y) + 120 / 1.7, 1.7)],
    [persig + 0.8, C(0, HEAD(STREET_Y) + 120 / 1.85, 1.85)],
    [sc(13).to + 0.3, C(0, 1220, 1.15)],
  ]);
  const face = faceAt(t, [
    [t0, 'neutral'],
    [t0 + 1.5, 'wistful', {lid: 0.15}],
    [amor, 'neutral', {smile: 0.1}],
    [persig, 'smile', {smile: 0.25}],
    [natural, 'smile', {smile: 0.5}],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={{...cam, x: x + 60}} blur={Math.max(0, (cam.zoom - 1.4) * 3)}>
        <CityStreet t={t} dawn={dawn} />
        {/* other people living their own stories */}
        {(() => {
          const cx = 1900 - (t - t0) * 70;
          return (
            <g>
              <Dancer i={1} x={cx} y={STREET_Y - 110} s={0.74} t={t} seed={120} face={FACE.happy} talk={(t % 3) < 1.2 ? 0.3 : 0} walking={(t - t0) * 6} gaze={{x: 0.6, y: 0}} pose={{handR: {x: 150, y: -280}}} shadow={false} rim={1.2} rimColor={FREE.dawn} />
              <Dancer i={12} x={cx + 170} y={STREET_Y - 110} s={0.74} t={t} seed={121} face={FACE.tender} walking={(t - t0) * 6 + 0.5} gaze={{x: -0.6, y: 0}} pose={{handL: {x: -150, y: -280}}} shadow={false} rim={1.2} rimColor={FREE.dawn} lightSide={-1} />
            </g>
          );
        })()}
        <Dancer i={7} x={-200 + (t - t0) * 260} y={STREET_Y - 140} s={0.7} t={t} seed={122} face={FACE.smile} walking={(t - t0) * 10} gaze={{x: 0.6, y: 0}} headphones={1} shadow={false} rim={1.2} rimColor={FREE.dawn} />
        <Dancer i={14} x={2600 - (t - t0) * 90} y={STREET_Y - 120} s={0.72} t={t} seed={123} face={FACE.happy} talk={0.25} walking={(t - t0) * 6 + 2} gaze={{x: -0.6, y: 0}} shadow={false} rim={1.2} rimColor={FREE.dawn} />
      </Plane>
      <Plane cam={{...cam, x: x + 60}}>
        <Him x={x} y={STREET_Y} t={t} seed={3} face={face} walking={(t - t0) * 5.4} gaze={t < amor ? {x: 0.3, y: 0.3} : {x: lerp(0.3, 0.1, prog(t, amor, persig)), y: lerp(0.3, -0.2, prog(t, amor, persig))}} pose={{tilt: 2, handL: {x: -80, y: -250}, handR: {x: 80, y: -250}}} jacket={JACKET} rim={2} rimColor={FREE.dawn} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: `linear-gradient(200deg, rgba(255,200,120,${0.25 * dawn}) 0%, rgba(255,140,80,0) 60%)`, mixBlendMode: 'screen'}} />
      <Feature
        lines={[
          ['NO DEJÓ DE CREER', '#fff'],
          ['EN EL AMOR.', KEY.love],
          ['DEJÓ DE', '#fff'],
          ['PERSEGUIRLO.', KEY.gold],
        ]}
        k={prog(t, algunas - 0.2, algunas + 0.4) * (1 - prog(t, sc(13).to - 0.35, sc(13).to))}
        top={230}
        size={70}
      />
    </AbsoluteFill>
  );
};

/* ================================================================== 14 — while his favourite person arrives: best moments → sunrise */
export const S14: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(14).from;
  const prefieren = wordAt(14, 'prefieren');
  const clips: [number, (tt: number, a: number, b: number) => React.ReactNode, number][] = [
    [0, (tt, a, b) => <S05car t={tt} t0={a} t1={b} />, 26.0],
    [1, (tt, a, b) => <S05concert t={tt} t0={a} t1={b} />, 29.0],
    [2, (tt, a, b) => <S11 t={tt} />, 82.0],
    [3, (tt, a, b) => <S10view t={tt} t0={a} t1={b} felicidad={a + 0.2} />, 74.0],
  ];
  const span = (prefieren - 0.25 - t0) / clips.length;
  const sunrise = prog(t, prefieren - 0.35, prefieren + 0.1);
  const cam = camKf(t, [
    [prefieren - 0.4, C(540, 1100, 0.95)],
    [sc(14).to + 0.4, C(540, 1150, 1.2)],
  ]);
  return (
    <AbsoluteFill>
      {sunrise < 1 &&
        clips.map(([i, node, base]) => {
          const a = t0 + i * span;
          const b = a + span;
          if (t < a - 0.08 || t >= b + 0.08) return null;
          const k = prog(t, a - 0.08, a + 0.08) * (1 - prog(t, b, b + 0.08));
          return (
            <AbsoluteFill key={i} style={{opacity: k, transform: `scale(${1.04 - 0.04 * prog(t, a, b)})`}}>
              {node(base + (t - a), base - 0.2, base + span + 0.2)}
            </AbsoluteFill>
          );
        })}
      {sunrise > 0 && (
        <AbsoluteFill style={{opacity: sunrise}}>
          <Plane cam={cam}>
            <Rooftop t={t} dawn={1} />
            <Him x={540} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[prefieren - 0.2, 'smile', {smile: 0.45}], [prefieren + 1, 'hope', {smile: 0.55}]])} gaze={{x: 0.2, y: -0.35}} pose={{tilt: 3, handL: {x: -110, y: -330}, handR: {x: 110, y: -330}}} jacket={JACKET} rim={2.2} rimColor={FREE.gold} lightSide={1} />
          </Plane>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: '#FFF4E0', opacity: 0.7 * Math.max(0, 1 - Math.abs(t - (prefieren - 0.15)) / 0.18)}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 15 — final question + song + channel */
export const S15: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(15).from;
  const te = wordAt(15, '¿te');
  const cuentame = wordAt(15, 'cuéntame');
  const que = wordAt(15, '¿qué');
  const interp = wordAt(15, 'interpretemos');
  const lo = wordAt(15, 'lo');
  const pull = prog(t, cuentame - 0.4, cuentame + 0.8);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, HEAD(ROOF_Y) + 60 / 1.9, 1.9)],
    [cuentame - 0.4, C(540, HEAD(ROOF_Y) + 40 / 2.4, 2.4)],
    [cuentame + 1.4, C(540, 640, 0.9)],
    [sc(15).to, C(540, 600, 0.84)],
  ]);
  const back = t > cuentame + 0.3;
  const face = faceAt(t, [
    [t0, 'hope', {smile: 0.5}],
    [te + 0.6, 'smile', {smile: 0.6}],
  ]);
  const pop = (at: number) => spring({frame: Math.max(0, (t - at) * FPS), fps: FPS, config: {damping: 14, stiffness: 160}});
  const line = (at: number) => prog(t, at - 0.1, at + 0.45);
  const stroke = {WebkitTextStroke: '10px #140A28', paintOrder: 'stroke fill'} as const;
  const typing = Math.floor(t * 3) % 4;
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={pull * 2}>
        <Rooftop t={t} dawn={1} />
        <Him x={540} y={ROOF_Y} t={t} seed={3} face={face} back={back} gaze={{x: 0, y: back ? 0 : -0.05}} pose={{tilt: back ? 0 : 3, handL: {x: -110, y: -330}, handR: {x: 110, y: -330}}} jacket={JACKET} rim={2.2} rimColor={FREE.gold} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(20,8,40,${0.55 * pull}) 0%, rgba(20,8,40,${0.25 * pull}) 55%, rgba(20,8,40,0) 80%)`}} />
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={20} colors={['#FFFFFF', FREE.gold, R.pink, P.fuchsia]} />
      </Plane>
      {/* ¿Te identificaste? */}
      <div style={{position: 'absolute', top: lerp(1180, 210, pull), left: 60, right: 140, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 82, lineHeight: 1.08, opacity: line(te), transform: `scale(${0.85 + 0.15 * pop(te)})`}}>
        <span style={{color: '#fff', ...stroke, textShadow: '0 7px 0 #140A28'}}>¿TE </span>
        <span style={{color: KEY.gold, ...stroke, textShadow: `0 7px 0 #140A28, 0 0 30px ${KEY.gold}`}}>IDENTIFICASTE?</span>
      </div>
      {/* the song */}
      <div style={{position: 'absolute', top: 420, left: 0, right: 80, display: 'flex', justifyContent: 'center', opacity: pull, transform: `translateY(${(1 - pull) * 60}px) rotate(${Math.sin(t * 0.9) * 2}deg)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: 22, borderRadius: 34, background: 'rgba(20,10,36,0.82)', border: '3px solid rgba(255,180,110,0.5)', boxShadow: '0 0 50px rgba(255,140,60,0.45)'}}>
          <Img src={staticFile('fuerza/images/portada.jpg')} style={{width: 230, height: 230, borderRadius: 20}} />
          <div style={{fontFamily: MONT, color: '#fff'}}>
            <div style={{fontWeight: 900, fontSize: 64, letterSpacing: 3}}>{SONG.title}</div>
            <div style={{fontWeight: 800, fontSize: 30, letterSpacing: 6, color: '#FFB46A'}}>{SONG.artist}</div>
            <div style={{display: 'flex', gap: 7, alignItems: 'flex-end', height: 46, marginTop: 14}}>
              {Array.from({length: 12}).map((_, i) => <div key={i} style={{width: 12, borderRadius: 4, height: `${25 + 75 * Math.abs(Math.sin(t * 5 + i * 0.7))}%`, background: i % 2 ? '#FF8A3D' : '#FFD166'}} />)}
            </div>
          </div>
        </div>
      </div>
      {/* ¿Qué canción sigue? + comments */}
      <div style={{position: 'absolute', top: 790, left: 60, right: 140, textAlign: 'center', fontFamily: MONT, fontWeight: 900, opacity: line(que), transform: `scale(${0.85 + 0.15 * pop(que)})`}}>
        <div style={{fontSize: 76, color: '#fff', ...stroke, textShadow: `0 7px 0 #140A28, 0 0 26px ${KEY.hope}`}}>
          ¿QUÉ <span style={{color: KEY.hope}}>CANCIÓN</span> SIGUE?
        </div>
      </div>
      <div style={{position: 'absolute', top: 990, left: 60, right: 140, display: 'flex', justifyContent: 'center', opacity: Math.max(line(cuentame), 0)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 32px', borderRadius: 40, background: 'rgba(255,255,255,0.95)', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', transform: `scale(${0.8 + 0.2 * pop(cuentame)})`}}>
          <svg width={70} height={64} viewBox="0 0 70 64">
            <path d="M 8 6 L 62 6 Q 66 6 66 10 L 66 42 Q 66 46 62 46 L 30 46 L 16 58 L 18 46 L 8 46 Q 4 46 4 42 L 4 10 Q 4 6 8 6 Z" fill={KEY.love} stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((i) => <circle key={i} cx={20 + i * 15} cy={26} r={5} fill="#fff" opacity={typing > i ? 1 : 0.35} />)}
          </svg>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: '#1A1030', opacity: line(interp)}}>DÉJALA EN LOS COMENTARIOS</div>
        </div>
      </div>
      {/* channel */}
      <div style={{position: 'absolute', top: 1190, left: 60, right: 140, textAlign: 'center', fontFamily: MONT, opacity: line(lo), transform: `translateY(${(1 - line(lo)) * 20}px)`}}>
        <div style={{fontWeight: 900, fontSize: 64, letterSpacing: 8, color: '#fff', ...stroke, textShadow: `0 6px 0 #140A28, 0 0 30px ${R.pink}`}}>LO QUE FUIMOS</div>
        <div style={{fontWeight: 800, fontSize: 38, color: R.cream, letterSpacing: 2, marginTop: 6, textShadow: '0 3px 12px rgba(10,4,40,0.9)'}}>@terecordehoy</div>
      </div>
    </AbsoluteFill>
  );
};
