import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {Glow} from '../../aquelnap/env/World';
import {Blanket, HisRoom, ROOM} from '../../alasnoches/env/Rooms';
import {laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer, Friend} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y, Sparkles} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {C, FACE, Plane, Thought, camKf, faceAt, lerp, prog} from '../../mirarte/scenes/common';
import {DAWN, DREAM, KEY, NIGHTC, REAL, SCENES, SOCIAL, SONG, wordAt} from '../data/timeline';
import {JACKET, Kid, Pal} from '../components/Cast';
import {BUS, Bus, DREAM_Y, DreamLand, DreamTree} from '../env/Worlds';

const sc = (i: number) => SCENES[i - 1];
const BUS_HEAD = BUS.feetY - (BUS.seatH + 333);
const DESK = {x: ROOM.deskX + 360, seat: ROOM.deskSeat};
const DESK_HEAD = ROOM.feetY - (DESK.seat + 333);
const BED_HEAD = ROOM.feetY - (ROOM.bedSeat + 333);
const FLAT = {...FACE.tired, lid: 0.4, smile: 0};

/** A small paper note (worries / goals) floating in the room. */
const Note: React.FC<{x: number; y: number; k: number; text: string; c: string; rot?: number}> = ({x, y, k, text, c, rot = 0}) =>
  k <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x - 120, top: y - 60, width: 240, padding: '16px 14px', borderRadius: 10, background: c, boxShadow: '0 10px 24px rgba(0,0,0,0.4)', opacity: k, transform: `rotate(${rot}deg) scale(${0.8 + 0.2 * k})`, fontFamily: MONT, fontWeight: 900, fontSize: 28, color: '#1A1428', textAlign: 'center'}}>{text}</div>
  );

/* ================================================================== 01 — too young to be this tired (city bus at sunrise) */
export const S01: React.FC<{t: number}> = ({t}) => {
  const joven = wordAt(1, 'joven');
  const cansado = wordAt(1, 'cansado');
  const laughPass = joven - 0.3;
  const cam = camKf(t, [
    [0, C(540, BUS_HEAD - 140, 3.0)],
    [joven - 0.4, C(560, 1200, 1.15)],
    [cansado, C(540, BUS_HEAD + 120, 2.0)],
    [sc(1).to + 0.3, C(540, BUS_HEAD + 100, 2.3)],
  ]);
  const walkers = t > laughPass - 0.4 && t < laughPass + 1.8;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <Bus t={t} />
        {/* young people laughing on the street, seen through the glass */}
        {walkers && (
          <g opacity={prog(t, laughPass - 0.4, laughPass) * (1 - prog(t, laughPass + 1.4, laughPass + 1.8))}>
            {[0, 1, 2].map((i) => <Dancer key={i} i={i + 4} x={1500 - (t - laughPass + 0.4) * 500 + i * 140} y={1100} s={0.55} t={t} seed={700 + i} face={FACE.happy} talk={laugh(t, 0, 999, 0.8)} walking={t * 6 + i} gaze={{x: -0.6, y: 0}} shadow={false} rim={1.4} rimColor={REAL.orange} lightSide={1} />)}
          </g>
        )}
        {/* window reflection of his face */}
        <g opacity={0.25}>
          <Kid x={540} y={BUS.feetY - 380} s={0.9} t={t} seed={5} face={FLAT} gaze={{x: 0.6, y: 0}} headphones={1} shadow={false} />
        </g>
        <Dancer i={1} x={170} y={BUS.feetY} t={t} seed={710} face={FACE.neutral} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: BUS.seatH}} shadow={false} rim={1.6} rimColor={REAL.orange} lightSide={1} />
        <Dancer i={8} x={910} y={BUS.feetY} t={t} seed={711} face={FACE.tired} gaze={{x: -0.3, y: 0.4}} pose={{seat: 1, seatH: BUS.seatH, tilt: 8}} shadow={false} rim={1.6} rimColor={REAL.orange} lightSide={1} />
        <Kid x={540} y={BUS.feetY} t={t} seed={5} face={faceAt(t, [[0, FLAT], [laughPass + 0.3, 'wistful', {lid: 0.3}], [cansado + 0.5, 'tired', {lid: 0.45, bags: 0.4}]])} headphones={1} gaze={t > laughPass && t < laughPass + 1.4 ? {x: 0.8, y: -0.1} : t > laughPass + 1.4 ? {x: 0.4, y: 0.5} : {x: 0.7, y: -0.1}} pose={{seat: 1, seatH: BUS.seatH, tilt: 6 + Math.sin(t * 6) * 0.6, handL: {x: -70, y: -300}, handR: {x: 70, y: -300}}} jacket={JACKET} rim={2} rimColor={REAL.orange} lightSide={1} shadow={false} />
      </Plane>
      <Feature lines={[['¿DEMASIADO JOVEN', '#fff'], ['PARA ESTAR TAN CANSADO?', KEY.young]]} k={prog(t, 0.3, 0.8) * (1 - prog(t, sc(1).to - 0.3, sc(1).to))} top={230} size={66} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — the song (phone → sky-blue world of the cover) */
export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const habla = wordAt(2, 'habla');
  const k = prog(t, t0 + 0.2, habla + 0.3);
  return (
    <AbsoluteFill>
      <Plane cam={C(540, BUS_HEAD + 180, lerp(2.0, 2.8, k))} blur={k * 10}>
        <Bus t={t} />
        <Kid x={540} y={BUS.feetY} t={t} seed={5} face={faceAt(t, [[t0, 'tired', {lid: 0.3}], [habla, 'neutral', {smile: 0.1}]])} headphones={1} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: BUS.seatH, tilt: 4}} jacket={JACKET} rim={2} rimColor={REAL.orange} lightSide={1} shadow={false} />
      </Plane>
      <AbsoluteFill style={{opacity: k, background: 'linear-gradient(180deg, #2E8CE6 0%, #5FB6F2 55%, #FFD34A 100%)'}}>
        {[[100, 300, 260], [780, 420, 220], [300, 1500, 300], [900, 1600, 260]].map(([x, y, r], i) => (
          <div key={i} style={{position: 'absolute', left: x - r + Math.sin(t * 0.6 + i) * 30, top: y - r / 2, width: r * 2, height: r, borderRadius: r, background: '#fff', opacity: 0.9}} />
        ))}
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 260 + (1 - k) * 500, left: 160, width: 680, opacity: k, transform: `rotate(${Math.sin(t * 0.9) * 1.5}deg)`}}>
        <Img src={staticFile('atrapado/images/portada.png')} style={{width: 680, height: 680, borderRadius: 30, border: '6px solid #fff', boxShadow: '0 30px 60px rgba(0,40,90,0.45)'}} />
        <div style={{marginTop: 26, textAlign: 'center', fontFamily: MONT}}>
          <div style={{fontWeight: 900, fontSize: 66, color: '#fff', WebkitTextStroke: '9px #0A2A4A', paintOrder: 'stroke fill'}}>{SONG.title}</div>
          <div style={{fontWeight: 900, fontSize: 40, letterSpacing: 10, color: '#FFD34A', WebkitTextStroke: '6px #0A2A4A', paintOrder: 'stroke fill'}}>{SONG.artist}</div>
          <div style={{fontWeight: 800, fontSize: 24, letterSpacing: 8, color: '#0A2A4A', marginTop: 8}}>LO QUE FUIMOS</div>
        </div>
      </div>
      <Plane cam={C(540, 960, 1)}>
        <Sparkles t={t} n={18} colors={['#FFFFFF', '#FFD34A', DREAM.sky]} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — so many dreams (desk, goals around him) */
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const pero = wordAt(3, 'pero');
  const sentirte = wordAt(3, 'sentirte');
  const tired = prog(t, pero, sentirte);
  const rub = prog(t, sentirte - 0.6, sentirte - 0.2) * (1 - prog(t, sentirte + 0.6, sentirte + 1.0));
  const goals: [number, number, string, string][] = [
    [200, 470, '🎓 terminar mis estudios', DREAM.sky],
    [820, 430, '💡 mis proyectos', DREAM.gold],
    [880, 760, '✈️ viajar', DREAM.pink],
    [180, 800, '🏠 estabilidad', DREAM.emerald],
    [540, 300, '🫂 mi gente', DREAM.lavender],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(DESK.x - 60, DESK_HEAD + 120, 1.9)], [pero, C(DESK.x - 40, DESK_HEAD + 80, 2.1)], [sc(3).to + 0.3, C(DESK.x - 160, 1180, 1.15)]])}>
        <HisRoom t={t} v={3} clock="17:40" lamp={0.5} monitor={0.5} day={0.6} />
        <Kid x={DESK.x} y={ROOM.feetY} t={t} seed={5} face={faceAt(t, [[t0, 'hope', {smile: 0.4}], [t0 + 2.5, 'smile', {smile: 0.5}], [pero, 'insecure'], [sentirte, 'tired', {lid: 0.4, bags: 0.3}]])} closeEyes={rub > 0.5 ? 1 : 0} gaze={{x: -0.6, y: 0.5}} pose={{seat: 1, seatH: DESK.seat, tilt: lerp(3, 10, tired), lean: 4 * tired, handL: rub > 0.05 ? {x: -50, y: -540} : {x: -110, y: -290}, handR: rub > 0.05 ? {x: 50, y: -540} : {x: -40 + Math.sin(t * 9) * 12 * (1 - tired), y: -300}}} rim={1.6} rimColor={REAL.orange} lightSide={-1} shadow={false} />
      </Plane>
      {goals.map(([x, y, text, c], i) => (
        <Note key={i} x={x} y={y} k={prog(t, t0 + 0.6 + i * 0.5, t0 + 1.0 + i * 0.5) * (1 - 0.6 * tired)} text={text} c={c} rot={(i % 2 ? 1 : -1) * 4} />
      ))}
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — the smile everyone knows (friends at sunset → frozen photo → alone) */
export const S04: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(4).from;
  const bromas = wordAt(4, 'bromas');
  const aparentas = wordAt(4, 'aparentas');
  const nada = wordAt(4, 'nada');
  const snap = aparentas - 0.1;
  const frozen = t >= snap && t < nada + 0.1;
  const alone = t >= nada + 0.1;
  const x = 200 + Math.min(t, snap) * 0 + (t - t0) * 0;
  const tt = frozen ? snap : t;
  if (alone) {
    return (
      <AbsoluteFill>
        <Plane cam={camKf(t, [[nada, C(DESK.x - 20, DESK_HEAD + 60, 2.5)], [sc(4).to + 0.3, C(DESK.x - 40, DESK_HEAD + 80, 2.2)]])}>
          <HisRoom t={t} v={2} clock="23:10" lamp={0.4} monitor={0} />
          <Kid x={DESK.x} y={ROOM.feetY} t={t} seed={5} face={faceAt(t, [[nada, 'smile', {smile: 0.6}], [nada + 0.6, 'wistful', {smile: 0.1}], [sc(4).to - 0.2, 'tired', {lid: 0.4}]])} gaze={{x: 0, y: 0.3}} pose={{seat: 1, seatH: DESK.seat, tilt: 6}} rim={1.4} rimColor={NIGHTC.lavender} lightSide={-1} shadow={false} />
        </Plane>
        <AbsoluteFill style={{background: 'rgba(16,27,56,0.35)', mixBlendMode: 'multiply'}} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Plane cam={camKf(tt, [[t0 - 0.3, C(560, 1220, 1.15)], [snap, C(540, STREET_Y - 563 + 120, 1.9)]])}>
        <CityStreet t={tt} dawn={0.6} />
        <Friend i={0} x={x + 40} y={STREET_Y} t={tt} seed={21} face={FACE.happy} talk={frozen ? 0.3 : laugh(tt, bromas, 999, 1)} gaze={{x: 0.5, y: frozen ? -0.2 : 0}} pose={{tilt: 5}} rim={1.8} rimColor={SOCIAL.gold} lightSide={-1} />
        <Kid x={x + 300} y={STREET_Y} t={tt} seed={5} face={frozen ? {...FACE.happy, smile: 0.9} : faceAt(tt, [[t0, 'smile', {smile: 0.6}], [bromas, 'happy'], [bromas + 0.9, 'smile', {smile: 0.5}]])} talk={talking(tt, t0 + 0.2, bromas + 0.6, 0.8)} gaze={{x: frozen ? 0 : 0.3, y: frozen ? -0.2 : 0}} pose={{tilt: frozen ? 4 : 0, handR: {x: 150, y: -560 + Math.sin(tt * 8) * 30 * prog(tt, bromas - 0.3, bromas)}}} jacket={JACKET} headphones={0.3} rim={1.8} rimColor={SOCIAL.gold} lightSide={-1} />
        <Pal x={x + 550} y={STREET_Y} t={tt} seed={9} face={FACE.happy} talk={frozen ? 0.3 : laugh(tt, bromas + 0.1, 999, 1)} gaze={{x: -0.5, y: frozen ? -0.2 : 0}} pose={{tilt: -5, handR: {x: 150, y: frozen ? -700 : -300}}} rim={1.8} rimColor={SOCIAL.gold} lightSide={-1} />
        <Friend i={2} x={x + 800} y={STREET_Y} t={tt} seed={23} face={FACE.happy} talk={frozen ? 0.3 : laugh(tt, bromas, 999, 0.8)} gaze={{x: -0.6, y: frozen ? -0.2 : 0}} rim={1.8} rimColor={SOCIAL.gold} lightSide={-1} />
      </Plane>
      {frozen && <AbsoluteFill style={{border: '30px solid #FFF8EC', borderBottomWidth: 160, boxSizing: 'border-box', boxShadow: 'inset 0 0 60px rgba(0,0,0,0.3)'}} />}
      <AbsoluteFill style={{background: '#fff', opacity: 0.8 * Math.max(0, 1 - Math.abs(t - snap) / 0.1)}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — when night comes (worries fill the room) */
export const S05: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(5).from;
  const noche = wordAt(5, 'noche,');
  const mente = wordAt(5, 'mente');
  const sit = prog(t, noche + 0.3, noche + 1.0);
  const fill = prog(t, mente - 0.4, sc(5).to);
  const worries: [number, number, string, string][] = [
    [200, 400, '📅 lunes 8:00', NIGHTC.lavender],
    [860, 360, '⏰ 3:12', '#FFB0B8'],
    [880, 760, '📝 pendientes ×14', DREAM.gold],
    [170, 760, '¿y si no alcanzo?', '#C8C0E8'],
    [540, 230, '«tú puedes más»', '#A8D8E8'],
    [540, 640, '¿suficiente?', '#E8C8F0'],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(560, BED_HEAD + 160, 1.6)], [mente, C(560 + Math.sin(t * 0.5) * 30, BED_HEAD + 120, 1.75 - 0.25 * fill)]])}>
        <HisRoom t={t} v={0} clock="3:12" lamp={0.15} monitor={0} />
        <Kid x={ROOM.x} y={ROOM.feetY} t={t} seed={5} face={faceAt(t, [[t0, 'tired', {lid: 0.6}], [noche, 'tired', {lid: 0.3}], [mente, 'insecure', {bags: 0.4}], [sc(5).to - 0.4, 'tired', {bags: 0.5, lid: 0.25}]])} closeEyes={t < noche - 0.2 ? 1 : 0} gaze={{x: Math.sin(t * 1.6) * 0.6 * fill, y: -0.2}} pose={{seat: sit, seatH: ROOM.bedSeat, tilt: lerp(14, 4, sit), handL: {x: -80, y: -300}, handR: {x: 80 + Math.sin(t * 5) * 8 * fill, y: -300}}} rim={1.4} rimColor={NIGHTC.lavender} lightSide={1} shadow={false} />
        <Blanket t={t} y={70} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(16,27,56,0.45)', mixBlendMode: 'multiply'}} />
      {worries.map(([x, y, text, c], i) => {
        const a = t * 0.25 + i;
        return <Note key={i} x={x + Math.sin(a) * 30} y={y + Math.cos(a) * 20} k={prog(t, mente - 0.6 + i * 0.25, mente - 0.2 + i * 0.25)} text={text} c={c} rot={Math.sin(a) * 6} />;
      })}
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — the dream begins (the room opens into a landscape) */
export const S06: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(6).from;
  const diferente = wordAt(6, 'diferente,');
  const suficiente = wordAt(6, 'suficiente.');
  const open = prog(t, t0 + 0.6, diferente + 0.6);
  const ease = open * open * (3 - 2 * open);
  const pull = prog(t, diferente + 0.4, suficiente);
  const reveal = lerp(0, 1500, ease);
  return (
    <AbsoluteFill>
      {ease < 1 && (
        <Plane cam={C(560, BED_HEAD + 100, 2.0 + ease * 0.6)}>
          <HisRoom t={t} v={0} clock="3:14" lamp={0.15 + 0.4 * ease} monitor={0} />
          <Kid x={ROOM.x} y={ROOM.feetY} t={t} seed={5} face={faceAt(t, [[t0, 'tired', {bags: 0.4}], [t0 + 0.6, 'tender', {smile: 0.1}]])} closeEyes={t > t0 + 0.4 ? 1 : 0} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 3}} rim={1.4} rimColor={DREAM.gold} lightSide={1} shadow={false} />
          <Glow x={ROOM.x} y={BED_HEAD - 200} r={300} c={DREAM.gold} o={0.5 * ease} />
        </Plane>
      )}
      <AbsoluteFill style={{clipPath: `circle(${reveal}px at 540px 760px)`}}>
        <Plane cam={camKf(t, [[t0, C(540, DREAM_Y - 563 + 120, 2.2)], [diferente + 0.6, C(540, DREAM_Y - 563 + 80, 1.8)], [suficiente + 0.6, C(540, 1120, 0.85)]])}>
          <DreamLand t={t} />
          <Kid x={540} y={DREAM_Y} t={t} seed={5} face={faceAt(t, [[t0, 'tender', {smile: 0.1}], [diferente + 0.8, 'tender', {smile: 0.35}], [suficiente, 'smile', {smile: 0.4}]])} closeEyes={t < diferente + 0.2 ? 1 : 0} gaze={{x: 0.3, y: -0.3}} pose={{tilt: 2 + Math.sin(t) * 1.5}} jacket={JACKET} headphones={1} rim={2.2} rimColor={DREAM.gold} lightSide={1} />
        </Plane>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — a place to breathe (walk, headphones off, the tree) */
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const tranquilo = wordAt(7, 'tranquilo,');
  const sit0 = tranquilo + 0.6;
  const x = t < sit0 ? 260 + (t - t0) * 140 : 260 + (sit0 - t0) * 140;
  const sit = prog(t, sit0, sit0 + 0.7);
  const off = prog(t, tranquilo - 0.6, tranquilo);
  const cam = camKf(t, [[t0 - 0.3, C(x + 160, 1240, 1.15)], [sit0, C(x + 120, 1220, 1.25)], [sc(7).to + 0.3, C(x + 100 + Math.sin(t * 0.4) * 60, DREAM_Y - 400, 1.6)]]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <DreamLand t={t} />
        <DreamTree x={x + 40} y={DREAM_Y} t={t} />
        <Kid x={x} y={DREAM_Y} t={t} seed={5} face={faceAt(t, [[t0, 'tender', {smile: 0.3}], [sit0 + 0.6, 'tender', {smile: 0.25, lid: 0.3}]])} closeEyes={t > sit0 + 1.2 ? 1 : 0} walking={t < sit0 ? (t - t0) * 4.6 : undefined} gaze={{x: 0.5, y: -0.2}} headphones={1 - off} pose={{seat: sit, seatH: 120, tilt: 3, ...(off > 0.05 && off < 0.98 ? {handL: {x: -120, y: -560}, handR: {x: 120, y: -560}} : {})}} jacket={JACKET} rim={2} rimColor={DREAM.gold} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — you still dream (paths, the notebook) */
export const S08: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(8).from;
  const paths = prog(t, t0, t0 + 1.0);
  const book = prog(t, t0 + 1.2, t0 + 1.7);
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1400, 1.1)], [sc(8).to + 0.3, C(540, 1100, 0.85)]])}>
        <DreamLand t={t} paths={paths} />
        <Kid x={540} y={DREAM_Y + 260} t={t} seed={5} face={faceAt(t, [[t0, 'tender', {smile: 0.2}], [t0 + 1.8, 'smile', {smile: 0.5}]])} gaze={book > 0.5 ? {x: 0, y: 0.7} : {x: 0.3, y: -0.4}} pose={book > 0.05 ? {handL: {x: -60, y: -330}, handR: {x: 60, y: -330}} : {}} jacket={JACKET} rim={2} rimColor={DREAM.gold} lightSide={-1} />
        {book > 0.05 && (
          <g transform={`translate(540 ${DREAM_Y + 260 - 360}) scale(${book})`}>
            <rect x={-80} y={-60} width={160} height={110} rx={6} fill="#FFF4E0" stroke={INK} strokeWidth={5} />
            <path d="M 0 -60 L 0 50" stroke={INK} strokeWidth={4} />
            {[-30, -6, 18].map((y) => <path key={y} d={`M -66 ${y} L -14 ${y} M 14 ${y} L 66 ${y}`} stroke="#9AA0C0" strokeWidth={4} />)}
          </g>
        )}
      </Plane>
      {[['🏙️', 120, 520], ['⛰️', 400, 470], ['🛣️', 680, 470], ['🎨', 930, 520]].map(([ic, x, y], i) => (
        <div key={i} style={{position: 'absolute', left: (x as number) - 50, top: (y as number) - 50, fontSize: 80, opacity: prog(t, t0 + 0.4 + i * 0.2, t0 + 0.8 + i * 0.2), filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.25))'}}>{ic}</div>
      ))}
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — tired of the present (back at the desk, a message to someone he trusts) */
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const cansado = wordAt(9, 'cansado');
  const presente = wordAt(9, 'presente.');
  const close = prog(t, cansado, cansado + 0.6);
  const phone = prog(t, presente - 0.3, presente + 0.2);
  const typed = 'oye… ¿tienes un rato para hablar?'.slice(0, Math.max(0, Math.floor((t - presente) * 18)));
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(DESK.x - 30, DESK_HEAD + 80, 2.3)], [sc(9).to + 0.3, C(DESK.x - 30, DESK_HEAD + 60, 2.5)]])}>
        <HisRoom t={t} v={3} clock="4:02" lamp={0.35} monitor={0} />
        <Kid x={DESK.x} y={ROOM.feetY} t={t} seed={5} face={faceAt(t, [[t0, 'tired', {lid: 0.35}], [cansado, 'sad', {lid: 0.3, wet: 0.5}], [presente + 0.4, 'tender', {smile: 0.05, wet: 0.4}]])} phone={phone} gaze={phone > 0.5 ? {x: 0, y: 0.72} : {x: -0.3, y: 0.6}} pose={{seat: 1, seatH: DESK.seat, tilt: 9, lean: 3}} rim={1.4} rimColor={NIGHTC.lavender} lightSide={-1} shadow={false} />
        <g transform={`translate(${DESK.x - 170} ${ROOM.feetY - DESK.seat - 140})`}>
          <rect x={-70} y={-12} width={140} height={20} rx={4} fill={close > 0.5 ? '#3A5A8A' : '#FFF4E0'} stroke={INK} strokeWidth={4} />
        </g>
      </Plane>
      <AbsoluteFill style={{background: 'rgba(25,70,91,0.4)', mixBlendMode: 'multiply'}} />
      {phone > 0.05 && (
        <div style={{position: 'absolute', top: 250, left: 220, width: 640, opacity: phone, borderRadius: 34, padding: '26px 28px', background: 'rgba(14,12,34,0.92)', border: '3px solid rgba(255,255,255,0.15)', fontFamily: MONT, color: '#fff'}}>
          <div style={{fontWeight: 900, fontSize: 30}}>Mi mejor amiga 🫶</div>
          <div style={{marginTop: 22, padding: '16px 20px', borderRadius: 20, background: 'rgba(255,255,255,0.08)', fontWeight: 700, fontSize: 30, minHeight: 40}}>{typed}<span style={{opacity: Math.floor(t * 3) % 2 ? 1 : 0}}>|</span></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — maybe you don't want to escape life (two suns align) */
export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const vida = wordAt(10, 'vida.');
  const merge = prog(t, t0 + 0.3, vida + 0.5);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(0 0 ${lerp(50, 0, merge)}% 0)`}}>
        <Plane cam={C(540, 1000, 1.0)}>
          <DreamLand t={t} dawn={1} />
          <Kid x={540} y={DREAM_Y} s={0.8} t={t} seed={5} back pose={{}} jacket={JACKET} rim={2} rimColor={DAWN.gold} lightSide={1} />
        </Plane>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(${lerp(50, 100, merge)}% 0 0 0)`}}>
        <Plane cam={C(560, BED_HEAD + 80, 1.8)}>
          <HisRoom t={t} v={0} clock="6:12" lamp={0.1} monitor={0} day={0.35 + 0.4 * merge} />
          <Kid x={ROOM.x} y={ROOM.feetY} t={t} seed={5} face={faceAt(t, [[t0, 'wistful'], [vida, 'tender', {smile: 0.2}]])} gaze={{x: -0.5, y: -0.4}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: -4}} rim={2} rimColor={DAWN.orange} lightSide={-1} shadow={false} />
        </Plane>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={540} cy={lerp(960, 760, merge)} r={90} fill="#FFF4D8" opacity={0.6 * (1 - merge)} />
        <path d={`M 0 ${lerp(960, 1920, merge)} L 1080 ${lerp(960, 1920, merge)}`} stroke={DAWN.gold} strokeWidth={6} opacity={1 - merge} />
      </svg>
      <Feature lines={[['QUIZÁS NO QUIERES', '#fff'], ['ESCAPAR DE LA VIDA', KEY.life]]} k={prog(t, t0 + 0.2, t0 + 0.7)} top={1420} size={58} />
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — a life you don't need to escape (curtains open, a morning walk) */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const encontrar = wordAt(11, 'encontrar');
  const out = encontrar + 0.6;
  const light = prog(t, t0, t0 + 1.0);
  if (t < out) {
    return (
      <AbsoluteFill>
        <Plane cam={camKf(t, [[t0 - 0.3, C(560, 1100, 1.15)], [out, C(560, 1080, 1.25)]])}>
          <HisRoom t={t} v={1} clock="6:20" lamp={0} monitor={0} day={0.4 + 0.5 * light} />
          <Kid x={540} y={ROOM.feetY + 60} t={t} seed={5} back={t < t0 + 0.7} face={faceAt(t, [[t0, 'tender', {smile: 0.2}], [t0 + 0.9, 'smile', {smile: 0.35}]])} gaze={{x: 0, y: -0.2}} pose={{handL: {x: lerp(-96, -260, light), y: lerp(-274, -620, light)}, handR: {x: lerp(96, 260, light), y: lerp(-274, -620, light)}}} rim={2.2 * light} rimColor={DAWN.gold} lightSide={1} />
        </Plane>
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, rgba(255,214,150,${0.55 * light}), rgba(0,0,0,0) 70%)`, mixBlendMode: 'screen'}} />
      </AbsoluteFill>
    );
  }
  const x = 200 + (t - out) * 130;
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[out, C(x + 140, 1240, 1.2)], [sc(11).to, C(x + 200, 1000, 0.85)]])}>
        <CityStreet t={t} dawn={0.85} />
        <Dancer i={3} x={1100 - (t - out) * 260} y={STREET_Y - 120} s={0.72} t={t} seed={730} face={FACE.happy} walking={(t - out) * 6} gaze={{x: -0.6, y: 0}} shadow={false} rim={1.4} rimColor={DAWN.gold} lightSide={-1} />
        <g transform={`translate(${1100 - (t - out) * 260 - 120} ${STREET_Y - 120})`}>
          <ellipse cx={0} cy={-40} rx={50} ry={30} fill="#C8925A" stroke={INK} strokeWidth={4} />
          <circle cx={-50} cy={-70} r={22} fill="#C8925A" stroke={INK} strokeWidth={4} />
        </g>
        <Kid x={x} y={STREET_Y} t={t} seed={5} face={faceAt(t, [[out, 'neutral', {smile: 0.15}], [out + 1.2, 'hope', {smile: 0.35}], [sc(11).to - 2, 'smile', {smile: 0.4}]])} walking={(t - out) * 5.2} gaze={{x: 0.3, y: -0.35}} headphones={1} jacket={JACKET} rim={2.2} rimColor={DAWN.gold} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(255,214,150,0.3), rgba(0,0,0,0) 60%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

export const FinalQuestion: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  if (t < t0) return null;
  const quieres = wordAt(11, 'quieres');
  const vida = wordAt(11, 'vida');
  const necesites = wordAt(11, 'necesites');
  const L = (at: number) => prog(t, at - 0.1, at + 0.5);
  const st = {WebkitTextStroke: '10px #1A1430', paintOrder: 'stroke fill'} as const;
  const rows: [string, number, string, number][] = [
    ['SOLO QUIERES', quieres, '#fff', 60],
    ['UNA VIDA', vida, DAWN.gold, 86],
    ['DE LA QUE NO', necesites - 0.3, '#fff', 60],
    ['NECESITES ESCAPAR', necesites, DAWN.pink, 66],
  ];
  return (
    <>
      <div style={{position: 'absolute', top: 220, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
        {rows.map(([txt, at, c, size], i) => {
          const k = L(at);
          return <div key={i} style={{fontSize: size, lineHeight: 1.1, color: c, ...st, textShadow: `0 7px 0 #1A1430, 0 0 30px ${c === '#fff' ? 'rgba(255,255,255,0.3)' : c}`, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, filter: `blur(${(1 - k) * 6}px)`}}>{txt}</div>;
        })}
      </div>
      <div style={{position: 'absolute', top: 1560, left: 50, right: 130, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: L(necesites + 1.2)}}>
        <Img src={staticFile('atrapado/images/portada.png')} style={{width: 96, height: 96, borderRadius: 12, border: '2px solid rgba(255,255,255,0.85)'}} />
        <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
          <div style={{fontWeight: 900, fontSize: 24, letterSpacing: 2, color: '#FFD34A'}}>{SONG.title} — {SONG.artist}</div>
          <div style={{fontWeight: 900, fontSize: 32, letterSpacing: 6}}>LO QUE FUIMOS</div>
          <div style={{fontWeight: 800, fontSize: 22}}>@terecordehoy</div>
        </div>
      </div>
    </>
  );
};

export {Thought};
