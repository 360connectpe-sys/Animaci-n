import React from 'react';
import {AbsoluteFill} from 'remotion';
import {kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {Expression, toBody} from '../../colapso/components/Stickman';
import {Friend, HeartPop, Her, Him} from '../components/Cast';
import {HandsCloseUp, PhoneCloseUp} from '../components/CloseUps';
import {ApartmentBack, ApartmentFront, BENCH, Bokeh, CAR_SEAT, CarFrame, DECK_Y, Leaves, Park, SOFA, Street, Terrace, WALK_Y, WARM} from '../env/Places';
import {SCENES, wordAt} from '../data/timeline';

const COLD_RIM = '#9BB8E0';
/** Foreground leaves in screen space (closest layer). */
const FgLeaves: React.FC<React.ComponentProps<typeof Leaves>> = (p) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Leaves {...p} />
    </svg>
  </AbsoluteFill>
);
const GOLD = WARM.gold;
/** Laughing mouth: quick open/close pulses while laughing. */
const laugh = (t: number, a: number, b: number) => (t > a && t < b ? 0.25 + 0.3 * Math.abs(Math.sin(t * 11)) : 0);

/* 01 — Hook: night apartment, him on the sofa on his phone, slow push in to his face. */
export const S01: React.FC<{t: number}> = ({t}) => {
  const cam = camKf(t, [
    [0, C(540, 1370, 1.12)],
    [5.9, C(540, 1270, 1.62)],
  ]);
  const cancion = wordAt(1, 'canción');
  const expr: Expression = t < cancion ? 'neutral' : t < 4.2 ? 'thoughtful' : 'wistful';
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <ApartmentBack t={t} />
        <Him x={540} y={SOFA.feetY} t={t} seed={3} pose={{seat: 1, seatH: SOFA.seatH, tilt: 3}} phone={1} expression={expr} gaze={{x: 0, y: t < 4.2 ? 0.7 : 0.4}} rim={0.6} rimColor={COLD_RIM} lightSide={-1} />
        <ApartmentFront t={t} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 02 — He thought he was over her: rooftop party, he laughs with friends, a glance at the phone erases the smile. */
const PartyCast: React.FC<{t: number; himToo?: boolean; persona: number}> = ({t, persona}) => (
  <g>
    <Friend i={0} x={110} y={DECK_Y + 470} t={t} seed={11} expression="grin" talk={laugh(t, 6.0, 7.6)} pose={{tilt: -4, bob: Math.abs(Math.sin(t * 6)) * 4 * (t < 7.6 ? 1 : 0), handR: {x: 60, y: -330}}} gaze={{x: 0.7, y: 0}} rim={0.5} rimColor={GOLD} />
    <Friend i={1} x={960} y={DECK_Y + 470} t={t} seed={12} expression={t < persona ? 'grin' : 'smile'} talk={laugh(t, 6.2, 7.8)} pose={{tilt: 5, handL: {x: -70, y: -340}}} gaze={{x: -0.7, y: 0}} rim={0.5} rimColor={GOLD} />
    <Friend i={2} x={1330} y={DECK_Y + 470} t={t} seed={13} expression="smile" talk={laugh(t, 7.0, 8.2) * 0.8} pose={{tilt: -3}} gaze={{x: -0.9, y: 0}} rim={0.4} rimColor={GOLD} />
  </g>
);
export const S02: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[1];
  const cam = camKf(t, [
    [sc.from - 0.3, C(380, 1300, 1.02)],
    [sc.to + 0.3, C(640, 1290, 1.2)],
  ]);
  const persona = wordAt(2, 'persona');
  const look = prog(t, persona - 0.7, persona - 0.2);
  const expr: Expression = t < persona - 0.6 ? 'smile' : t < persona + 0.4 ? 'neutral' : 'thoughtful';
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={prog(t, persona, sc.to) * 5}>
        <Terrace t={t} />
        <PartyCast t={t} persona={persona} />
      </Plane>
      <Plane cam={cam}>
        <Him x={540} y={DECK_Y + 470} t={t} seed={3} expression={expr} talk={laugh(t, 6.1, 7.4)} phoneOneHand={look} gaze={t > persona - 0.6 ? {x: 0.3, y: 0.8} : {x: Math.sin(t * 0.8) * 0.8, y: 0}} pose={{tilt: t < 7.4 ? Math.sin(t * 5) * 3 : 2}} rim={0.5} rimColor={GOLD} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 03 — The trigger: the party fades out of focus, push in to his eyes, warm light grows in his pupil. */
export const S03: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[2];
  const face = {x: 540, y: DECK_Y + 470 - 563};
  const eye = {x: 540 - 42, y: face.y - 4};
  const cam = camKf(t, [
    [sc.from - 0.3, C(face.x, face.y + 40, 2.3)],
    [wordAt(3, 'todo'), C(face.x, face.y + 10, 3.0)],
    [sc.to + 0.3, C(eye.x, eye.y, 8.5)],
  ]);
  const recordar = wordAt(3, 'recordar');
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={9}>
        <Terrace t={t} />
        <PartyCast t={t} persona={0} />
      </Plane>
      <Plane cam={cam}>
        <Him x={540} y={DECK_Y + 470} t={t} seed={3} expression={t < recordar ? 'thoughtful' : 'wistful'} closeEyes={0} gaze={{x: 0, y: t < recordar ? 0.2 : -0.1}} pose={{tilt: 2}} rim={0.3 + prog(t, recordar, sc.to) * 1.2} rimColor={GOLD} lightSide={1} />
        <circle cx={eye.x} cy={eye.y} r={16} fill={GOLD} opacity={prog(t, recordar + 0.5, sc.to) * 0.7} filter="url(#blur4)" />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${GOLD} 0%, rgba(233,184,114,0) 60%)`, opacity: prog(t, recordar + 0.3, sc.to) * 0.55, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* 04 — Those secret nights: warm street, she waits by the car, he walks to her, they hug. */
export const S04: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[3];
  const meet = sc.from + 1.15;
  const hx = kf(t, [[sc.from - 0.4, 40], [meet, 430]]);
  const sx = kf(t, [[sc.from + 0.5, 800], [meet, 690]]);
  const walking = t < meet ? t * 9 : undefined;
  const sWalk = t > sc.from + 0.5 && t < meet ? t * 9 + 1 : undefined;
  const hug = prog(t, meet - 0.1, meet + 0.35);
  const cam = camKf(t, [
    [sc.from - 0.3, C(420, 1320, 1.05)],
    [sc.to + 0.3, C(560, 1260, 1.38)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Street t={t} sky="night" />
        <Him x={hx} y={WALK_Y} t={t} seed={3} walking={walking} expression={t < meet ? 'smile' : 'tender'} gaze={{x: 0.8, y: 0}} pose={{tilt: 8 * hug, headX: 8 * hug, handR: hug > 0 ? {x: lerp(96, 220, hug), y: lerp(-274, -440, hug)} : undefined}} rim={0.7} rimColor={GOLD} lightSide={1} />
        <Her x={sx} y={WALK_Y} t={t} seed={7} walking={sWalk} expression={t < sc.from + 0.3 ? 'neutral' : t < meet ? 'grin' : 'tender'} gaze={{x: -0.9, y: 0}} pose={{tilt: -9 * hug, headX: -8 * hug, handL: hug > 0 ? {x: lerp(-96, -220, hug), y: lerp(-274, -440, hug)} : undefined}} rim={0.7} rimColor={GOLD} lightSide={-1} />
        <HeartPop x={560} y={1060} k={prog(t, meet + 0.1, meet + 1.0)} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 05E — The kisses: under the street lamp, foreheads together, eyes closed, hearts. */
export const S05kiss: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(555, 1180, 2.0)],
    [t0 + 1.2, C(555, 1170, 2.3)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={6}>
        <Street t={t} sky="night" />
      </Plane>
      <Plane cam={cam}>
        <Him x={420} y={WALK_Y} t={t} seed={3} expression="tender" pose={{tilt: 12, headX: 6, handR: {x: 220, y: -430}}} rim={0.9} rimColor={GOLD} lightSide={1} />
        <Her x={690} y={WALK_Y} t={t} seed={7} expression="tender" pose={{tilt: -12, headX: -6, handL: {x: -220, y: -430}}} rim={0.9} rimColor={GOLD} lightSide={-1} />
        <HeartPop x={555} y={1090} k={prog(t, t0 + 0.05, t0 + 0.9)} s={1.1} />
        <HeartPop x={620} y={1060} k={prog(t, t0 + 0.35, t0 + 1.2)} s={0.7} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 05A — The laughs: parked at night, both laughing inside the car. */
export const S05car: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(560, 1470, 1.42)],
    [t0 + 1.6, C(530, 1480, 1.55)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={8}>
        <Bokeh t={t} />
      </Plane>
      <Plane cam={cam}>
        <Him x={360} y={CAR_SEAT.feetY} t={t} seed={3} expression="grin" talk={laugh(t, t0, t0 + 2)} pose={{seat: 1, seatH: CAR_SEAT.seatH, tilt: 6 + Math.sin(t * 9) * 3, bob: Math.abs(Math.sin(t * 9)) * 6}} gaze={{x: 0.8, y: 0}} rim={0.8} rimColor={GOLD} />
        <Her x={720} y={CAR_SEAT.feetY} t={t} seed={7} expression="grin" talk={laugh(t, t0 + 0.1, t0 + 2) * 1.1} pose={{seat: 1, seatH: CAR_SEAT.seatH, tilt: -6 + Math.sin(t * 8 + 1) * 3, bob: Math.abs(Math.sin(t * 8 + 1)) * 6}} gaze={{x: -0.8, y: 0}} rim={0.8} rimColor={GOLD} lightSide={-1} />
        <CarFrame t={t} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 05B — The complicity: hands intertwined. */
export const S05hands: React.FC<{t: number; t0: number}> = ({t, t0}) => <HandsCloseUp t={t} t0={t0} />;

/* 05CD — Sunset park bench: sharing earbuds, then she rests her head on his shoulder. */
export const S05park: React.FC<{t: number; t0: number; lean: number}> = ({t, t0, lean}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(470, 1330, 1.2)],
    [t0 + 2.8, C(560, 1300, 1.5)],
  ]);
  const k = prog(t, lean - 0.2, lean + 0.5);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Park t={t} cold={0} />
        <Him x={400} y={BENCH.feetY} t={t} seed={3} earbud="R" expression={k > 0.5 ? 'tender' : 'smile'} gaze={{x: 0.6 - 0.6 * k, y: -0.2}} pose={{seat: 1, seatH: BENCH.seatH, tilt: 4 + 6 * k, headX: 10 * k}} rim={1} rimColor={GOLD} lightSide={1} />
        <Her x={700} y={BENCH.feetY} t={t} seed={7} earbud="L" expression={k > 0.4 ? 'tender' : 'smile'} closeEyes={k} gaze={{x: -0.7, y: 0}} pose={{seat: 1, seatH: BENCH.seatH, tilt: -6 - 14 * k, headX: -30 * k, lean: -4 * k}} rim={1} rimColor={GOLD} lightSide={-1} />
        <HeartPop x={560} y={1150} k={prog(t, lean + 0.4, lean + 1.3)} s={0.8} />
      </Plane>
      <FgLeaves t={t} n={10} colors={[WARM.orange, WARM.gold, WARM.rose]} />
    </AbsoluteFill>
  );
};

/* 06 — It ended: sunset street, face to face; she lowers her eyes, he tries to smile, she walks away; warm turns cold. */
export const S06: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[5];
  const termino = wordAt(6, 'terminó');
  const go = termino + 0.4;
  const cold = prog(t, termino, sc.to + 0.2);
  const sx = kf(t, [[go, 700], [sc.to + 0.3, 1220]]);
  const sy = kf(t, [[go, WALK_Y], [sc.to + 0.3, WALK_Y - 90]]);
  const ss = kf(t, [[go, 1], [sc.to + 0.3, 0.8]]);
  const cam = camKf(t, [
    [sc.from - 0.3, C(540, 1210, 1.4)],
    [go, C(560, 1220, 1.3)],
    [sc.to + 0.3, C(620, 1180, 0.98)],
  ]);
  const herExpr: Expression = t < sc.from + 0.6 ? 'wistful' : 'sad';
  const himExpr: Expression = t < sc.from + 0.9 ? 'sad' : t < wordAt(6, 'ambos') ? 'wistful' : 'sad';
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Street t={t} sky="sunset" cold={cold} car={false} />
        <Him x={380} y={WALK_Y} t={t} seed={3} expression={himExpr} gaze={{x: t < go + 1 ? 0.8 : 0.5, y: 0.1}} pose={{tilt: 3}} rim={0.8 * (1 - cold) + 0.4} rimColor={cold > 0.5 ? COLD_RIM : GOLD} lightSide={1} />
        <Her x={sx} y={sy} s={ss} t={t} seed={7} walking={t > go ? t * 7 : undefined} expression={herExpr} gaze={t < sc.from + 0.6 ? {x: -0.8, y: 0} : {x: -0.3, y: 0.9}} pose={{tilt: -4}} rim={0.8 * (1 - cold)} rimColor={GOLD} lightSide={-1} />
      </Plane>
      <FgLeaves t={t} n={8} colors={[WARM.orange, WARM.rose]} />
    </AbsoluteFill>
  );
};

/* 07 — Memories that still make him smile: the photo on his phone, then his face, a sad little smile. */
export const S07phone: React.FC<{t: number; t0: number}> = ({t, t0}) => <PhoneCloseUp t={t} t0={t0} />;
export const S07face: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1290, 2.2)],
    [t0 + 1.8, C(540, 1280, 2.55)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={5}>
        <ApartmentBack t={t} />
      </Plane>
      <Plane cam={cam}>
        <Him x={540} y={SOFA.feetY} t={t} seed={3} phone={1} expression={t < wordAt(7, 'sonreír') - 0.3 ? 'sad' : 'wistful'} gaze={{x: 0, y: 0.65}} pose={{seat: 1, seatH: SOFA.seatH, tilt: 4}} rim={0.6} rimColor={COLD_RIM} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 08 — False recovery: puts the phone down, laughs at himself, looks down, breathes, closes his eyes, one tear. */
export const S08: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[7];
  const rie = wordAt(8, 'ríe');
  const porque = wordAt(8, 'porque');
  const olvidado = wordAt(8, 'olvidado');
  const put = prog(t, sc.from, sc.from + 0.7);
  const table = toBody(540, SOFA.feetY, 1, {seat: 1, seatH: SOFA.seatH}, 600, 1730);
  const handR = put < 1 ? {x: lerp(52, table.x, Math.sin(put * Math.PI)), y: lerp(-104, table.y, Math.sin(put * Math.PI))} : undefined;
  const shake = t > rie && t < rie + 0.9 ? Math.sin((t - rie) * 14) * 8 : 0;
  const breath = Math.sin(prog(t, porque + 0.6, olvidado) * Math.PI) * 8;
  const down = prog(t, porque, porque + 0.6);
  const closed = prog(t, olvidado - 0.2, olvidado + 0.3);
  const cam = camKf(t, [
    [sc.from - 0.3, C(540, 1380, 1.18)],
    [sc.to + 0.3, C(540, 1300, 2.0)],
  ]);
  const expr: Expression = t < rie - 0.2 ? 'sad' : t < porque ? 'wistful' : 'sad';
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <ApartmentBack t={t} />
        <Him x={540} y={SOFA.feetY} t={t} seed={3} phoneOneHand={put < 0.5 ? 1 : 0} expression={expr} talk={t > rie && t < rie + 0.8 ? 0.15 + 0.15 * Math.abs(Math.sin(t * 12)) : 0} closeEyes={closed} tears={prog(t, olvidado + 0.25, olvidado + 0.9) * 0.6} gaze={{x: 0, y: 0.2 + 0.7 * down}} pose={{seat: 1, seatH: SOFA.seatH, tilt: 2 + shake * 0.4 + 5 * down, headX: shake, bob: -breath, handR}} rim={0.6} rimColor={COLD_RIM} lightSide={-1} />
        <ApartmentFront t={t} phoneOnTable={put > 0.5 ? 1 : 0} />
      </Plane>
    </AbsoluteFill>
  );
};

/* 09 — One song was enough: the same park at night, he sits on their bench; for a moment she is there, warm. */
export const S09: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[8];
  const cancion = wordAt(9, 'canción');
  const sit = sc.from + 1.05;
  const hx = kf(t, [[sc.from - 0.4, 40], [sit - 0.3, 420]]);
  const seat = prog(t, sit - 0.3, sit + 0.25);
  const ghost = prog(t, cancion + 0.3, cancion + 0.9) * (1 - prog(t, sc.to - 1.2, sc.to - 0.3));
  const warm = prog(t, cancion + 0.6, cancion + 1.1) * (1 - prog(t, sc.to - 1.1, sc.to - 0.2));
  const cam = camKf(t, [
    [sc.from - 0.3, C(450, 1300, 1.0)],
    [sc.to + 0.3, C(560, 1310, 1.28)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Park t={t} cold={1 - 0.8 * warm} />
        {ghost > 0 && (
          <g opacity={ghost}>
            <circle cx={690} cy={1290} r={260} fill={GOLD} opacity={0.25} filter="url(#blur24)" />
            <Her x={690} y={BENCH.feetY} t={t} seed={7} expression="tender" gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: BENCH.seatH, tilt: -8}} rim={1.2} rimColor={GOLD} lightSide={-1} />
          </g>
        )}
        <Him x={hx} y={BENCH.feetY} t={t} seed={3} walking={seat < 0.05 ? t * 8 : undefined} expression={ghost > 0.3 ? 'wistful' : 'sad'} gaze={ghost > 0.2 ? {x: 0.85, y: 0} : seat > 0.5 ? {x: 0.7, y: 0.4} : {x: 0.3, y: 0.3}} pose={{seat, seatH: BENCH.seatH, tilt: 3}} rim={0.5 + warm} rimColor={warm > 0.3 ? GOLD : COLD_RIM} lightSide={1} />
      </Plane>
      <FgLeaves t={t} n={12} colors={['#65788F', '#9BA8BA', '#405574']} />
      <AbsoluteFill style={{background: '#E9B872', opacity: warm * 0.16, mixBlendMode: 'soft-light'}} />
    </AbsoluteFill>
  );
};

/* 10 — Final reflection: alone on the bench, the empty seat beside him, slow pull back. */
export const S10: React.FC<{t: number; end: number}> = ({t, end}) => {
  const sc = SCENES[9];
  const cam = camKf(t, [
    [sc.from - 0.3, C(560, 1300, 1.28)],
    [end, C(540, 1130, 0.84)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Park t={t} cold={1} />
        {/* her earbud left on the empty half of the bench */}
        <g transform={`translate(700 ${BENCH.feetY - BENCH.seatH - 18})`}>
          <ellipse cx={0} cy={0} rx={12} ry={9} fill="#F4F5F7" stroke="#0E0E16" strokeWidth={4} />
          <circle cx={0} cy={-2} r={40} fill="#E9B872" opacity={0.14 + 0.06 * Math.sin(t * 2)} filter="url(#blur8)" />
        </g>
        <Him x={420} y={BENCH.feetY} t={t} seed={3} expression="sad" closeEyes={t > 44 && t < 45.2 ? 0.8 : 0} gaze={{x: t < 40.5 ? 0.75 : 0.2, y: 0.45}} pose={{seat: 1, seatH: BENCH.seatH, tilt: 4 + 3 * Math.sin(t * 0.4)}} rim={0.6} rimColor={COLD_RIM} lightSide={1} />
      </Plane>
      <FgLeaves t={t} n={16} colors={['#65788F', '#9BA8BA', '#405574']} wind={1.2} />
    </AbsoluteFill>
  );
};
