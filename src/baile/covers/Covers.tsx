import React from 'react';
import {AbsoluteFill} from 'remotion';
import {P} from '../data/timeline';
import {Burst, Chair, Couple, Defs, FACE, Film, HAND, Her, Him, INK, N, Palm, Paper, Sc, Vinyl, Word, heart, rnd} from '../components/kit';

const Title: React.FC<{y: number; c?: string; c2?: string; hand?: string}> = ({y, c = P.ivory, c2 = P.red, hand = P.ivory}) => (
  <g><Word text="BAILE" y={y} w={700} fill={c} /><Word text="INoLVIDABLE" y={y + 158} w={960} fill={c2} /><Word text="BAD BUNNY" f="A" y={y + 236} w={330} track={9} fill={hand} /></g>
);
const Tag: React.FC<{c: string; y?: number}> = ({c, y = 1800}) => <text x={540} y={y} textAnchor="middle" fontFamily={HAND} fontSize={42} fill={c} opacity={0.6}>@terecordehoy</text>;
/** A — the last dance on the record. */
export const CoverA: React.FC = () => {
  const t = 24.05;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 56%, #2A1620 0%, #0D0C10 60%, #050506 100%)'}}><Defs t={1} />
      <Sc>
        <Vinyl x={540} y={1180} r={470} rot={-14} t={1} />{N(7).map((i) => <ellipse key={i} cx={540} cy={1390} rx={470 * (0.44 + i * 0.08)} ry={470 * (0.44 + i * 0.08) * 0.18} fill="none" stroke={i % 2 ? P.yellow : P.ivory} strokeWidth={4} opacity={0.85} />)}
        <Burst x={540} y={1180} a={0.62} n={90} pow={1.0} s={2.3} seed={3} />
        <Title y={440} />
        <Couple t={t} x={540} y={1430} s={1.02} st="sticker" rim={1.4} rimColor={P.orange} gap={262} />
        {N(9).map((i) => <path key={i} d="M 0 0 Q 12 -17 30 -8 Q 34 8 16 13 Q 4 12 0 0 Z" transform={`translate(${[90, 210, 860, 980, 330, 700, 540, 60, 930][i]} ${[1330, 1560, 1520, 1290, 1640, 1660, 1590, 1000, 960][i]}) rotate(${i * 47}) scale(3)`} fill={i % 2 ? P.red : '#FF5470'} />)}
      </Sc><Tag2 c={P.ivory} /><Film t={1} dark /></AbsoluteFill>
  );
};
const Tag2: React.FC<{c: string; y?: number}> = (p) => <Sc><Tag {...p} /></Sc>;
/** B — a head full of her. */
export const CoverB: React.FC = () => {
  const t = 24.05;
  const M: [number, number, number, string][] = [[250, 690, 128, P.orange], [520, 590, 146, P.red], [800, 690, 132, P.blue], [350, 910, 118, P.violet], [720, 920, 122, P.green]];
  return (
    <AbsoluteFill><Paper o={0.55} /><Defs t={1} />
      <Sc>
        <Him t={t} x={540} y={2560} s={2.5} st="pencil" gaze={{x: 0, y: -0.8}} face={{...FACE.wistful, smile: 0.25}} />
        <path d="M 236 1030 C 60 960 60 700 210 610 C 260 430 460 380 560 440 C 720 380 920 470 910 630 C 1040 740 1010 950 856 1020 C 700 1090 400 1090 236 1030 Z" fill="#FFFDF8" stroke={INK} strokeWidth={13} filter="url(#boil)" />
        {M.map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={r + 9} fill={INK} /><clipPath id={`mb${i}`}><circle r={r} /></clipPath><g clipPath={`url(#mb${i})`}><rect x={-r} y={-r} width={2 * r} height={2 * r} fill={c} /><circle cx={r * 0.4} cy={-r * 0.45} r={r * 0.24} fill="#FFF3CF" /><rect x={-r} y={r * 0.62} width={2 * r} height={r} fill="#000" opacity={0.25} />
          {i === 1 ? <g><Him t={t} x={-34} y={122} s={0.33} close={1} turn={0.5} face={{...FACE.tender, happy: 0}} pose={{tilt: 8, handR: {x: 186, y: -400}}} seed={31} /><Her t={t} x={32} y={122} s={0.33} close={1} turn={-0.5} face={{...FACE.tender, happy: 0}} pose={{tilt: -10, handL: {x: -188, y: -430}}} seed={32} /></g> : i === 2 ? <Her t={t} x={0} y={230} s={0.54} face={FACE.happy} seed={33} wind={0.6} /> : <Couple t={t + i * 0.5} x={0} y={r * 0.86} s={0.3} seed={40 + i * 5} />}
        </g></g>)}
        {N(16).map((i) => <path key={i} d={heart(12 + 16 * rnd(i))} transform={`translate(${70 + rnd(i + 2) * 940} ${430 + rnd(i + 5) * 680}) rotate(${(rnd(i) - 0.5) * 60})`} fill={P.red} />)}
        <rect x={0} y={1370} width={1080} height={380} fill={P.ivory} filter="url(#torn)" /><Title y={1540} c={P.black} hand={P.black} />
      </Sc><Tag2 c={P.black} y={1856} /><Film t={1} dark={false} /></AbsoluteFill>
  );
};
/** C — the two chairs. */
export const CoverC: React.FC = () => {
  const t = 3;
  return (
    <AbsoluteFill><Defs t={1} />
      <Sc>
        <defs><linearGradient id="cvs" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4A2A8E" /><stop offset="0.34" stopColor="#C9355E" /><stop offset="0.58" stopColor="#FF7038" /><stop offset="0.72" stopColor="#FFC857" /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#cvs)" /><circle cx={540} cy={920} r={250} fill="#FFF3CF" /><circle cx={540} cy={920} r={340} fill="#FFF3CF" opacity={0.2} />
        <Palm x={110} y={1290} s={0.86} t={t} /><g transform="translate(980 1290) scale(-0.92 0.92)"><Palm x={0} y={0} t={t} i={2} /></g>
        <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M 230 1280 V 960 H 850 V 1280 Z" fill="#267D62" /><path d="M 170 976 L 320 800 H 760 L 910 976 Z" fill="#8E1F38" />{N(11).map((i) => <path key={i} d={`M ${240 + i * 60} 968 L ${344 + i * 39} 810`} strokeWidth={4} opacity={0.45} />)}{[350, 730].map((x) => <g key={x}><rect x={x - 56} y={1040} width={112} height={124} fill="#FFE9A8" /><path d={`M ${x} 1040 V 1164 M ${x - 56} 1102 H ${x + 56}`} strokeWidth={5} /></g>)}<path d="M 490 1280 V 1036 H 590 V 1280 Z" fill="#FFC857" /><path d="M -20 1280 Q 540 1250 1100 1280 V 1940 H -20 Z" fill="#1C5A47" /></g>
        {N(30).map((i) => <path key={i} d="M 0 0 q -6 -20 -12 -26 M 0 0 q 2 -22 0 -32 M 0 0 q 8 -18 14 -24" transform={`translate(${rnd(i) * 1080} ${1340 + rnd(i + 3) * 340})`} stroke="#0F3A2D" strokeWidth={6} strokeLinecap="round" fill="none" />)}
        <Chair x={320} y={1590} s={1.16} /><Chair x={770} y={1590} s={1.16} />
        <Him t={t} x={320} y={1586} s={1.12} seat={178} turn={0.65} gaze={{x: 0.85, y: 0.1}} dir={1} rim={1.6} rimColor={P.yellow} face={{...FACE.wistful, smile: 0.12, wet: 0.6}} pose={{tilt: 4, handL: {x: -52, y: -290}, handR: {x: 206, y: -286}}} />
        {/* only her shadow is left on the other chair */}
        <g opacity={0.62}><Her t={t} x={770} y={1586} s={1.12} seat={178} st="silK" turn={-0.4} pose={{tilt: -5, handL: {x: -100, y: -290}, handR: {x: 52, y: -290}}} wind={0.4} /></g>
        <Title y={330} c={P.ivory} c2={P.yellow} />
      </Sc><Tag2 c={P.ivory} /><Film t={1} dark /></AbsoluteFill>
  );
};
