import React from 'react';
import {INK, mix, rnd, wob} from './m';
export type Cam = {x: number; y: number; z: number};
const X0 = 620, Y0 = -430, R = (n: number) => Array.from({length: n}, (_, i) => i);
const ST = {stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** d = profundidad: 1 = plano de los personajes; menor = más lejos; mayor = primer término. */
export const Capa: React.FC<{c: Cam; d: number; children: React.ReactNode}> = ({c, d, children}) => {
  const s = Math.pow(c.z, 0.35 + 0.65 * d);
  return <g transform={`translate(540 960) scale(${s}) translate(${-(X0 + (c.x - X0) * d)} ${-(Y0 + (c.y - Y0) * d)})`}>{children}</g>;
};
const Lampara: React.FC<{x: number; y: number; k?: number; t: number}> = ({x, y, k = 1, t}) => (
  <g transform={`translate(${x} -1700) rotate(${wob(t, x) * 0.7}) translate(0 ${y + 1700}) scale(${k})`}>
    <path d="M0-1400V-86" stroke="#0A0C1A" strokeWidth={5} /><circle r={210} fill="url(#halo)" opacity={0.75 + 0.04 * Math.sin(t * 2 + x)} />
    <circle cy={8} r={30} fill="#FFDF94" stroke="#FFB23E" strokeWidth={5} /><path d="M-9 10Q-5-8 0 8Q5-8 9 10" stroke="#F47C20" strokeWidth={3.5} fill="none" /><rect x={-11} y={-40} width={22} height={20} rx={4} fill="#1A1B28" />
    <path d="M0-86L-78 6L-44 78H44L78 6ZM0-86L-30 14L-44 78M0-86L30 14L44 78M-78 6L-30 14H30L78 6M-30 14L0 78L30 14" stroke="#171826" strokeWidth={6.5} fill="none" strokeLinejoin="round" /><path d="M0-86L-78 6L-44 78" stroke="#D08B3C" strokeWidth={2.4} fill="none" opacity={0.8} />
  </g>
);
const LUZ = ['#FFE3A0', '#FFC45A', '#FFF3D0', '#FFB04A'];
const Guirnalda: React.FC<{x: number; y: number; w: number; t: number}> = ({x, y, w, t}) => <g transform={`translate(${x} ${y})`}><path d={`M0 0Q${w / 2} 46 ${w} 0`} stroke="#31503F" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M0 0Q${w / 2} 46 ${w} 0`} stroke="#6E8F7C" strokeWidth={22} strokeDasharray="4 9" fill="none" />
  {R(Math.round(w / 34)).map((i) => {const u = (i + 0.5) / Math.round(w / 34), yy = 46 * 2 * u * (1 - u), l = 50 + rnd(i + x) * 110; return <g key={i}><path d={`M${u * w} ${yy}v${l}`} stroke="#38507E" strokeWidth={2} />{R(Math.floor(l / 22)).map((j) => {const b = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.7 + i * 2.1 + j * 1.3)); return <g key={j} opacity={b}><circle cx={u * w + (j % 2 ? 4 : -4)} cy={yy + 20 + j * 22} r={11} fill="url(#halo)" /><circle cx={u * w + (j % 2 ? 4 : -4)} cy={yy + 20 + j * 22} r={3.6} fill={LUZ[(i + j) % 4]} /></g>;})}</g>;})}</g>;
export const Mesa: React.FC<{x: number; y: number; k?: number; v?: number}> = ({x, y, k = 1, v = 0}) => <g transform={`translate(${x} ${y}) scale(${k})`}><ellipse cy={4} rx={190} ry={16} fill="#0A0818" opacity={0.4} /><path d="M-140-132L-156 0M140-132L156 0M-84-132L-78-8M84-132L78-8" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M-140-132L-156 0M140-132L156 0M-84-132L-78-8M84-132L78-8" stroke="#6B3F22" strokeWidth={13} strokeLinecap="round" /><path d="M-176-166H176L196-134H-196Z" fill="url(#madera)" {...ST} strokeWidth={6} /><path d="M-196-134H196V-114H-196Z" fill="#7A4623" {...ST} strokeWidth={6} /><path d="M-150-156H40M-60-146H150" stroke="#D49458" strokeWidth={3} opacity={0.7} />
  {v === 1 && <g><path d="M60-150L66-206H96L102-150Z" fill="#BFD7E8" fillOpacity={0.5} {...ST} strokeWidth={4.5} /><ellipse cx={-40} cy={-150} rx={44} ry={9} fill="#EDE6DA" {...ST} strokeWidth={4.5} /></g>}
  {v === 2 && <g><rect x={-120} y={-236} width={66} height={86} fill="#D9282E" {...ST} strokeWidth={5} /><path d="M-87-236V-150" stroke="#FFF3DD" strokeWidth={8} /><rect x={-30} y={-212} width={78} height={62} fill="#23694B" {...ST} strokeWidth={5} /><path d="M9-212V-150M-30-182H48" stroke="#F7C95A" strokeWidth={8} /><path d="M9-212Q-16-244-14-216M9-212Q34-244 32-216" stroke="#F7C95A" strokeWidth={7} fill="none" /></g>}</g>;
const Silla: React.FC<{x: number; y: number; q?: number}> = ({x, y, q = 1}) => <g transform={`translate(${x} ${y}) scale(${q} 1)`}><path d="M-40-90L-50 0M44-90L52 0" stroke="#0D0E1A" strokeWidth={10} strokeLinecap="round" /><path d="M-46-96H50L46-80H-42Z" fill="#23243A" {...ST} strokeWidth={5} /><path d="M-46-96Q-66-190-34-206H16Q34-190 26-96Z" fill="#23243A" {...ST} strokeWidth={5} />{R(9).map((i) => <circle key={i} cx={-30 + (i % 3) * 21} cy={-180 + Math.floor(i / 3) * 26} r={7} fill="#3A3D5E" />)}</g>;
export const Arbolito: React.FC<{x: number; y: number; k?: number; t: number}> = ({x, y, k = 1, t}) => <g transform={`translate(${x} ${y}) scale(${k})`}><ellipse cy={4} rx={150} ry={16} fill="#0A0818" opacity={0.45} /><rect x={-20} y={-70} width={40} height={70} fill="#6B3F22" {...ST} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${-300 - i * 105}Q${-60 + i * 9} ${-190 - i * 105} ${-170 + i * 33} ${-66 - i * 118}Q0 ${-26 - i * 118} ${170 - i * 33} ${-66 - i * 118}Q${60 - i * 9} ${-190 - i * 105} 0 ${-300 - i * 105}Z`} fill={i % 2 ? '#256B4C' : '#1E5A41'} {...ST} strokeWidth={6.5} />)}{R(26).map((i) => {const f = i / 26, yy = -80 - f * 480, w = 140 * (1 - f) + 8, xx = Math.sin(i * 2.4) * w * 0.86; const b = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.7); return i % 4 === 0 ? <circle key={i} cx={xx} cy={yy} r={14} fill={['#D9282E', '#F47C20', '#F7C95A'][i % 3]} {...ST} strokeWidth={4} /> : <g key={i}><circle cx={xx} cy={yy} r={20} fill="url(#halo)" opacity={0.35 + b * 0.6} /><circle cx={xx} cy={yy} r={5} fill={LUZ[i % 4]} /></g>;})}</g>;
export const Rama: React.FC<{x: number; y: number; g: number; k?: number; t: number; s: number}> = ({x, y, g, k = 1, t, s}) => <g transform={`translate(${x} ${y}) rotate(${g + wob(t, s) * 1.4}) scale(${k})`}><path d="M0 0Q190 26 400-8" stroke="#3B2A22" strokeWidth={14} fill="none" strokeLinecap="round" />{R(34).map((i) => {const u = i / 34, xx = 12 + u * 385, yy = 26 * 2 * u * (1 - u) * 1.6 - u * u * 8, l = 92 * (1 - u * 0.55); return <g key={i}><path d={`M${xx} ${yy}l${l * 0.55} ${-l * 0.8}M${xx} ${yy}l${l * 0.55} ${l * 0.8}`} stroke={i % 3 === 0 ? '#2E7D56' : i % 3 === 1 ? '#1C5A3E' : '#144530'} strokeWidth={11} strokeLinecap="round" /></g>;})}
  {[70, 170, 270, 350].map((xx, i) => <g key={i} transform={`translate(${xx} ${i % 2 ? 34 : -16})`}><circle r={46} fill="url(#halo)" opacity={0.45 + 0.5 * Math.abs(Math.sin(t * 1.9 + i * 1.4 + s))} /><circle r={9} fill={LUZ[i]} /></g>)}<g transform="translate(214 60)"><path d="M0-34V-18" stroke="#F7C95A" strokeWidth={5} /><circle r={30} cy={12} fill="#F47C20" {...ST} strokeWidth={6} /><path d="M-15 2Q-10-10 2-10" stroke="#FFD9A8" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>;

export const Fondo: React.FC<{c: Cam; t: number; arbol?: number}> = ({c, t, arbol}) => (
  <g>
    <rect width={1080} height={1920} fill="url(#noche)" />
    <Capa c={c} d={0.3}>
      {R(16).map((i) => <g key={i} transform={`translate(${-700 + i * 180} -900)`}><path d="M0 0H166V540H0Z" fill="#14264E" stroke="#0B1024" strokeWidth={14} /><path d="M10 380Q80 350 156 384V530H10Z" fill="#1D4A6B" opacity={0.75} /><path d="M83 0V540M0 180H166M0 360H166" stroke="#0B1024" strokeWidth={8} />{R(4).map((j) => <circle key={j} cx={20 + rnd(i * 7 + j) * 130} cy={300 + rnd(i * 3 + j * 5) * 190} r={8 + rnd(i + j) * 12} fill={['#FFC45A', '#3FB8B0', '#FF9A4D'][(i + j) % 3]} opacity={0.32} />)}</g>)}
      <path d="M-900-352H2400V400H-900Z" fill="#141C3C" />
    </Capa>
    <Capa c={c} d={0.45}>
      {R(44).map((i) => <path key={i} d={`M${-900 + i * 80}-2300V-960`} stroke={i % 2 ? '#121426' : '#1B1E34'} strokeWidth={46} />)}{R(5).map((i) => <path key={i} d={`M-900 ${-960 - i * 150}H2400`} stroke="#0C0E1C" strokeWidth={26} />)}
      {R(9).map((i) => <g key={i} transform={`translate(${-420 + i * 260} ${-880 + (i % 3) * 56})`}><path d="M0-600V-22" stroke="#0A0C1A" strokeWidth={4} /><circle r={86} fill="url(#halo)" opacity={0.6} /><circle r={21} fill="#FFCB6B" stroke="#C97B2A" strokeWidth={4} /></g>)}
      <path d="M980-960H2400V-150H980Z" fill="#1D2F6B" />{R(36).map((i) => <path key={i} d={`M${990 + i * 40}-960V-150`} stroke={i % 2 ? '#152556' : '#2A4190'} strokeWidth={9} />)}
      <Guirnalda x={960} y={-820} w={330} t={t} /><Guirnalda x={1290} y={-820} w={330} t={t + 3} /><Guirnalda x={1620} y={-820} w={330} t={t + 5} />
    </Capa>
    <Capa c={c} d={0.62}>
      <path d="M-900-2300H-120V-40H-900Z" fill="#181A2B" />{R(20).map((i) => <path key={i} d={`M${-890 + i * 40}-2300V-40`} stroke={i % 2 ? '#0F1120' : '#272A44'} strokeWidth={9} />)}
      <path d="M-120-2300H-80V-40H-120Z" fill="#30334F" {...ST} strokeWidth={5} />
      <g><path d="M-100-700L560-1360L620-1300L-40-640Z" fill="#23253B" {...ST} strokeWidth={8} /><path d="M-100-700L560-1360" stroke="#6A6F9A" strokeWidth={6} />{R(9).map((i) => <path key={i} d={`M${-60 + i * 68} ${-700 - i * 68}h68v-68`} fill="#2D304C" {...ST} strokeWidth={7} />)}<path d="M-96-900L520-1516" stroke="#0D0F1E" strokeWidth={16} /><path d="M-96-900L520-1516" stroke="#4A4E74" strokeWidth={6} />{R(9).map((i) => <path key={i} d={`M${-60 + i * 68} ${-936 - i * 68}V${-740 - i * 68}`} stroke="#0D0F1E" strokeWidth={9} />)}</g>
      {[940, 1760].map((x) => <g key={x}><path d={`M${x}-2300h64V-40h-64Z`} fill="#23253B" {...ST} strokeWidth={6} /><path d={`M${x + 14}-2300V-40`} stroke="#4A4E74" strokeWidth={6} /></g>)}
      <g transform="translate(830 -900)"><path d="M-60 20H60L46 62H-46Z" fill="#6B3F22" {...ST} strokeWidth={5} />{R(16).map((i) => <path key={i} d={`M${-50 + i * 6.6} 22Q${-90 + i * 12} ${-40 + (i % 3) * 16} ${-110 + i * 14.6} ${30 + (i % 4) * 22}`} stroke={i % 2 ? '#4F9A6C' : '#2B6B4A'} strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
    </Capa>
    <Capa c={c} d={0.8}>
      <path d="M-1200-150H2800V900H-1200Z" fill="url(#piso)" />{R(9).map((i) => <path key={i} d={`M-1200 ${-150 + i * i * 9 + i * 14}H2800`} stroke="#4A3632" strokeWidth={3 + i * 0.4} opacity={0.7} />)}{R(44).map((i) => <path key={i} d={`M${620 + (i - 22) * 62} -150L${620 + (i - 22) * 230} 900`} stroke="#4A3632" strokeWidth={3} opacity={0.55} />)}
      {[-60, 470, 1000, 1560].map((x, i) => <g key={x}><ellipse cx={x} cy={40} rx={280} ry={60} fill="#FFC46B" opacity={0.13} /><Silla x={x - 210} y={-66} /><Silla x={x + 214} y={-66} q={-1} /><Mesa x={x} y={-56} k={0.94} v={(i % 2) + 1} /></g>)}
      {[-440, -400].map((x, i) => <g key={x} transform={`translate(${x} ${-60 - i * 92})`}><path d="M-80-78H80L70 0H-70Z" fill="#17724A" {...ST} strokeWidth={6} /><rect x={-88} y={-96} width={176} height={22} rx={6} fill="#D9282E" {...ST} strokeWidth={6} /></g>)}
      {arbol !== undefined && <Arbolito x={arbol} y={-40} k={1.35} t={t} />}
      {[-250, 130, 520, 900, 1290, 1680].map((x, i) => <Lampara key={x} x={x} y={i % 2 ? -1010 : -1110} k={i % 2 ? 0.92 : 1.12} t={t} />)}
    </Capa>
  </g>
);
export const Primer: React.FC<{c: Cam; t: number}> = ({c, t}) => {
  const z = Math.min(1.5, Math.pow(c.z / 1.75, 0.5)), dx = ((c.x - X0) / 700) * 46;
  return <g><Capa c={c} d={1.45}>{[415, 790].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d="M0-1600V-812" stroke="#F7C95A" strokeWidth={3} /><circle cy={-790} r={26} fill={i ? '#D9282E' : '#F47C20'} {...ST} strokeWidth={5} /></g>)}</Capa>
    <g transform={`translate(${-dx} 0)`}><Rama x={-150} y={40} g={24} k={1.05 * z} t={t} s={1} /><Rama x={-120} y={210} g={-14} k={0.8 * z} t={t} s={4} /></g><g transform={`translate(${1080 - dx} 0) scale(-1 1)`}><Rama x={-150} y={30} g={22} k={1.05 * z} t={t} s={2} /><Rama x={-130} y={200} g={-12} k={0.75 * z} t={t} s={5} /></g>
    <rect width={1080} height={1920} fill="url(#calida)" /><rect width={1080} height={1920} fill="url(#vin)" /></g>;
};
