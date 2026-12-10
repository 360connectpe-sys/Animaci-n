import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {Her, Him, Person, walkPose} from '../../aquelnap/components/Cast';
import {AVENUE_Y, Glow, NeonAvenue} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {GARDEN, NIGHT, SCENES, WARM, wordAt, wordEnd} from '../data/timeline';
import {AngelGarden, STATUE} from '../env/Garden';
import {BedTop, Blanket, CAFE2, CafeChair, CafeTable2, CafeWarm, DuvetTop, HisRoom, ROOM, TOP, skyAt} from '../env/Rooms';
import {Banner, ChatCard, Pill} from '../components/Phone';
import {Screen, cl, laugh, talking} from './common';

const N = NIGHT;
const Wm = WARM;
const BED_HEAD = ROOM.feetY - (ROOM.bedSeat + 214 + 119); // head centre when seated on the bed edge

/* ================================================================== 01 — hook: 3:47 am, an old chat, many nights the same */
const NIGHTS: [number, string, number][] = [
  // [start, clock, variant]
  [0, '3:47', 0],
  [3.05, '2:13', 1],
  [3.85, '4:05', 2],
  [4.6, '1:58', 3],
];
export const S01: React.FC<{t: number}> = ({t}) => {
  const ti = wordAt(1, 'ti?');
  const nIdx = NIGHTS.reduce((a, n, i) => (t >= n[0] ? i : a), 0);
  const [, clock, v] = NIGHTS[nIdx];
  const cam = camKf(t, [
    [0, C(540, BED_HEAD - 150 / 2.6, 2.6)],
    [1.2, C(540, BED_HEAD - 140 / 2.4, 2.4)],
    [2.9, C(540, 1150, 1.08)],
    [5.9, C(540, 1180, 1.16)],
  ]);
  const face = faceAt(t, [
    [0, 'hope'],
    [1.0, 'hope', {smile: 0.28}],
    [2.2, 'wistful'],
    [3.0, 'tired', {bags: 0.3}],
    [4.6, 'tired', {bags: 0.75, lid: 0.6}],
    [5.6, 'sad', {bags: 0.8}],
  ]);
  const pose = [{tilt: 2}, {tilt: 6, lean: 2}, {tilt: -5}, {tilt: 9, lean: 3}][nIdx];
  const chatK = prog(t, 0.25, 0.7) * (1 - prog(t, 2.5, 2.9));
  const dip = NIGHTS.slice(1).reduce((a, n) => Math.max(a, 1 - Math.abs(t - n[0]) / 0.16), 0);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={v} clock={clock} lamp={nIdx % 2 ? 0.3 : 0.9} monitor={nIdx === 2 ? 0.8 : 0.3} cal={nIdx * 1.0} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={face} phone={1} gaze={{x: 0, y: 0.75}} pose={{seat: 1, seatH: ROOM.bedSeat, ...pose}} rim={1.3} rimColor={N.cyan} lightSide={-1} shadow={false} />
        <Blanket t={t} y={70} />
      </Plane>
      <ChatCard
        top={150}
        left={260}
        width={560}
        k={chatK}
        msgs={[
          {me: false, text: 'buenas noches 🌙', when: '12 MAR'},
          {me: true, text: 'descansa, te quiero'},
          {me: true, text: '¿estás?', when: '2 ABR'},
          {me: true, text: 'te extraño', when: 'HOY 3:46'},
        ]}
        typed=""
        caret={Math.sin(t * 8) > 0}
      />
      <Pill top={250} k={prog(t, 3.0, 3.2) * (1 - prog(t, 5.3, 5.6))} text={`${clock} AM · NOCHE ${[1, 23, 41, 67][nIdx]}`} color={N.pink} />
      {dip > 0 && <AbsoluteFill style={{background: '#05031A', opacity: dip * 0.7}} />}
      {/* the phone light turns violet: the song begins */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 70%, ${N.violet} 0%, rgba(120,59,255,0) 60%)`, opacity: prog(t, ti + 0.5, 5.9), mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 02 — the song: original cover inside the angel garden */
export const S02: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[1];
  const noches = wordAt(2, 'noches,');
  const junior = wordAt(2, 'junior');
  const cam = camKf(t, [
    [sc.from, C(STATUE.x, 900, 1.25)],
    [sc.to + 0.4, C(STATUE.x, 860, 1.45)],
  ]);
  const card = prog(t, sc.from + 0.15, sc.from + 0.9);
  const title = prog(t, noches - 0.45, noches + 0.2);
  const artist = prog(t, junior - 0.2, junior + 0.3);
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={5}>
        <AngelGarden t={t} grow={prog(t, sc.from, sc.to)} />
      </Plane>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, rgba(255,230,167,0.25), rgba(16,10,40,0.55) 70%)'}} />
      <Screen>
        {/* halo above the card */}
        <g opacity={card} transform={`translate(540 ${300 - (1 - card) * 40})`}>
          <ellipse rx={200} ry={40} fill="none" stroke="#FFF6DA" strokeWidth={14} />
          <ellipse rx={200} ry={40} fill="none" stroke={GARDEN.halo} strokeWidth={40} opacity={0.4} filter="url(#blur8)" />
        </g>
        {/* vines growing around the card */}
        {[-1, 1].map((s) => (
          <path key={s} d={`M ${540 + s * 330} 1080 Q ${540 + s * 380} 860 ${540 + s * 320} 640 Q ${540 + s * 280} 470 ${540 + s * 150} 380`} stroke={GARDEN.emerald} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(t, sc.from + 0.3, sc.from + 2.2)} />
        ))}
        {Array.from({length: 16}).map((_, i) => {
          const s = i % 2 ? 1 : -1;
          const k = prog(t, sc.from + 0.4 + i * 0.1, sc.from + 0.8 + i * 0.1);
          const y = 1040 - Math.floor(i / 2) * 82;
          return <ellipse key={i} cx={540 + s * (330 + Math.sin(i) * 26)} cy={y} rx={22 * k} ry={12 * k} fill={i % 3 ? GARDEN.leaf : GARDEN.emerald} stroke={INK} strokeWidth={3} transform={`rotate(${s * 30 + Math.sin(t + i) * 10} ${540 + s * 330} ${y})`} />;
        })}
        {/* waves of the song */}
        {[0, 1, 2].map((i) => {
          const q = ((t - sc.from) * 0.6 + i / 3) % 1;
          return <rect key={i} x={540 - 300 - q * 120} y={720 - 300 - q * 120} width={600 + q * 240} height={600 + q * 240} rx={40 + q * 30} fill="none" stroke={N.violet} strokeWidth={4} opacity={(1 - q) * 0.6 * card} />;
        })}
      </Screen>
      <div style={{position: 'absolute', left: 240, top: 420, width: 600, height: 600, opacity: card, transform: `scale(${0.85 + 0.15 * card}) translateY(${(1 - card) * 30}px)`, borderRadius: 30, overflow: 'hidden', boxShadow: '0 0 80px rgba(255,230,167,0.55), 0 30px 60px rgba(0,0,0,0.6)', border: '6px solid rgba(255,246,218,0.9)'}}>
        <Img src={staticFile('alasnoches/images/portada.jpg')} style={{width: 600, height: 600, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', fontFamily: MONT}}>
        <div style={{fontWeight: 900, fontSize: 104, color: '#fff', letterSpacing: 2, WebkitTextStroke: '10px #15112A', paintOrder: 'stroke fill', textShadow: `0 0 34px ${N.violet}`, opacity: title, transform: `translateY(${(1 - title) * 26}px)`, filter: `blur(${(1 - title) * 8}px)`}}>A LAS NOCHES</div>
        <div style={{fontWeight: 800, fontSize: 46, color: GARDEN.halo, letterSpacing: 14, marginTop: 6, WebkitTextStroke: '6px #15112A', paintOrder: 'stroke fill', opacity: artist}}>JUNIOR H</div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — time keeps going, he stays */
export const S03: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[2];
  const t0 = sc.from;
  const recuerdos = wordAt(3, 'recuerdos,');
  const day = 0.95 + Math.max(0, t - t0 - 0.3) / 4.3;
  const cal = Math.max(0, t - t0 - 0.4) / 1.35;
  const v = Math.floor(cal) % 4;
  const [, sky1] = skyAt(day);
  const tired = prog(t, t0, sc.to);
  const memory = prog(t, recuerdos - 0.3, recuerdos + 0.4);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1060, 1.04)],
    [recuerdos - 0.4, C(560, 1110, 1.3)],
    [sc.to + 0.3, C(560, 1110, 1.42)],
  ]);
  const face = faceAt(t, [
    [t0, 'tired', {bags: 0.5}],
    [t0 + 3, 'wistful', {bags: 0.6}],
    [recuerdos - 0.3, 'tired', {bags: 0.7, lid: 0.6}],
    [recuerdos + 0.4, 'wistful', {bags: 0.6, smile: 0.25}],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} day={day} v={v} cal={cal} clock={['8:10', '13:25', '19:40', '23:55', '2:30', '7:05', '18:20'][Math.floor(cal) % 7]} lamp={0.4} monitor={0.3} warm={memory * 0.25} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={face} gaze={{x: -0.25, y: -0.35 + 0.5 * tired}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: lerp(2, 11, tired), lean: lerp(0, 4, tired), handL: {x: -70, y: -420}, handR: {x: 80, y: -410}}} rim={1.5} rimColor={sky1} lightSide={-1} shadow={false} />
        <Blanket t={t} y={70} />
        {/* the memories glow in the photos on the wall */}
        <Glow x={1210} y={630} r={260} c={Wm.gold} o={0.6 * memory} />
      </Plane>
      <AbsoluteFill style={{background: `radial-gradient(circle at 80% 35%, ${Wm.gold}55, rgba(0,0,0,0) 60%)`, opacity: memory, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — a message! (not hers) */
export const S04: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[3];
  const t0 = sc.from;
  const regrese = wordAt(4, 'regrese,');
  const escriba = wordAt(4, 'escriba');
  const tambien = wordAt(4, 'también');
  const buzz = regrese - 0.2;
  const stop = buzz + 0.35;
  const look = buzz + 0.55;
  const reveal = tambien - 0.35;
  const lower = wordEnd(4, 'extraña.') - 0.15;
  const walkOn = lower + 0.6;
  // walking: until `stop`, then again from `walkOn`
  const speed = 150;
  const x0 = -260;
  const xStop = x0 + (stop - t0) * speed;
  const x = t < stop ? x0 + (t - t0) * speed : t < walkOn ? xStop : xStop + (t - walkOn) * speed * 0.8;
  const walking = t < stop - 0.15 || t > walkOn ? (t - t0) * 6.2 : undefined;
  const phone = prog(t, stop - 0.05, look) * (1 - prog(t, lower, lower + 0.5));
  const face = faceAt(t, [
    [t0, 'tired', {bags: 0.5}],
    [buzz, 'tired', {bags: 0.5}],
    [look, 'surprise', {mouthO: 0, bags: 0.4}],
    [escriba, 'hope', {bags: 0.3}],
    [reveal - 0.1, 'hope', {smile: 0.5, bags: 0.3}],
    [reveal + 0.6, 'confused', {bags: 0.4}],
    [lower, 'sad', {bags: 0.5}],
    [walkOn + 0.5, 'tired', {bags: 0.6, smile: -0.3}],
  ]);
  const headUp = prog(t, escriba - 0.1, escriba + 0.4) * (1 - prog(t, reveal, reveal + 0.8));
  const slump = prog(t, reveal + 0.4, lower + 0.4);
  const gaze = t < buzz ? {x: 0.2, y: 0} : t < look ? {x: 0.3, y: 0.5} : t < lower ? {x: 0, y: lerp(0.8, 0.55, headUp)} : {x: 0.2, y: 0.85};
  const cam = camKf(t, [
    [t0 - 0.3, C(x0 + 80, 1250, 1.05)],
    [stop, C(xStop + 40, 1240, 1.12)],
    [escriba - 0.1, C(xStop, AVENUE_Y - 560, 2.0)],
    [lower, C(xStop, AVENUE_Y - 560, 2.15)],
    [walkOn + 0.4, C(xStop + 60, 1260, 1.15)],
    [sc.to + 0.4, C(xStop + 200, 1260, 1.1)],
  ]);
  const vib = t > buzz && t < look ? Math.sin(t * 70) * 4 : 0;
  const crowd: [number, number, number, number, number][] = [
    // [i, x0, speed, y, scale]
    [0, 1300, -120, AVENUE_Y - 120, 0.72],
    [1, -900, 90, AVENUE_Y - 110, 0.72],
    [3, 700, -70, AVENUE_Y - 130, 0.7],
    [2, -400, 110, AVENUE_Y - 140, 0.68],
  ];
  return (
    <AbsoluteFill>
      <Plane cam={cam} blur={Math.max(0, (cam.zoom - 1.15) * 5)}>
        <NeonAvenue t={t} />
        {crowd.map(([i, cx0, sp, y, s]) => {
          const cx = cx0 + (t - t0) * sp;
          return <Person key={i} i={i} x={cx} y={y} s={s} t={t} seed={10 + i} expression="neutral" walking={(t - t0) * 6 + i} gaze={{x: sp > 0 ? 0.6 : -0.6, y: 0}} shadow={false} rim={0.8} rimColor={N.pink} />;
        })}
        {/* a couple holding hands across the street */}
        {(() => {
          const cx = 1500 - (t - t0) * 80;
          return (
            <g>
              <Person i={1} x={cx} y={AVENUE_Y - 125} s={0.7} t={t} seed={21} expression="smile" walking={(t - t0) * 6} gaze={{x: 0.6, y: 0}} pose={{handR: {x: 150, y: -330}}} shadow={false} />
              <Person i={0} x={cx + 150} y={AVENUE_Y - 125} s={0.7} t={t} seed={22} expression="smile" walking={(t - t0) * 6 + 1} gaze={{x: -0.6, y: 0}} pose={{handL: {x: -150, y: -330}}} shadow={false} />
            </g>
          );
        })()}
      </Plane>
      <Plane cam={cam}>
        <Him x={x} y={AVENUE_Y} t={t} seed={3} face={face} gaze={gaze} walking={walking} phone={phone} pose={{tilt: lerp(0, 8, slump) - headUp * 3, lean: slump * 3, headX: vib * 0.3}} rim={1.2} rimColor={phone > 0.5 ? '#BFD3FF' : N.pink} lightSide={-1} />
        {t > buzz && t < look && [0, 1, 2].map((i) => <path key={i} d={`M ${x + 120 + i * 18} ${AVENUE_Y - 330 - i * 6} q 10 20 0 40`} stroke="#BFD3FF" strokeWidth={5} fill="none" opacity={0.8} />)}
      </Plane>
      <Banner top={190} k={prog(t, buzz, buzz + 0.25) * (1 - prog(t, lower + 0.2, lower + 0.6))} title={t < reveal ? 'Nuevo mensaje' : 'Mamá ❤️'} body={t < reveal ? '········' : '¿Ya cenaste, hijo? Te guardé comida 🍲'} reveal={prog(t, reveal, reveal + 0.35)} />
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — five nights, tired of hoping */
export const S05: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[4];
  const d = (sc.to - sc.from) / 5;
  const i = Math.min(4, Math.max(0, Math.floor((t - sc.from) / d)));
  const lt = t - (sc.from + i * d);
  const bags = 0.25 + i * 0.18;
  const clocks = ['1:12', '2:40', '3:15', '4:30', '6:02'];
  const days = [94, 112, 131, 150, 168];
  let node: React.ReactNode;
  if (i === 0) {
    node = (
      <Plane cam={C(540, 1140, 1.12 + lt * 0.05)}>
        <HisRoom t={t} v={1} clock={clocks[0]} lamp={0.8} monitor={0.2} cal={4} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(lt, [[0, 'wistful', {bags}], [1, 'tired', {bags}]])} gaze={{x: 0.6, y: 0.4}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6, handL: {x: -70, y: -420}, handR: {x: 80, y: -410}}} rim={1.2} rimColor={N.cyan} lightSide={-1} shadow={false} />
        <Blanket t={t} y={70} />
      </Plane>
    );
  } else if (i === 1) {
    node = (
      <Plane cam={C(ROOM.deskX + 200, 1330, 1.55 + lt * 0.06)}>
        <HisRoom t={t} v={2} clock={clocks[1]} lamp={0} monitor={0.9} cal={4} />
        <Him x={ROOM.deskX + 360} y={ROOM.feetY} t={t} seed={3} face={faceAt(lt, [[0, 'tired', {bags}], [0.8, 'sad', {bags}]])} phone={1} gaze={{x: 0, y: 0.8}} pose={{seat: 1, seatH: ROOM.deskSeat, tilt: 8, lean: 4}} rim={1.4} rimColor={N.cyan} lightSide={-1} shadow={false} />
      </Plane>
    );
  } else {
    // 3: lying staring at the ceiling · 4: asleep, phone in hand · 5: wakes, checks the screen
    const lying = i < 4;
    node = (
      <Plane cam={C(TOP.leftX + 60, 1420, 1.25 + lt * 0.06)}>
        <BedTop t={t} warm={0} />
        {lying ? (
          <Him x={TOP.leftX} y={TOP.feetY} t={t} seed={3} face={i === 2 ? {...faceAt(0, [[0, 'tired']]), bags, lid: 0.25} : {...faceAt(0, [[0, 'tired']]), bags}} closeEyes={i === 3 ? 1 : 0} gaze={{x: 0, y: -0.2}} pose={{tilt: i === 3 ? 12 : 0, handR: i === 3 ? {x: 120, y: -330} : undefined}} rim={0.6} rimColor={N.cyan} lightSide={-1} shadow={false} />
        ) : (
          <Him x={TOP.leftX} y={TOP.feetY} t={t} seed={3} face={faceAt(lt, [[0, 'tired', {bags: 1, lid: 0.9}], [0.4, 'hope', {bags: 1}], [0.8, 'sad', {bags: 1}]])} phone={1} gaze={{x: 0, y: 0.7}} pose={{tilt: 4}} rim={1.4} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
        )}
        {i === 3 && (
          <g transform={`translate(${TOP.leftX + 120} ${TOP.feetY - 330})`}>
            <rect x={-34} y={-54} width={68} height={110} rx={14} fill="#0B0D14" stroke={INK} strokeWidth={6} transform="rotate(14)" />
            <rect x={-26} y={-46} width={52} height={94} rx={8} fill="#BFD3FF" opacity={0.5 + 0.3 * Math.sin(t * 3)} transform="rotate(14)" />
            <Glow x={0} y={0} r={160} c="#BFD3FF" o={0.35} />
          </g>
        )}
        <DuvetTop t={t} warm={0} her={0} />
      </Plane>
    );
  }
  const wipe = lt < 0.22 && i > 0 ? 1 - lt / 0.22 : 0;
  return (
    <AbsoluteFill>
      {node}
      {/* a shadow sweeps across between nights */}
      {wipe > 0 && <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(5,3,26,0) ${(1 - wipe) * 100 - 30}%, rgba(5,3,26,0.95) ${(1 - wipe) * 100}%, rgba(5,3,26,0) ${(1 - wipe) * 100 + 30}%)`}} />}
      <Pill top={250} k={prog(lt, 0.05, 0.25)} text={`${clocks[i]} AM · NOCHE ${days[i]}`} color={N.violet} />
      {i === 4 && <Banner top={330} k={prog(lt, 0.45, 0.7)} app="Mensajes" title="Sin mensajes nuevos" body=" " glow={N.violet} />}
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — café: the steam brings her back, then the chair is empty */
export const S06: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[5];
  const pensando = wordAt(6, 'pensando');
  const alguien = wordAt(6, 'alguien');
  const querido = wordAt(6, 'querido,');
  const pero = wordAt(6, 'pero');
  const steam = prog(t, pensando - 0.3, alguien) * (1 - prog(t, alguien + 0.4, alguien + 1.0));
  const ghost = prog(t, alguien - 0.4, alguien + 0.5) * (1 - prog(t, pero + 0.3, pero + 1.4));
  const warm = ghost;
  const herLaugh = laugh(t, alguien + 0.6, querido - 0.4, 1);
  const himLaugh = laugh(t, alguien + 0.9, querido - 0.3, 0.8);
  const cam = camKf(t, [
    [sc.from - 0.3, C(430, 1350, 1.15)],
    [alguien, C(520, 1330, 1.22)],
    [querido, C(620, 1310, 1.35)],
    [pero + 0.6, C(520, 1300, 1.42)],
    [sc.to + 0.4, C(360, 1220, 1.9)],
  ]);
  const face = faceAt(t, [
    [sc.from, 'tired', {bags: 0.5}],
    [pensando, 'wistful', {bags: 0.5}],
    [alguien + 0.4, 'smile', {bags: 0.3}],
    [alguien + 1.0, 'happy'],
    [querido, 'tender'],
    [pero + 0.3, 'smile', {smile: 0.5}],
    [pero + 1.3, 'wistful', {bags: 0.4}],
    [sc.to, 'sad', {bags: 0.5}],
  ]);
  const herFace = faceAt(t, [
    [alguien, 'smile'],
    [alguien + 0.6, 'happy'],
    [querido, 'tender'],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <CafeWarm t={t} warm={0.35 + 0.65 * warm} />
        <CafeChair x={CAFE2.himX} warm={warm} />
        <CafeChair x={CAFE2.herX} warm={warm} />
        {ghost > 0 && (
          <g opacity={ghost}>
            <Glow x={CAFE2.herX} y={1300} r={300} c={Wm.gold} o={0.45} />
            <Her x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={herFace} talk={herLaugh || talking(t, querido - 0.3, pero)} gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -6 + (herLaugh ? Math.sin(t * 11) * 3 : 0), bob: herLaugh ? Math.abs(Math.sin(t * 11)) * 5 : 0}} rim={1.6} rimColor={Wm.gold} lightSide={-1} />
          </g>
        )}
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={face} talk={himLaugh} gaze={t < pensando ? {x: 0.3, y: 0.6} : {x: 0.85, y: 0.05}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4 + (himLaugh ? Math.sin(t * 11) * 2 : 0), bob: himLaugh ? Math.abs(Math.sin(t * 11)) * 4 : 0, handR: {x: 95, y: -290}}} rim={1.1} rimColor={warm > 0.3 ? Wm.gold : N.violet} lightSide={1} />
        <CafeTable2 t={t} warm={warm} steam={steam} />
        {/* steam swirl turning into her */}
        {steam > 0 && [0, 1, 2, 3].map((k) => <circle key={k} cx={lerp(410, CAFE2.herX, steam) + Math.sin(t * 2 + k) * 50} cy={lerp(1550, 1250, steam) - k * 60} r={80 + k * 30} fill="#FFFFFF" opacity={0.12 * steam} filter="url(#blur24)" />)}
      </Plane>
    </AbsoluteFill>
  );
};

