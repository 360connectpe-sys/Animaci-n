import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Pose} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {Glow} from '../../aquelnap/env/World';
import {CAFE2, CafeWarm, HER_ROOM, HerRoom, HisRoom, PARK, ROOM, SunsetPark} from '../../alasnoches/env/Rooms';
import {Banner, ChatCard} from '../../alasnoches/components/Phone';
import {Band, laugh, talking} from '../../alasnoches/scenes/common';
import {Dancer, Friend} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y} from '../../fuerza/env/Club';
import {Feature} from '../../fuerza/scenes/PartA';
import {NightTint, Seam} from '../../km/scenes/PartA';
import {C, FACE, Plane, Thought, camKf, cut, eyeAt, faceAt, lerp, prog} from '../../mirarte/scenes/common';
import {CALM, DOUBT, HOPE, KEY, PARTY, SCENES, SONG, wordAt} from '../data/timeline';
import {He, JACKET, Mate, She, SheGala} from '../components/Cast';
import {ACAD, Academy, EventHall, HALL} from '../env/Places';

const sc = (i: number) => SCENES[i - 1];
const HEAD = ACAD.feetY - 563;
const BED = HER_ROOM.seat + 80;
const SEATED = HER_ROOM.feetY - (BED + 333);

/** One shared choreography: 8 counts, everyone on the same beat (offset = lag in beats). */
export const choreo = (t: number, lag = 0, k = 1): Pose => {
  const b = (t * 1.9 - lag) * Math.PI;
  const count = Math.floor(((t * 1.9 - lag) % 8 + 8) % 8);
  const up = count < 4;
  const sw = Math.sin(b) * 60 * k;
  return {
    bob: Math.abs(Math.sin(b)) * 18 * k,
    tilt: Math.sin(b) * 8 * k,
    handL: {x: -150 - sw * 0.4, y: up ? -560 + Math.cos(b) * 30 : -310},
    handR: {x: 150 - sw * 0.4, y: up ? -310 : -560 + Math.cos(b) * 30},
  };
};

/** Light from the left windows: rim on the left side for everyone in the academy. */
const SUN = {rim: 2, rimColor: HOPE.gold, lightSide: -1 as const};

/* ================================================================== 01 — he only wrote when he felt like it */
export const S01: React.FC<{t: number}> = ({t}) => {
  const especial = wordAt(1, 'especial,');
  const pero = wordAt(1, 'pero');
  const cuando = wordAt(1, 'cuando');
  const other = t >= pero - 0.1;
  const buzz = 0.6;
  const clock = !other ? '11:48' : t < cuando ? '12:31' : t < cuando + 1.2 ? '1:57' : '3:20';
  const cam = other
    ? camKf(t, [[pero - 0.1, C(300, SEATED + 120, 2.3)], [cuando, C(300, SEATED + 140, 2.0)], [sc(1).to + 0.3, C(380, 1150, 1.1)]])
    : camKf(t, [[0, C(300, SEATED + 220, 3.0)], [especial, C(300, SEATED + 120, 2.3)]]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HerRoom t={t} />
        <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={other ? faceAt(t, [[pero, 'hope', {smile: 0.2}], [cuando, 'insecure'], [cuando + 1.3, 'sad', {lid: 0.3}]]) : faceAt(t, [[0, 'tired', {lid: 0.4}], [buzz + 0.2, 'surprise', {wide: 0.8, mouthO: 0}], [buzz + 0.7, 'happy', {blush: 0.8}]])} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: BED, tilt: other ? -6 - 4 * prog(t, cuando, cuando + 1.5) : lerp(-8, -2, prog(t, buzz, buzz + 0.5))}} rim={1.6} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
      </Plane>
      <NightTint k={0.75} />
      <div style={{position: 'absolute', top: 120, right: 160, padding: '10px 22px', borderRadius: 18, background: 'rgba(10,10,30,0.7)', fontFamily: MONT, fontWeight: 900, fontSize: 40, color: other ? DOUBT.lavender : HOPE.gold}}>{clock}</div>
      <Banner top={190} k={!other ? prog(t, buzz, buzz + 0.25) : 0} app="Mensajes" title="Él" body="ey, ¿qué haces? 😏" glow={HOPE.gold} />
      <div style={{position: 'absolute', top: 210, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 30, color: '#9A94C8', opacity: other ? prog(t, cuando, cuando + 0.4) : 0}}>Sin mensajes nuevos</div>
      <Feature lines={[['¿SOLO TE BUSCABA', '#fff'], ['CUANDO QUERÍA?', KEY.att]]} k={prog(t, pero + 0.3, pero + 0.8) * (1 - prog(t, sc(1).to - 0.3, sc(1).to))} top={300} size={74} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — a follower's story (a fictional message, its lines become floor lines) */
export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const k = prog(t, t0, t0 + 0.4);
  const melt = prog(t, sc(2).to - 1.2, sc(2).to);
  return (
    <AbsoluteFill style={{background: '#1A1430'}}>
      <AbsoluteFill style={{opacity: melt}}>
        <Plane cam={C(540, 1300, 1.2)}>
          <Academy t={t} />
        </Plane>
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 360, left: 120, width: 760, opacity: k * (1 - melt), transform: `scale(${1 + melt * 0.4}) translateY(${melt * 300}px)`, borderRadius: 40, padding: 34, background: 'rgba(20,16,40,0.92)', border: '3px solid rgba(255,255,255,0.15)', fontFamily: MONT, color: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 70, height: 70, borderRadius: 35, background: `linear-gradient(160deg, ${HOPE.pink}, ${HOPE.lavender})`}} />
          <div>
            <div style={{fontWeight: 900, fontSize: 32}}>LO QUE FUIMOS</div>
            <div style={{fontWeight: 700, fontSize: 22, color: '#9A94C8'}}>Mensaje de una seguidora · nombre oculto</div>
          </div>
        </div>
        {[0.95, 0.8, 0.9, 0.6].map((w, i) => (
          <div key={i} style={{marginTop: 26, height: 22, width: `${w * 100 * prog(t, t0 + 0.3 + i * 0.25, t0 + 0.7 + i * 0.25)}%`, borderRadius: 11, background: i === 3 ? HOPE.gold : 'rgba(255,255,255,0.35)'}} />
        ))}
      </div>
      <div style={{position: 'absolute', top: 1180, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: HOPE.cream, opacity: k * (1 - melt)}}>✎ HISTORIA BASADA EN UNA EXPERIENCIA REAL</div>
      {SONG.title && <div style={{position: 'absolute', top: 1260, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 36, color: '#fff', opacity: k * (1 - melt)}}>♪ {SONG.title} — {SONG.artist}</div>}
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — it all began dancing */
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const ella = wordAt(3, 'ella');
  const pareja = wordAt(3, 'pareja.');
  const fix = prog(t, t0 + 2.0, t0 + 2.5) * (1 - prog(t, t0 + 3.4, t0 + 3.8));
  const brk = ella - 0.4;
  const phoneShow = prog(t, pareja - 0.9, pareja - 0.5);
  const reflection = (
    <g>
      {[180, 380, 700, 900].map((x, i) => (
        <g key={i} transform={`translate(${x} ${ACAD.feetY - 260}) scale(0.72) translate(${-x} ${-ACAD.feetY})`}>
          {i === 1 ? <She x={x} y={ACAD.feetY} t={t} seed={7} back pose={t < brk ? choreo(t, 0.3) : {}} shadow={false} /> : i === 2 ? <He x={x} y={ACAD.feetY} t={t} seed={4} back pose={t < brk ? choreo(t) : {}} jacket={{...JACKET, k: 0}} shadow={false} /> : <Dancer i={i + 2} x={x} y={ACAD.feetY} t={t} seed={600 + i} back pose={t < brk ? choreo(t, 0.1 * i) : {}} shadow={false} />}
        </g>
      ))}
    </g>
  );
  if (t < brk) {
    return (
      <AbsoluteFill>
        <Plane cam={camKf(t, [[t0 - 0.3, C(300, 1220, 1.15)], [t0 + 2.0, C(560, 1220, 1.25)], [brk, C(520, HEAD + 160, 1.8)]])}>
          <Academy t={t} reflection={reflection} />
          <Dancer i={2} x={180} y={ACAD.feetY} t={t} seed={600} face={FACE.happy} pose={choreo(t)} gaze={{x: 0.3, y: 0}} {...SUN} />
          <Dancer i={5} x={900} y={ACAD.feetY} t={t} seed={603} face={FACE.smile} pose={choreo(t, 0.2)} gaze={{x: -0.3, y: 0}} {...SUN} />
          <She x={380} y={ACAD.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'insecure', {smile: 0.1}], [t0 + 2.4, 'smile', {smile: 0.5}], [t0 + 3.6, 'happy']])} talk={laugh(t, t0 + 3.6, t0 + 4.4, 0.6)} gaze={fix > 0.3 ? {x: 0.8, y: 0} : {x: 0.1, y: 0.2}} pose={fix > 0.05 ? {tilt: -4, handL: {x: -120, y: -500}} : choreo(t, lerp(0.6, 0.05, prog(t, t0 + 3.4, brk)), 0.8)} {...SUN} />
          <He x={700} y={ACAD.feetY} t={t} seed={4} face={faceAt(t, [[t0, 'smile', {smile: 0.5}], [t0 + 2.0, 'happy']])} talk={talking(t, t0 + 2.0, t0 + 3.2, 0.6)} gaze={{x: fix > 0.3 ? -0.8 : -0.2, y: 0}} pose={fix > 0.05 ? {tilt: 4, handR: {x: -150, y: -560}, handL: {x: -160, y: -420}} : choreo(t)} jacket={{...JACKET, k: 0}} {...SUN} />
        </Plane>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[brk - 0.3, C(560, 1240, 1.45)], [pareja, C(620, HEAD + 120, 2.0)]])}>
        <Academy t={t} />
        <She x={460} y={ACAD.feetY} t={t} seed={7} face={faceAt(t, [[brk, 'happy', {blush: 0.6}], [pareja - 0.4, 'tender', {smile: 0.4}], [pareja + 0.3, 'wistful', {smile: 0.15}]])} talk={laugh(t, brk + 0.2, ella + 1.2, 0.6)} gaze={phoneShow > 0.5 ? {x: 0.6, y: 0.5} : {x: 0.8, y: 0}} pose={{seat: 1, seatH: 170, tilt: -6}} {...SUN} />
        <He x={720} y={ACAD.feetY} t={t} seed={4} face={faceAt(t, [[brk, 'happy']])} talk={talking(t, brk, pareja - 0.9, 0.7)} phone={phoneShow} gaze={phoneShow > 0.5 ? {x: 0, y: 0.75} : {x: -0.8, y: 0}} pose={{seat: 1, seatH: 170, tilt: 4}} jacket={{...JACKET, k: 0}} {...SUN} />
        <rect x={300} y={ACAD.feetY - 190} width={600} height={30} rx={10} fill="#8A6A50" />
      </Plane>
      {phoneShow > 0.01 && (
        <div style={{position: 'absolute', top: 220, left: 330, width: 340, opacity: phoneShow, borderRadius: 34, padding: 16, background: '#0B0A1C', border: '8px solid #1E1A36', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
          <div style={{height: 300, borderRadius: 20, background: `linear-gradient(160deg, ${HOPE.pink}, ${PARTY.violet})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90}}>👫</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#fff', textAlign: 'center', marginTop: 10}}>🔒 21:40 · ♥</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — mixed signals (seen in the mirror) */
export const S04: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(4).from;
  const celos = wordAt(4, 'celos');
  const notice = prog(t, celos - 0.2, celos + 0.5);
  const reflection = (
    <g transform={`translate(${900} ${ACAD.feetY - 280}) scale(0.72) translate(-900 ${-ACAD.feetY})`}>
      <He x={900} y={ACAD.feetY} t={t} seed={4} face={faceAt(t, [[t0, 'smile'], [celos, 'insecure', {browIn: 0.7, smile: 0}]])} gaze={{x: -0.7, y: 0.1}} jacket={JACKET} rim={1.6} rimColor={HOPE.gold} lightSide={-1} shadow={false} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(470, 1180, 1.3)], [celos, C(560, 1080, 1.45)], [sc(4).to + 0.3, C(520, HEAD + 120, 1.9)]])}>
        <Academy t={t} reflection={reflection} />
        <Mate x={300} y={ACAD.feetY} t={t} seed={12} face={FACE.happy} talk={laugh(t, t0 + 0.3, t0 + 1.6, 0.7)} pose={choreo(t, 0, 0.7)} gaze={{x: 0.7, y: 0}} {...SUN} />
        <She x={540} y={ACAD.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'happy'], [celos + 0.3, 'confused'], [celos + 1.2, 'insecure', {smile: 0.1}]])} talk={laugh(t, t0 + 0.4, celos - 0.1, 0.6)} pose={notice > 0.3 ? {tilt: -4} : choreo(t, 0.05, 0.7)} gaze={notice > 0.4 ? {x: 0.5, y: -0.4} : {x: -0.7, y: 0}} {...SUN} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — the party, then daily talks and plans that never happened */
export const S05: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(5).from;
  const comenzaron = wordAt(5, 'comenzaron');
  const planeando = wordAt(5, 'planeando');
  const lights = 1 - prog(t, comenzaron - 1.0, comenzaron - 0.2);
  const phone = prog(t, comenzaron - 0.3, comenzaron + 0.2);
  if (phone < 0.98) {
    return (
      <AbsoluteFill>
        <Plane cam={camKf(t, [[t0 - 0.3, C(540, 1220, 1.1)], [comenzaron - 1.0, C(540, 1100, 1.15)], [comenzaron + 0.2, C(540, 300, 2.4)]])}>
          <EventHall t={t} lights={lights} />
          {[-260, 140, 940, 1340].map((x, i) => <Dancer key={i} i={i + 6} x={x} y={HALL.feetY - 80} s={0.85} t={t} seed={620 + i} face={FACE.happy} pose={choreo(t, 0.1 * i, lights)} gaze={{x: 0.3, y: 0}} shadow={false} rim={1.6} rimColor={PARTY.gold} lightSide={-1} />)}
          <SheGala x={420} y={HALL.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'happy'], [comenzaron - 1.2, 'tender', {smile: 0.4}]])} gaze={{x: 0.7, y: 0}} pose={lights > 0.5 ? choreo(t, 0, 1) : {}} rim={2} rimColor={PARTY.magenta} lightSide={-1} />
          <He x={700} y={HALL.feetY} t={t} seed={4} face={faceAt(t, [[t0, 'happy'], [comenzaron - 1.2, 'smile', {smile: 0.4}]])} gaze={{x: -0.7, y: 0}} pose={lights > 0.5 ? choreo(t, 0, 1) : {handR: {x: 150, y: -560 + Math.sin(t * 8) * 30}}} jacket={JACKET} rim={2} rimColor={PARTY.magenta} lightSide={-1} />
        </Plane>
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 10%, rgba(255,240,200,${0.8 * prog(t, comenzaron - 0.4, comenzaron + 0.1)}), rgba(0,0,0,0) 60%)`}} />
      </AbsoluteFill>
    );
  }
  const plans: [number, number, string, string][] = [
    [240, 480, '☕', 'sábado?'],
    [820, 480, '🌳', 'el domingo'],
    [540, 880, '📅', '¿el 14?'],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={C(300, SEATED + 160, 1.8)}>
        <HerRoom t={t} />
        <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[comenzaron, 'happy', {blush: 0.6}], [planeando + 0.8, 'hope', {smile: 0.5}]])} talk={laugh(t, comenzaron + 0.3, planeando, 0.5)} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: BED, tilt: -4}} rim={1.6} rimColor={HOPE.gold} lightSide={-1} shadow={false} />
      </Plane>
      <NightTint k={0.6} />
      {plans.map(([x, y, icon, label], i) => {
        const k = prog(t, planeando + i * 0.35, planeando + i * 0.35 + 0.4) * (1 - 0.55 * prog(t, sc(5).to - 1.0, sc(5).to - 0.3));
        return (
          <div key={i} style={{position: 'absolute', left: x - 140, top: y - 110, width: 280, height: 220, borderRadius: 30, border: `4px dashed ${HOPE.cream}`, opacity: k, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,240,216,0.08)', fontFamily: MONT, color: HOPE.cream}}>
            <div style={{fontSize: 80, filter: 'grayscale(0.3)'}}>{icon}</div>
            <div style={{fontWeight: 900, fontSize: 30}}>{label}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — hours → minutes → days → silence (same frame, time passes) */
export const S06: React.FC<{t: number}> = ({t}) => {
  const horas = wordAt(6, 'horas');
  const minutos = wordAt(6, 'minutos,');
  const dias = wordAt(6, 'días');
  const silencio = wordAt(6, 'silencio.');
  const stage = t < minutos - 0.2 ? 0 : t < dias - 0.2 ? 1 : t < silencio - 0.2 ? 2 : 3;
  const words = ['HORAS', 'MINUTOS', 'DÍAS', 'SILENCIO'];
  const marks = [horas, minutos, dias, silencio];
  const clocks = ['11:02 PM', '11:47 PM', 'MAR 14', 'MAR 29'];
  const msgs = [24, 6, 1, 0][stage];
  return (
    <AbsoluteFill>
      <Plane cam={C(300, SEATED + 140, 1.85)}>
        <HerRoom t={t} />
        <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[sc(6).from, 'happy'], [minutos, 'smile', {smile: 0.3}], [dias, 'insecure'], [silencio, 'sad', {lid: 0.35}]])} talk={stage === 0 ? laugh(t, sc(6).from, minutos, 0.5) : 0} phone={stage < 3 ? 1 : 0.6} gaze={{x: 0, y: stage === 3 ? 0.4 : 0.72}} pose={{seat: 1, seatH: BED, tilt: [-4, -6, -9, -13][stage], lean: stage * 1.2}} rim={1.6} rimColor={stage === 0 ? HOPE.gold : '#BFD3FF'} lightSide={-1} shadow={false} />
      </Plane>
      <NightTint k={[0.4, 0.6, 0.8, 0.95][stage]} />
      <div style={{position: 'absolute', top: 110, right: 160, padding: '10px 22px', borderRadius: 18, background: 'rgba(10,10,30,0.7)', fontFamily: MONT, fontWeight: 900, fontSize: 36, color: '#fff'}}>{clocks[stage]}</div>
      <div style={{position: 'absolute', top: 110, left: 70, padding: '10px 22px', borderRadius: 18, background: 'rgba(10,10,30,0.7)', fontFamily: MONT, fontWeight: 900, fontSize: 30, color: msgs ? HOPE.gold : DOUBT.lavender}}>💬 {msgs}</div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 80, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
        {words.map((w, i) => {
          const k = prog(t, marks[i] - 0.1, marks[i] + 0.3) * (i < 3 ? 1 - prog(t, marks[i + 1] - 0.2, marks[i + 1] + 0.1) * 0.75 : 1);
          return <div key={w} style={{fontSize: i === 3 ? 110 : 64, lineHeight: 1.1, color: i === 3 ? DOUBT.lavender : '#fff', opacity: k, letterSpacing: i === 3 ? 18 : 4, WebkitTextStroke: '9px #140A2A', paintOrder: 'stroke fill', filter: `blur(${(1 - k) * 4}px)`}}>{w}{i < 3 ? ' →' : ''}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — he came back when he wanted (two windows) */
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const regresaba = wordAt(7, 'regresaba');
  const pero = wordAt(7, 'pero');
  const ella = wordAt(7, 'ella');
  const first = t < pero - 0.2;
  return (
    <AbsoluteFill style={{background: '#120C28'}}>
      <Band top={0} height={958}>
        <Plane cam={C(300, 1375, 1.6)}>
          <HerRoom t={t} />
          <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={first ? faceAt(t, [[t0, 'sad', {lid: 0.3}], [regresaba, 'surprise', {wide: 0.7, mouthO: 0}], [regresaba + 0.6, 'happy']]) : faceAt(t, [[pero - 0.2, 'neutral', {smile: 0}], [ella, 'tired', {lid: 0.3}]])} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: BED, tilt: first ? -3 : -8}} rim={1.4} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
        </Plane>
        <NightTint k={0.7} />
      </Band>
      <Band top={962} height={958}>
        <Plane cam={C(ROOM.x, 843, 1.6)}>
          <HisRoom t={t} v={2} clock="0:12" lamp={0.5} monitor={0.4} />
          <He x={ROOM.x} y={ROOM.feetY} t={t} seed={4} face={faceAt(t, [[t0, 'smile', {smile: 0.3}], [pero, 'insecure', {browIn: 0.6}], [ella + 0.3, 'confused', {browIn: 0.6}]])} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 4}} rim={1.4} rimColor="#BFD3FF" lightSide={1} shadow={false} />
        </Plane>
      </Band>
      <Seam y={960} t={t} c={DOUBT.lavender} />
      <ChatCard top={500} left={590} width={430} k={first ? prog(t, regresaba, regresaba + 0.3) : 0} scale={0.9} status="en línea" msgs={[{me: false, text: 'perdón, estuve ocupado', when: 'HACE 6 DÍAS'}, {me: true, text: '¡no pasa nada! 😊'}]} />
      <ChatCard top={500} left={590} width={430} k={!first ? prog(t, pero, pero + 0.3) : 0} scale={0.9} status="en línea" msgs={[{me: false, text: 'ey, ¿todo bien?', when: 'HACE 11 DÍAS'}, {me: true, text: 'sí'}]} />
      <Feature lines={[['QUERÍA RECIBIR', '#fff'], ['LO QUE DEJÓ DE DAR', KEY.att]]} k={prog(t, ella + 0.5, ella + 1.0)} top={1420} size={56} />
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — looking for answers (feed, memory windows orbiting) */
export const S08: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(8).from;
  const pregunt = wordAt(8, 'preguntándose');
  const fade = prog(t, sc(8).to - 1.6, sc(8).to - 0.5);
  const lock = t > t0 + 1.6 && t < t0 + 2.2;
  const wins: [number, (tt: number) => React.ReactNode][] = [
    [0, (tt) => <S03 t={tt - t0 + 13.4} />],
    [1, (tt) => <S05 t={tt - t0 + 28.0} />],
    [2, (tt) => <S04 t={tt - t0 + 23.2} />],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(300, SEATED + 160, 1.7)], [sc(8).to + 0.3, C(300, SEATED + 100, 2.1)]])}>
        <HerRoom t={t} />
        <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'tired', {lid: 0.3, bags: 0.3}], [pregunt, 'insecure', {bags: 0.3}], [sc(8).to - 1, 'sad', {lid: 0.35, wet: 0.35}]])} phone={lock ? 0 : 1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: BED, tilt: -9}} rim={1.4} rimColor={DOUBT.lavender} lightSide={-1} shadow={false} />
      </Plane>
      <AbsoluteFill style={{background: 'rgba(32,75,99,0.45)', mixBlendMode: 'multiply'}} />
      {wins.map(([i, node]) => {
        const a = (t - t0) * 0.5 + (i * Math.PI * 2) / 3;
        const k = prog(t, pregunt - 0.6 + i * 0.3, pregunt - 0.2 + i * 0.3) * (1 - fade);
        return (
          <Thought key={i} k={k} x={540 + Math.cos(a) * 360} y={470 + Math.sin(a) * 150} r={130} tint="rgba(164,166,206,0.7)">
            <AbsoluteFill style={{transform: 'translateY(-150px)', filter: 'saturate(0.7)'}}>{node(t)}</AbsoluteFill>
          </Thought>
        );
      })}
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — she decided to let go (dawn, alone, the mirror) */
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const soltarlo = wordAt(9, 'soltarlo,');
  const dance = prog(t, soltarlo - 0.2, soltarlo + 0.8);
  const steady = prog(t, soltarlo + 0.6, sc(9).to + 0.5);
  const reflection = (
    <g transform={`translate(540 ${ACAD.feetY - 280}) scale(0.72) translate(-540 ${-ACAD.feetY})`}>
      <She x={540} y={ACAD.feetY} t={t} seed={7} back pose={dance > 0.1 ? choreo(t, 0, lerp(0.4, 1, steady)) : {}} shadow={false} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(540, HEAD + 160, 1.9)], [soltarlo, C(540, 1150, 1.25)], [sc(9).to + 0.3, C(560, 1180, 1.2)]])}>
        <Academy t={t} dawn={1} reflection={reflection} />
        <g transform={`translate(${880} ${ACAD.feetY - 160})`}>
          <rect x={-150} y={0} width={300} height={26} rx={8} fill="#8A6A50" />
          <rect x={-40} y={-14} width={80} height={14} rx={4} fill="#0B0D14" />
        </g>
        <She x={540} y={ACAD.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'wistful', {lid: 0.2}], [soltarlo, 'neutral'], [soltarlo + 1.2, 'smile', {smile: 0.25}]])} closeEyes={t > t0 && t < t0 + 0.6 ? 1 : 0} gaze={{x: 0, y: 0}} pose={dance > 0.1 ? choreo(t, 0, lerp(0.4, 1, steady)) : {tilt: -2}} rim={2} rimColor={CALM.sky} lightSide={-1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — you don't deserve to live waiting */
export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const span = (sc(10).to - t0) / 3;
  const i = Math.min(2, Math.floor((t - t0) / span));
  const lt = t - t0 - i * span;
  const k = prog(lt, 0, 0.3);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: k}}>
        {i === 0 && (
          <Plane cam={C(540, 1200, 1.3)}>
            <Academy t={t} dawn={0.3} />
            <Dancer i={3} x={280} y={ACAD.feetY} t={t} seed={640} face={FACE.happy} pose={choreo(t)} gaze={{x: 0.3, y: 0}} {...SUN} />
            <She x={540} y={ACAD.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile', {smile: 0.5}]])} pose={choreo(t)} gaze={{x: 0, y: 0}} {...SUN} />
            <Dancer i={7} x={800} y={ACAD.feetY} t={t} seed={641} face={FACE.happy} pose={choreo(t)} gaze={{x: -0.3, y: 0}} {...SUN} />
          </Plane>
        )}
        {i === 1 && (
          <Plane cam={C(540, 1300, 1.3)}>
            <CafeWarm t={t} warm={0.8} />
            <Friend i={1} x={260} y={CAFE2.feetY} t={t} seed={22} face={FACE.happy} talk={laugh(t, t0, 999, 0.8)} gaze={{x: 0.6, y: 0}} rim={1.6} rimColor={CALM.gold} lightSide={-1} />
            <She x={540} y={CAFE2.feetY} t={t} seed={7} face={faceAt(t, [[t0 + span, 'happy']])} talk={laugh(t, t0 + span + 0.2, 999, 0.7)} gaze={{x: -0.5, y: 0}} rim={1.6} rimColor={CALM.gold} lightSide={-1} />
            <Friend i={3} x={820} y={CAFE2.feetY} t={t} seed={24} face={FACE.happy} talk={talking(t, t0, 999, 0.8)} gaze={{x: -0.6, y: 0}} rim={1.6} rimColor={CALM.gold} lightSide={-1} />
          </Plane>
        )}
        {i === 2 && (
          <Plane cam={{x: 300 + lt * 120 + 140, y: 1280, zoom: 1.3}}>
            <SunsetPark t={t} />
            <She x={300 + lt * 120} y={PARK.feetY + 130} t={t} seed={7} face={faceAt(t, [[t0 + 2 * span, 'smile', {smile: 0.5}], [t0 + 2 * span + 1.2, 'happy']])} walking={lt * 5.4} gaze={{x: 0.4, y: -0.2}} headphones={1} rim={1.8} rimColor={CALM.gold} lightSide={-1} />
          </Plane>
        )}
      </AbsoluteFill>
      <Feature lines={[['NO MERECES', '#fff'], ['VIVIR ESPERANDO', KEY.free]]} k={prog(t, t0 + 0.3, t0 + 0.8)} top={230} size={78} />
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — the final question (leaving the academy at dawn) */
export const S11: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  const perdonaste = wordAt(11, 'perdonaste');
  const simplemente = wordAt(11, 'simplemente');
  const buzz = t0 + 0.3;
  const stop = buzz + 0.3;
  const go = simplemente + 0.8;
  const flashOn = t > perdonaste + 0.1 && t < simplemente + 0.5;
  const flashIdx = Math.floor((t - perdonaste - 0.1) / 0.35);
  const x = t < stop ? 300 + (t - t0) * 120 : t < go ? 300 + (stop - t0) * 120 : 300 + (stop - t0) * 120 + (t - go) * 120;
  const flashes: ((tt: number) => React.ReactNode)[] = [
    (tt) => <S01 t={0.9 + (tt % 0.3)} />,
    (tt) => <S05 t={33 + (tt % 0.3)} />,
    (tt) => <S06 t={39.5 + (tt % 0.3)} />,
    (tt) => <S06 t={42.6 + (tt % 0.3)} />,
  ];
  return (
    <AbsoluteFill>
      <Plane cam={camKf(t, [[t0 - 0.3, C(x + 80, 1180, 1.4)], [stop + 0.4, C(x + 20, STREET_Y - 563 + 120, 2.0)], [go, C(x + 40, 1200, 1.4)], [sc(11).to, C(x + 200, 1050, 0.95)]])}>
        <CityStreet t={t} dawn={0.85} />
        <She x={x} y={STREET_Y} t={t} seed={7} face={faceAt(t, [[t0, 'smile', {smile: 0.3}], [stop, 'surprise', {wide: 0.5, mouthO: 0}], [perdonaste, 'wistful'], [go - 0.4, 'smile', {smile: 0.35}]])} phone={t > stop && t < go ? 1 : 0} walking={t < stop || t > go ? (t - t0) * 5 : undefined} gaze={t > stop && t < go ? {x: 0, y: 0.72} : {x: 0.5, y: -0.1}} rim={2} rimColor={CALM.dawn} lightSide={-1} />
      </Plane>
      {flashOn && flashIdx >= 0 && flashIdx < 4 && <AbsoluteFill style={{opacity: 0.85, filter: 'saturate(0.6)'}}>{flashes[flashIdx](t)}</AbsoluteFill>}
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(255,214,160,0.25), rgba(0,0,0,0) 60%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

export const FinalQuestion: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(11).from;
  if (t < t0) return null;
  const c = wordAt(11, '¿cuántas');
  const L = (at: number) => prog(t, at - 0.1, at + 0.45);
  const st = {WebkitTextStroke: '10px #140A2A', paintOrder: 'stroke fill'} as const;
  return (
    <>
      <div style={{position: 'absolute', top: 230, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900, opacity: L(c), transform: `translateY(${(1 - L(c)) * 16}px)`}}>
        <div style={{fontSize: 70, lineHeight: 1.08, color: '#fff', ...st}}>¿CUÁNTAS <span style={{color: KEY.abs}}>AUSENCIAS</span></div>
        <div style={{fontSize: 70, lineHeight: 1.08, color: '#fff', ...st}}>PERDONASTE</div>
        <div style={{fontSize: 58, lineHeight: 1.1, color: KEY.hope, ...st}}>SOLO PORQUE VOLVÍA?</div>
      </div>
      <div style={{position: 'absolute', top: 1560, left: 50, right: 130, textAlign: 'center', fontFamily: MONT, opacity: L(c + 2.5), textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
        {SONG.title && <div style={{fontWeight: 900, fontSize: 26, letterSpacing: 3, color: HOPE.pink}}>{SONG.title} — {SONG.artist}</div>}
        <div style={{fontWeight: 900, fontSize: 34, letterSpacing: 6, color: '#fff'}}>LO QUE FUIMOS</div>
        <div style={{fontWeight: 800, fontSize: 24, color: '#fff'}}>@terecordehoy</div>
      </div>
    </>
  );
};

export {Img, staticFile, eyeAt, cut};
