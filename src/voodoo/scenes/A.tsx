import React from 'react';
import {Fig, INK, N, Phone, SERIF, Thread, Ticket, bell, faceAt, groove, hb, lerp, mixPt, mixc, rnd, sm, stride} from '../kit';
import {P, T, w} from '../data/timeline';
import {Bedroom, Cam, Club, Flat, camAt} from '../set';

/* ------------------------------------------------------ inside the card: the bed and the mirror */
const HX0 = 318;
const roomCam = (t: number) => camAt(t, [[1.6, {x: 350, y: 560, z: 1.04}], [2.15, {x: 372, y: 556, z: 1.08}], [3.1, {x: 726, y: 520, z: 1.86}], [4.75, {x: 730, y: 510, z: 1.94}], [5.08, {x: 508, y: 552, z: 1.13}], [6.6, {x: 530, y: 548, z: 1.2}]]);
const pullK = (t: number) => bell(t, T.pull + 0.05, 5.72, 0.22);
const wrist = (t: number) => mixPt({x: HX0 - 70, y: 905 - 176}, {x: HX0 - 128, y: 905 - 318}, Math.max(pullK(t), 0.25 * bell(t, 6.1, 6.6, 0.15)));
export const roomSleeve = (t: number) => { const c = roomCam(t); const q = wrist(t); return {x: 540 + (q.x - c.x) * c.z, y: 546 + (q.y - c.y) * c.z}; };
export const Room: React.FC<{t: number}> = ({t}) => {
  const c = roomCam(t);
  const k = pullK(t);
  const wq = wrist(t);
  // the night before, in the mirror: she is ready; he keeps his eyes on the phone
  const come = sm(t, 2.4, 3.3);
  const curl = bell(t, 3.45, 4.75, 0.35);
  const drop = sm(t, 4.6, 5.2);
  const hx = lerp(600, 654, come);
  const mirror = <g><rect x={548} y={218} width={364} height={640} fill="#7A5566" /><circle cx={730} cy={300} r={330} fill="url(#gA)" opacity={0.75} stroke="none" /><rect x={548} y={700} width={364} height={170} fill="#5A3A4C" />
    <rect x={740} y={640} width={190} height={210} rx={26} fill="#8E4B5C" />
    <Fig who="him" t={t} x={826} y={872} s={0.66} shades={1} rimColor="#FFB860" dir={-1} pose={{seat: 1, seatH: 176, handL: {x: -34, y: -262}, handR: {x: 34, y: -262}, tilt: -3}} gaze={{x: -0.1, y: 0.95}} turn={-0.15} face={faceAt(t, [[2, 'neutral', {lid: 0.25}]])} /><Phone x={826} y={872 - 176} s={0.62} lit={1} />
    <ellipse cx={818 + 12 * Math.sin(t * 2.1)} cy={534 + 16 * Math.sin(t * 3)} rx={50} ry={34} fill="#9FE6F8" opacity={0.3} stroke="none" />
    <Fig who="her" t={t} x={hx} y={866} s={0.68} rimColor="#FFB860" wind={0.25} turn={0.5} gaze={{x: 0.85, y: lerp(0.1, 0.65, drop)}} pose={{...(come < 1 ? stride((hx - 600) / 0.68, 1, 0.8) : {}), handL: mixPt({x: -92, y: -262}, {x: -118, y: -496 + 6 * Math.sin(t * 6)}, curl), handR: {x: 84, y: -262}, tilt: lerp(3, 7, drop)}} face={faceAt(t, [[2.2, 'smile'], [3.4, 'smile', {smile: 0.75, browUp: 0.4}], [4.5, 'hope', {smile: 0.42}], [5.0, 'wistful', {smile: 0.24}], [5.6, 'wistful', {smile: 0.2}], [6.2, 'wistful', {smile: -0.16, lid: 0.34, wet: 0.5}]])} close={bell(t, 5.2, 5.42, 0.08)} /></g>;
  return <Cam c={c} cy={546}><Bedroom t={t} mirror={mirror} warm={0.15}>
    <Fig who="him" t={t} x={HX0} y={905} s={1} dir={1} shades={0.0} pose={{seat: 1, seatH: 170, handL: hb(wq.x, wq.y, HX0, 905, 1), handR: {x: 62, y: -170}, lean: -5 * k, tilt: lerp(5, -4, k)}} gaze={{x: lerp(lerp(-0.2, 0.9, sm(t, 2.0, 2.3)), -0.8, bell(t, 4.8, 5.8, 0.15)), y: lerp(0.5, 0.15, sm(t, 2.0, 2.3))}} turn={lerp(lerp(0, 0.5, sm(t, 2.15, 2.6)), -0.3, bell(t, 4.9, 5.85, 0.2))} face={faceAt(t, [[1.6, 'wistful', {smile: -0.1}], [2.8, 'wistful', {smile: 0.06}], [4.8, 'wistful', {smile: -0.1}], [5.15, 'insecure', {smile: -0.2, browKnit: 1}], [5.8, 'insecure', {browUp: 0.5, wide: 0.5}], [6.4, 'sad', {smile: -0.35}]])} />
    <path d={`M ${wq.x - 13} ${wq.y - 14} l 26 12 M ${wq.x - 14} ${wq.y - 4} l 26 12`} stroke={P.red} strokeWidth={8} /></Bedroom></Cam>;
};

/* ------------------------------------------------------ the door */
export const BUTTON_AT = {x: 540, y: 960};
const KN = {x: 706, y: 985};
export const Door: React.FC<{t: number}> = ({t}) => {
  const c = camAt(t, [[7.02, {x: KN.x, y: KN.y, z: 2.1}], [7.75, {x: 520, y: 960, z: 1}], [8.45, {x: 540, y: 950, z: 1.04}]]);
  const open = sm(t, 7.8, 8.3);
  const go = sm(t, 8.0, 8.7);
  const x = lerp(478, 830, go);
  const y = lerp(1510, 1450, go);
  const s = lerp(1.14, 0.98, go);
  const jing = Math.sin(t * 22) * Math.exp(-Math.max(0, t - 7.3) * 3);
  const hand = t < 8.0 ? hb(lerp(KN.x, KN.x + 120, open), KN.y + 6, x, y, s) : mixPt(hb(KN.x + 120, KN.y, x, y, s), {x: 88, y: -262}, sm(t, 8.0, 8.2));
  const beyond = <g transform="translate(560 420) scale(0.52)"><Club t={t} lv={3} crowd={1} /></g>;
  return <Cam c={c}><Flat t={t} open={open} beyond={beyond} knob={t >= 6.995} light={0.85}>
    {open > 0 && <path d="M 660 1426 L 1000 1426 L 760 1900 L 120 1900 Z" fill={P.mag} stroke="none" opacity={0.28 * open} />}
    <Fig who="her" t={t} x={168} y={1490} s={1.06} shadow rimColor="#FFB860" turn={0.45} gaze={{x: 0.85, y: 0}} pose={{handR: mixPt({x: 86, y: -262}, {x: 116, y: -330}, bell(t, 7.35, 8.7, 0.3)), handL: {x: -84, y: -258}, tilt: 3}} face={faceAt(t, [[7.0, 'hope', {smile: 0.4}], [7.9, 'hope', {smile: 0.25}], [8.6, 'wistful', {smile: -0.05}]])} />
    {(() => { const h = mixPt({x: 86, y: -262}, {x: 116, y: -330}, bell(t, 7.35, 8.7, 0.3)); return <g><Ticket x={168 + h.x * 1.06 + 12} y={1490 + h.y * 1.06 - 28} r={-28} s={0.92} c={P.cyan} /><Ticket x={168 + h.x * 1.06 + 22} y={1490 + h.y * 1.06 - 18} r={-6} s={0.92} /></g>; })()}
    <Fig who="him" t={t} x={x} y={y} s={s} shadow shades={1} back={t > 8.12} turn={t > 8.12 ? 0 : 0.5} gaze={{x: 0.8, y: 0.1}} rimColor={P.mag} pose={{...(go > 0 ? stride((x - 478) / s, 0.9) : {}), handR: hand, ...(go > 0 ? {} : {handL: {x: -96, y: -300 + 8 * jing}})}} face={faceAt(t, [[7, 'smile', {smile: 0.45}]])} />
    {t < 8.1 && <g transform={`translate(${x - 96 * s} ${y - 300 * s + 8 * jing}) rotate(${16 * jing})`}><circle cy={14} r={17} fill="none" stroke={INK} strokeWidth={11} /><circle cy={14} r={17} fill="none" stroke="#DDE7F2" strokeWidth={5} />{[-22, 8].map((r) => <g key={r} transform={`translate(0 30) rotate(${r + 14 * jing})`}><path d="M -8 0 H 8 V 14 H 4 V 46 L -4 46 V 14 H -8 Z M 4 30 H 12 M 4 40 H 11" fill={P.brass} stroke={INK} strokeWidth={5} /></g>)}</g>}
  </Flat></Cam>;
};
/* ------------------------------------------------------ one thread, two rooms */
export const Split: React.FC<{t: number}> = ({t}) => {
  const d = lerp(1100, 540, sm(t, T.split, 8.9));
  const cx = lerp(540, 330, sm(t, T.split, 9.0));
  const L = {x: lerp(168, 74, sm(t, 8.6, 9.5)), y: 1490, s: 1.06};
  const g = groove(t, 0.45, 0, 0.35);
  const R = {x: 812 + g.dx * 0.6, y: 1500, s: 1.02};
  const raise = bell(t, 9.0, 10.1, 0.3);
  const hl = mixPt({x: -104, y: -286}, {x: -150, y: -330}, 0.5 + 0.5 * Math.sin(t * 2.4));
  const hr = mixPt({x: 100, y: -300}, {x: 128, y: -478}, raise);
  const wr = {x: R.x + hl.x * R.s, y: R.y + hl.y * R.s};
  const her = {x: L.x + 540 - cx + 102 * L.s, y: L.y - 296 * L.s};
  const so = [0, 1, 2, 3].map((i) => sm(t, w(2, 6) - 0.08 + i * 0.05, w(2, 6) + 0.2 + i * 0.05) * (1 - sm(t, 10.6, 10.78)));
  return <g><clipPath id="sL"><rect x={-10} width={d + 10} height={1920} /></clipPath><clipPath id="sR"><rect x={d} width={1100} height={1920} /></clipPath>
    <g clipPath="url(#sL)"><Cam c={{x: cx, y: 960, z: 1}}><Flat t={t} open={1 - sm(t, 8.6, 9.1)} light={0.35} fridge={sm(t, 8.7, 9.3)}><Fig who="her" t={t} x={L.x} y={L.y} s={L.s} shadow turn={lerp(0.45, 0.2, sm(t, 9.2, 9.8))} gaze={{x: lerp(0.8, 0.35, sm(t, 9.2, 9.6)), y: lerp(0, 0.75, sm(t, 9.2, 9.6))}} pose={{...stride((L.x - 168) / L.s, 1, bell(t, 8.6, 9.5, 0.12)), handR: {x: 102, y: -296}, handL: {x: -40, y: -280}, tilt: 5}} face={faceAt(t, [[8.4, 'wistful', {smile: -0.05}], [9.7, 'wistful', {smile: -0.14, lid: 0.35, wet: 0.5}]])} close={bell(t, 9.9, 10.15, 0.08)} /><Ticket x={L.x + 102} y={L.y - 340} r={-24} s={0.92} c={P.cyan} /><Ticket x={L.x + 114} y={L.y - 326} r={-4} s={0.92} /></Flat></Cam></g>
    <g clipPath="url(#sR)"><Club t={t} lv={3} crowd={0} sh={30}>
      {(['b', 'c'] as const).map((q, i) => { const e = groove(t, 0.5, i * 2, 0.8); return <Fig key={q} who={q} t={t} x={[640, 1000][i] + e.dx * 0.6} y={1410} s={0.84} shadow pose={e.pose} turn={[0.4, -0.4][i]} gaze={{x: [0.7, -0.7][i], y: 0}} face={faceAt(0, [[0, 'happy']])} rimColor={P.mag} dir={-1} />; })}
      <Fig who="him" t={t} x={R.x} y={R.y} s={R.s} shadow shades={1} rimColor={P.mag} dir={-1} turn={0.3 * Math.sin(t * 2)} pose={{...g.pose, handL: hl, handR: hr}} gaze={{x: 0.4, y: -0.1}} face={faceAt(t, [[8.4, 'smile'], [9.1, 'happy']])} />
      {raise > 0.02 && <g transform={`translate(${R.x + hr.x * R.s} ${R.y + hr.y * R.s - 22}) rotate(${10 * Math.sin(t * 5)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M -22 -34 H 22 L 15 28 H -15 Z" fill="#E8F7FF" fillOpacity={0.6} /><path d="M -20 -12 H 20 L 15 26 H -15 Z" fill={P.orange} strokeWidth={4} /></g>}</Club></g>
    <rect x={d - 17} y={-20} width={34} height={1960} fill="#B5694F" stroke={INK} strokeWidth={7} /><rect x={d - 10} y={-20} width={7} height={1960} fill="#E89A78" />
    {/* the word goes through both rooms, thread and all */}
    {so[0] > 0 && <g fontFamily={SERIF} fontWeight={900} fontSize={330} textAnchor="middle" stroke={INK} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">{'SOLO'.split('').map((ch, i) => <text key={i} x={[138, 392, 664, 918][i]} y={lerp(i < 2 ? 760 : 480, 640, so[i])} opacity={so[i]} fill={i < 2 ? '#CFEAFF' : '#FF7FC4'}>{ch}</text>)}</g>}
    <Thread w={9} glow draw={sm(t, 8.75, 9.35)} d={`M ${wr.x} ${wr.y} C ${wr.x - 90} ${wr.y + 90 * (1 - raise)} ${d + 70} ${1290 - 60 * raise} ${d} ${1240 - 50 * raise} S ${her.x + 60} ${her.y + 130 * (1 - raise * 0.7)} ${her.x} ${her.y + 10}`} />
    <path d={`M ${wr.x - 14} ${wr.y - 16} l 28 10 M ${wr.x - 14} ${wr.y - 6} l 28 10`} stroke={P.red} strokeWidth={8} strokeLinecap="round" /></g>;
};
/* ------------------------------------------------------ a walk that only happens on the floor */
const route = (u: number, k: number) => { const a = -Math.PI / 2 + u * Math.PI * 2; return {x: lerp(540 + 235 * Math.cos(a), 540 + 285 * Math.sin(u * Math.PI * 3), k), y: lerp(800 + 235 * Math.sin(a), lerp(380, 1200, u), k)}; };
const TopShoe: React.FC<{x: number; y: number; r: number; from: {x: number; y: number}}> = ({x, y, r, from}) => <g><path d={`M ${from.x} ${from.y} Q ${lerp(from.x, x, 0.5) + 40} ${lerp(from.y, y, 0.5)} ${x + 4} ${y + 60}`} stroke={INK} strokeWidth={52} fill="none" strokeLinecap="round" /><path d={`M ${from.x} ${from.y} Q ${lerp(from.x, x, 0.5) + 40} ${lerp(from.y, y, 0.5)} ${x + 4} ${y + 60}`} stroke="#3C568F" strokeWidth={34} fill="none" strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M -46 -30 Q -44 -100 0 -104 Q 44 -100 46 -30 Q 50 40 38 86 Q 0 112 -38 86 Q -50 40 -46 -30 Z" fill="#FFF3DE" /><path d="M -44 -34 Q 0 -62 44 -34 Q 40 -98 0 -101 Q -40 -98 -44 -34 Z" fill="#fff" strokeWidth={6} />{N(4).map((i) => <path key={i} d={`M -22 ${-16 + i * 18} L 22 ${-10 + i * 18}`} stroke={P.orange} strokeWidth={8} strokeLinecap="round" />)}<ellipse cy={66} rx={29} ry={22} fill="#24365F" /></g></g>;
export const Floor: React.FC<{t: number}> = ({t}) => {
  const draw = sm(t, 10.85, 11.9);
  const k = sm(t, 11.95, 12.45);
  const lift = sm(t, 11.95, 12.35);
  const u = Math.min(1, Math.max(0, (t - 12.25) / 0.85));
  const pt = route(draw, 0);
  const d = `M ${N(61).map((i) => { const q = route(i / 60, k); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(' L ')}`;
  const me = route(u, 1);
  const him = route(Math.max(0, u - 0.05), 1);
  const pop = (a: number) => { const q = sm(t, a, a + 0.25); return q * (1 + 0.25 * Math.sin(Math.PI * q)); };
  const c = {x: 540, y: 960, z: lerp(1.08, 1, sm(t, 10.7, 12)) * lerp(1, 2.1, sm(t, 12.95, 13.2))};
  if (t > 12.9) { c.x = lerp(540, 540, 1); c.y = lerp(960, 1130, sm(t, 12.95, 13.2)); }
  return <Cam c={c}><g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-300} width={1700} height={2600} fill="#7A4C44" stroke="none" />{N(11).map((i) => <g key={i}><path d={`M ${-120 + i * 130} -300 V 2300`} stroke="#4E2E33" /><path d={`M ${-120 + i * 130} ${200 + 700 * rnd(i)} h 130 M ${-120 + i * 130} ${1100 + 700 * rnd(i + 5)} h 130`} stroke="#4E2E33" /><path d={`M ${-70 + i * 130} ${100 + 900 * rnd(i + 3)} q 10 120 -4 260`} stroke="#A06A58" strokeWidth={5} opacity={0.6} /></g>)}<path d="M 700 -300 H 1200 L 500 2300 H -100 Z" fill="#9FD8FF" opacity={0.13} stroke="none" />
    {/* the imagined afternoon */}
    {k > 0 && <g><path d={`M 540 790 m ${-900 * k} 0 a ${900 * k} ${900 * k} 0 1 0 ${1800 * k} 0 a ${900 * k} ${900 * k} 0 1 0 ${-1800 * k} 0`} fill="#2C8C7C" stroke="none" opacity={0.94} />
      <g opacity={k}><path d="M -40 700 Q 130 640 210 760 Q 300 900 160 1000 Q 40 1060 -40 1010 Z" fill="#3FA9D8" /><path d="M 20 800 q 30 -18 60 0 t 60 0 M 10 900 q 30 -18 60 0 t 60 0" stroke="#CFF1FF" strokeWidth={6} fill="none" />{N(18).map((i) => <path key={i} d={`M ${rnd(i) * 1080} ${250 + rnd(i + 20) * 1200} l 6 -18 l 6 18`} stroke="#7FD0A8" strokeWidth={5} fill="none" />)}</g>
      {[[120, 420], [300, 300], [960, 760], [930, 320], [420, 960], [640, 700], [90, 1190], [990, 1290], [330, 1330]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${pop(12.0 + i * 0.04)})`}><rect x={-7} y={0} width={14} height={40} fill="#6B4238" strokeWidth={5} /><circle cy={-22} r={44} fill={i % 2 ? '#4DB58C' : '#63C79A'} /><circle cx={-13} cy={-34} r={12} fill="#A4E8C4" stroke="none" /></g>)}
      <g transform={`translate(890 560) scale(${pop(12.12)})`}><rect x={-58} y={-20} width={116} height={64} rx={8} fill="#FFF3DE" /><circle cx={-34} cy={50} r={17} fill="#24365F" /><circle cx={34} cy={50} r={17} fill="#24365F" /><path d="M -74 -84 H 74 L 60 -50 H -60 Z" fill={P.red} /><path d="M -50 -50 V -20 M 50 -50 V -20" /><path d="M -8 -26 L 0 6 L 8 -26 Z" fill={P.brass} strokeWidth={4} /><circle cy={-32} r={13} fill="#FF9AC0" strokeWidth={4} /></g>
      <g transform={`translate(110 870) scale(${pop(12.2)})`}><path d="M -46 10 H 46 L 30 36 H -30 Z" fill={P.orange} /><path d="M 0 8 V -66 L 40 -6 H 0" fill="#fff" /></g>
      <g transform={`translate(900 1040) scale(${pop(12.28)})`}><path d="M -46 96 L 0 0 L 46 96" fill="none" strokeWidth={11} /><g transform={`rotate(${t * 60})`}><circle r={78} fill="none" strokeWidth={9} stroke={P.brass} />{N(6).map((i) => <g key={i} transform={`rotate(${i * 60})`}><path d="M 0 0 V -78" strokeWidth={5} /><circle cy={-78} r={15} fill={[P.red, P.cyan, P.orange][i % 3]} strokeWidth={5} /></g>)}</g></g></g>}
    <Thread d={d} w={12} draw={draw} glow />
    {/* same sofa */}
    {k > 0 && <g transform={`translate(540 1226) scale(${pop(12.3) * 0.9})`}><path d="M -150 -40 Q -150 -84 -110 -84 H 110 Q 150 -84 150 -40 V 40 H -150 Z" fill="#4A6CA8" /><rect x={-112} y={-20} width={108} height={46} rx={12} fill="#6E8FC4" /><rect x={4} y={-20} width={108} height={46} rx={12} fill="#6E8FC4" /><path d="M -120 40 V 58 M 120 40 V 58" strokeWidth={12} /></g>}
    {t > 12.2 && <g>{<g opacity={1 - sm(u, 0.55, 0.9)}><Fig who="him" t={t} x={him.x - 34} y={him.y + 6} s={0.2} shades={1} pose={stride(u * 3600)} face={faceAt(0, [[0, 'smile']])} /></g>}<Fig who="her" t={t} x={me.x + 26} y={me.y + 8} s={0.21} pose={u < 1 ? stride(u * 3600 + 80) : {}} face={faceAt(u, [[0, 'happy'], [0.7, 'smile'], [1, 'wistful', {smile: -0.1}]])} /></g>}
    {lift < 1 && <g transform={`translate(${120 * lift} ${900 * lift})`}><TopShoe x={330} y={1290} r={-6} from={{x: 430, y: 2050}} /><TopShoe x={pt.x + 10} y={pt.y + 112} r={12 * Math.cos(draw * 6.28)} from={{x: 760, y: 2050}} /></g>}</g></Cam>;
};
const Bub: React.FC<{x: number; y: number; r: number; c: string; q: number; s: number}> = ({x, y, r, c, q, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d={`M -84 -52 H 84 Q 104 -52 104 -32 V 26 Q 104 46 84 46 H ${q * 50 + 22} L ${q * 74} 82 L ${q * 50 - 22} 46 H -84 Q -104 46 -104 26 V -32 Q -104 -52 -84 -52 Z`} fill={c} /><path d="M -40 10 L -20 -14 L 0 10 L 20 -14 L 40 10" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>;
/** Bubbles with no text collide and come apart into stitches; she mutes the phone. */
export const Sofa: React.FC<{t: number}> = ({t}) => {
  const mute = sm(t, 14.12, 14.22);
  const hits = [[13.62, 470, 480], [13.95, 640, 420], [14.18, 540, 330]];
  const ph = {x: 566, y: 1140};
  const down = sm(t, 14.2, 14.42);
  return <Cam c={{x: 540, y: 940, z: 1.05 + 0.04 * sm(t, 13.1, 14.4)}}><g stroke={INK} strokeWidth={8} strokeLinejoin="round"><Flat t={t} light={0.45}><g><path d="M 60 860 Q 60 760 160 760 H 920 Q 1020 760 1020 860 V 1340 H 60 Z" fill="#4A6CA8" /><path d="M 540 780 V 1120" strokeWidth={6} /><rect x={140} y={1120} width={400} height={130} rx={34} fill="#6E8FC4" /><rect x={540} y={1120} width={400} height={130} rx={34} fill="#6E8FC4" /><path d="M 20 1000 Q 20 930 90 930 Q 160 930 160 1000 V 1360 H 20 Z M 920 1000 Q 920 930 990 930 Q 1060 930 1060 1000 V 1360 H 920 Z" fill="#3F5D94" /><rect x={90} y={1360} width={40} height={50} fill="#6B4238" /><rect x={950} y={1360} width={40} height={50} fill="#6B4238" /></g>
    <Fig who="her" t={t} x={540} y={1400} s={1.18} rimColor={P.cyan} pose={{seat: 1, seatH: 176, handL: {x: -8, y: -210}, handR: mixPt({x: 74, y: -238 + 10 * bell(t, 14.05, 14.2, 0.06)}, {x: 60, y: -176}, down), tilt: 4 - 3 * down}} gaze={{x: 0.1, y: lerp(0.9, -0.1, sm(t, 14.22, 14.4))}} face={faceAt(t, [[13.1, 'wistful', {smile: -0.12}], [13.7, 'insecure', {browKnit: 0.7}], [14.1, 'tired', {bags: 0, lid: 0.35, smile: -0.1}], [14.4, 'neutral', {browUp: 0.35, smile: 0.12}]])} /><Phone x={ph.x} y={ph.y + 40 * down} r={-6 + 70 * down} s={1.15} lit={1 - mute * 0.8} /></Flat></g>
    {hits.map(([a, x, y], i) => { const k = (t - a) / 0.42; const q = Math.min(1, Math.max(0, 1 + k)); if (k < -1) return null; if (k < 0) { const e = q * q; return <g key={i} opacity={Math.min(1, q * 3)}><Bub x={lerp(ph.x - 30, x - 92, e)} y={lerp(ph.y - 70, y, Math.sqrt(q))} r={-8 * q} c="#9FE6F8" q={1} s={lerp(0.25, 1, Math.sqrt(q))} /><Bub x={lerp(ph.x + 30, x + 92, e) + 60 * Math.sin(Math.PI * q)} y={lerp(ph.y - 70, y + 8, Math.sqrt(q))} r={9 * q} c="#FF9A6B" q={-1} s={lerp(0.25, 1, Math.sqrt(q))} /></g>; } if (k > 1.5) return null; return <g key={i} strokeLinecap="round" opacity={1 - Math.max(0, k - 0.7) / 0.8}>{N(16).map((j) => { const an = j * 0.393 + rnd(j); const R = (70 + 190 * rnd(j + i)) * Math.sqrt(Math.min(1.5, k)) + 40; return <g key={j} transform={`translate(${x + Math.cos(an) * R} ${y + Math.sin(an) * R * 0.8 + 130 * k * k}) rotate(${j * 40 + 160 * k})`}><path d="M -13 -13 L 13 13 M 13 -13 L -13 13" stroke={INK} strokeWidth={14} /><path d="M -13 -13 L 13 13 M 13 -13 L -13 13" stroke={j % 2 ? P.red : j % 3 ? P.cyan : P.orange} strokeWidth={7} /></g>; })}</g>; })}
    {mute > 0 && <g transform={`translate(${ph.x + 150} ${ph.y - 90}) scale(${mute * (1 + 0.3 * bell(t, 14.14, 14.32, 0.08))})`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"><circle r={50} fill={P.ivory} /><path d="M -22 14 Q -16 6 -16 -6 Q -16 -26 0 -26 Q 16 -26 16 -6 Q 16 6 22 14 Z M -6 22 h 12" fill={P.night} strokeWidth={5} /><path d="M -28 -28 L 28 28" stroke={P.red} strokeWidth={9} /></g>}</Cam>;
};
export {mixc};
