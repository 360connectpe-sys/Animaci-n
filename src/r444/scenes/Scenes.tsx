import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {INK, Pose, StickProps} from '../../colapso/components/Stickman';
import {make} from '../../aquelnap/components/Cast';
import {MONT} from '../../aquelnap/fonts';
import {dancePose} from '../../fuerza/components/Cast';
import {walkFront, walkSide} from '../../mejalo/components/Actors';
import {PAL, SONG, audio, bars} from '../data/timeline';
import {C, CY, FACE, Fig, Flat, JK, LOOK_HE, LOOK_SHE, Layer, Lit, bell, cams, drift, faceAt, lerp, mixc, rnd, sm, useFlat} from '../components/flat';
import {Avenue, Bedroom, Bouquet, Cafe, Candle, CarSide, ChairL, Club, Dining, Dressing, Gift, Mug, NightSky, PlantPot, Skyline, TableR, Terrace, lampGlow} from '../env/Sets';

const HeRaw = make(LOOK_HE, 'tee');
const SheRaw = make(LOOK_SHE, 'tee');
const raw = (p: object) => p as unknown as StickProps;
const NL: Lit = {dir: 1, color: '#FF6FA8', k: 0.9, tint: [0.92, 0.88, 0.98]};
const WARM: Lit = {dir: -1, color: '#FFB45E', k: 1.3, tint: [1, 0.95, 0.9]};
const COLD: Lit = {dir: 1, color: '#6FA0FF', k: 0.9, tint: [0.76, 0.82, 1]};
const mixL = (a: Lit, b: Lit, k: number): Lit => ({dir: k > 0.5 ? b.dir : a.dir, color: mixc(a.color, b.color, k), k: lerp(a.k, b.k, k), tint: [0, 1, 2].map((i) => lerp(a.tint[i], b.tint[i], k)) as [number, number, number]});
const SEAT = 150;

/** Embers and dust that answer to the music: they rise with the mids and swell with the bass. */
export const Embers: React.FC<{t: number; c: string[]; n?: number; k?: number}> = ({t, c, n = 26, k = 1}) => {
  const a = audio(t);
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: k}}>
      <svg width={1080} height={1920}>{Array.from({length: n}).map((_, i) => {
        const y = 1900 - (((rnd(i * 7) * 1900 + t * (50 + 90 * rnd(i))) % 1900));
        const x = rnd(i * 3) * 1080 + 40 * Math.sin(t * 0.9 + i);
        const r = (3 + 6 * rnd(i + 4)) * (0.8 + 0.7 * a.bass);
        return <g key={i} opacity={0.35 + 0.5 * a.mid * rnd(i + 8)}><circle cx={x} cy={y} r={r * 3} fill={c[i % c.length]} opacity={0.18} /><circle cx={x} cy={y} r={r} fill={c[i % c.length]} /></g>;
      })}</svg>
    </AbsoluteFill>
  );
};
const Bokeh: React.FC<{t: number; c: string[]; bg: string}> = ({t, c, bg}) => (
  <AbsoluteFill style={{background: bg}}><svg width={1080} height={1920} style={{filter: 'blur(9px)'}}>{Array.from({length: 26}).map((_, i) => <circle key={i} cx={((rnd(i) * 1300 + t * (20 + 30 * rnd(i + 2))) % 1300) - 110} cy={250 + rnd(i + 5) * 1350} r={34 + rnd(i + 7) * 70} fill={c[i % c.length]} opacity={0.16 + 0.22 * rnd(i + 3)} />)}</svg></AbsoluteFill>
);

/* ------------------------------------------------------------------ the phone (200 × 400 units, centred) */
type Screen = 'cover' | 'photo' | 'chat' | 'reply';
export const PhoneBig: React.FC<{t: number; screen: Screen; lit?: number}> = ({t, screen, lit = 1}) => (
  <g>
    <rect x={-104} y={-204} width={208} height={408} rx={30} fill="#0B0A14" stroke={INK} strokeWidth={8} />
    <clipPath id={`ph${screen}`}><rect x={-94} y={-194} width={188} height={388} rx={22} /></clipPath>
    <g clipPath={`url(#ph${screen})`}>
      {screen === 'cover' && <g><rect x={-94} y={-194} width={188} height={388} fill="#050308" /><image href={staticFile(SONG.cover)} x={-94} y={-94} width={188} height={188} /></g>}
      {screen === 'photo' && (
        <g>
          <rect x={-94} y={-194} width={188} height={388} fill="#FFB07A" /><rect x={-94} y={-194} width={188} height={190} fill="#E85A6A" opacity={0.6} /><circle cx={44} cy={-90} r={30} fill="#FFF3D0" />
          {[-90, -56, -20, 20, 56].map((x, i) => <rect key={x} x={x} y={-30 - rnd(i) * 60} width={32} height={260} fill="#7A2A4A" opacity={0.55} />)}
          <g transform="translate(-34 300) scale(0.46)"><HeRaw {...raw({x: 0, y: 0, t: 1, seed: 301, shadow: false, face: {...FACE.happy, happy: 0.3}, turn: 0.35, gaze: {x: 0.4, y: 0}, jacket: JK.he, pose: {tilt: 6}})} /></g>
          <g transform="translate(38 304) scale(0.45)"><SheRaw {...raw({x: 0, y: 0, t: 1, seed: 302, shadow: false, face: FACE.happy, turn: -0.3, jacket: JK.she, pose: {tilt: -8}})} /></g>
          <path d="M 62 -160 C 46 -176 50 -190 62 -182 C 74 -190 78 -176 62 -160 Z" fill={PAL.red} transform={`translate(0 0) scale(${1 + 0.06 * Math.sin(t * 9)})`} />
        </g>
      )}
      {(screen === 'chat' || screen === 'reply') && (
        <g fontFamily={MONT} fontWeight={800}>
          <rect x={-94} y={-194} width={188} height={388} fill="#12112A" /><rect x={-94} y={-194} width={188} height={52} fill="#1E1C40" /><circle cx={-66} cy={-166} r={15} fill={PAL.red} /><text x={-44} y={-160} fontSize={17} fill="#fff">Ella</text>
          {[['¿Cómo estás?', '20:14', -118], ['Vi algo y pensé en ti', '21:02', -58], ['¿Nos vemos hoy?', '22:37', 2]].map(([m, h, y], i) => <g key={i}><rect x={-62} y={y as number} width={146} height={42} rx={13} fill="#4A3AA8" /><text x={-52} y={(y as number) + 19} fontSize={11.4} fill="#fff">{m}</text><text x={74} y={(y as number) + 35} fontSize={9} textAnchor="end" fill="#C9C2F0">{h} ✓</text></g>)}
          {screen === 'reply' && (() => { const k = sm(t % 100, 0, 0.3); return <g opacity={k}><rect x={-84} y={66} width={86} height={42} rx={13} fill={PAL.red} /><text x={-70} y={93} fontSize={18} fill="#fff">Hola :)</text></g>; })()}
          <rect x={-84} y={150} width={168} height={32} rx={16} fill="#24224A" /><text x={-70} y={171} fontSize={12} fill="#8E88C8">Escribe un mensaje</text>
        </g>
      )}
      <path d="M -94 -194 L -10 -194 L -70 194 L -94 194 Z" fill="#fff" opacity={0.06} />
      <rect x={-94} y={-194} width={188} height={388} fill="#000" opacity={1 - lit} />
    </g>
    <rect x={-26} y={-186} width={52} height={10} rx={5} fill="#0B0A14" />
  </g>
);
const Thumbs: React.FC = () => <g>{[-1, 1].map((s) => <g key={s}><path d={`M ${s * 330} 420 Q ${s * 210} 250 ${s * 112} 120`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><circle cx={s * 108} cy={112} r={27} fill={INK} /></g>)}</g>;

/* ================================================================== 01 — swagger */
const V = 215;
export const Calle: React.FC<{t: number}> = ({t}) => {
  const x = V * t;
  const photo = t > 2.52 && t < 4.18;
  if (photo) {
    const k = sm(t, 2.4, 4.4);
    return (
      <Flat cam={C(0, 0, 1)} light={NL}>
        <Bokeh t={t} c={[PAL.red, PAL.magenta, PAL.gold, PAL.violet]} bg="linear-gradient(180deg,#1A0D2C,#3E1238 60%,#120A22)" />
        <Layer><g transform={`translate(0 0) rotate(${-5 + 4 * k}) scale(${1.95 + 0.28 * k})`}><PhoneBig t={t} screen="photo" /><Thumbs /></g></Layer>
      </Flat>
    );
  }
  const close = t >= 4.18;
  const sweep = bell(t, 4.4, 5.5, 0.4);
  const cam = close ? drift(C(x + 40, -545, 2.1 + 0.05 * (t - 4.18)), t) : cams(t, [[0, C(x, -326, 1.75)], [1.7, C(x + 90, -440, 1.16)], [2.6, C(x + 110, -440, 1.2)]]);
  const glow = lampGlow(x - 96);
  const zoom = Math.max(0, 1 - sm(t, 0, 0.75));
  return (
    <Flat cam={cam} light={{...NL, k: 0.7 + 0.9 * glow + sweep, color: sweep > 0.3 ? '#FFE9B8' : glow > 0.4 ? PAL.gold : NL.color}}>
      <Avenue t={t} />
      {[[1420, 3, -1, 130], [-640, 8, 1, 120], [2050, 12, -1, 110]].map(([x0, w, d, v], i) => <Fig key={i} who={w} x={x0 + d * v * t} y={-24} s={0.93} t={t} turn={d * 0.75} pose={walkSide(v * t + i * 60, d as 1 | -1)} face={i % 2 ? FACE.smile : FACE.neutral} shadow={0.3} mirror={0.12} blur={close ? 5 : 1.2} />)}
      <Fig who="he" jacket x={x} t={t} phone={close ? 0 : 1} turn={close ? 0.55 : 0.6} gaze={close ? {x: 0.7, y: -0.05} : {x: 0.25, y: 0.75}} mirror={0.24} face={faceAt(t, [[0, 'neutral', {smile: 0.25}], [1.2, 'smile', {smile: 0.4}], [4.2, 'smile', {smile: 0.55, browUp: 0.35}], [5.4, 'smile', {smile: 0.7, lid: 0.18}]])} pose={{...walkSide(x, 1), tilt: 3 * Math.sin(t * 5.6)}} />
      {!close && <Layer p={1.35} blur={9}><CarSide x={-2600 + 1900 * t} y={420} c="#1A1430" dir={1} t={t} s={1.5} /></Layer>}
      <Embers t={t} c={[PAL.red, PAL.gold, PAL.magenta]} n={18} k={0.7} />
      {/* loop: the film begins inside the sleeve on his phone */}
      {zoom > 0 && <Layer><g transform={`translate(${x} ${-326}) rotate(${-6 * (1 - zoom)}) scale(${0.33 * (5.9 / 1.75 / 0.33) ** zoom})`} opacity={Math.min(1, zoom * 5)}><PhoneBig t={t} screen="cover" /></g></Layer>}
    </Flat>
  );
};

/* ================================================================== 02 — style */
const Wrist: React.FC<{t: number; her?: boolean; t0: number}> = ({t, her, t0}) => {
  const k = sm(t, t0 - 0.1, t0 + 0.5);
  const g = (t - t0) / 0.7;
  return (
    <Flat cam={C(0, 0, 1)} light={NL}>
      <Bokeh t={t} c={her ? [PAL.magenta, PAL.wine, PAL.red] : [PAL.gold, '#B8752E', PAL.blue]} bg={her ? 'linear-gradient(160deg,#3A0A22,#7A1236 60%,#1C0614)' : 'linear-gradient(200deg,#141733,#3A2A28 55%,#0C0A18)'} />
      <Layer><g transform={`rotate(${her ? lerp(16, 8, k) : lerp(-26, -15, k)}) scale(${1.5 + 0.1 * k + 0.02 * audio(t).pulse})`}>
        <path d="M -900 0 L 260 0" stroke={INK} strokeWidth={150} strokeLinecap="round" /><path d="M -900 -40 L 250 -40" stroke="#fff" strokeWidth={10} opacity={0.12} strokeLinecap="round" /><circle cx={330} cy={0} r={150} fill={INK} /><path d="M 250 -84 Q 320 -120 390 -92" stroke="#fff" strokeWidth={10} opacity={0.14} fill="none" strokeLinecap="round" />
        <path d={her ? 'M -1200 -150 L -420 -120 L -420 120 L -1200 150 Z' : 'M -1200 -160 L -390 -132 L -390 132 L -1200 160 Z'} fill={her ? '#1D1A26' : '#2B3150'} stroke={INK} strokeWidth={14} /><path d="M -470 -124 L -470 124" stroke={INK} strokeWidth={8} opacity={0.5} />
        {her ? (
          <g>{Array.from({length: 7}).map((_, i) => { const y = -84 + i * 28; return <g key={i} transform={`translate(${-30 - 26 * Math.cos(((i - 3) / 3) * 1.4)} ${y})`}><rect x={-15} y={-12} width={30} height={24} rx={11} fill={PAL.gold} stroke={INK} strokeWidth={6} /></g>; })}<g transform={`translate(-56 98) rotate(${14 * Math.sin(t * 5)})`}><path d="M 0 0 L 0 30" stroke={PAL.gold} strokeWidth={7} /><path d="M 0 92 C -46 60 -34 22 0 44 C 34 22 46 60 0 92 Z" fill={PAL.red} stroke={INK} strokeWidth={7} /></g></g>
        ) : (
          <g transform="translate(-60 0)"><rect x={-54} y={-150} width={108} height={300} rx={26} fill="#C98F3A" stroke={INK} strokeWidth={12} />{[-120, -96, 96, 120].map((y) => <rect key={y} x={-48} y={y - 5} width={96} height={8} fill={INK} opacity={0.4} />)}<circle r={118} fill={PAL.gold} stroke={INK} strokeWidth={13} /><circle r={92} fill="#141226" stroke="#8A5A1E" strokeWidth={8} />{Array.from({length: 12}).map((_, i) => <rect key={i} x={-4} y={-82} width={8} height={i % 3 ? 13 : 23} rx={3} fill={PAL.cream} transform={`rotate(${i * 30})`} />)}<path d="M 0 8 L 0 -44" stroke={PAL.cream} strokeWidth={10} strokeLinecap="round" transform="rotate(304)" /><path d="M 0 10 L 0 -66" stroke={PAL.cream} strokeWidth={7} strokeLinecap="round" transform="rotate(62)" /><path d="M 0 18 L 0 -74" stroke={PAL.red} strokeWidth={4} transform={`rotate(${t * 60})`} /><circle r={9} fill={PAL.red} /><path d="M -72 -50 Q -30 -94 34 -84 L -46 30 Q -84 0 -72 -50 Z" fill="#fff" opacity={0.16} /><rect x={114} y={-14} width={24} height={28} rx={7} fill="#C98F3A" stroke={INK} strokeWidth={8} /></g>
        )}
        {/* gold glint travelling across */}
        <g transform={`translate(${lerp(-200, 120, g)} ${lerp(-120, 40, g)}) scale(${Math.sin(Math.min(1, Math.max(0, g)) * Math.PI)})`}><path d="M 0 -110 Q 8 -8 110 0 Q 8 8 0 110 Q -8 8 -110 0 Q -8 -8 0 -110 Z" fill="#FFF8E0" /></g>
      </g></Layer>
    </Flat>
  );
};
const MirrorShot: React.FC<{t: number; her?: boolean; t0: number}> = ({t, her, t0}) => {
  const R = her ? SheRaw : HeRaw;
  const k = sm(t, t0, t0 + 0.6);
  const pose: Pose = her ? {tilt: lerp(-9, 4, k), handL: {x: -118, y: lerp(-520, -600, k)}, handR: {x: 116, y: -520 - 30 * Math.sin(t * 8)}} : {tilt: lerp(6, -3, k), handL: {x: -62, y: -430}, handR: {x: 62, y: lerp(-430, -416, k)}};
  const jk = her ? JK.she : JK.he;
  return (
    <Flat cam={drift(C(0, -610, 1.45 + 0.1 * k), t)} light={{...WARM, dir: 1, k: 1.1}}>
      <Dressing t={t} c={her ? '#D91E6A' : '#3A5AC8'} back={
        <Layer p={0.9} tint><clipPath id="mir"><rect x={-222} y={-1012} width={444} height={844} rx={222} /></clipPath><g clipPath="url(#mir)"><g transform="translate(0 60) scale(1.02)"><R {...raw({x: 0, y: 0, t, seed: her ? 7 : 5, shadow: false, face: faceAt(t, [[t0, 'neutral', {smile: 0.2, browUp: 0.3}], [t0 + 0.6, 'smile', {smile: 0.6, lid: her ? 0 : 0.15}]]), pose, jacket: jk, rim: 1.2, rimColor: '#FFE0A0', lightSide: 1, eye: her ? {iris: '#4F2A1A', iris2: '#C07A3E', lashes: 1} : {iris: '#3A2A22', iris2: '#7A5638'}})} /></g><path d="M -160 -1000 L -40 -1000 L -190 -160 L -230 -160 Z" fill="#fff" opacity={0.12} /></g></Layer>
      } />
      <Fig who={her ? 'she' : 'he'} jacket back x={her ? -330 : 340} y={250} s={1.25} t={t} pose={{tilt: pose.tilt, handL: {x: -118, y: -440}, handR: {x: 118, y: -440}}} blur={4} />
    </Flat>
  );
};
const Hands: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 8.25, 8.98);
  const a = audio(t);
  const gx = lerp(330, 46, k);
  return (
    <Flat cam={C(0, 0, 1.45 + 0.1 * k)} light={NL}>
      <Bokeh t={t} c={[PAL.red, PAL.gold, PAL.magenta]} bg="linear-gradient(180deg,#2A0A20,#8A1A3A 58%,#1A0818)" />
      <Layer>
        <path d={`M -900 -330 Q -500 -200 ${-gx - 40} 0`} stroke={INK} strokeWidth={104} fill="none" strokeLinecap="round" /><path d={`M 900 -400 Q 520 -180 ${gx + 40} 10`} stroke={INK} strokeWidth={96} fill="none" strokeLinecap="round" />
        <path d="M -1000 -520 L -560 -330 L -640 -120 L -1100 -300 Z" fill="#2B3150" stroke={INK} strokeWidth={14} /><path d="M 1000 -590 L 590 -350 L 670 -140 L 1100 -330 Z" fill="#1D1A26" stroke={INK} strokeWidth={14} />
        <g transform={`translate(${-gx - 190} -92) rotate(24)`}><rect x={-34} y={-70} width={68} height={140} rx={16} fill="#C98F3A" stroke={INK} strokeWidth={9} /><circle r={56} fill={PAL.gold} stroke={INK} strokeWidth={9} /><circle r={40} fill="#141226" /><path d="M 0 0 L 0 -26 M 0 0 L 18 8" stroke={PAL.cream} strokeWidth={7} strokeLinecap="round" /></g>
        <g transform={`translate(${gx + 196} -92) rotate(-30)`}>{[-48, -24, 0, 24, 48].map((y) => <rect key={y} x={-12} y={y - 9} width={24} height={18} rx={8} fill={PAL.gold} stroke={INK} strokeWidth={5} />)}</g>
        <circle cx={-gx} cy={14} r={86} fill={INK} /><circle cx={gx} cy={22} r={80} fill={INK} />
        {k > 0.75 && [-1, 0, 1].map((i) => <path key={i} d={`M ${-26 + i * 34} ${-50} q ${20} ${46} ${2} ${88}`} stroke="#3A3550" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(k - 0.75) * 4} />)}
        {k > 0.9 && <circle r={150 + 260 * sm(t, 8.95, 9.55)} fill="none" stroke={PAL.gold} strokeWidth={10} opacity={0.7 * (1 - sm(t, 8.95, 9.55))} />}
      </Layer>
      <Embers t={t} c={[PAL.gold, PAL.red]} k={0.5 + 0.5 * a.bass} />
    </Flat>
  );
};
export const Estilo: React.FC<{t: number}> = ({t}) => {
  if (t < 6.2) return <Wrist t={t} t0={5.53} />;
  if (t < 6.87) return <Wrist t={t} her t0={6.2} />;
  if (t < 7.55) return <MirrorShot t={t} t0={6.87} />;
  if (t < 8.22) return <MirrorShot t={t} her t0={7.55} />;
  if (t < 9.5) return <Hands t={t} />;
  return <Together t={t} x0={300} />;
};
/** The two of them walking, hand in hand. */
const Together: React.FC<{t: number; x0: number; laughK?: number}> = ({t, x0, laughK = 0}) => {
  const d = 190 * t;
  const x = x0 + d;
  const L = {...NL, k: 0.8 + 0.8 * lampGlow(x - 96), color: PAL.gold};
  const hand = {x: 128, y: -262};
  const w1 = walkSide(d, 1);
  const w2 = walkSide(d + 125, 1);
  return (
    <Flat cam={drift(C(x + 150, -430, 1.3), t)} light={L}>
      <Avenue t={t} />
      {[6, 13, 15].map((w, i) => <Fig key={w} who={w} x={x + 760 - i * 520 - 330 * ((t * 1) % 4)} y={-24} s={0.92} t={t} turn={-0.75} pose={walkSide(110 * t + i * 80, -1)} face={FACE.smile} blur={1.4} shadow={0.3} />)}
      <Fig who="he" jacket x={x} t={t} turn={0.62} gaze={{x: 0.7, y: 0}} mirror={0.22} pose={{...w1, handR: hand}} face={laughK ? FACE.happy : {...FACE.smile, smile: 0.6}} talk={laughK ? Math.max(0, 0.45 * Math.sin(t * 11)) : 0} />
      <Fig who="she" jacket x={x + 262} t={t} turn={laughK ? -0.45 : 0.35} gaze={{x: laughK ? -0.7 : 0.2, y: 0}} mirror={0.22} wind={-0.8} pose={{...w2, handL: {x: -128, y: -262}, tilt: -4}} face={laughK ? FACE.happy : {...FACE.smile, smile: 0.5}} />
      <Embers t={t} c={[PAL.red, PAL.gold]} n={16} k={0.7} />
    </Flat>
  );
};

/* ================================================================== 03 — he sees her / she is a work of art */
export const Mirada: React.FC<{t: number}> = ({t}) => {
  if (t < 11.59) {
    const sx = 760 - 210 * (t - 10.25);
    return (
      <Flat cam={drift(cams(t, [[10.1, C(250, -430, 1.12)], [11.7, C(170, -450, 1.3)]]), t)} light={NL}>
        <Avenue t={t} />
        <Fig who={2} x={-560} y={-24} s={0.92} t={t} turn={0.7} pose={walkSide(100 * t, 1)} blur={1} /><Fig who={11} x={1480 - 60 * t} y={-24} s={0.93} t={t} turn={-0.7} pose={walkSide(100 * t, -1)} blur={1} />
        <Fig who="he" jacket x={-60} t={t} mirror={0.22} turn={lerp(-0.2, 0.65, sm(t, 10.4, 10.9))} gaze={{x: lerp(-0.3, 0.8, sm(t, 10.3, 10.6)), y: 0}} rim={1.6} rimColor={PAL.gold} pose={{lean: -3, handL: {x: -70, y: -300}, handR: {x: 72, y: -300}}} face={faceAt(t, [[10.25, 'neutral', {lid: 0.2}], [10.75, 'neutral', {lid: 0, browUp: 0.5, wide: 0.5}], [11.5, 'smile', {smile: 0.5}]])} />
        <Fig who="she" jacket x={sx} t={t} mirror={0.24} turn={-0.6} gaze={{x: -0.3, y: 0}} wind={1} pose={walkSide(760 - sx, -1)} face={{...FACE.smile, smile: 0.4}} rim={1.5} rimColor="#FF9CCB" />
        <Embers t={t} c={[PAL.magenta, PAL.gold]} n={18} k={0.7} />
      </Flat>
    );
  }
  const k = (t - 11.59) / 1.35;
  return (
    <Flat soft={7} cam={drift(C(-20, -555, 2.05 + 0.18 * k), t)} light={{...NL, k: 1.5, color: '#FFB07A'}}>
      <Avenue t={t} />
      <Fig who="he" jacket x={-60} t={t} turn={0.6} dilate={1} gaze={{x: 0.75, y: 0}} face={faceAt(t, [[11.59, 'smile', {smile: 0.4, browUp: 0.3}], [12.2, 'smile', {smile: 0.75, lid: 0.12, blush: 0.6}], [12.9, 'hope', {smile: 0.45, blush: 0.7}]])} pose={{tilt: lerp(-3, 6, sm(t, 11.7, 12.6))}} talk={0} />
      <Embers t={t} c={[PAL.magenta, PAL.gold]} n={18} k={0.8} />
    </Flat>
  );
};
export const Arte: React.FC<{t: number}> = ({t}) => {
  const t0 = 12.94;
  // the world slows down around her
  const s = t0 + (t - t0) * 0.55;
  const x = 420 - 150 * (s - t0);
  const art = sm(t, 13.35, 14.0) * (1 - sm(t, 14.75, 15.1));
  const draw = sm(t, 13.35, 14.5);
  if (t > 15.02) {
    return (
      <Flat soft={8} cam={drift(C(-40, -560, 2.3), t)} light={{...NL, k: 1.6, color: PAL.gold}}>
        <Avenue t={t} />
        <Fig who="he" jacket x={-60} t={t} turn={0.5} dilate={1} gaze={{x: 0.7, y: 0}} face={faceAt(t, [[15, 'hope', {smile: 0.3, mouthO: 0}], [15.5, 'smile', {smile: 0.9, blush: 0.9}]])} pose={{tilt: 5}} />
      </Flat>
    );
  }
  const cols = [PAL.red, PAL.gold, PAL.magenta, PAL.violet, '#FF8A5A', PAL.wine, PAL.cream];
  return (
    <Flat soft={8 * (1 - art)} cam={drift(C(x - 10, -520, 1.55 + 0.16 * sm(t, t0, 15)), t)} light={{...WARM, dir: 1, color: '#FFD08A', k: 1.7}}>
      <Avenue t={s} cars={2} />
      {art > 0.01 && (
        <Layer o={art}>
          <rect x={x - 900} y={-1700} width={1800} height={2600} fill="#F3E1CC" />
          {Array.from({length: 60}).map((_, i) => <path key={`cv${i}`} d={`M ${x - 900} ${-1700 + i * 44} l 1800 0`} stroke="#D9BFA2" strokeWidth={3} opacity={0.5} />)}
          {Array.from({length: 34}).map((_, i) => {
            const a = (i / 34) * Math.PI * 2 * 2.6;
            const r = 210 + i * 15;
            const cx = x + Math.cos(a) * r;
            const cy = -470 + Math.sin(a) * r * 1.15;
            const L = 330 + rnd(i) * 260;
            const k = Math.min(1, Math.max(0, draw * 1.9 - (i / 34) * 0.9));
            const q = a + Math.PI / 2;
            return <g key={i}>{[0, 1, 2].map((b) => <path key={b} d={`M ${cx - Math.cos(q) * L * 0.5} ${cy - Math.sin(q) * L * 0.5 + b * 15} Q ${cx + Math.cos(a) * 90} ${cy + Math.sin(a) * 90 + b * 13} ${cx + Math.cos(q) * L * 0.5} ${cy + Math.sin(q) * L * 0.5 + b * 17}`} pathLength={1} strokeDasharray={`${k} 1.2`} stroke={mixc(cols[i % 7], b === 1 ? '#FFFFFF' : '#000000', b === 1 ? 0.12 : 0.06 * b)} strokeWidth={[54, 26, 12][b]} fill="none" strokeLinecap="round" opacity={k > 0.01 ? 0.82 : 0} />)}</g>;
          })}
          <ellipse cx={x} cy={-540} rx={250} ry={250} fill="#FFE3A8" opacity={0.75 * draw} />
          {Array.from({length: 22}).map((_, i) => <circle key={`sp${i}`} cx={x - 420 + rnd(i) * 840} cy={-1050 + rnd(i + 3) * 1150} r={(6 + 16 * rnd(i + 6)) * sm(draw, rnd(i) * 0.6, rnd(i) * 0.6 + 0.3)} fill={cols[i % 7]} />)}
        </Layer>
      )}
      <Fig who="she" jacket x={x} t={s} mirror={0.2 * (1 - art)} shadow={0.4 * (1 - art)} turn={lerp(-0.55, 0, sm(t, 13.5, 14.2))} gaze={{x: lerp(-0.4, 0, sm(t, 13.5, 14)), y: 0}} dilate={0.8} wind={1.5} pose={{...walkSide(150 * (s - t0), -1, 0.8), tilt: -5 * sm(t, 13.6, 14.4)}} face={faceAt(t, [[t0, 'smile', {smile: 0.35}], [14.2, 'smile', {smile: 0.75, blush: 0.6}]])} />
      {/* gilded frame closing around her for a moment */}
      {art > 0.05 && <Layer o={art}><g transform={`translate(${x} -480) scale(${lerp(1.35, 1, draw)})`}><path fillRule="evenodd" d="M -420 -560 H 420 V 540 H -420 Z M -350 -490 V 470 H 350 V -490 Z" fill={PAL.gold} stroke={INK} strokeWidth={9} /><path d="M -385 -525 H 385 V 505 H -385 Z" fill="none" stroke="#A86A1E" strokeWidth={9} strokeDasharray="26 12" /><path d="M -350 -490 H 350 V 470 H -350 Z" fill="none" stroke={INK} strokeWidth={8} /></g></Layer>}
      <Embers t={t} c={[PAL.gold, PAL.cream]} n={26} k={0.9} />
    </Flat>
  );
};

/* ================================================================== 04 — the party */
const Mic: React.FC = () => <g transform="translate(70 -520) rotate(24)"><rect x={-9} y={0} width={18} height={62} rx={8} fill="#15101F" stroke={INK} strokeWidth={4} /><circle r={19} fill="#B9BED2" stroke={INK} strokeWidth={5} /></g>;
const Party: React.FC<{t: number; cam: {x: number; y: number; z: number}; dim?: number; front?: boolean; stage?: boolean; children?: React.ReactNode; L?: Lit; soft?: number}> = ({t, cam, soft = 0, dim = 0, front = true, stage = true, children, L}) => (
  <Flat soft={soft} cam={cam} light={L ?? {dir: Math.sin(t * 1.4) > 0 ? 1 : -1, color: [PAL.magenta, PAL.red, PAL.violet][Math.floor(t * 0.74) % 3], k: 1.3 * (1 - dim * 0.6), tint: [0.98 - 0.25 * dim, 0.84 - 0.1 * dim, 0.96]}}>
    <Club t={t} dim={dim} bars={bars(t)} />
    {stage && <>
      <Fig who={8} p={0.7} x={-250} y={-300} s={0.82} t={t} seed={61} face={{...FACE.smile, smile: 0.6}} talk={0.5 * audio(t).mid} pose={{...dancePose(t, 2, 0.5), handR: {x: 84, y: -500}, handL: {x: -150, y: -520 + 60 * Math.sin(t * 5)}}} over={<Mic />} shadow={0.2} />
      <Fig who={4} p={0.7} x={250} y={-300} s={0.82} t={t} seed={62} face={FACE.smile} talk={0.6 * audio(t + 0.2).mid} pose={{...dancePose(t, 5, 0.5), handR: {x: 84, y: -500}}} over={<Mic />} shadow={0.2} />
      <Layer p={0.7}><g transform="translate(0 -300)"><rect x={-130} y={-190} width={260} height={190} rx={10} fill="#0F0A1A" stroke={INK} strokeWidth={9} />{[-62, 62].map((x) => <g key={x} transform={`translate(${x} -120)`}><circle r={42} fill="#2B2438" stroke={INK} strokeWidth={6} /><path d="M 0 0 L 0 -36" stroke={PAL.gold} strokeWidth={6} transform={`rotate(${t * 200})`} /></g>)}<rect x={-110} y={-50} width={220} height={26} rx={8} fill={PAL.red} opacity={0.5 + 0.5 * audio(t).bass} /></g></Layer>
    </>}
    {[-620, -420, 430, 640].map((x, i) => <Fig key={x} who={i * 3 + 1} p={0.93} x={x} y={-26} s={0.95} t={t} pose={dim > 0.5 ? {} : dancePose(t, i, 0.9)} face={i % 2 ? FACE.happy : FACE.smile} turn={x > 0 ? -0.3 : 0.3} blur={1} />)}
    {children}
    {front && [-520, -190, 190, 540].map((x, i) => <Fig key={`f${x}`} who={i * 2 + 6} p={1.25} back x={x} y={430} s={1.15} t={t} pose={dancePose(t, i + 7, 1)} blur={6} shadow={0} />)}
    <AbsoluteFill style={{background: `linear-gradient(0deg, rgba(242,56,167,${0.2 * (1 - dim)}), rgba(0,0,0,0) 46%)`}} />
    <Embers t={t} c={[PAL.magenta, PAL.gold, PAL.red]} n={24} k={1 - 0.6 * dim} />
  </Flat>
);
export const Fiesta: React.FC<{t: number}> = ({t}) => {
  if (t < 16.65) return <Party t={t} cam={drift(cams(t, [[15.4, C(-60, -560, 0.92)], [16.8, C(40, -600, 1.06)]]), t)} />;
  const k = sm(t, 16.65, 17.5);
  return (
    <Party soft={3.5} t={t} front={false} cam={drift(C(lerp(60, 20, k), -470, 1.42 + 0.08 * k), t)}>
      <Fig who="she" x={190} t={t} turn={lerp(0.3, -0.55, sm(t, 16.9, 17.3))} gaze={{x: lerp(0.4, -0.75, sm(t, 16.85, 17.1)), y: 0}} pose={{...dancePose(t, 1, 0.75)}} wind={0.5} face={faceAt(t, [[16.6, 'happy'], [17.1, 'smile', {smile: 0.7}]])} mirror={0.16} />
      <Fig who="he" jacket x={lerp(-430, -140, k)} t={t} turn={0.6} gaze={{x: 0.75, y: 0}} pose={{...walkSide(lerp(0, 290, k), 1, 1 - sm(t, 17.2, 17.5)), tilt: 4 * Math.sin(t * 4.66)}} face={{...FACE.smile, smile: 0.7}} mirror={0.16} />
    </Party>
  );
};

/* ================================================================== 05 — bridge: every repeat brings a new picture */
export const Puente: React.FC<{t: number}> = ({t}) => {
  if (t < 18.34) return (
    <Party soft={6} t={t} front={false} cam={drift(C(190, -545, 2.15 + 0.15 * (t - 17.66)), t)}>
      <Fig who="she" x={190} t={t} turn={-0.4} gaze={{x: -0.6, y: 0}} pose={{tilt: -6 + 4 * Math.sin(t * 4.66), bob: 8 * Math.abs(Math.sin(t * 4.66))}} wind={0.7} face={faceAt(t, [[17.66, 'smile', {smile: 0.5}], [18.2, 'happy']])} />
    </Party>
  );
  if (t < 19.68) return <Together t={t} x0={-1200} laughK={1} />;
  if (t < 21.03) {
    const k = (t - 19.68) / 1.35;
    return (
      <Flat cam={drift(C(lerp(-70, 60, k), -470, 1.36), t)} light={{...WARM, color: PAL.gold}}>
        <Terrace t={t} w={0.95} />
        <Fig who="he" jacket x={-165} t={t} turn={0.6} gaze={{x: 0.7, y: 0}} talk={Math.max(0, 0.5 * Math.sin(t * 12))} face={FACE.smile} pose={{handR: {x: 170, y: -420 + 40 * Math.sin(t * 6)}, handL: {x: -80, y: -290}, tilt: 3}} />
        <Fig who="she" jacket x={175} t={t} turn={-0.6} gaze={{x: -0.7, y: 0}} wind={0.9} face={FACE.happy} pose={{tilt: -6, handL: {x: -60, y: -470}, handR: {x: 90, y: -290}, bob: 4 * Math.sin(t * 14)}} />
        <Embers t={t} c={[PAL.gold, PAL.red]} k={0.8} />
      </Flat>
    );
  }
  if (t < 21.71) {
    // complicity: close on both, seen as reflections on a dark window
    return (
      <Flat soft={6} cam={drift(C(0, -560, 2.0 + 0.2 * (t - 21.03)), t)} light={{...NL, k: 1.4}}>
        <NightSky t={t} /><Skyline t={t} base={-260} />
        <Fig who="he" jacket x={-128} t={t} shadow={0} turn={0.72} gaze={{x: 0.8, y: 0}} face={{...FACE.smile, smile: 0.65, blush: 0.6}} pose={{tilt: 6}} dilate={1} />
        <Fig who="she" jacket x={134} t={t} shadow={0} turn={-0.72} gaze={{x: -0.8, y: 0}} face={{...FACE.smile, smile: 0.7, blush: 0.7}} pose={{tilt: -7}} dilate={1} />
        <AbsoluteFill style={{background: 'linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.14) 38%, rgba(255,255,255,0.03) 46%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.1) 66%, rgba(255,255,255,0) 70%)', transform: `translateX(${(t - 21.03) * 160}px)`}} />
      </Flat>
    );
  }
  // she walks out of the light and the party goes on without colour
  const d = sm(t, 21.75, 22.35);
  return (
    <Party soft={3} t={t} dim={d} front={false} cam={drift(C(lerp(60, -20, d), -440, 1.2), t)} L={mixL({...NL, color: PAL.magenta, k: 1.3}, COLD, d)}>
      <Fig who="she" jacket back x={lerp(190, 560, sm(t, 21.6, 22.6))} t={t} pose={walkSide(370 * sm(t, 21.6, 22.6), 1)} o={1 - 0.7 * d} />
      <Fig who="he" jacket x={-130} t={t} turn={0.6} gaze={{x: 0.8, y: 0}} face={faceAt(t, [[21.71, 'smile', {smile: 0.4}], [22.3, 'wistful', {smile: 0}]])} />
    </Party>
  );
};

/* ================================================================== 06 — when she wants */
const HisNight: React.FC<{t: number; cam: {x: number; y: number; z: number}; reply: number}> = ({t, cam, reply}) => (
  <Flat cam={cam} light={mixL({...COLD, k: 1}, {...WARM, dir: 1, k: 1}, reply * 0.5)}>
    <Bedroom t={t} h={9 + (t - 22.3) * 0.9} glow={reply} />
    <Layer><ChairL x={-690} c="#3A4486" /></Layer>
    <Fig who="he" x={-20} t={t} seat={SEAT + 50} phone={1} shadow={0.2} turn={0.12} gaze={{x: 0.05, y: 0.75}} rim={1} pose={{tilt: lerp(8, 0, reply), lean: lerp(4, 0, reply), bob: 14 * bell(t, 25.35, 25.9, 0.2)}} face={faceAt(t, [[22.38, 'neutral', {lid: 0.15}], [23.4, 'wistful', {smile: 0, lid: 0.3}], [24.6, 'tired', {bags: 0.2, smile: -0.25}], [25.32, 'tired', {bags: 0.2, smile: -0.2}], [25.55, 'hope', {smile: 0.2, wide: 0.9}], [25.95, 'happy', {happy: 0.35}]])} />
    <Layer blend="screen" blur={26} o={0.5}><circle cx={-20} cy={-430} r={150} fill={reply > 0.3 ? '#FF9A9A' : '#7FA0FF'} opacity={0.6} /></Layer>
  </Flat>
);
export const Espera: React.FC<{t: number}> = ({t}) => {
  const rep = sm(t, 25.35, 25.65);
  if (t < 23.73) return <HisNight t={t} reply={0} cam={drift(cams(t, [[22.2, C(20, -640, 1.0)], [23.9, C(-10, -540, 1.3)]]), t)} />;
  if (t < 24.75) {
    const k = sm(t, 23.5, 25);
    return (
      <Flat cam={C(0, 0, 1)} light={COLD}>
        <Bokeh t={t * 0.5} c={[PAL.blue, PAL.violet, '#22408A']} bg="linear-gradient(180deg,#0A0F2A,#1C2A66 60%,#0A0C20)" />
        <Layer><g transform={`rotate(${3 - 3 * k}) scale(${2.0 + 0.2 * k})`}><PhoneBig t={t} screen="chat" /><Thumbs /></g></Layer>
      </Flat>
    );
  }
  // split: her own life above, his night below
  const o = sm(t, 24.62, 25.0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateY(${lerp(200, 330, o)}px)`}}><HisNight t={t} reply={rep} cam={drift(C(-10, -500, 1.32 + 0.1 * rep), t, 0.6)} /></AbsoluteFill>
      <AbsoluteFill style={{clipPath: `polygon(0 0, 100% 0, 100% ${lerp(300, 880, o)}px, 0 ${lerp(300, 960, o)}px)`}}>
        <AbsoluteFill style={{transform: 'translateY(-290px)'}}>
          <Flat cam={drift(C(10, -480, 1.12), t)} light={{...WARM, color: PAL.gold}}>
            <Cafe t={t} w={1} />
            <Fig who={1} x={-290} t={t} seat={SEAT} turn={0.6} face={FACE.happy} talk={Math.max(0, 0.5 * Math.sin(t * 10))} pose={{handR: {x: 150, y: -380 + 30 * Math.sin(t * 6)}}} />
            <Fig who={5} x={310} t={t} seat={SEAT} turn={-0.6} face={FACE.happy} />
            <Fig who="she" x={10} t={t} seat={SEAT} turn={0.25} gaze={{x: lerp(0.5, 0, sm(t, 25, 25.2)), y: 0.6 * bell(t, 25.05, 25.7, 0.15)}} phone={bell(t, 25.0, 25.8, 0.12) > 0.5 ? 1 : 0} face={{...FACE.smile, smile: 0.8}} wind={0.2} pose={{tilt: -4}} />
            <Layer><TableR w={330} c="#C9774E"><Mug x={-190} t={t} /><Mug x={190} t={t + 1} c={PAL.gold} /></TableR></Layer>
          </Flat>
        </AbsoluteFill>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={`M -10 ${lerp(300, 960, o)} L 1090 ${lerp(300, 880, o)}`} stroke={PAL.cream} strokeWidth={9} /></svg>
      {rep > 0 && (
        <div style={{position: 'absolute', top: 985, left: 300, width: 480, borderRadius: 28, background: 'rgba(16,12,34,0.94)', border: `3px solid ${PAL.red}`, padding: '20px 26px', display: 'flex', gap: 20, alignItems: 'center', fontFamily: MONT, color: '#fff', opacity: rep, transform: `translateY(${(1 - rep) * -60}px) scale(${0.9 + 0.1 * rep})`, boxShadow: `0 0 50px rgba(217,30,54,0.55)`}}>
          <div style={{width: 62, height: 62, borderRadius: 31, background: `linear-gradient(140deg, ${PAL.red}, ${PAL.magenta})`}} /><div><div style={{fontWeight: 900, fontSize: 32}}>Ella</div><div style={{fontWeight: 700, fontSize: 30, opacity: 0.9}}>Hola :)</div></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — same café, same camera */
export const Contraste: React.FC<{t: number}> = ({t}) => {
  const w = 1 - sm(t, 27.55, 28.05);
  const L = mixL(COLD, WARM, w);
  const cam = drift(cams(t, [[26.3, C(10, -470, 1.2)], [27.7, C(-10, -480, 1.32)], [28.1, C(-60, -500, 1.4)], [29.3, C(-130, -520, 1.62)]]), t, 0.7);
  return (
    <Flat cam={cam} light={L}>
      <Cafe t={t} w={w} />
      <Layer><ChairL x={-250} c={mixc('#33396E', '#9A3A4A', w)} /><ChairL x={250} c={mixc('#33396E', '#9A3A4A', w)} /></Layer>
      <Fig who="he" jacket x={-240} t={t} seat={SEAT} phone={t > 28.15 ? 1 : 0} turn={lerp(0.1, 0.65, w)} gaze={t > 28 ? {x: 0.2, y: 0.7} : {x: 0.75, y: 0}} talk={w > 0.9 ? Math.max(0, 0.4 * Math.sin(t * 11)) : 0} face={faceAt(t, [[26.43, 'happy'], [27.5, 'smile', {smile: 0.7}], [28.1, 'wistful', {smile: 0.15}], [28.9, 'insecure', {smile: -0.25, wet: 0.5}]])} pose={{tilt: lerp(8, 3, w), handL: {x: -46, y: -262}, handR: {x: 100, y: -290}}} />
      <Fig who="sheW" x={240} t={t} seat={SEAT} o={w} turn={-0.6} gaze={{x: -0.7, y: 0}} face={FACE.happy} pose={{tilt: -5, handL: {x: -70, y: -300 - 20 * Math.sin(t * 5)}, handR: {x: 50, y: -262}, bob: 4 * Math.sin(t * 13)}} wind={0.2} />
      <Layer><TableR w={300} c={mixc('#4A4A86', '#C9774E', w)}><Mug x={-150} t={t} steam={w} /><g opacity={w}><Mug x={150} t={t + 1} c={PAL.gold} /></g></TableR></Layer>
      {w < 0.6 && <AbsoluteFill style={{opacity: 1 - w}}><svg width={1080} height={1920}>{Array.from({length: 46}).map((_, i) => { const y = ((rnd(i) * 1900 + t * 1500 * (0.7 + 0.5 * rnd(i + 2))) % 2000) - 60; return <path key={i} d={`M ${rnd(i + 4) * 1100} ${y} l -9 74`} stroke="#A9C0FF" strokeWidth={3} opacity={0.22} />; })}</svg></AbsoluteFill>}
      <Embers t={t} c={[PAL.gold]} n={14} k={w * 0.8} />
    </Flat>
  );
};

/* ================================================================== 08 — giving everything */
export const Darlo: React.FC<{t: number}> = ({t}) => {
  const night = sm(t, 31.3, 33.4);
  const candle = sm(t, 30.75, 31.0) * (1 - sm(t, 33.55, 33.85));
  const w = 1 - 0.85 * sm(t, 32.2, 34);
  const L = mixL(COLD, {...WARM, color: PAL.gold}, w);
  if (t < 30.47) {
    const k = sm(t, 29.0, 30.2);
    const x = lerp(-560, -150, k);
    return (
      <Flat cam={drift(C(lerp(-200, -90, k), -480, 1.38), t)} light={L}>
        <Dining t={t} w={1} night={0} candle={0} />
        <Layer><ChairL x={300} /><TableR x={210} w={210}><g transform="translate(60 -256)"><Gift /></g></TableR></Layer>
        <Fig who="he" jacket x={x} t={t} turn={0.6} gaze={{x: 0.6, y: 0.4}} pose={{...walkSide(x + 560, 1, 1 - sm(t, 29.9, 30.25)), handL: {x: 40, y: -330}, handR: {x: 104, y: -345}}} face={faceAt(t, [[29.1, 'smile', {smile: 0.6}], [30.2, 'happy']])} over={<g transform="translate(92 -390) rotate(12)"><Bouquet t={t} s={1.35} /></g>} />
        <Embers t={t} c={[PAL.gold, PAL.red]} k={0.7} />
      </Flat>
    );
  }
  const cam = drift(cams(t, [[30.4, C(30, -440, 1.12)], [31.9, C(10, -450, 1.18)], [33.0, C(-40, -470, 1.3)], [34.5, C(-190, -530, 1.95)]]), t, 0.7);
  return (
    <Flat cam={cam} light={L}>
      <Dining t={t} w={w} night={night} candle={candle} />
      <Layer><ChairL x={-270} c={mixc('#3A3A72', '#7A2A3C', w)} /><ChairL x={270} c={mixc('#3A3A72', '#7A2A3C', w)} /></Layer>
      <Fig who="he" jacket x={-262} t={t} seat={SEAT} turn={lerp(0.6, 0.35, sm(t, 32.4, 33.6))} gaze={{x: lerp(0.75, 0.4, sm(t, 33, 33.8)), y: lerp(0, 0.55, sm(t, 33, 33.8))}} pose={{tilt: lerp(-2, 9, sm(t, 31.6, 33.8)), lean: lerp(0, 4, sm(t, 32, 33.8)), handL: {x: -46, y: -262}, handR: {x: 96, y: lerp(-330, -268, sm(t, 31, 31.4))}}} face={faceAt(t, [[30.47, 'happy', {happy: 0.3}], [31.6, 'smile', {smile: 0.6}], [32.4, 'neutral', {smile: 0.1, browIn: 0.3}], [33.3, 'insecure', {smile: -0.1}], [34.3, 'wistful', {smile: 0.12, lid: 0.35, wet: 0.5}]])} />
      <Layer>
        <TableR w={330} c={mixc('#5A3A6A', '#E8DCD0', w)}>
          <path d="M -318 -224 L 318 -224 L 296 -120 Q 220 -150 150 -118 Q 70 -152 0 -118 Q -70 -152 -150 -118 Q -220 -150 -296 -120 Z" fill={mixc('#7A6A9A', '#FFF3E8', w)} stroke={INK} strokeWidth={7} />
          <Candle x={0} t={t} h={lerp(120, 26, sm(t, 31, 33.7))} k={candle} />
          {[-200, 200].map((x) => <g key={x} transform={`translate(${x} -258)`}><rect x={-66} y={-10} width={132} height={11} rx={5} fill="#fff" stroke={INK} strokeWidth={5} /><path d="M 84 -92 L 116 -92 Q 118 -52 100 -48 L 100 -8 M 84 -4 L 116 -4" stroke={INK} strokeWidth={6} fill="#D9E6FF" fillOpacity={0.35} transform={x > 0 ? 'translate(-200 0)' : ''} /></g>)}
          <g transform="translate(96 -300)"><path d="M -24 44 L 24 44 L 32 -30 L -32 -30 Z" fill={PAL.blue} stroke={INK} strokeWidth={6} /><g transform={`translate(0 -40) rotate(${14 * sm(t, 32.4, 34)})`}><Bouquet t={t} s={0.8} /></g></g>
          <g transform="translate(262 -258)"><Gift s={0.8} /></g>
        </TableR>
      </Layer>
      <Embers t={t} c={[PAL.gold]} n={14} k={0.8 * w} />
    </Flat>
  );
};

/* ================================================================== 09 — one look is enough */
const herInEye = (k: number) => () => (
  <g opacity={k}><ellipse cx={0} cy={5} rx={11} ry={8} fill={PAL.gold} opacity={0.7} /><path d="M -4.6 9 Q -5.4 -2.6 0 -3 Q 5.4 -2.6 4.6 9 Z" fill="#2A0E16" /><circle cx={0} cy={1.2} r={2.7} fill="#FFE8D6" /><rect x={-2.7} y={4} width={5.4} height={8} rx={2.4} fill={PAL.red} /></g>
);
export const Ojos: React.FC<{t: number}> = ({t}) => {
  const bare = sm(t, 35.6, 37.4);
  const a = audio(t);
  if (t >= 35.86 && t < 36.88) {
    return (
      <Flat soft={7} cam={drift(C(150, -555, 2.15 + 0.12 * (t - 35.86)), t, 0.6)} light={{...WARM, k: 1.6}}>
        <Terrace t={t} w={0.9} bare={bare} />
        <Fig who="she" jacket x={160} t={t} turn={-0.5} gaze={{x: lerp(-0.2, -0.75, sm(t, 35.9, 36.25)), y: 0}} dilate={1} wind={1} pose={{tilt: -4 - 3 * sm(t, 36, 36.8)}} face={faceAt(t, [[35.86, 'neutral', {smile: 0.15}], [36.6, 'smile', {smile: 0.55, blush: 0.5}]])} />
        <Embers t={t} c={[PAL.gold, PAL.red]} k={0.7} />
      </Flat>
    );
  }
  const macro = t >= 36.88;
  const k = sm(t, 36.8, 38.7);
  const cam = macro ? C(lerp(-160, -152, k), lerp(-556, -565, k), lerp(2.3, 5.6, k)) : drift(C(lerp(-30, 0, sm(t, 34.4, 36)), -460, 1.36 + 0.06 * sm(t, 34.4, 36)), t, 0.7);
  return (
    <Flat soft={macro ? 8 : 0} cam={cam} light={{...WARM, k: 1.35 + 0.3 * sm(t, 37, 38)}}>
      <Terrace t={t} w={0.9} bare={bare} />
      <Fig who="he" jacket x={-160} t={t} turn={macro ? lerp(0.45, 0.1, k) : 0.6} gaze={macro ? {x: lerp(0.65, 0.15, sm(t, 37.2, 38)), y: 0} : {x: 0.7, y: 0}} dilate={sm(t, 36.9, 38)} reflect={macro ? herInEye(sm(t, 37.1, 37.9)) : undefined} talk={t < 35.6 ? Math.max(0, 0.45 * Math.sin(t * 11)) : 0} closeEyes={sm(t, 38.0, 38.1) * (1 - sm(t, 38.14, 38.28))} face={faceAt(t, [[34.52, 'neutral', {smile: 0.2, browKnit: 0.3}], [35.8, 'neutral', {smile: 0.1}], [37.1, 'hope', {smile: 0.1, browIn: 0.5, wide: 0.5}], [38.3, 'smile', {smile: 0.45, blush: 0.6, wet: 0.35, browIn: 0.25}]])} pose={{tilt: macro ? lerp(4, 0, k) : 3, bob: -7 * sm(t, 37.2, 38.2), handL: {x: -80, y: -285}, handR: {x: macro ? 90 : 160, y: macro ? -285 : -400 + 36 * Math.sin(t * 6)}}} />
      {!macro && <Fig who="she" jacket x={175} t={t} turn={-0.6} gaze={{x: -0.4, y: 0.1}} wind={0.9} face={{...FACE.neutral, smile: 0.2}} pose={{tilt: -3, handL: {x: -60, y: -300}, handR: {x: 80, y: -290}}} />}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 48%, rgba(255,190,110,${macro ? 0.18 + 0.1 * a.level : 0}), rgba(0,0,0,0) 60%)`, mixBlendMode: 'screen'}} />
      <Embers t={t} c={[PAL.gold, PAL.cream]} n={20} k={0.7} />
    </Flat>
  );
};

/* ================================================================== 10–11 — she arrives and colour returns; she leaves and it goes */
export const Cambio: React.FC<{t: number}> = ({t}) => {
  const inn = sm(t, 39.35, 40.35);
  const away = sm(t, 41.2, 42.5);
  const w = sm(t, 39.7, 40.5) * (1 - sm(t, 41.45, 42.55));
  const a = audio(t);
  const sx = away > 0 ? lerp(165, 900, away) : lerp(900, 165, inn);
  const mv = away > 0 ? Math.sin(Math.min(1, away) * Math.PI) ** 0.4 : Math.sin(Math.min(1, inn) * Math.PI) ** 0.4;
  const cam = drift(cams(t, [[39.1, C(-190, -500, 1.5)], [40.4, C(-20, -470, 1.22)], [41.3, C(70, -480, 1.32)], [42.6, C(-120, -500, 1.4)]]), t, 0.7);
  const ring = sm(t, 39.95, 41.0);
  const L = mixL(COLD, {...WARM, dir: 1, color: '#FFB05E', k: 1.8 + 0.5 * a.pulse}, w);
  return (
    <Flat cam={cam} light={L}>
      <Terrace t={t} w={w} />
      {ring > 0 && ring < 1 && <Layer blend="screen"><circle cx={0} cy={-420} r={120 + 1300 * ring} fill="none" stroke={PAL.gold} strokeWidth={90 * (1 - ring) + 6} opacity={0.55 * (1 - ring)} /><circle cx={0} cy={-420} r={60 + 900 * ring} fill="none" stroke={PAL.red} strokeWidth={60 * (1 - ring) + 4} opacity={0.6 * (1 - ring)} /></Layer>}
      <Fig who="he" jacket x={-160} t={t} mirror={0.1} turn={lerp(0.1, 0.65, sm(t, 39.5, 39.9))} gaze={{x: lerp(0, 0.8, sm(t, 39.45, 39.75)), y: lerp(0.6, 0, sm(t, 39.45, 39.75)) + 0.45 * sm(t, 42.2, 42.7)}} pose={{tilt: lerp(9, 0, w), lean: lerp(4, -2, w), bob: lerp(-6, 6, w), handL: {x: lerp(-88, -130, w), y: lerp(-272, -330, w)}, handR: {x: lerp(88, 150, w), y: lerp(-272, -360, w)}}} face={faceAt(t, [[39.23, 'tired', {bags: 0.2, smile: -0.2}], [39.8, 'hope', {wide: 0.8, smile: 0.2}], [40.5, 'happy', {happy: 0.35, blush: 0.8}], [41.3, 'smile', {smile: 0.6}], [42.0, 'hope', {smile: 0, browIn: 0.6}], [42.6, 'sad', {smile: -0.25, wet: 0.5}]])} />
      <Fig who="she" jacket x={sx} t={t} mirror={0.1} turn={away > 0.05 ? 0.7 : -0.6} back={false} gaze={{x: away > 0.05 ? 0.4 : -0.7, y: 0}} wind={1.2} rim={1.6} rimColor={PAL.gold} pose={{...walkSide(away > 0 ? 735 * away : 735 * inn, away > 0 ? 1 : -1, Math.min(1, mv))}} face={{...FACE.smile, smile: away > 0.05 ? 0.2 : 0.6}} />
      <Embers t={t} c={[PAL.gold, PAL.red, '#FF8A5A']} n={42} k={0.25 + 0.75 * w} />
    </Flat>
  );
};
export const Lejos: React.FC<{t: number}> = ({t}) => {
  if (t < 42.55) return <Cambio t={t} />;
  const zoom = sm(t, 43.9, 44.6);
  const mem = bell(t, 42.6, 43.55, 0.25);
  const lit = sm(t, 43.2, 43.4);
  return (
    <Flat soft={9} cam={C(-155, lerp(-548, -560, sm(t, 42.55, 44)), lerp(2.4, 2.75, sm(t, 42.55, 44)))} light={{...COLD, k: 1.1, color: '#7FA0FF'}}>
      <Terrace t={t} w={0} />
      <Fig who="he" jacket x={-160} t={t} shadow={0} turn={0.08} gaze={{x: 0.05, y: lerp(-0.1, 0.75, lit)}} reflect={mem > 0.3 ? herInEye(mem) : undefined} face={faceAt(t, [[42.5, 'sad', {smile: -0.2, wet: 0.6}], [43.3, 'wistful', {smile: -0.05, wet: 0.6, lid: 0.25}], [44, 'insecure', {smile: -0.12, wet: 0.6}]])} pose={{tilt: 5}} />
      {/* shared moments drifting over the glass of the night */}
      {mem > 0.01 && <AbsoluteFill style={{opacity: mem * 0.5, mixBlendMode: 'screen', maskImage: 'radial-gradient(ellipse 50% 40% at 50% 50%, transparent 40%, #000 100%)', WebkitMaskImage: 'radial-gradient(ellipse 50% 40% at 50% 50%, transparent 40%, #000 100%)'}}>
        <AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)', transform: `translateX(${-150 - 60 * (t - 42.6)}px)`}}><Contraste t={26.6 + (t - 42.6) * 0.5} /></AbsoluteFill>
        <AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)', transform: `translateX(${150 + 60 * (t - 42.6)}px)`}}><Puente t={19.8 + (t - 42.6) * 0.5} /></AbsoluteFill>
      </AbsoluteFill>}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 74%, rgba(255,90,110,0.55), rgba(0,0,0,0) 100%)', opacity: lit, mixBlendMode: 'screen'}} />
      {t > 43.25 && <AbsoluteFill><svg width={1080} height={1920}><g transform={`translate(540 ${lerp(1960, CY, zoom) - 60 * lit * (1 - zoom)}) rotate(${-6 * (1 - zoom)}) scale(${lerp(1.5, 5.9, zoom ** 2.2)})`}><PhoneBig t={t} screen="cover" /></g></svg></AbsoluteFill>}
    </Flat>
  );
};
export const Cierre: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 44.35, 44.6) * (1 - sm(t, 44.86, 44.99));
  return (
    <AbsoluteFill><Lejos t={t} />
      <div style={{position: 'absolute', top: 1524, left: 40, right: 40, textAlign: 'center', fontFamily: MONT, color: PAL.cream, opacity: k, textShadow: '0 3px 18px #000'}}><div style={{fontWeight: 900, fontSize: 62}}>{SONG.title}</div><div style={{fontWeight: 800, fontSize: 25, marginTop: 14}}>{SONG.artists}</div><div style={{fontWeight: 900, fontSize: 30, letterSpacing: 8, marginTop: 22, color: PAL.red}}>LO QUE FUIMOS</div></div>
    </AbsoluteFill>
  );
};
export {Bokeh, NL, WARM, COLD, PlantPot, walkFront, useFlat};
