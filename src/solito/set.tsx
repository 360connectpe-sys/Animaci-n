import React from 'react';
import {INK, N, lerp, pm, rnd, sm} from './kit';
import {P} from './data/timeline';
export type Cam = {x: number; y: number; z: number};
export const camAt = (t: number, k: [number, Cam][]): Cam => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const q = sm(t, k[i - 1][0], k[i][0]); const a = k[i - 1][1]; const b = k[i][1]; return {x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), z: lerp(a.z, b.z, q)}; } return k[k.length - 1][1]; };
export const Shot: React.FC<{cam: Cam; children: React.ReactNode; filter?: string}> = ({cam, children, filter}) => <g transform={`translate(540 960) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`} filter={filter}>{children}</g>;
/** d = 1 moves with the actors, 0 stays glued to the lens. */
const D: React.FC<{cam: Cam; d: number; children: React.ReactNode}> = ({cam, d, children}) => <g transform={`translate(${(cam.x - 540) * (1 - d)} ${(cam.y - 960) * (1 - d)})`}>{children}</g>;

/** The bench and the free seat: every version of the yard shares these numbers. */
export const G = 1345;
export const SC = 1.15;
export const SEAT = {seat: 1, seatH: 178};
export const HX = 350; // his place
export const FX = 612; // the free place
export const SY = 1172; // seat height
export const WY = 1236; // walkway

export const Rain: React.FC<{t: number; k?: number; c?: string; x0?: number; w?: number; h?: number}> = ({t, k = 1, c = '#CFFBF7', x0 = -200, w = 1500, h = 2100}) => <g stroke={c} strokeLinecap="round">{N(Math.round(70 * k)).map((i) => { const v = 1500 + 700 * rnd(i); const f = ((t * v) / h + rnd(i + 90)) % 1; const x = x0 + rnd(i + 31) * w - f * 90; return <path key={i} d={`M ${x} ${-120 + f * h} l -5 ${38 + 34 * rnd(i + 7)}`} strokeWidth={3 + 2 * rnd(i + 4)} opacity={0.18 + 0.3 * rnd(i + 2)} />; })}</g>;
export const Tree: React.FC<{x: number; y: number; s?: number; t: number; m: number; seed?: number}> = ({x, y, s = 1, t, m, seed = 0}) => {
  const c = [pm('#0E5560', '#C98A4E', m), pm('#167A80', '#E3A95C', m), pm('#2A9C98', '#F6CC84', m)];
  const sw = 3 * Math.sin(t * 0.9 + seed);
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeLinejoin="round"><path d="M -24 0 Q -10 -170 -24 -330 L -100 -470 M -4 -330 L 84 -500 M 24 0 Q 14 -160 22 -330" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M -26 0 Q -12 -180 -22 -360 H 22 Q 12 -180 28 0 Z" fill={pm('#214050', '#7A5140', m)} strokeWidth={8} /><g transform={`rotate(${sw * 0.35} 0 -300)`}><path d="M -250 -420 Q -300 -540 -190 -590 Q -180 -720 -50 -700 Q 40 -790 130 -690 Q 260 -690 240 -560 Q 310 -470 210 -410 Q 150 -340 60 -390 Q -30 -330 -100 -390 Q -200 -350 -250 -420 Z" fill={c[1]} strokeWidth={9} /><path d="M -250 -420 Q -210 -470 -120 -450 Q -40 -410 40 -450 Q 140 -420 226 -470 Q 240 -430 210 -410 Q 150 -340 60 -390 Q -30 -330 -100 -390 Q -200 -350 -250 -420 Z" fill={c[0]} stroke="none" /><path d="M -170 -600 Q -120 -690 -40 -672 M 30 -690 Q 120 -720 160 -640 M -120 -540 Q -70 -590 -10 -560" fill="none" stroke={c[2]} strokeWidth={13} strokeLinecap="round" />{N(9).map((i) => <path key={i} d={`M ${-190 + i * 48} ${-440 - 130 * rnd(i + seed)} q 14 -22 30 -6 q -8 20 -30 6 Z`} fill={i % 2 ? c[2] : c[0]} strokeWidth={0} />)}</g></g>;
};
const Ivy: React.FC<{x: number; y: number; h: number; t: number; m: number; seed: number}> = ({x, y, h, t, m, seed}) => <g>{N(Math.round(h / 34)).map((i) => { const yy = y + i * 34; const xx = x + 26 * Math.sin(i * 0.8 + seed); const r = 40 * Math.sin(i * 2.1 + seed) + 4 * Math.sin(t * 1.4 + i); return <g key={i} transform={`translate(${xx} ${yy}) rotate(${r})`}><path d="M 0 -17 Q 20 -14 17 6 Q 8 8 0 19 Q -8 8 -17 6 Q -20 -14 0 -17 Z" fill={pm(i % 2 ? '#1D8A80' : '#136A69', i % 2 ? '#C7A94E' : '#9A7F3E', m)} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>; })}</g>;
export const Bench: React.FC<{m: number; glow?: number}> = ({m, glow = 0}) => { const a = pm('#2D7C86', '#C97B4E', m); const b = pm('#1C5A66', '#99563A', m); return <g stroke={INK} strokeWidth={8} strokeLinejoin="round">{[170, 760].map((x) => <path key={x} d={`M ${x - 12} ${SY} L ${x - 20} ${G + 4} H ${x + 12} L ${x + 16} ${SY} M ${x} ${SY} V ${SY - 170}`} fill="#1A2C3C" strokeWidth={9} />)}{[-168, -108].map((y) => <rect key={y} x={128} y={SY + y} width={676} height={42} rx={9} fill={a} />)}<rect x={112} y={SY - 4} width={708} height={26} rx={9} fill={a} /><rect x={112} y={SY + 20} width={708} height={15} rx={6} fill={b} /><path d={`M 134 ${SY + 5} H 800 M 146 ${SY - 156} H 780`} stroke={pm('#79D3D2', '#FFD39A', m)} strokeWidth={5} opacity={0.75} />{glow > 0 && <g stroke="none"><ellipse cx={FX} cy={SY + 2} rx={150} ry={44} fill="url(#gA)" opacity={glow} /><rect x={FX - 108} y={SY - 4} width={216} height={26} rx={9} fill="#FFE2A6" opacity={0.85 * glow} /><rect x={FX - 108} y={SY - 168} width={216} height={42} rx={9} fill="#FFE2A6" opacity={0.5 * glow} /></g>}</g>; };

/**
 * School yard: sky and shafts, far block with lit classrooms, open gallery with mural, door and ivy, wet yard, trees.
 * m 0 present … 1 memory. mid = people on the walkway (behind the bench), front = the bench plane; it is mirrored on the wet floor.
 */
export const Yard: React.FC<{t: number; cam: Cam; m: number; rain?: number; mid?: React.ReactNode; front?: React.ReactNode; door?: number; sun?: number; leaves?: boolean; bench?: boolean; glow?: number; mirror?: boolean}> = ({t, cam, m, rain = 0.35, mid, front, door = 0, sun = 0, leaves = true, bench = true, glow = 0, mirror = true}) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const wall = pm('#17626E', '#EDB183', m);
  const wallD = pm('#0F4752', '#C98660', m);
  const lit = pm('#F6E3AE', '#FFF1CB', m);
  const act = <>{bench && <Bench m={m} glow={glow} />}{front}</>;
  return <g>
    <defs><linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pm('#0A3440', '#F08F72', m)} /><stop offset="0.6" stopColor={pm('#1C8C98', '#FFC58C', m)} /><stop offset="1" stopColor={pm('#74D3CF', '#FFE9BC', m)} /></linearGradient><linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pm('#17707C', '#D99468', m)} /><stop offset="0.35" stopColor={pm('#0C4350', '#A8674F', m)} /><stop offset="1" stopColor={pm('#062029', '#4D3245', m)} /></linearGradient><clipPath id={`c${id}`}><rect x={-900} y={G + 2} width={2900} height={1300} /></clipPath></defs>
    <rect x={-900} y={-900} width={2900} height={2300} fill={`url(#s${id})`} />
    <D cam={cam} d={0.45}>{N(5).map((i) => { const x = ((i * 420 + t * (9 + i * 2)) % 2100) - 500; return <path key={i} transform={`translate(${x} ${40 + 74 * i}) scale(${0.9 + 0.3 * rnd(i)})`} d="M -150 30 Q -160 -14 -108 -14 Q -96 -62 -34 -52 Q 6 -92 62 -52 Q 124 -56 126 -10 Q 170 -4 158 30 Z" fill={pm('#4FB3B7', '#FFF0D0', m)} opacity={0.35} />; })}
      {/* far block */}
      <g stroke={INK} strokeWidth={7}><rect x={-260} y={210} width={1700} height={700} fill={pm('#12525F', '#DD9A76', m)} /><rect x={-290} y={180} width={1760} height={44} fill={pm('#0D3F4B', '#B9714F', m)} />{N(11).map((i) => <g key={i}><rect x={-210 + i * 150} y={262} width={98} height={92} rx={5} fill={rnd(i + 5) > 0.35 ? lit : pm('#0C3A48', '#B87457', m)} /><path d={`M ${-161 + i * 150} 262 v 92 M ${-210 + i * 150} 308 h 98`} strokeWidth={5} /></g>)}</g></D>
    <D cam={cam} d={0.72}><Tree x={-60} y={1010} s={1.05} t={t} m={m} seed={1} /><Tree x={1150} y={1010} s={1.15} t={t} m={m} seed={4} /></D>
    {/* gallery */}
    <D cam={cam} d={0.94}><g stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <rect x={-700} y={500} width={2500} height={720} fill={wall} /><rect x={-700} y={1090} width={2500} height={130} fill={wallD} />
      {/* mural: hills, sun, paper birds */}
      <clipPath id={`m${id}`}><rect x={88} y={560} width={284} height={470} /></clipPath><g clipPath={`url(#m${id})`} strokeWidth={6}><rect x={88} y={560} width={284} height={470} fill={pm('#2C8F9B', '#8FD0C4', m)} /><circle cx={300} cy={680} r={56} fill={P.amber} /><path d="M 60 900 Q 150 760 250 880 Q 330 790 420 900 V 1060 H 60 Z" fill="#2F67B5" /><path d="M 60 980 Q 180 880 420 990 V 1060 H 60 Z" fill="#E58D6C" />{[[150, 660, 1], [210, 740, 0.7], [140, 780, 0.55]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M -44 -14 L 0 6 L 48 -22 L 12 26 Z" fill={P.ivory} />)}</g><rect x={88} y={560} width={284} height={470} fill="none" />
      {/* classroom window */}
      {[[470, 250], [-300, 250]].map(([x, w0]) => <g key={x}><rect x={x} y={590} width={w0} height={340} rx={6} fill={lit} /><path d={`M ${x + 20} 930 v -60 h 60 v 60 M ${x + 130} 930 v -90 h 44 v 90`} fill={pm('#C89A6A', '#D59A66', m)} strokeWidth={5} /><rect x={x + 40} y={640} width={170} height={84} fill="#2F7F6E" strokeWidth={6} /><path d={`M ${x + 60} 668 h 70 M ${x + 60} 694 h 110`} stroke="#DDF5E8" strokeWidth={5} /><path d={`M ${x + w0 / 2} 590 v 340`} /><path d={`M ${x + 20} 910 L ${x + 110} 606`} stroke="#fff" strokeWidth={20} opacity={0.35} /><rect x={x - 14} y={926} width={w0 + 28} height={22} fill={wallD} /></g>)}
      {/* door */}
      <rect x={836} y={660} width={176} height={560} fill="#FFE9B8" /><path d="M 850 1220 V 900 H 1000 V 1220" fill="#E9BE82" strokeWidth={5} /><circle cx={924} cy={720} r={26} fill="#fff" strokeWidth={5} /><g transform={`translate(836 660) scale(${1 - 0.76 * door} 1)`}><rect width={176} height={560} fill={pm('#22527E', '#A85F48', m)} /><rect x={34} y={44} width={108} height={190} rx={6} fill={lit} strokeWidth={6} /><circle cx={148} cy={320} r={10} fill={P.mustard} strokeWidth={5} /></g>
      <rect x={-700} y={440} width={2500} height={76} fill={pm('#1E7682', '#D27F58', m)} /><rect x={-700} y={510} width={2500} height={18} fill={wallD} strokeWidth={5} /></g>
      <rect x={-700} y={528} width={2500} height={120} fill={INK} opacity={0.16} /><rect x={-700} y={1206} width={2500} height={62} fill={pm('#2A8791', '#E2A070', m)} stroke={INK} strokeWidth={7} /></D>
    {mid}
    <D cam={cam} d={0.98}><g stroke={INK} strokeWidth={8}>{[-330, 34, 404, 774, 1144].map((x, i) => <g key={x}><rect x={x - 26} y={520} width={52} height={734} fill={pm('#2F98A0', '#FFCB98', m)} /><rect x={x - 24} y={524} width={16} height={726} fill={pm('#1A6570', '#D08E66', m)} strokeWidth={0} /><rect x={x - 38} y={1228} width={76} height={34} fill={pm('#1E7682', '#D27F58', m)} /><rect x={x - 38} y={516} width={76} height={26} fill={pm('#1E7682', '#D27F58', m)} />{i % 2 === 1 && <Ivy x={x} y={540} h={i === 1 ? 560 : 420} t={t} m={m} seed={i} />}</g>)}</g></D>
    {/* wet yard */}
    <rect x={-900} y={1262} width={2900} height={1400} fill={`url(#f${id})`} /><path d="M -900 1262 H 2000" stroke={INK} strokeWidth={7} />
    <g stroke={INK} strokeWidth={4} opacity={0.22}>{N(9).map((i) => <path key={i} d={`M ${540 + (i - 4) * 210} 1262 L ${540 + (i - 4) * 560} 2300`} />)}{[1300, 1370, 1480, 1650, 1880].map((y) => <path key={y} d={`M -900 ${y} H 2000`} />)}</g>
    {N(16).map((i) => { const y = 1290 + i * 44; const x = [905, 595, 200, -170][i % 4] + 20 * Math.sin(t * 1.3 + i); return <ellipse key={i} cx={x} cy={y} rx={(90 - i * 2) * (0.7 + 0.3 * Math.sin(t * 2 + i * 1.7))} ry={6} fill={pm(P.cyan, '#FFE9BC', m)} opacity={0.3 - i * 0.013} />; })}
    {mirror && <g clipPath={`url(#c${id})`} opacity={0.17}><g transform={`translate(${2.5 * Math.sin(t * 2.2)} ${2 * G + 14}) scale(1 -1)`}>{act}</g></g>}
    {[[150, 1560, 250], [880, 1455, 200], [640, 1760, 330]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.13} fill={pm(P.turq, '#FFC58C', m)} opacity={0.42} /><ellipse cx={x - 20} cy={y - 4} rx={r * 0.7} ry={r * 0.07} fill={pm(P.cyan, '#FFF1CB', m)} opacity={0.3} />{rain > 0 && [0, 1].map((q) => { const f = (t * 0.7 + i * 0.37 + q * 0.5) % 1; return <ellipse key={q} cx={x + 90 * Math.sin(i * 5 + q * 9 + Math.floor(t * 0.7 + i * 0.37 + q * 0.5))} cy={y} rx={70 * f} ry={11 * f} fill="none" stroke="#E9FFFC" strokeWidth={4 * (1 - f)} opacity={1 - f} />; })}</g>)}
    {act}
    {/* light that falls from above */}
    <g style={{mixBlendMode: 'screen'}}>{[[60, 150, 0.3], [330, 90, 0.2], [760, 210, 0.26]].map(([x, wd, o], i) => <path key={i} d={`M ${x} -300 H ${x + wd} L ${x + wd - 300 + 20 * Math.sin(t * 0.4 + i)} 1500 H ${x - 420} Z`} fill="url(#shaft)" opacity={o * (0.7 + 0.5 * m) * (0.85 + 0.15 * Math.sin(t * 0.8 + i))} />)}</g>
    {sun > 0 && <g style={{mixBlendMode: 'screen'}}><path d={`M ${FX + 430} -300 H ${FX + 640} L ${FX + 118} ${SY + 10} H ${FX - 112} Z`} fill={P.amber} opacity={0.42 * sun} /></g>}
    {m > 0.2 && N(16).map((i) => { const f = (t * 0.07 + rnd(i)) % 1; return <circle key={i} cx={rnd(i + 4) * 1080 + 40 * Math.sin(t * 0.6 + i)} cy={1300 - f * 900} r={4 + 4 * rnd(i + 8)} fill="#FFF1CB" opacity={0.7 * m * Math.sin(Math.PI * f)} />; })}
    {rain > 0 && <Rain t={t} k={rain} c={pm('#CFFBF7', '#FFF4DC', m)} />}
    {leaves && <D cam={cam} d={1.35}><g filter="url(#b6)" opacity={0.92}>{N(9).map((i) => <path key={i} transform={`translate(${-250 + i * 34} ${1790 - 20 * (i % 3)}) rotate(${-62 + i * 15 + 3 * Math.sin(t * 1.1 + i)})`} d="M 0 0 Q 120 -70 330 0 Q 120 60 0 0 Z" fill={pm('#04242C', '#5C3B3A', m)} />)}{N(6).map((i) => <path key={`t${i}`} transform={`translate(${1230 - i * 22} ${20 + 24 * i}) rotate(${150 + i * 17 + 3 * Math.sin(t * 1.1 + i)})`} d="M 0 0 Q 120 -60 300 0 Q 120 50 0 0 Z" fill={pm('#06303A', '#7A4A3C', m)} />)}</g></D>}
  </g>;
};

/** Hallway in one-point perspective: lockers, lit classrooms, wet floor. */
export const VP = {x: 560, y: 800};
export const hallPt = (x: number, z: number) => ({x: VP.x + (x - VP.x) / z, y: VP.y + 640 / z, s: 1.45 / z}); // z = 1 near … 6 far
export const Hall: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => {
  const q = (x: number, y: number, z: number) => `${VP.x + (x - VP.x) / z} ${VP.y + (y - VP.y) / z}`;
  const zs = [0.85, 1.15, 1.55, 2.1, 2.9, 4, 6];
  return <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={-60} y={-60} width={1200} height={2040} fill="#0F4752" stroke="none" />
    <path d={`M ${q(-260, -700, 0.8)} L ${q(-260, -700, 7)} L ${q(1360, -700, 7)} L ${q(1360, -700, 0.8)} Z`} fill="#0C3A48" /><path d={`M ${q(-260, 1440, 0.6)} L ${q(-260, 1440, 7)} L ${q(1360, 1440, 7)} L ${q(1360, 1440, 0.6)} Z`} fill="url(#hallF)" /><defs><linearGradient id="hallF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3FB3B5" /><stop offset="0.25" stopColor="#14626E" /><stop offset="1" stopColor="#052028" /></linearGradient></defs>
    <path d={`M ${q(-260, -700, 7)} L ${q(1360, -700, 7)} L ${q(1360, 1440, 7)} L ${q(-260, 1440, 7)} Z`} fill="#BFF3EC" /><circle cx={VP.x} cy={VP.y - 20} r={330} fill="url(#gI)" stroke="none" opacity={0.7} />
    {zs.slice(0, -1).map((z, i) => { const z2 = zs[i + 1]; const m = (a: number) => z + (z2 - z) * a; return <g key={z} strokeWidth={9 / Math.sqrt(z)}>
      <path d={`M ${q(-260, -700, z)} L ${q(-260, -700, z2)} L ${q(-260, 1440, z2)} L ${q(-260, 1440, z)} Z`} fill={i % 2 ? '#17626E' : '#1A6C78'} />{N(3).map((k) => <g key={k}><path d={`M ${q(-260, 90, m(k / 3 + 0.02))} L ${q(-260, 90, m(k / 3 + 0.31))} L ${q(-260, 1360, m(k / 3 + 0.31))} L ${q(-260, 1360, m(k / 3 + 0.02))} Z`} fill={['#2F67B5', '#2A8791', '#3A4F9A'][(k + i) % 3]} /><path d={`M ${q(-260, 230, m(k / 3 + 0.1))} L ${q(-260, 230, m(k / 3 + 0.23))} M ${q(-260, 280, m(k / 3 + 0.1))} L ${q(-260, 280, m(k / 3 + 0.23))}`} strokeWidth={5 / Math.sqrt(z)} /></g>)}
      <path d={`M ${q(1360, -700, z)} L ${q(1360, -700, z2)} L ${q(1360, 1440, z2)} L ${q(1360, 1440, z)} Z`} fill={i % 2 ? '#17626E' : '#1A6C78'} /><path d={`M ${q(1360, -120, m(0.12))} L ${q(1360, -120, m(0.88))} L ${q(1360, 820, m(0.88))} L ${q(1360, 820, m(0.12))} Z`} fill={i % 2 ? '#F6E3AE' : '#8FE3DF'} /><path d={`M ${q(1360, -120, m(0.5))} L ${q(1360, 820, m(0.5))} M ${q(1360, 350, m(0.12))} L ${q(1360, 350, m(0.88))}`} strokeWidth={6 / Math.sqrt(z)} />
      <path d={`M ${q(330, -700, m(0.2))} L ${q(790, -700, m(0.2))} L ${q(790, -700, m(0.6))} L ${q(330, -700, m(0.6))} Z`} fill="#EFFFFB" strokeWidth={5} /></g>; })}
    <g stroke="none">{N(12).map((i) => <ellipse key={i} cx={VP.x + 26 * Math.sin(t * 1.4 + i)} cy={1010 + i * 62} rx={(60 + i * 26) * (0.75 + 0.25 * Math.sin(t * 2 + i * 1.3))} ry={5 + i * 0.8} fill={P.cyan} opacity={0.34 - i * 0.02} />)}</g>
    <g>{children}</g></g>;
};

/** Bedroom behind a desk. The desk top line (y = 1180) is shared by both homes. */
export const DESK = 1180;
export const Room: React.FC<{t: number; kind: 'him' | 'her'; warm?: number; night?: number; children?: React.ReactNode; top?: React.ReactNode}> = ({t, kind, warm = 0, night = 0, children, top}) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const h = kind === 'him';
  const wall = h ? pm('#123F52', '#A5684F', warm) : pm('#33386E', '#C08072', warm);
  const sky = h ? ['#0B3140', '#22234E', '#0A1C2C'][night] : '#22234E';
  const wx = h ? 610 : 130;
  return <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={-500} y={-60} width={2100} height={2100} fill={wall} stroke="none" />{N(15).map((i) => <path key={i} d={`M ${-480 + i * 140} -60 V 1180`} stroke={INK} strokeWidth={4} opacity={0.1} />)}
    <defs><clipPath id={`w${id}`}><rect x={wx} y={250} width={340} height={470} rx={10} /></clipPath></defs>
    <rect x={wx} y={250} width={340} height={470} rx={10} fill={sky} /><g clipPath={`url(#w${id})`} stroke="none">{night === 1 ? N(14).map((i) => <circle key={i} cx={wx + 340 * rnd(i)} cy={260 + 300 * rnd(i + 5)} r={2 + 3 * rnd(i + 2)} fill={P.ivory} opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />) : null}{night === 1 && <circle cx={wx + 240} cy={350} r={42} fill={P.ivory} />}{N(6).map((i) => <rect key={i} x={wx - 10 + i * 62} y={560 - 90 * rnd(i + 3)} width={58} height={300} fill="#0A2A3A" />)}{N(14).map((i) => <rect key={`l${i}`} x={wx + 8 + (i % 6) * 62 + 12 * (i % 3)} y={600 + 26 * (i % 5)} width={12} height={14} fill={P.amber} opacity={0.75} />)}{night !== 1 && N(night === 2 ? 26 : 9).map((i) => { const f = (t * (0.9 + rnd(i)) + rnd(i + 3)) % 1; return <path key={`r${i}`} d={`M ${wx + 340 * rnd(i + 6)} ${240 + 480 * f} l -4 34`} stroke="#CFFBF7" strokeWidth={4} opacity={0.5} />; })}</g>
    <path d={`M ${wx + 170} 250 V 720 M ${wx} 485 H ${wx + 340}`} /><rect x={wx} y={250} width={340} height={470} rx={10} fill="none" strokeWidth={14} /><rect x={wx - 24} y={716} width={388} height={24} rx={6} fill={pm('#1E6A78', '#D49A74', warm)} />
    {[-1, 1].map((s) => <path key={s} d={`M ${wx + 170 + s * 120} 222 Q ${wx + 170 + s * (150 + 8 * Math.sin(t * 0.9))} 520 ${wx + 170 + s * (210 + 10 * Math.sin(t * 0.9 + 1))} 850 L ${wx + 170 + s * 270} 850 L ${wx + 170 + s * 240} 222 Z`} fill={h ? pm('#1C7A86', '#E0A06F', warm) : pm('#8A7AC4', '#F0B79E', warm)} />)}<path d={`M ${wx - 90} 218 H ${wx + 430}`} strokeWidth={14} strokeLinecap="round" />
    {h ? <g><rect x={70} y={420} width={380} height={24} fill="#7A5140" />{N(8).map((i) => <rect key={i} x={86 + i * 34} y={420 - 100 - 28 * rnd(i + 2)} width={30} height={100 + 28 * rnd(i + 2)} fill={['#2F67B5', '#E3AC3C', '#1D6A73', '#C96F55', '#EFF7ED'][i % 5]} strokeWidth={6} />)}<circle cx={410} cy={378} r={36} fill="#E58D6C" strokeWidth={6} /><path d="M 376 378 H 444 M 410 343 V 414" strokeWidth={4} /><rect x={100} y={510} width={190} height={236} fill="#EFF7ED" transform="rotate(-2 195 628)" /><path d="M 118 700 L 170 610 L 206 660 L 238 590 L 274 700 Z" fill="#2A8791" strokeWidth={5} /><circle cx={240} cy={566} r={20} fill={P.amber} strokeWidth={5} /></g>
      : <g><path d="M 540 250 Q 700 360 860 270 Q 960 220 1120 300" fill="none" strokeWidth={6} />{N(9).map((i) => { const u = i / 8; const x = lerp(560, 1100, u); const y = 268 + 62 * Math.sin(u * 5.2) * (u < 0.6 ? 1 : 0.4); return <g key={i}><circle cx={x} cy={y + 24} r={46} fill="url(#gA)" stroke="none" opacity={0.6} /><circle cx={x} cy={y + 24} r={11} fill="#FFE9B8" strokeWidth={5} /></g>; })}{[[600, 440, -5, '#F2936F'], [760, 420, 4, '#87C9C4'], [900, 470, -3, '#E3AC3C']].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect width={120} height={146} fill="#F7F1DE" strokeWidth={6} /><rect x={12} y={12} width={96} height={92} fill={c as string} strokeWidth={5} /><path d={i === 1 ? 'M 30 88 q 30 -60 60 0' : 'M 20 90 l 28 -40 l 20 24 l 16 -20 l 14 36'} fill="none" strokeWidth={5} /></g>)}</g>}
    {warm > 0 && <circle cx={540} cy={900} r={700} fill="url(#gA)" stroke="none" opacity={0.28 * warm} />}
    {children}
    <rect x={-500} y={DESK} width={2100} height={900} fill={h ? pm('#1B4C5E', '#A05F44', warm) : pm('#3E3F78', '#B06E58', warm)} /><rect x={-500} y={DESK - 6} width={2100} height={42} fill={h ? pm('#2E7C8C', '#D08C60', warm) : pm('#6A66AE', '#DFA07E', warm)} />
    {[-120, 330, 780].map((x) => <g key={x}><rect x={x} y={1262} width={400} height={150} rx={10} fill={h ? pm('#17404F', '#8F5139', warm) : pm('#35366B', '#9C5F4C', warm)} /><rect x={x + 160} y={1326} width={80} height={16} rx={8} fill={P.mustard} strokeWidth={5} /><rect x={x} y={1440} width={400} height={420} rx={10} fill={h ? pm('#17404F', '#8F5139', warm) : pm('#35366B', '#9C5F4C', warm)} /></g>)}
    {h ? <g><path d="M 176 1104 h 84 l -8 78 h -68 Z" fill="#E58D6C" /><path d="M 192 1104 l -12 -74 M 216 1104 l 4 -92 M 240 1104 l 16 -70" strokeWidth={13} /><path d="M 192 1104 l -12 -74 M 216 1104 l 4 -92 M 240 1104 l 16 -70" stroke={P.mustard} strokeWidth={5} /></g> : <g><path d="M 826 1096 h 96 l -12 86 h -72 Z" fill="#EFF7ED" />{[-46, -18, 12, 42].map((r) => <path key={r} transform={`translate(874 1098) rotate(${r + 2 * Math.sin(t + r)})`} d="M 0 0 Q -30 -60 0 -130 Q 30 -60 0 0 Z" fill="#3FA08C" strokeWidth={6} />)}</g>}
    {top}</g>;
};
