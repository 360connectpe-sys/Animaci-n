import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {Glow, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {StringLights} from '../../lacancion/env/Places';
import {BedTop, Blanket, CAFE2, CafeChair, CafeTable2, CafeWarm, DuvetTop, HisRoom, PARK, ROOM, SunsetPark, TOP} from '../../alasnoches/env/Rooms';
import {Banner, ChatCard, typedAt} from '../../alasnoches/components/Phone';
import {laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer, Friend, dancePose} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y, Sparkles} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {Rain} from '../../km/env/World';
import {C, FACE, Plane, Thought, camKf, cut, eyeAt, faceAt, lerp, prog} from '../../mirarte/scenes/common';
import {ALONE, KEY, MEM, SCENES, SHOW, SONG, wordAt} from '../data/timeline';
import {Date, Her, Him, JACKET} from '../components/Cast';
import {GlassFrame, PLAT, TrainStation} from '../env/Places';

const sc = (i: number) => SCENES[i - 1];
const HEAD = STREET_Y - 563;
const SEAT_HEAD = ROOM.feetY - (ROOM.bedSeat + 214 + 119);
const CAFE_HEAD = CAFE2.feetY - (CAFE2.seatH + 333);
const RH = ROOF_Y - 563;
/** A social smile: mouth up, eyes tense (no eye-smile, brows a little knit). */
const FAKE = {...FACE.smile, smile: 0.6, happy: 0, browIn: 0.25, lid: 0.12};

/* ------------------------------------------------------------------ the party (rooftop, neon) */
const Party: React.FC<{t: number; tc?: number}> = ({t, tc = t}) => (
  <g>
    <Rooftop t={tc} dawn={0.05} />
    <StringLights t={tc} x0={-500} x1={540} y={360} sag={90} n={12} color={SHOW.magenta} k={1} />
    <StringLights t={tc} x0={540} x1={1600} y={360} sag={90} n={12} color={SHOW.cyan} k={1} />
    <Glow x={-100} y={1200} r={500} c={SHOW.magenta} o={0.25} />
    <Glow x={1200} y={1200} r={500} c={SHOW.electric} o={0.25} />
    {[-300, 80, 1000, 1380].map((x, i) => (
      <Dancer key={i} i={i + 3} x={x} y={ROOF_Y - 90} s={0.78} t={tc} seed={500 + i} face={FACE.happy} talk={laugh(tc, 0, 999, 0.4)} pose={dancePose(tc, i + 3, 0.8)} gaze={{x: x < 540 ? 0.5 : -0.5, y: 0}} shadow={false} rim={1.6} rimColor={x < 540 ? SHOW.magenta : SHOW.cyan} lightSide={x < 540 ? -1 : 1} />
    ))}
  </g>
);

/* ================================================================== 01 — the smile that hides everything */
export const S01: React.FC<{t: number}> = ({t}) => {
  const importaba = wordAt(1, 'importaba');
  const realidad = wordAt(1, 'realidad');
  const esperando = wordAt(1, 'esperando');
  const joke = 0.9;
  const peek = importaba - 0.2;
  const back = realidad - 0.2;
  const phone = prog(t, peek, peek + 0.3) * (1 - prog(t, back, back + 0.3));
  const shots: [number, ReturnType<typeof C>][] = [
    [0, C(540, 1180, 1.05)],
    [peek - 0.1, C(560, RH + 120, 2.2)],
    [back + 0.6, C(540, RH + 30, 3.0)],
    [esperando + 0.5, C(eyeAt(540, ROOF_Y, -1).x + 40, eyeAt(540, ROOF_Y, -1).y, 4.4)],
  ];
  const cam = t < peek - 0.1 ? camKf(t, [[0, C(300, 1180, 1.0)], [peek - 0.1, C(540, 1150, 1.3)]]) : cut(t, shots, 0.04);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={cam.zoom > 2 ? 6 : 0.5}>
        <Party t={t} />
      </Plane>
      <Plane cam={cam}>
        <Friend i={0} x={300} y={ROOF_Y} t={t} seed={21} face={FACE.happy} talk={laugh(t, joke - 0.4, joke + 1.0, 1) + talking(t, back - 0.2, back + 0.8, 0.7)} pose={{...dancePose(t, 2, 0.4), handR: {x: 170, y: -640 + Math.sin(t * 10) * 30 * prog(t, joke - 0.4, joke) * (1 - prog(t, joke + 0.6, joke + 0.8))}}} gaze={{x: 0.6, y: 0}} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
        <Friend i={3} x={790} y={ROOF_Y} t={t} seed={24} face={FACE.happy} talk={laugh(t, joke, joke + 1.2, 0.8)} pose={dancePose(t, 6, 0.5)} gaze={{x: -0.6, y: 0}} rim={1.8} rimColor={SHOW.cyan} lightSide={1} />
        <Him x={540} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[0, 'happy'], [joke + 0.8, 'happy'], [peek, 'neutral', {wide: 0.2}], [peek + 0.6, 'wistful', {smile: 0}], [back + 0.2, FAKE], [esperando + 0.4, FAKE, {lid: 0.2, wet: 0.2}]])} talk={laugh(t, joke, joke + 0.9, 0.9)} phone={phone} gaze={phone > 0.5 ? {x: 0, y: 0.75} : t > back ? {x: -0.7, y: 0} : {x: 0.4, y: 0}} jacket={JACKET} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
      </Plane>
      <Plane cam={cam}>
        <Sparkles t={t} n={18} colors={[SHOW.magenta, SHOW.cyan, SHOW.orange, '#fff']} />
      </Plane>
      <Feature lines={[['DIJISTE QUE', '#fff'], ['YA NO TE IMPORTABA…', KEY.fake]]} k={prog(t, 0.2, 0.6) * (1 - prog(t, sc(1).to - 0.4, sc(1).to))} top={230} size={70} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — trying to move on (montage) */
export const S02street: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 120 + (t - t0) * 160;
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 200, y: 1150, zoom: 1.1}}>
        <CityStreet t={t} dawn={0.05} />
        {/* digital billboard with the song cover */}
        <g transform={`translate(${x + 260} 640)`}>
          <rect x={-250} y={-200} width={500} height={390} rx={14} fill="#0B0A1E" stroke={INK} strokeWidth={8} />
          <foreignObject x={-236} y={-186} width={472} height={354}>
            <Img src={staticFile('ansiedad/images/portada.jpg')} style={{width: 472, height: 354}} />
          </foreignObject>
          <rect x={-250} y={-200} width={500} height={390} rx={14} fill="none" stroke="#E8322E" strokeWidth={6} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
          <Glow x={0} y={0} r={360} c="#E8322E" o={0.3} />
          <path d="M -10 190 L -10 420 M 10 190 L 10 420" stroke="#14112A" strokeWidth={14} />
        </g>
        <Friend i={1} x={x - 220} y={STREET_Y} t={t} seed={22} face={FACE.happy} talk={laugh(t, t0, t1, 0.7)} walking={(t - t0) * 6 + 1} gaze={{x: 0.6, y: 0}} rim={1.6} rimColor={SHOW.cyan} />
        <Him x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t0 + 1.0, FAKE]])} walking={(t - t0) * 6} gaze={t > t0 + 0.8 ? {x: 0.4, y: -0.6} : {x: -0.5, y: 0}} jacket={JACKET} rim={1.6} rimColor="#E8322E" lightSide={1} />
        <Friend i={2} x={x + 230} y={STREET_Y} t={t} seed={23} face={FACE.happy} talk={talking(t, t0, t1, 0.7)} walking={(t - t0) * 6 + 2} gaze={{x: -0.5, y: 0}} rim={1.6} rimColor="#E8322E" lightSide={1} />
      </Plane>
      <div style={{position: 'absolute', top: 1180, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 40, letterSpacing: 6, color: '#fff', opacity: prog(t, t0 + 0.4, t0 + 0.8) * (1 - prog(t, t1 - 0.3, t1)), textShadow: '0 4px 14px rgba(0,0,0,0.9)'}}>
        {SONG.title} · <span style={{color: '#FF5A50'}}>{SONG.artist}</span>
      </div>
    </AbsoluteFill>
  );
};
export const S02cafe: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => (
  <AbsoluteFill>
    <Plane cam={C(540, 1300, 1.3)}>
      <CafeWarm t={t} warm={0.4} />
      <Friend i={0} x={250} y={CAFE2.feetY} t={t} seed={21} face={FACE.happy} talk={laugh(t, t0, t1, 0.9)} gaze={{x: 0.6, y: 0}} rim={1.5} rimColor={SHOW.orange} lightSide={-1} />
      <Him x={540} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'happy'], [t0 + 0.7, FAKE], [t1 - 0.4, 'wistful', {smile: 0.1}]])} talk={laugh(t, t0 + 0.1, t0 + 0.7, 0.7)} gaze={t > t1 - 0.6 ? {x: 0.2, y: 0.4} : {x: -0.5, y: 0}} jacket={JACKET} rim={1.5} rimColor={SHOW.orange} lightSide={-1} />
      <Friend i={3} x={830} y={CAFE2.feetY} t={t} seed={24} face={FACE.happy} talk={talking(t, t0, t1, 0.8)} gaze={{x: -0.6, y: 0}} rim={1.5} rimColor={SHOW.orange} lightSide={-1} />
    </Plane>
  </AbsoluteFill>
);
export const S02new: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const shake = prog(t, t0 + 0.2, t0 + 0.4) * (1 - prog(t, t0 + 0.8, t0 + 1.0));
  const lost = prog(t, t1 - 0.9, t1 - 0.5);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(545, 1180, 1.35)], [t1 + 0.3, C(470, RH + 80, 2.1)]])}>
        <Party t={t} />
        <Him x={400} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[t0, 'smile', {smile: 0.5}], [t1 - 0.8, FAKE], [t1 - 0.3, 'wistful', {smile: 0.15}]])} gaze={lost > 0.5 ? {x: -0.5, y: 0.3} : {x: 0.8, y: 0}} pose={{handR: {x: lerp(96, 220, shake), y: lerp(-274, -320, shake) + Math.sin(t * 18) * 10 * shake}}} jacket={JACKET} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
        <Date x={680} y={ROOF_Y} t={t} seed={9} face={faceAt(t, [[t0, 'smile'], [t0 + 0.6, 'happy']])} talk={talking(t, t0 + 0.8, t1, 0.6)} gaze={{x: -0.8, y: 0}} pose={{handL: {x: lerp(-96, -220, shake), y: lerp(-274, -320, shake)}}} rim={1.8} rimColor={SHOW.cyan} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — everyone thought he was fine (the posted photo) */
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const pensaron = wordAt(3, 'pensaron');
  const superarla = wordAt(3, 'superarla,');
  const flash = Math.max(0, 1 - Math.abs(t - (pensaron + 0.1)) / 0.1);
  const frozen = t < pensaron + 0.1;
  const snap = pensaron + 0.1;
  const real = prog(t, superarla - 0.3, superarla + 0.5);
  const camT = frozen ? t : snap;
  const post = prog(t, t0, t0 + 0.4) * (1 - prog(t, t0 + 1.0, t0 + 1.4));
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0, C(540, RH + 160, 1.6)], [superarla, C(540, RH + 60, 2.3)]])}>
        <Party t={t} tc={frozen ? t : t} />
        <Friend i={1} x={300} y={ROOF_Y} t={frozen ? t : snap + (t - snap) * 1} seed={22} face={FACE.happy} talk={frozen ? 0.3 : talking(t, snap, sc(3).to, 0.7)} gaze={frozen ? {x: 0.2, y: -0.2} : {x: 0.6, y: 0}} pose={{tilt: 6, handR: {x: 170, y: -650}}} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
        <Friend i={2} x={790} y={ROOF_Y} t={t} seed={23} face={FACE.happy} talk={frozen ? 0.3 : laugh(t, snap, sc(3).to, 0.7)} gaze={frozen ? {x: -0.2, y: -0.2} : {x: -0.6, y: 0}} pose={{tilt: -6}} rim={1.8} rimColor={SHOW.cyan} lightSide={1} />
        <Him x={540} y={ROOF_Y} t={camT} seed={3} face={frozen ? {...FACE.happy, smile: 0.9} : faceAt(t, [[snap, FAKE], [superarla - 0.2, 'wistful', {smile: 0.08, lid: 0.2}], [superarla + 0.4, 'sad', {lid: 0.25}]])} gaze={frozen ? {x: 0, y: -0.2} : {x: 0, y: lerp(0, 0.7, real)}} pose={{tilt: frozen ? 4 : lerp(2, 7, real)}} jacket={JACKET} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.85}} />
      {frozen && (
        <div style={{position: 'absolute', inset: 0, border: '34px solid rgba(12,10,30,0.92)', borderTopWidth: 180, borderBottomWidth: 300, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', top: -140, left: 20, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#fff'}}>Tu historia · {post > 0.3 ? 'Publicado ✓' : 'Publicando…'}</div>
          <div style={{position: 'absolute', bottom: -250, left: 20, right: 20, fontFamily: MONT, fontWeight: 800, fontSize: 30, color: '#fff'}}>♡ 128 &nbsp; 💬 24 &nbsp;&nbsp; «la mejor noche 🔥»</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — when you close the door */
export const S04street: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const x = 300 + (t - t0) * 130;
  return (
    <AbsoluteFill>
      <Plane cam={{x: x + 60, y: 1180, zoom: 1.35}}>
        <CityStreet t={t} dawn={0} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={x - 300 + i * 420} cy={STREET_Y + 40 + (i % 2) * 30} rx={160} ry={20} fill={i % 2 ? SHOW.magenta : '#FFC27A'} opacity={0.25} />)}
        <Him x={x} y={STREET_Y} t={t} seed={3} back walking={(t - t0) * 5} pose={{tilt: 5}} jacket={JACKET} wet={0.5} rim={1.4} rimColor={ALONE.warm} lightSide={1} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(30,50,110,0.22)', mixBlendMode: 'multiply'}} />
      <Rain t={t} k={0.8} />
    </AbsoluteFill>
  );
};
export const S04home: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const close = t0 + 0.5;
  const keys = t0 + 1.4;
  const off = prog(t, t0 + 1.8, t0 + 2.4);
  const sit0 = t0 + 2.6;
  const sit = prog(t, sit0, sit0 + 0.6);
  const x = t < keys ? lerp(1640, 1180, prog(t, t0, keys)) : lerp(1180, 820, prog(t, keys + 0.8, sit0));
  const door = 1 - prog(t, close - 0.3, close + 0.1);
  const slump = prog(t, sit0 + 0.6, t1);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(1400, 1160, 1.15)], [keys + 0.5, C(1050, 1150, 1.2)], [t1 + 0.3, C(820, SEAT_HEAD + 120, 1.75)]])}>
        <HisRoom t={t} v={1} clock="2:47" lamp={0.45} monitor={0} door={door} doorLight={0.35 * door} />
        <Him x={x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, FAKE], [close + 0.2, 'neutral', {smile: 0}], [sit0, 'tired', {lid: 0.3}], [sit0 + 1.0, 'sad', {lid: 0.35}]])} walking={(t > t0 && t < keys - 0.1) || (t > keys + 0.8 && t < sit0) ? (t - t0) * 5 : undefined} gaze={{x: -0.3, y: lerp(0.2, 0.7, slump)}} pose={{seat: sit, seatH: ROOM.bedSeat, tilt: lerp(2, 10, slump), lean: 3 * slump, handR: t > keys - 0.3 && t < keys + 0.3 ? {x: 200, y: -180} : undefined}} jacket={{...JACKET, k: 1 - off}} rim={1.4} rimColor={ALONE.warm} lightSide={1} />
        {t > keys && (
          <g transform="translate(1180 1432)">
            <circle cx={0} cy={-6} r={14} fill="none" stroke="#E8C870" strokeWidth={5} />
            <rect x={10} y={-10} width={36} height={10} rx={3} fill="#E8C870" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {off > 0.5 && <path d={`M 1300 1640 q 60 -40 140 -10 q 40 20 10 40 z`} fill={JACKET.color} stroke={INK} strokeWidth={5} />}
      </Plane>
      <AbsoluteFill style={{background: `rgba(10,20,60,${0.25 * prog(t, close, close + 0.6)})`, mixBlendMode: 'multiply'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — waiting for a notification (top-down bed) */
export const S05: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(5).from;
  const notif = wordAt(5, 'notificación');
  const nunca = wordAt(5, 'nunca');
  const screens: [number, number][] = [
    [t0, t0 + 0.9],
    [t0 + 1.3, nunca + 0.2],
  ];
  const on = screens.some(([a, b]) => t >= a && t < b) ? 1 : 0;
  const typed = typedAt(t, [
    [notif - 0.6, 'Hola, sé que no'],
    [notif + 1.2, ''],
  ]);
  const clock = t < t0 + 2 ? '1:12' : t < notif + 0.6 ? '2:40' : '3:58';
  const chest = prog(t, nunca + 0.2, nunca + 0.7);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(TOP.leftX + 60, 1380, 1.3)], [sc(5).to + 0.3, C(TOP.leftX + 40, 1300, 1.6)]])}>
        <BedTop t={t} warm={0} />
        <Him x={TOP.leftX} y={TOP.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'tired', {bags: 0.3}], [t0 + 1.4, 'hope', {bags: 0.3}], [notif + 0.4, 'insecure', {bags: 0.3}], [nunca, 'sad', {bags: 0.4, lid: 0.3}]])} phone={on * (1 - chest)} gaze={on ? {x: 0, y: 0.7} : {x: 0, y: -0.2}} pose={{tilt: 4, ...(chest > 0.05 ? {handL: {x: -40, y: -300}, handR: {x: 40, y: -300}} : {})}} rim={1.4} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
        <DuvetTop t={t} warm={0} her={0} />
        <Glow x={TOP.leftX} y={TOP.feetY - 520} r={260} c="#BFD3FF" o={0.3 * on} />
      </Plane>
      <div style={{position: 'absolute', top: 120, right: 160, padding: '10px 24px', borderRadius: 20, background: 'rgba(10,10,30,0.7)', fontFamily: MONT, fontWeight: 900, fontSize: 40, color: '#FF5A6E', letterSpacing: 2}}>{clock}</div>
      <ChatCard top={250} left={250} width={560} k={on * prog(t, t0 + 1.4, t0 + 1.9) * (1 - prog(t, nunca - 0.3, nunca + 0.1))} msgs={[{me: false, text: 'jaja tú siempre 🙈', when: '12 SEP'}, {me: true, text: 'te extraño', when: 'HACE 3 MESES'}]} typed={typed} status="últ. vez hace 3 meses" />
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — looking for her in someone else (café, match cut) */
export const S06: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(6).from;
  const solamente = wordAt(6, 'solamente');
  const ella = wordAt(6, 'ella,');
  const mem = prog(t, solamente - 0.4, solamente + 0.2) * (1 - prog(t, ella + 0.1, ella + 0.6));
  const cam = camKf(t, [[t0 - 0.3, C(545, 1300, 1.35)], [solamente, C(545, CAFE_HEAD + 120, 1.75)], [sc(6).to + 0.3, C(400, CAFE_HEAD + 60, 2.0)]]);
  const common = (warm: number) => (
    <>
      <CafeWarm t={t} warm={warm} />
      <CafeChair x={CAFE2.himX} warm={warm} />
      <CafeChair x={CAFE2.herX} warm={warm} />
    </>
  );
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        {common(0.35)}
        <Date x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={9} face={faceAt(t, [[t0, 'happy']])} talk={talking(t, t0, sc(6).to, 0.6)} gaze={{x: -0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -5, handR: {x: 110, y: -300 + Math.sin(t * 4) * 20}}} rim={1.6} rimColor={SHOW.cyan} lightSide={1} />
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, FAKE], [solamente - 0.2, 'wistful', {smile: 0.2}], [ella + 0.4, FAKE, {smile: 0.4}]])} gaze={t > solamente - 0.6 && t < ella + 0.3 ? {x: 0.2, y: 0.6} : {x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 3, handR: {x: 95, y: -290}}} jacket={JACKET} rim={1.6} rimColor={SHOW.cyan} lightSide={1} />
        <CafeTable2 t={t} warm={0.3} steam={0} />
      </Plane>
      {mem > 0.01 && (
        <AbsoluteFill style={{opacity: mem}}>
          <Plane cam={cam}>
            {common(1)}
            <Her x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={FACE.happy} talk={laugh(t, solamente, ella, 0.8)} gaze={{x: -0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -6}} rim={1.8} rimColor={MEM.gold} lightSide={-1} />
            <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={FACE.happy} talk={laugh(t, solamente + 0.2, ella, 0.7)} gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4, handR: {x: 95, y: -290}}} rim={1.8} rimColor={MEM.gold} lightSide={-1} />
            <CafeTable2 t={t} warm={1} steam={0} />
          </Plane>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(255,210,140,0.45) 100%)'}} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — nothing filled the void */
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const salida = wordAt(7, 'salida');
  const abrazo = wordAt(7, 'abrazo');
  const vacio = wordAt(7, 'vacío.');
  if (t < salida - 0.2) {
    return (
      <AbsoluteFill>
        <Plane cam={C(540, 1300, 1.3)}>
          <CafeWarm t={t} warm={0.35} />
          <Friend i={1} x={250} y={CAFE2.feetY} t={t} seed={22} face={FACE.happy} talk={laugh(t, t0, salida, 0.9)} gaze={{x: 0.6, y: 0}} rim={1.4} rimColor={SHOW.orange} lightSide={-1} />
          <Him x={540} y={CAFE2.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'wistful', {smile: 0.1, lid: 0.2}]])} gaze={{x: 0.2, y: 0.5}} jacket={JACKET} rim={1.4} rimColor={SHOW.orange} lightSide={-1} />
          <Friend i={0} x={830} y={CAFE2.feetY} t={t} seed={21} face={FACE.happy} talk={talking(t, t0, salida, 0.9)} gaze={{x: -0.6, y: 0}} rim={1.4} rimColor={SHOW.orange} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
    );
  }
  if (t < abrazo - 0.3) {
    const x = 300 + (t - salida) * 90;
    return (
      <AbsoluteFill>
        <Plane cam={{x: x + 80, y: 1180, zoom: 1.3}}>
          <CityStreet t={t} dawn={0.4} />
          {[1, 4, 6, 9, 12].map((i, k) => (
            <Dancer key={i} i={i} x={-500 + k * 450 + (t - salida) * (k % 2 ? -110 : 120)} y={STREET_Y - (k % 2) * 60} s={0.85 - (k % 2) * 0.1} t={t} seed={540 + i} face={FACE.happy} talk={0.2} walking={(t - salida) * 6 + k} gaze={{x: k % 2 ? -0.6 : 0.6, y: 0}} shadow={false} rim={1.2} rimColor={SHOW.orange} />
          ))}
          <Him x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[salida, 'tired', {lid: 0.3}]])} walking={(t - salida) * 4.4} gaze={{x: 0.1, y: 0.8}} pose={{tilt: 6, handL: {x: -80, y: -250}, handR: {x: 80, y: -250}}} jacket={JACKET} rim={1.4} rimColor={SHOW.orange} />
        </Plane>
      </AbsoluteFill>
    );
  }
  const hug = prog(t, abrazo - 0.3, abrazo + 0.2);
  const mem = prog(t, abrazo + 0.3, abrazo + 0.7) * (1 - prog(t, vacio - 0.3, vacio + 0.2));
  const pull = prog(t, vacio, sc(7).to + 0.3);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[abrazo - 0.3, C(560, RH + 120, 2.0)], [vacio, C(560, RH + 120, 2.1)], [sc(7).to + 0.3, C(560, 1150, 1.0)]])}>
        <Party t={t} />
        <Him x={lerp(470, 490, hug)} y={ROOF_Y} t={t} seed={3} face={faceAt(t, [[abrazo - 0.3, FAKE], [abrazo + 0.3, 'tender', {smile: 0.2}], [vacio, 'wistful', {lid: 0.3}]])} closeEyes={hug > 0.6 && pull < 0.2 ? 1 : 0} gaze={{x: 0.6, y: 0}} pose={{tilt: 6 * hug, headX: 8 * hug}} jacket={JACKET} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
        <Friend i={0} x={lerp(700, 640, hug)} y={ROOF_Y} t={t} seed={21} face={FACE.happy} closeEyes={hug > 0.6 ? 0.8 : 0} gaze={{x: -0.6, y: 0}} pose={{tilt: -8 * hug, headX: -10 * hug, handL: {x: lerp(-96, -250, hug), y: lerp(-274, -450, hug)}}} rim={1.8} rimColor={SHOW.cyan} lightSide={1} />
      </Plane>
      {mem > 0.01 && (
        <AbsoluteFill style={{opacity: mem}}>
          <Plane cam={C(560, 1300, 1.7)}>
            <SunsetPark t={t} />
            <Him x={465} y={PARK.feetY + 130} t={t} seed={3} face={FACE.tender} closeEyes={1} pose={{tilt: 8, headX: 12, handR: {x: 240, y: -460}}} rim={2} rimColor={MEM.gold} lightSide={1} />
            <Her x={645} y={PARK.feetY + 130} t={t} seed={7} face={FACE.tender} closeEyes={1} pose={{tilt: -9, headX: -12, handL: {x: -240, y: -440}}} rim={2} rimColor={MEM.gold} lightSide={-1} />
          </Plane>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(255,210,140,0.5) 100%)'}} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 20%, rgba(10,10,40,${0.6 * pull}) 80%)`}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — if she wrote again (imagined) */
export const S08: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(8).from;
  const volvia = wordAt(8, 'volvía');
  const olvidarias = wordAt(8, 'olvidarías');
  const prometiste = wordAt(8, 'prometiste');
  const buzz = volvia - 0.5;
  const dream = prog(t, volvia + 0.6, volvia + 1.1) * (1 - prog(t, prometiste - 0.3, prometiste + 0.1));
  const back = t > prometiste - 0.1;
  const roomFace = faceAt(t, [[t0, 'tired', {lid: 0.3}], [buzz + 0.2, 'surprise', {wide: 0.8, mouthO: 0}], [buzz + 0.8, 'happy', {smile: 0.8}], [prometiste + 0.2, 'confused'], [prometiste + 0.9, 'sad', {lid: 0.3, wet: 0.35}]]);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(560, SEAT_HEAD + 160, 1.6)], [buzz + 0.6, C(560, SEAT_HEAD + 90, 2.2)], [sc(8).to + 0.3, C(560, SEAT_HEAD + 60, 2.6)]])}>
        <HisRoom t={t} v={0} clock="3:12" lamp={0.2} monitor={0} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={roomFace} phone={1} gaze={{x: 0, y: t > buzz && t < volvia + 0.6 ? 0.2 : 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: t > buzz && !back ? -2 : 7}} rim={1.6} rimColor="#BFD3FF" lightSide={1} shadow={false} />
        <Blanket t={t} y={70} />
      </Plane>
      <Banner top={180} k={prog(t, buzz, buzz + 0.25) * (1 - prog(t, volvia + 0.6, volvia + 0.9))} app="Mensajes" title="Ella 🤍" body="Hola… ¿podemos hablar?" glow={MEM.gold} />
      {dream > 0.01 && (
        <AbsoluteFill style={{opacity: dream}}>
          <Plane cam={C(560 + Math.sin(t * 0.8) * 80, 1300, 1.6 + 0.1 * Math.sin(t * 0.5))}>
            <SunsetPark t={t} />
            {(() => {
              const k = prog(t, volvia + 1.0, olvidarias);
              return (
                <>
                  <Him x={lerp(380, 465, k)} y={PARK.feetY + 130} t={t} seed={3} face={faceAt(t, [[volvia, 'happy'], [olvidarias, 'tender', {smile: 0.5}]])} closeEyes={k > 0.8 ? 1 : 0} gaze={{x: 0.7, y: 0}} pose={{tilt: 8 * k, headX: 12 * k, handR: {x: lerp(96, 240, k), y: lerp(-274, -460, k)}}} rim={2.2} rimColor={MEM.gold} lightSide={1} />
                  <Her x={lerp(730, 645, k)} y={PARK.feetY + 130} t={t} seed={7} face={faceAt(t, [[volvia, 'happy'], [olvidarias, 'tender']])} closeEyes={k > 0.8 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -9 * k, headX: -12 * k, handL: {x: lerp(-96, -240, k), y: lerp(-274, -440, k)}}} rim={2.2} rimColor={MEM.gold} lightSide={-1} />
                </>
              );
            })()}
          </Plane>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(255,214,160,0.55) 100%)'}} />
        </AbsoluteFill>
      )}
      {back && <div style={{position: 'absolute', top: 200, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 30, color: '#9A94C8', opacity: prog(t, prometiste + 0.3, prometiste + 0.7)}}>Sin notificaciones nuevas</div>}
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — you still loved her (the drawer) */
const DrawerItems: React.FC<{t: number}> = ({t}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill="#2A1A14" />
    <rect x={60} y={420} width={960} height={1080} rx={20} fill="#4A2E20" stroke={INK} strokeWidth={10} />
    <rect x={90} y={450} width={900} height={1020} rx={14} fill="#3A2218" />
    <g transform="translate(330 760) rotate(-8)">
      <rect x={-170} y={-200} width={340} height={400} fill="#FFF6E6" stroke={INK} strokeWidth={6} />
      <rect x={-150} y={-180} width={300} height={290} fill={MEM.pink} />
      <circle cx={-50} cy={-40} r={50} fill="#FFF8EF" stroke={INK} strokeWidth={5} />
      <circle cx={60} cy={-40} r={50} fill="#FFF8EF" stroke={INK} strokeWidth={5} />
      <path d="M 10 -90 Q 60 -140 110 -90 L 110 0 L 10 0 Z" fill="#3E2418" />
    </g>
    <g transform="translate(740 700) rotate(10)">
      <rect x={-150} y={-60} width={300} height={120} rx={10} fill={MEM.sky} stroke={INK} strokeWidth={6} />
      <text x={0} y={14} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={38} fill="#123">CINE · F12</text>
    </g>
    <g transform="translate(700 1120) rotate(-6)">
      <rect x={-160} y={-120} width={320} height={240} fill={MEM.cream} stroke={INK} strokeWidth={6} />
      <text x={0} y={-10} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={34} fill="#5A3A2A">no olvides</text>
      <text x={0} y={40} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={34} fill="#5A3A2A">sonreír ♡</text>
    </g>
    <g transform="translate(320 1220) rotate(20)">
      <rect x={-90} y={-16} width={180} height={32} rx={16} fill={MEM.green} stroke={INK} strokeWidth={6} />
      <circle cx={-60} cy={0} r={10} fill="#fff" />
    </g>
    <ellipse cx={540} cy={900} rx={600} ry={500} fill={ALONE.warm} opacity={0.12 + 0.03 * Math.sin(t * 2)} />
  </svg>
);
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const amabas = wordAt(9, 'amabas,');
  const items = t < amabas + 0.4;
  const thumb = Math.sin(t * 1.6) * 14;
  return (
    <AbsoluteFill>
      {items ? (
        <AbsoluteFill style={{transform: `scale(${1 + 0.05 * prog(t, t0, amabas)})`}}>
          <DrawerItems t={t} />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill>
          <Plane cam={camKf(t, [[amabas + 0.4, C(560, SEAT_HEAD + 150, 1.9)], [sc(9).to + 0.3, C(560, SEAT_HEAD + 60, 2.6)]])}>
            <HisRoom t={t} v={0} clock="3:30" lamp={0.55} monitor={0} />
            <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[amabas + 0.4, 'tender', {smile: 0.25}], [amabas + 1.6, 'wistful', {smile: 0.15, wet: 0.5}]])} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6, handL: {x: -60, y: -470}, handR: {x: 60 + thumb * 0.3, y: -470}}} rim={1.6} rimColor={ALONE.warm} lightSide={1} shadow={false} />
            <g transform={`translate(${ROOM.x} ${ROOM.feetY - 470 - 30}) rotate(-4)`}>
              <rect x={-70} y={-80} width={140} height={170} fill="#FFF6E6" stroke={INK} strokeWidth={5} />
              <rect x={-60} y={-70} width={120} height={120} fill={MEM.pink} />
            </g>
            <Blanket t={t} y={70} warm={0.3} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — between staying and leaving (train station) */
export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const pero = wordAt(10, 'pero');
  const imaginar = wordAt(10, 'imaginar');
  const estuviera = wordAt(10, 'estuviera.');
  const train = prog(t, imaginar - 0.3, estuviera + 0.6);
  const step = prog(t, pero, pero + 0.8);
  const x = 420 + step * 120;
  const mems = 1 - prog(t, imaginar + 0.4, imaginar + 0.9);
  const look = t < pero ? {x: -0.8, y: 0} : t < imaginar - 0.2 ? {x: 0.8, y: 0} : {x: -0.8, y: 0};
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(520, 1120, 1.05)], [pero, C(560, 1140, 1.15)], [estuviera, C(560, 1150, 1.25)]])}>
        <TrainStation t={t} train={train} />
        <Him x={x} y={PLAT.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'wistful', {smile: 0.15}], [pero, 'insecure'], [imaginar, 'wistful', {lid: 0.2}], [estuviera, 'sad', {lid: 0.3}]])} walking={step > 0.05 && step < 0.95 ? (t - t0) * 4 : undefined} gaze={look} jacket={JACKET} rim={1.8} rimColor={MEM.gold} lightSide={-1} />
      </Plane>
      {[
        [210, 470, t0 + 0.2],
        [170, 900, t0 + 0.8],
      ].map(([x, y, at], i) => (
        <Thought key={i} k={prog(t, at, at + 0.5) * mems} x={x} y={y} r={150} tint="rgba(255,214,150,0.7)">
          <AbsoluteFill style={{transform: 'translateY(-150px)'}}>
            <Plane cam={C(560, 1300, 1.6)}>
              <SunsetPark t={t} />
              <Him x={i ? 465 : 430} y={PARK.feetY + 130} t={t} seed={3} face={FACE.happy} pose={i ? {tilt: 8, headX: 12, handR: {x: 240, y: -460}} : {}} rim={2} rimColor={MEM.gold} lightSide={1} />
              <Her x={i ? 645 : 680} y={PARK.feetY + 130} t={t} seed={7} face={FACE.happy} pose={i ? {tilt: -9, headX: -12, handL: {x: -240, y: -440}} : {}} rim={2} rimColor={MEM.gold} lightSide={-1} />
            </Plane>
          </AbsoluteFill>
        </Thought>
      ))}
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — wanting to forget, still waiting (days in the same room) */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const span = (sc(11).to - t0) / 6;
  const i = Math.min(5, Math.floor((t - t0) / span));
  const lt = t - t0 - i * span;
  const day = i % 2 === 0;
  const clocks = ['8:10', '1:40', '9:02', '2:15', '7:48', '3:05'];
  const wipe = i > 0 ? prog(lt, 0, 0.35) : 1;
  return (
    <AbsoluteFill style={{background: '#0E0A26'}}>
      <AbsoluteFill style={{clipPath: `circle(${lerp(0, 1300, wipe)}px at 540px 900px)`}}>
        <Plane cam={C(720, 1150, 1.2)}>
          <HisRoom t={t} v={i % 4} clock={clocks[i]} lamp={day ? 0.1 : 0.4} monitor={day ? 0.6 : 0} day={day ? 0.85 : 0} />
          {day ? (
            <Him x={760 + lt * 40} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0 + i * span, FAKE]])} walking={lt * 5} gaze={{x: 0.6, y: 0}} jacket={i === 4 ? {...JACKET, color: '#3A3A4A', shade: '#26262E'} : JACKET} rim={1.2} rimColor="#FFF2C8" lightSide={-1} />
          ) : (
            <>
              <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0 + i * span, 'tired', {bags: 0.2 + i * 0.1, lid: 0.3}]])} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6 + i}} rim={1.4} rimColor="#BFD3FF" lightSide={1} shadow={false} />
              <Blanket t={t} y={70} />
            </>
          )}
        </Plane>
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 120, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 30, letterSpacing: 6, color: day ? '#FFE3A8' : '#9AD9EF', opacity: 0.85}}>{day ? 'DE DÍA, INTENTAS SEGUIR' : 'DE NOCHE, VUELVES A ESPERAR'}</div>
    </AbsoluteFill>
  );
};

/* ================================================================== 12 — the version of yourself you miss (shop window) */
export const S12: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(12).from;
  const tambien = wordAt(12, 'también');
  const version = wordAt(12, 'versión');
  const feliz = wordAt(12, 'feliz');
  const stop = t0 + 1.2;
  const x = t < stop ? 100 + (t - t0) * 360 : 100 + (stop - t0) * 360;
  const ghost = prog(t, tambien - 0.2, version + 0.4) * (1 - prog(t, feliz + 0.6, sc(12).to - 0.2));
  const hand = prog(t, version + 0.2, version + 1.2) * (1 - prog(t, sc(12).to - 1.0, sc(12).to - 0.3));
  const cam = camKf(t, [[t0 - 0.3, C(x, 1150, 1.15)], [stop + 0.4, C(x, HEAD + 180, 1.7)], [feliz, C(x, HEAD + 140, 1.95)]]);
  const handPose = {x: lerp(96, 150, hand), y: lerp(-274, -560, hand)};
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={1}>
        <CityStreet t={t} dawn={0} />
      </Plane>
      <Plane cam={cam}>
        <Him x={x} y={STREET_Y} t={t} seed={3} face={faceAt(t, [[t0, 'tired', {lid: 0.3}], [stop + 0.4, 'wistful', {lid: 0.2}], [version + 0.5, 'tender', {smile: 0.2, wet: 0.4}], [sc(12).to - 0.6, 'wistful', {lid: 0.3}]])} walking={t < stop ? (t - t0) * 5 : undefined} gaze={{x: 0, y: 0}} pose={{handR: handPose}} jacket={JACKET} rim={1.6} rimColor={SHOW.magenta} lightSide={-1} />
      </Plane>
      {/* the reflection in the glass: him, happy, with her (warm, translucent, mirrored) */}
      {ghost > 0.01 && (
        <AbsoluteFill style={{opacity: 0.55 * ghost, mixBlendMode: 'screen', transform: 'scaleX(-1)'}}>
          <Plane cam={{...cam, x: cam.x}}>
            <Glow x={x} y={HEAD + 200} r={420} c={MEM.gold} o={0.4} />
            <Her x={x + 230} y={STREET_Y} t={t} seed={7} face={FACE.happy} gaze={{x: -0.6, y: 0}} pose={{tilt: -8, headX: -10}} rim={2} rimColor={MEM.gold} lightSide={1} />
            <Him x={x} y={STREET_Y} t={t} seed={3} face={FACE.happy} gaze={{x: 0, y: 0}} pose={{tilt: 4, handR: handPose}} rim={2} rimColor={MEM.gold} lightSide={1} />
          </Plane>
        </AbsoluteFill>
      )}
      <GlassFrame t={t} />
      <Feature lines={[['TAMBIÉN EXTRAÑABAS', '#fff'], ['A QUIEN ERAS ANTES', KEY.back]]} k={prog(t, feliz - 0.2, feliz + 0.3)} top={190} size={64} />
    </AbsoluteFill>
  );
};

/* ================================================================== 13 — the question nobody wants to answer */
export const S13: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(13).from;
  const escribiera = wordAt(13, 'escribiera');
  const tendrias = wordAt(13, 'tendrías');
  const buzz = escribiera - 0.4;
  const eye = eyeAt(ROOM.x, ROOM.feetY, -1, ROOM.bedSeat);
  const reach = prog(t, tendrias - 0.2, tendrias + 0.8);
  const shots: [number, ReturnType<typeof C>][] = [
    [t0 - 0.3, C(560, 1160, 1.15)],
    [buzz + 0.4, C(560, SEAT_HEAD + 60, 1.9)],
    [tendrias + 0.9, C(eye.x, eye.y, 6.0)],
  ];
  const cam = cut(t, shots, 0.05);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={0} clock="0:59" lamp={0.25} monitor={0} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'wistful', {lid: 0.25}], [buzz + 0.3, 'surprise', {wide: 0.8, mouthO: 0}], [buzz + 1.2, 'insecure', {wide: 0.4}], [tendrias + 0.6, 'hope', {wide: 0.6, wet: 0.35}]])} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 3, handR: {x: lerp(60, 30, reach), y: lerp(-400, -440, reach)}}} rim={1.6} rimColor="#BFD3FF" lightSide={1} shadow={false} />
        <Blanket t={t} y={70} />
      </Plane>
      <Rain t={t} k={lerp(0.5, 0.1, prog(t, t0, sc(13).to))} n={60} />
      <Banner top={1500} k={prog(t, buzz, buzz + 0.3) * (1 - prog(t, tendrias + 0.8, tendrias + 1.0))} app="Mensajes" title="██████" body="Nuevo mensaje" reveal={0} glow={KEY.notif} />
    </AbsoluteFill>
  );
};

export const FinalQuestion: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(13).from;
  if (t < t0) return null;
  const si = wordAt(13, 'si');
  const tendrias = wordAt(13, 'tendrías');
  const L = (at: number) => prog(t, at - 0.1, at + 0.45);
  const st = {WebkitTextStroke: '10px #140A2A', paintOrder: 'stroke fill'} as const;
  return (
    <>
      <div style={{position: 'absolute', top: 110, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
        <div style={{fontSize: 62, color: '#fff', ...st, opacity: L(si), transform: `translateY(${(1 - L(si)) * 16}px)`}}>SI TE ESCRIBIERA ESTA NOCHE…</div>
        <div style={{fontSize: 74, lineHeight: 1.08, marginTop: 18, color: '#fff', ...st, textShadow: `0 7px 0 #140A2A, 0 0 30px ${KEY.no}`, opacity: L(tendrias), transform: `translateY(${(1 - L(tendrias)) * 16}px)`}}>
          ¿TENDRÍAS EL VALOR DE <span style={{color: KEY.no}}>NO RESPONDERLE?</span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1580, left: 50, right: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: L(tendrias + 1.6)}}>
        <Img src={staticFile('ansiedad/images/portada.jpg')} style={{width: 132, height: 99, borderRadius: 10, border: '2px solid rgba(255,255,255,0.8)'}} />
        <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
          <div style={{fontWeight: 900, fontSize: 26, letterSpacing: 3, color: '#FF5A50'}}>{SONG.title} — {SONG.artist}</div>
          <div style={{fontWeight: 900, fontSize: 32, letterSpacing: 6}}>LO QUE FUIMOS</div>
          <div style={{fontWeight: 800, fontSize: 22}}>@terecordehoy</div>
        </div>
      </div>
    </>
  );
};
