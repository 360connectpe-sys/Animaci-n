import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {lerp} from '../../por-esos-ojos/core/anim';
import {KEY, SCENES, SONG, wordAt} from '../data/timeline';
import {At, Cam3, Geo, Light, Stage, camPath, floorDisc, handheld, mix, poly, proj, rnd, sm, smooth} from '../components/space';
import {Actor, FACE, cityReflect, faceAt, himReflect, walkFront, walkSide} from '../components/Actors';
import {Bench, Blocks, Bulbs, Car, FarCity, Floor, Fountain, Haze, Lamp, Motes, NIGHT, Planter, Road, SUNSET, Sky, Tree} from '../env/Sets';
import {CafeSet, Chair, Table} from '../env/Interiors';
import {EyeWorld} from './EyeWorld';

export const sc = (i: number) => SCENES[i - 1];
/** Painter's order by depth. */
export const Sorted: React.FC<{items: [number, React.ReactNode][]}> = ({items}) => <>{[...items].sort((a, b) => b[0] - a[0]).map(([, n], i) => <React.Fragment key={(n as React.ReactElement)?.key ?? i}>{n}</React.Fragment>)}</>;

const Feature: React.FC<{lines: [string, string][]; k: number; top?: number; size?: number}> = ({lines, k, top = 250, size = 74}) => k <= 0 ? null : (
  <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.08, opacity: k, transform: `translateY(${(1 - k) * 22}px)`}}>
    {lines.map(([l, c], i) => <div key={i} style={{color: c, WebkitTextStroke: '11px #110E26', paintOrder: 'stroke fill', textShadow: '0 7px 0 #110E26, 0 12px 34px rgba(6,4,30,0.7)'}}>{l}</div>)}
  </div>
);
export {Feature};

/* ================================================================== the night avenue (shared by scenes 1, 2 and 9–10) */
const walkers = Array.from({length: 26}).map((_, i) => {
  const away = i % 5 < 2;
  return {i, away, x: -760 + ((i * 397) % 1130), z: -900 + i * 215, v: 120 + (i % 6) * 16};
});
export const AVE_LAMPS = [-1400, 0, 1400, 2800, 4200].flatMap((z) => [{x: -640, z, r: 760, color: '#FFD18A', k: 1.3}]);
export const AveNight: React.FC<{t: number; m?: typeof NIGHT; actors?: [number, React.ReactNode][]; crowd?: number; clear?: number; skip?: number[]; base?: number; cars?: boolean; treeFrom?: number}> = ({t, m = NIGHT, actors = [], crowd = 26, clear = 230, skip = [], base = 0, cars = true, treeFrom = -1e6}) => {
  const items: [number, React.ReactNode][] = [...actors];
  walkers.slice(0, crowd).forEach((w) => {
    if (skip.includes(w.i)) return;
    const z = base + w.z + (w.away ? 1 : -1) * w.v * t;
    let x = w.x;
    if (Math.abs(x) < clear) x = x < 0 ? x - clear : x + clear;
    items.push([z, <Actor key={`c${w.i}`} who={w.i} x={x} z={z} t={t} seed={60 + w.i} back={w.away} s={0.93 + (w.i % 5) * 0.035} pose={walkFront(w.v * t + w.i * 77)} face={w.i % 3 ? FACE.neutral : FACE.smile} talk={w.i % 7 === 0 ? 0.3 + 0.3 * Math.sin(t * 9) : 0} gaze={{x: Math.sin(w.i) * 0.6, y: 0}} turn={0.35 * Math.sin(w.i * 2.1)} phone={w.i % 9 === 4 && !w.away ? 1 : 0} mirror={z < 900 ? 0.2 * m.wet : 0} />]);
  });
  [-1400, 0, 1400, 2800, 4200, 5600].forEach((z, i) => {
    items.push([z + 4, <Lamp key={`l${i}`} x={-770} z={z} m={m} side={1} />]);
    if (z + 700 > treeFrom) items.push([z + 704, <Tree key={`t${i}`} x={520} z={z + 700} t={t} m={m} s={0.8} i={i} lights={i % 2 === 0} />]);
    items.push([z + 300, <Planter key={`p${i}`} x={-820} z={z + 300} t={t} m={m} s={0.8} />]);
  });
  if (cars) for (let i = 0; i < 6; i++) {
    const front = i % 2 === 0;
    const span = 9000;
    const z = front ? 7800 - ((t * 620 + i * 1500) % span) : -1200 + ((t * 480 + i * 1500) % span);
    items.push([z, <Car key={`k${i}`} x={front ? 760 : 1170} z={z} c={['#D94F9E', '#377DFF', '#F2B84B', '#E8E6F4', '#2FA58F', '#8C2F45'][i]} front={front} />]);
  }
  return (
    <>
      <Sky m={m} t={t} moon={[770, 620]} />
      <FarCity m={m} t={t} />
      <Haze c={m.fog} o={0.75} />
      <Floor m={m}><Road x0={560} x1={1370} c="#171A36" /></Floor>
      <Blocks m={m} t={t} mirror />
      <Blocks m={m} t={t} />
      <Haze c={m.sky[3]} o={0.22} h={420} />
      <Bulbs z={1700} x0={-900} x1={1500} y={-1180} t={t} />
      <Bulbs z={3300} x0={-900} x1={1500} y={-1240} t={t + 2} />
      <Sorted items={items} />
      <Motes t={t} c={['#FFD18A', '#53D9EA', '#FF7AC0']} n={24} o={0.55} />
    </>
  );
};
export const nightLight = (extra: Partial<Light> = {}): Light => ({...NIGHT.light, lamps: AVE_LAMPS, ...extra});

/* ================================================================== 01 — among a million eyes */
export const S01: React.FC<{t: number}> = ({t}) => {
  const see = wordAt(1, 'todavía') - 0.05;
  const ots = wordAt(1, 'quisieras') + 0.25;
  const turnT = wordAt(1, 'mirar') + 0.15;
  const back = wordAt(1, 'suyos?') + 0.2;
  // he walks towards us, slows and stops when he thinks he has seen her
  const v = 170;
  const dist = t < see ? v * t : v * see + v * 0.42 * (1 - Math.exp(-(t - see) / 0.42)) + (t > back + 1.0 ? 120 * Math.max(0, t - back - 1.0) * sm(t, back + 1.0, back + 1.6) : 0);
  const hz = 1100 - dist;
  const moving = t < see ? 1 : Math.max(0, 1 - (t - see) / 0.7) + sm(t, back + 1.0, back + 1.6);
  const shot = t < see ? 0 : t < ots ? 1 : t < back ? 2 : 3;
  // passing cars sweep a warm light over his face
  const sweep = Math.max(0, Math.sin(t * 2.1 - 0.4)) ** 6;
  const light = nightLight({k: 0.8 + 0.7 * sweep});
  let cam: Cam3;
  if (shot === 0) cam = {x: lerp(0, 70, sm(t, 0.6, see)), y: lerp(-560, -600, sm(t, 0.4, see)), z: hz - lerp(208, 1560, smooth(Math.max(0, t - 0.35) / (see - 0.35))), f: 1500};
  else if (shot === 1) cam = {x: 20, y: -560, z: hz - lerp(620, 520, (t - see) / 0.8), f: 1500};
  else if (shot === 2) cam = {x: lerp(150, 60, sm(t, ots, back)), y: -600, z: -640 + 90 * sm(t, ots, back), f: 1500};
  else cam = {x: lerp(-20, 10, sm(t, back, 8)), y: -562, z: hz - lerp(560, 760, sm(t, back, 8.3)), f: 1500};
  if (shot > 0) cam = handheld(cam, t, 0.8);
  const heroFace = faceAt(t, [[0, 'wistful', {lid: 0.12, smile: 0}], [1.6, 'wistful', {lid: 0.18}], [see, 'neutral', {browUp: 0.1}], [see + 0.35, 'hope', {smile: 0.15}], [ots, 'hope', {smile: 0.4}], [back, 'hope', {smile: 0.35}], [back + 0.9, 'wistful', {smile: 0.02, lid: 0.3}], [8.2, 'wistful', {smile: 0.05, lid: 0.22}]]);
  const look = t < 1.2 ? 0 : t < 2.6 ? -0.75 * sm(t, 1.4, 1.8) : t < see ? lerp(-0.75, 0.7, sm(t, 2.55, 2.95)) : lerp(0.7, -0.15, sm(t, see, see + 0.25));
  const eyeX = shot === 3 ? lerp(-0.1, -0.35, sm(t, back + 0.4, back + 0.9)) : look;
  const eyeY = shot === 3 ? 0.5 * sm(t, back + 0.5, back + 1.0) - 0.3 * sm(t, back + 1.2, back + 1.7) : 0;
  const hero = <Actor key="he" who="he" jacket="petrol" x={0} z={hz} t={t} face={heroFace} gaze={{x: eyeX, y: eyeY}} turn={eyeX * 0.5} pose={{...walkFront(dist, Math.min(1, moving)), tilt: shot === 3 ? 4 * sm(t, back + 0.4, back + 1.1) : 0}} dilate={shot === 1 ? 1 : 0} reflect={cityReflect(t)} mirror={0.26} sharp={shot !== 2} />;

  if (shot === 2) {
    const z0 = 0;
    const tk = sm(t, turnT, turnT + 0.42);
    return (
      <Stage cam={cam} focus={lerp(-250, 780, sm(t, ots, ots + 0.45))} ap={13} light={light}>
        <AveNight t={t} crowd={22} clear={520} skip={[0, 1, 2, 3, 6, 7]} base={-400} treeFrom={900} actors={[
          [780, <Actor key="al" who="alike" x={90} z={780} t={t} back={tk < 0.45} turn={tk < 0.45 ? 0 : lerp(-0.9, -0.12, (tk - 0.45) / 0.55)} gaze={{x: -0.2, y: 0}} face={{...FACE.neutral, smile: 0.12, browUp: 0.15}} pose={{lean: 2 * Math.sin(tk * 3.14), tilt: -4 * Math.sin(tk * 3.14)}} wind={0.8 + Math.sin(tk * 3.14) * 1.4} rimBoost={0.9 * (1 - tk * 0.6)} mirror={0.22} />],
          [z0 - 110, <Actor key="he" who="he" jacket="petrol" back x={-105} z={z0 - 110} t={t} pose={{tilt: 2}} />],
        ]} />
        <AbsoluteFill style={{background: `radial-gradient(circle 420px at ${proj(cam, 90, -520, 780).x}px ${proj(cam, 90, -520, 780).y}px, rgba(255,200,120,${0.38 * (1 - tk)}), rgba(255,200,120,0) 100%)`, mixBlendMode: 'screen'}} />
      </Stage>
    );
  }
  return (
    <Stage cam={cam} focus={hz} ap={shot === 0 ? 10 : 12} light={light}>
      <AveNight t={t} clear={shot === 0 ? 250 : 300} treeFrom={hz + 250} actors={[[hz, hero]]} skip={shot === 0 ? [] : [0, 1, 2, 3, 4]} />
      {/* somebody crosses right in front of the lens and wipes to the shop window */}
      {t > 7.55 && <At x={lerp(-1000, 900, (t - 7.55) / 0.8)} y={140} z={cam.z + 330} tint={false} sharp pad={900}><defs><linearGradient id="passer" x1="0" x2="1"><stop offset="0" stopColor="#3A2F86" /><stop offset="0.45" stopColor="#6651B8" /><stop offset="0.8" stopColor="#A04FA8" /><stop offset="1" stopColor="#FF9CCB" /></linearGradient></defs><rect x={-240} y={-1100} width={480} height={1300} rx={200} fill="url(#passer)" style={{filter: 'blur(9px)'}} /></At>}
    </Stage>
  );
};
export const S01Feature: React.FC<{t: number}> = ({t}) => <Feature lines={[['¿CÓMO ENAMORARTE', '#fff'], ['DE OTROS OJOS?', KEY.now]]} k={sm(t, 0.05, 0.4) * (1 - sm(t, 2.95, 3.25))} top={236} size={78} />;

/* ================================================================== 02 — his reflection, and the song inside the glass */
export const S02: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(2).from;
  const habla = wordAt(2, 'habla');
  const fr = wordAt(2, 'Fuerza');
  const mj = wordAt(2, 'Me');
  const stop = t0 + 1.25;
  const v = 300;
  const x = -560 + v * Math.min(t, stop) - v * t0 + (t > stop ? 60 * (1 - Math.exp(-(t - stop) * 5)) : 0);
  const dist = x + 560;
  const turned = sm(t, stop + 0.05, stop + 0.4);
  const enter = sm(t, habla - 0.15, fr + 0.95);
  const cam: Cam3 = handheld({x: lerp(-230, 0, sm(t, t0, stop + 0.3)), y: lerp(-560, -700, enter), z: lerp(-1450, 520, enter), f: 1500}, t, 0.7);
  const L: Light = {...NIGHT.light, color: '#7FB0FF', dir: 1, k: 1.2};
  const W0 = 640;
  const glow = 1 - enter;
  const wall = '#262C5C';
  const pt = (x0: number, y0: number, x1: number, y1: number, z: number) => poly(cam, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]);
  const hero = {who: 'he' as const, jacket: 'petrol' as const, x, t, headphones: 0};
  const beat = Math.abs(Math.sin(t * 5.2));
  return (
    <Stage cam={cam} focus={lerp(0, 1900, sm(t, habla - 0.2, fr + 0.3))} ap={9} light={L}>
      {/* inside: a moonlit sea in the colours of the cover */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #020726 0%, #0626A8 34%, #0D49F0 50%, #052094 58%, #01061F 100%)'}} />
      <Geo blur={2}>
        {(() => { const p = proj(cam, 0, -1600, 9000); const h = proj(cam, 0, 0, 14000).y; return (
          <g>
            <circle cx={p.x} cy={p.y} r={210} fill="#69C4FF" opacity={0.22} /><circle cx={p.x} cy={p.y} r={92} fill="#A9E4FF" />
            {Array.from({length: 26}).map((_, i) => { const y = h + 8 + i * i * 1.6; const w = 60 + 40 * Math.sin(i * 1.7 + t * 2) + i * 10; return <rect key={i} x={p.x - w / 2 + 10 * Math.sin(t * 1.4 + i)} y={y} width={w} height={3 + i * 0.35} rx={3} fill="#8AD6FF" opacity={0.65 - i * 0.02} />; })}
          </g>
        ); })()}
      </Geo>
      {/* music bars standing in depth behind the sleeve */}
      {[2700, 2350].map((z, r) => (
        <At key={z} x={0} y={0} z={z} tint={false} pad={1400} o={0.85 * sm(t, habla, fr)}>
          {Array.from({length: 23}).map((_, i) => { const h = 120 + 330 * Math.abs(Math.sin(t * (2.4 + (i % 5) * 0.7) + i * 1.3 + r)) * (1 - Math.abs(i - 11) / 15); return <rect key={i} x={-1100 + i * 98} y={-h} width={46} height={h} rx={20} fill={r ? '#53D9EA' : '#377DFF'} opacity={0.35 + 0.25 * r} />; })}
        </At>
      ))}
      <At x={0} y={-900} z={1950} tint={false} sharp pad={700}>
        <g transform={`translate(0 ${Math.sin(t * 1.1) * 8}) scale(${1 + 0.012 * beat})`}>
          <rect x={-372} y={-352} width={744} height={742} rx={30} fill="#01041A" opacity={0.6} style={{filter: 'blur(22px)'}} />
          <image href={staticFile('mejalo/images/portada.jpg')} x={-350} y={-349} width={700} height={697} />
          <rect x={-350} y={-349} width={700} height={697} fill="none" stroke="#DFF1FF" strokeWidth={5} />
        </g>
      </At>
      <At x={0} y={-440} z={1800} tint={false} sharp pad={700} o={sm(t, fr - 0.15, fr + 0.3)}>
        <text textAnchor="middle" y={sm(t, fr - 0.15, fr + 0.4) * -10 + 10} fontFamily={MONT} fontWeight={900} fontSize={84} fill="#fff" stroke="#020726" strokeWidth={14} paintOrder="stroke">{SONG.artist}</text>
      </At>
      <At x={0} y={-350} z={1740} tint={false} sharp pad={700} o={sm(t, mj - 0.2, mj + 0.3)}>
        <text textAnchor="middle" y={12} fontFamily={MONT} fontWeight={900} fontSize={42} letterSpacing={4} fill="#8FE3FF" stroke="#020726" strokeWidth={9} paintOrder="stroke">{SONG.title} · LO QUE FUIMOS</text>
      </At>
      <Motes t={t} c={['#8FE3FF', '#377DFF', '#FFFFFF']} n={34} z0={500} z1={2600} o={0.8} />
      {/* his reflection on the glass, and the facade */}
      {glow > 0.02 && cam.z < 240 && (
        <>
          <Actor {...hero} z={560} o={0.5 * glow} shadow={false} turn={lerp(0.8, 0.1, turned)} gaze={{x: 0.1, y: 0.05}} face={faceAt(t, [[t0, 'neutral'], [stop + 0.5, 'wistful', {smile: 0.12}]])} pose={walkSide(dist, 1, 1 - turned)} reflect={cityReflect(t)} />
          <Geo>
            <defs><linearGradient id="fac" x1="0" x2="1"><stop offset="0" stopColor="#1B2150" /><stop offset="0.5" stopColor={wall} /><stop offset="1" stopColor="#3A2F6E" /></linearGradient></defs>
            <path fillRule="evenodd" fill="url(#fac)" d={pt(-3400, 0, 3400, -3400, 300) + pt(-W0, -90, W0, -1330, 300)} />
            <path fillRule="evenodd" fill="#53D9EA" opacity={0.9} d={pt(-W0 - 16, -74, W0 + 16, -1346, 298) + pt(-W0, -90, W0, -1330, 298)} />
            <path d={pt(-W0 - 60, -90, W0 + 60, -30, 290)} fill="#141838" />
            <path d={poly(cam, [[-W0 - 90, -1470, 300], [W0 + 90, -1470, 300], [W0 + 90, -1350, 60], [-W0 - 90, -1350, 60]])} fill="#D94F9E" />
            {Array.from({length: 7}).map((_, i) => { const a = -W0 - 90 + (i * 2 * (W0 + 90)) / 7; const w = (W0 + 90) / 7; return <path key={i} d={poly(cam, [[a, -1470, 299], [a + w, -1470, 299], [a + w, -1350, 59], [a, -1350, 59]])} fill="#FFE3F1" />; })}
            {[-1080, 1080].map((bx) => <path key={bx} d={pt(bx - 260, -260, bx + 260, -1100, 299)} fill="#FFD18A" opacity={0.85} />)}
            {[-1080, 1080].map((bx) => <path key={`b${bx}`} d={pt(bx - 8, -260, bx + 8, -1100, 298) + pt(bx - 260, -690, bx + 260, -706, 298)} fill="#141838" />)}
            <path d={pt(-W0 + 60, -90, -W0 + 230, -1330, 297)} fill="#fff" opacity={0.08} />
            <path d={pt(W0 - 330, -90, W0 - 250, -1330, 297)} fill="#fff" opacity={0.08} />
            <path d={poly(cam, [[-4000, 0, -2500], [4000, 0, -2500], [4000, 0, 300], [-4000, 0, 300]])} fill="#1A1F48" />
            <path d={floorDisc(cam, 0, 40, 900, 260)} fill="#377DFF" opacity={0.4} style={{filter: 'blur(20px)'}} />
            {Array.from({length: 10}).map((_, i) => <path key={`j${i}`} d={poly(cam, [[-4000, 0, 260 - i * 230], [4000, 0, 260 - i * 230], [4000, 0, 252 - i * 230], [-4000, 0, 252 - i * 230]])} fill="#6E6AC0" opacity={0.35} />)}
          </Geo>
          {[0, 1].map((i) => { const px = 1500 - (t - t0 + i * 2.2) * 230; return <Actor key={i} who={12 + i * 5} x={px} z={190} t={t} turn={-0.8} pose={walkSide((t + i) * 230, -1)} mirror={0.18} />; })}
          <Actor {...hero} z={0} back={turned > 0.5} turn={turned > 0.5 ? 0 : lerp(0.85, 0.3, turned * 2)} gaze={{x: 0.6, y: 0}} face={FACE.neutral} pose={walkSide(dist, 1, 1 - turned)} mirror={0.25} reflect={cityReflect(t)} o={1 - sm(t, habla + 0.15, habla + 0.5)} />
        </>
      )}
      {/* the light turns warm: towards the memory */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, #FFF0D0, #FFB45E 60%, #F4A0B8)', opacity: 0.85 * sm(t, 13.1, 13.9), mixBlendMode: 'screen'}} />
      <div style={{display: 'none'}}>{INK}</div>
    </Stage>
  );
};

/* ================================================================== 03 — that first look (plaza at sunset) */
export const Plaza: React.FC<{t: number; slow: number; actors: [number, React.ReactNode][]; sun?: [number, number]}> = ({t, slow, actors, sun = [250, 260]}) => {
  const m = SUNSET;
  const items: [number, React.ReactNode][] = [...actors, [1150, <Fountain key="f" x={0} z={1150} t={slow} m={m} />]];
  [[-1150, 700], [1180, 620], [-1500, 1700], [1500, 1800], [-700, 2500], [760, 2600]].forEach(([x, z], i) => items.push([z, <Tree key={`t${i}`} x={x} z={z} t={t} m={m} s={0.95} i={i} wind={1.2} />]));
  [[-820, 520], [830, 480]].forEach(([x, z], i) => items.push([z, <Bench key={`b${i}`} x={x} z={z} />]));
  [[-560, 760], [560, 760], [-1200, -250], [1230, -300]].forEach(([x, z], i) => items.push([z, <Planter key={`p${i}`} x={x} z={z} t={t} m={m} s={0.95} flower={i % 2 ? '#FFB45E' : '#FF9CB8'} />]));
  [[-1050, 1000], [1050, 1050]].forEach(([x, z], i) => items.push([z, <Lamp key={`l${i}`} x={x} z={z} m={m} on={0} side={i ? -1 : 1} />]));
  Array.from({length: 11}).forEach((_, i) => {
    const d = i % 2 ? 1 : -1;
    const z = i % 2 ? 640 + (i % 3) * 90 : 1500 + ((i * 331) % 1300);
    const v = 100 + (i % 4) * 22;
    const X = 3200;
    const x = ((((d * v * slow + i * 610) % X) + X) % X) - X / 2;
    items.push([z, <Actor key={`c${i}`} who={i + 9} x={x} z={z} t={slow} turn={d * 0.8} pose={walkSide(v * slow + i * 60, d as 1 | -1)} face={i % 2 ? FACE.smile : FACE.neutral} talk={i % 3 === 0 ? 0.3 : 0} />]);
  });
  return (
    <>
      <Sky m={m} t={t} sun={sun} birds />
      <FarCity m={m} t={t} k={0.8} />
      <Haze c={m.fog} o={0.8} />
      <Floor m={m} />
      <Blocks m={m} t={t} xl={-1750} xr={1750} from={1300} to={8000} hk={0.72} />
      <Haze c="#FFE3B8" o={0.4} h={500} />
      <Sorted items={items} />
      <Motes t={t} c={['#FFF0D0', '#FFD18A']} n={26} o={0.8} />
      <Motes t={slow} c={['#F4A0B8', '#FFD9E0', '#FFC27A']} n={12} petals />
    </>
  );
};
export const S03: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(3).from;
  const a = wordAt(3, 'aquella') - 0.1;
  const b = wordAt(3, 'olvidar') - 0.05;
  const c = wordAt(3, 'sucedía');
  // the rest of the world slows down (it never stops)
  const slowK = 0.72;
  const slow = t < a ? t : a + (t - a) * (1 - slowK * Math.min(1, (t - a) / 1.6));
  const hx = -600 + 165 * (Math.min(t, a + 0.5) - t0) + (t > c ? 40 * (t - c) * sm(t, c, c + 0.5) : 0);
  const sx = 560 - 60 * (Math.min(t, a + 0.9) - t0) - (t > c ? 40 * (t - c) * sm(t, c, c + 0.5) : 0);
  const hk = t < a + 0.2 ? 1 : Math.max(0, 1 - (t - a - 0.2) / 0.4);
  const shot = t < a ? 0 : t < b ? 1 : t < c ? 2 : 3;
  const cams: Cam3[] = [
    {x: lerp(-190, 0, sm(t, t0 - 0.4, a)), y: -640, z: lerp(-1950, -1750, sm(t, t0 - 0.4, a)), f: 1350},
    {x: hx + 60, y: -545, z: lerp(-720, -590, (t - a) / 1.2), f: 1650},
    {x: sx - 55, y: -545, z: lerp(-700, -560, (t - b) / 1.2), f: 1650},
    {x: lerp(20, 60, sm(t, c, 19.8)), y: -600, z: lerp(-1620, -1330, sm(t, c, 19.8)), f: 1450},
  ];
  const warm = sm(t, a, a + 1.2);
  return (
    <Stage cam={handheld(cams[shot], t, 0.7)} focus={0} ap={[7, 15, 15, 11][shot]} light={{...SUNSET.light, k: 1.3 + 0.35 * warm}}>
      <Plaza t={t} slow={slow} actors={[
        [0, <Actor key="he" who="he" jacket="cream" x={hx} z={0} t={t} sharp turn={0.72} gaze={{x: 0.75, y: 0}} dilate={warm} face={faceAt(t, [[t0, 'neutral', {smile: 0.15}], [a, 'neutral', {smile: 0.1}], [a + 0.45, 'hope', {smile: 0.05, wide: 0.9}], [b + 0.2, 'hope', {smile: 0.2}], [c + 0.3, 'smile', {smile: 0.45}], [c + 1.3, 'smile', {smile: 0.85, blush: 0.8}]])} pose={{...walkSide(hx + 600, 1, Math.max(hk, 0.5 * sm(t, c, c + 0.5)))}} />],
        [1, <Actor key="she" who="she" x={sx} z={0} t={t} sharp turn={-0.72} gaze={{x: t < a + 0.6 ? -0.2 : -0.75, y: 0}} wind={1.1} dilate={warm} face={faceAt(t, [[t0, 'neutral', {smile: 0.2}], [b, 'neutral', {smile: 0.2, browUp: 0.3, wide: 0.4}], [b + 1.0, 'smile', {smile: 0.6, blush: 0.7}], [19.5, 'smile', {smile: 0.8, blush: 0.8}]])} pose={{...walkSide(560 - sx, -1, Math.max(hk, 0.5 * sm(t, c, c + 0.5))), tilt: -5 * sm(t, b + 0.3, b + 1.1)}} />],
      ]} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 28% 34%, rgba(255,214,140,0.5), rgba(255,190,140,0) 62%)', opacity: 0.6 + 0.4 * warm, mixBlendMode: 'screen'}} />
    </Stage>
  );
};

/* ================================================================== 04 — you could look at her for hours, then into her eyes */
const SEAT = 150;
export const S04: React.FC<{t: number}> = ({t}) => {
  const t0 = sc(4).from;
  const him = wordAt(4, 'mirar') + 0.15;
  const her = wordAt(4, 'y') - 0.1;
  const inside = wordAt(4, 'sola') + 0.25;
  const out = wordAt(4, 'cosas.') + 0.05;
  const L: Light = {...SUNSET.light, dir: -1, k: 1.45, shadow: 0.25};
  const zoom = sm(t, her + 0.55, inside + 0.05);
  const zoomOut = 1 - sm(t, out - 0.05, out + 0.75);
  const patrons: [number, React.ReactNode][] = [[-840, 760], [-560, 820], [560, 700], [860, 800]].map(([x, z], i) => [z, <Actor key={`p${i}`} who={i * 4 + 1} x={x} z={z} t={t} seat={SEAT} turn={i % 2 ? -0.7 : 0.7} talk={laughing(t, i)} face={FACE.smile} gaze={{x: i % 2 ? -0.6 : 0.6, y: 0}} />]);
  const tables: [number, React.ReactNode][] = [[690, <Table key="ta" x={-700} z={690} t={t} w={190} cups={[-60, 60]} />], [640, <Table key="tb" x={710} z={640} t={t} w={190} cups={[-60, 60]} />]];
  if (t >= inside && t < out) return <EyeWorld t={t} from={inside} to={out} />;
  if (t < him) {
    const cam = handheld({x: lerp(-40, 60, sm(t, t0 - 0.3, him)), y: -520, z: -1180, f: 1500}, t, 0.7);
    return (
      <Stage cam={cam} focus={lerp(-40, 260, sm(t, t0 + 0.1, t0 + 0.7))} ap={11} light={L}>
        <CafeSet t={t} />
        <Sorted items={[...patrons, ...tables,
          [330, <Chair key="ch" x={110} z={330} />],
          [260, <Actor key="she" who="she" x={110} z={260} t={t} seat={SEAT} turn={-0.28} gaze={{x: -0.45, y: 0}} wind={0.25} talk={t < t0 + 1.2 ? Math.max(0, 0.45 * Math.sin(t * 11)) : 0} face={faceAt(t, [[t0, 'smile'], [t0 + 1.1, 'smile', {smile: 0.75}], [him, 'smile', {smile: 0.85, browUp: 0.4}]])} pose={{tilt: -4 - 3 * sm(t, t0 + 0.9, him), handL: {x: -64, y: -262}, handR: {x: 90, y: -300 - 40 * Math.max(0, Math.sin(t * 3))}}} />],
          [-20, <Table key="t" x={30} z={-10} t={t} w={320} cups={[-110, 120]} />],
          [-430, <Actor key="he" who="he" jacket="cream" back x={-235} z={-430} t={t} seat={SEAT} shadow={false} pose={{tilt: 3}} />],
        ]} />
        <Motes t={t} c={['#FFF0D0', '#FFD18A']} n={24} o={0.8} />
      </Stage>
    );
  }
  if (t < her) {
    const shy = sm(t, him + 0.35, him + 0.6) * (1 - sm(t, him + 0.85, him + 1.1));
    const cam = handheld({x: lerp(60, 20, sm(t, him, her)), y: -470, z: lerp(-640, -580, sm(t, him, her)), f: 1500}, t, 0.6);
    return (
      <Stage cam={cam} focus={0} ap={13} light={L}>
        <CafeSet t={t} />
        <Sorted items={[...patrons, ...tables,
          [0, <Actor key="he" who="he" jacket="cream" x={0} z={0} t={t} seat={SEAT} sharp turn={0.4 - 0.75 * shy} gaze={{x: 0.6 - 1.2 * shy, y: 0.45 * shy}} dilate={1} face={faceAt(t, [[him, 'smile', {smile: 0.45, blush: 0.6}], [him + 0.6, 'smile', {smile: 0.7, blush: 1}], [her, 'smile', {smile: 0.6, blush: 0.9}]])} pose={{tilt: 5 - 9 * shy, handL: {x: -46, y: -262}, handR: {x: 46, y: -262 - 60 * shy}}} />],
          [-90, <Table key="t" x={40} z={-90} t={t} w={320} cups={[-20, 170]} />],
        ]} />
        <Motes t={t} c={['#FFF0D0', '#FFD18A']} n={18} o={0.8} />
      </Stage>
    );
  }
  // her close-up → dolly into the eye (and back out)
  const k = t < inside ? zoom : zoomOut;
  const ex = 0 + 42 - 5;
  const cam: Cam3 = {x: lerp(20, ex, k), y: lerp(-472, -(SEAT + 333) - 6, k), z: lerp(-600, -110, k ** 0.6), f: lerp(1500, 3600, k ** 3)};
  const back = t >= out;
  return (
    <Stage cam={handheld(cam, t, 0.5 * (1 - k))} focus={0} ap={12} light={L}>
      <CafeSet t={t} />
      <Sorted items={[...patrons, ...tables,
        [60, <Chair key="ch" x={0} z={60} />],
        [0, <Actor key="she" who="she" x={0} z={0} t={t} seat={SEAT} sharp turn={-0.1 * (1 - k)} gaze={{x: -0.1 * (1 - k), y: 0}} wind={0.3 * (1 - k)} dilate={k} reflect={himReflect(k)} closeEyes={back ? sm(t, out + 0.32, out + 0.42) * (1 - sm(t, out + 0.46, out + 0.6)) : 0} face={faceAt(t, [[her, 'smile', {smile: 0.7, browUp: 0.35}], [her + 0.8, 'smile', {smile: 0.55}], [out, 'smile', {smile: 0.5}], [28.2, 'neutral', {smile: 0.25}]])} pose={{tilt: -5 * (1 - k), handL: {x: -60, y: -262}, handR: {x: 60, y: -262}}} />],
        [-90, <Table key="t" x={-40} z={-90} t={t} w={320} cups={[-170, 20]} o={1 - sm(k, 0.2, 0.5)} />],
      ]} />
      <Motes t={t} c={['#FFF0D0', '#FFD18A']} n={18} o={0.8 * (1 - k)} />
    </Stage>
  );
};
export const laughing = (t: number, i: number) => Math.max(0, 0.4 * Math.sin(t * (8 + i) + i)) * (Math.sin(t * 1.1 + i * 2) > 0 ? 1 : 0);
export {mix, rnd, camPath};
