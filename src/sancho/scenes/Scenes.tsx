import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {AVENUE_Y, Beach, Glow, NeonAvenue, ROOF_Y, Rooftop, SAND_Y} from '../../aquelnap/env/World';
import {CAR_SEAT, CarFrame, LampPost, StringLights} from '../../lacancion/env/Places';
import {Blanket, CAFE2, CafeChair, CafeTable2, CafeWarm, HER_ROOM, HerRoom, HisRoom, ROOM} from '../../alasnoches/env/Rooms';
import {Banner} from '../../alasnoches/components/Phone';
import {Band, laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y, Sparkles} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {NightTint, Seam} from '../../km/scenes/PartA';
import {C, FACE, Plane, Thought, camKf, cut, faceAt, lerp, prog} from '../../mirarte/scenes/common';
import {DOUBT, DUSK, KEY, LOVE, NEON, SCENES, SONG, wordAt} from '../data/timeline';
import {Her, Him, JACKET, NIGHT_JACKET, Partner} from '../components/Cast';

const sc = (i: number) => SCENES[i - 1];
const HEAD = STREET_Y - 563;
const CAFE_HEAD = CAFE2.feetY - (CAFE2.seatH + 333);
const SEAT_HEAD = ROOM.feetY - (ROOM.bedSeat + 214 + 119);

/** One warm sun (top left) for all characters in a sunset street: rim on the left, long shadows to the right. */
const Shadow: React.FC<{x: number; y: number; dir?: number; len?: number; o?: number}> = ({x, y, dir = 1, len = 220, o = 0.32}) => (
  <ellipse cx={x + dir * len * 0.55} cy={y + 6} rx={len * 0.75} ry={16} fill="#1A0A20" opacity={o} />
);

/* ================================================================== 01 — hook: she walks by with her partner */
export const S01: React.FC<{t: number}> = ({t}) => {
  const enamoraste = wordAt(1, 'enamoraste');
  const ya = wordAt(1, 'ya');
  const pareja = wordAt(1, 'pareja?');
  const meet = enamoraste - 0.1;
  const hx = t < meet + 0.4 ? 160 + t * 150 : 160 + (meet + 0.4) * 150;
  const cx = 980 - t * 110;
  const smile = prog(t, meet + 0.1, meet + 0.6) * (1 - prog(t, ya + 0.3, pareja + 0.4));
  const shots: [number, ReturnType<typeof C>][] = [
    [0, C(hx + 220, 1240, 1.1)],
    [meet, C(hx + 20, HEAD + 20, 2.5)],
    [ya - 0.15, C(cx + 20, STREET_Y - 330, 2.6)],
    [pareja - 0.05, C(hx + 20, HEAD + 10, 3.0)],
    [pareja + 0.55, C((hx + cx + 100) / 2, 1220, 1.15)],
  ];
  const cam = t < meet ? C(hx + 220, 1240, 1.1) : cut(t, shots, 0.03);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={cam.zoom > 2 ? 4 : 0.5}>
        <CityStreet t={t} dawn={0.62} />
        {[
          [3, -400, 80],
          [10, 1700, -90],
          [12, 600, 60],
        ].map(([i, x0, v]) => (
          <Dancer key={i} i={i} x={x0 + t * v} y={STREET_Y - 150} s={0.64} t={t} seed={300 + i} face={FACE.neutral} walking={t * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} shadow={false} rim={1.4} rimColor={DUSK.orange} lightSide={-1} />
        ))}
      </Plane>
      <Plane cam={cam}>
        <Shadow x={hx} y={STREET_Y} />
        <Shadow x={cx} y={STREET_Y} />
        <Shadow x={cx + 200} y={STREET_Y} />
        <Partner x={cx + 200} y={STREET_Y} s={1.04} t={t} seed={11} face={faceAt(t, [[0, 'smile', {smile: 0.4}]])} talk={talking(t, 0.2, meet, 0.6)} walking={t * 6 + 0.4} gaze={{x: -0.6, y: 0}} pose={{handL: {x: -110, y: -290}}} rim={1.8} rimColor={DUSK.orange} lightSide={-1} shadow={false} />
        <Her x={cx} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[0, 'smile', {smile: 0.3}], [meet + 0.2, 'smile', {smile: 0.55, blush: 0.6}], [pareja, 'neutral', {smile: 0.15}]])} walking={t * 6} gaze={t > meet - 0.2 && t < pareja + 0.3 ? {x: -0.8, y: 0} : {x: 0.5, y: 0}} pose={{handR: {x: 110, y: -290}}} rim={1.8} rimColor={DUSK.orange} lightSide={-1} shadow={false} />
        <Him x={hx} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[0, 'neutral'], [meet + 0.1, 'smile', {smile: 0.3, browUp: 0.3, wide: 0.4}], [meet + 0.5, 'smile', {smile: 0.55, browUp: 0.2}], [ya + 0.3, 'smile', {smile: 0.35}], [pareja + 0.2, 'wistful', {smile: 0.08, browIn: 0.3}]])} walking={t < meet + 0.4 ? t * 6 : undefined} gaze={t < meet - 0.3 ? {x: 0.5, y: 0.1} : t > ya - 0.2 && t < pareja + 0.4 ? {x: 0.8, y: 0.6} : {x: 0.85, y: 0}} jacket={JACKET} rim={1.8 + smile * 0.3} rimColor={DUSK.orange} lightSide={-1} shadow={false} />
      </Plane>
      <Feature lines={[['¿TE ENAMORASTE DE ALGUIEN', '#fff'], ['QUE YA TENÍA PAREJA?', KEY.pareja]]} k={prog(t, 0.1, 0.5) * (1 - prog(t, sc(1).to - 0.3, sc(1).to))} top={230} size={62} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — the song: his phone shows the cover */
export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const habla = wordAt(2, 'habla');
  const card = prog(t, t0 + 0.1, habla);
  const beat = Math.max(0, Math.sin(t * 2.6 * Math.PI)) ** 3;
  return (
    <AbsoluteFill>
      <Plane cam={C(560, HEAD + 160, lerp(2.0, 2.6, card))} blur={2 + card * 9}>
        <CityStreet t={t} dawn={0.55} />
        <Him x={540} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'wistful', {smile: 0.1}]])} phone={1} gaze={{x: 0, y: 0.75}} jacket={JACKET} rim={1.8} rimColor={DUSK.orange} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, rgba(178,20,26,${0.55 * card}) 0%, rgba(80,6,12,${0.65 * card}) 60%, rgba(10,2,6,${0.7 * card}) 100%)`}} />
      <div style={{position: 'absolute', top: lerp(1250, 330, card), left: 70, width: 860, opacity: card, transform: `scale(${0.5 + 0.5 * card}) rotate(${Math.sin(t * 1.1) * 1.2}deg)`, transformOrigin: '50% 100%'}}>
        <div style={{borderRadius: 40, padding: 26, background: 'rgba(24,6,10,0.9)', border: '3px solid rgba(255,120,110,0.5)', boxShadow: `0 0 ${60 + 40 * beat}px rgba(220,40,40,0.6), 0 30px 60px rgba(0,0,0,0.6)`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONT, fontWeight: 800, fontSize: 22, color: '#FFC9C2', letterSpacing: 4}}>
            <span>REPRODUCIENDO</span>
            <span>LO QUE FUIMOS</span>
          </div>
          <div style={{position: 'relative', marginTop: 20, borderRadius: 22, overflow: 'hidden'}}>
            <Img src={staticFile('sancho/images/portada.jpg')} style={{width: 808, height: 454, display: 'block'}} />
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${110 + t * 30}deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0) 60%)`}} />
          </div>
          <div style={{marginTop: 22, fontFamily: MONT, fontWeight: 900, fontSize: 80, color: '#fff', letterSpacing: 3}}>{SONG.title}</div>
          <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 36, color: '#FF8A80', letterSpacing: 8}}>{SONG.artist}</div>
          <div style={{display: 'flex', gap: 8, alignItems: 'flex-end', height: 60, marginTop: 16}}>
            {Array.from({length: 26}).map((_, i) => <div key={i} style={{flex: 1, borderRadius: 5, height: `${20 + 80 * Math.abs(Math.sin(t * 5 + i * 0.55)) * (0.55 + 0.45 * beat)}%`, background: i % 3 ? '#E8322E' : '#FFFFFF'}} />)}
          </div>
        </div>
      </div>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={24} colors={['#FFFFFF', '#FF6B60', '#FFC9C2']} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — an unexpected connection (sunlit café) */
export const SunRays: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: k}}>
    <svg width={1080} height={1920}>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-200 + i * 160} -100 L ${80 + i * 160} -100 L ${900 + i * 160} 1920 L ${520 + i * 160} 1920 Z`} fill="#FFE2A8" opacity={0.09 + 0.03 * Math.sin(t + i)} />
      ))}
      {Array.from({length: 26}).map((_, i) => (
        <circle key={i} cx={100 + ((i * 137 + t * 12) % 800)} cy={200 + ((i * 271 + t * 18) % 1500)} r={2 + (i % 3)} fill="#FFF4D6" opacity={0.5} />
      ))}
    </svg>
  </AbsoluteFill>
);
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const cuando = wordAt(3, 'cuando');
  const convertirte = wordAt(3, 'convertirte');
  const ilusion = wordAt(3, 'ilusión.');
  const arrive = prog(t, t0 + 0.6, cuando + 0.6);
  const sit = prog(t, cuando + 0.4, cuando + 1.0);
  const hx = lerp(1250, CAFE2.himX + 450, arrive);
  const sx = CAFE2.herX - 450;
  const relax = prog(t, convertirte, ilusion);
  const cam = camKf(t, [
    [t0 - 0.3, C(sx + 60, CAFE_HEAD + 80, 1.9)],
    [cuando + 0.6, C(560, 1300, 1.35)],
    [convertirte + 0.6, C(500, 1270, 1.5)],
    [ilusion, C(545, CAFE_HEAD + 120, 1.7)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CafeWarm t={t} warm={0.85} />
        <CafeChair x={sx} warm={0.8} />
        <CafeChair x={CAFE2.himX + 450} warm={0.8} />
        <Her x={sx} y={CAFE2.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'insecure', {smile: 0, browIn: 0.5}], [convertirte, 'smile', {smile: 0.3}], [ilusion - 0.3, 'happy', {blush: 0.7}]])} talk={talking(t, cuando + 1.2, convertirte, 0.6) + laugh(t, ilusion - 0.5, sc(3).to, 0.5)} phone={1 - prog(t, cuando + 0.6, cuando + 1.0)} gaze={t < cuando + 0.6 ? {x: 0, y: 0.75} : {x: 0.85, y: lerp(0.2, 0, relax)}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: lerp(8, 2, relax), lean: lerp(3, 0, relax)}} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
        <Him x={hx} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.35}], [convertirte, 'tender', {smile: 0.35}], [ilusion, 'smile', {smile: 0.6}]])} walking={arrive < 0.98 ? (t - t0) * 6 : undefined} gaze={{x: -0.85, y: 0}} pose={{seat: sit, seatH: CAFE2.seatH, tilt: -3}} jacket={JACKET} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
        <g transform="translate(-30 0)">
          <CafeTable2 t={t} warm={0.9} steam={0} />
        </g>
        {[330, 560].map((x, i) => [0, 1, 2].map((k) => <circle key={`${i}${k}`} cx={x + Math.sin(t * 2 + k + i) * 14} cy={1560 - ((t * 60 + k * 40) % 120)} r={16 + k * 6} fill="#fff" opacity={0.25} filter="url(#blur8)" />))}
      </Plane>
      <SunRays t={t} />
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — conversations, glances, a secret walk */
export const S04chat: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const ping = (d: number) => prog(t, t0 + d, t0 + d + 0.25) * (1 - prog(t, t0 + d + 1.0, t0 + d + 1.3));
  return (
    <AbsoluteFill style={{background: '#120C28'}}>
      <Band top={0} height={958}>
        <Plane cam={C(ROOM.x, 1300, 1.6)}>
          <HisRoom t={t} v={0} clock="0:47" lamp={0.4} monitor={0} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'neutral'], [t0 + 0.4, 'smile', {smile: 0.5}], [t0 + 1.6, 'happy']])} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6}} rim={1.6} rimColor="#BFD3FF" lightSide={1} shadow={false} />
          <Blanket t={t} y={70} />
        </Plane>
      </Band>
      <Band top={962} height={958}>
        <Plane cam={C(300, 900, 1.6)}>
          <HerRoom t={t} />
          <Her x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile', {smile: 0.3}], [t0 + 0.9, 'happy', {blush: 0.6}]])} talk={laugh(t, t0 + 1.0, t1, 0.4)} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -6}} rim={1.6} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
        </Plane>
        <NightTint k={0.7} />
      </Band>
      <Seam y={960} t={t} c={NEON.cyan} />
      <Banner top={90} k={ping(0.1)} app="Mensajes" title="Ella 🌙" body="¿Sigues despierto? 😅" glow={NEON.magenta} />
      <Banner top={1050} k={ping(1.1)} app="Mensajes" title="Él" body="Contigo siempre 🙂" glow={NEON.cyan} />
    </AbsoluteFill>
  );
};
export const S04glance: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const cx = 1150 - (t - t0) * 140;
  const look = prog(t, t0 + 0.4, t0 + 0.7);
  return (
    <AbsoluteFill>
      <Plane cam={C(560, 1230, 1.3)}>
        <CityStreet t={t} dawn={0} day={0.8} />
        <Him x={330} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'neutral'], [t0 + 0.5, 'smile', {smile: 0.35}]])} phone={1 - look} gaze={look > 0.5 ? {x: 0.8, y: 0} : {x: 0, y: 0.7}} jacket={JACKET} rim={1.2} rimColor="#FFF2C8" lightSide={-1} />
        <Partner x={cx + 210} y={STREET_Y} s={1.04} t={t} seed={11} face={FACE.smile} talk={talking(t, t0, t1, 0.6)} walking={(t - t0) * 6 + 0.3} gaze={{x: -0.6, y: 0}} rim={1.2} rimColor="#FFF2C8" lightSide={-1} />
        <Her x={cx} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[t0, 'neutral'], [t0 + 0.5, 'smile', {smile: 0.3, blush: 0.6}]])} walking={(t - t0) * 6} gaze={look > 0.5 ? {x: -0.85, y: 0} : {x: 0.5, y: 0}} rim={1.2} rimColor="#FFF2C8" lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S04neon: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 250 + (t - t0) * 120;
  const brush = prog(t, t0 + 0.7, t0 + 0.9) * (1 - prog(t, t0 + 1.1, t0 + 1.3));
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 120, y: 1220, zoom: 1.4}}>
        <NeonAvenue t={t} />
        <Glow x={x - 300} y={1300} r={400} c={NEON.magenta} o={0.25} />
        <Glow x={x + 500} y={1300} r={400} c={NEON.electric} o={0.25} />
        <Him x={x} y={AVENUE_Y} t={t} seed={3} face={FACE.happy} talk={laugh(t, t0, t1, 0.7)} walking={(t - t0) * 5.6} gaze={{x: 0.7, y: 0}} pose={{handR: {x: lerp(96, 115, brush), y: -280}}} jacket={NIGHT_JACKET} rim={2} rimColor={NEON.magenta} lightSide={-1} />
        <Her x={x + 230} y={AVENUE_Y} t={t} seed={7} face={faceAt(t, [[t0, 'happy'], [t0 + 1.0, 'tender', {smile: 0.5, blush: 0.8}]])} talk={laugh(t, t0 + 0.1, t0 + 0.9, 0.8)} walking={(t - t0) * 5.6 + 0.3} gaze={{x: -0.7, y: 0}} pose={{handL: {x: lerp(-96, -115, brush), y: -280}}} rim={2} rimColor={NEON.electric} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — an adventure becomes real feelings */
export const S05walk: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 250 + (t - t0) * 110;
  const funny = prog(t, t0 + 0.1, t0 + 0.3) * (1 - prog(t, t0 + 0.7, t0 + 0.9));
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 120, y: 1230, zoom: 1.35}}>
        <CityStreet t={t} dawn={0.15} />
        <StringLights t={t} x0={-400} x1={700} y={520} sag={110} n={13} color={LOVE.gold} k={1} />
        <StringLights t={t} x0={700} x1={1800} y={520} sag={110} n={13} color={LOVE.gold} k={1} />
        <Him x={x} y={STREET_Y} t={t} seed={3} face={funny > 0.5 ? {...FACE.surprise, mouthO: 1, browUp: 1, wide: 1} : FACE.happy} walking={(t - t0) * 5.6} gaze={{x: 0.7, y: 0}} pose={{handL: {x: -150, y: -520 + funny * -80}}} jacket={NIGHT_JACKET} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
        <Her x={x + 230} y={STREET_Y} t={t} seed={7} face={FACE.happy} talk={laugh(t, t0 + 0.4, t1, 1)} closeEyes={t > t0 + 0.5 ? 0.6 : 0} walking={(t - t0) * 5.6 + 0.3} gaze={{x: -0.7, y: 0}} rim={1.8} rimColor={LOVE.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S05car: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const sweep = ((t * 1.1) % 1) * 2400 - 700;
  return (
    <AbsoluteFill>
      <Plane cam={C(480, 1420, 1.2)}>
        <rect x={-1300} y={-900} width={3700} height={3600} fill="#140E34" />
        <rect x={-200} y={420} width={1480} height={700} rx={60} fill="#120C38" stroke={INK} strokeWidth={10} />
        <svg x={-200} y={420} width={1480} height={700} viewBox="-200 420 1480 700" overflow="hidden">
          {Array.from({length: 24}).map((_, i) => {
            const y = 500 + ((i * 97) % 560);
            const x = ((((i * 331 - t * (700 + (i % 4) * 220)) % 1800) + 1800) % 1800) - 300;
            return <rect key={i} x={x} y={y} width={60 + (i % 5) * 40} height={8 + (i % 3) * 6} rx={6} fill={[NEON.magenta, NEON.cyan, NEON.gold, NEON.electric][i % 4]} opacity={0.7} filter="url(#blur4)" />;
          })}
        </svg>
        <rect x={-80} y={1500} width={500} height={520} rx={80} fill="#1A1430" stroke={INK} strokeWidth={8} />
        <rect x={660} y={1500} width={500} height={520} rx={80} fill="#1A1430" stroke={INK} strokeWidth={8} />
        <Him x={190} y={CAR_SEAT.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.5}]])} gaze={{x: 0.3, y: -0.1}} pose={{seat: 1, seatH: CAR_SEAT.seatH, tilt: 3, handL: {x: -60, y: -300}, handR: {x: 60, y: -300}}} jacket={NIGHT_JACKET} rim={1.6} rimColor={NEON.cyan} lightSide={1} />
        <Her x={760} y={CAR_SEAT.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'tender', {smile: 0.4}]])} gaze={{x: 0.6, y: -0.2}} pose={{seat: 1, seatH: CAR_SEAT.seatH, tilt: -6}} rim={1.6} rimColor={NEON.cyan} lightSide={1} />
        <CarFrame t={t} />
        <Glow x={480} y={1400} r={700} c={NEON.violet} o={0.35} />
        <rect x={sweep} y={300} width={220} height={1600} fill={NEON.magenta} opacity={0.18} transform="skewX(-18)" filter="url(#blur24)" style={{mixBlendMode: 'screen'}} />
        <rect x={sweep - 900} y={300} width={160} height={1600} fill={NEON.cyan} opacity={0.15} transform="skewX(-18)" filter="url(#blur24)" style={{mixBlendMode: 'screen'}} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S05view: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const lean = prog(t, t0 + 0.2, t0 + 0.7);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(560, 1190, 1.45)], [t1 + 0.3, C(560, 1170, 1.6)]])}>
        <Rooftop t={t} dawn={0.15} />
        <Him x={460} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.5}], [t0 + 0.7, 'tender', {smile: 0.6}]])} gaze={{x: 0.5, y: -0.2}} pose={{tilt: 3, handL: {x: -110, y: -330}, handR: {x: 110, y: -330}}} jacket={NIGHT_JACKET} rim={2} rimColor={LOVE.gold} lightSide={1} />
        <Her x={lerp(680, 650, lean)} y={ROOF_Y} t={t} seed={7} face={faceAt(t, [[t0, 'smile'], [t0 + 0.6, 'tender', {smile: 0.45}]])} closeEyes={lean > 0.7 ? 0.8 : 0} gaze={{x: -0.3, y: -0.2}} pose={{tilt: lerp(0, -14, lean), headX: lerp(0, -18, lean)}} rim={2} rimColor={LOVE.gold} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S05hug: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const hug = prog(t, t0, t0 + 0.6);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(555, 1180, 1.5)], [t1 + 0.3, C(555, 1150, 1.75)]])}>
        <Rooftop t={t} dawn={0.25} />
        <Glow x={555} y={1150} r={420} c={LOVE.orange} o={0.3 * hug} />
        <Him x={lerp(390, 465, hug)} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t0 + 0.6, 'tender', {smile: 0.45}]])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 8 * hug, headX: 12 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}}} jacket={NIGHT_JACKET} rim={2} rimColor={LOVE.gold} lightSide={1} />
        <Her x={lerp(725, 645, hug)} y={ROOF_Y} t={t} seed={7} face={faceAt(t, [[t0, 'happy'], [t0 + 0.6, 'tender', {smile: 0.45}]])} closeEyes={hug > 0.7 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -9 * hug, headX: -12 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}}} rim={2} rimColor={LOVE.gold} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: `rgba(255,190,110,${0.18 * hug})`, mixBlendMode: 'soft-light'}} />
      <Feature lines={[['TERMINÓ', '#fff'], ['ENAMORÁNDOSE', KEY.sentir]]} k={prog(t, t0 + 0.3, t0 + 0.7)} top={250} size={80} />
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — imagining a life together (beach) → back in his room */
export const S06: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(6).from;
  const convencido = wordAt(6, 'convencido');
  const feliz = wordAt(6, 'feliz.');
  const stop = convencido + 0.2;
  const x = t < stop ? 280 + (t - t0) * 100 : 280 + (stop - t0) * 100;
  const hug = prog(t, stop + 0.2, stop + 0.8);
  const wave = prog(t, feliz - 0.4, feliz + 0.3);
  const room = wave > 0.5;
  return (
    <AbsoluteFill>
      {!room && (
        <AbsoluteFill>
          <Plane cam={camKf(t, [[t0 - 0.3, C(x + 130, 1200, 1.25)], [stop + 0.3, C(x + 130 + Math.sin(t) * 40, 1170, 1.45)]])}>
            <Beach t={t} sun={1} />
            <Glow x={x + 120} y={1200} r={360} c={LOVE.orange} o={0.3} />
            <ellipse cx={x + 60} cy={SAND_Y + 40} rx={260} ry={20} fill="#5A2A1A" opacity={0.28} />
            <Him x={x + 70 * hug} y={SAND_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [stop, 'tender', {smile: 0.55}]])} closeEyes={hug > 0.7 ? 1 : 0} walking={t < stop ? (t - t0) * 5 : undefined} gaze={{x: 0.7, y: 0}} pose={hug > 0.02 ? {tilt: 8 * hug, headX: 12 * hug, handR: {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)}} : {handR: {x: 105, y: -280}}} jacket={JACKET} rim={2.6} rimColor={LOVE.gold} lightSide={1} />
            <Her x={x + 230 - 80 * hug} y={SAND_Y} t={t} seed={7} face={faceAt(t, [[t0, 'happy'], [stop, 'tender', {smile: 0.5}]])} closeEyes={hug > 0.7 ? 1 : 0} walking={t < stop ? (t - t0) * 5 + 0.3 : undefined} gaze={{x: -0.7, y: 0}} pose={hug > 0.02 ? {tilt: -9 * hug, headX: -12 * hug, handL: {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)}} : {handL: {x: -105, y: -280}}} rim={2.6} rimColor={LOVE.gold} lightSide={-1} />
          </Plane>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(255,214,160,0.45) 100%)'}} />
        </AbsoluteFill>
      )}
      {room && (
        <AbsoluteFill>
          <Plane cam={camKf(t, [[feliz - 0.3, C(560, SEAT_HEAD + 120 / 1.7, 1.7)], [sc(6).to + 0.3, C(560, SEAT_HEAD + 100 / 2.0, 2.0)]])}>
            <HisRoom t={t} v={1} clock="2:03" lamp={0.2} monitor={0} />
            <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[feliz, 'tender', {smile: 0.4}], [feliz + 0.8, 'wistful', {smile: 0.1}]])} gaze={{x: -0.6, y: -0.4}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: -4}} rim={1.6} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
            <Blanket t={t} y={70} />
          </Plane>
        </AbsoluteFill>
      )}
      {/* a wave washes across the frame */}
      {wave > 0 && wave < 1 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d={`M ${lerp(1300, -1400, wave)} 0 Q ${lerp(1500, -1200, wave)} 960 ${lerp(1300, -1400, wave)} 1920 L ${lerp(3000, 300, wave)} 1920 L ${lerp(3000, 300, wave)} 0 Z`} fill="#8FE3F0" opacity={0.85} />
          <path d={`M ${lerp(1300, -1400, wave)} 0 Q ${lerp(1500, -1200, wave)} 960 ${lerp(1300, -1400, wave)} 1920`} stroke="#fff" strokeWidth={40} fill="none" opacity={0.9} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — reality: an unanswered message */
const Bench: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    {[-240, 240].map((dx) => <path key={dx} d={`M ${dx} 0 L ${dx} -330`} stroke="#1A1428" strokeWidth={16} strokeLinecap="round" />)}
    {[0, 1].map((i) => <rect key={i} x={-280} y={-350 + i * 46} width={560} height={30} rx={8} fill="#5A3E5A" stroke={INK} strokeWidth={6} />)}
    <rect x={-300} y={-180} width={600} height={30} rx={8} fill="#6A4A6A" stroke={INK} strokeWidth={6} />
  </g>
);
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const mientras = wordAt(7, 'mientras');
  const seguias = wordAt(7, 'seguías');
  const nunca = wordAt(7, 'nunca');
  const shotPhone = mientras - 0.2;
  const shotHer = seguias - 0.2;
  const shotBack = nunca - 0.3;
  const lower = prog(t, shotBack + 0.5, shotBack + 1.2);
  const seatX = 520;
  if (t >= shotHer && t < shotBack) {
    const cx = 900 - (t - shotHer) * 130;
    const glance = prog(t, shotHer + 0.3, shotHer + 0.5) * (1 - prog(t, shotHer + 0.9, shotHer + 1.1));
    return (
      <AbsoluteFill>
        <Plane cam={C(cx + 60, 1220, 1.35)}>
          <NeonAvenue t={t + 5} />
          <Partner x={cx + 210} y={AVENUE_Y} s={1.04} t={t} seed={11} face={FACE.happy} talk={talking(t, shotHer, shotBack, 0.7)} walking={(t - shotHer) * 5.6 + 0.3} gaze={{x: -0.6, y: 0}} pose={{handL: {x: -110, y: -290}}} rim={1.8} rimColor={NEON.magenta} lightSide={-1} />
          <Her x={cx} y={AVENUE_Y} t={t} seed={7} face={faceAt(t, [[shotHer, 'smile', {smile: 0.3}], [shotHer + 0.5, 'insecure', {smile: 0.05}], [shotHer + 1.2, 'smile', {smile: 0.2}]])} phone={glance} walking={(t - shotHer) * 5.6} gaze={glance > 0.5 ? {x: 0, y: 0.75} : {x: 0.6, y: 0}} pose={{handR: {x: 110, y: -290}}} rim={1.8} rimColor={NEON.magenta} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
    );
  }
  const cam = t < shotPhone ? C(seatX + 40, 1260, 1.45) : t < shotHer ? C(seatX + 70, 1450, 3.2) : camKf(t, [[shotBack, C(seatX, SEAT_HEAD + 60, 2.2)], [shotBack + 1.0, C(seatX, 1240, 1.4)], [sc(7).to + 0.3, C(seatX, 1100, 0.9)]]);
  const sent = prog(t, t0 + 0.8, t0 + 1.1);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={cam.zoom > 3 ? 6 : 0.5}>
        <CityStreet t={t} dawn={0} />
        <LampPost x={150} base={1600} h={620} on={1} glow={DOUBT.warm} t={t} i={0} />
        <LampPost x={930} base={1600} h={620} on={1} glow={DOUBT.warm} t={t} i={1} />
        <ellipse cx={150} cy={1610} rx={260} ry={40} fill={DOUBT.warm} opacity={0.22} />
        <ellipse cx={930} cy={1610} rx={260} ry={40} fill={DOUBT.warm} opacity={0.22} />
        {[
          [1, -300, 90],
          [6, 1500, -100],
          [13, 1900, -70],
          [9, -700, 110],
        ].map(([i, x0, v]) => (
          <Dancer key={i} i={i} x={x0 + (t - t0) * v} y={STREET_Y - 110} s={0.7} t={t} seed={330 + i} face={FACE.happy} talk={0.2} walking={(t - t0) * 6 + i} gaze={{x: v > 0 ? 0.6 : -0.6, y: 0}} shadow={false} rim={1.2} rimColor={DOUBT.warm} />
        ))}
        <Bench x={seatX} y={STREET_Y} />
        <Him x={seatX} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'hope', {smile: 0.3}], [shotPhone, 'neutral'], [shotBack + 0.3, 'wistful', {lid: 0.2}], [shotBack + 1.2, 'sad', {lid: 0.25}]])} phone={1 - lower} gaze={lower > 0.5 ? {x: 0.2, y: 0.7} : {x: 0, y: 0.75}} pose={{seat: 1, seatH: 174, tilt: lerp(4, 9, lower)}} jacket={NIGHT_JACKET} rim={1.6} rimColor={DOUBT.warm} lightSide={1} />
      </Plane>
      {t >= shotPhone && t < shotHer && (
        <div style={{position: 'absolute', top: 330, left: 210, width: 600, borderRadius: 40, padding: '28px 30px', background: 'rgba(14,12,34,0.92)', border: '3px solid rgba(255,255,255,0.15)', fontFamily: MONT, color: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
          <div style={{fontWeight: 900, fontSize: 30}}>Ella 🌙</div>
          <div style={{fontWeight: 700, fontSize: 22, color: '#9A94C8', marginTop: 4}}>en línea hace 1 h</div>
          <div style={{marginTop: 26, marginLeft: 'auto', width: 'fit-content', padding: '14px 22px', borderRadius: 24, background: NEON.electric, fontWeight: 800, fontSize: 30}}>¿Nos vemos hoy? 🙂</div>
          <div style={{textAlign: 'right', fontWeight: 700, fontSize: 20, color: '#9A94C8', marginTop: 8, opacity: sent}}>Entregado ✓✓</div>
          <div style={{marginTop: 24, display: 'flex', gap: 10, opacity: 0.25}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: '#fff'}} />)}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — two perspectives */
export const S08: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(8).from;
  const terminar = wordAt(8, 'terminar');
  const reach = prog(t, terminar - 0.4, terminar + 0.3);
  const fade = prog(t, terminar + 0.2, terminar + 1.2);
  const mems: [number, number, number, (tt: number) => React.ReactNode][] = [
    [190, 250, t0 + 0.2, (tt) => <S05hug t={tt - t0 + 24.6} t0={24.3} t1={25.9} />],
    [890, 250, t0 + 0.9, (tt) => <S05walk t={tt - t0 + 20.6} t0={20.4} t1={21.8} />],
    [540, 150, t0 + 1.6, (tt) => <S05view t={tt - t0 + 23.4} t0={23.0} t1={24.3} />],
  ];
  return (
    <AbsoluteFill style={{background: '#120C28'}}>
      <Band top={0} height={958}>
        <Plane cam={C(ROOM.x, 1300, 1.55)}>
          <HisRoom t={t} v={2} clock="1:10" lamp={0.6} monitor={0} warm={0.4} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'tender', {smile: 0.45}], [terminar + 0.6, 'wistful', {smile: 0.15}]])} gaze={{x: 0.6, y: -0.6}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: -4, handR: {x: lerp(96, 200, reach * (1 - fade * 0.6)), y: lerp(-404, -760, reach * (1 - fade * 0.6))}}} rim={1.6} rimColor={LOVE.gold} lightSide={1} shadow={false} />
          <Blanket t={t} y={70} warm={0.4} />
        </Plane>
      </Band>
      <Band top={962} height={958}>
        <Plane cam={C(300, 900, 1.6)}>
          <HerRoom t={t} />
          <Her x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'wistful'], [t0 + 2.5, 'insecure', {browIn: 0.5}], [terminar, 'wistful', {lid: 0.2}]])} phone={1} gaze={{x: -0.3, y: 0.6}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -8}} rim={1.4} rimColor={DOUBT.lavender} lightSide={-1} shadow={false} />
        </Plane>
        <NightTint k={0.85} />
      </Band>
      <Seam y={960} t={t} c={DOUBT.lavender} />
      {mems.map(([x, y, at, node], i) => (
        <Thought key={i} k={prog(t, at, at + 0.5) * (i === 0 ? 1 - fade : 1 - prog(t, sc(8).to - 0.5, sc(8).to))} x={x} y={y} r={130} tint="rgba(255,214,150,0.7)">
          <AbsoluteFill style={{transform: 'translateY(-150px)'}}>{node(t)}</AbsoluteFill>
        </Thought>
      ))}
      <div style={{position: 'absolute', top: 1020, left: 60, fontFamily: MONT, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: DOUBT.lavender}}>LO QUE ELLA TODAVÍA NO DECIDE</div>
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — the real conflict (café at night) */
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const verdadero = wordAt(9, 'verdadero');
  const hand = prog(t, t0 + 0.2, t0 + 0.9);
  const her = t >= verdadero - 0.1 && t < verdadero + 0.8;
  const him = t >= verdadero + 0.8;
  const cam = her ? C(CAFE2.herX - 20, CAFE_HEAD + 20, 2.7) : him ? C(CAFE2.himX + 20, CAFE_HEAD + 20, 2.7) : camKf(t, [[t0 - 0.3, C(545, 1300, 1.35)], [verdadero, C(545, 1280, 1.5)]]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CafeWarm t={t} warm={0.4} />
        <CafeChair x={CAFE2.himX} warm={0.4} />
        <CafeChair x={CAFE2.herX} warm={0.4} />
        <Her x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'wistful', {smile: 0.15}], [t0 + 0.8, 'insecure', {browIn: 0.5}], [verdadero + 0.3, 'tender', {smile: 0.1, wet: 0.3, browIn: 0.4}]])} gaze={Math.sin(t * 2.2) > 0.2 && t > t0 + 0.8 ? {x: -0.6, y: 0.75} : {x: -0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -7}} rim={1.8} rimColor={DOUBT.lavender} lightSide={-1} />
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'hope', {smile: 0.35}], [verdadero + 0.9, 'insecure', {smile: 0.1}]])} talk={talking(t, t0, t0 + 0.8, 0.5)} gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4, lean: 3 * hand, handR: {x: lerp(95, 250, hand), y: lerp(-290, -305, hand)}}} jacket={JACKET} rim={1.8} rimColor={LOVE.gold} lightSide={1} />
        <CafeTable2 t={t} warm={0.4} steam={0} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(255,190,110,0.18) 0%, rgba(255,190,110,0) 45%, rgba(110,100,220,0) 55%, rgba(110,100,220,0.24) 100%)'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — love or shelter? memories in the shop windows */
export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const refugio = wordAt(10, 'refugio');
  const stop = refugio - 0.9;
  const x = t < stop ? 0 + (t - t0) * 120 : 0 + (stop - t0) * 120;
  const dawn = prog(t, refugio, sc(10).to + 0.5) * 0.3;
  const windows: [number, (tt: number) => React.ReactNode][] = [
    [-90, (tt) => <S05walk t={tt - t0 + 20.8} t0={20.4} t1={21.8} />],
    [330, (tt) => <S05hug t={tt - t0 + 24.8} t0={24.3} t1={25.9} />],
    [750, (tt) => <S03 t={tt - t0 + 13.4} />],
  ];
  const cam = camKf(t, [
    [t0 - 0.3, C(x + 160, 1180, 1.15)],
    [stop, C(x + 120, 1160, 1.25)],
    [stop + 0.8, C(x + 40, HEAD + 40, 2.3)],
    [sc(10).to + 0.3, C(x + 40, HEAD + 30, 2.5)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CityStreet t={t} dawn={dawn} />
        {/* memories reflected in the shop windows (y 1080–1310 in the CityStreet storefronts) */}
        {windows.map(([wx], i) => (
          <foreignObject key={i} x={wx + 28 + Math.floor((x + 200) / 1260) * 0} y={1080} width={334} height={230}>
            <div style={{width: 334, height: 230, overflow: 'hidden', opacity: 0.55, filter: 'blur(1px) saturate(0.8)', borderRadius: 4}}>
              <div style={{width: 1080, height: 1920, transform: 'scale(0.31) translate(0px, -1300px)', transformOrigin: '0 0'}}>{windows[i][1](t)}</div>
            </div>
          </foreignObject>
        ))}
        <Him x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'wistful', {lid: 0.2}], [stop + 0.3, 'tired', {lid: 0.35}], [refugio + 0.3, 'wistful', {smile: 0.15}], [sc(10).to - 0.3, 'sad', {lid: 0.3}]])} walking={t < stop ? (t - t0) * 4.6 : undefined} gaze={t < stop ? {x: 0.5, y: 0.3} : {x: -0.3, y: -0.1}} pose={{tilt: 5, handL: {x: -80, y: -250}, handR: {x: 80, y: -250}}} jacket={NIGHT_JACKET} rim={1.6} rimColor={DOUBT.lavender} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(40,40,120,0.25)', mixBlendMode: 'multiply'}} />
      <Feature lines={[['¿ERAS SU AMOR', KEY.amor], ['O SU REFUGIO?', KEY.refugio]]} k={prog(t, refugio + 0.2, refugio + 0.7)} top={240} size={78} />
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — would you risk your heart? (viewpoint at dawn) */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const pocket = prog(t, t0 + 1.4, t0 + 2.0);
  const dawn = lerp(0.35, 0.95, prog(t, t0, sc(11).to));
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, HEAD + 80, 2.0)], [t0 + 2.2, C(540, 1200, 1.3)], [sc(11).to, C(540, 1050, 0.9)]])}>
        <Rooftop t={t} dawn={dawn} />
        <Him x={540} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[t0, 'wistful', {lid: 0.2}], [t0 + 2.0, 'neutral', {smile: 0.1}], [t0 + 3.2, 'hope', {smile: 0.2}]])} phone={1 - pocket} gaze={pocket > 0.5 ? {x: 0.3, y: -0.4} : {x: 0, y: 0.75}} pose={{tilt: 2 + Math.sin(t * 1.4) * 2}} jacket={JACKET} rim={2.2} rimColor={LOVE.orange} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(14,10,40,0.55) 0%, rgba(14,10,40,0.1) 45%, rgba(0,0,0,0) 60%)`}} />
    </AbsoluteFill>
  );
};

export const FinalQuestion: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  if (t < t0) return null;
  const a = wordAt(11, 'arriesgarías');
  const p = wordAt(11, 'por');
  const L = (at: number) => prog(t, at - 0.1, at + 0.45);
  const st = {WebkitTextStroke: '10px #140A2A', paintOrder: 'stroke fill'} as const;
  return (
    <>
      <div style={{position: 'absolute', top: 250, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
        <div style={{fontSize: 46, color: '#fff', ...st, opacity: L(t0)}}>Y TÚ…</div>
        <div style={{fontSize: 84, lineHeight: 1.08, color: '#fff', ...st, textShadow: `0 7px 0 #140A2A, 0 0 30px ${KEY.corazon}`, opacity: L(a), transform: `translateY(${(1 - L(a)) * 16}px)`}}>
          ¿ARRIESGARÍAS TU <span style={{color: KEY.corazon}}>CORAZÓN?</span>
        </div>
        <div style={{fontSize: 52, lineHeight: 1.12, marginTop: 20, color: LOVE.gold, ...st, opacity: L(p), transform: `translateY(${(1 - L(p)) * 16}px)`}}>POR ALGUIEN QUE TODAVÍA NO TE ELIGE</div>
      </div>
      <div style={{position: 'absolute', top: 1440, left: 50, right: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: L(p + 0.8)}}>
        <Img src={staticFile('sancho/images/portada.jpg')} style={{width: 160, height: 90, borderRadius: 10, border: '2px solid rgba(255,255,255,0.8)'}} />
        <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
          <div style={{fontWeight: 900, fontSize: 26, letterSpacing: 3, color: '#FF8A80'}}>TU SANCHO — FUERZA REGIDA</div>
          <div style={{fontWeight: 900, fontSize: 32, letterSpacing: 6}}>LO QUE FUIMOS</div>
          <div style={{fontWeight: 800, fontSize: 22}}>@terecordehoy</div>
        </div>
      </div>
    </>
  );
};
