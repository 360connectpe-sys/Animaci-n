import React from 'react';
import {FACE, Fig, FP, INK, N, P, Rec, SANS, SERIF, Smoke, bell, collar, hoop, lerp, mixc, party, rnd, sm, useUid} from './kit';
import type {Cam} from './kit';
/* ------------------------------------------------------------ sky, sea, city */
/** Night bay. x0..x1, horizon at y=h. Grey at first; blue and amber with c. */
export const Bay: React.FC<{t: number; c: number; x0: number; x1: number; top: number; h: number; sea: number; s?: number}> = ({t, c, x0, x1, top, h, sea, s = 1}) => {
  const id = useUid(); const w = x1 - x0; const n = Math.ceil(w / (92 * s));
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixc('#17181F', '#16295F', c)} /><stop offset="1" stopColor={mixc('#59606F', '#4C78D6', c)} /></linearGradient></defs>
    <rect x={x0} y={top} width={w} height={h - top + 2} fill={`url(#${id})`} />
    <circle cx={x0 + w * 0.7} cy={top + (h - top) * 0.3} r={190 * s} fill="url(#gS)" opacity={0.5} /><circle cx={x0 + w * 0.7} cy={top + (h - top) * 0.3} r={46 * s} fill={mixc('#E7E9EE', '#FFF1D6', c)} />
    {N(3).map((i) => <path key={i} d={`M ${x0 + w * (0.1 + i * 0.32) + 12 * Math.sin(t * 0.2 + i)} ${top + (h - top) * (0.3 + 0.17 * (i % 2))} q ${60 * s} ${-34 * s} ${130 * s} ${-6 * s} q ${70 * s} ${-26 * s} ${110 * s} ${16 * s} Z`} fill="#AEB6C6" opacity={0.2} />)}
    {N(n).map((i) => { const bw = 78 * s; const bh = (90 + 250 * rnd(i + 3)) * s; const bx = x0 + i * 92 * s; return <g key={i}><rect x={bx} y={h - bh} width={bw} height={bh} fill={mixc(i % 2 ? '#2B2E39' : '#363A47', i % 2 ? '#17306F' : '#1F3E8C', c)} />{N(Math.floor(bh / (34 * s))).map((r) => N(3).map((q) => rnd(i * 31 + r * 7 + q) > 0.42 && <rect key={`${r}${q}`} x={bx + (12 + q * 21) * s} y={h - bh + (12 + r * 34) * s} width={11 * s} height={15 * s} fill={mixc('#D6DAE3', P.amber, c)} opacity={0.45 + 0.5 * rnd(i + r + q) + 0.1 * Math.sin(t * 2 + i + r)} />))}</g>; })}
    <rect x={x0} y={h} width={w} height={sea} fill={mixc('#2A2D38', '#1B3F94', c)} />
    {N(Math.floor(n * 2.4)).map((i) => <rect key={i} x={x0 + rnd(i) * w + 10 * Math.sin(t * 1.4 + i)} y={h + 8 + rnd(i + 50) * (sea - 14)} width={(26 + 60 * rnd(i + 9)) * s} height={5 * s} rx={3 * s} fill={mixc('#C9D0DE', i % 3 ? '#8FB2FF' : P.amber, c)} opacity={0.22 + 0.25 * Math.abs(Math.sin(t * 1.1 + i))} />)}</g>;
};
export const Bulbs: React.FC<{pts: [number, number][]; t: number; r?: number; c?: number}> = ({pts, t, r = 13, c = 0}) => <g>{pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={r * 3} fill={c > 0.5 ? 'url(#gA)' : 'url(#gI)'} opacity={0.32 + 0.1 * Math.sin(t * 3 + i * 1.3)} /><circle cx={x} cy={y} r={r} fill={mixc('#FFFBF2', '#FFE2AE', c)} stroke={INK} strokeWidth={r * 0.32} /></g>)}</g>;
/** Velvet curtain. k: how much of the recording red it has caught. sway in px at the hem. */
export const Curtain: React.FC<{x: number; y: number; w: number; h: number; k?: number; t: number; sway?: number; hem?: 1 | -1}> = ({x, y, w, h, k = 0.3, t, sway = 0, hem = -1}) => {
  if (w < 6) return null; const n = Math.max(3, Math.round(w / 62)); const cw = w / n; const a = mixc('#3A353F', '#B01E45', k); const b = mixc('#25222A', '#74122F', k);
  const bx = (i: number) => x + i * cw + sway * (0.3 + 0.7 * (i / n)) + 4 * Math.sin(t * 1.6 + i);
  const hx = hem > 0 ? n : 0;
  return <g><path d={`M ${x} ${y} H ${x + w} L ${bx(n)} ${y + h} ${N(n).map((i) => `Q ${bx(n - i) - cw / 2} ${y + h + 18} ${bx(n - i - 1)} ${y + h}`).join(' ')} Z`} fill={a} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {N(n).map((i) => <path key={i} d={`M ${x + i * cw + cw * 0.62} ${y + 4} L ${x + (i + 1) * cw - 3} ${y + 4} L ${bx(i + 1) - 3} ${y + h} L ${bx(i) + cw * 0.56} ${y + h + 6} Z`} fill={b} opacity={0.8} />)}
    {N(n).map((i) => <path key={i} d={`M ${x + i * cw + cw * 0.3} ${y + 8} L ${bx(i) + cw * 0.28} ${y + h - 4}`} stroke="#fff" strokeWidth={5} opacity={0.09} />)}
    <path d={`M ${x + (hx ? w - 9 : 9)} ${y + 4} L ${bx(hx) + (hx ? -9 : 9)} ${y + h}`} stroke={mixc('#8A3A50', P.red, k)} strokeWidth={6} strokeDasharray="16 9" fill="none" /></g>;
};
/** Inside the booth, seen from the lens. open 0..1: how far the back curtain lets the bay through. */
export const Inside: React.FC<{t: number; w: number; h: number; c?: number; open?: number; k?: number; seat?: number; dent?: [number, number][]; bulbs?: boolean}> = ({t, w, h, c = 0, open = 0, k = 0.3, seat, dent = [], bulbs = true}) => {
  const L = w * 0.07; const id = useUid(); const o = w * (0.14 + 0.68 * open);
  return <g><clipPath id={id}><rect x={L} y={0} width={w - 2 * L} height={h} /></clipPath><rect width={w} height={h} fill={mixc('#1D1E26', '#241A2A', c)} />
    <g clipPath={`url(#${id})`}><Bay t={t} c={c} x0={0} x1={w} top={-20} h={h * 0.5} sea={h * 0.5} s={w / 760} />
      <Curtain x={L - 20} y={-20} w={(w - o) / 2 - L + 20} h={h + 40} t={t} k={k} hem={1} /><Curtain x={(w + o) / 2} y={-20} w={(w - o) / 2 - L + 20} h={h + 40} t={t + 2} k={k} /></g>
    <rect x={0} y={0} width={L} height={h} fill={mixc('#30323D', '#4A3348', c)} stroke={INK} strokeWidth={8} /><rect x={w - L} y={0} width={L} height={h} fill={mixc('#282A34', '#3C2A40', c)} stroke={INK} strokeWidth={8} />
    {bulbs && <Bulbs t={t} c={c} r={w * 0.014} pts={N(7).flatMap((i): [number, number][] => [[L / 2, h * (0.08 + i * 0.145)], [w - L / 2, h * (0.08 + i * 0.145)]])} />}
    {seat && <g><path d={`M ${L} ${seat} ${[...dent].sort((a, b) => a[0] - b[0]).map(([x, d]) => `L ${x - w * 0.17} ${seat} Q ${x} ${seat + 46 * d} ${x + w * 0.17} ${seat}`).join(' ')} L ${w - L} ${seat} V ${h + 10} H ${L} Z`} fill={mixc('#4A4D5A', '#7B2846', c)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M ${L} ${seat + 96} H ${w - L}`} stroke={INK} strokeWidth={7} opacity={0.6} /><path d={`M ${L + 14} ${seat + 16} H ${w - L - 14}`} stroke="#fff" strokeWidth={6} opacity={0.12} /></g>}</g>;
};
/* ------------------------------------------------------------ terrace: booth left (0), dance floor (560), bar right (1180) */
export const BoothOut: React.FC<{t: number; open?: number; k?: number; c?: number; rec?: number; children?: React.ReactNode}> = ({t, open = 0, k = 0.3, c = 0, rec = 0.6, children}) => { const id = useUid(); return <g>
  <ellipse cx={0} cy={8} rx={300} ry={26} fill="#000" opacity={0.5} />
  <rect x={-250} y={-960} width={500} height={966} rx={26} fill="#30323D" stroke={INK} strokeWidth={10} /><rect x={-250} y={-960} width={60} height={966} rx={26} fill="#fff" opacity={0.08} />
  <rect x={-222} y={-930} width={444} height={120} rx={18} fill="#14151B" stroke={INK} strokeWidth={8} /><text x={0} y={-846} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={76} fill={P.ivory} letterSpacing={6}>FOTOS</text>
  <clipPath id={id}><rect x={-160} y={-780} width={270} height={724} /></clipPath><rect x={-160} y={-780} width={270} height={724} fill="#15161C" stroke={INK} strokeWidth={9} />
  <g clipPath={`url(#${id})`}><ellipse cx={-30} cy={-560} rx={230} ry={300} fill="url(#gI)" opacity={0.5 * open + 0.12} /><rect x={-160} y={-190} width={270} height={60} fill="#5B5F6E" stroke={INK} strokeWidth={7} />{children}<Curtain x={-172} y={-790} w={lerp(286, 74, open)} h={700} t={t} k={k} sway={8 * Math.sin(t * 1.3)} hem={1} /></g>
  <rect x={134} y={-770} width={92} height={330} rx={16} fill="#7C8495" stroke={INK} strokeWidth={8} /><path d="M 146 -640 L 206 -752 M 150 -560 L 214 -680" stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
  <Rec x={180} y={-392} r={15} k={rec} /><rect x={148} y={-330} width={64} height={150} rx={10} fill="#1A1B22" stroke={INK} strokeWidth={7} /><rect x={156} y={-318} width={48} height={14} rx={6} fill="#000" />
  <Bulbs t={t} c={c} r={11} pts={[...N(8).map((i): [number, number] => [-210 + i * 60, -960]), ...N(6).map((i): [number, number] => [-250, -880 + i * 150]), ...N(6).map((i): [number, number] => [250, -880 + i * 150])]} />
  <text x={-24} y={-22} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} fill={P.ivory} opacity={0.75}>@terecordehoy</text></g>; };
export const Glass: React.FC<{x: number; y: number; s?: number; t: number; beat?: number; r?: number}> = ({x, y, s = 1, t, beat = 0, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M -34 -96 L -27 0 H 27 L 34 -96 Z" fill="#C9D4E8" fillOpacity={0.22} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={`M -31 ${-64 - 3 * beat * Math.sin(t * 40)} L -27 -3 H 27 L 31 ${-64 + 3 * beat * Math.sin(t * 40)} Z`} fill="#8E97AB" opacity={0.75} /><g transform={`translate(0 ${-7 * beat})`}><rect x={-18} y={-68} width={21} height={21} rx={4} fill="#F2F6FF" opacity={0.85} stroke={INK} strokeWidth={3} transform={`rotate(${14 + 10 * beat} -8 -58)`} /><rect x={2} y={-52} width={19} height={19} rx={4} fill="#DCE5F5" opacity={0.85} stroke={INK} strokeWidth={3} transform={`rotate(${-12 - 12 * beat} 10 -42)`} /></g><path d="M -25 -88 L -20 -12" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" /></g>;
export const Bar: React.FC<{t: number; c?: number; front?: boolean; beat?: number}> = ({t, c = 0, front, beat = 0}) => front ? <g><rect x={900} y={-300} width={600} height={306} fill="#343744" stroke={INK} strokeWidth={9} />{N(9).map((i) => <path key={i} d={`M ${934 + i * 66} -258 V -14`} stroke={INK} strokeWidth={5} opacity={0.5} />)}<rect x={872} y={-334} width={650} height={42} rx={10} fill="#8B93A4" stroke={INK} strokeWidth={8} /><path d="M 890 -323 H 1500" stroke="#fff" strokeWidth={6} opacity={0.4} /><Glass x={1010} y={-336} t={t} beat={beat} /><Glass x={1380} y={-336} t={t + 1} beat={beat} s={0.9} /></g>
  : <g><rect x={920} y={-900} width={620} height={640} rx={18} fill="#23252E" stroke={INK} strokeWidth={9} />{[-690, -520].map((y, q) => <g key={y}><rect x={944} y={y - 150} width={572} height={150} fill={mixc('#A7AFBF', P.amber, c)} opacity={0.24} />{N(11).map((i) => <g key={i} transform={`translate(${972 + i * 51} ${y})`}><path d={`M -14 0 V ${-52 - 20 * rnd(i + q * 9)} Q -14 -84 -6 -90 V -112 H 6 V -90 Q 14 -84 14 ${-52 - 20 * rnd(i + q * 9)} V 0 Z`} fill={['#6C7485', '#9EA7B8', '#4D5361', '#C6CCD8'][(i + q) % 4]} stroke={INK} strokeWidth={4} /><path d="M -7 -60 V -10" stroke="#fff" strokeWidth={3} opacity={0.5} /></g>)}<rect x={940} y={y} width={580} height={13} fill="#646B7B" stroke={INK} strokeWidth={5} /></g>)}
    {[1040, 1220, 1400].map((x) => <g key={x}><path d={`M ${x} -1300 V -930`} stroke={INK} strokeWidth={6} /><path d={`M ${x - 46} -890 Q ${x} -960 ${x + 46} -890 Z`} fill="#5B6070" stroke={INK} strokeWidth={6} /><circle cx={x} cy={-880} r={120} fill={c > 0.5 ? 'url(#gA)' : 'url(#gI)'} opacity={0.5} /></g>)}</g>;
export const Terrace: React.FC<{t: number; cam: Cam; c?: number; open?: number; k?: number; rec?: number; guests?: [FP['who'], number, number, number?][]; blur?: number; beat?: number; inside?: React.ReactNode}> = ({t, cam, c = 0, open = 0, k = 0.3, rec = 0.6, guests = [], blur, beat = 0, inside}) => <g filter={blur ? `url(#b${blur})` : undefined}>
  <g transform={`translate(${(cam.x - 560) * 0.72} 0)`}><Bay t={t} c={c} x0={-1100} x1={2300} top={-2300} h={-330} sea={330} s={1.35} /></g>
  <rect x={-1400} y={-4} width={4200} height={1500} fill={mixc('#3E424F', '#33426E', c)} />{N(9).map((i) => <path key={i} d={`M -1400 ${i * i * 13 + 12} H 2800`} stroke={INK} strokeWidth={4 + i} opacity={0.4} />)}{N(17).map((i) => <path key={i} d={`M ${560 + (i - 8) * 130} 0 L ${560 + (i - 8) * 420} 1500`} stroke={INK} strokeWidth={5} opacity={0.3} />)}
  <g><path d="M -1400 -262 H 2800" stroke={INK} strokeWidth={22} /><path d="M -1400 -264 H 2800" stroke="#9AA3B5" strokeWidth={10} />{N(15).map((i) => <g key={i}><rect x={-1100 + i * 250} y={-250} width={234} height={240} fill="#C9D4E8" opacity={0.1} /><path d={`M ${-1108 + i * 250} -262 V 0`} stroke={INK} strokeWidth={13} /></g>)}</g>
  {N(4).map((i) => <path key={i} d={`M ${-300 + i * 560} -1500 L ${-560 + i * 560 + 90 * Math.sin(t * 0.7 + i)} 40 H ${-190 + i * 560 + 90 * Math.sin(t * 0.7 + i)} Z`} fill="url(#beam)" opacity={0.55} />)}
  <path d="M -900 -1130 Q -400 -1000 100 -1100 T 1100 -1090 T 2100 -1100" stroke={INK} strokeWidth={6} fill="none" /><Bulbs t={t} c={c} pts={N(22).map((i): [number, number] => [-860 + i * 136, -1062 + 34 * Math.cos(i * 0.85)])} />
  <Bar t={t} c={c} /><BoothOut t={t} c={c} open={open} k={k} rec={rec}>{inside}</BoothOut>
  {guests.map(([w, x, y, s], i) => { const p = party(t, i); return <Fig key={i} who={w} t={t} x={x} y={y} s={s ?? 1} pose={p.pose} turn={p.turn} face={i % 2 ? FACE.happy : FACE.smile} shadow />; })}</g>;
export const Grade: React.FC<{t: number; low?: number}> = ({t, low = 1}) => <g><Smoke t={t} o={0.55} y={760} /><rect width={1080} height={1920} fill="url(#vig)" /><rect y={1180} width={1080} height={740} fill="url(#low)" opacity={low} /></g>;
/* ------------------------------------------------------------ photos (1000 × 1000) */
/** Her three solo photos. i 0..2 */
export const Solo: React.FC<{i: number}> = ({i}) => { const p = [{turn: -0.35, pose: {...hoop(1, 0), tilt: -5}, face: FACE.smile, gaze: {x: -0.6, y: 0}}, {turn: 0.4, pose: {handL: {x: -60, y: -330}, handR: {x: 60, y: -330}, tilt: 6}, face: {...FACE.smile, smile: 0.35, browUp: 0.5}, gaze: {x: 0.8, y: -0.2}}, {turn: 0, pose: {handR: {x: 64, y: -470}, tilt: -9}, face: FACE.happy, gaze: {x: 0, y: 0}}][i]; return <g><Inside t={i} w={1000} h={1000} bulbs={false} /><circle cx={500} cy={420} r={620} fill="url(#gI)" opacity={0.28} /><Fig who="she" t={1.1} still x={500} y={1360} s={1.62} {...p} /><rect width={1000} height={1000} fill="url(#glass)" opacity={0.5} /></g>; };
/** The photo that was missing: both caught off guard. */
export const Fourth: React.FC<{c?: number}> = ({c = 1}) => <g><Inside t={3} w={1000} h={1000} c={c} open={0.5} k={0.85} bulbs={false} /><circle cx={520} cy={420} r={640} fill="url(#gI)" opacity={0.35} />
  <Fig who="he" t={1.1} still c={c} x={716} y={1300} s={1.42} turn={-0.42} face={{...FACE.happy, happy: 1, mouthO: 0}} pose={{tilt: -9, lean: -5, handR: {x: 120, y: -330}}} />
  <Fig who="she" t={1.1} still c={c} x={326} y={1330} s={1.42} turn={0.45} face={{...FACE.happy, happy: 1}} pose={{tilt: 10, lean: 4, handR: {x: 128, y: -388}, handL: {x: -70, y: -330}}} wind={0.8} /><rect width={1000} height={1000} fill="url(#glass)" opacity={0.35} /></g>;
/** Any 1000-box picture placed in a rectangle. */
export const Pic: React.FC<{x: number; y: number; s: number; r?: number; children: React.ReactNode}> = ({x, y, s, r = 0, children}) => { const id = useUid(); return <g transform={`translate(${x} ${y}) scale(${s / 1000})`}><clipPath id={id}><rect width={1000} height={1000} rx={r * 1000 / s} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };
/* ------------------------------------------------------------ the strip in its slot */
export const E0 = 1400; export const E1 = 1720;
const fy = (e: number, k: number) => 300 + e - 1720 + 20 + k * 425; // k 0 = fourth photo (top)
/** e: how much paper is out. R: where the fourth frame must sit on screen. */
export const StripScene: React.FC<{t: number; e: number; R?: {x: number; y: number; w: number}; rec?: number; fourth: React.ReactNode; o?: number; hide4?: boolean}> = ({t, e, R, rec = 1, fourth, o = 1, hide4}) => {
  const y4 = fy(e, 0); const z = R ? R.w / 400 : 1; const tr = R ? `translate(${R.x} ${R.y}) scale(${z}) translate(-340 ${-y4})` : '';
  const id = useUid();
  return <g transform={tr} opacity={o}><rect x={-900} y={-900} width={2900} height={3800} fill="#2B2D37" />{N(12).map((i) => <path key={i} d={`M ${-840 + i * 240} -900 V 2900`} stroke={INK} strokeWidth={6} opacity={0.35} />)}
    <circle cx={860} cy={420} r={900} fill="url(#gR)" opacity={0.2 * rec} /><circle cx={200} cy={900} r={900} fill="url(#gS)" opacity={0.14} />
    <rect x={250} y={150} width={580} height={250} rx={30} fill="#4B4F5D" stroke={INK} strokeWidth={10} />{[[284, 184], [796, 184], [284, 366], [796, 366]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={13} fill="#9AA3B5" stroke={INK} strokeWidth={5} /><path d={`M ${x - 7} ${y - 5} L ${x + 7} ${y + 5}`} stroke={INK} strokeWidth={4} /></g>)}
    <text x={540} y={238} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={10} fill={P.ivory} opacity={0.85}>4 FOTOS</text><rect x={296} y={274} width={488} height={36} rx={16} fill="#08090C" stroke={INK} strokeWidth={8} />
    <clipPath id={id}><rect x={-900} y={296} width={2900} height={3000} /></clipPath>
    <g clipPath={`url(#${id})`}><g><rect x={330} y={fy(e, 0) - 8} width={440} height={1712} fill="#000" opacity={0.35} /><rect x={320} y={fy(e, 0) - 20} width={440} height={1720} rx={8} fill={P.ivory} stroke={INK} strokeWidth={6} />
      {!hide4 && <Pic x={340} y={fy(e, 0)} s={400}>{fourth}</Pic>}{[2, 1, 0].map((i, k) => <Pic key={i} x={340} y={fy(e, k + 1)} s={400}><Solo i={i} /></Pic>)}
      <path d={`M 738 ${fy(e, 3) + 402} h -58 l 58 -58 Z`} fill={P.red} /></g><rect x={296} y={296} width={488} height={34} fill="#000" opacity={0.35} /></g>
    <Rec x={912} y={262} r={44} k={rec} /></g>;
};
export {FACE, bell, collar};
