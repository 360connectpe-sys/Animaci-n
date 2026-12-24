import React from 'react';
import {Img, staticFile} from 'remotion';
import {Button, INK, N, SANS, Smoke, Thread, bell, lerp, mixc, rnd, sm} from './kit';
import {BAR, COVER, DURATION, P, T, WIN} from './data/timeline';
import {Dolls} from './set';
import {BUTTON_AT, Room, roomSleeve} from './scenes/A';
/** Real time on the bar; the first quarter second winds the button back from the end of the previous loop. */
export const px = (t: number) => lerp(BAR.x0, BAR.x1, t / DURATION) + (BAR.x1 - BAR.x0) * (1 - sm(t, 0, 0.3)) * (t < 0.3 ? 1 : 0);
export const winRect = (t: number) => { if (t < T.fold) { const k = sm(t, T.open, 6.98); return {x: lerp(WIN.x, 0, k), y: lerp(WIN.y, 0, k), w: lerp(WIN.s, 1080, k), h: lerp(WIN.s, 1920, k), r: lerp(WIN.r, 0, k), k}; } const k = 1 - sm(t, T.fold, 36.72); return {x: lerp(WIN.x, 0, k), y: lerp(WIN.y, 0, k), w: lerp(WIN.s, 1080, k), h: lerp(WIN.s, 1920, k), r: lerp(WIN.r, 0, k), k}; };
export const Backdrop: React.FC<{t: number}> = ({t}) => <g><rect width={1080} height={1920} fill={P.night} /><circle cx={120} cy={180} r={820} fill="url(#gB)" opacity={0.34} /><circle cx={1010} cy={1180} r={760} fill="url(#gC)" opacity={0.17 + 0.03 * Math.sin(t)} /><circle cx={240} cy={1780} r={640} fill="url(#gR)" opacity={0.2} />
  {/* paper fibres and wax shine */}
  <g stroke={P.smoke} strokeLinecap="round" fill="none">{N(60).map((i) => <path key={i} d={`M ${rnd(i) * 1080} ${rnd(i + 70) * 1920} q ${20 * (rnd(i + 5) - 0.5)} ${14 * rnd(i + 9)} ${46 * (rnd(i + 2) - 0.5)} ${26 * rnd(i + 3)}`} strokeWidth={2} opacity={0.1 + 0.14 * rnd(i + 11)} />)}</g>
  {[[70, 1500, 60, P.red], [1000, 1560, 46, '#C66BD0'], [930, 1770, 74, P.brass], [150, 1760, 40, P.brass]].map(([x, y, r, c], i) => <g key={i} opacity={0.5} transform={`translate(${x} ${y})`}><path d={`M ${-(r as number)} 0 Q ${-(r as number)} ${-(r as number)} 0 ${-(r as number) * 0.9} Q ${(r as number) * 1.2} ${-(r as number)} ${r} ${(r as number) * 0.1} Q ${(r as number) * 0.8} ${(r as number) * 1.1} 0 ${(r as number) * 0.9} Q ${-(r as number) * 1.1} ${r} ${-(r as number)} 0 Z`} fill={mixc(P.night, c as string, 0.45)} /><path d={`M ${-(r as number) * 0.55} ${-(r as number) * 0.3} q ${(r as number) * 0.3} ${-(r as number) * 0.4} ${(r as number) * 0.7} ${-(r as number) * 0.3}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.4 + 0.25 * Math.sin(t * 1.5 + i)} /></g>)}</g>;
export const Cards: React.FC<{t: number}> = ({t}) => <g>{[[-1, '#2B4C8C', '#50D4EE'], [1, '#8A3550', '#FF823E']].map(([q, a, b]) => <g key={q as number} transform={`translate(${540 + (q as number) * (404 + 5 * Math.sin(t * 0.9 + (q as number)))} ${566}) rotate(${(q as number) * 4})`} opacity={0.62}><rect x={-250} y={-310} width={500} height={620} rx={28} fill={a as string} stroke={INK} strokeWidth={8} /><circle cx={(q as number) * 150} cy={-90} r={74} fill={b as string} opacity={0.6} /><path d={`M -250 150 Q -60 30 90 140 T 250 110 V 282 Q 250 310 222 310 H -222 Q -250 310 -250 282 Z`} fill={b as string} opacity={0.35} /></g>)}</g>;

const back = (t: number) => bell(t, T.pull + 0.1, 5.72, 0.22); // he pulls the thread back; the audio does not care
const sleeve = (t: number) => { if (t > T.fold) return {x: 606, y: 622}; if (t < 1.75) return {x: 606 - 17 * bell(t, 1.05, 1.5, 0.15), y: 622 - 26 * bell(t, 1.05, 1.5, 0.15)}; return roomSleeve(t); };
/** Header, title, times, icons. */
export const Controls: React.FC<{t: number}> = ({t}) => {
  const o = t < 20 ? 1 : sm(t, 36.35, 36.8);
  const sec = Math.floor(t + 1e-6);
  const hit = t - 1.45;
  const vib = hit > 0 ? 9 * Math.exp(-6 * hit) * Math.sin(hit * 75) : 0;
  const rep = t > 20 ? sm(t, 37.55, 37.8) : 1 - sm(t, 0, 0.5);
  const ic = {stroke: P.ivory, strokeWidth: 7, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <g opacity={o}>
    <text x={540} y={122} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={3} fill={P.smoke}>LO QUE FUIMOS • EN REPRODUCCIÓN</text>
    <text x={162} y={1012} fontFamily={SANS} fontWeight={900} fontSize={66} fill={P.ivory}>VOODOO</text><text x={162} y={1066} fontFamily={SANS} fontWeight={600} fontSize={36} fill={P.smoke}>Jon Z x Baby Rasta</text>
    <text x={162} y={1200} fontFamily={SANS} fontWeight={600} fontSize={28} fill={P.smoke}>{`0:${String(sec).padStart(2, '0')}`}</text><text x={918} y={1200} textAnchor="end" fontFamily={SANS} fontWeight={600} fontSize={28} fill={P.smoke}>0:38</text>
    <g transform="translate(196 1300)" {...ic}><path d="M -26 -16 H -14 Q -4 -16 2 -6 L 6 0 Q 12 14 24 14 H 28 M -26 14 H -14 Q -6 14 0 6 M 8 -8 Q 14 -16 24 -16 H 28" /><path d="M 20 -25 L 30 -16 L 20 -7 M 20 5 L 30 14 L 20 23" /></g>
    {[362, 718].map((x, i) => <g key={x} transform={`translate(${x} 1300) scale(${i ? -1 : 1} 1)`}><path d="M 24 -26 V 26 L -14 0 Z" {...ic} fill={P.ivory} strokeWidth={6} /><path d="M -24 -26 V 26" {...ic} strokeWidth={9} /></g>)}
    <circle cx={540} cy={1300} r={62} fill={P.ivory} stroke={INK} strokeWidth={7} />{[-1, 1].map((q) => <rect key={q} x={540 + q * 14 - 7 + vib * q} y={1276} width={14} height={48} rx={5} fill={P.night} transform={`rotate(${vib * 1.4 * q} ${540 + q * 14} 1300)`} />)}
    <circle cx={884} cy={1300} r={70} fill="url(#gC)" opacity={0.8 * rep} /><g transform="translate(884 1300)" {...ic} stroke={mixc(P.ivory, P.cyan, rep)}><path d="M -26 4 V -4 Q -26 -16 -14 -16 H 24 M 26 -4 V 4 Q 26 16 14 16 H -24" /><path d="M 15 -26 L 25 -16 L 15 -6 M -15 26 L -25 16 L -15 6" /></g>
  </g>;
};
/** The bar is a seam: running stitches ahead, tight red thread behind. The loose end climbs outside the card to his sleeve. */
export const Bar: React.FC<{t: number}> = ({t}) => {
  if (t > 7 && t < T.fold) return null;
  const end = t > 20;
  const o = end ? sm(t, 36.35, 36.8) : 1;
  const b = back(t);
  const K = {x: px(t) - 86 * b, y: BAR.y};
  const s = sleeve(t);
  const inside = s.x > WIN.x + 6;
  const E = inside ? s : {x: WIN.x + 6, y: Math.min(860, Math.max(230, s.y))};
  const grow = end ? 1 - sm(t, 37.05, 37.7) : sm(t, 0.12, 1.0);
  const ten = Math.max(b, bell(t, 1.0, 1.5, 0.15));
  const sag = lerp(46, 4, ten) + 5 * Math.sin(t * 2.2) * (1 - ten);
  const d = `M ${K.x} ${K.y} C ${lerp(K.x - 20, 128, 0.7)} ${K.y + sag}, ${118 - sag * 0.4} ${1090}, ${112 - sag * 0.3} 960 C ${108 - sag * 0.25} 850, ${106} ${E.y + 120}, ${lerp(118, E.x, 0.06)} ${E.y + 40 + sag * 0.5} ${inside ? `Q ${lerp(118, E.x, 0.4)} ${E.y + 16 + sag * 1.4} ${E.x} ${E.y}` : `Q 126 ${E.y} ${E.x} ${E.y - 14}`}`;
  const popped = !end && t >= T.pop;
  return <g opacity={o}><path d={`M ${BAR.x0} ${BAR.y} H ${BAR.x1}`} stroke={INK} strokeWidth={13} strokeLinecap="round" opacity={0.55} /><path d={`M ${BAR.x0} ${BAR.y} H ${BAR.x1}`} stroke={P.smoke} strokeWidth={5} strokeDasharray="17 13" strokeLinecap="round" opacity={0.75} />
    <Thread d={`M ${BAR.x0} ${BAR.y} Q ${(BAR.x0 + K.x) / 2} ${BAR.y + 5 * Math.sin(t * 26) * b} ${K.x} ${BAR.y}`} w={8} />{!popped && <Thread d={d} w={6} draw={grow} />}
    {!popped && <Button x={K.x} y={K.y} r={24 + 2 * b} rot={px(t) * 0.55 - 200 * b} />}</g>;
};
/** Leaves the artwork, crosses its border and lands on the pause button. */
export const Tear: React.FC<{t: number}> = ({t}) => { const u = (t - 0.88) / 0.57; if (t < 0.7 || t > 1.95) return null; if (u < 1) { const k = Math.max(0, u); const x = lerp(724, 540, k); const y = lerp(494, 1266, k * k); return <g transform={`translate(${x} ${y}) rotate(${14 * (1 - k)}) scale(${1.25 * sm(t, 0.7, 0.88)} ${1.25 * sm(t, 0.7, 0.88) * (1 + 0.35 * k)})`}><path d="M 0 -26 Q 17 -2 13 6 A 13.5 13.5 0 0 1 -13 6 Q -17 -2 0 -26 Z" fill="#CFF1FF" stroke={INK} strokeWidth={4} /><circle cx={-5} cy={-1} r={4} fill="#fff" /></g>; } const h = t - 1.45; return <g>{N(7).map((i) => { const a = -Math.PI * (0.08 + i * 0.14); return <circle key={i} cx={540 + Math.cos(a) * 300 * h} cy={1262 + Math.sin(a) * 330 * h + 900 * h * h} r={9 * Math.max(0, 1 - h / 0.5)} fill="#CFF1FF" stroke={INK} strokeWidth={3} opacity={h < 0.5 ? 1 : 0} />; })}<circle cx={540} cy={1300} r={62 + 190 * h} fill="none" stroke={P.cyan} strokeWidth={10 * Math.max(0, 1 - h / 0.5)} /></g>; };
/** Inside of the card while the player is on. */
export const Artwork: React.FC<{t: number}> = ({t}) => {
  const end = t > 20;
  const cover = end ? t >= 37.3 : t < 0.72;
  const s1 = end ? (t - 37.0) / 0.62 : (t - T.smoke1) / 0.56;
  const s2 = (t - 1.48) / 0.54;
  return <g>{cover ? null : t < 1.75 || end ? <g transform={`translate(${WIN.x} ${WIN.y})`}><Dolls t={t} tug={end ? 0 : bell(t, 1.05, 1.5, 0.15)} awake={end ? 0 : sm(t, 0.95, 1.3)} closed={0} /></g> : <Room t={t} />}
    {cover && <foreignObject x={WIN.x} y={WIN.y} width={WIN.s} height={WIN.s}><Img src={staticFile(COVER)} style={{width: WIN.s, height: WIN.s, display: 'block'}} /></foreignObject>}
    <Smoke k={s1} x={WIN.x} y={WIN.y} w={WIN.s} h={WIN.s} t={t} />{!end && <Smoke k={s2} x={WIN.x} y={WIN.y} w={WIN.s} h={WIN.s} t={t} />}</g>;
};
/** Comes unstitched on the accent, crosses the lens and lands as the knob of the door. */
export const Flying: React.FC<{t: number}> = ({t}) => { if (t < T.pop || t > 7.03) return null; const a = sm(t, T.pop, 6.62); const b = sm(t, 6.66, 7.0); const x = lerp(lerp(px(T.pop), 540, a), BUTTON_AT.x, b); const y = lerp(lerp(BAR.y, 546, a) - 60 * Math.sin(Math.PI * a), BUTTON_AT.y, b); const r = lerp(24 * Math.pow(640 / 24, a), 61, b); return <g><Thread d={`M ${x} ${y} Q ${x - 200 * a} ${y + 420} ${lerp(160, -60, a)} ${lerp(1136, 2000, a)}`} w={lerp(8, 20, a) * (1 - 0.5 * b)} o={1 - sm(b, 0.7, 1)} /><Button x={x} y={y} r={r} rot={px(6.34) * 0.55 + 300 * a + 60 * b} knob={sm(b, 0.2, 0.9)} loose={0.0} /></g>; };
