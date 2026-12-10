import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {Her, Him} from '../../aquelnap/components/Cast';
import {FutureCard, Glow, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {NIGHT, WARM, wordAt} from '../data/timeline';
import {Blanket, HER_ROOM, HisRoom, HerRoom, PARK, ROOM, SunsetPark} from '../env/Rooms';
import {Band, Screen, laugh, talking} from './common';

const N = NIGHT;
const Wm = WARM;

/* ================================================================== 07a — present: a photo of them in his hands comes alive */
export const S07photo: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const zoom = prog(t, t1 - 0.9, t1 + 0.2);
  const alive = prog(t, t0 + 1.2, t0 + 2.0);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1160, 1.5)],
    [t1 - 0.9, C(560, 1260, 1.9)],
    [t1 + 0.3, C(580, 1352, 5.2)],
  ]);
  const face = faceAt(t, [
    [t0, 'tired', {bags: 0.5}],
    [t0 + 1.4, 'wistful', {bags: 0.5, smile: 0.3}],
  ]);
  const px = 580;
  const py = 1352;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={2} clock="0:58" lamp={1} monitor={0.2} cal={5} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={face} gaze={{x: 0.15, y: 0.8}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 5, handL: {x: -10, y: -445}, handR: {x: 90, y: -445}}} rim={1.2} rimColor={Wm.gold} lightSide={1} shadow={false} />
        <Blanket t={t} y={70} warm={0.3} />
        {/* the framed photo */}
        <g transform={`translate(${px} ${py}) rotate(-4)`}>
          <rect x={-90} y={-70} width={180} height={140} rx={6} fill="#FFF2D8" stroke={INK} strokeWidth={6} />
          <svg x={-78} y={-58} width={156} height={104} viewBox="-78 -58 156 104">
            <rect x={-78} y={-58} width={156} height={104} fill={Wm.coral} />
            <circle cx={40} cy={30} r={30} fill={Wm.gold} />
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${s * 22} ${10 + (s > 0 ? Math.sin(t * 6) * 2 * alive : 0)})`}>
                <rect x={-14} y={0} width={28} height={40} rx={12} fill={s < 0 ? '#17141F' : '#EEDDBF'} />
                <circle cx={0} cy={-14} r={18} fill="#FFF8EF" stroke={INK} strokeWidth={2.5} />
                <path d={`M -7 -10 Q 0 ${-5 + alive * 2} 7 -10`} stroke={INK} strokeWidth={2.5} fill="none" />
              </g>
            ))}
          </svg>
          <path d="M -90 -70 L -40 -70 L -90 -20 Z" fill="#ffffff" opacity={0.25} />
        </g>
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 54% 52%, ${Wm.gold}, rgba(0,0,0,0) 55%)`, opacity: zoom * 0.8, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 07b — video calls until they fall asleep (split screen) */
export const S07call: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const dormidos = wordAt(7, 'dormidos,');
  const sleep = prog(t, dormidos - 0.5, dormidos + 0.5);
  const laughK = laugh(t, t0 + 0.3, dormidos - 0.6);
  const himFace = faceAt(t, [
    [t0, 'happy'],
    [dormidos - 0.6, 'tender'],
    [dormidos + 0.4, 'tender', {lid: 0.95, happy: 0}],
  ]);
  const herFace = faceAt(t, [
    [t0, 'happy'],
    [dormidos - 0.8, 'tender'],
    [dormidos + 0.2, 'tender', {lid: 0.95, happy: 0}],
  ]);
  const timer = 2832 + Math.floor((t - t0) * 37);
  const tm = `${Math.floor(timer / 3600)}:${String(Math.floor((timer % 3600) / 60)).padStart(2, '0')}:${String(timer % 60).padStart(2, '0')}`;
  return (
    <AbsoluteFill style={{background: '#1A0E2A'}}>
      <Band top={0} height={958}>
        <Plane cam={C(ROOM.x, 1080 + 480 / 1.6, 1.6)}>
          <HisRoom t={t} v={0} clock="1:20" lamp={1} monitor={0.2} warm={0.8} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={himFace} closeEyes={sleep} talk={laughK || talking(t, t0, t0 + 0.3)} phone={1} gaze={{x: 0, y: 0.5}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 4 + 14 * sleep, bob: laughK ? Math.abs(Math.sin(t * 11)) * 4 : 0}} rim={1.4} rimColor={Wm.gold} lightSide={1} shadow={false} />
          <Blanket t={t} y={70} warm={1} />
        </Plane>
      </Band>
      <Band top={962} height={958}>
        <Plane cam={C(300, 1087 - 300, 1.6)}>
          <HerRoom t={t} />
          <Her x={300} y={HER_ROOM.feetY} t={t} seed={7} face={herFace} closeEyes={sleep} talk={laughK * 1.1} phone={1} gaze={{x: 0, y: 0.5}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -4 - 14 * sleep, bob: laughK ? Math.abs(Math.sin(t * 11 + 1)) * 5 : 0}} rim={1.4} rimColor={Wm.gold} lightSide={-1} shadow={false} />
        </Plane>
      </Band>
      <Screen>
        <rect x={0} y={956} width={1080} height={8} fill={Wm.gold} />
        <rect x={0} y={930} width={1080} height={60} fill={Wm.gold} opacity={0.25} filter="url(#blur14)" />
        {/* call UI */}
        {[[60, 0], [60, 962]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y + 120})`}>
            <rect x={0} y={-36} width={250} height={58} rx={29} fill="rgba(12,10,34,0.7)" />
            <circle cx={30} cy={-7} r={10} fill="#21FD8A" opacity={0.6 + 0.4 * Math.sin(t * 4)} />
            <text x={52} y={4} fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={28} fill="#fff">{tm}</text>
          </g>
        ))}
      </Screen>
      {/* «zzz» when they fall asleep */}
      {sleep > 0.3 &&
        [0, 1].map((i) => (
          <div key={i} style={{position: 'absolute', left: i ? 640 : 700, top: i ? 1180 : 220, fontFamily: MONT, fontWeight: 900, fontSize: 48, color: Wm.white, opacity: (sleep - 0.3) * 1.4 * (0.6 + 0.4 * Math.sin(t * 3 + i)), transform: `translateY(${-((t * 30) % 40)}px)`}}>
            z z z
          </div>
        ))}
    </AbsoluteFill>
  );
};

/* ================================================================== 07c — a hug in the sunset park */
export const S07hug: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const hug = prog(t, t0 - 0.1, t0 + 0.5);
  const cam = camKf(t, [
    [t0 - 0.3, C(470, 1250, 1.35)],
    [t1 + 0.3, C(600, 1220, 1.6)],
  ]);
  const hx = lerp(380, 450, hug);
  const sx = lerp(720, 640, hug);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <SunsetPark t={t} />
        <Him x={hx} y={PARK.feetY} t={t} seed={3} face={faceAt(t, [[t0 - 0.2, 'happy'], [t0 + 0.5, 'tender']])} closeEyes={hug > 0.6 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 6 * hug, headX: 10 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}}} rim={1.6} rimColor={Wm.sunset} lightSide={1} />
        <Her x={sx} y={PARK.feetY} t={t} seed={7} face={faceAt(t, [[t0 - 0.2, 'happy'], [t0 + 0.5, 'tender']])} closeEyes={hug > 0.6 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -8 * hug, headX: -10 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 07d — intimacy: she fixes his hoodie, eyes meet */
export const S07hoodie: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const fix = prog(t, t0, t0 + 0.4) * (1 - prog(t, t1 - 0.5, t1 - 0.1));
  const look = prog(t, t0 + 0.6, t0 + 1.0);
  const cam = camKf(t, [
    [t0 - 0.3, C(560, 1180, 1.9)],
    [t1 + 0.3, C(560, 1150, 2.15)],
  ]);
  const tug = Math.sin(t * 7) * 6 * fix;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={0} clock="22:10" lamp={1} monitor={0.1} warm={1} />
        <Him x={430} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile'], [t0 + 0.8, 'tender', {blush: 0.9}]])} gaze={{x: 0.7, y: lerp(0.4, 0, look)}} pose={{tilt: 5, headX: 6}} rim={1.4} rimColor={Wm.gold} lightSide={1} />
        <Her x={690} y={ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile'], [t0 + 0.8, 'tender']])} gaze={{x: -0.8, y: lerp(0.5, 0, look)}} pose={{tilt: -6, headX: -8, handL: {x: -225 + tug, y: -405}, handR: {x: -160 - tug, y: -410}}} rim={1.4} rimColor={Wm.gold} lightSide={-1} />
        <Glow x={560} y={1150} r={360} c={Wm.gold} o={0.25} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 07e — little details: one earbud each, walking */
export const S07earbuds: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 300 + (t - t0) * 70;
  const cam = camKf(t, [
    [t0 - 0.3, C(x + 140 - 20, 1300, 1.3)],
    [t1 + 0.3, C(x + 140 + 30, 1290, 1.4)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <SunsetPark t={t + 3} />
        <Him x={x} y={PARK.feetY + 40} t={t} seed={3} earbud="R" walking={(t - t0) * 6} face={faceAt(t, [[t0, 'happy']])} talk={laugh(t, t0 + 0.4, t0 + 1.1, 0.7)} gaze={{x: 0.7, y: 0}} rim={1.6} rimColor={Wm.sunset} lightSide={1} />
        <Her x={x + 280} y={PARK.feetY + 40} t={t} seed={7} earbud="L" walking={(t - t0) * 6 + Math.PI} face={faceAt(t, [[t0, 'smile'], [t0 + 0.5, 'happy']])} gaze={{x: -0.7, y: 0}} pose={{tilt: -5}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
        {/* music notes */}
        {[0, 1, 2].map((i) => {
          const q = ((t - t0) * 0.7 + i / 3) % 1;
          return (
            <text key={i} x={x + 140 + Math.sin(t * 2 + i) * 40} y={1100 - q * 260} fontSize={50} fill={Wm.white} opacity={Math.sin(q * Math.PI)} textAnchor="middle">
              ♪
            </text>
          );
        })}
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 07f — plans on the terrace that never came true */
export const S07plans: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const planes = wordAt(7, 'planes');
  const nunca = wordAt(7, 'nunca');
  const crack = prog(t, nunca, nunca + 1.3);
  const cold = prog(t, nunca + 0.3, t1);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1240, 1.3)],
    [planes + 0.4, C(540, 1060, 1.05)],
    [t1 + 0.3, C(540, 1100, 1.15)],
  ]);
  const cards: [string, number, number, number][] = [
    ['casa', 300, 620, -6],
    ['viajar', 780, 560, 5],
    ['mar', 540, 340, -2],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Rooftop t={t} dawn={0} />
        <Him x={440} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[t0, 'smile'], [planes, 'happy'], [nunca + 0.5, 'wistful']])} talk={talking(t, t0 + 0.2, planes - 0.2)} gaze={{x: 0.5, y: -0.6}} pose={{tilt: 3, handR: {x: 150, y: -330}}} rim={1.4} rimColor={N.pink} lightSide={-1} />
        <Her x={640} y={ROOF_Y} t={t} seed={7} face={faceAt(t, [[t0, 'happy'], [planes, 'smile'], [nunca + 0.5, 'neutral']])} talk={talking(t, planes - 0.1, nunca - 0.2)} gaze={{x: -0.4, y: -0.6}} pose={{tilt: -4, handL: {x: -150, y: -330}}} rim={1.4} rimColor={Wm.gold} lightSide={1} />
        {cards.map(([kind, x, y, tilt], i) => {
          const k = prog(t, planes - 0.2 + i * 0.25, planes + 0.4 + i * 0.25);
          return (
            <g key={kind} opacity={1 - crack * 0.95}>
              <FutureCard x={x} y={y - (1 - k) * 120} w={300} h={220} k={k} kind={kind} t={t} tilt={tilt} />
              {crack > 0.05 && <path d={`M ${x - 40} ${y - 110} L ${x + 10} ${y - 20} L ${x - 20} ${y + 30} L ${x + 30} ${y + 110}`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={Math.min(1, crack * 3)} />}
            </g>
          );
        })}
        {/* the plans crumble into dust */}
        {crack > 0 &&
          Array.from({length: 40}).map((_, i) => {
            const c = cards[i % 3];
            const q = crack;
            return <rect key={i} x={c[1] - 140 + ((i * 37) % 280)} y={c[2] - 100 + ((i * 53) % 200) + q * 380} width={10} height={10} fill={[Wm.coral, Wm.gold, Wm.lilac][i % 3]} opacity={Math.sin(Math.min(1, q) * Math.PI)} transform={`rotate(${i * 20 + q * 200} ${c[1]} ${c[2]})`} />;
          })}
      </Plane>
      <AbsoluteFill style={{background: N.midnight, opacity: cold * 0.35, mixBlendMode: 'multiply'}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ transitions for the montage */
/** Petals blown across the screen (screen space). */
export const PetalWipe: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = (t - at + 0.45) / 0.9;
  if (k <= 0 || k >= 1) return null;
  return (
    <Screen>
      {Array.from({length: 60}).map((_, i) => {
        const y = ((i * 131) % 1920);
        const x = lerp(-300, 1400, k) + ((i * 71) % 400) - 200 + Math.sin(i + t * 4) * 30;
        return <ellipse key={i} cx={x} cy={y + Math.sin(k * 6 + i) * 40} rx={26} ry={14} fill={i % 3 ? Wm.coral : Wm.white} opacity={0.9} transform={`rotate(${i * 40 + k * 300} ${x} ${y})`} />;
      })}
    </Screen>
  );
};
/** Warm light leak sweeping across. */
export const LightLeak: React.FC<{t: number; at: number; color?: string}> = ({t, at, color = Wm.gold}) => {
  const k = (t - at + 0.4) / 0.8;
  if (k <= 0 || k >= 1) return null;
  return <AbsoluteFill style={{background: `linear-gradient(110deg, rgba(0,0,0,0) ${k * 140 - 60}%, ${color} ${k * 140 - 25}%, #FFFFFF ${k * 140 - 15}%, ${color} ${k * 140 - 5}%, rgba(0,0,0,0) ${k * 140 + 30}%)`, opacity: Math.sin(k * Math.PI) * 0.85, mixBlendMode: 'screen'}} />;
};
