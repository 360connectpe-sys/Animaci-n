import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {lerp} from '../../por-esos-ojos/core/anim';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {DURATION, KEY, SONG, wordAt} from '../data/timeline';
import {At, Cam3, Geo, Light, Stage, coc, floorDisc, handheld, orbit, poly, proj, rnd, sm, useStage} from '../components/space';
import {Actor, FACE, cityReflect, faceAt, himReflect, walkFront, walkSide} from '../components/Actors';
import {Bench, Blocks, Bulbs, DREAMY, FarCity, Floor, Haze, LATE, Lamp, Mood, Motes, NIGHT, Planter, SUNSET, Sky, Tree} from '../env/Sets';
import {CAFE, CafeSet, Chair, Plant, Pendant, Room, RoomSpec, Shaft, Table} from '../env/Interiors';
import {Column, FacadeRow, Stall, Station} from '../env/Rows';
import {AveNight, Sorted, laughing, nightLight, sc} from './PartA';

type It = [number, React.ReactNode];
const SEAT = 150;

/* ================================================================== 05 — millions of people */
export const S05: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(5).from;
  const wide = wordAt(5, 'existan') + 0.25;
  const near = wordAt(5, 'tú') - 0.15;
  const high = wordAt(5, 'encontrarte') + 0.15;
  const v = 210;
  const stop = high + 0.2;
  const d = v * (Math.min(t, stop) - t0) + (t > stop ? 60 * (1 - Math.exp(-(t - stop) * 4)) : 0);
  const hx = -900 + d;
  const mv = t < stop ? 1 : Math.max(0, 1 - (t - stop) / 0.5);
  const L: Light = {...NIGHT.light, color: '#FF9CCB', k: 0.95, tint: [0.88, 0.9, 1.02], shadow: 0.36, lamps: []};
  if (t < wide) {
    // match cut: other eyes, someone else's
    const k = sm(t, t0 + 0.12, wide + 0.15);
    const cam: Cam3 = {x: lerp(37, 0, k), y: lerp(-569, -545, k), z: lerp(-110, -640, k ** 0.8), f: lerp(3400, 1500, Math.min(1, k * 1.6))};
    return (
      <Stage cam={cam} focus={0} ap={12} light={L}>
        <Station t={t} />
        <Sorted items={[...crowdRow(t, 700, 9, 1), ...crowdRow(t, 1200, 9, 3), [0, <Actor key="s" who={4} detail x={0} z={0} t={t} seed={99} sharp face={faceAt(t, [[t0, 'neutral', {smile: 0.2}], [wide, 'neutral', {smile: 0.12, browUp: 0.25}]])} gaze={{x: 0.55 * sm(t, t0 + 0.5, t0 + 0.9), y: 0}} turn={0.4 * sm(t, t0 + 0.5, t0 + 1)} reflect={cityReflect(t, 0.8)} />]]} />
      </Stage>
    );
  }
  const shot = t < near ? 0 : t < high ? 1 : 2;
  const cam: Cam3 = [
    {x: hx + lerp(150, -40, sm(t, wide, near)), y: -640, z: lerp(-1750, -1500, sm(t, wide, near)), f: 1500},
    {x: hx + 70, y: -560, z: lerp(-760, -640, sm(t, near, high)), f: 1500},
    {x: hx, y: lerp(-900, -1080, sm(t, high, 35.5)), z: lerp(-1700, -2650, sm(t, high - 0.2, 35.6)), f: 1500},
  ][shot];
  const look = shot === 1 ? Math.sin((t - near) * 3.4) : Math.sin(t * 2.2) * 0.8;
  const items: It[] = [
    ...crowdRow(t, 420, 11, 1), ...crowdRow(t, 760, 11, 2), ...crowdRow(t, 1150, 12, 3), ...crowdRow(t, 1500, 12, 4), ...(shot === 2 ? [...crowdRow(t, -330, 9, 6, 1, hx), ...crowdRow(t, -700, 8, 7, 1, hx)] : crowdRow(t, -760, 5, 5, 1.2)),
    [0, <Actor key="he" who="he" jacket="petrol" x={hx} z={0} t={t} sharp turn={shot === 2 ? 0 : 0.55 + 0.3 * look} gaze={{x: look, y: shot === 2 ? -0.4 : 0}} face={faceAt(t, [[wide, 'wistful', {smile: 0.05, lid: 0.15}], [near, 'hope', {smile: 0.05, browUp: 0.3}], [high, 'wistful', {smile: 0, lid: 0.25}], [35.2, 'wistful', {smile: 0, lid: 0.3}]])} pose={walkSide(d, 1, mv)} mirror={0.25} reflect={cityReflect(t, 0.7)} rimBoost={0.3} />],
    ...[-1500, -300, 900, 2100].map((x, i): It => [980, <Column key={`c${i}`} x={x} z={980} />]),
    ...(shot === 0 ? [[-820, <Column key="cf" x={-160} z={-820} c="#3A478F" />] as It] : []),
  ];
  return (
    <Stage cam={handheld(cam, t, 0.8)} focus={0} ap={shot === 2 ? 5 : 11} light={L}>
      <Station t={t} />
      <Sorted items={items} />
      <Motes t={t} c={['#FFD18A', '#8FE3FF', '#FF9CCB']} n={22} o={0.6} />
      {/* he keeps a small warm light of his own */}
      {shot === 2 && (() => { const p = proj(cam, hx, -400, 0); return <AbsoluteFill style={{background: `radial-gradient(circle ${430 * p.s}px at ${p.x}px ${p.y}px, rgba(255,209,138,0.42), rgba(255,209,138,0) 100%)`, mixBlendMode: 'screen', opacity: sm(t, high + 0.1, high + 1)}} />; })()}
    </Stage>
  );
};
/** A row of passers-by crossing at depth z, each with their own look, speed and rhythm. */
const crowdRow = (t: number, z: number, n: number, seed: number, speed = 1, avoid?: number): It[] =>
  Array.from({length: n}).map((_, i) => {
    const dir = (i + seed) % 2 ? 1 : -1;
    const v = (150 + ((i * 37 + seed * 11) % 5) * 24) * speed;
    const span = 4200;
    const x = ((((dir * v * t + i * (span / n) + seed * 170) % span) + span) % span) - span / 2;
    const zz = z + ((i * 53) % 5) * 34;
    const id = (i * 7 + seed * 5) % 30;
    return [zz, <Actor key={`r${seed}-${i}`} who={id} x={x} z={zz} t={t} seed={seed * 40 + i} s={0.92 + ((i * 3 + seed) % 5) * 0.04} turn={dir * 0.75} pose={walkSide(v * t + i * 91, dir as 1 | -1)} face={(i + seed) % 3 ? FACE.neutral : FACE.smile} talk={(i + seed) % 4 === 0 ? laughing(t, i) : 0} gaze={{x: dir * 0.5, y: 0}} phone={(i + seed) % 8 === 3 ? 1 : 0} o={avoid === undefined ? 1 : sm(Math.abs(x - avoid), 170, 420)} mirror={zz < 600 ? 0.16 : 0} />];
  });

/* ================================================================== 06 — another smile, the same memory (three match cuts) */
export const S06: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(6).from;
  const lab = wordAt(6, 'labios,') - 0.1;
  const s1 = wordAt(6, 'aprenderte') + 0.1;
  const s2 = wordAt(6, 'sonrisa,') + 0.02;
  const h1 = 39.62;
  const h2 = wordAt(6, 'ni', 1) + 0.28;
  const e1 = wordAt(6, 'una') - 0.05;
  const e2 = wordAt(6, 'diferente.') - 0.02;
  const him = 41.8;
  const day = (t >= s2 && t < h1) || (t >= h2 && t < e1) || (t >= e2 && t < him);
  const who = day ? 'she' : 'friend';
  const L: Light = day ? {...SUNSET.light, dir: -1, k: 1.45, shadow: 0.25} : {...NIGHT.light, dir: -1, color: '#FFB45E', k: 1.1, tint: [0.96, 0.9, 0.98], shadow: 0.3};
  const patrons: It[] = [[-840, 760], [-540, 820], [880, 760]].map(([x, z], i): It => [z, <Actor key={`p${i}`} who={i * 6 + 2} x={x} z={z} t={t} seat={SEAT} turn={i % 2 ? -0.7 : 0.7} talk={laughing(t, i)} face={FACE.smile} />]);
  const two = t < s1;
  if (two || t >= him) {
    const cu = t >= him;
    const cam: Cam3 = cu ? {x: -250, y: -480, z: lerp(-640, -600, sm(t, him, 42.6)), f: 1500} : t < lab ? {x: lerp(-60, 20, sm(t, t0 - 0.2, lab)), y: -500, z: lerp(-1420, -1300, sm(t, t0 - 0.2, lab)), f: 1500} : {x: -200, y: -480, z: lerp(-720, -650, (t - lab) / 1.4), f: 1500};
    const solo = !cu && t >= lab;
    return (
      <Stage cam={handheld(cam, t, 0.7)} focus={0} ap={cu || solo ? 13 : 9} light={L}>
        <CafeSet t={t} night />
        <Sorted items={[...patrons,
          [60, <Chair key="c1" x={-300} z={60} c="#6A4A7A" />], [61, <Chair key="c2" x={300} z={61} c="#6A4A7A" />],
          [0, <Actor key="he" who="he" jacket="petrol" x={-290} z={0} t={t} seat={SEAT} sharp turn={cu ? 0.35 : 0.7} gaze={cu ? {x: lerp(0.5, 0.05, sm(t, him + 0.1, him + 0.4)), y: 0.55 * sm(t, him + 0.1, him + 0.4)} : {x: 0.75, y: 0}} reflect={cityReflect(t, 0.8)} face={faceAt(t, [[t0, 'smile', {smile: 0.45}], [lab + 0.3, 'smile', {smile: 0.4}], [s1, 'wistful', {smile: 0.25}], [him, 'wistful', {smile: 0.2}], [42.4, 'wistful', {smile: 0.08, lid: 0.35}]])} pose={{tilt: cu ? 5 : 3, handL: {x: -46, y: -262}, handR: {x: 90, y: -270}}} />],
          [1, <Actor key="fr" who="friend" x={290} z={1} t={t} seat={SEAT} turn={-0.7} gaze={{x: -0.7, y: 0}} talk={t < 37.4 ? Math.max(0, 0.5 * Math.sin(t * 11)) * (Math.sin(t * 2.3) > -0.4 ? 1 : 0) : 0} face={FACE.smile} pose={{tilt: -4, handL: {x: -90, y: -300 - 40 * Math.max(0, Math.sin(t * 3.1))}, handR: {x: 50, y: -262}}} />],
          [-70, <Table key="t" x={0} z={-70} t={t} w={300} cups={[-110, 110]} />],
        ]} />
        <Motes t={t} c={['#FFD18A', '#FF9CCB']} n={18} o={0.6} />
      </Stage>
    );
  }
  // identical framing for the stranger and for her: only the light, the clothes and the eyes change
  const seg = t < h1 ? 0 : t < e1 ? 1 : 2;
  const segT = [s1, h1, e1][seg];
  const push = (t - segT) * 26;
  const cam: Cam3 = seg === 0 ? {x: 0, y: -468, z: -470 + push, f: 1500} : seg === 1 ? {x: 6, y: -318, z: -560 + push, f: 1750} : {x: 0, y: -(SEAT + 333) - 10, z: -190 + push * 0.4, f: 1500};
  const grin = seg === 0 ? sm(t, s1 + 0.05, s1 + 0.6) : 1;
  return (
    <Stage cam={cam} focus={seg === 1 ? -80 : 0} ap={13} light={L}>
      <CafeSet t={t} night={!day} />
      <Sorted items={[...patrons, [60, <Chair key="c" x={0} z={60} c={day ? undefined : '#6A4A7A'} />],
        [0, <Actor key="w" who={who} x={0} z={0} t={t} seat={SEAT} sharp turn={seg === 0 ? -0.18 : 0} gaze={{x: seg === 0 ? -0.2 : 0, y: seg === 1 ? 0.6 : 0}} wind={day ? 0.35 : 0} face={{...FACE.smile, smile: lerp(0.35, 0.95, grin), blush: day ? 0.8 : 0.45}} dilate={day ? 0.8 : 0.2} reflect={seg === 2 ? (day ? himReflect(1) : cityReflect(t)) : undefined} pose={{tilt: seg === 2 ? 0 : -4, handL: {x: -34, y: -285}, handR: {x: 34, y: -285}}} />],
        [-80, <Table key="t" x={0} z={-80} t={t} w={320} cups={seg === 1 ? [0] : [-150]} />],
        ...(seg === 1 ? [[-84, <At key="hands" x={0} z={-84}>{[-1, 1].map((s) => <g key={s}><path d={`M ${s * 96} -330 Q ${s * 80} -270 ${s * 36} -276`} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={s * 34} cy={-278 - 2 * Math.sin(t * 2)} r={11} fill={INK} />{day && s > 0 && <path d="M 58 -292 L 66 -268" stroke="#FFD166" strokeWidth={7} strokeLinecap="round" />}</g>)}</At>] as It] : []),
      ]} />
      <Motes t={t} c={day ? ['#FFF0D0', '#FFD18A'] : ['#FFD18A', '#FF9CCB']} n={18} o={0.7} />
      {day && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 25% 30%, rgba(255,220,150,0.45), rgba(255,190,140,0) 60%)', mixBlendMode: 'screen'}} />}
    </Stage>
  );
};

/* ================================================================== 07 — to have her in front of you again (imagined) */
const Boulevard: React.FC<{t: number; m: Mood; actors: It[]; on: number; people?: boolean}> = ({t, m, actors, on, people = true}) => {
  const items: It[] = [...actors];
  for (let i = 0; i < 9; i++) {
    items.push([560, <Tree key={`t${i}`} x={-3300 + i * 820} z={560} t={t} m={m} s={0.92} i={i} lights wind={1.3} />]);
    items.push([330, <Planter key={`p${i}`} x={-2900 + i * 820} z={330} t={t} m={m} s={0.8} flower={i % 2 ? '#FF9CB8' : '#FFB45E'} />]);
  }
  for (let i = 0; i < 5; i++) items.push([460, <Lamp key={`l${i}`} x={-2600 + i * 1320} z={460} m={m} on={on} side={i % 2 ? -1 : 1} />]);
  if (people) Array.from({length: 9}).forEach((_, i) => {
    const d = i % 2 ? 1 : -1;
    const v = 105 + (i % 4) * 18;
    const x = ((((d * v * t + i * 560) % 4600) + 4600) % 4600) - 2300;
    const z = 800 + (i % 3) * 140;
    items.push([z, <Actor key={`c${i}`} who={i + 14} x={x} z={z} t={t} turn={d * 0.8} pose={walkSide(v * t + i * 60, d as 1 | -1)} face={i % 2 ? FACE.smile : FACE.neutral} />]);
  });
  return (
    <>
      <Sky m={m} t={t} sun={m.wet ? undefined : [250, 300]} moon={m.wet ? [760, 640] : undefined} birds={!m.wet} />
      <FarCity m={m} t={t} k={1.15} />
      <Haze c={m.fog} o={0.7} />
      <Floor m={m} />
      <FacadeRow m={m} t={t} z={1450} from={-4300} n={11} />
      <Haze c={m.wet ? m.sky[3] : '#FFE3B8'} o={0.35} h={600} />
      <Bulbs z={700} x0={-2200} x1={-200} y={-1230} t={t} />
      <Bulbs z={700} x0={-200} x1={1800} y={-1230} t={t + 3} />
      <Sorted items={items} />
      <Motes t={t} c={m.wet ? ['#8FE3FF', '#FFD18A'] : ['#FFF0D0', '#FFD18A']} n={24} o={0.7} />
      {!m.wet && <Motes t={t} c={['#F4A0B8', '#FFD9E0', '#FFC27A']} n={14} petals />}
    </>
  );
};
export const S07: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(7).from;
  const see = wordAt(7, 'volver') - 0.1;
  const feet = wordAt(7, 'frente') - 0.05;
  const over = wordAt(7, 'ti,') + 0.35;
  const cuHer = wordAt(7, 'mirarla') + 0.3;
  const cuHim = wordAt(7, 'y') + 0.15;
  const two = wordAt(7, 'que') - 0.1;
  const gone = wordAt(7, 'ustedes.') + 0.2;
  // walk, stop when they recognise each other, then come closer
  const walkA = 170 * (Math.min(t, see) - t0) + (t > see ? 40 * (1 - Math.exp(-(t - see) * 5)) : 0);
  const near = 330 * sm(t, feet - 0.35, two - 0.2);
  const da = walkA + near;
  const hx = -900 + da;
  const db = walkA * 0.4 + near;
  const sx = 620 - db;
  const mv = (t < see ? 1 : Math.max(0, 1 - (t - see) / 0.35)) + (t > feet - 0.35 && t < two - 0.2 ? Math.sin(Math.PI * Math.min(1, (t - feet + 0.35) / (two - 0.2 - feet + 0.35))) ** 0.5 : 0);
  const k = Math.min(1, mv);
  const mid = (hx + sx) / 2;
  const blinkK = sm(t, gone, gone + 0.16) * (1 - sm(t, gone + 0.42, gone + 0.62));
  const cold = sm(t, gone + 0.12, gone + 0.7);
  const fadeHer = 1 - sm(t, gone + 0.1, gone + 0.75);
  let cam: Cam3;
  let ap = 9;
  let focus = 0;
  if (t < feet) cam = {x: lerp(hx + 260, mid + 40, sm(t, t0 + 0.3, see + 0.5)), y: -660, z: lerp(-1500, -1900, sm(t, t0, feet)), f: 1500};
  else if (t < over) { cam = {x: hx + 30, y: -75, z: -400, f: 1500}; ap = 14; }
  else if (t < cuHer) { cam = {x: hx + 172, y: -590, z: -640, f: 1250}; ap = 12; focus = lerp(-170, 450, sm(t, over, over + 0.35)); }
  else if (t < cuHim) { cam = {x: sx - 12, y: -548, z: lerp(-600, -500, (t - cuHer) / 1.1), f: 1650}; ap = 15; }
  else if (t < two) { cam = {x: hx + 40, y: -548, z: lerp(-620, -540, (t - cuHim) / 1.1), f: 1650}; ap = 15; }
  else {
    const o = lerp(-330, 330, sm(t, two - 0.5, gone + 0.6));
    cam = orbit({x: lerp(mid, hx + 60, sm(t, gone + 0.7, 52.6)), y: -590, z: lerp(-1420, -1250, sm(t, two, gone)), f: 1500}, o);
    ap = 11;
  }
  const otsHe = t >= over && t < cuHer;
  const warmL: Light = {...SUNSET.light, k: 1.5, color: '#FFC27A'};
  const coldL: Light = {...LATE.light};
  const he = (o = 1) => <Actor key="he" who="he" jacket="petrol" x={hx} z={otsHe ? -170 : 0} t={t} o={o} back={otsHe} sharp={!otsHe} turn={otsHe ? 0 : 0.72} gaze={{x: 0.75, y: 0.25 * cold}} closeEyes={blinkK} dilate={0.8 * (1 - cold)} pose={{...walkSide(da, 1, k), tilt: -2 + 5 * cold}} face={faceAt(t, [[t0, 'wistful', {smile: 0.05}], [see, 'neutral'], [see + 0.4, 'hope', {smile: 0.15, wide: 0.8}], [cuHim, 'hope', {smile: 0.2, wet: 0.5, browIn: 0.5}], [cuHim + 0.9, 'hope', {smile: 0.45, wet: 0.6, browIn: 0.5, lid: 0.1}], [gone, 'smile', {smile: 0.5}], [gone + 0.6, 'wistful', {smile: 0.1}], [52.3, 'wistful', {smile: -0.05, lid: 0.35}]])} wind={0} mirror={cold > 0.5 ? 0.2 : 0} />;
  const she = <Actor key="she" who="she" jacket="lavender" x={otsHe ? hx + 290 : sx} z={otsHe ? lerp(640, 420, sm(t, over - 0.3, cuHer + 0.3)) : 1} t={t} o={fadeHer} sharp turn={otsHe ? -0.35 : -0.72} gaze={{x: otsHe ? -0.4 : -0.75, y: 0}} wind={1.3} dilate={0.7} reflect={t >= cuHer && t < cuHim ? himReflect(0.8) : undefined} pose={{...(otsHe ? walkFront(db, k) : walkSide(db, -1, k)), tilt: -4 * sm(t, cuHer, cuHer + 0.6)}} face={faceAt(t, [[t0, 'neutral', {smile: 0.15}], [see + 0.4, 'neutral', {smile: 0.25, browUp: 0.3}], [cuHer, 'neutral', {smile: 0.25, browUp: 0.2}], [cuHer + 0.8, 'smile', {smile: 0.55}], [gone, 'tender', {smile: 0.55, happy: 0}]])} />;
  const c2 = t < two ? handheld(cam, t, 0.7) : cam;
  return (
    <AbsoluteFill>
      <Stage cam={c2} focus={focus} ap={ap} light={warmL}>
        <Boulevard t={t} m={SUNSET} on={0} actors={[[otsHe ? -170 : 0, he()], [otsHe ? 500 : 1, she]]} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 28% 34%, rgba(255,222,160,0.3), rgba(255,190,140,0) 65%)', mixBlendMode: 'screen'}} />
        {/* the edges glow: this is only imagined */}
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 72% 62% at 50% 50%, rgba(255,240,220,0) 62%, rgba(255,232,220,0.5) 100%)'}} />
      </Stage>
      {cold > 0 && (
        <AbsoluteFill style={{opacity: cold}}>
          <Stage cam={c2} focus={0} ap={ap} light={coldL}>
            <Boulevard t={t} m={LATE} on={1} people={false} actors={[[0, he()], ...(fadeHer > 0.02 ? [[1, she] as It] : [])]} />
          </Stage>
        </AbsoluteFill>
      )}
      {cold > 0 && <Dust cam={c2} x={sx} t={t} at={gone + 0.15} />}
    </AbsoluteFill>
  );
};
/** She dissolves into warm dust that drifts away with the wind. */
const Dust: React.FC<{cam: Cam3; x: number; t: number; at: number}> = ({cam, x, t, at}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>
    {Array.from({length: 90}).map((_, i) => {
      const a = t - at - rnd(i) * 0.45;
      if (a < 0 || a > 1.5) return null;
      const h = 30 + rnd(i + 5) * 650;
      const w = h > 430 ? 125 : 85;
      const p = proj(cam, x + (rnd(i + 9) * 2 - 1) * w + a * a * 130 + a * 40, -h - a * (90 + 150 * rnd(i + 3)), 0);
      return <circle key={i} cx={p.x} cy={p.y} r={(4 + 7 * rnd(i + 2)) * (1 - a / 1.6)} fill={['#FFD99A', '#FFF0D0', '#F6BBD5', '#B7A3F5'][i % 4]} opacity={1 - a / 1.5} />;
    })}
  </svg>
);

/* ================================================================== 08 — everything you imagined living together */
const DL: Light = DREAMY.light;
const TRAIN: RoomSpec = {X: 760, H: 1240, Z: 330, wall: '#C9B8F2', side: '#B29DE4', floor: ['#A78FD6', '#6F5AA6'], plank: '#5E4A92', ceil: '#DCCFF8', frame: '#F4ECFF', holes: [[-560, -330, 560, -1010]]};
const Train: React.FC<{t: number}> = ({t}) => {
  const v = 900;
  const cam = handheld({x: lerp(-50, 50, sm(t, 52, 55.2)), y: -560 + 3 * Math.sin(t * 13), z: lerp(-1390, -1270, sm(t, 52, 55.2)), f: 1500}, t, 0.6);
  const strip = (z: number, span: number, n: number) => Array.from({length: n}).map((_, i) => ({i, x: ((((i * span) / n - v * t * 1) % span) + span) % span - span / 2, z}));
  return (
    <Stage cam={cam} focus={0} ap={6} light={DL}>
      <Sky m={DREAMY} t={t} sun={[760, 330]} birds />
      <Geo>{[[26000, 0.2, '#C9B4EE', 3], [15000, 0.17, '#B49CE6', 7]].map(([z, h, c, sd]) => { const pts: string[] = []; for (let i = 0; i <= 26; i++) { const wx = -((v * t) % 40000) + i * 2600 + -12000; const a = proj(cam, wx, -(z as number) * (h as number) * (0.35 + rnd(i * 3 + (sd as number)) * 0.75), z as number); pts.push(`${a.x} ${a.y}`); } const g = proj(cam, 0, 0, z as number).y + 40; return <path key={z as number} d={`M ${pts[0].split(' ')[0]} ${g} L ${pts.join(' L ')} L ${pts[26].split(' ')[0]} ${g} Z`} fill={c as string} />; })}</Geo>
      <Geo><path d={poly(cam, [[-30000, 0, 1200], [30000, 0, 1200], [30000, 0, 40000], [-30000, 0, 40000]])} fill="#F2C9DE" /><path d={poly(cam, [[-30000, 0, 5200], [30000, 0, 5200], [30000, 0, 9800], [-30000, 0, 9800]])} fill="#A9D4F2" /></Geo>
      {strip(4300, 16000, 12).map(({i, x, z}) => <Tree key={`a${i}`} x={x} z={z} t={t} m={DREAMY} s={1.3} i={i} />)}
      {strip(1900, 9000, 5).map(({i, x, z}) => <Tree key={`b${i}`} x={x} z={z} t={t} m={DREAMY} s={1} i={i + 3} />)}
      {strip(900, 5200, 2).map(({i, x}) => <At key={`p${i}`} x={x} z={900} pad={100} extra={7}><rect x={-22} y={-2600} width={44} height={2700} fill="#8F7CCB" /></At>)}
      <Room r={TRAIN} grid={1} />
      <Shaft hole={TRAIN.holes[0]} z={TRAIN.Z} dx={-0.25} dz={-0.6} c="#FFE2B0" o={0.45} />
      {/* faint reflections of both on the glass */}
      <Actor who="he" jacket="denim" x={-250} z={600} t={t} seat={SEAT + 40} shadow={false} o={0.1} turn={0.5} />
      <Actor who="sheCream" x={250} z={600} t={t} seat={SEAT + 40} shadow={false} o={0.1} turn={-0.5} />
      {[-1, 1].map((s) => <At key={s} x={s * 300} z={120} pad={330}><rect x={-190} y={-560} width={380} height={440} rx={60} fill="#7F6BC8" stroke={INK} strokeWidth={9} /><rect x={-150} y={-540} width={300} height={90} rx={36} fill="#F4ECFF" stroke={INK} strokeWidth={7} /><rect x={-200} y={-200} width={400} height={110} rx={36} fill="#9A86DC" stroke={INK} strokeWidth={9} /></At>)}
      <Actor who="he" jacket="denim" x={-275} z={0} t={t} seat={SEAT} sharp turn={0.62} gaze={{x: 0.7, y: -0.15}} face={faceAt(t, [[52, 'smile'], [53.6, 'smile', {smile: 0.8}], [55, 'happy']])} pose={{tilt: 3, handL: {x: -46, y: -262}, handR: {x: 110, y: -300}}} />
      <Actor who="sheCream" x={275} z={1} t={t} seat={SEAT} sharp turn={-0.4} gaze={{x: -0.55, y: -0.3}} wind={0.3} talk={t > 53.4 && t < 54.6 ? Math.max(0, 0.4 * Math.sin(t * 10)) : 0} face={faceAt(t, [[52, 'smile', {smile: 0.5}], [54, 'smile', {smile: 0.9}]])} pose={{tilt: -5, handL: {x: -120, y: -430 - 14 * Math.sin(t * 3)}, handR: {x: 46, y: -262}}} />
      <At x={0} z={-40} pad={260}><rect x={-150} y={-252} width={300} height={24} rx={10} fill="#F4ECFF" stroke={INK} strokeWidth={8} /><path d="M 0 -228 L 0 -20" stroke={INK} strokeWidth={18} /></At>
    </Stage>
  );
};
const Market: React.FC<{t: number}> = ({t}) => {
  const v = 150;
  const d = v * (t - 54.4);
  const z = 700 - d;
  const cam = handheld({x: lerp(90, -70, sm(t, 54.6, 57)), y: -620, z: z - lerp(1500, 1230, sm(t, 54.6, 57)), f: 1500}, t, 0.7);
  const items: It[] = [
    [z, <Actor key="he" who="he" jacket="denim" x={-165} z={z} t={t} sharp turn={0.5} gaze={{x: 0.7, y: 0}} pose={{...walkFront(d)}} talk={t < 55.8 ? Math.max(0, 0.45 * Math.sin(t * 10)) : 0} face={t < 55.9 ? FACE.smile : FACE.happy} over={<g transform="translate(-104 -262)"><path d="M -44 0 L 44 0 L 36 104 L -36 104 Z" fill="#E9C79A" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M -20 0 q -10 -60 6 -70 M 10 0 q 10 -50 24 -56" stroke="#7BC6A4" strokeWidth={14} strokeLinecap="round" fill="none" /><circle cx={0} cy={-8} r={18} fill="#FF8A5A" stroke={INK} strokeWidth={5} /></g>} />],
    [z + 1, <Actor key="she" who="sheCream" jacket="lavender" x={165} z={z + 1} t={t} sharp turn={-0.5} gaze={{x: -0.7, y: 0}} wind={0.7} pose={walkFront(d + 125)} talk={laughing(t, 2)} face={FACE.happy} />],
  ];
  [900, 1500, 2100, 2700, 3300].forEach((sz, i) => { items.push([sz - 500, <Stall key={`a${i}`} x={-820} z={sz - 500} i={i} t={t} />]); items.push([sz - 260, <Stall key={`b${i}`} x={830} z={sz - 260} i={i + 1} t={t} />]); });
  Array.from({length: 8}).forEach((_, i) => { const a = i % 2 === 0; const cz = 1100 + i * 330 + (a ? 90 : -90) * (t - 54); items.push([cz, <Actor key={`c${i}`} who={i + 3} x={(i % 2 ? 1 : -1) * (330 + (i % 3) * 90)} z={cz} t={t} back={a} pose={walkFront(t * 90 + i * 50)} face={FACE.smile} />]); });
  return (
    <Stage cam={cam} focus={z} ap={10} light={DL}>
      <Sky m={DREAMY} t={t} sun={[330, 330]} birds />
      <FarCity m={DREAMY} t={t} k={0.8} /><Haze c={DREAMY.fog} o={0.8} />
      <Floor m={DREAMY} />
      <Blocks m={DREAMY} t={t} xl={-1250} xr={1250} hk={0.75} />
      <Haze c="#FFF0E0" o={0.4} h={500} />
      <Bulbs z={1500} x0={-1200} x1={1200} y={-1120} t={t} /><Bulbs z={600} x0={-1200} x1={1200} y={-1160} t={t + 2} />
      <Sorted items={items} />
      <Motes t={t} c={['#F6BBD5', '#FFF0D0', '#D9CCFF']} n={16} petals />
    </Stage>
  );
};
const Sea: React.FC<{t: number}> = ({t}) => {
  const cam = handheld({x: lerp(-70, 60, sm(t, 56.4, 58.8)), y: lerp(-640, -700, sm(t, 56.4, 58.8)), z: lerp(-1420, -1250, sm(t, 56.4, 58.8)), f: 1500}, t, 0.6);
  const m: Mood = {...DREAMY, sky: ['#8FA8F0', '#C3B0F6', '#F6BBD5', '#FFE0A0'], light: {...DL, dir: 1}};
  const h = proj(cam, 0, 0, 60000).y;
  const sx = 640 - cam.x * 0.045;
  return (
    <Stage cam={cam} focus={0} ap={5} light={{...m.light, k: 1.7, slant: 0.35, depth: -0.9, shadow: 0.34}}>
      <Sky m={m} t={t} sun={[640, 90]} birds />
      <Geo>
        <defs><linearGradient id="sea" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={h} y2={h + 620}><stop offset="0" stopColor="#FFE0B0" /><stop offset="0.2" stopColor="#C9B4F0" /><stop offset="1" stopColor="#6FA6E6" /></linearGradient></defs>
        <rect x={-10} y={h} width={1100} height={1960 - h} fill="url(#sea)" />
        {Array.from({length: 46}).map((_, i) => { const y = h + 4 + (i / 46) ** 2 * 620; const w = 26 + i * 3.4 + 26 * Math.sin(t * 2.2 + i * 1.3); return <rect key={i} x={sx - w / 2 + 16 * Math.sin(t * 1.3 + i * 0.8)} y={y} width={w} height={2 + i * 0.2} rx={3} fill="#FFF6DE" opacity={0.85 - i * 0.012} />; })}
        {Array.from({length: 26}).map((_, i) => { const p = proj(cam, 0, 0, 900 + i * i * 34); return <path key={`w${i}`} d={`M -20 ${p.y} ${Array.from({length: 12}).map((__, q) => `Q ${q * 100 + 30 + 30 * Math.sin(t + i)} ${p.y - 7 * p.s - 2} ${q * 100 + 80} ${p.y}`).join(' ')}`} stroke="#fff" strokeWidth={1 + 5 * p.s} fill="none" opacity={0.3} />; })}
      </Geo>
      <Geo>
        <path d={poly(cam, [[-6000, 0, cam.z + 61], [6000, 0, cam.z + 61], [6000, 0, 520], [-6000, 0, 520]])} fill="#E3C3E0" />
        {Array.from({length: 9}).map((_, i) => <path key={i} d={poly(cam, [[-6000, 0, 500 - i * 210], [6000, 0, 500 - i * 210], [6000, 0, 492 - i * 210], [-6000, 0, 492 - i * 210]])} fill="#A98CC8" opacity={0.6} />)}
        <path d={poly(cam, [[-6000, 0, 520], [6000, 0, 520], [6000, 110, 520], [-6000, 110, 520]])} fill="#B79BD8" />
      </Geo>
      {Array.from({length: 15}).map((_, i) => <At key={i} x={-1680 + i * 240} z={430} pad={150}><path d="M 0 0 L 0 -330" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M 0 0 L 0 -330" stroke="#F4ECFF" strokeWidth={9} strokeLinecap="round" /></At>)}
      <Geo>{[-330, -190].map((y) => <path key={y} d={poly(cam, [[-6000, y, 430], [6000, y, 430], [6000, y + 26, 430], [-6000, y + 26, 430]])} fill="#F4ECFF" stroke={INK} strokeWidth={5} />)}</Geo>
      <Actor who="he" jacket="denim" back x={-118} z={0} t={t} pose={{tilt: 4, headX: 6, handR: {x: 150, y: -400}}} rimBoost={0.5} sharp />
      <Actor who="sheCream" jacket="lavender" back x={118} z={2} t={t} pose={{tilt: -7 * sm(t, 56.7, 57.7), headX: -16 * sm(t, 56.7, 57.7)}} wind={1.2} rimBoost={0.5} sharp />
      <Motes t={t} c={['#FFF0D0', '#FFD99A']} n={24} o={0.8} />
    </Stage>
  );
};
const HOMER: RoomSpec = {X: 1050, H: 1400, Z: 720, wall: '#F0C6D6', side: '#E2AEC8', floor: ['#E9B48E', '#A8748C'], plank: '#8E5E7A', ceil: '#F8DCE4', frame: '#FFF6EE', holes: [[-420, -360, 420, -1130]]};
const Home: React.FC<{t: number}> = ({t}) => {
  const cam = handheld({x: lerp(60, -20, sm(t, 58.1, 60.4)), y: -530, z: lerp(-1180, -1040, sm(t, 58.1, 60.4)), f: 1500}, t, 0.6);
  return (
    <Stage cam={cam} focus={0} ap={8} light={{...DL, shadow: 0.22}}>
      <Sky m={DREAMY} t={t} sun={[470, 330]} /><FarCity m={DREAMY} t={t} zs={[14000, 7000, 4200]} />
      <Room r={HOMER} grid={2} />
      <Shaft hole={HOMER.holes[0]} z={HOMER.Z} dx={0.3} dz={-0.8} c="#FFE2A8" o={0.5} />
      {[-1, 1].map((s) => <At key={s} x={s * 540} z={690} pad={260}><path d={`M -120 -1200 L 130 -1200 Q ${110 + 12 * Math.sin(t * 1.2 + s)} -700 ${s * -26 + 100 + 16 * Math.sin(t * 1.2 + s)} -230 L -130 -230 Q -110 -700 -120 -1200 Z`} fill="#D9CCFF" stroke={INK} strokeWidth={7} />{[-60, 0, 60].map((q) => <path key={q} d={`M ${q} -1190 Q ${q + 8 * Math.sin(t + q)} -700 ${q + 10 * Math.sin(t * 1.2)} -240`} stroke="#A48CCB" strokeWidth={6} fill="none" />)}</At>)}
      <Pendant x={-640} z={420} H={HOMER.H} t={t} drop={330} /><Plant x={-840} z={420} t={t} s={1.4} /><Plant x={860} z={440} t={t} s={1.2} />
      {[[-760, -820], [780, -860], [700, -660]].map(([x, y], i) => <At key={i} x={x} y={y} z={715} pad={120}><rect x={-80} y={-70} width={160} height={140} rx={8} fill="#FFF8EE" stroke={INK} strokeWidth={8} /><rect x={-62} y={-52} width={124} height={104} fill={['#FFC27A', '#9EDDF5', '#F6BBD5'][i]} /><path d="M -62 52 L -10 -10 L 20 24 L 40 4 L 62 40 L 62 52 Z" fill="#8F7CCB" /></At>)}
      <At x={0} z={110} pad={620}><rect x={-520} y={-450} width={1040} height={360} rx={80} fill="#8FA8E0" stroke={INK} strokeWidth={10} /><rect x={-560} y={-300} width={150} height={260} rx={56} fill="#A9BDF0" stroke={INK} strokeWidth={10} /><rect x={410} y={-300} width={150} height={260} rx={56} fill="#A9BDF0" stroke={INK} strokeWidth={10} /><rect x={-430} y={-190} width={860} height={120} rx={40} fill="#BFCFF6" stroke={INK} strokeWidth={9} /></At>
      <Actor who="he" jacket="cream" x={-190} z={0} t={t} seat={SEAT} sharp turn={0.6} gaze={{x: 0.7, y: 0}} face={faceAt(t, [[58, 'smile', {smile: 0.8}], [59.2, 'happy']])} pose={{tilt: 4, handL: {x: -46, y: -262}, handR: {x: 150, y: -330}}} />
      <Actor who="sheCream" x={190} z={1} t={t} seat={SEAT} sharp turn={-0.6} gaze={{x: -0.7, y: 0}} talk={laughing(t, 1)} face={FACE.happy} pose={{tilt: -6, handL: {x: -90, y: -290 - 30 * Math.sin(t * 3)}, handR: {x: 46, y: -262}}} wind={0.2} />
      <Table x={0} z={-190} t={t} w={250} cups={[-90, 90]} c="#E9C79A" />
      <Motes t={t} c={['#FFF0D0', '#F6BBD5']} n={20} o={0.8} />
    </Stage>
  );
};
export const S08: React.FC<{t: number}> = ({t}) => {
  // each future slides into the next behind something that crosses the lens
  const cuts: [number, React.FC<{t: number}>, string, number][] = [[0, Train, '', 0], [54.85, Market, '#F4ECFF', 130], [56.65, Sea, '#6A4A7A', 190], [58.4, Home, '#D9CCFF', 330]];
  const D = 0.62;
  let i = 0;
  cuts.forEach(([a], k) => { if (t >= a) i = k; });
  const [a, Cur, bar, w] = cuts[i];
  const k = i ? (t - a) / D : 1;
  const Prev = i ? cuts[i - 1][1] : null;
  const e = k < 1 ? k * k * (3 - 2 * k) : 1;
  const edge = lerp(1080 + w, -w, e);
  return (
    <AbsoluteFill>
      {k < 1 && Prev && <Prev t={t} />}
      <AbsoluteFill style={{clipPath: k < 1 ? `inset(0 0 0 ${Math.max(0, edge)}px)` : undefined}}><Cur t={t} /></AbsoluteFill>
      {k < 1 && <div style={{position: 'absolute', top: -20, bottom: -20, left: edge - w / 2, width: w, background: `linear-gradient(90deg, ${INK} 0 6px, ${bar} 7px, #ffffff66 45%, ${bar} 70%, ${INK} calc(100% - 6px))`, filter: 'blur(3px)'}} />}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 72% 60% at 50% 48%, rgba(246,236,255,0) 60%, rgba(246,230,255,0.6) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(255,217,154,0.28), rgba(183,163,245,0.12) 60%)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 09–10 — and you… */
const benchLight: Light = {...LATE.light, lamps: [{x: 250, z: 60, r: 900, color: '#FFD79A', k: 1.2}]};
const BenchSet: React.FC<{t: number; cam: Cam3; ap: number; hero: React.ReactNode}> = ({t, cam, ap, hero}) => (
  <Stage cam={cam} focus={0} ap={ap} light={benchLight}>
    <AveNight t={t * 0.62} m={LATE} crowd={18} clear={420} base={1500} treeFrom={300} actors={[
      [14, <Bench key="b" x={0} z={14} w={560} />], [0, hero], [70, <Lamp key="l" x={420} z={70} m={LATE} side={-1} />],
      [60, <Planter key="pl" x={-430} z={60} t={t} m={LATE} s={0.9} />], [500, <Tree key="tr" x={-640} z={500} t={t} m={LATE} s={0.95} />],
    ]} />
    <Leaves t={t} />
  </Stage>
);
const Leaves: React.FC<{t: number}> = ({t}) => {
  const ctx = useStage();
  return <Geo>{Array.from({length: 11}).map((_, i) => { const a = (t * 0.16 + rnd(i)) % 1; const z = -500 + rnd(i + 3) * 1300; const p = proj(ctx.cam, -900 + a * 1900 + rnd(i + 8) * 300, -1000 * (1 - a) - 20 + 40 * Math.sin(t * 2 + i), z); return <path key={i} d="M 0 0 Q 12 -14 28 -6 Q 16 12 0 0 Z" transform={`translate(${p.x} ${p.y}) rotate(${t * 90 + i * 40}) scale(${p.s * 1.3})`} fill={i % 2 ? '#F0A878' : '#7CC7B0'} opacity={0.9} style={{filter: `blur(${coc(ctx, z) * 0.4}px)`}} />; })}</Geo>;
};
const HX = -120;
const benchHero = (t: number, extra: Partial<React.ComponentProps<typeof Actor>> = {}) => (
  <Actor key="he" who="he" jacket="petrol" x={HX} z={0} t={t} seat={SEAT} sharp mirror={0.12} reflect={cityReflect(t)} {...extra} />
);
export const S09: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(9).from;
  const cam = {x: lerp(40, HX + 30, sm(t, t0 - 0.4, 62.4)), y: lerp(-560, -492, sm(t, t0 - 0.4, 62.4)), z: lerp(-1500, -820, sm(t, t0 - 0.4, 62.6)), f: 1500};
  const look = sm(t, 60.75, 61.25);
  return <BenchSet t={t} cam={handheld(cam, t, 0.5)} ap={10} hero={benchHero(t, {turn: 0.45 * look, gaze: {x: 0.65 * look, y: lerp(0.6, -0.1, look)}, face: faceAt(t, [[t0, 'wistful', {smile: 0, lid: 0.35}], [60.8, 'wistful', {smile: 0, lid: 0.3}], [61.6, 'wistful', {smile: 0.12, lid: 0.12, browUp: 0.2}]]), pose: {tilt: lerp(8, 2, look), handL: {x: -46, y: -262}, handR: {x: 46, y: -262}}})} />;
};
export const S10: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(10).from;
  const swap = wordAt(10, 'ya') - 0.02;
  const pull = wordAt(10, 'antes.') + 0.1;
  const eyeY = -(SEAT + 333) - 4;
  if (t < swap) {
    // her eyes, remembered: warm light, and his silhouette in both pupils
    const cam: Cam3 = {x: 0, y: eyeY + 8, z: lerp(-205, -178, (t - t0) / 1.9), f: 1500};
    const b = sm(t, swap - 0.14, swap - 0.02);
    return (
      <Stage cam={cam} focus={0} ap={12} light={{...SUNSET.light, dir: -1, k: 1.5}}>
        <CafeSet t={t - 34} />
        <Actor who="she" x={0} z={0} t={t} seed={3} seat={SEAT} sharp gaze={{x: 0, y: 0}} dilate={1} reflect={himReflect(1)} closeEyes={b} face={faceAt(t, [[t0, 'smile', {smile: 0.45, lid: 0.04}], [swap, 'smile', {smile: 0.6, lid: 0.06}]])} wind={0.4} />
        <Motes t={t} c={['#FFF0D0', '#FFD18A']} n={24} o={0.9} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 22% 26%, rgba(255,224,160,0.55), rgba(255,190,140,0) 62%)', mixBlendMode: 'screen'}} />
      </Stage>
    );
  }
  const k = sm(t, pull, DURATION - 0.6);
  const macro: Cam3 = {x: HX, y: eyeY + 8, z: lerp(-178, -190, Math.min(1, (t - swap) / (pull - swap))), f: 1500};
  // geometric pull-back keeps the apparent speed even
  const z = -(190 * (2350 / 190) ** k);
  const s = 1500 / -z;
  const cam: Cam3 = t < pull ? macro : {f: 1500, z, x: HX + (110 * k) / s, y: eyeY + 8 - (200 * k) / s};
  const open = 1 - sm(t, swap + 0.02, swap + 0.16);
  const breathe = sm(t, 66.2, 67.1) * (1 - sm(t, 67.3, 68.3));
  return <BenchSet t={t} cam={cam} ap={lerp(11, 5, k)} hero={benchHero(t, {closeEyes: open, turn: 0.18 * sm(t, 65.6, 66.6), gaze: {x: 0.3 * sm(t, 65.6, 66.6), y: -0.45 * sm(t, 65.8, 66.8)}, face: faceAt(t, [[swap, 'wistful', {smile: 0.02, lid: 0.22, wet: 0.55}], [65.4, 'wistful', {smile: 0, lid: 0.25, wet: 0.6}], [67.4, 'wistful', {smile: 0.16, lid: 0.1, wet: 0.4}], [DURATION, 'wistful', {smile: 0.24, lid: 0.08, wet: 0.3}]]), pose: {tilt: 2 - 4 * sm(t, 65.8, 67), bob: 7 * breathe, handL: {x: -46, y: -262}, handR: {x: 46, y: -262}}})} />;
};
export const FinalText: React.FC<{t: number}> = ({t}) => {
  if (t < sc(10).from) return null;
  const rows: [string, number, string, number][] = [
    ['¿SIGUES ENAMORADO', wordAt(10, '¿Sigues'), '#fff', 72],
    ['DE ESOS OJOS', wordAt(10, 'esos'), KEY.love, 92],
    ['QUE YA NO TE MIRAN', wordAt(10, 'ya'), '#fff', 68],
    ['COMO ANTES?', wordAt(10, 'como'), KEY.now, 84],
  ];
  const cr = sm(t, 67.2, 67.9);
  return (
    <>
      <div style={{position: 'absolute', top: 200, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
        {rows.map(([s, at, c, size], i) => { const k = sm(t, at - 0.08, at + 0.42); return <div key={i} style={{fontSize: size, lineHeight: 1.12, color: c, WebkitTextStroke: '11px #110E26', paintOrder: 'stroke fill', textShadow: '0 7px 0 #110E26, 0 12px 34px rgba(6,4,30,0.7)', opacity: k, transform: `translateY(${(1 - k) * 22}px)`, filter: k < 1 ? `blur(${(1 - k) * 7}px)` : undefined}}>{s}</div>; })}
      </div>
      <div style={{position: 'absolute', top: 1530, left: 60, right: 140, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: cr, transform: `translateY(${(1 - cr) * 20}px)`}}>
        <Img src={staticFile('mejalo/images/portada.jpg')} style={{width: 124, height: 124, borderRadius: 14, border: '3px solid rgba(255,255,255,0.85)', objectFit: 'cover'}} />
        <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 14px rgba(6,4,40,1), 0 0 4px rgba(6,4,40,1)'}}>
          <div style={{fontWeight: 900, fontSize: 32, color: KEY.now}}>{SONG.title} — {SONG.artist}</div>
          <div style={{fontWeight: 900, fontSize: 38, letterSpacing: 5}}>LO QUE FUIMOS</div>
          <div style={{fontWeight: 800, fontSize: 28}}>@terecordehoy</div>
        </div>
      </div>
    </>
  );
};
export {CAFE, floorDisc, nightLight};
