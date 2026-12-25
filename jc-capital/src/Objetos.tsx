import React from 'react';
import {INK, clamp, lerp, mix, wob} from './m';
import {BOLSA} from './textos';
export const F = 'Montserrat';
const ST = {stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const NARANJA = '#F47C20', CREMA = '#FFF3DD';
const picos = (R: number, r: number, n = 5, a0 = -90) => Array.from({length: n * 2}, (_, i) => {const a = ((a0 + (i * 180) / n) * Math.PI) / 180, q = i % 2 ? r : R; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(2)} ${(Math.sin(a) * q).toFixed(2)}`;}).join('') + 'Z';
/** Estrella de papel. r = radio exterior. */
export const Estrella: React.FC<{x: number; y: number; r: number; giro?: number; ojos?: number; sq?: number; feliz?: boolean; gx?: number; gy?: number; brillo?: number; doblez?: number}> = ({x, y, r, giro = 0, ojos = 1, sq = 1, feliz, gx = 0, gy = 0, brillo = 0.6, doblez = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    {brillo > 0 && <circle r={105} fill="url(#halo)" opacity={brillo} />}
    <g transform={`rotate(${giro}) skewX(${doblez * 14}) scale(${(1 / Math.sqrt(sq)) * (1 - doblez * 0.15)} ${sq})`}>
      <path d={picos(50, 27)} transform="translate(3 5)" fill="#4a1c10" opacity={0.35} strokeWidth={9} stroke="#4a1c10" strokeLinejoin="round" />
      <path d={picos(50, 27)} fill="#FFC84A" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d={picos(50, 27)} fill="#FFC84A" stroke={NARANJA} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M0-49L16-22L0 0Z" fill="#F9A93A" opacity={0.75} />)}
      {[-1, 1].map((q) => feliz ? <path key={q} d={`M${q * 11 - 6} 0Q${q * 11}-9 ${q * 11 + 6} 0`} {...ST} strokeWidth={3.6} fill="none" /> : ojos < 0.2 ? <path key={q} d={`M${q * 11 - 6}-1Q${q * 11} 4 ${q * 11 + 6}-1`} {...ST} strokeWidth={3.4} fill="none" /> : <g key={q}><ellipse cx={q * 11} cy={-2} rx={6.5} ry={7.5 * Math.min(1.1, ojos)} fill="#fff" {...ST} strokeWidth={2.4} /><circle cx={q * 11 + gx * 2.5} cy={-2 + gy * 2.5} r={3.5} fill={INK} /><circle cx={q * 11 + gx * 2.5 + 1.2} cy={-3.4 + gy * 2.5} r={1.2} fill="#fff" /></g>)}
      <ellipse cx={-19} cy={8} rx={4.5} ry={3} fill="#F0602F" opacity={0.55} /><ellipse cx={19} cy={8} rx={4.5} ry={3} fill="#F0602F" opacity={0.55} />
      <path d="M-7 9Q0 17 7 9Z" fill="#7A1F22" {...ST} strokeWidth={2.8} />
    </g>
  </g>
);
export const Estela: React.FC<{pos: (t: number) => {x: number; y: number}; t: number; r: number; dur?: number}> = ({pos, t, r, dur = 0.5}) => {
  const n = 22, q = Array.from({length: n + 1}, (_, i) => pos(t - (i / n) * dur));
  const largo = q.slice(1).reduce((a, p, i) => a + Math.hypot(p.x - q[i].x, p.y - q[i].y), 0);
  const o = clamp((largo - r * 2) / (r * 5));
  if (o <= 0) return null;
  return <g opacity={o}>{q.slice(1).map((p, i) => <path key={i} d={`M${q[i].x} ${q[i].y}L${p.x} ${p.y}`} stroke={mix('#FFD25E', NARANJA, i / 8)} strokeWidth={r * 1.1 * (1 - i / n)} strokeLinecap="round" opacity={0.9 - (i / n) * 0.7} />)}{q.filter((_, i) => i % 3 === 1).map((p, i) => <path key={i} transform={`translate(${p.x + Math.sin(i * 9 + t * 3) * r * 0.8} ${p.y + Math.cos(i * 5) * r * 0.7}) scale(${(r / 90) * (1 - i / 9)}) rotate(${t * 200 + i * 40})`} d={picos(26, 9, 4)} fill="#FFF0B8" />)}</g>;
};
const Flor = ({x, y, c, k = 1}: {x: number; y: number; c: string; k?: number}) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d={picos(11, 4.5, 8)} fill={c} /><circle r={2.6} fill="#F7E08A" /></g>;
const Calceta = ({x, y, q}: {x: number; y: number; q: number}) => <g transform={`translate(${x} ${y}) scale(${q} 1)`}><path d="M-5-10H6V4Q16 7 15 13Q13 17 4 15Q-6 13-5 2Z" fill="#D93A32" /><rect x={-7} y={-13} width={15} height={6} rx={3} fill="#FFF3DD" /><path d="M9 6Q15 8 14 13" stroke="#2E7D4F" strokeWidth={2.6} fill="none" /></g>;
const Gnomo = ({x, y}: {x: number; y: number}) => <g transform={`translate(${x} ${y})`}><path d="M-11 0Q0-26 11 0Z" fill="#D93A32" /><circle cy={-15} r={3} fill="#FFF3DD" /><circle cy={5} r={9} fill="#F6D2B0" /><path d="M-9 6Q0 22 9 6Q0 12-9 6Z" fill="#fff" /><circle cx={-3.4} cy={3} r={1.2} fill={INK} /><circle cx={3.4} cy={3} r={1.2} fill={INK} /><circle cy={6} r={2} fill="#E8635A" /></g>;
const Tambor = ({x, y}: {x: number; y: number}) => <g transform={`translate(${x} ${y})`}><path d="M-10-5L-7 9H7L10-5Z" fill="#D93A32" /><path d="M-9-4L-4 8L0-4L4 8L9-4" stroke="#FFF3DD" strokeWidth={1.8} fill="none" /><ellipse cy={-5} rx={10} ry={3.6} fill="#FFF3DD" stroke="#2E7D4F" strokeWidth={1.8} /><path d="M-9-15L2-7M9-15L-2-7" stroke="#2E7D4F" strokeWidth={1.8} strokeLinecap="round" /></g>;
const Caja = ({x, y, c}: {x: number; y: number; c: string}) => <g transform={`translate(${x} ${y})`}><rect x={-9} y={-7} width={18} height={16} rx={1.5} fill={c} /><path d="M0-7V9M-9 1H9" stroke="#FFF3DD" strokeWidth={2.6} /><path d="M0-7Q-9-16-8-8M0-7Q9-16 8-8" stroke="#D93A32" strokeWidth={2.4} fill="none" /></g>;
const Corazon = ({x, y, k = 1}: {x: number; y: number; k?: number}) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 8Q-13-2-7-8Q-2-11 0-5Q2-11 7-8Q13-2 0 8Z" fill="#D93A32" />;
/** Punto (0,0) = agarre del asa. Papel: 190 × 238 desde y = 48. */
export const ALTO_ESTRELLA = 92;
export const BolsaArbol: React.FC<{luz: number; t: number; paraTi?: boolean; tapa?: boolean}> = ({luz, t, tapa}) => {
  const focos = Array.from({length: 7}, (_, i) => i).flatMap((i) => {const y = 272 - i * 25, w = 84 - i * 11.5; return Array.from({length: Math.max(2, 7 - i)}, (_, j, ) => {const n = Math.max(2, 7 - i); const u = j / (n - 1); return {x: lerp(-w, w, u), y: y + Math.sin(u * Math.PI) * 7, f: i / 6, c: ['#FFD25E', '#FF7A4D', '#7FE08A', '#FFF0B8'][(i + j) % 4]};});});
  return (
    <g>
      <path d="M-30 52C-30 8-16-2 0-2C16-2 30 8 30 52" stroke={INK} strokeWidth={9} fill="none" /><path d="M-30 52C-30 8-16-2 0-2C16-2 30 8 30 52" stroke="#A9794A" strokeWidth={4.5} fill="none" />
      <path d="M95 48L112 60V280L95 288Z" fill="#9CC63C" {...ST} strokeWidth={5} /><path d="M-95 48H95V288H-95Z" fill="#C99C68" {...ST} strokeWidth={5.5} />
      <path d="M-95 48H95V54H-95Z" fill="#9CC63C" /><path d="M-92 60V285M-60 50Q-66 150-58 286M70 50Q64 180 72 286" stroke="#B5864F" strokeWidth={2} fill="none" opacity={0.5} />
      <g fontFamily={F} fontWeight={900} fill="#23694B" fontSize={15}><text x={-88} y={76} fontSize={12}>{BOLSA.saludo[0]}</text><text x={-88} y={87} fontSize={9.6}>{BOLSA.saludo[1]}</text><text x={-88} y={98} fontSize={8} fill="#FFF3DD" fontWeight={700}>{BOLSA.todos}</text></g>
      <path d="M44 74H84M44 84H84" stroke="#23694B" strokeWidth={1.4} />
      <g transform={`translate(0 ${ALTO_ESTRELLA})`}><path d={picos(30, 17)} fill="#F6E3B4" stroke="#A9C65A" strokeWidth={3} strokeLinejoin="round" strokeDasharray="5 3" /><text y={-1} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={11.5} fill="#C4401C">Para</text><text y={10.5} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={12.5} fill="#C4401C">ti</text></g>
      <path d="M0 126V282" stroke="#8DAF3A" strokeWidth={3} opacity={0.7} />
      {[-13, 13].map((x) => <g key={x} transform={`translate(${x} 132)`}><rect x={-3} y={-6} width={6} height={13} fill="#FFF3DD" /><path d="M0-7Q-4-12 0-16Q4-12 0-7Z" fill="#E8632F" /><path d="M-8 8H8" stroke="#23694B" strokeWidth={4} strokeLinecap="round" /></g>)}
      <Flor x={0} y={155} c="#D93A32" k={1.05} /><Flor x={-27} y={156} c="#FFF3DD" k={0.85} /><Flor x={27} y={156} c="#FFF3DD" k={0.85} />
      <Tambor x={-37} y={184} /><Tambor x={37} y={184} /><path d="M0 172L9 182L0 192L-9 182Z" fill="#5FA046" /><path d="M0 176L5 182L0 188L-5 182Z" fill="#FFF3DD" />
      <Caja x={-17} y={208} c="#23694B" /><Caja x={17} y={208} c="#5FA046" />
      {[-52, 52].map((x) => <g key={x} transform={`translate(${x} 208)`}><circle cy={-4} r={10} fill="#D93A32" /><path d="M-5-12Q-8-3-3 5M5-12Q8-3 3 5" stroke="#F7E08A" strokeWidth={2.6} fill="none" /><path d="M-5 6L-3 13H3L5 6" fill="#8A5A30" /></g>)}
      <Gnomo x={-70} y={240} /><Gnomo x={70} y={240} /><Calceta x={-38} y={240} q={1} /><Calceta x={38} y={240} q={-1} />
      <path d="M0 254V224M0 246L-12 232M0 246L12 232M0 236L-8 226M0 236L8 226" stroke="#FFF3DD" strokeWidth={2.8} strokeLinecap="round" />{[[-12, 232], [12, 232], [0, 224], [-8, 226], [8, 226]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill="#D93A32" />)}
      <Corazon x={0} y={270} k={0.95} />{[-78, -56, -34, 34, 56, 78].map((x, i) => <g key={x} transform={`translate(${x} 272)`}><path d="M0-9L9 0L0 9L-9 0Z" fill={i % 2 ? '#D93A32' : '#23694B'} /><path d="M0-4L4 0L0 4L-4 0Z" fill="#FFF3DD" /></g>)}
      {focos.map((f, i) => {const k = clamp((luz - f.f * 0.86) / 0.14); return <g key={i}>{k > 0 && <circle cx={f.x} cy={f.y} r={15 + 2 * Math.sin(t * 6 + i)} fill="url(#halo)" opacity={k} />}<circle cx={f.x} cy={f.y} r={2 + k * 1.5} fill={mix('#E8CFA0', f.c, k)} stroke={INK} strokeWidth={0.9} strokeOpacity={0.15 + k * 0.4} />{k > 0 && <circle cx={f.x - 0.8} cy={f.y - 0.9} r={1.2} fill="#fff" opacity={k} />}</g>;})}
      {tapa && <path d="M-95 48H95V62H-95Z" fill="#C99C68" stroke="none" />}
    </g>
  );
};
/** Bolsa kraft con lazo; h = hundimiento 0..1 del lazo. */
export const LAZO = {x: -36, y: 66};
export const BolsaLazo: React.FC<{h: number; t: number}> = ({h, t}) => (
  <g>
    <path d="M95 44L110 56V262L95 272Z" fill="#9C6E40" {...ST} strokeWidth={5} /><path fillRule="evenodd" d="M-95 -22H95V272H-95ZM-34 -4Q-36 14-22 14H22Q36 14 34 -4Q30-12 20-12H-20Q-30-12-34-4Z" fill="#C69558" {...ST} strokeWidth={5.5} />
    <path d="M-95 232H95M-58-18Q-64 120-56 268M72-18Q66 130 74 268" stroke="#A87A42" strokeWidth={3} fill="none" opacity={0.65} />
    <g transform={`translate(${LAZO.x} ${LAZO.y + h * 13}) scale(${1 + h * 0.2} ${1 - h * 0.45})`}>
      <path d="M-6 6L-28 74L-10 64L2 80L6 8ZM8 6L36 62L38 42L56 46L14 0Z" fill="#17724A" {...ST} strokeWidth={5} />
      <path d={`M0 0C-22-36-62-34-60-6C-58 20-22 18 0 0C22-36 60-34 58-6C56 20 22 18 0 0Z`} fill="#1F8A5A" {...ST} strokeWidth={5.5} /><path d="M-48-8Q-32-20-14-6M46-8Q30-20 14-6" stroke="#6FC79A" strokeWidth={4} fill="none" strokeLinecap="round" /><ellipse rx={12} ry={14} fill="#17724A" {...ST} strokeWidth={5} />
    </g>
  </g>
);
export const BolsaGuitarras: React.FC = () => (
  <g><path d="M-20 34C-20 4-10-4 0-4C10-4 20 4 20 34" stroke={INK} strokeWidth={11} fill="none" /><path d="M-20 34C-20 4-10-4 0-4C10-4 20 4 20 34" stroke="#D93A32" strokeWidth={5.5} fill="none" /><path d="M-52 30H52V186H-52Z" fill="#33333F" {...ST} strokeWidth={5.5} /><path d="M-49 150H49V183H-49Z" fill="#8E2430" /><path d="M-49 60L0 34L49 60M-49 104L0 78L49 104" stroke="#5A5A6C" strokeWidth={3} fill="none" />
    {[[-15, -12, '#D93A32'], [16, 12, '#E9E2D2']].map(([x, a, c]: any) => <g key={x} transform={`translate(${x} 142) rotate(${a})`}><rect x={-3} y={-88} width={6} height={70} fill="#9A6A3A" {...ST} strokeWidth={2.6} /><rect x={-6} y={-100} width={12} height={15} rx={3} fill="#5A3A22" {...ST} strokeWidth={2.6} /><path d="M0-24Q-14-32-15-20Q-9-11-17 0Q-20 20 0 20Q20 20 17 0Q9-11 15-20Q14-32 0-24Z" fill={c} {...ST} strokeWidth={3.4} /><circle cy={0} r={4.6} fill={INK} /><path d="M-6 11H6" {...ST} strokeWidth={2.6} /></g>)}
    <path d="M-34 38L-18 54L-34 70L-50 54Z" fill="#D93A32" stroke="#fff" strokeWidth={2} /><path d="M34 142L50 158L34 174L18 158Z" fill="#D93A32" stroke="#fff" strokeWidth={2} /><path d="M-41 54H-27M-38 60H-30M27 156H41M29 162H39" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /></g>
);
export const BolsaNieve: React.FC = () => (
  <g><path d="M-18 32C-18 4-9-4 0-4C9-4 18 4 18 32" stroke={INK} strokeWidth={10} fill="none" /><path d="M-18 32C-18 4-9-4 0-4C9-4 18 4 18 32" stroke="#F2DDC0" strokeWidth={5} fill="none" /><path d="M-50 28H50V172H-50Z" fill="#D9282E" {...ST} strokeWidth={5.5} />
    {[[-36, 44], [-14, 54], [12, 42], [36, 54], [-34, 78], [36, 88]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M-7 0H7M0-7V7M-5-5L5 5M5-5L-5 5" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />)}
    <path d="M-47 138Q-20 122 0 134Q24 122 47 136V169H-47Z" fill="#F7F3EA" /><circle cy={124} r={22} fill="#fff" {...ST} strokeWidth={4} /><circle cy={90} r={16} fill="#fff" {...ST} strokeWidth={4} /><path d="M-15 80H15M-10 80V62H10V80" fill="#2E7D4F" {...ST} strokeWidth={4} /><circle cx={-5} cy={88} r={2.2} fill={INK} /><circle cx={6} cy={88} r={2.2} fill={INK} /><path d="M1 92L15 95L1 98Z" fill={NARANJA} /><path d="M-15 104Q0 112 15 104L17 118" stroke="#2E7D4F" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cy={120} r={2} fill={INK} /><circle cy={130} r={2} fill={INK} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={-47 + i * 13.5} y={156} width={13} height={13} fill={['#2E7D4F', NARANJA, '#D9282E', '#FFF3DD'][i % 4]} />)}</g>
);
/** Postal cerrada o abriéndose. Centro = (0,0); hoja de 124 × 220. */
export const HOJA = {w: 124, h: 220.44};
export const Postal: React.FC<{abre: number; cinta: number; children?: React.ReactNode}> = ({abre, cinta, children}) => {
  const {w, h} = HOJA, sx = Math.cos(abre * Math.PI);
  return <g>
    <rect x={-w / 2 - 3} y={-h / 2 - 3} width={w + 6} height={h + 6} rx={3} fill="#0B0B0D" {...ST} strokeWidth={3} />{abre > 0 && children}
    <g transform={`translate(${-w / 2} 0) scale(${sx} 1)`}><rect y={-h / 2 - 3} width={w + 3} height={h + 6} rx={3} fill={sx > 0 ? '#0B0B0D' : '#241A16'} {...ST} strokeWidth={3} />{sx > 0 && <g><rect x={7} y={-h / 2 + 7} width={w - 12} height={h - 14} rx={2} fill="none" stroke={NARANJA} strokeWidth={1.6} /><g transform={`translate(${w / 2} -46) scale(.42)`}><path d={picos(50, 24)} fill={NARANJA} /></g></g>}</g>
    {cinta > 0 && <g opacity={cinta} transform={`translate(0 ${(1 - cinta) * 60})`}><path d={`M${-w / 2 - 3} 18H${w / 2 + 3}M0 ${-h / 2 - 3}V${h / 2 + 3}`} stroke={NARANJA} strokeWidth={10} /><path d="M0 18C-14-8-40-6-38 12C-36 28-14 28 0 18C14-8 40-6 38 12C36 28 14 28 0 18Z" fill={NARANJA} {...ST} strokeWidth={3.5} /><path d="M-3 20L-18 48M3 20L18 48" stroke={NARANJA} strokeWidth={8} strokeLinecap="round" /><circle cy={18} r={7} fill="#C95A0C" {...ST} strokeWidth={3} /></g>}
  </g>;
};
export const Defs: React.FC = () => <defs>
  <radialGradient id="halo"><stop offset="0" stopColor="#FFE9A8" stopOpacity={0.95} /><stop offset=".35" stopColor="#FFB547" stopOpacity={0.42} /><stop offset="1" stopColor="#FF8A2B" stopOpacity={0} /></radialGradient>
  <linearGradient id="noche" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0D1430" /><stop offset=".6" stopColor="#1B2A55" /><stop offset="1" stopColor="#2A3A6A" /></linearGradient>
  <linearGradient id="piso" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5B4540" /><stop offset="1" stopColor="#8E6B55" /></linearGradient>
  <linearGradient id="madera" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#B87440" /><stop offset="1" stopColor="#8A5128" /></linearGradient>
  <radialGradient id="calida" cx=".5" cy="0" r=".95"><stop offset="0" stopColor="#FFC46B" stopOpacity={0.34} /><stop offset=".55" stopColor="#FF9A3D" stopOpacity={0.08} /><stop offset="1" stopColor="#FF9A3D" stopOpacity={0} /></radialGradient>
  <radialGradient id="vin" cx=".5" cy=".47" r=".78"><stop offset=".6" stopColor="#060818" stopOpacity={0} /><stop offset="1" stopColor="#060818" stopOpacity={0.62} /></radialGradient>
</defs>;
