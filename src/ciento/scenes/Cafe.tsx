import React from 'react';
import {staticFile} from 'remotion';
import {Cup, Dots, FACE, FaceParams, Fig, INK, N, Phone, Pose, bell, faceAt, hb, heartD, lerp, mixPt, mixc, rnd, sm, starD} from '../kit';
import {COVER, P, T, audio, w} from '../data/timeline';

/** Seated on tall stools: heads at y = 548, exactly where they are inside the artwork window. */
export const S = 1.15;
export const F = 1190;
export const HX = 330;
export const SX = 780;
export const HY = 548;
const SEAT = {seat: 1, seatH: 225};
export const Z = (t: number) => lerp(1, 1.14, sm(t, 3.45, 6.0)) - 0.14 * sm(t, 7.15, 8.2);
export const cam = (t: number) => { const z = Z(t); return `translate(${HX} ${HY}) scale(${z}) translate(${-HX} ${-HY})`; };
/** Seafront light line (world). At the opening zoom it lies exactly on the progress bar (y = 1130). */
export const seaY = (x: number) => 1058.5 + 10 * ((x - 540) / 580) ** 2 - 10 * ((285 - 540) / 580) ** 2;
export const FRAMES = [110, 955];
const line = `M ${N(41).map((i) => { const x = -400 + i * 48; return `${x} ${seaY(x)}`; }).join(' L ')}`;

export const Palm: React.FC<{x: number; y: number; s: number; t: number; c: string; wind: number}> = ({x, y, s, t, c, wind}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} fill="none" strokeLinecap="round"><path d="M 0 0 Q 26 -150 8 -300" strokeWidth={22} />{[-164, -140, -108, -72, -38, -12].map((a, i) => { const r = ((a + 5 * Math.sin(t * 1.6 + i) + wind * 7) * Math.PI) / 180; const L = 150; const ex = 8 + Math.cos(r) * L; const ey = -300 + Math.sin(r) * L * 0.75 + 46; return <path key={i} d={`M 8 -300 Q ${8 + Math.cos(r) * 80} ${-330 + Math.sin(r) * 84} ${ex} ${ey}`} strokeWidth={17} />; })}</g>;

/** Bay, sky and lit promenade behind the glass. m = 0 present blue … 1 amber memory. */
export const Bay: React.FC<{t: number; m?: number; wind?: number; line?: number}> = ({t, m = 0, wind = 0.6, line: lo = 1}) => (
  <g>
    {[0, 1].map((q) => { const o = q ? m : 1; return o > 0.01 && <g key={q} opacity={o}><rect x={-400} y={-300} width={1900} height={1080} fill={q ? 'url(#skyM)' : 'url(#skyN)'} /><rect x={-400} y={770} width={1900} height={330} fill={q ? 'url(#seaM)' : 'url(#seaN)'} /></g>; })}
    {N(34).map((i) => <circle key={i} cx={-200 + rnd(i) * 1500} cy={-60 + rnd(i + 9) * 560} r={1.8 + 2.6 * rnd(i + 4)} fill="#fff" opacity={(0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))) * (1 - 0.7 * m)} />)}
    <circle cx={905} cy={190} r={170} fill={m > 0.5 ? 'url(#glowA)' : 'url(#glowI)'} opacity={0.45} /><circle cx={905} cy={190} r={56} fill={mixc('#F6FBFF', '#FFE3B4', m)} /><circle cx={887} cy={178} r={11} fill="#CFE3F0" opacity={0.6 * (1 - m)} /><circle cx={922} cy={208} r={8} fill="#CFE3F0" opacity={0.6 * (1 - m)} />
    {[[60, 160, 1], [480, 120, 0.8], [1080, 330, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${((x + t * 7) % 1500) - 160} ${y}) scale(${s})`} d="M 0 0 q 8 -34 46 -30 q 22 -38 66 -14 q 42 -12 48 26 q 30 2 26 20 H 0 Z" fill={mixc('#2B78A8', '#FFD9A8', m)} opacity={0.5} />)}
    {/* the far shore: lights that shake on the water */}
    <path d={`M -400 772 ${N(38).map((i) => `L ${-400 + i * 50} ${772 - 12 - 46 * rnd(i + 20)} L ${-400 + i * 50 + 42} ${772 - 12 - 46 * rnd(i + 20)}`).join(' ')} L 1500 772 Z`} fill={mixc('#0A2E4E', '#8A4A48', m)} />{N(46).map((i) => <g key={i}><rect x={-300 + i * 36} y={746 + 14 * rnd(i)} width={5} height={7} fill={i % 3 ? P.ivory : P.cyan} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 0.8 + i * 2))} /><rect x={-300 + i * 36} y={780} width={4} height={24 + 44 * rnd(i + 2)} fill={i % 3 ? P.ivory : P.cyan} opacity={0.2} /></g>)}
    {N(30).map((i) => { const y = 794 + (i % 10) * 25; const L = 40 + (i % 10) * 10; return <path key={i} d={`M ${-100 + ((rnd(i) * 1400 + t * (8 + i % 5)) % 1350)} ${y} q ${L / 2} ${5 * Math.sin(t * 2 + i)} ${L} 0`} stroke={i % 2 ? '#8FE0FF' : '#fff'} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.28} />; })}
    <Palm x={20} y={1070} s={1.15} t={t} c={mixc('#06203A', '#5A2F3A', m)} wind={wind} /><Palm x={1075} y={1076} s={1.3} t={t + 2} c={mixc('#06203A', '#5A2F3A', m)} wind={wind} />
    <path d={`${line} L 1520 1400 L -400 1400 Z`} fill={mixc('#0B3150', '#7C4640', m)} />
    <g opacity={lo}><path d={line} stroke={m > 0.5 ? P.amber : P.cyan} strokeWidth={30} fill="none" opacity={0.22} /><path d={line} stroke={mixc('#BDF0FF', '#FFE0B0', m)} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
  </g>
);
/** Condensation and slow drops on the glass. */
export const Rain: React.FC<{t: number}> = ({t}) => <g>{N(44).map((i) => { const slide = i % 5 === 0; const f = slide ? (t * (0.05 + 0.05 * rnd(i)) + rnd(i + 2)) % 1 : rnd(i + 2); const x = -40 + rnd(i) * 1160 + (slide ? 5 * Math.sin(f * 20) : 0); const y = 20 + f * 1120; const r = 3.5 + 6 * rnd(i + 5); return <g key={i} opacity={0.62}>{slide && <path d={`M ${x} ${y - 80} L ${x} ${y}`} stroke="#fff" strokeWidth={3} opacity={0.22} />}<ellipse cx={x} cy={y} rx={r * 0.8} ry={r} fill="#CFF1FF" opacity={0.5} /><circle cx={x - r * 0.25} cy={y - r * 0.35} r={r * 0.28} fill="#fff" /></g>; })}</g>;
/** Car light sweeping the glass: x is its centre. */
const Sweep: React.FC<{x: number; k: number}> = ({x, k}) => k <= 0 ? null : <g opacity={k}><path d={`M ${x - 40} -200 L ${x + 170} -200 L ${x + 30} 1300 L ${x - 180} 1300 Z`} fill="#F4FCFF" opacity={0.75} /><path d={`M ${x - 200} -200 L ${x + 330} -200 L ${x + 190} 1300 L ${x - 340} 1300 Z`} fill={P.cyan} opacity={0.22} /></g>;

const Stool: React.FC<{x: number; m: number}> = ({x, m}) => <g stroke={INK} strokeLinecap="round"><path d={`M ${x - 92} 700 Q ${x} 672 ${x + 92} 700 L ${x + 84} 900 H ${x - 84} Z`} fill={mixc('#1B5F8C', '#B4614A', m)} strokeWidth={8} strokeLinejoin="round" />{[-46, 0, 46].map((q) => <path key={q} d={`M ${x + q} 706 L ${x + q * 0.94} 890`} strokeWidth={6} opacity={0.5} />)}<path d={`M ${x - 62} 950 L ${x - 84} ${F + 8} M ${x + 62} 950 L ${x + 84} ${F + 8} M ${x - 76} 1108 H ${x + 76}`} strokeWidth={14} /><rect x={x - 82} y={932} width={164} height={24} rx={10} fill={mixc('#2B7DB0', '#D77B4F', m)} strokeWidth={7} /></g>;

export type CafeState = {
  t: number; m: number; wind?: number;
  him: {pose?: Pose; face: FaceParams; gaze: {x: number; y: number}; turn: number; phone?: {x: number; y: number; r: number; lit: number}; under?: boolean; close?: number};
  her?: {o: number; pose?: Pose; face: FaceParams; gaze: {x: number; y: number}; turn: number; clip?: number; close?: number};
  glass?: React.ReactNode; table?: React.ReactNode; front?: React.ReactNode; sweep?: {x: number; k: number}; spoon?: number; herCup?: number;
};
export const Cafe: React.FC<CafeState> = ({t, m, wind = 0.5, him, her, glass, table, front, sweep, spoon, herCup = 1}) => {
  const rc = m > 0.5 ? P.amber : P.cyan;
  const beat = audio(t).bass;
  return (
    <g transform={cam(t)}>
      <Bay t={t} m={m} wind={wind} /><Rain t={t} />
      <path d="M 160 -200 L 420 -200 L -80 1200 L -340 1200 Z M 760 -200 L 830 -200 L 330 1200 L 260 1200 Z" fill="#fff" opacity={0.055} />
      {glass}{sweep && <Sweep {...sweep} />}
      {/* window frames: the two bars of the pause icon end here */}
      {FRAMES.map((x) => <g key={x}><rect x={x - 13} y={-300} width={26} height={1490} fill={mixc('#0A2238', '#5B2E33', m)} stroke={INK} strokeWidth={5} /><rect x={x - 9} y={-300} width={5} height={1490} fill={rc} opacity={0.55} /></g>)}
      <rect x={-400} y={1160} width={1900} height={34} fill={mixc('#0C2C48', '#6A3838', m)} stroke={INK} strokeWidth={6} />
      {/* floor, boards in perspective, pool of light */}
      <rect x={-400} y={1192} width={1900} height={1100} fill="url(#floorN)" />{m > 0.01 && <rect x={-400} y={1192} width={1900} height={1100} fill="url(#floorM)" opacity={m} />}
      {N(19).map((i) => <path key={i} d={`M ${555 + (i - 9) * 74} 1194 L ${555 + (i - 9) * 250} 2200`} stroke={INK} strokeWidth={5} opacity={0.35} />)}{[1262, 1370, 1520, 1720].map((y) => <path key={y} d={`M -400 ${y} H 1500`} stroke={INK} strokeWidth={4} opacity={0.16} />)}
      <ellipse cx={560} cy={1290} rx={520} ry={96} fill={m > 0.5 ? 'url(#glowA)' : 'url(#glowC)'} opacity={0.42 + 0.1 * beat} />
      {/* pendant lamp */}
      <path d="M 560 -300 V 28" stroke={INK} strokeWidth={8} /><path d="M 492 92 Q 500 26 560 24 Q 620 26 628 92 Z" fill={mixc('#0F5E86', '#C4603F', m)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><ellipse cx={560} cy={94} rx={66} ry={11} fill={P.ivory} stroke={INK} strokeWidth={5} /><path d="M 500 100 L 620 100 L 960 1190 L 160 1190 Z" fill={m > 0.5 ? P.amber : P.ivory} opacity={0.055} /><circle cx={560} cy={100} r={130} fill="url(#glowI)" opacity={0.5} />
      <ellipse cx={HX + 40} cy={F + 14} rx={140} ry={16} fill={INK} opacity={0.45} /><ellipse cx={SX + 40} cy={F + 14} rx={140} ry={16} fill={INK} opacity={0.45} />
      <Stool x={HX} m={m} /><Stool x={SX} m={m} />
      {him.phone && him.under && <Phone {...him.phone} />}
      <Fig who="him" t={t} x={HX} y={F} s={S} face={him.face} gaze={him.gaze} turn={him.turn} pose={{...SEAT, ...him.pose}} wind={wind} rimColor={rc} close={him.close} />
      {her && her.o > 0 && <g>{her.clip !== undefined && <clipPath id="herc"><rect x={her.clip} y={-300} width={1600} height={2000} /></clipPath>}<g clipPath={her.clip !== undefined ? 'url(#herc)' : undefined}><Fig who="her" t={t} x={SX} y={F} s={S} o={her.o} face={her.face} gaze={her.gaze} turn={her.turn} pose={{...SEAT, ...her.pose}} wind={wind} rimColor={rc} close={her.close} /></g></g>}
      {/* table */}
      <path d="M 545 930 L 540 1236 M 575 930 L 580 1236" stroke={INK} strokeWidth={12} /><rect x={544} y={930} width={32} height={300} fill={mixc('#0C3454', '#7A3F3C', m)} /><ellipse cx={560} cy={1240} rx={110} ry={17} fill={mixc('#0C3454', '#7A3F3C', m)} stroke={INK} strokeWidth={7} />
      <path d="M 170 900 H 950 Q 972 900 968 918 Q 962 940 930 940 H 190 Q 158 940 152 918 Q 148 900 170 900 Z" fill={mixc('#1F6E9E', '#C97050', m)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M 178 910 H 942" stroke={rc} strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      {/* the real sleeve, whole and in proportion */}
      <g transform="translate(578 900) rotate(-5)"><rect x={-70} y={-136} width={140} height={138} rx={5} fill="#F7FCFF" stroke={INK} strokeWidth={6} /><path d="M 70 -128 Q 98 -68 70 -8" fill="#0A1220" stroke={INK} strokeWidth={5} /><image href={staticFile(COVER)} x={-64} y={-131} width={128} height={128} preserveAspectRatio="xMidYMid meet" /></g>
      <Cup x={222} y={896} t={t + 3} steam={0.6} c="#BFE6F7" /><Cup x={716} y={896} t={t} o={herCup} spoon={spoon} />
      {table}
      {him.phone && !him.under && <Phone {...him.phone} />}
      {front}
      {/* foreground leaves, out of focus by size and tone */}
      {[[-30, 1830, 1], [1120, 1800, -1]].map(([x, y, q]) => <g key={x} transform={`translate(${x} ${y}) scale(${q} 1) rotate(${2 * Math.sin(t * 1.1) + wind * 2 * q})`} fill={mixc('#04101E', '#2A1420', m)}>{[-78, -52, -28, -4].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 0 Q 130 -76 330 -6 Q 140 54 0 0 Z" />)}</g>)}
    </g>
  );
};

/* ================================================================== states along the story */
export const herRest = (t: number): Pose => ({handL: hb(700, 888, SX, F, S), handR: hb(866, 892, SX, F, S), bob: 2.5 * Math.sin(t * 2)});
const hisTable = {L: hb(258, 892, HX, F, S), R: hb(420, 892, HX, F, S)};
const PH = {x: 412, y: 884};

/** Artwork + opening (0 → split). */
export const One: React.FC<{t: number}> = ({t}) => {
  const swx = lerp(-320, 1500, sm(t, 2.3, 3.2));
  const after = sm(t, 3.36, 4.0); // phone comes up to read again
  const ph = mixPt(PH, {x: 452, y: 800}, after);
  const thumb = after * (0.5 + 0.5 * Math.sin(t * 5)) * (1 - sm(t, 5.7, 6.1));
  const on = [0, 1, 2].map((i) => 1 - sm(t, w(0, 5) + 0.12 + i * 0.26, w(0, 5) + 0.3 + i * 0.26));
  const gone = swx > 700;
  return <Cafe t={t} m={0} glass={<Dots t={t} on={on} />} sweep={{x: swx, k: bell(t, 2.3, 3.2, 0.12)}} herCup={1}
    him={{under: after < 0.3, phone: {...ph, r: lerp(10, -6, after), lit: 1}, turn: lerp(0.55, 0.2, sm(t, 3.5, 4.2)), gaze: {x: lerp(0.75, 0.42, after), y: lerp(-0.05, 0.75, sm(t, 3.6, 4.0))}, pose: {tilt: lerp(-2, 5, sm(t, 3.7, 4.5)), handL: hisTable.L, handR: hb(ph.x - 18 + 6 * thumb, ph.y + 34 - 20 * thumb, HX, F, S), bob: 2.5 * Math.sin(t * 2.2)}, face: faceAt(t, [[0, 'smile', {smile: 0.75}], [3.12, 'smile', {smile: 0.75}], [3.8, 'neutral', {smile: 0, browUp: 0.35}], [4.7, 'insecure', {smile: -0.28, browKnit: 0.95, lid: 0.12}], [6.1, 'insecure', {smile: -0.3, browKnit: 0.9}], [6.8, 'confused', {mouthO: 0.15}], [7.6, 'insecure', {smile: -0.2}]])}}
    her={gone ? undefined : {o: 1, clip: Math.max(-400, swx - 60), turn: -0.45, gaze: {x: -0.6, y: 0.05}, pose: herRest(t), face: {...FACE.smile, smile: 0.6}}} />;
};
/** Left pane: alone, writing and deleting. */
export const Writing: React.FC<{t: number}> = ({t}) => {
  const c = t * 3.1; const len = Math.abs(((c * 0.55) % 2) - 1); // types… deletes
  return <Cafe t={t} m={0} him={{phone: {x: 452, y: 800, r: -6, lit: 1}, turn: 0.2, gaze: {x: 0.42, y: 0.75}, pose: {tilt: 5, handL: hisTable.L, handR: hb(434 + 5 * Math.sin(t * 19), 832 - 7 * Math.abs(Math.sin(t * 14)), HX, F, S)}, face: {...FACE.insecure, smile: -0.2, browKnit: 0.7}}}
    glass={<g transform="translate(330 268)" opacity={sm(t, 7.7, 8.0)}><path d="M -120 -62 H 170 Q 196 -62 196 -36 V 30 Q 196 56 170 56 H 40 L 6 92 L 2 56 H -120 Q -146 56 -146 30 V -36 Q -146 -62 -120 -62 Z" fill="#0C3658" stroke={P.cyan} strokeWidth={6} strokeLinejoin="round" />{[[0, 1], [1, 0.62]].map(([r, q]) => <rect key={r} x={-116} y={-32 + r * 38} width={Math.max(6, 270 * q * Math.min(1, Math.max(0, len * 2 - r)))} height={18} rx={9} fill={P.sky} />)}<rect x={-108 + 270 * (len > 0.5 ? 0.62 * (len * 2 - 1) : Math.min(1, len * 2))} y={-38 + (len > 0.5 ? 38 : 0)} width={5} height={30} fill="#fff" opacity={Math.floor(t * 4) % 2} /></g>} />;
};
/** Both at the table: split → breeze → heart → ink. */
export const Two: React.FC<{t: number}> = ({t}) => {
  const lean = bell(t, 8.0, 10.3, 0.5);
  const ang = t < 14.85 ? t * 4.4 : 14.85 * 4.4 + 0.5 * (1 - Math.exp(-6 * (t - 14.85))); // spoon (and star) wind down together
  const land = sm(t, 12.12, 12.98);
  const fall = Math.min(1, Math.max(0, (t - 12.12) / 0.86));
  const fly = Math.max(0, t - T.breeze);
  const fk = fly * fly * 0.9 + fly * 0.25;
  const pay = sm(t, 13.55, 14.1);
  const payB = sm(t, 14.6, 15.2);
  const note = {x: lerp(352, 500, pay), y: 892 - 34 * Math.sin(Math.PI * pay)};
  const look = sm(t, 10.9, 11.6);
  const hk = [sm(t, 16.1, 16.95), sm(t, 16.3, 17.15)];
  const wind = 0.5 + 1.7 * bell(t, T.breeze - 0.1, 17.2, 0.4);
  const star = {x: lerp(792, 452, fall), y: lerp(320, 866, fall * fall * (2.2 - 1.2 * fall))};
  return <Cafe t={t} m={0} wind={wind} spoon={ang}
    him={{phone: t < 9.4 || t > 12.6 ? undefined : undefined, turn: lerp(0.62, 0.5, look), gaze: {x: 0.8 - 0.5 * bell(t, 13.4, 14.2, 0.2), y: 0.05 + 0.6 * bell(t, 13.4, 14.2, 0.2) - 0.3 * bell(t, 15.6, 17.0, 0.3)}, pose: {tilt: -3 + 3 * Math.sin(t * 0.9), lean: 3 * lean, handL: hisTable.L, handR: hb(pay > 0 ? lerp(note.x - 16, 424, payB) : 420, pay > 0 ? lerp(note.y - 6, 892, payB) : 892, HX, F, S), bob: 2.5 * Math.sin(t * 2.2)}, face: faceAt(t, [[7.9, 'smile', {smile: 0.45}], [9.0, 'smile', {smile: 0.75}], [10.4, 'hope'], [12.6, 'hope', {smile: 0.25}], [14.2, 'insecure', {smile: 0.05}], [15.4, 'wistful'], [17.0, 'wistful', {smile: 0}], [18.4, 'sad', {smile: -0.35}]])}}
    her={{o: 1, turn: lerp(-0.6, 0.5, sm(t, 10.4, 11.2)) - 0.35 * sm(t, 16.0, 16.8), gaze: {x: lerp(-0.75, 0.75, sm(t, 10.2, 10.8)) - 0.7 * sm(t, 15.8, 16.4), y: lerp(0, -0.2, sm(t, 10.2, 10.8))}, face: faceAt(t, [[7.9, 'smile'], [8.9, 'happy', {happy: 0.5}], [10.2, 'smile', {smile: 0.5}], [11.2, 'neutral', {smile: 0.1}], [14.6, 'neutral', {lid: 0.2, smile: 0}], [16.6, 'wistful', {smile: 0.05}], [18.4, 'wistful', {smile: -0.1, browIn: 0.7}]]), pose: {...herRest(t), lean: -9 * lean, tilt: -6 * lean, handL: t > 10.4 ? hb(702 + 30 * Math.cos(ang) * 0.6, 806, SX, F, S) : hb(700, 888, SX, F, S)}}}
    glass={hk[0] > 0 && <g transform="translate(560 420)"><circle r={150} fill="url(#glowC)" opacity={0.5 * hk[1]} />{[-1, 1].map((q, i) => <path key={q} transform={`scale(${q} 1)`} d="M 0 -30 C 16 -66 61 -61 64 -26 C 66 6 31 31 0 57" pathLength={1} strokeDasharray={`${hk[i]} 1`} fill="none" stroke={P.cyan} strokeWidth={17} strokeLinecap="round" />)}{[-1, 1].map((q, i) => hk[i] < 1 && <ellipse key={q} cx={q * lerp(8, 58, Math.sin(Math.PI * hk[i]))} cy={lerp(-34, 57, hk[i])} rx={13} ry={17} fill="#DDF6FF" />)}</g>}
    table={<g>
      {/* receipt: lies on the table, then the breeze takes it */}
      <g transform={`translate(${452 + 620 * fk} ${898 - 420 * fk - 26 * Math.sin(fly * 9) * Math.min(1, fly * 2)}) rotate(${fk * 120 + 14 * Math.sin(fly * 8) * Math.min(1, fly)}) `}><path d={fly > 0 ? 'M -44 -30 L 40 -36 L 48 26 L -38 32 Z' : 'M -52 -6 L 34 -9 L 54 6 L -40 10 Z'} fill={P.ivory} stroke={INK} strokeWidth={5} strokeLinejoin="round" />{fly > 0 ? N(3).map((i) => <path key={i} d={`M -28 ${-16 + i * 15} L ${18 + 6 * i} ${-19 + i * 15}`} stroke="#8AA0B4" strokeWidth={5} />) : <path d="M -32 -1 L 22 -3" stroke="#8AA0B4" strokeWidth={4} />}</g>
      {pay > 0 && <g transform={`translate(${note.x} ${note.y})`} opacity={1}><path d="M -30 -4 L 26 -8 L 36 5 L -20 9 Z" fill="#8BE0B4" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={3} r={4} fill="#1F7A53" /></g>}
      {t > 12.1 && t < T.breeze + 1.1 && <g transform={`translate(${land >= 1 ? 452 + 620 * fk * 0.9 : star.x} ${land >= 1 ? 866 - 5 * Math.abs(Math.sin(ang * 0.5)) - 470 * fk : star.y}) rotate(${land >= 1 ? ang * 40 : t * 500})`} opacity={1 - sm(fly, 0.7, 1.1)}><circle r={48} fill="url(#glowC)" /><path d={starD(23)} fill={P.cyan} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>}
    </g>} />;
};
/** Fogged glass, one star drawn by two hands. mem 1 → 0 leaves only his stroke. */
const ST = {x: 558, y: 566, r: 56};
const SV = N(11).map((i) => { const a = -Math.PI / 2 - ((i + 2) * Math.PI) / 5; const R = i % 2 ? ST.r * 0.45 : ST.r; return {x: ST.x + Math.cos(a) * R, y: ST.y + Math.sin(a) * R}; });
const along = (u: number) => { const f = Math.min(9.999, Math.max(0, u * 10)); const i = Math.floor(f); return mixPt(SV[i], SV[i + 1], f - i); };
const poly = (a: number, z: number) => { const p = [along(a)]; for (let i = Math.ceil(a * 10 + 1e-6); i < z * 10 - 1e-6; i++) p.push(SV[i]); p.push(along(z)); return `M ${p.map((q) => `${q.x} ${q.y}`).join(' L ')}`; };
export const Memory: React.FC<{t: number}> = ({t}) => {
  const m = 1 - sm(t, T.present, T.present + 0.75);
  const hers = sm(t, 19.62, 20.7) * 0.8;
  const his = sm(t, 20.66, 21.3);
  const down = sm(t, 22.75, 23.5);
  const a = along(hers);
  const b = along(0.8 + 0.2 * his);
  const reach = sm(t, 20.35, 20.7);
  const back = sm(t, 20.8, 21.1);
  const hp = mixPt(mixPt({x: 420, y: 892}, along(0.8), reach), {x: 420, y: 892}, down);
  const hh = his > 0 && down <= 0 ? b : hp;
  return <Cafe t={t} m={m} wind={0.5} herCup={m}
    him={{turn: lerp(0.6, 0.35, down), gaze: {x: 0.75, y: lerp(0.1, 0.05, down) + 0.5 * bell(t, 23.4, 24.4, 0.3)}, pose: {handL: hisTable.L, handR: hb(hh.x - 8, hh.y + 12, HX, F, S), bob: 2.5 * Math.sin(t * 2.2) - 5 * down}, face: faceAt(t, [[19.3, 'smile', {smile: 0.7}], [20.8, 'happy', {happy: 0.6}], [21.3, 'smile', {smile: 0.55}], [22.1, 'wistful', {smile: 0.05}], [23.2, 'sad', {smile: -0.4}], [24.3, 'wistful', {smile: -0.15, lid: 0.35}]])}}
    her={{o: m, turn: -0.6, gaze: {x: -0.7, y: 0.1}, pose: {...herRest(t), handL: hb(lerp(a.x + 8, 700, back), lerp(a.y + 12, 888, back), SX, F, S)}, face: faceAt(t, [[19.3, 'smile'], [20.7, 'smile', {smile: 0.85}], [21.1, 'happy']])}}
    glass={<g><ellipse cx={560} cy={560} rx={330} ry={300} fill="#fff" opacity={0.13 + 0.07 * m} /><ellipse cx={560} cy={560} rx={230} ry={210} fill="#fff" opacity={0.1} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">{hers > 0.01 && <g opacity={m}><path d={poly(0, hers)} stroke={P.amber} strokeWidth={26} opacity={0.3} /><path d={poly(0, hers)} stroke="#FFF6E2" strokeWidth={12} /></g>}{his > 0.01 && <g><path d={poly(0.8, 0.8 + 0.2 * his)} stroke={m > 0.5 ? P.amber : P.cyan} strokeWidth={26} opacity={0.35} /><path d={poly(0.8, 0.8 + 0.2 * his)} stroke="#FFFFFF" strokeWidth={13} /></g>}</g>
      {t > 22 && N(2).map((i) => { const p = SV[8 + i]; const d = Math.max(0, t - 22.1 - i * 0.4) * 46; return <path key={i} d={`M ${p.x} ${p.y} v ${d}`} stroke="#DDF6FF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />; })}</g>} />;
};
/** Ink floods the glass; only a lit edge of the two of them and of the heart stays. */
export const Ink: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 17.42, 19.05);
  if (t < 17.3) return null;
  const top = lerp(1980, -120, k);
  const wave = `M -20 1960 L -20 ${top} ${N(28).map((i) => `L ${-20 + i * 42} ${top + 26 * Math.sin(i * 0.8 + t * 5) + 13 * Math.sin(i * 1.7 - t * 7)}`).join(' ')} L 1100 1960 Z`;
  const edge = Math.max(0, Math.min(1, (1100 - top) / 500));
  return <g><clipPath id="inkc"><path d={wave} /></clipPath><path d={wave} fill={P.ink} /><path d={wave} fill="none" stroke={P.cyan} strokeWidth={8} opacity={0.8 * (1 - sm(k, 0.9, 1))} />
    <g clipPath="url(#inkc)" opacity={edge}>{([['him', HX, 0.5, hisTable.L, hisTable.R], ['her', SX, 0.15, hb(702, 806, SX, F, S), hb(866, 892, SX, F, S)]] as const).map(([who, x, turn, hl, hr]) => <Fig key={who} who={who} t={t} x={x} y={F} s={S} turn={turn} pose={{...SEAT, handL: hl, handR: hr}} filter="url(#edge)" />)}
      <g transform="translate(560 420)"><circle r={190} fill="url(#glowC)" opacity={0.7} /><path d={heartD(64)} fill="#01060D" stroke={P.cyan} strokeWidth={9} strokeLinejoin="round" /></g></g></g>;
};
