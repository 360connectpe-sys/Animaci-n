import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile} from 'remotion';
import {kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Defs} from '../../por-esos-ojos/core/camera';
import {Expression, INK, SKIN} from '../../colapso/components/Stickman';
import {HeartPop, Her, Him, Person} from '../components/Cast';
import {AVENUE_Y, BED, Beach, Bedroom, Blanket, CAFE, Cafe, CafeTable, Chair, CityAbove, Cosmos, FutureCard, Glow, NeonAvenue, ROOF_Y, Rooftop, SAND_Y, UNI_Y, Universe} from '../env/World';
import {COSMOS, MEMORY, PRESENT, SCENES, wordAt} from '../data/timeline';
import {MONT} from '../fonts';

const P = PRESENT;
const M = MEMORY;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const laugh = (t: number, a: number, b: number, k = 1) => (t > a && t < b ? (0.25 + 0.3 * Math.abs(Math.sin(t * 11))) * k : 0);
const Screen: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Defs />
      {children}
    </svg>
  </AbsoluteFill>
);

/* ================================================================== 01 — hook: neon avenue, he thinks he sees her */
export const S01: React.FC<{t: number}> = ({t}) => {
  const sigues = wordAt(1, 'sigues');
  const ella = wordAt(1, 'ella?');
  const cam = camKf(t, [
    [0, C(540, 1330, 1.0)],
    [sigues - 0.2, C(550, 1250, 1.22)],
    [sigues + 0.5, C(660, 1190, 1.5)],
    [ella + 0.1, C(680, 1180, 1.55)],
    [6.6, C(560, 1210, 1.85)],
  ]);
  const seen = prog(t, sigues - 0.3, sigues + 0.3);
  const swap = prog(t, ella - 0.05, ella + 0.35);
  const himExpr: Expression = t < sigues - 0.2 ? 'neutral' : t < ella + 0.1 ? 'smile' : t < ella + 0.8 ? 'worried' : 'sad';
  const bgBlur = prog(t, sigues, sigues + 0.6) * 6;
  // crowd: [look, x0, speed, y, scale, phase]
  const crowd: [number, number, number, number, number][] = [
    [0, -200, 120, AVENUE_Y - 120, 0.72],
    [1, 1300, -100, AVENUE_Y - 140, 0.68],
    [2, 200, 70, AVENUE_Y - 160, 0.62],
    [4, 1100, -60, AVENUE_Y - 170, 0.6],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={bgBlur}>
        <NeonAvenue t={t} />
        {crowd.map(([i, x0, sp, y, s], k) => (
          <Person key={k} i={i} x={x0 + sp * t} y={y} s={s} t={t} seed={20 + k} walking={t * 7 + k} expression={k % 2 ? 'smile' : 'neutral'} gaze={{x: sp > 0 ? 0.6 : -0.6, y: 0}} rim={0.7} rimColor={k % 2 ? P.neonPink : P.turquoise} />
        ))}
        {/* a happy couple and friends */}
        <g>
          <Person i={1} x={60 - 30 * t} y={AVENUE_Y - 60} s={0.82} t={t} seed={31} walking={t * 7} expression="grin" gaze={{x: 0.7, y: 0}} rim={0.8} rimColor={P.neonPink} />
          <Person i={0} x={-110 - 30 * t} y={AVENUE_Y - 60} s={0.82} t={t} seed={32} walking={t * 7 + 1} expression="smile" gaze={{x: 0.6, y: 0}} rim={0.8} rimColor={P.turquoise} />
        </g>
      </Plane>
      <Plane cam={cam} blur={prog(t, sigues, sigues + 0.4) * 2 * (1 - prog(t, ella, ella + 0.6))}>
        {/* she (or someone like her) in a pocket of warm light */}
        <g opacity={0.25 + 0.75 * seen}>
          <Glow x={880} y={1270} r={300} c={M.gold} o={0.45 * seen * (1 - swap * 0.8)} />
          <g opacity={1 - swap}>
            <Her x={880} y={AVENUE_Y - 120} s={0.78} t={t} seed={7} expression="neutral" gaze={{x: -0.5, y: 0}} rim={1} rimColor={M.gold} lightSide={-1} />
          </g>
          {swap > 0 && (
            <g opacity={swap}>
              <Person i={3} x={880} y={AVENUE_Y - 120} s={0.78} t={t} seed={33} expression="neutral" gaze={{x: 0.6, y: 0}} rim={0.6} rimColor={P.violet} lightSide={-1} />
            </g>
          )}
        </g>
      </Plane>
      <Plane cam={cam}>
        <Him x={540} y={AVENUE_Y} t={t} seed={3} walking={t < sigues ? t * 7 : undefined} headphones={0.3} expression={himExpr} gaze={t < sigues - 0.3 ? {x: Math.sin(t * 1.5) * 0.5, y: 0.1} : {x: 0.85, y: -0.15}} pose={{tilt: t > sigues ? 4 : 0}} rim={1} rimColor={t > sigues && t < ella ? M.gold : P.turquoise} lightSide={1} />
      </Plane>
      {/* close passers-by sweeping past the lens */}
      <Plane cam={C(540, 1300, 1)} blur={10}>
        <Person i={2} x={-300 + 900 * t} y={2300} s={1.8} t={t} seed={40} walking={t * 7} rim={0.8} rimColor={P.neonPink} />
        <Person i={4} x={1700 - 1000 * t} y={2320} s={1.9} t={t} seed={41} walking={t * 7} rim={0.8} rimColor={P.turquoise} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — headphones close-up → luminous wave → song card */
export const S02: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[1];
  const cardAt = sc.from + 1.0;
  const cam = camKf(t, [
    [sc.from - 0.3, C(560, 1180, 2.1)],
    [cardAt + 0.3, C(560, 1120, 2.6)],
  ]);
  const k = spring({frame: (t - cardAt) * 30, fps: 30, config: {damping: 15, stiffness: 110}});
  const tk = interpolate(t, [cardAt + 0.5, cardAt + 1.1], [0, 1], cl);
  const ak = interpolate(t, [cardAt + 0.8, cardAt + 1.4], [0, 1], cl);
  const cardIn = prog(t, cardAt - 0.2, cardAt + 0.4);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - cardIn}}>
        <Plane cam={cam} blur={6}>
          <NeonAvenue t={t} />
        </Plane>
        <Plane cam={cam}>
          <Him x={540} y={AVENUE_Y} t={t} seed={3} headphones={1} expression="wistful" closeEyes={0.4} gaze={{x: 0, y: 0.3}} pose={{tilt: -3}} rim={1} rimColor={P.violet} lightSide={1} />
        </Plane>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: cardIn}}>
        <Screen>
          <Cosmos t={t} />
          <Glow x={540} y={780} r={420} c={COSMOS.purple} o={0.6} />
          <Glow x={540} y={780} r={300} c={COSMOS.fuchsia} o={0.35} />
          {/* animated sound waves around the card */}
          {[0, 1, 2, 3].map((i) => {
            const amp = 40 + i * 18;
            const pts = Array.from({length: 60}).map((_, j) => {
              const x = j * 20 - 60;
              const y = 1250 + i * 26 + Math.sin(j * 0.35 + t * (3 + i) + i) * amp * Math.sin((j / 59) * Math.PI);
              return `${j ? 'L' : 'M'} ${x} ${y}`;
            });
            return <path key={i} d={pts.join(' ')} stroke={[COSMOS.cyan, COSMOS.fuchsia, P.violet, COSMOS.star][i]} strokeWidth={4} fill="none" opacity={0.7 * k} strokeLinecap="round" />;
          })}
          {/* equaliser bars */}
          {Array.from({length: 24}).map((_, i) => {
            const h = 20 + Math.abs(Math.sin(t * 5 + i * 0.7)) * 70 * k;
            return <rect key={i} x={250 + i * 24} y={1180 - h} width={14} height={h} rx={7} fill={i % 2 ? COSMOS.cyan : COSMOS.fuchsia} opacity={0.75} />;
          })}
        </Screen>
        <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{position: 'relative', transform: `scale(${0.8 + 0.2 * k}) rotate(${(1 - k) * -6}deg)`, opacity: k}}>
            <Img src={staticFile('aquelnap/images/portada.jpg')} style={{width: 520, height: 520, borderRadius: 30, objectFit: 'cover', border: '3px solid rgba(255,255,255,0.7)', boxShadow: '0 30px 70px rgba(10,4,40,0.8), 0 0 90px rgba(217,70,239,0.55), 0 0 30px rgba(33,212,253,0.4)'}} />
            <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: `linear-gradient(${110 + t * 20}deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 60%)`}} />
          </div>
          <div style={{marginTop: 46, fontFamily: MONT, fontWeight: 900, fontSize: 92, letterSpacing: 2, color: '#fff', textShadow: '0 0 30px rgba(217,70,239,0.9), 0 6px 0 #15112A', opacity: tk, transform: `translateY(${(1 - tk) * 20}px)`}}>AQUEL NAP ZZZZ</div>
          <div style={{marginTop: 6, fontFamily: MONT, fontWeight: 800, fontSize: 38, letterSpacing: 12, color: COSMOS.cyan, textShadow: '0 0 18px rgba(0,229,255,0.8)', opacity: ak}}>RAUW ALEJANDRO</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ================================================================== 03+04 — rooftop: that night → the dawn farewell */
export const S03: React.FC<{t: number}> = ({t}) => {
  const s3 = SCENES[2];
  const s4 = SCENES[3];
  const perfecto = wordAt(3, 'perfecto');
  const terminar = wordAt(3, 'por');
  const dawn = prog(t, s4.from - 1.0, s4.from + 0.6);
  const hugIn = prog(t, s4.from - 0.2, s4.from + 0.5);
  const sep = prog(t, wordAt(4, 'poquito') + 0.1, wordAt(4, 'sin') + 0.2);
  const hx = lerp(380, 450, hugIn);
  const sx = lerp(700, 640, hugIn) + sep * 120;
  const cam = camKf(t, [
    [s3.from - 0.3, C(420, 1340, 1.15)],
    [perfecto, C(640, 1290, 1.3)],
    [terminar, C(560, 1240, 1.45)],
    [s4.from + 0.4, C(540, 1230, 1.6)],
    [s4.to, C(540, 1270, 1.35)],
  ]);
  const herLaugh = laugh(t, wordAt(3, 'todo') - 0.1, perfecto + 0.9, 1.1);
  const hug = hugIn * (1 - sep);
  const himExpr: Expression = t < terminar - 0.2 ? (herLaugh > 0 ? 'grin' : 'tender') : t < s4.from ? 'wistful' : hug > 0.5 ? 'tender' : sep > 0.2 ? 'sad' : 'calm';
  const herExpr: Expression = t < terminar - 0.2 ? (herLaugh > 0 ? 'grin' : 'smile') : t < s4.from ? 'thoughtful' : hug > 0.5 ? 'tender' : 'sad';
  const handsMeet = sep > 0 && sep < 1;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Rooftop t={t} dawn={dawn} />
        <Him x={hx} y={ROOF_Y} t={t} seed={3} expression={himExpr} closeEyes={hug > 0.5 ? 1 : 0} talk={t > s3.from + 0.5 && t < wordAt(3, 'todo') - 0.2 ? 0.15 + 0.15 * Math.abs(Math.sin(t * 9)) : 0} gaze={t < terminar ? {x: 0.8, y: -0.1} : {x: 0.6, y: 0.2}} pose={{tilt: 6 * hug + (t < terminar ? 3 : 0), headX: 10 * hug, handR: hug > 0.05 ? {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)} : handsMeet ? {x: lerp(150, 260, sep), y: -260} : undefined}} rim={1} rimColor={dawn > 0.5 ? M.coral : P.turquoise} lightSide={-1} />
        <Her x={sx} y={ROOF_Y} t={t} seed={7} expression={herExpr} talk={herLaugh} closeEyes={hug > 0.5 ? 1 : herLaugh > 0 ? 0.6 : 0} gaze={t < terminar - 0.2 ? {x: -0.8, y: -0.1} : t < s4.from ? {x: 0.2, y: -0.8} : {x: -0.6, y: 0.2}} pose={{tilt: -7 * hug + (herLaugh > 0 ? Math.sin(t * 9) * 3 : 0), headX: -10 * hug, bob: herLaugh > 0 ? Math.abs(Math.sin(t * 9)) * 6 : 0, handL: hug > 0.05 ? {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)} : handsMeet ? {x: lerp(-150, -260, sep), y: -260} : undefined}} rim={1} rimColor={dawn > 0.5 ? M.gold : P.neonPink} lightSide={1} />
        <HeartPop x={560} y={1120} k={prog(t, perfecto - 0.3, perfecto + 0.8)} color={M.coral} />
      </Plane>
    </AbsoluteFill>
  );
};

/** Close-up: two hands letting go, fingers slipping apart one by one (dawn light). */
export const S04hands: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const k = prog(t, t0 + 0.2, t1 - 0.2);
  const gap = k * 240;
  return (
    <Screen>
      <defs>
        <linearGradient id="hr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={M.lilac} />
          <stop offset="0.6" stopColor={M.coral} />
          <stop offset="1" stopColor={M.sunset} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#hr-bg)" />
      {[[200, 500, 120], [880, 700, 90], [300, 1400, 100], [820, 1300, 140]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#FFF2D8" opacity={0.18} />)}
      <Glow x={540} y={900} r={420} c={M.gold} o={0.5} />
      <g transform={`translate(${-gap / 2} 0)`}>
        <path d="M -200 1500 Q 150 1200 420 990" stroke={INK} strokeWidth={180} strokeLinecap="round" fill="none" />
        <path d="M -200 1500 Q 150 1200 420 990" stroke="#17141F" strokeWidth={164} strokeLinecap="round" fill="none" />
        <ellipse cx={450} cy={960} rx={100} ry={86} fill={SKIN} stroke={INK} strokeWidth={8} />
        {[0, 1, 2, 3].map((i) => {
          const len = Math.max(50, 190 - i * 10 - prog(t, t0 + 0.2 + i * 0.25, t0 + 0.7 + i * 0.25) * 130);
          return <rect key={i} x={470} y={890 + i * 48 - 20} width={len} height={40} rx={20} fill={SKIN} stroke={INK} strokeWidth={7} />;
        })}
      </g>
      <g transform={`translate(${gap / 2} 0)`}>
        <path d="M 1280 1500 Q 930 1200 660 990" stroke={INK} strokeWidth={170} strokeLinecap="round" fill="none" />
        <path d="M 1280 1500 Q 930 1200 660 990" stroke="#EEDDBF" strokeWidth={154} strokeLinecap="round" fill="none" />
        <ellipse cx={630} cy={985} rx={96} ry={82} fill={SKIN} stroke={INK} strokeWidth={8} />
        {[0, 1, 2].map((i) => {
          const len = Math.max(50, 180 - i * 12 - prog(t, t0 + 0.3 + i * 0.25, t0 + 0.8 + i * 0.25) * 120);
          return <rect key={i} x={610 - len} y={914 + i * 48 - 20 + 24} width={len} height={38} rx={19} fill={SKIN} stroke={INK} strokeWidth={7} />;
        })}
      </g>
    </Screen>
  );
};

/** Wide: she walks away into the dawn, he stays; slow pull back. */
export const S04away: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const u = t - t0;
  const cam = camKf(t, [
    [t0 - 0.3, C(560, 1260, 1.35)],
    [t0 + 2.2, C(620, 1200, 1.0)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Rooftop t={t} dawn={1} />
        <Him x={420} y={ROOF_Y} t={t} seed={3} expression="sad" gaze={{x: 0.8, y: 0.1}} pose={{tilt: 4, handR: {x: 120, y: -250}}} rim={1} rimColor={M.coral} lightSide={1} />
        <Her x={720 + u * 190} y={ROOF_Y - u * 40} s={1 - u * 0.06} t={t} seed={7} walking={t * 7} expression="sad" gaze={{x: -0.3, y: 0.6}} rim={1} rimColor={M.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — café: the empty chair, her memory sits there */
export const S05: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[4];
  const tu = wordAt(5, 'tú');
  const misma = wordAt(5, 'misma');
  const ghost = prog(t, tu - 0.1, tu + 0.6) * (1 - prog(t, wordAt(5, 'vida') - 0.3, misma - 0.3));
  const cam = camKf(t, [
    [sc.from - 0.3, C(540, 1330, 1.08)],
    [tu, C(560, 1310, 1.22)],
    [misma, C(560, 1300, 1.32)],
  ]);
  const himExpr: Expression = t < tu ? 'thoughtful' : ghost > 0.4 ? 'smile' : t < misma ? 'wistful' : 'sad';
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Cafe t={t} />
        <Chair x={330} feetY={CAFE.feetY} />
        <Chair x={760} feetY={CAFE.feetY} />
        {ghost > 0 && (
          <g opacity={ghost}>
            <Glow x={760} y={1300} r={260} c={M.gold} o={0.4} />
            <Her x={760} y={CAFE.feetY} t={t} seed={7} expression="tender" gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: CAFE.seatH, tilt: -6}} rim={1.4} rimColor={M.gold} lightSide={-1} />
          </g>
        )}
        <Him x={330} y={CAFE.feetY} t={t} seed={3} expression={himExpr} gaze={t < tu - 0.6 ? {x: -0.5 + Math.sin(t) * 0.3, y: -0.2} : {x: 0.85, y: 0.1}} pose={{seat: 1, seatH: CAFE.seatH, tilt: 4}} rim={0.9} rimColor={ghost > 0.3 ? M.gold : P.violet} lightSide={1} />
        <CafeTable t={t} />
      </Plane>
    </AbsoluteFill>
  );
};

/** Stars: thousands of possibilities, one star shines brighter — her. */
export const S05stars: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const k = prog(t, t0 + 0.3, t1);
  const cam = camKf(t, [
    [t0, C(540, 960, 1.0)],
    [t1 + 0.3, C(560, 900, 1.6)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Cosmos t={t} />
        <Glow x={560} y={900} r={140 + 240 * k} c={M.gold} o={0.55} />
        <g transform={`translate(560 900) rotate(${t * 20}) scale(${0.6 + k * 1.4})`}>
          <path d="M 0 -60 L 10 -10 L 60 0 L 10 10 L 0 60 L -10 10 L -60 0 L -10 -10 Z" fill="#FFF6DA" />
          <circle r={14} fill="#fff" />
        </g>
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — beach montage */
export const S06walk: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1290, 1.4)],
    [t0 + 2.2, C(540, 1320, 1.2)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Beach t={t} />
        <Him x={420} y={SAND_Y} t={t} seed={3} walking={t * 6.5} expression="grin" gaze={{x: 0.7, y: 0}} pose={{handR: {x: 140, y: -230}}} rim={1.2} rimColor={M.sunset} lightSide={1} />
        <Her x={660} y={SAND_Y} t={t} seed={7} walking={t * 6.5 + Math.PI} expression="smile" gaze={{x: -0.7, y: 0}} pose={{handL: {x: -140, y: -230}}} rim={1.2} rimColor={M.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S06backhug: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(560, 1210, 1.9)],
    [t0 + 1.2, C(560, 1200, 2.1)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={4}>
        <Beach t={t} />
      </Plane>
      <Plane cam={cam}>
        {/* she is behind him, chin over his shoulder, arms around his chest */}
        <Her x={640} y={SAND_Y - 50} t={t} seed={7} expression="tender" gaze={{x: -0.4, y: 0}} pose={{tilt: -10, headX: -20, handL: {x: -210, y: -330}, handR: {x: -40, y: -300}}} rim={1.2} rimColor={M.gold} lightSide={-1} shadow={false} />
        <Him x={500} y={SAND_Y} t={t} seed={3} expression="grin" gaze={{x: 0.5, y: 0}} pose={{tilt: 6, handR: {x: 60, y: -320}}} rim={1.2} rimColor={M.sunset} lightSide={1} />
        {/* her hands holding him, on top */}
        {[430, 600].map((x, i) => <circle key={i} cx={x} cy={SAND_Y - 340 + i * 10} r={12} fill={INK} />)}
        <HeartPop x={560} y={1050} k={prog(t, t0 + 0.1, t0 + 0.9)} color={M.coral} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S06sand: React.FC<{t: number; t0: number; lean: number}> = ({t, t0, lean}) => {
  const k = prog(t, lean - 0.2, lean + 0.4);
  const cam = camKf(t, [
    [t0 - 0.3, C(520, 1360, 1.45)],
    [t0 + 2, C(560, 1340, 1.6)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Beach t={t} />
        <Him x={420} y={SAND_Y + 60} t={t} seed={3} earbud="R" expression={k > 0.5 ? 'tender' : 'grin'} talk={laugh(t, t0, lean - 0.2)} gaze={{x: 0.6, y: 0}} pose={{seat: 1, seatH: 60, tilt: 4 + 6 * k}} rim={1.2} rimColor={M.sunset} lightSide={1} />
        <Her x={700} y={SAND_Y + 60} t={t} seed={7} earbud="L" expression={k > 0.4 ? 'tender' : 'grin'} talk={laugh(t, t0 + 0.1, lean - 0.2, 1.1)} closeEyes={k} gaze={{x: -0.7, y: 0}} pose={{seat: 1, seatH: 60, tilt: -6 - 14 * k, headX: -30 * k, lean: -4 * k}} rim={1.2} rimColor={M.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S06kiss: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(555, 1150, 2.1)],
    [t0 + 1.4, C(555, 1140, 2.35)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={5}>
        <Beach t={t} />
      </Plane>
      <Plane cam={cam}>
        <Glow x={555} y={1050} r={260} c={M.gold} o={0.55} />
        <Him x={420} y={SAND_Y} t={t} seed={3} expression="tender" pose={{tilt: 12, headX: 6, handR: {x: 220, y: -430}}} rim={1.4} rimColor={M.sunset} lightSide={1} />
        <Her x={690} y={SAND_Y} t={t} seed={7} expression="tender" pose={{tilt: -12, headX: -6, handL: {x: -220, y: -430}}} rim={1.4} rimColor={M.gold} lightSide={-1} />
        <HeartPop x={555} y={1060} k={prog(t, t0 + 0.05, t0 + 0.9)} s={1.1} color={P.neonPink} />
        <HeartPop x={620} y={1030} k={prog(t, t0 + 0.4, t0 + 1.3)} s={0.7} color={M.coral} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S06smile: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const fx = 560;
  const fy = SAND_Y - 563;
  const cam = camKf(t, [
    [t0 - 0.3, C(fx, fy + 40, 2.6)],
    [t0 + 1.2, C(fx, fy + 20, 3.0)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={8}>
        <Beach t={t} />
      </Plane>
      <Plane cam={cam}>
        <Her x={fx} y={SAND_Y} t={t} seed={7} expression="grin" gaze={{x: 0.1, y: -0.1}} pose={{tilt: -4}} rim={1.6} rimColor={M.gold} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 85% 30%, ${M.gold} 0%, rgba(255,209,102,0) 45%)`, opacity: 0.45, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — the future that never happened */
const CARDS: [string, number, number, number, number][] = [
  // kind, x, y, w, h (world, universe camera) — kept above and around the couple's heads
  ['viajar', 170, 520, 260, 200],
  ['mar', 900, 470, 260, 200],
  ['casa', 540, 300, 240, 220],
  ['cocinar', 120, 830, 230, 190],
  ['bailar', 960, 800, 230, 190],
  ['despertar', 330, 1260, 220, 170],
  ['montaña', 760, 1270, 220, 170],
];
export const S07: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[6];
  const vivir = wordAt(7, 'querías');
  const lado = wordAt(7, 'lado.');
  const hx = kf(t, [[sc.from - 0.3, 180], [sc.from + 1.2, 400], [vivir + 0.2, 400], [lado + 0.1, 500]]);
  const herIn = prog(t, sc.from + 0.1, sc.from + 0.9);
  const dissolve = prog(t, lado - 0.25, lado + 0.55);
  const reach = prog(t, vivir, lado);
  const holding = t > sc.from + 1.3 && t < vivir;
  const cam = camKf(t, [
    [sc.from - 0.3, C(420, 1080, 1.0)],
    [sc.from + 1.8, C(560, 1040, 0.98)],
    [vivir, C(620, 1050, 1.02)],
    [lado + 0.5, C(560, 1120, 1.3)],
  ]);
  const uniFade = 1 - prog(t, lado + 0.2, sc.to + 0.3) * 0.6;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Universe t={t} fade={uniFade} />
        {CARDS.map(([kind, x, y, w, h], i) => (
          <FutureCard key={kind} kind={kind} x={x} y={y} w={w} h={h} t={t} tilt={(i % 2 ? 4 : -4)} k={prog(t, sc.from + 1.2 + i * 0.45, sc.from + 1.8 + i * 0.45) * (1 - prog(t, lado - 0.1, lado + 0.6))} />
        ))}
        {/* her: luminous, then turning into particles */}
        <g opacity={herIn * (1 - dissolve)}>
          <Glow x={680} y={1100} r={320} c={COSMOS.star} o={0.35} />
          <Her x={680} y={UNI_Y} t={t} seed={7} expression="tender" gaze={{x: -0.8, y: 0}} pose={{tilt: -5, handL: holding ? {x: -150, y: -250} : undefined}} rim={1.5} rimColor={COSMOS.star} lightSide={-1} />
        </g>
        {dissolve > 0 &&
          Array.from({length: 70}).map((_, i) => {
            const a = (i * 137.5 * Math.PI) / 180;
            const rad = 30 + (i % 10) * 26;
            const px = 680 + Math.cos(a) * rad * 0.6 + dissolve * Math.cos(a) * 260;
            const py = UNI_Y - 400 + Math.sin(a) * rad + dissolve * (Math.sin(a) * 200 - 260);
            return <circle key={i} cx={px} cy={py} r={4 + (i % 3) * 2} fill={i % 3 ? COSMOS.star : '#FFF6DA'} opacity={Math.sin(dissolve * Math.PI) * 0.95} />;
          })}
        <Him x={hx} y={UNI_Y} t={t} seed={3} walking={t < sc.from + 1.2 ? t * 7 : undefined} expression={dissolve > 0.4 ? 'worried' : reach > 0.2 ? 'tender' : 'smile'} closeEyes={reach > 0.4 && dissolve < 0.4 ? 0.8 : 0} gaze={{x: 0.85, y: 0}} pose={{tilt: 5, handR: holding ? {x: 150, y: -250} : reach > 0 ? {x: lerp(96, 230, reach), y: lerp(-274, -430, reach)} : undefined, handL: reach > 0 ? {x: lerp(-96, 60, reach), y: lerp(-274, -380, reach)} : undefined}} rim={1.3} rimColor={COSMOS.cyan} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — back to reality: bedroom, hugging a pillow */
export const S08: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[7];
  const wake = prog(t, sc.from + 0.1, sc.from + 0.7);
  const side = sc.from + 0.9;
  const phoneAt = sc.from + 1.7;
  const gaze = t < side ? {x: 0, y: 0} : t < phoneAt ? {x: -0.9, y: 0.2} : {x: 0.9, y: 0.5};
  const cam = camKf(t, [
    [sc.from - 0.3, C(600, 1300, 1.2)],
    [sc.to + 0.3, C(580, 1230, 1.5)],
  ]);
  const pillow = {x: 0, y: -500};
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Bedroom t={t} />
        <Him
          x={BED.x}
          y={BED.feetY}
          t={t}
          seed={3}
          expression={t < phoneAt + 0.3 ? 'tired' : 'sad'}
          closeEyes={1 - wake}
          tears={prog(t, phoneAt + 0.6, phoneAt + 1.4) * 0.35}
          gaze={gaze}
          pose={{seat: 1, seatH: 380, tilt: 3, handL: {x: -70, y: pillow.y + 30}, handR: {x: 70, y: pillow.y + 30}}}
          rim={1.2}
          rimColor={P.turquoise}
          lightSide={-1}
          shadow={false}
          overHead={
            <g>
              <ellipse cx={pillow.x} cy={pillow.y} rx={150} ry={86} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
              <path d={`M ${pillow.x - 120} ${pillow.y - 20} Q ${pillow.x} ${pillow.y + 10} ${pillow.x + 120} ${pillow.y - 24}`} stroke="#D9D2F2" strokeWidth={6} fill="none" />
              <circle cx={pillow.x - 76} cy={pillow.y + 18} r={13} fill={INK} />
              <circle cx={pillow.x + 76} cy={pillow.y + 18} r={13} fill={INK} />
            </g>
          }
        />
        <Blanket t={t} />
        {/* phone on the nightstand lights up: no new messages */}
        <g transform="translate(1240 1424)" opacity={prog(t, phoneAt - 0.1, phoneAt + 0.3)}>
          <Glow x={0} y={0} r={160} c="#BFD3FF" o={0.4} />
          <rect x={-40} y={-10} width={80} height={14} rx={5} fill="#BFD3FF" />
        </g>
      </Plane>
      {t > phoneAt && (
        <div style={{position: 'absolute', top: 1060, right: 160, padding: '18px 26px', borderRadius: 24, background: 'rgba(18,14,58,0.82)', border: '2px solid rgba(191,211,255,0.6)', fontFamily: MONT, fontWeight: 800, fontSize: 30, color: '#E8EEFF', opacity: interpolate(t, [phoneAt, phoneAt + 0.3], [0, 1], cl), boxShadow: '0 0 30px rgba(36,107,253,0.5)'}}>
          Sin mensajes nuevos
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — the window, the moon, rising over the city */
export const S09: React.FC<{t: number; end: number}> = ({t, end}) => {
  const sc = SCENES[8];
  const rise = prog(t, sc.from + 0.2, end - 0.6);
  const pair = prog(t, sc.from + 1.4, sc.from + 2.2) * (1 - prog(t, end - 1.8, end - 0.9));
  const cam = {x: 540, y: lerp(1500, 300, rise), zoom: lerp(1.1, 0.9, rise)};
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CityAbove t={t} />
        {/* constellation of the two of them among the stars */}
        <g opacity={pair} transform="translate(540 420) scale(0.55)">
          <Glow x={0} y={-300} r={400} c={COSMOS.fuchsia} o={0.25} />
          <g opacity={0.55} style={{mixBlendMode: 'screen'}}>
            <Him x={-140} y={0} t={t} seed={3} expression="tender" pose={{tilt: 8, headX: 6, handR: {x: 200, y: -420}}} rim={2} rimColor={COSMOS.star} shadow={false} />
            <Her x={140} y={0} t={t} seed={7} expression="tender" pose={{tilt: -8, headX: -6, handL: {x: -200, y: -420}}} rim={2} rimColor={COSMOS.star} shadow={false} />
          </g>
          {Array.from({length: 18}).map((_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return <circle key={i} cx={Math.cos(a) * 330} cy={-330 + Math.sin(a) * 420} r={5} fill={COSMOS.star} opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />;
          })}
        </g>
      </Plane>
    </AbsoluteFill>
  );
};
/** Short bridge: he stands at the window looking up at the moon (49.6 → rise). */
export const S09window: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1150, 1.1)],
    [t0 + 1.3, C(540, 700, 1.8)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Bedroom t={t} />
        <Him x={540} y={1560} t={t} seed={3} expression="sad" gaze={{x: 0.1, y: -0.9}} pose={{tilt: -4, handR: {x: 110, y: -470}}} rim={1.2} rimColor="#E8E2FF" lightSide={1} shadow={false} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== transitions in screen space */
/** A turquoise wave that sweeps over the frame (beach cuts). */
export const WaveWipe: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = (t - at + 0.35) / 0.7;
  if (k <= 0 || k >= 1) return null;
  const y = lerp(2100, -300, k);
  return (
    <Screen>
      <path d={`M -100 ${y} Q 270 ${y - 120} 540 ${y - 40} Q 810 ${y + 40} 1180 ${y - 80} L 1180 ${y + 700} L -100 ${y + 700} Z`} fill="#21D4FD" opacity={0.85} />
      <path d={`M -100 ${y} Q 270 ${y - 120} 540 ${y - 40} Q 810 ${y + 40} 1180 ${y - 80}`} stroke="#FFFFFF" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M -100 ${y + 260} Q 270 ${y + 160} 540 ${y + 240} Q 810 ${y + 320} 1180 ${y + 200} L 1180 ${y + 1400} L -100 ${y + 1400} Z`} fill="#0E8AA8" opacity={0.9} />
    </Screen>
  );
};
/** Luminous sound wave crossing the frame (scene 1 → 2). */
export const LightWave: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = (t - at + 0.45) / 0.9;
  if (k <= 0 || k >= 1) return null;
  const x0 = lerp(-1200, 1100, k);
  const pts = Array.from({length: 80}).map((_, j) => `${j ? 'L' : 'M'} ${x0 + j * 16} ${960 + Math.sin(j * 0.4 + t * 8) * 140 * Math.sin((j / 79) * Math.PI)}`);
  return (
    <Screen>
      <path d={pts.join(' ')} stroke={COSMOS.cyan} strokeWidth={14} fill="none" opacity={0.9} filter="url(#blur4)" />
      <path d={pts.join(' ')} stroke="#FFFFFF" strokeWidth={5} fill="none" />
      <path d={pts.join(' ')} stroke={COSMOS.fuchsia} strokeWidth={40} fill="none" opacity={0.3} filter="url(#blur14)" />
    </Screen>
  );
};
