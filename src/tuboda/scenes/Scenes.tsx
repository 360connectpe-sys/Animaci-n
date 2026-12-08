import React from 'react';
import {AbsoluteFill} from 'remotion';
import {kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {toBody} from '../../colapso/components/Stickman';
import {Silhouette} from '../../caperuza/components/Silhouettes';
import {StickmanBoy} from '../../caperuza/components/StickmanBoy';
import {BED, Bedroom} from '../../caperuza/env/Places';
import {Bride, Heart, Orbit} from '../components/Cast';
import {ChurchExterior, ChurchInterior, DoorWedding, DreamSpace} from '../env/Church';
import {DURATION, SCENES, wordAt} from '../data/timeline';

const TEAL = '#7FD8D0';
const GOLD = '#F2C97D';
const Y_OUT = 1975; // his feet in front of the church

/** Falling petals / gold confetti (world space). */
const Petals: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g opacity={k}>
    {Array.from({length: 46}).map((_, i) => {
      const p = (t * (0.09 + (i % 5) * 0.015) + i * 0.113) % 1;
      const x = ((i * 233) % 1300) - 110 + Math.sin(t * 1.3 + i) * 40;
      const y = 300 + p * 1800;
      return <ellipse key={i} cx={x} cy={y} rx={9} ry={5} transform={`rotate(${(t * 120 + i * 40) % 360} ${x} ${y})`} fill={i % 3 ? GOLD : '#FFFFFF'} opacity={0.85 * Math.sin(p * Math.PI)} />;
    })}
  </g>
);

/* 1 — Hook: from the warm golden open doors, pull back to the cold stormy exterior and him alone. */
export const Scene1: React.FC<{t: number}> = ({t}) => {
  const cam = camKf(t, [
    [0, C(540, 1440, 2.7)],
    [1.2, C(540, 1440, 2.45)],
    [4.4, C(500, 1420, 1.0)],
    [6.4, C(490, 1430, 1.06)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <ChurchExterior t={t} door={1} lightning={[wordAt(1, 'otra') - 0.05]} inside={<DoorWedding t={t} />} />
        <StickmanBoy x={330} y={Y_OUT} t={t} seed={3} pose={{tilt: 4}} expression="sad" gaze={{x: 0.3, y: 0.3}} closeEyes={0.15} rim={0.9} rimColor={GOLD} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 2 — The cold void: medium shot, cold breath; on «se va» a golden heart leaves his chest towards the doors. */
export const Scene2: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[1];
  const cam = camKf(t, [
    [sc.from, C(540, 1490, 1.5)],
    [sc.to, C(540, 1470, 1.72)],
  ]);
  const frio = wordAt(2, 'vacío');
  const va = wordAt(2, 'va');
  const corazon = wordAt(2, 'corazón');
  const out = prog(t, va - 0.2, corazon + 0.4);
  const chest = {x: 540, y: Y_OUT - 444 + 96};
  const target = {x: 640, y: 1150};
  const hx = lerp(chest.x, target.x, out) + Math.sin(out * Math.PI) * 120;
  const hy = lerp(chest.y, target.y, out);
  const glowIn = prog(t, va - 1.0, va - 0.2);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={4}>
        <ChurchExterior t={t} door={1} inside={<DoorWedding t={t} />} />
      </Plane>
      <Plane cam={cam}>
        <StickmanBoy x={540} y={Y_OUT} t={t} seed={3} pose={{tilt: 3 + 4 * out}} expression={t > va ? 'sad' : t > frio ? 'tired' : 'neutral'} gaze={t > va && t < corazon + 0.6 ? {x: 0.4, y: -0.7} : {x: 0, y: 0.3}} vapor={t > frio && t < va ? 0.9 : 0.4} rim={0.7} rimColor={TEAL} lightSide={-1} />
        {t > va - 1.0 && <Heart x={hx} y={hy} s={lerp(0.9, 0.35, out)} glow={glowIn} opacity={glowIn * (1 - prog(t, corazon + 0.2, corazon + 0.8))} />}
        {t > corazon - 0.3 && <Heart x={chest.x} y={chest.y} s={0.5} glow={0} broken={prog(t, corazon - 0.3, corazon + 0.3)} opacity={0.55} />}
      </Plane>
    </AbsoluteFill>
  );
};

/* 3 — Sleepless nights: bedroom in cold teal, the clock jumps, gold icons orbit his head, a ghost of her. */
export const Scene3: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[2];
  const clocks = ['1:12', '2:34', '3:47', '4:58', '5:21'];
  const ci = Math.min(clocks.length - 1, Math.floor(Math.max(0, t - sc.from) / 0.75));
  const vueltas = wordAt(3, 'dándole');
  const loco = wordAt(3, 'loco');
  const ella = wordAt(3, 'ella');
  const speed = t > loco - 0.2 ? 3.2 : 1;
  const shake = t > loco && t < loco + 0.8 ? Math.sin(t * 40) * 6 : 0;
  const cam = camKf(t, [
    [sc.from, C(560, 1340, 1.42)],
    [sc.to, C(560, 1300, 1.62)],
  ]);
  const ghost = prog(t, ella - 0.4, ella + 0.6) * (1 - prog(t, sc.to - 0.6, sc.to));
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Bedroom t={t} clock={clocks[ci]} />
        {ghost > 0 && (
          <g opacity={0.45 * ghost}>
            <Bride x={730} y={BED.feetY} t={t} seed={7} pose={{seat: 1, seatH: BED.seatH}} expression="tender" gaze={{x: -1, y: 0}} glow={1} />
          </g>
        )}
        <StickmanBoy x={480} y={BED.feetY} t={t} seed={3} pose={{seat: 1, seatH: BED.seatH, headX: shake, tilt: shake * 0.5, handL: {x: -60, y: -150}, handR: {x: 60, y: -150}}} expression={t > ella ? 'sad' : t > loco - 0.3 ? 'worried' : 'tired'} gaze={t > ella ? {x: 0.8, y: 0.1} : {x: 0, y: -0.2}} closeEyes={t < vueltas ? 0.3 : 0} rim={0.5} rimColor={TEAL} lightSide={1} />
        <Orbit cx={480 + shake} cy={1277} t={t} speed={speed} k={prog(t, vueltas - 0.3, vueltas + 0.4) * (1 - prog(t, ella, ella + 0.8))} />
      </Plane>
      <AbsoluteFill style={{background: '#14343B', opacity: 0.45, mixBlendMode: 'soft-light'}} />
    </AbsoluteFill>
  );
};

/* 4 — Everyone celebrates at the golden altar while he stands in the cold; then the imagined last dance. */
export const Scene4: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[3];
  const dance = wordAt(4, 'imaginando') - 0.2;
  const celebran = wordAt(4, 'celebran');
  if (t < dance) {
    const cam = camKf(t, [
      [sc.from, C(540, 1330, 0.98)],
      [dance, C(520, 1310, 1.08)],
    ]);
    return (
      <AbsoluteFill>
        <Plane cam={cam}>
          <ChurchInterior t={t} clap={t > celebran - 0.4 ? 1 : 0} />
          <Bride x={470} y={1300} s={0.5} t={t} seed={7} expression="smile" gaze={{x: 1, y: 0}} glow={0.6} />
          <Silhouette x={612} y={1300} s={0.52} t={t} fill="#1A1410" rim="#FFE2A8" armTo={{x: -60, y: -330}} />
          <StickmanBoy x={230} y={2090} s={1.12} t={t} seed={3} pose={{tilt: 6}} expression="sad" gaze={{x: 0.6, y: -0.2}} closeEyes={0.15} rim={0.9} rimColor={TEAL} lightSide={-1} />
        </Plane>
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(20,52,59,0.55) 0%, rgba(20,52,59,0) 45%)'}} />
      </AbsoluteFill>
    );
  }
  const lt = t - dance;
  const sw = Math.sin(lt * 1.5);
  const hx = 430 + sw * 14;
  const bx = 650 + sw * 14;
  const Y = 1780;
  const meet = {x: (hx + bx) / 2, y: Y - 444 + 110};
  const him = {lean: sw * 3, tilt: -4 + sw * 2};
  const her = {lean: sw * 3, tilt: 4 + sw * 2};
  const cam = camKf(lt, [
    [0, C(540, 1370, 1.22)],
    [sc.to - dance, C(540, 1340, 1.42)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <DreamSpace t={t} />
        <Bride x={bx} y={Y} t={t} seed={7} pose={{...her, handL: toBody(bx, Y, 1, her, meet.x, meet.y)}} expression="calm" gaze={{x: -1, y: 0}} glow={1} rim={0.8} rimColor={GOLD} lightSide={-1} />
        <StickmanBoy x={hx} y={Y} t={t} seed={3} pose={{...him, handR: toBody(hx, Y, 1, him, meet.x, meet.y)}} expression="tender" gaze={{x: 1, y: 0}} rim={0.8} rimColor={GOLD} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: '#FFB547', opacity: 0.14, mixBlendMode: 'soft-light'}} />
    </AbsoluteFill>
  );
};

/* 5 — Helplessness: his face in the cold, the ring on her hand, then the doors closing behind him. */
export const Scene5: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[4];
  const ring = wordAt(5, 'ver') - 0.3;
  const doors = wordAt(5, 'que', 1) - 0.4;
  if (t < ring) {
    const cam = camKf(t, [
      [sc.from, C(300, 1640, 1.85)],
      [ring, C(300, 1620, 2.0)],
    ]);
    return (
      <AbsoluteFill>
        <Plane cam={cam} blur={7}>
          <ChurchInterior t={t} />
        </Plane>
        <Plane cam={cam}>
          <StickmanBoy x={300} y={2090} s={1.12} t={t} seed={3} pose={{tilt: 2, handL: {x: -80, y: -230}, handR: {x: 80, y: -230}}} expression="worried" gaze={{x: 0.3, y: 0}} rim={1} rimColor={GOLD} lightSide={1} />
        </Plane>
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(20,52,59,0.6) 0%, rgba(20,52,59,0.1) 60%)'}} />
      </AbsoluteFill>
    );
  }
  if (t < doors) {
    const lt = t - ring;
    const cam = camKf(lt, [
      [0, C(585, 1400, 1.45)],
      [doors - ring, C(585, 1420, 1.62)],
    ]);
    const reach = prog(lt, 0.1, 0.8);
    const handW = {x: 585, y: 1800 - 444 + 150};
    const sparkle = prog(lt, 0.8, 1.1);
    return (
      <AbsoluteFill>
        <Plane cam={cam} blur={8}>
          <ChurchInterior t={t} />
        </Plane>
        <Plane cam={cam}>
          <Bride x={470} y={1800} t={t} seed={7} pose={{handR: {x: lerp(96, 115, reach), y: lerp(-274, -294, reach)}}} expression="smile" gaze={{x: 1, y: 0}} glow={0.8} rim={0.9} rimColor={GOLD} lightSide={1} />
          <Silhouette x={760} y={1800} s={1.0} t={t} fill="#16110D" rim="#FFE2A8" armTo={{x: lerp(-92, -170, reach), y: lerp(-274, -300, reach)}} />
          {sparkle > 0 && (
            <g transform={`translate(${handW.x} ${handW.y})`} opacity={sparkle}>
              <circle r={16} fill="none" stroke={GOLD} strokeWidth={6} />
              {[0, 1, 2, 3].map((i) => <path key={i} d="M 0 -30 L 0 -48" stroke="#FFF3D6" strokeWidth={4} strokeLinecap="round" transform={`rotate(${i * 90 + t * 60})`} />)}
              <circle r={50} fill={GOLD} opacity={0.3} filter="url(#blur8)" />
            </g>
          )}
        </Plane>
      </AbsoluteFill>
    );
  }
  const door = 1 - prog(t, doors + 0.1, sc.to - 0.2);
  const cam = camKf(t, [
    [doors, C(540, 1500, 1.48)],
    [sc.to, C(540, 1490, 1.58)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <ChurchExterior t={t} door={door} inside={<DoorWedding t={t} />} />
        <StickmanBoy x={540} y={Y_OUT} t={t} seed={3} pose={{tilt: 5}} expression="sad" gaze={{x: 0, y: 0.6}} closeEyes={0.2} rim={0.4 + 0.6 * door} rimColor={door > 0.3 ? GOLD : TEAL} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 6 + 7 — Climax outside: the newlyweds leave under falling petals and lightning behind him; slow zoom-in,
 * then on «¿Y tú?» he lifts his eyes to camera; slow zoom-out, hold, fade to black. */
export const Scene67: React.FC<{t: number}> = ({t}) => {
  const s6 = SCENES[5];
  const s7 = SCENES[6];
  const look = wordAt(7, '¿Y') - 0.2;
  const cam =
    t < s7.from
      ? camKf(t, [
          [s6.from, C(540, 1380, 0.98)],
          [s7.from, C(540, 1470, 1.3)],
        ])
      : camKf(t, [
          [s7.from, C(540, 1470, 1.3)],
          [DURATION, C(540, 1360, 0.96)],
        ]);
  const exit = prog(t, s6.from + 0.5, s6.from + 7);
  const lookUp = prog(t, look, look + 0.6);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <ChurchExterior t={t} door={1} lightning={[wordAt(6, 'hay'), wordAt(6, 'lo') + 0.1, wordAt(7, 'rompería')]} />
        <Silhouette x={lerp(520, 330, exit)} y={kf(exit, [[0, 1700], [0.4, 1760], [1, 1850]])} s={lerp(0.32, 0.5, exit)} t={t} hair="long" fill="#FFF3D6" rim="#FFFFFF" walk={t * 6} />
        <Silhouette x={lerp(580, 410, exit)} y={kf(exit, [[0, 1700], [0.4, 1760], [1, 1850]])} s={lerp(0.34, 0.52, exit)} t={t} fill="#1A1410" rim="#FFE2A8" walk={t * 6 + 1} armTo={{x: -60, y: -330}} />
        <Petals t={t} k={prog(t, s6.from, s6.from + 1.5)} />
        <StickmanBoy x={600} y={Y_OUT} t={t} seed={3} pose={{tilt: lerp(6, 0, lookUp)}} expression={t > look ? 'neutral' : 'tired'} gaze={{x: 0, y: lerp(0.7, 0, lookUp)}} closeEyes={t > look ? 0.15 : 0.3} rim={0.8} rimColor={GOLD} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,10,10,0.6) 0%, rgba(4,10,10,0) 40%)'}} />
    </AbsoluteFill>
  );
};
