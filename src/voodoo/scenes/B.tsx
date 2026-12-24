import React from 'react';
import {Fig, INK, N, SERIF, Thread, Ticket, bell, beat, faceAt, groove, hb, lerp, mixPt, mixc, pulse, rnd, sm, stride} from '../kit';
import {P, T, w} from '../data/timeline';
import {Bedroom, Cam, Club, Flat, camAt} from '../set';

/* ------------------------------------------------------ she gets ready */
export const Vanity: React.FC<{t: number}> = ({t}) => {
  const up = sm(t, 14.68, 14.95) * (1 - sm(t, 15.28, 15.55));
  const on = t > 15.12;
  const y = 770 + 563 * 1.5;
  const h = (q: number) => mixPt({x: q * 88, y: -262}, {x: q * 128, y: -496}, up);
  return <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect width={1080} height={1920} fill="#1C3158" stroke="none" /><circle cx={540} cy={760} r={900} fill="url(#gA)" opacity={0.5} stroke="none" /><rect x={110} y={250} width={860} height={1010} rx={60} fill="#B5694F" /><rect x={158} y={298} width={764} height={914} rx={34} fill="#46628F" /><path d="M 190 1200 L 560 300 H 700 L 330 1200 Z" fill="#fff" opacity={0.09} stroke="none" />
    {N(12).map((i) => { const x = i < 6 ? 134 : 946; const yy = 340 + (i % 6) * 166; const f = sm(t, 14.42 + (i % 6) * 0.05, 14.55 + (i % 6) * 0.05); return <g key={i}><circle cx={x} cy={yy} r={76} fill="url(#gA)" opacity={0.8 * f} stroke="none" /><circle cx={x} cy={yy} r={21} fill={mixc('#8A6A5A', '#FFF3D0', f)} strokeWidth={6} /></g>; })}
    <clipPath id="vm"><rect x={158} y={298} width={764} height={914} rx={34} /></clipPath><g clipPath="url(#vm)"><Fig who={on ? 'her' : 'her0'} t={t} x={540} y={y} s={1.5} rimColor="#FFB860" wind={0.2} turn={lerp(-0.15, 0.2, sm(t, 14.9, 15.3))} gaze={{x: lerp(0.35, 0, sm(t, 14.6, 14.75)), y: lerp(0.95, 0, sm(t, 14.6, 14.75))}} pose={{handL: h(-1), handR: h(1), tilt: lerp(5, -5, sm(t, 14.8, 15.25))}} face={faceAt(t, [[14.42, 'neutral', {smile: 0}], [14.8, 'neutral', {smile: 0.08, browUp: 0.2}], [15.25, 'smile', {smile: 0.42}]])} />
      {!on && up > 0.05 && [-1, 1].map((q) => <g key={q} transform={`translate(${540 + h(q).x * 1.5} ${y + h(q).y * 1.5 + 40})`}><circle r={37} fill="none" stroke={INK} strokeWidth={19} /><circle r={37} fill="none" stroke={P.brass} strokeWidth={9} /></g>)}{on && [-1, 1].map((q) => N(5).map((i) => { const k = (t - 15.12) / 0.4; return k < 1 && <path key={`${q}${i}`} transform={`translate(${540 + q * 185} 880) rotate(${i * 72})`} d={`M 0 ${-60 - 40 * k} v ${-30 * (1 - k)}`} stroke={P.ivory} strokeWidth={8} strokeLinecap="round" />; }))}</g>
    <rect x={-20} y={1290} width={1120} height={660} fill="#8A5A48" /><path d="M -20 1326 H 1100" stroke="#D79A78" strokeWidth={8} /><g transform="translate(860 1240)"><rect x={-44} y={-60} width={88} height={114} rx={16} fill={P.cyan} /><rect x={-22} y={-96} width={44} height={38} fill={P.ivory} /></g><Ticket x={230} y={1322} r={-9} s={1.45} c={P.cyan} /><Ticket x={350} y={1336} r={5} s={1.45} /></g>;
};
/** Nobody opens it for her. One of the two tickets stays on the floor. */
export const Exit: React.FC<{t: number}> = ({t}) => {
  const open = sm(t, 15.9, 16.3);
  const go = sm(t, 16.0, 16.7);
  const x = lerp(462, 850, go); const y = lerp(1510, 1452, go); const s = lerp(1.14, 0.98, go);
  const f = Math.min(1, Math.max(0, (t - 15.95) / 0.6));
  return <Cam c={camAt(t, [[15.6, {x: 520, y: 950, z: 1.12}], [16.7, {x: 590, y: 960, z: 1.04}]])}><Flat t={t} open={open} light={0.6} beyond={<g><rect x={600} y={400} width={500} height={1100} fill="#28307A" stroke="none" /><circle cx={860} cy={800} r={520} fill="url(#gM)" stroke="none" />{N(12).map((i) => <circle key={i} cx={670 + 330 * rnd(i)} cy={520 + 620 * rnd(i + 9)} r={12 + 22 * rnd(i + 4)} fill={[P.cyan, P.orange, P.mag][i % 3]} opacity={0.55} stroke="none" />)}</g>}>
    <path d="M 660 1426 L 1000 1426 L 760 1900 L 120 1900 Z" fill={P.mag} stroke="none" opacity={0.3 * open} />
    <Fig who="her" t={t} x={x} y={y} s={s} shadow back={t > 16.22} turn={t > 16.22 ? 0 : 0.5} wind={0.7} gaze={{x: 0.8, y: -0.05}} rimColor={P.mag} pose={{...(go > 0 ? stride((x - 462) / s, 0.9) : {}), handR: t < 16.05 ? hb(lerp(706, 826, open), 990, x, y, s) : mixPt(hb(826, 990, x, y, s), {x: 88, y: -262}, sm(t, 16.05, 16.25)), handL: {x: -92, y: -286}, tilt: 2}} face={faceAt(t, [[15.6, 'smile', {smile: 0.4}], [16.1, 'smile', {smile: 0.7}]])} />
    {f <= 0 ? <Ticket x={x - 100 * s} y={y - 320 * s} r={-18} s={0.95} /> : <Ticket x={lerp(346, 318, f) + 46 * Math.sin(f * 9) * (1 - f)} y={lerp(1146, 1556, f * f)} r={lerp(-18, 12, f) + 40 * Math.sin(f * 8) * (1 - f)} s={0.95} />}<Ticket x={x - 96 * s} y={y - 330 * s} r={-36} s={0.95 * s} c={P.cyan} o={t < 16.22 ? 1 : 0} /></Flat></Cam>;
};
/* ------------------------------------------------------ he thinks he saw her */
const EY = {x: 540 + 42 * 1.6, y: 820};
export const Glass: React.FC<{t: number}> = ({t}) => {
  const c = camAt(t, [[16.6, {x: 540, y: 930, z: 1}], [17.12, {x: 540, y: 910, z: 1.06}], [17.72, {x: EY.x + 13, y: EY.y - 5, z: 11}]]);
  const sx = lerp(1180, 60, Math.min(1, Math.max(0, (t - 16.62) / 0.85)));
  return <Cam c={c}><Club t={t} lv={2.4} crowd={0} /><rect x={-300} y={-300} width={1700} height={2600} fill="#122050" opacity={0.42} />
    <g stroke={INK} strokeWidth={9}><rect x={-60} y={250} width={1200} height={1180} fill="#6FB6E8" fillOpacity={0.16} />{[330, 760].map((x) => <path key={x} d={`M ${x} 250 V 1430`} strokeWidth={14} />)}</g>
    <g opacity={0.95}><circle cx={sx} cy={800} r={430} fill="url(#gO)" opacity={0.95} stroke="none" /><Fig who="her" t={t} x={sx} y={1400} s={1.0} sx={-1} pose={stride((1180 - sx) * 1.0)} turn={0.5} filter="url(#night)" /></g>
    {N(5).map((i) => <path key={i} d={`M ${-100 + i * 270} 1430 L ${120 + i * 270} 250 h 60 L ${-20 + i * 270} 1430 Z`} fill="#fff" opacity={0.08} />)}
    <Fig who="him" t={t} x={540} y={820 + 563 * 1.6} s={1.6} shades={1 - sm(t, 16.92, 17.2)} rimColor={P.mag} dir={1} turn={0} gaze={{x: lerp(0.9, 0, sm(t, 16.7, 17.35)), y: 0}} pose={{handR: mixPt({x: 86, y: -262}, {x: 118, y: -520}, bell(t, 16.85, 17.3, 0.12)), tilt: 2}} face={faceAt(t, [[16.6, 'smile', {smile: 0.4}], [16.95, 'neutral', {wide: 0.6, browUp: 0.7}], [17.3, 'surprise', {mouthO: 0, wide: 1, browUp: 0.6}]])} /></Cam>;
};
/** Three red dots, held in his pupil until the voice changes. */
export const Pupil: React.FC<{t: number}> = ({t}) => {
  const grow = sm(t, 18.16, 18.4);
  const R = lerp(200, 1500, grow * grow) * (1 + 0.02 * Math.sin(t * 9));
  const z = 1 + 0.12 * sm(t, 17.5, 18.4);
  return <g><rect width={1080} height={1920} fill="#FFF8EF" /><path d="M 1080 0 V 1920 H 760 Q 940 900 700 0 Z" fill="#F1C8D8" opacity={0.6} /><g transform={`translate(540 850) scale(${z})`}><ellipse rx={470} ry={600} fill={INK} /><ellipse rx={436} ry={562} fill="#14233A" />{N(64).map((i) => { const a = (i / 64) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a) * 215} ${Math.sin(a) * 235} L ${Math.cos(a) * (330 + 70 * rnd(i))} ${Math.sin(a) * (430 + 90 * rnd(i))}`} stroke={i % 3 ? '#4E93B8' : '#8FD3F0'} strokeWidth={9} strokeLinecap="round" opacity={0.75} />; })}<ellipse rx={300} ry={370} fill="none" stroke="#0C1830" strokeWidth={8} opacity={0.6} /><ellipse cx={-230} cy={-330} rx={74} ry={96} fill="#fff" /><ellipse cx={220} cy={330} rx={34} ry={44} fill="#fff" opacity={0.6} /><path d="M 210 -340 Q 330 -190 330 -20" stroke={P.mag} strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.65} /><circle r={R / z} fill="#070A18" />
    {[0, 1, 2].map((i) => { const k = sm(t, [17.72, 17.92, 18.1][i], [17.82, 18.02, 18.2][i]); return k > 0 && <g key={i} transform={`translate(${(i - 1) * 104} ${-9 * pulse(t)}) scale(${k * (1 + 0.35 * bell(t, [17.72, 17.92, 18.1][i], [17.92, 18.12, 18.3][i], 0.08))})`}><circle r={78} fill="url(#gR)" /><circle r={25} fill={P.red} /><circle cx={-8} cy={-9} r={7} fill="#fff" opacity={0.9} /></g>; })}</g></g>;
};
/* ------------------------------------------------------ the voice changes */
const lv = (t: number) => sm(t, 18.39, 18.55) + sm(t, 18.89, 19.05) + sm(t, 19.39, 19.55);
const spin = (t: number, a: number, b: number) => { const k = sm(t, a, b); const th = k * Math.PI * 2; const c = Math.cos(th); return {sx: Math.max(0.36, Math.abs(c)), back: c < 0, on: k > 0 && k < 1, turn: Math.sin(th)}; };
export const Dancer: React.FC<{t: number; x: number; y: number; s: number; sp?: ReturnType<typeof spin>; red?: number; face: ReturnType<typeof faceAt>; mirror?: boolean; handR?: {x: number; y: number}; handL?: {x: number; y: number}; gaze?: {x: number; y: number}; turn?: number; wind?: number; close?: number}> = ({t, x, y, s, sp, red = 0, face, mirror, handR, handL, gaze, turn, wind = 0.6, close}) => { const g = groove(t, 1, mirror ? 2 : 0); return <Fig who="her" t={t} x={x + g.dx * s} y={y} s={s} sx={sp?.on ? sp.sx : 1} back={sp?.on && sp.back} shadow turn={sp?.on ? sp.turn * 0.8 : turn ?? g.turn} red={red} wind={wind + (sp?.on ? 1.2 : 0)} rimColor={P.cyan} gaze={gaze ?? {x: g.turn, y: -0.05}} pose={{...g.pose, ...(handR ? {handR: {x: handR.x - g.dx, y: handR.y}} : {}), ...(handL ? {handL: {x: handL.x - g.dx, y: handL.y}} : {})}} face={face} close={close} />; };
const Pals: React.FC<{t: number; x1: number; x2: number}> = ({t, x1, x2}) => <>{([['ami', x1, 0], ['ami2', x2, 2]] as const).map(([q, x, ph]) => { const g = groove(t, 0.8, ph, 0.9); return <Fig key={q} who={q} t={t} x={x + g.dx} y={1440} s={1.0} shadow pose={g.pose} turn={x < 540 ? 0.35 : -0.35} gaze={{x: x < 540 ? 0.7 : -0.7, y: 0}} face={faceAt(0, [[0, 'happy']])} />; })}</>;
export const Drop: React.FC<{t: number}> = ({t}) => {
  const l = lv(t);
  const c = camAt(t, [[18.38, {x: 540, y: 1080, z: 1.3}], [19.5, {x: 540, y: 950, z: 1.04}], [21.5, {x: 550, y: 960, z: 1}]]);
  const disc = sm(t, 18.37, 18.62);
  const sp = spin(t, 20.4, 20.95);
  return <Cam c={c}><Club t={t} lv={l} crowd={l > 1 ? 1 : 0.0} sh={-26 * Math.sin((beat(t) * Math.PI) / 4)}>
    <ellipse cx={560} cy={1500} rx={520 * disc} ry={150 * disc} fill="#FFF3DE" opacity={0.42 - 0.2 * Math.min(1, l / 3)} /><path d={`M 520 200 H 640 L ${560 + 520 * disc} 1500 H ${560 - 520 * disc} Z`} fill="url(#bO)" opacity={0.55 * disc} />
    <Pals t={t} x1={226} x2={880} />
    <Dancer t={t} x={520} y={1520} s={1.16} sp={sp} face={faceAt(t, [[18.4, 'neutral', {smile: 0.3, lid: 0.25}], [19.3, 'smile', {smile: 0.6}], [21, 'smile', {smile: 0.8}]])} />
    <rect x={-400} y={-300} width={1900} height={2600} fill="#080C22" opacity={0.62 * (1 - Math.min(1, l / 2.2)) * (t < 19.6 ? 1 : 0)} /></Club></Cam>;
};
/** Bent by the step, with one echo. */
export const Janguear: React.FC<{t: number}> = ({t}) => { const a = w(5, 11); const k = sm(t, a - 0.06, a + 0.2); const o = k * (1 - sm(t, 22.2, 22.38)); if (o <= 0) return null; const sw = Math.sin((beat(t) * Math.PI) / 2); const d = (dy: number) => `M 96 ${520 + dy + 40 * sw} Q ${520 + 70 * sw} ${lerp(500, 300, k) + dy} 930 ${520 + dy - 40 * sw}`; const e = sm(t, a + 0.18, a + 0.5); return <g opacity={o} fontFamily={SERIF} fontWeight={900} fontSize={148} textAnchor="middle"><path id="jg" d={d(0)} fill="none" /><path id="jg2" d={d(-88 * e)} fill="none" /><text fill="none" stroke={P.red} strokeWidth={5} opacity={e * 0.85}><textPath href="#jg2" startOffset="50%">JANGUEAR</textPath></text><text fill={P.ivory} stroke={INK} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round"><textPath href="#jg" startOffset="50%">JANGUEAR</textPath></text></g>; };
/** His glasses, in his hand: what the lens lets him believe. */
export const Lens: React.FC<{t: number}> = ({t}) => { const r = sm(t, 21.65, 22.4); const sc = {x: 540, y: 1000, z: 0.86}; const L = 'M 250 470 H 830 Q 1010 470 1010 660 V 1010 Q 1010 1290 760 1290 H 320 Q 70 1290 70 1010 V 660 Q 70 470 250 470 Z'; const hx = lerp(1180, 770, r); const hy = lerp(980, 1010, r); return <g><g filter="url(#b8)"><Club t={t} lv={2.2} crowd={1} /></g><rect width={1080} height={1920} fill={P.deep} opacity={0.5} /><g transform={`translate(540 900) rotate(${-5 + 1.5 * Math.sin(t * 2.2)}) scale(${1 + 0.05 * sm(t, 21.5, 22.4)}) translate(-540 -900)`}>
  <path d="M 1010 700 Q 1100 640 1200 700" stroke={INK} strokeWidth={56} fill="none" /><path d="M 70 640 L -120 560" stroke={INK} strokeWidth={56} /><clipPath id="ln"><path d={L} /></clipPath><g clipPath="url(#ln)"><Cam c={sc} cy={900}><Club t={t} lv={3} crowd={0}><Dancer t={t} x={440} y={1500} s={1.1} turn={-0.3} gaze={{x: -0.6, y: 0}} face={faceAt(0, [[0, 'smile', {smile: 0.7}]])} /></Club></Cam>
    <g strokeLinecap="round" fill="none"><path d={`M 1240 ${hy + 160} Q ${hx + 190} ${hy + 110} ${hx} ${hy}`} stroke="#FFC4E4" strokeWidth={50} />{[-24, -4, 18].map((q) => <path key={q} d={`M ${hx} ${hy} l -52 ${q}`} stroke="#FFC4E4" strokeWidth={31} />)}<path d={`M 1240 ${hy + 160} Q ${hx + 190} ${hy + 110} ${hx} ${hy}`} stroke={INK} strokeWidth={34} />{[-24, -4, 18].map((q) => <path key={q} d={`M ${hx} ${hy} l -52 ${q}`} stroke={INK} strokeWidth={17} />)}</g>
    <rect y={400} width={1080} height={1000} fill="#2F8BE8" opacity={0.34} /><path d="M 160 1290 L 470 470 H 610 L 300 1290 Z" fill="#fff" opacity={0.2} /></g><path d={L} fill="none" stroke={INK} strokeWidth={48} /><path d={L} fill="none" stroke="#3B5CA8" strokeWidth={15} /></g>
  <g strokeLinecap="round" fill="none"><path d="M -40 1700 Q 60 1500 130 1330" stroke={INK} strokeWidth={62} /><path d="M 130 1330 Q 170 1270 250 1290 M 120 1350 Q 190 1350 262 1340" stroke={INK} strokeWidth={48} /><path d="M -30 1660 Q 66 1470 128 1330" stroke="#4A5E8C" strokeWidth={8} /></g></g>; };
/* ------------------------------------------------------ what he writes, what he imagines */
export const Message: React.FC<{t: number}> = ({t}) => {
  const c = camAt(t, [[22.39, {x: 540, y: 300, z: 1.1}], [23.1, {x: 540, y: 960, z: 1}], [26.4, {x: 540, y: 965, z: 1.06}]]);
  const type = t < 23.75 ? sm(t, 23.05, 23.6) : t < 24.05 ? 1 - sm(t, 23.78, 24.02) : t < 24.7 ? 0.7 * sm(t, 24.08, 24.5) : 0.7 * (1 - sm(t, 24.72, 25.0));
  const off = sm(t, 25.12, 25.28);
  const inkK = sm(t, 23.25, 23.7) * (1 - sm(t, 25.06, 25.28));
  const yell = (a: number) => 0.5 + 0.5 * Math.sin(t * 9 + a);
  const blob = N(18).map((i) => { const a = (i / 18) * Math.PI * 2; const r = 1 + 0.07 * Math.sin(i * 2.4 + t * 3) + 0.04 * Math.sin(i * 5 + t * 5); return [540 + Math.cos(a) * 410 * r, 470 + Math.sin(a) * 262 * r]; });
  const bd = `M ${blob.map((q, i) => { const n = blob[(i + 1) % 18]; return `${i ? '' : `${(q[0] + n[0]) / 2} ${(q[1] + n[1]) / 2} `}Q ${n[0]} ${n[1]} ${(n[0] + blob[(i + 2) % 18][0]) / 2} ${(n[1] + blob[(i + 2) % 18][1]) / 2}`; }).join(' ')} Z`;
  const thumb = {x: lerp(610, 660, yell(2)), y: 1270 + 26 * Math.sin(t * 17) * (type > 0.02 && type < 0.98 ? 1 : 0.1)};
  const lock = bell(t, 25.02, 25.24, 0.08);
  const face = <Fig who="him" t={t} x={540} y={1050 + 563 * 1.16} s={1.16} rim={0.35} gaze={{x: lerp(0, 0.5, sm(t, 26.0, 26.2)), y: 0.1}} pose={{tilt: 3}} close={bell(t, 25.75, 25.95, 0.08)} face={faceAt(t, [[25.1, 'insecure', {smile: -0.2}], [26.2, 'sad', {smile: -0.25, wet: 0.7}]])} />;
  return <g><g filter="url(#b8)"><Club t={t} lv={2.2} crowd={1} /></g><rect width={1080} height={1920} fill={P.deep} opacity={0.6} /><Cam c={c}>
    <Thread w={13} glow d={`M ${620 + 20 * Math.sin(t * 2)} -500 C 820 -100 160 200 ${200 + 20 * Math.sin(t * 1.7)} 640 S 40 1180 206 1330`} />
    {inkK > 0 && <g transform={`translate(540 ${lerp(980, 470, inkK)}) scale(${inkK}) translate(-540 -470)`}><path d={bd} fill="#CFC4F2" stroke={INK} strokeWidth={10} /><circle cx={480} cy={748} r={26} fill="#CFC4F2" stroke={INK} strokeWidth={8} /><circle cx={512} cy={800} r={15} fill="#CFC4F2" stroke={INK} strokeWidth={7} /><clipPath id="bb"><path d={bd} /></clipPath><g clipPath="url(#bb)"><Fig who="her" t={t} x={350} y={850} s={0.82} turn={0.5} filter="url(#ink)" pose={{handR: {x: lerp(100, 150, yell(0)), y: lerp(-300, -420, yell(0))}, handL: {x: -110, y: -330}, lean: 4 * yell(0), tilt: 6 * yell(0)}} /><Fig who="him" t={t} x={730} y={850} s={0.82} turn={-0.5} filter="url(#ink)" pose={{handL: {x: -lerp(150, 100, yell(0)), y: lerp(-420, -300, yell(0))}, handR: {x: 110, y: -340}, lean: -4 * (1 - yell(0)), tilt: -6 * (1 - yell(0))}} />{N(3).map((i) => <path key={i} d={`M ${540 + (i - 1) * 32} ${300 + 12 * yell(i)} l ${(i - 1) * 12 + 8} 30 l -16 6 l ${(i - 1) * 12 + 6} 34`} stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" />)}</g></g>}
    <g transform="rotate(-3 540 1070)"><circle cx={540} cy={1050} r={620} fill="url(#gC)" opacity={0.36 * (1 - off)} /><rect x={296} y={760} width={488} height={660} rx={54} fill="#0A1226" stroke={INK} strokeWidth={12} /><rect x={318} y={784} width={444} height={612} rx={36} fill={mixc('#25407A', '#080D1E', off)} /><clipPath id="ps"><rect x={318} y={784} width={444} height={612} rx={36} /></clipPath><g clipPath="url(#ps)"><g opacity={1 - off}><rect x={318} y={784} width={444} height={72} fill="#34559A" /><circle cx={366} cy={820} r={22} fill={P.orange} /><rect x={402} y={810} width={130} height={18} rx={9} fill="#BFD6FF" /><rect x={344} y={890} width={190} height={62} rx={24} fill="#5877B4" /><rect x={342} y={1010} width={330} height={112} rx={28} fill={P.ivory} stroke={INK} strokeWidth={5} />{type > 0 && <rect x={364} y={1036} width={Math.min(1, type * 1.6) * 272} height={20} rx={10} fill="#34559A" />}{type > 0.625 && <rect x={364} y={1074} width={(type - 0.625) / 0.375 * 180} height={20} rx={10} fill="#34559A" />}<circle cx={716} cy={1066} r={32} fill={P.cyan} stroke={INK} strokeWidth={5} /><path d="M 704 1052 L 732 1066 L 704 1080 Z" fill={INK} />{N(3).map((r) => N(8 - r).map((i) => <rect key={`${r}${i}`} x={334 + r * 26 + i * 53} y={1160 + r * 72} width={44} height={56} rx={9} fill="#5877B4" />))}</g>
      {off > 0 && <g opacity={0.72 * off}>{face}</g>}<path d="M 640 784 H 762 V 960 L 520 1396 H 420 Z" fill="#fff" opacity={0.1} /></g></g>
    <g strokeLinecap="round" fill="none"><path d="M 110 1980 Q 130 1560 206 1330" stroke={INK} strokeWidth={58} /><path d="M 206 1340 Q 236 1240 300 1200 M 210 1350 Q 262 1300 306 1290" stroke={INK} strokeWidth={46} /><path d="M 104 1940 Q 124 1560 196 1340" stroke="#4A5E8C" strokeWidth={8} /><path d={`M 1000 1990 Q 960 1600 850 1400 Q 780 1290 ${lerp(thumb.x, 790, off)} ${lerp(thumb.y, 1000, off) + 20 * lock}`} stroke={INK} strokeWidth={56} /><path d="M 992 1950 Q 950 1600 842 1408" stroke="#4A5E8C" strokeWidth={8} />{N(4).map((i) => <g key={i}><path d={`M ${152 + i * 4} ${1452 - i * 26} l 72 ${16}`} stroke={INK} strokeWidth={21} /><path d={`M ${152 + i * 4} ${1452 - i * 26} l 72 ${16}`} stroke={P.red} strokeWidth={13} /></g>)}</g></Cam></g>;
};
/* ------------------------------------------------------ the same turn, from her side */
export const Hers: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 26.39, 30.4);
  const sh = lerp(120, -120, k);
  const reach = sm(t, 26.4, 26.85);
  const joined = sm(t, 27.3, 27.8);
  const g = groove(t, 1, 2);
  const X = 610; const Y = 1520; const s = 1.16;
  const ag = groove(t, 0.7, 2, 0.4);
  const A = {x: 236 + ag.dx, y: 1476, s: 1.04};
  const top = {x: lerp(X - 96, 396, joined) + 8 * Math.sin(t * 6), y: lerp(1270, 1140, joined) + 10 * Math.cos(t * 6) * joined}; // shoulder first, then hands up together
  const sp = spin(t, 28.4, 28.98);
  const c = {x: 540, y: 955, z: lerp(1.1, 1.0, sm(t, 26.4, 27.6)), r: lerp(1.6, -1.6, k)};
  return <Cam c={c}><Club t={t} lv={3} crowd={1} sh={sh}>
    {(() => { const e = groove(t, 0.8, 0, 1); return <Fig who="ami2" t={t} x={930 + sh * 0.3 + e.dx} y={1440} s={0.96} shadow pose={e.pose} turn={-0.35} gaze={{x: -0.7, y: 0}} face={faceAt(0, [[0, 'happy']])} />; })()}
    <Dancer t={t} x={X} y={Y} s={s} mirror sp={sp} red={sm(t, 26.9, 28.2)} handL={joined > 0 ? mixPt({x: g.pose.handL!.x, y: g.pose.handL!.y}, hb(top.x, top.y, X, Y, s), joined) : undefined} turn={t < 28.3 ? lerp(-0.1, -0.55, sm(t, 26.7, 27.0)) : undefined} gaze={t < 28.3 ? {x: lerp(0, -0.9, sm(t, 26.55, 26.75)), y: 0} : {x: g.turn * 0.6, y: lerp(0, -0.8, sm(t, 29.1, 29.5))}} face={faceAt(t, [[26.4, 'neutral', {smile: 0.2, browUp: 0.3}], [26.75, 'surprise', {mouthO: 0, smile: 0.25, wide: 0.6}], [27.25, 'happy'], [29.0, 'happy'], [29.6, 'smile', {smile: 0.95, browUp: 0.4}], [30.4, 'happy']])} />
    <Fig who="ami" t={t} x={A.x} y={A.y} s={A.s} shadow turn={0.5} gaze={{x: 0.8, y: 0}} pose={{...ag.pose, handR: mixPt({x: 90, y: -280}, hb(top.x, top.y, A.x, A.y, A.s), reach)}} face={faceAt(t, [[26.4, 'smile'], [27.1, 'happy']])} /></Club></Cam>;
};
/* ------------------------------------------------------ the night does not come back */
export const Bed: React.FC<{t: number}> = ({t}) => {
  const down = bell(t, 30.55, 31.2, 0.28);
  const got = t > 30.95;
  const X = 420; const Y = 1120; const s = 1.12;
  const fl = {x: 580, y: 1130};
  const hand = mixPt({x: 90, y: -262}, hb(fl.x - 8, fl.y - 20, X, Y, s), down);
  const hold = mixPt(hand, {x: 62, y: -330}, sm(t, 31.2, 31.6));
  const c = camAt(t, [[30.4, {x: 430, y: 700, z: 1.2}], [31.8, {x: 440, y: 690, z: 1.32}]]);
  return <Cam c={c}><Bedroom t={t} mirror={<g><rect x={548} y={218} width={364} height={640} fill="#1B2A50" /><circle cx={700} cy={420} r={300} fill="url(#gC)" opacity={0.25} stroke="none" /></g>}>{!got && <Ticket x={fl.x} y={fl.y} r={12} s={1.05} />}
    <Fig who="him" t={t} x={X} y={Y} s={s} shadow turn={lerp(0.45, 0.25, sm(t, 31.2, 31.6))} gaze={{x: 0.6, y: 0.9}} pose={{seat: down, seatH: 96, handR: hold, handL: {x: lerp(-88, -96, down), y: lerp(-262, -200, down)}, lean: 13 * down, tilt: 5}} face={faceAt(t, [[30.4, 'wistful', {smile: -0.1}], [31.4, 'sad', {smile: -0.25}]])} close={bell(t, 31.45, 31.7, 0.08)} />
    {got && <Ticket x={X + hold.x * s + 12} y={Y + hold.y * s - 24} r={lerp(12, -10, sm(t, 31.0, 31.5))} s={1.05} />}</Bedroom></Cam>;
};
/** The corridor: at every echo one light goes back, the door stays shut. */
export const Hallway: React.FC<{t: number}> = ({t}) => {
  const z = (q: number) => 1 / q;
  const L = (x: number, y: number, d: number) => ({x: 540 + (x - 540) * z(d), y: 860 + (y - 860) * z(d)});
  const pts = (a: {x: number; y: number}[]) => a.map((q) => `${q.x},${q.y}`).join(' ');
  const off = [31.9, 32.4, 32.65, 32.9];
  const tw = (t - 31.75);
  const cam = {x: 540, y: 930, z: 1 + 0.05 * sm(t, 31.7, 33)};
  const p0 = L(420, 1690, 4.6);
  return <Cam c={cam}><g stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={-100} y={-100} width={1300} height={2200} fill="#182A54" stroke="none" /><polygon points={pts([L(-300, 1690, 0.8), L(-300, 1690, 4.6), L(1380, 1690, 4.6), L(1380, 1690, 0.8)])} fill="#54363F" /><polygon points={pts([L(-300, -300, 0.8), L(-300, -300, 4.6), L(1380, -300, 4.6), L(1380, -300, 0.8)])} fill="#13214A" /><polygon points={pts([L(-300, -300, 4.6), L(1380, -300, 4.6), L(1380, 1690, 4.6), L(-300, 1690, 4.6)])} fill="#26437A" />
    {[1.0, 1.45, 2.1, 3.0].map((d) => <g key={d}><path d={`M ${L(-300, -300, d).x} ${L(-300, -300, d).y} V ${L(-300, 1690, d).y} M ${L(1380, -300, d).x} ${L(1380, -300, d).y} V ${L(1380, 1690, d).y}`} opacity={0.6} /></g>)}
    {[1.12, 1.6, 2.3, 3.4].map((d, i) => { const o = 1 - sm(t, off[i], off[i] + 0.12); const a = L(540, -300, d); return <g key={d}><polygon points={pts([L(120, 1690, d * 1.12), L(960, 1690, d * 1.12), L(1010, 1690, d * 0.92), L(70, 1690, d * 0.92)])} fill="#FFC98A" stroke="none" opacity={0.36 * o} /><path d={`M ${a.x - 80 * z(d)} ${a.y} L ${L(60, 1690, d).x} ${L(60, 1690, d).y} H ${L(1020, 1690, d).x} L ${a.x + 80 * z(d)} ${a.y} Z`} fill="#FFC98A" stroke="none" opacity={0.13 * o} /><rect x={a.x - 130 * z(d)} y={a.y} width={260 * z(d)} height={40 * z(d)} fill={mixc('#33457A', '#FFF3DE', o)} /></g>; })}
    {(() => { const a = L(120, 40, 4.6); const b = L(960, 1690, 4.6); return <g><circle cx={540} cy={930} r={330} fill="url(#gM)" stroke="none" opacity={0.4 + 0.2 * pulse(t)} /><rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill="#B5694F" /><rect x={a.x + 24} y={a.y + 26} width={b.x - a.x - 48} height={130} fill="#9A543F" strokeWidth={5} /><rect x={a.x + 24} y={a.y + 184} width={b.x - a.x - 48} height={140} fill="#9A543F" strokeWidth={5} /><circle cx={b.x - 26} cy={a.y + 172} r={9} fill={P.brass} strokeWidth={5} /><rect x={a.x} y={b.y - 7} width={b.x - a.x} height={8} fill={P.mag} stroke="none" /></g>; })()}
    <g transform={`translate(0 0)`}><Fig who="him" t={t} x={318} y={1700} s={1.2} back rimColor="#FFB860" rim={0.8 * (1 - sm(t, 31.9, 32.9))} pose={{handR: mixPt({x: 90, y: -262}, {x: 134, y: -350}, sm(t, 31.9, 32.5)), handL: {x: -88, y: -262}, tilt: 3 * sm(tw, 0.8, 1.2)}} shadow /></g></g>
    <Thread w={9} glow d={`M ${318 + lerp(90, 134, sm(t, 31.9, 32.5)) * 1.2} ${1700 - lerp(262, 350, sm(t, 31.9, 32.5)) * 1.2} C 620 1420 ${600 + 20 * Math.sin(t * 3)} 1200 ${p0.x + 26} ${p0.y}`} /></Cam>;
};
/** He winds the thread to undo it. Then he understands, and lets go. */
export const Finger: React.FC<{t: number}> = ({t}) => {
  const wind = sm(t, 32.95, 33.6) * 5;
  const rel = sm(t, 33.82, 34.25);
  const ten = sm(t, 33.3, 33.7) * (1 - rel);
  const Hx = 600; const Hy = 1075 + 16 * ten;
  return <g><g filter="url(#b3)"><Cam c={{x: 420, y: 560, z: 1.6}}><Bedroom t={t} mirror={<rect x={548} y={218} width={364} height={640} fill="#1B2A50" />} /></Cam></g><rect width={1080} height={1920} fill={P.night} opacity={0.4} />
    <Fig who="him" t={t} x={520} y={650 + 563 * 1.62} s={1.62} gaze={{x: 0.2, y: lerp(0.95, 0.35, sm(t, 33.85, 34.1))}} pose={{tilt: lerp(5, 2, rel), bob: 8 * bell(t, 33.8, 34.3, 0.2), handR: {x: 84, y: -262}, handL: {x: -84, y: -262}}} close={bell(t, 33.7, 33.95, 0.1)} face={faceAt(t, [[33, 'insecure', {smile: -0.15, browKnit: 1}], [33.65, 'insecure', {smile: -0.25, browKnit: 1, wet: 0.5}], [34.05, 'wistful', {smile: -0.05, wet: 0.8, browIn: 0.8}], [34.4, 'wistful', {smile: 0.08, wet: 0.8}]])} />
    <g strokeLinecap="round" strokeLinejoin="round" fill="none" style={{filter: 'drop-shadow(4px 0 0 #7F9BD0) drop-shadow(-4px 0 0 #7F9BD0) drop-shadow(0 -4px 0 #7F9BD0)'}}><path d={`M 1130 1800 Q 980 1560 ${Hx + 150} ${Hy + 170}`} stroke={INK} strokeWidth={76} /><path d={`M 1110 1750 Q 970 1540 ${Hx + 140} ${Hy + 160}`} stroke="#4A5E8C" strokeWidth={9} />
      <path d={`M ${Hx + 60} ${Hy + 90} Q ${Hx + 170} ${Hy + 60} ${Hx + 190} ${Hy + 190} Q ${Hx + 120} ${Hy + 280} ${Hx + 50} ${Hy + 210} Z`} fill={INK} stroke={INK} strokeWidth={34} /><path d={`M ${Hx + 90} ${Hy + 120} L ${Hx + 6} ${Hy - 190 - 14 * rel}`} stroke={INK} strokeWidth={66} /><path d={`M ${Hx + 74} ${Hy + 80} L ${Hx - 6} ${Hy - 190}`} stroke="#4A5E8C" strokeWidth={9} /><path d={`M ${Hx + 60} ${Hy + 190} Q ${Hx - 40} ${Hy + 170 + 30 * rel} ${Hx - 60 - 30 * rel} ${Hy + 80 + 60 * rel}`} stroke={INK} strokeWidth={54} />{[0, 1].map((i) => <path key={i} d={`M ${Hx + 100 + i * 34} ${Hy + 250} q -60 10 -80 -30`} stroke="#4A5E8C" strokeWidth={8} />)}</g>
    <Thread w={13} glow d={`M -60 ${1500 + 60 * rel} Q ${260} ${lerp(lerp(1330, 1110, ten), 1620, rel)} ${lerp(Hx + 20, 360, rel)} ${lerp(Hy - 20, 1500, rel)}`} />
    {N(5).map((i) => { const k = Math.min(1, Math.max(0, wind - i)); if (k <= 0) return null; const yy = Hy - 110 + i * 30; const dy = rel * rel * (330 - i * 30); return <g key={i} transform={`translate(${-250 * rel} ${dy}) rotate(${rel * (i % 2 ? 30 : -24)} ${Hx + 30} ${yy})`}><path d={`M ${Hx - 24 + i * 8 - 40 * rel} ${yy + 8} q ${36 * k + 20 * rel} ${22 + 20 * rel} ${84 * k + 60 * rel} -10`} stroke={INK} strokeWidth={24} strokeLinecap="round" fill="none" /><path d={`M ${Hx - 24 + i * 8 - 40 * rel} ${yy + 8} q ${36 * k + 20 * rel} ${22 + 20 * rel} ${84 * k + 60 * rel} -10`} stroke={P.red} strokeWidth={15} strokeLinecap="round" fill="none" /></g>; })}
    <Ticket x={210} y={1290} r={-14} s={1.5} o={1} /></g>;
};
export const Under: React.FC<{t: number}> = ({t}) => { const k = sm(t, 34.36, 34.95); const d = 'M -60 1500 C 200 1420 300 1330 470 1300 S 620 1150 560 1010 L 548 975'; return <Cam c={camAt(t, [[34.36, {x: 540, y: 1010, z: 1.02}], [35.05, {x: 548, y: 975, z: 1.9}]])}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-300} y={-400} width={1700} height={1400} fill="#B5694F" /><rect x={40} y={-400} width={430} height={1130} rx={16} fill="#9A543F" /><rect x={610} y={-400} width={430} height={1130} rx={16} fill="#9A543F" /><path d="M -300 860 H 1400" stroke="#E89A78" strokeWidth={9} /><rect x={-300} y={952} width={1700} height={46} fill="#FF9AD0" /><rect x={-300} y={952} width={1700} height={46} fill={P.cyan} opacity={0.6 * pulse(t, 4)} stroke="none" /><rect x={-300} y={998} width={1700} height={1300} fill="#5A3A3E" />{N(7).map((i) => <path key={i} d={`M ${540 + (i - 3) * 260} 998 L ${540 + (i - 3) * 720} 2300`} stroke="#3B2530" strokeWidth={7} />)}<path d="M -300 998 H 1400 L 1700 1700 H -600 Z" fill="url(#bM)" stroke="none" opacity={0.75} /></g><Ticket x={250} y={1240} r={14} s={1.5} /><Thread w={13} glow draw={Math.max(0.02, k)} d={d} /></Cam>; };
/* ------------------------------------------------------ sewing the night into a card */
export const Sew: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 35.0, 35.95);
  const g = groove(t, 0.7, 0, 0.5);
  const sp = spin(t, 35.4, 35.95);
  const per = 4 * 860; const X0 = 110; const Y0 = 560; const q = k * per; const seg = Math.min(3, Math.floor(q / 860)); const r = q - seg * 860;
  const n = [[X0 + r, Y0], [X0 + 860, Y0 + r], [X0 + 860 - r, Y0 + 860], [X0, Y0 + 860 - r]][seg];
  return <g><Club t={t} lv={3} crowd={1}><Fig who="ami" t={t} x={220 + g.dx} y={1340} s={0.7} pose={groove(t, 0.8, 0, 1).pose} turn={0.3} face={faceAt(0, [[0, 'happy']])} shadow /><Fig who="ami2" t={t} x={880 + g.dx} y={1340} s={0.7} pose={groove(t, 0.8, 0, 1).pose} turn={-0.3} face={faceAt(0, [[0, 'happy']])} shadow />
    <Dancer t={t} x={520} y={1390} s={0.86} sp={sp} red={1} face={faceAt(0, [[0, 'happy']])} /></Club>
    {t < 36.2 && <g opacity={1 - sm(t, 36.05, 36.2)}><path d={`M ${X0} ${Y0} h 860 v 860 h -860 Z`} pathLength={860 * 4} fill="none" stroke={INK} strokeWidth={20} strokeDasharray={`${q} 9999`} /><path d={`M ${X0} ${Y0} h 860 v 860 h -860 Z`} pathLength={860 * 4} fill="none" stroke={P.red} strokeWidth={12} strokeDasharray={N(Math.ceil(q / 43)).map(() => '28 15').join(' ') + ' 0 9999'} strokeLinecap="butt" />{k < 1 && <g transform={`translate(${n[0]} ${n[1]}) rotate(${seg * 90 + 12 * Math.sin(t * 40)})`}><path d="M -10 -7 L 92 0 L -10 7 Z" fill="#E9F1FA" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>}</g>}</g>;
};
