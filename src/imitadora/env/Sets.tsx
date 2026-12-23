import React from 'react';
import {INK} from '../../colapso/components/Stickman';
import {Boards, ChairL, PlantPot, Skyline, Window} from '../../r444/env/Sets';
import {Layer, mixc, rnd, useFlat} from '../../r444/components/flat';
import {SERIF} from '../components/cast';
import {PAL, audio} from '../data/timeline';

const N = (n: number) => Array.from({length: n}).map((_, i) => i);
const Cloud: React.FC<{x: number; y: number; s: number; c: string; o?: number}> = ({x, y, s, c, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M -190 30 Q -200 -20 -130 -24 Q -110 -80 -40 -66 Q 10 -112 70 -62 Q 140 -70 146 -14 Q 206 -8 190 30 Z" fill={c} /><path d="M -190 30 Q -150 6 -96 14 Q -40 -6 24 14 Q 96 -2 190 30 Z" fill="#fff" opacity={0.18} /></g>;
/** Tree with layered foliage. c = [dark, mid, light]. */
export const Tree: React.FC<{x: number; y?: number; s?: number; t: number; i?: number; c?: string[]; dir?: number; bulbs?: boolean}> = ({x, y = 0, s = 1, t, i = 0, c = ['#A8322E', '#D8553A', '#F59A5A'], dir = -1, bulbs}) => {
  const w = (k: number) => Math.sin(t * 1.3 + i + k) * 8 + Math.sin(t * 2.9 + k * 2) * 3;
  const B: [number, number, number][] = [[-140, -640, 140], [140, -650, 146], [0, -780, 172], [-86, -880, 122], [100, -890, 118], [0, -620, 140]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={170} ry={18} fill="#0A0614" opacity={0.25} />
      <path d={`M -30 0 Q -14 -220 ${-22 + w(0) * 0.2} -560 L ${24 + w(0) * 0.2} -560 Q 18 -220 36 0 Z M -6 -380 L -88 -520 L -70 -526 L 4 -420 Z`} fill="#5E3A32" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M ${dir * 14} -20 Q ${dir * 4} -260 ${dir * 10} -540`} stroke="#FFC27A" strokeWidth={7} opacity={0.4} fill="none" />
      <g stroke={INK} strokeWidth={16}>{B.map(([a, b, r], k) => <circle key={k} cx={a + w(k)} cy={b} r={r} fill={c[0]} />)}</g>{B.map(([a, b, r], k) => <circle key={k} cx={a + w(k)} cy={b} r={r} fill={c[0]} />)}
      {B.map(([a, b, r], k) => <circle key={k} cx={a + w(k) + dir * r * 0.18} cy={b - r * 0.16} r={r * 0.76} fill={c[1]} />)}{B.map(([a, b, r], k) => <circle key={k} cx={a + w(k) + dir * r * 0.4} cy={b - r * 0.4} r={r * 0.36} fill={c[2]} opacity={0.85} />)}
      {N(18).map((k) => { const a = k * 2.4; const r = 60 + ((k * 47) % 180); return <path key={k} d={`M ${Math.cos(a) * r + w(k)} ${-760 + Math.sin(a) * r * 0.8} q 10 -14 24 -6 q -8 14 -24 6 Z`} fill={k % 2 ? c[2] : c[0]} />; })}
      {bulbs && N(12).map((k) => <circle key={k} cx={-210 + k * 38 + w(k)} cy={-650 - 90 * Math.sin(k * 0.9)} r={9} fill="#FFF0C0" opacity={0.65 + 0.35 * Math.sin(t * 3 + k)} />)}
    </g>
  );
};
export const LampPost: React.FC<{x: number; y?: number; on: number; s?: number}> = ({x, y = 0, on, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 0 L 0 -860" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M 0 0 L 0 -860" stroke="#5A5478" strokeWidth={12} strokeLinecap="round" /><rect x={-26} y={-56} width={52} height={58} rx={8} fill={INK} /><path d="M -44 -880 L 44 -880 L 34 -970 L -34 -970 Z" fill={on > 0.1 ? '#FFF0C4' : '#9AA0C0'} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M -50 -966 L 50 -966 L 0 -1014 Z" fill={INK} />{on > 0 && <><circle cy={-924} r={170} fill="#FFD48A" opacity={0.16 * on} /><circle cy={-924} r={90} fill="#FFE2A8" opacity={0.25 * on} /></>}</g>
);
const Sky: React.FC<{c: string[]; id: string; t: number; sun?: [number, number, number]; stars?: number; cloud?: string}> = ({c, id, t, sun, stars = 0, cloud}) => (
  <Layer p={0.04}>
    <defs><linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1">{c.map((q, i) => <stop key={i} offset={[0, 0.42, 0.76, 1][i]} stopColor={q} />)}</linearGradient><radialGradient id={`${id}g`}><stop offset="0.12" stopColor="#FFF6DC" stopOpacity={0.95} /><stop offset="0.35" stopColor="#FFD890" stopOpacity={0.5} /><stop offset="1" stopColor="#FFB870" stopOpacity={0} /></radialGradient></defs>
    <rect x={-1700} y={-1900} width={3400} height={1900} fill={`url(#${id}s)`} /><rect x={-1700} y={-2} width={3400} height={1500} fill={c[3]} />
    {stars > 0 && N(60).map((i) => <circle key={i} cx={-900 + rnd(i) * 1800} cy={-1750 + rnd(i + 70) * 1200} r={1.4 + rnd(i + 30) * 2.4} fill="#fff" opacity={stars * (0.3 + 0.4 * Math.abs(Math.sin(t * (0.5 + rnd(i)) + i)))} />)}
    {sun && <><circle cx={sun[0]} cy={sun[1]} r={sun[2] * 4.6} fill={`url(#${id}g)`} /><circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill="#FFF4D6" /></>}
    {N(6).map((i) => <Cloud key={i} x={((i * 420 + t * (10 + i * 2)) % 2600) - 1300} y={-1350 + ((i * 263) % 700)} s={0.9 + rnd(i) * 0.8} c={cloud ?? mixc(c[1], '#FFFFFF', 0.45)} o={0.6} />)}
  </Layer>
);

/* ================================================================== the room where they danced. w 1 = golden sunset, 0 = blue night */
export const Living: React.FC<{t: number; w: number; shadows?: React.ReactNode}> = ({t, w, shadows}) => {
  const sw = 14 * Math.sin(t * 1.1);
  const wall = mixc('#252250', '#D98A5E', w);
  return (
    <>
      <Layer p={0.88}>
        <rect x={-1700} y={-2300} width={3400} height={2400} fill={wall} />{N(18).map((i) => <g key={i}><rect x={-1700 + i * 190} y={-2300} width={88} height={2400} fill="#fff" opacity={0.035} /></g>)}
        <rect x={-1700} y={-330} width={3400} height={270} fill={mixc('#1B183E', '#A85A42', w)} /><rect x={-1700} y={-344} width={3400} height={18} fill={mixc('#4A4580', '#F0B080', w)} />{N(14).map((i) => <rect key={i} x={-1560 + i * 230} y={-300} width={190} height={200} rx={6} fill="none" stroke={INK} strokeWidth={4} opacity={0.18} />)}
        <Window x={-250} y={-1080} w={500} h={640} t={t} warm={w} panes={2} />
        {/* light that the window throws on the wall and curtains that breathe */}
        <path d={`M -310 -1150 Q ${-210 + sw} -800 ${-280 + sw * 1.4} -380 L -420 -380 L -400 -1150 Z`} fill={mixc('#5E3A7A', '#F2D3A8', w)} stroke={INK} strokeWidth={7} /><path d={`M 310 -1150 Q ${210 + sw} -800 ${280 + sw * 1.4} -380 L 420 -380 L 400 -1150 Z`} fill={mixc('#5E3A7A', '#F2D3A8', w)} stroke={INK} strokeWidth={7} />
        {[-370, -340, 340, 370].map((x) => <path key={x} d={`M ${x} -1140 Q ${x + sw * 0.6} -760 ${x + sw} -390`} stroke={INK} strokeWidth={4} opacity={0.3} fill="none" />)}<path d="M -450 -1156 L 450 -1156" stroke={INK} strokeWidth={18} strokeLinecap="round" /><circle cx={-456} cy={-1156} r={15} fill={PAL.gold} stroke={INK} strokeWidth={5} /><circle cx={456} cy={-1156} r={15} fill={PAL.gold} stroke={INK} strokeWidth={5} />
        {/* photos of the two of them */}
        {[[-610, -860, 1], [-620, -590, 0], [620, -900, 0]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i - 1})`}><rect x={-84} y={-100} width={168} height={200} rx={6} fill="#FFF6E6" stroke={INK} strokeWidth={9} /><rect x={-64} y={-80} width={128} height={140} fill={a ? PAL.coral : PAL.gold} /><circle cx={-22} cy={-4} r={26} fill="#FFF8EF" stroke={INK} strokeWidth={5} /><circle cx={24} cy={2} r={25} fill="#FFF8EF" stroke={INK} strokeWidth={5} /><path d="M -48 -10 Q -40 -36 -20 -32 Q 2 -34 4 -8 Q -16 -20 -48 -10 Z" fill={INK} /><path d="M -2 6 Q 0 -30 26 -28 Q 52 -26 50 26 Q 44 -6 20 -8 Q 4 -8 -2 6 Z" fill="#43251A" /></g>)}
        {shadows}
      </Layer>
      <Layer>
        <Boards c={mixc('#2B2658', '#B56A48', w)} />
        <ellipse cx={0} cy={60} rx={560} ry={70} fill={mixc('#4A2A5E', '#C94A4A', w)} /><ellipse cx={0} cy={60} rx={500} ry={58} fill="none" stroke={PAL.gold} strokeWidth={7} strokeDasharray="22 14" opacity={0.7} />
        <PlantPot x={-690} t={t} s={1.5} c={mixc('#2A5A70', '#3F8A5E', w)} />
        <ChairL x={-420} c={mixc('#4A3A82', '#C24E4A', w)} />
        {/* side table with the record player that plays the song */}
        <g transform="translate(470 0)"><ellipse cx={0} cy={4} rx={150} ry={14} fill="#0A0614" opacity={0.35} /><path d="M -100 0 L -92 -230 M 100 0 L 92 -230" stroke={INK} strokeWidth={17} strokeLinecap="round" /><rect x={-136} y={-250} width={272} height={34} rx={8} fill={mixc('#5A3E78', '#8E4E36', w)} stroke={INK} strokeWidth={8} /><rect x={-104} y={-318} width={176} height={68} rx={8} fill={mixc('#3A2C66', '#6E3428', w)} stroke={INK} strokeWidth={8} /><ellipse cx={-22} cy={-322} rx={74} ry={13} fill={INK} /><ellipse cx={-22} cy={-323} rx={24} ry={5} fill={PAL.red} /><path d={`M 56 -330 L 40 -352 L ${-2 + 3 * Math.sin(t * 6)} -330`} stroke={PAL.gold} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        <PlantPot x={720} t={t} s={1.25} c={mixc('#2A5A70', '#4E9C66', w)} />
      </Layer>
      <Layer blend="screen" blur={20} o={0.25 + 0.75 * w}><path d="M -240 -1060 L 240 -1060 L 560 90 L -100 90 Z" fill={mixc('#5A78D8', '#FFCB78', w)} opacity={0.28} /></Layer>
    </>
  );
};

/* ================================================================== shop window at dusk; `glass` is what the pane reflects */
export const ShopWindow: React.FC<{t: number; glass?: React.ReactNode; cold: number}> = ({t, glass, cold}) => {
  const c = mixc('#C9694A', '#3A5470', cold);
  return (
    <>
      <Layer p={0.95}>
        <rect x={-1700} y={-2300} width={3400} height={2400} fill={c} />{N(30).map((r) => N(14).map((q) => <rect key={`${r}${q}`} x={-1500 + q * 220 + (r % 2) * 110} y={-2200 + r * 74} width={210} height={64} rx={4} fill={rnd(r * 14 + q) > 0.5 ? '#fff' : INK} opacity={0.05} />))}
        <rect x={-620} y={-1130} width={1240} height={1000} rx={10} fill={INK} /><rect x={-596} y={-1106} width={1192} height={952} fill="#2A1A2E" />
        <defs><linearGradient id="glz" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FFC27A" /><stop offset="0.6" stopColor="#F2857A" /><stop offset="1" stopColor="#C2506A" /></linearGradient></defs>
        <rect x={-596} y={-1106} width={1192} height={952} fill="url(#glz)" />
        <circle cx={380} cy={-880} r={70} fill="#FFF4D6" opacity={0.95} />{N(9).map((i) => <rect key={i} x={-596 + i * 134} y={-560 - rnd(i + 3) * 260} width={126} height={900} fill="#A8485A" opacity={0.38} />)}<rect x={-596} y={-300} width={1192} height={146} fill="#8E3A4E" opacity={0.6} />
      </Layer>
      {glass}
      <Layer p={0.95}>
        <path d="M -560 -1106 L -380 -1106 L -596 -420 L -596 -1000 Z M -300 -1106 L -240 -1106 L -540 -154 L -596 -154 L -596 -170 Z M 420 -1106 L 596 -1106 L 596 -780 L 300 -154 L 130 -154 Z" fill="#fff" opacity={0.12} />
        <rect x={-6} y={-1106} width={12} height={952} fill={INK} opacity={0.55} />
        <path d="M -680 -1310 L 680 -1310 L 740 -1130 L -740 -1130 Z" fill={PAL.red} stroke={INK} strokeWidth={10} />{N(9).map((i) => <path key={i} d={`M ${-660 + i * 150} -1306 l 75 0 l 8 174 l -84 0 Z`} fill="#FFF6E6" opacity={0.9} />)}
        <rect x={-660} y={-154} width={1320} height={40} fill={mixc('#7A3A34', '#263A54', cold)} stroke={INK} strokeWidth={8} /><rect x={-640} y={-114} width={1280} height={60} fill={mixc('#5E2A2A', '#1C2C44', cold)} />
        {[-790, 790].map((x) => <g key={x}><path d={`M ${x} -1010 q 0 -40 40 -40`} stroke={INK} strokeWidth={12} fill="none" /><circle cx={x} cy={-960} r={44} fill="#FFE2A8" stroke={INK} strokeWidth={8} /><circle cx={x} cy={-960} r={150} fill="#FFD48A" opacity={0.18} /></g>)}
      </Layer>
      <Layer>
        <rect x={-1700} y={-62} width={3400} height={1400} fill={mixc('#B8705A', '#34465E', cold)} />{[-60, 40, 150, 290].map((y, r) => N(18).map((i) => <rect key={`${r}${i}`} x={-1650 + i * 200 + (r % 2) * 100} y={y} width={194} height={[94, 104, 134, 900][r]} fill={INK} opacity={0.06 + 0.05 * ((i + r) % 2)} />))}
        <PlantPot x={-730} t={t} s={1.3} /><PlantPot x={740} t={t} s={1.2} />
      </Layer>
    </>
  );
};

/* ================================================================== four places that remember */
export const Park: React.FC<{t: number}> = ({t}) => (
  <>
    <Sky c={['#7FB4DC', '#F7C6B0', '#FBC48A', '#F59A6A']} id="pk" t={t} sun={[300, -760, 74]} />
    <Layer p={0.3}>{N(8).map((i) => <ellipse key={i} cx={-1300 + i * 380} cy={-150} rx={300} ry={190 + 60 * rnd(i)} fill={mixc('#C8705A', '#F0A070', rnd(i + 3))} />)}</Layer>
    <Layer p={0.7}>{[-760, -250, 330, 800].map((x, i) => <Tree key={x} x={x} y={-90} s={0.8} t={t} i={i} />)}</Layer>
    <Layer><rect x={-1700} y={-110} width={3400} height={1400} fill="#8A9A5A" /><path d="M -1700 -30 Q -400 -70 0 -24 T 1700 -30 L 1700 260 Q 600 200 0 250 T -1700 240 Z" fill="#E8C091" stroke={INK} strokeWidth={5} opacity={0.95} />{N(40).map((i) => <path key={i} d="M 0 0 q 10 -14 24 -6 q -8 14 -24 6 Z" transform={`translate(${-900 + rnd(i) * 1800} ${-90 + rnd(i + 3) * 460}) rotate(${i * 40}) scale(1.3)`} fill={[PAL.red, PAL.orange, PAL.gold][i % 3]} />)}<LampPost x={-560} y={-40} on={0.3} /></Layer>
  </>
);
export const Station: React.FC<{t: number}> = ({t}) => (
  <>
    <Sky c={['#0B1236', '#26306E', '#4A3E8A', '#8A5E9A']} id="st" t={t} stars={1} /><Skyline t={t} c="#262A66" base={-240} />
    <Layer p={0.8}>
      {/* train waiting with its windows lit */}
      <rect x={-1700} y={-760} width={3400} height={600} rx={30} fill="#3E4F92" stroke={INK} strokeWidth={10} /><rect x={-1700} y={-330} width={3400} height={44} fill={PAL.red} />{N(11).map((i) => i % 4 === 3 ? <g key={i}><rect x={-1560 + i * 300} y={-680} width={220} height={510} rx={12} fill="#2C3A72" stroke={INK} strokeWidth={8} /><rect x={-1536 + i * 300} y={-640} width={80} height={220} rx={8} fill="#FFDDA0" /><rect x={-1436 + i * 300} y={-640} width={80} height={220} rx={8} fill="#FFDDA0" /></g> : <g key={i}><rect x={-1560 + i * 300} y={-660} width={230} height={250} rx={16} fill="#FFDDA0" stroke={INK} strokeWidth={8} /><path d={`M ${-1520 + i * 300} -656 l 60 0 l -90 242 l -10 0 l 0 -120 Z`} fill="#fff" opacity={0.3} />{i % 2 === 0 && <path d={`M ${-1490 + i * 300} -412 q 0 -70 46 -76 q -26 -56 24 -60 q 50 4 24 60 q 46 6 46 76 Z`} fill="#6E4A6A" />}</g>)}
    </Layer>
    <Layer><rect x={-1700} y={-90} width={3400} height={1400} fill="#4A4A82" /><rect x={-1700} y={-90} width={3400} height={26} fill={PAL.gold} />{N(16).map((i) => <rect key={i} x={-1600 + i * 220} y={-60} width={5} height={800} fill={INK} opacity={0.25} />)}
      {[-520, 560].map((x) => <g key={x}><rect x={x - 34} y={-1500} width={68} height={1420} fill="#5C62A8" stroke={INK} strokeWidth={9} /><rect x={x - 52} y={-130} width={104} height={56} fill="#3A3F78" stroke={INK} strokeWidth={8} /></g>)}
      <g transform="translate(40 -1080)"><path d="M -160 -500 L -160 -60 M 160 -500 L 160 -60" stroke={INK} strokeWidth={10} /><rect x={-220} y={-70} width={440} height={130} rx={16} fill={INK} /><circle cx={-130} cy={-4} r={44} fill="#FFF6E6" /><path d="M -130 -4 L -130 -34 M -130 -4 L -110 6" stroke={INK} strokeWidth={6} strokeLinecap="round" /><text x={60} y={20} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={66} fill={PAL.gold}>21:47</text></g></Layer>
  </>
);
export const Flowers: React.FC<{t: number}> = ({t}) => (
  <>
    <Layer p={0.9}><rect x={-1700} y={-2300} width={3400} height={2400} fill="#5E8A78" />{N(20).map((i) => <rect key={i} x={-1700 + i * 170} y={-2300} width={8} height={2400} fill={INK} opacity={0.12} />)}
      <rect x={-640} y={-1000} width={1280} height={860} rx={12} fill="#FFE0AE" stroke={INK} strokeWidth={14} />
      {[-820, -560, -300].map((y, r) => <g key={y}><rect x={-600} y={y} width={1200} height={22} fill="#A8683E" stroke={INK} strokeWidth={6} />{N(9).map((i) => <g key={i} transform={`translate(${-530 + i * 132} ${y})`}><path d="M -34 -58 L 34 -58 L 26 0 L -26 0 Z" fill={['#C24E4A', '#4F7CA8', '#F2BE6A'][(i + r) % 3]} stroke={INK} strokeWidth={5} />{[-26, 0, 26].map((q) => <g key={q}><path d={`M ${q * 0.6} -56 L ${q} -96`} stroke="#3E8A5A" strokeWidth={6} /><circle cx={q + 1.6 * Math.sin(t * 1.6 + i + q)} cy={-104} r={17} fill={[PAL.red, PAL.pink, '#FFF6E6', PAL.orange][(i + r + (q > 0 ? 1 : 0)) % 4]} stroke={INK} strokeWidth={4} /></g>)}</g>)}</g>)}
      <path d="M -720 -1240 L 720 -1240 L 780 -1010 L -780 -1010 Z" fill="#F7B2B8" stroke={INK} strokeWidth={10} />{N(8).map((i) => <path key={i} d={`M ${-700 + i * 180} -1236 l 90 0 l 10 222 l -98 0 Z`} fill="#FFF6E6" />)}<text x={0} y={-1290} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={110} fill="#FFF6E6" stroke={INK} strokeWidth={12} paintOrder="stroke">Flores</text></Layer>
    <Layer><rect x={-1700} y={-70} width={3400} height={1300} fill="#C79A78" />{N(16).map((i) => <rect key={i} x={-1600 + i * 220} y={-70} width={5} height={800} fill={INK} opacity={0.18} />)}{[-520, 520].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M -80 -150 L 80 -150 L 62 0 L -62 0 Z" fill="#8E9AA8" stroke={INK} strokeWidth={8} />{N(7).map((i) => <g key={i}><path d={`M ${-50 + i * 17} -148 L ${-78 + i * 26} -250`} stroke="#3E8A5A" strokeWidth={7} /><circle cx={-78 + i * 26} cy={-260 - (i % 2) * 26} r={27} fill={i % 2 ? PAL.red : '#F2776A'} stroke={INK} strokeWidth={5} /></g>)}</g>)}</Layer>
  </>
);
/* ================================================================== the bench under the rain */
export const BenchNight: React.FC<{t: number}> = ({t}) => (
  <>
    <Sky c={['#090E2A', '#1B2558', '#33306E', '#5A4684']} id="bn" t={t} stars={0.4} cloud="#2C3468" /><Skyline t={t} c="#20265E" base={-160} />
    <Layer p={0.75}>{[-700, -80, 640].map((x, i) => <Tree key={x} x={x} y={-70} s={0.95} t={t} i={i} c={['#2A2A5E', '#45407E', '#6E62A8']} dir={1} />)}</Layer>
    <Layer><rect x={-1700} y={-86} width={3400} height={1500} fill="#2B2F63" /><rect x={-1700} y={-90} width={3400} height={14} fill="#5C62A0" />{[20, 130, 270].map((y, r) => N(16).map((i) => <rect key={`${r}${i}`} x={-1600 + i * 220 + (r % 2) * 110} y={y - 110} width={4} height={110} fill={INK} opacity={0.3} />))}
      {[[-250, 190, 300], [330, 120, 240], [60, 380, 420]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#5E6CB8" opacity={0.5} /><ellipse cx={x + 40} cy={y - 4} rx={w * 0.4} ry={w * 0.03} fill="#FFE2A8" opacity={0.5} /></g>)}
      <LampPost x={430} y={-30} on={1} /></Layer>
    <Layer blend="screen" blur={8}><path d="M 396 -920 L 464 -920 L 760 60 L 60 60 Z" fill="#FFD48A" opacity={0.17} /><ellipse cx={420} cy={40} rx={380} ry={52} fill="#FFD48A" opacity={0.22} /><rect x={404} y={50} width={50} height={420} rx={24} fill="#FFD48A" opacity={0.25} /></Layer>
    <Layer>{[-1, 1].map((q) => <path key={q} d={`M ${q * 250} 0 L ${q * 250} -330`} stroke={INK} strokeWidth={19} strokeLinecap="round" />)}{[-326, -274, -222].map((y) => <rect key={y} x={-310} y={y} width={620} height={36} rx={10} fill="#8A5A5E" stroke={INK} strokeWidth={7} />)}<rect x={-318} y={-164} width={636} height={36} rx={10} fill="#A8706E" stroke={INK} strokeWidth={7} /><path d="M -306 -160 L 306 -160" stroke="#D5E2FF" strokeWidth={4} opacity={0.5} /></Layer>
  </>
);
/* ================================================================== the bandstand of the first dance. w 1 golden dawn, 0 blue */
export const Kiosk: React.FC<{t: number; w: number}> = ({t, w}) => {
  const a = audio(t);
  const wood = mixc('#4C5C8E', '#F4DDB8', w);
  return (
    <>
      <Sky c={[mixc('#15234E', '#8FB8E8', w), mixc('#2A3F78', '#F9C9C0', w), mixc('#46609A', '#FFD78E', w), mixc('#6A84B4', '#FFB868', w)]} id={`kk${Math.round(w * 20)}`} t={t} sun={w > 0.15 ? [0, -470 - 60 * w, 96] : undefined} />
      <Layer p={0.3} blur={1.5}>{N(9).map((i) => <path key={i} d={`M ${-1500 + i * 360} -130 q 190 ${-170 - 130 * rnd(i)} 400 0 Z`} fill={mixc('#33467E', '#E89A7A', w)} />)}</Layer>
      <Layer p={0.65}>{[-820, -560, 560, 830].map((x, i) => <Tree key={x} x={x} y={-80} s={0.85} t={t} i={i} c={[mixc('#26386A', '#C2503E', w), mixc('#3C5488', '#E8805A', w), mixc('#5A76A8', '#FFC07A', w)]} />)}</Layer>
      <Layer>
        <rect x={-1700} y={-90} width={3400} height={1500} fill={mixc('#34507A', '#9CAA62', w)} /><rect x={-560} y={-60} width={1120} height={130} rx={10} fill={mixc('#3E4E80', '#E2B98C', w)} stroke={INK} strokeWidth={9} /><rect x={-620} y={66} width={1240} height={60} rx={8} fill={mixc('#34436F', '#C99A72', w)} stroke={INK} strokeWidth={8} /><rect x={-1700} y={126} width={3400} height={1300} fill={mixc('#2E4066', '#D8B088', w)} />{N(14).map((i) => <rect key={i} x={-540 + i * 80} y={-56} width={4} height={122} fill={INK} opacity={0.2} />)}
        {[-520, 520].map((x) => <g key={x}><rect x={x - 26} y={-1010} width={52} height={960} fill={wood} stroke={INK} strokeWidth={8} /><rect x={x - 42} y={-1030} width={84} height={34} fill={wood} stroke={INK} strokeWidth={7} /><rect x={x - 42} y={-90} width={84} height={34} fill={wood} stroke={INK} strokeWidth={7} /></g>)}
        {[-1, 1].map((q) => <g key={q}><rect x={q > 0 ? 300 : -494} y={-300} width={194} height={22} fill={wood} stroke={INK} strokeWidth={6} />{N(5).map((i) => <rect key={i} x={(q > 0 ? 316 : -478) + i * 40} y={-278} width={14} height={216} fill={wood} stroke={INK} strokeWidth={5} />)}</g>)}
        <path d="M -640 -1026 Q -330 -1090 0 -1400 Q 330 -1090 640 -1026 Q 0 -1060 -640 -1026 Z" fill={mixc('#4A2A5E', '#C2413E', w)} stroke={INK} strokeWidth={10} strokeLinejoin="round" />{[-320, -110, 110, 320].map((x) => <path key={x} d={`M 0 -1396 Q ${x * 0.7} -1140 ${x * 1.6} -1044`} stroke={INK} strokeWidth={5} opacity={0.35} fill="none" />)}<circle cy={-1412} r={22} fill={PAL.gold} stroke={INK} strokeWidth={6} />
        <path d="M -510 -980 Q -255 -850 0 -960 Q 255 -850 510 -980" stroke={INK} strokeWidth={5} fill="none" />{N(13).map((i) => { const x = -480 + i * 80; const k = ((x + 510) % 510) / 510; return <g key={i} transform={`translate(${x} ${-970 + 4 * k * (1 - k) * 92})`}><circle r={26} fill="#FFE2A8" opacity={(0.12 + 0.14 * a.pulse) * (0.4 + 0.6 * w)} /><circle r={11} fill={mixc('#7C90C0', '#FFF4D0', w)} stroke={INK} strokeWidth={4} /></g>; })}
      </Layer>
      {w > 0.1 && <Layer blend="screen" blur={22} o={w}><path d="M -60 -560 L 60 -560 L 620 160 L -620 160 Z" fill="#FFD890" opacity={0.26} /></Layer>}
    </>
  );
};
export {Sky, useFlat};
