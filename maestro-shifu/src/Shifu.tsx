import React from 'react';
import {clamp, lerp, mix} from './m';
/** El protagonista. Origen: suelo, centro del cojín. Cabeza en (0,-548). SU brazo derecho (tatuado) queda siempre a la izquierda de la pantalla. */
export const INK = '#16121A', PIEL = '#D79A6E', TURQ = '#4FF0E0';
export type P = {x: number; y: number};
export type Mano = 'mudra' | 'abierta' | 'celular' | 'pinza' | 'barba' | 'megafono' | 'puno';
export type Pose = {
  resp: number; dx?: number; lean?: number; tilt?: number; hx?: number; hy?: number; atras?: number; yaw?: number;
  hd: P; hi: P; md: Mano; mi: Mano; ad?: number; ai?: number; // d = su derecha (pantalla izquierda), i = su izquierda
  ojoD: number; ojoI: number; gx?: number; gy?: number; pup?: number; cejaD?: number; cejaI?: number; ang?: number; apretados?: boolean;
  boca: 'calma' | 'media' | 'excusa' | 'sonrisa' | 'tiembla' | 'aire' | 'grito'; abre?: number; agua?: number; lagrimas?: number; sudor?: number;
  luz?: number; rojo?: number; cadena?: number; reflejo?: number; hombros?: number; mandibula?: number;
};
const ST = {stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const SEG = 158;
const ik = (S: P, T: P, bend: number) => {
  let dx = T.x - S.x, dy = T.y - S.y, d = Math.hypot(dx, dy) || 0.01; const m = SEG * 2 - 1;
  if (d > m) {dx *= m / d; dy *= m / d; d = m;}
  const h = Math.sqrt(Math.max(0, SEG * SEG - (d * d) / 4));
  return {E: {x: S.x + dx / 2 + (-dy / d) * h * bend, y: S.y + dy / 2 + (dx / d) * h * bend}, H: {x: S.x + dx, y: S.y + dy}};
};
const T1 = '#3A3038', T2 = '#6E5552';
/** Motivos de la foto, en vertical: y crece del hombro al codo. */
const TatuajeAlto = () => <g strokeLinecap="round" strokeLinejoin="round">
  <path d="M-30 8Q-18-4-6 10Q4-8 24-6Q14 4 12 14Q22 22 14 32Q4 40-6 32L-20 46L-16 30Q-28 24-30 8Z" fill={T1} opacity={0.85} /><path d="M-22 12L-8 22M-16 8L-2 20M12-2L2 14" stroke={PIEL} strokeWidth={2.4} /><circle cx={9} cy={18} r={1.8} fill={PIEL} />
  <path d="M-27 50Q-14 44-14 56Q-26 62-27 50M-27 74Q-13 66-14 80Q-26 86-27 74M-27 98Q-15 92-15 104Q-25 110-27 98" fill={T2} opacity={0.7} />
  <g transform="translate(7 72)"><path d="M-14-21L13 21M12-21L-13 21" stroke={mix(PIEL, '#ffffff', 0.35)} strokeWidth={12} /><path d="M-14-21L13 21" stroke={INK} strokeWidth={8.5} /><path d="M12-21L-13 21" stroke={INK} strokeWidth={5} /><path d="M-18-21H-8M8-21H17M-18 21H-8M8 21H18" stroke={INK} strokeWidth={3.4} /></g>
  <path d="M-6 122L-9 107L0 114L6 104L12 114L21 107L18 122Z" fill="none" stroke={INK} strokeWidth={3.6} />
  <path d="M-26 118Q-14 116-16 132Q-26 140-28 130" fill={T1} opacity={0.6} />
</g>;
const TatuajeBajo = () => <g strokeLinecap="round" strokeLinejoin="round">
  <g transform="translate(5 28)"><circle r={18} fill={T1} opacity={0.88} /><path d="M-11 2Q-9-12 3-10Q13-6 9 5Q4 13-5 8Q-9 1-2-3Q5-4 3 3M-15 8Q-6 18 8 14" stroke={PIEL} strokeWidth={2.6} fill="none" /></g><path d="M-14 38Q-28 38-27 54Q-15 54-14 38M-24 6Q-28 18-18 22" fill={T2} opacity={0.8} />
  <path d="M-20 58H22L1 88Z" fill="none" stroke={INK} strokeWidth={3.6} /><path d="M-9 67Q1 58 11 67Q1 76-9 67Z" fill={mix(PIEL, '#fff', 0.35)} stroke={INK} strokeWidth={2.6} /><circle cx={1} cy={67} r={3.4} fill={INK} />
  <text x={0} y={107} textAnchor="middle" fontFamily="Pirata" fontSize={21} fill={INK}>LIFE</text><path d="M-23 114Q0 122 23 114M-23 120Q0 128 23 120" stroke={INK} strokeWidth={3} fill="none" />
</g>;
const Espinas = () => <g><path d="M-26 62Q-18 50-14 34Q-10 52-3 56Q2 40 12 22Q8 44 12 55Q20 50 24 36Q26 56 26 72L26 96Q0 106-26 96Z" fill={T1} opacity={0.88} /><path d="M-18 74Q-6 66 2 78Q12 68 20 80M-18 88Q-4 80 6 92" stroke={PIEL} strokeWidth={2.6} fill="none" /></g>;

const ManoD: React.FC<{tipo: Mano; c: string}> = ({tipo, c}) => {
  // Eje +x = dirección de los dedos; +y = lado del pulgar.
  const dedo = (d: string, w = 15) => <g><path d={d} {...ST} strokeWidth={w + 8} fill="none" /><path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>;
  const palma = <g><ellipse cx={12} rx={27} ry={25} fill={c} {...ST} strokeWidth={5.5} /><path d="M-16-15L-16 15L4 18V-18Z" fill={c} /></g>;
  const raya = (d: string) => <path d={d} stroke={mix(c, '#4a1c20', 0.55)} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
  if (tipo === 'mudra') return <g>{dedo('M22-15L52-24')}{dedo('M26-4L58-6')}{dedo('M24 8L52 13')}{palma}{dedo('M26 12Q48 10 46 28', 14)}{dedo('M6 18Q18 38 44 30', 14)}{raya('M4-6Q14 0 12 10')}</g>;
  if (tipo === 'abierta') return <g>{dedo('M22-15L48-32')}{dedo('M26-6L62-14')}{dedo('M27 4L64 6')}{dedo('M22 13L54 25')}{palma}{dedo('M2 17L16 44', 16)}{raya('M8-8Q18 0 14 10')}</g>;
  if (tipo === 'megafono') return <g>{dedo('M22-17L58-24')}{dedo('M26-6L68-9')}{dedo('M26 5L68 6')}{dedo('M22 15L60 21')}{palma}{dedo('M0 17L22 42', 16)}{raya('M34-15L46-17M36-2H50M36 11L48 13')}</g>;
  if (tipo === 'pinza') return <g>{dedo('M18-15Q40-26 34-8', 14)}{dedo('M20-6Q46-14 40 4', 14)}{palma}{dedo('M20 8Q44 4 44 18', 14)}{dedo('M4 18Q20 36 42 24', 15)}</g>;
  if (tipo === 'barba') return <g>{palma}{dedo('M20-14Q38-16 46-8', 14)}{dedo('M24-3Q44-4 52 4', 14)}{dedo('M22 9Q38 10 46 16', 14)}{dedo('M0 18Q8 36 26 38', 15)}</g>;
  if (tipo === 'puno') return <g>{palma}{dedo('M22-14Q36-14 30-4', 12)}{dedo('M24-2Q38-2 32 8', 12)}{dedo('M20 10Q34 12 26 18', 12)}</g>;
  return palma;
};
/** Celular visto por detrás, sujeto con los dedos por delante. */
export const Celular: React.FC<{luz: number}> = ({luz}) => <g>
  {luz > 0 && <ellipse cx={-26} cy={-20} rx={150} ry={170} fill="url(#turq)" opacity={luz * 0.75} />}
  <rect x={-39} y={-84} width={78} height={150} rx={14} fill="#2A2A36" {...ST} strokeWidth={6} /><path d="M-36-70V52" stroke={mix('#3b3b48', TURQ, luz)} strokeWidth={5} strokeLinecap="round" /><rect x={-28} y={-74} width={32} height={36} rx={9} fill="#16161F" /><circle cx={-19} cy={-64} r={6} fill="#4C5566" /><circle cx={-6} cy={-50} r={6} fill="#4C5566" /><path d="M14 36L20 44L26 36Q26 30 20 33Q14 30 14 36Z" fill="#E5342B" />
</g>;
const ManoCel: React.FC<{c: string; luz: number}> = ({c, luz}) => {
  const f = (y: number, l: number) => <g key={y}><path d={`M44 ${y}Q20 ${y - 3} ${l} ${y + 1}`} {...ST} strokeWidth={24} fill="none" /><path d={`M44 ${y}Q20 ${y - 3} ${l} ${y + 1}`} stroke={c} strokeWidth={16} strokeLinecap="round" fill="none" /><path d={`M${l - 2} ${y - 4}Q${l - 5} ${y + 1} ${l - 1} ${y + 6}`} stroke={mix(c, TURQ, luz * 0.8)} strokeWidth={3.5} fill="none" /></g>;
  return <g><path d="M34 70Q66 60 62 10Q58-12 44-14Q34 0 36 40Z" fill={c} {...ST} strokeWidth={6} /><path d="M-36-22Q-50-20-46 4L-34 14" {...ST} strokeWidth={22} fill="none" /><path d="M-36-22Q-50-20-46 4L-34 14" stroke={mix(c, TURQ, luz * 0.6)} strokeWidth={14} strokeLinecap="round" fill="none" /><Celular luz={0} />{f(-14, -12)}{f(8, -18)}{f(30, -14)}{f(51, -4)}</g>;
};

const Pelo: React.FC<{t: number; a: number; y: number}> = ({t, a, y}) => {
  const w = (i: number) => Math.sin(t * 1.7 + i * 1.3) * 2.2, N = '#17131A', hi = '#4C4350', b = a * -34;
  return <g transform={`translate(${y * 7} ${b * 0.75})`}>
    <path d="M-128-6C-150-52-146-104-116-126C-108-158-70-168-50-160C-26-184 22-182 40-166C74-172 108-152 114-124C146-100 148-50 128-6L116-10C120-44 112-66 100-74L-100-74C-112-64-120-44-116-10Z" fill={N} {...ST} strokeWidth={7} />
    {[[-104, -88, -122, -52, -100, -40, -104, -14, 22], [-80, -92, -100, -58, -74, -46, -84, -26, 22], [-56, -94, -70, -62, -44, -54, -58, -36, 21], [-30, -96, -40, -66, -14, -56, -30, -40, 22], [-2, -96, -20, -68, 10, -62, -2, -44, 20], [26, -96, 12, -64, 40, -58, 24, -38, 22], [52, -94, 44, -62, 70, -54, 54, -34, 21], [80, -92, 74, -58, 100, -48, 86, -26, 22], [104, -88, 100, -52, 124, -42, 108, -12, 21]].map(([x0, y0, x1, y1, x2, y2, x3, y3, w0], i) => {const o = w(i), d = `M${x0} ${y0}C${x1 + o * 0.4} ${y1} ${x2 + o} ${y2} ${x3 + o * 1.6} ${y3}q-3 6-10 5`; return <g key={i} transform="translate(0 -27)"><path d={d} stroke={N} strokeWidth={w0} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={`M${x0 + 4} ${y0 + 6}C${x1 + 5 + o * 0.4} ${y1} ${x2 + 3 + o} ${y2} ${x3 + 3 + o * 1.6} ${y3 - 3}`} stroke={hi} strokeWidth={3.6} strokeLinecap="round" fill="none" opacity={0.7} /></g>;})}
    <path d={`M-100-112Q-86-140-56-142M-36-150Q0-168 28-150M52-148Q86-146 100-118M-70-118Q-50-128-30-116M10-122Q34-132 56-118`} stroke={hi} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.75} />
    <path d={`M-8-160Q${-18 + w(1)}-192 ${8 + w(1)}-194M60-158Q${78 + w(2)}-182 ${92 + w(2)}-172M-92-146Q${-116 + w(3)}-166 ${-122 + w(3)}-150`} {...ST} strokeWidth={6} fill="none" />
  </g>;
};
const Cabeza: React.FC<{p: Pose; t: number}> = ({p, t}) => {
  const a = p.atras ?? 0, y = p.yaw ?? 0, ex = y * 16, ey = -a * 34, luz = p.luz ?? 0, m = p.mandibula ?? 0, B = '#1D1619';
  const chin = 146 + m * 46, dk = mix(PIEL, '#6a2430', 0.35);
  const cara = `M0-140C82-140 132-86 132-8C132 70 92 ${chin - 4} 0 ${chin}C-92 ${chin - 4}-132 70-132-8C-132-86-82-140 0-140Z`;
  const bg = p.gx ?? 0, by = p.gy ?? 0, pu = p.pup ?? 1, ag = p.agua ?? 0;
  const ojo = (q: -1 | 1) => {
    const ab = q < 0 ? p.ojoD : p.ojoI, cx = ex + q * 50, cy = 2 + ey;
    if (p.apretados) return <g key={`ojo${q}`}><path d={`M${cx + q * 26} ${cy - 15}L${cx - q * 16} ${cy + 2}L${cx + q * 26} ${cy + 17}`} {...ST} strokeWidth={9} fill="none" /></g>;
    if (ab < 0.12) return <g key={`ojo${q}`}><path d={`M${cx - 27} ${cy + 1}Q${cx} ${cy + 17} ${cx + 27} ${cy + 1}`} {...ST} strokeWidth={8} fill="none" /><path d={`M${cx + q * 22} ${cy + 6}l${q * 9} 5`} {...ST} strokeWidth={5} /></g>;
    const ry = 25 * Math.min(1.35, ab), px = cx + bg * 11, py = cy + by * 9 * Math.min(1, ab), id = `ojo${q}`;
    return <g key={`ojo${q}`}>
      <clipPath id={id}><ellipse cx={cx} cy={cy} rx={27} ry={ry} /></clipPath><ellipse cx={cx} cy={cy} rx={27} ry={ry} fill="#FFFDF6" />
      <g clipPath={`url(#${id})`}><circle cx={px} cy={py} r={17} fill="#5A3520" /><circle cx={px} cy={py} r={17} fill="none" stroke="#2A1710" strokeWidth={3} /><circle cx={px} cy={py} r={9.5 * pu} fill={INK} />
        {(p.reflejo ?? 0) > 0 ? <g opacity={p.reflejo}><rect x={px - 7} y={py - 11} width={14} height={21} rx={2.5} fill={TURQ} /><path d={`M${px - 4.5} ${py - 6}h6M${px - 4.5} ${py - 2}h9`} stroke="#0d5a58" strokeWidth={2} /><circle cx={px + 3} cy={py + 5} r={2.2} fill="#E5342B" /></g> : <><circle cx={px + 6} cy={py - 7} r={5.5} fill="#fff" /><circle cx={px - 6} cy={py + 6} r={2.6 + ag * 2} fill="#fff" opacity={0.85} /></>}
        {ag > 0 && <path d={`M${cx - 30} ${cy + ry - 13 * ag + Math.sin(t * 9) * 1.5}Q${cx - 10} ${cy + ry - 19 * ag} ${cx + 4} ${cy + ry - 12 * ag}T${cx + 30} ${cy + ry - 14 * ag}V${cy + 40}H${cx - 30}Z`} fill="#9BE8F5" opacity={0.8} />}
        <path d={`M${cx - 30} ${cy - ry - 3}H${cx + 30}V${cy - ry + 7}Q${cx} ${cy - ry + 1} ${cx - 30} ${cy - ry + 7}Z`} fill="#3a2030" opacity={0.35} /></g>
      <ellipse cx={cx} cy={cy} rx={27} ry={ry} fill="none" {...ST} strokeWidth={5.5} /><path d={`M${cx - 27} ${cy - ry * 0.3}Q${cx} ${cy - ry * 1.45} ${cx + 27} ${cy - ry * 0.3}`} {...ST} strokeWidth={7.5} fill="none" />
      {ab < 0.75 && <path d={`M${cx - 20} ${cy + ry + 8}Q${cx} ${cy + ry + 13} ${cx + 20} ${cy + ry + 7}`} stroke={dk} strokeWidth={4} fill="none" strokeLinecap="round" />}
    </g>;
  };
  const ceja = (q: -1 | 1) => {const s = q < 0 ? p.cejaD ?? 0 : p.cejaI ?? 0, an = p.ang ?? 0, cx = ex + q * 52, c = -42 + ey - s * 17; return <path key={`ceja${q}`} d={`M${cx - q * 36} ${c + 7 - an * 13}Q${cx - q * 6} ${c - 12 - an * 5} ${cx + q * 38} ${c - 2 + an * 11}Q${cx + q * 8} ${c + 4 - an * 2} ${cx - q * 33} ${c + 23 - an * 13}Z`} fill={B} {...ST} strokeWidth={4} />;};
  const mx = ex * 1.2, my = 87 + ey * 0.55, ab = p.abre ?? 0.5;
  const tem = Math.sin(t * 38) * 2.4;
  const labio = '#C9695F';
  const boca = p.boca === 'grito' ? (() => {const h = 66 + ab * 44, w = 47 + ab * 13; const d = `M${mx - w * 0.72} ${my - 26}Q${mx} ${my - 42} ${mx + w * 0.72} ${my - 26}Q${mx + w * 1.12} ${my + h * 0.55} ${mx + w * 0.7} ${my + h - 26}Q${mx} ${my + h - 6} ${mx - w * 0.7} ${my + h - 26}Q${mx - w * 1.12} ${my + h * 0.55} ${mx - w * 0.72} ${my - 26}Z`;
      return <g><path d={d} fill="#5A0F1C" stroke={labio} strokeWidth={15} strokeLinejoin="round" /><clipPath id="boca"><path d={d} /></clipPath><g clipPath="url(#boca)"><path d={`M${mx - 60} ${my - 50}H${mx + 60}V${my - 12}Q${mx} ${my - 24} ${mx - 60} ${my - 12}Z`} fill="#FFFDF6" /><path d={`M${mx - 7} ${my - 20}Q${mx} ${my + 12 + tem} ${mx + 7} ${my - 20}Z`} fill="#D95868" /><path d={`M${mx - 44} ${my + h}Q${mx - 40} ${my + h - 52} ${mx} ${my + h - 44}Q${mx + 40} ${my + h - 52} ${mx + 44} ${my + h}Z`} fill="#EE6F7C" /><path d={`M${mx} ${my + h - 42}V${my + h}`} stroke="#C64A5C" strokeWidth={4} /></g><path d={d} fill="none" {...ST} strokeWidth={5} /></g>;})()
    : p.boca === 'aire' ? <g><ellipse cx={mx} cy={my + 6} rx={14 + ab * 8} ry={12 + ab * 14} fill="#5A0F1C" stroke={labio} strokeWidth={9} /><ellipse cx={mx} cy={my + 6} rx={14 + ab * 8} ry={12 + ab * 14} fill="none" {...ST} strokeWidth={4} /></g>
    : p.boca === 'tiembla' ? (() => {const d = Array.from({length: 13}, (_, i) => {const u = i / 12; return `${i ? 'L' : 'M'}${mx - 32 + u * 64} ${my + 14 - Math.sin(u * Math.PI) * 13 + Math.sin(u * 15 + Math.floor(t * 15) * 2.1) * 3.6 * Math.sin(u * Math.PI)}`;}).join(''); return <g><path d={d} stroke={labio} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} {...ST} strokeWidth={5.5} fill="none" /></g>;})()
    : p.boca === 'sonrisa' ? <g><path d={`M${mx - 32} ${my - 2}Q${mx + 4} ${my + 7} ${mx + 39} ${my - 13}Q${mx + 30} ${my + 23} ${mx - 2} ${my + 22}Q${mx - 24} ${my + 19} ${mx - 32} ${my - 2}Z`} fill="#FFFDF6" stroke={labio} strokeWidth={9} strokeLinejoin="round" /><path d={`M${mx - 34} ${my - 2}Q${mx + 4} ${my + 7} ${mx + 41} ${my - 14}`} {...ST} strokeWidth={6} fill="none" /></g>
    : p.boca === 'excusa' ? <g><path d={`M${mx - 30} ${my + 2}Q${mx} ${my - 2} ${mx + 30} ${my}Q${mx + 24} ${my + 8 + ab * 24} ${mx} ${my + 8 + ab * 25}Q${mx - 24} ${my + 8 + ab * 24} ${mx - 30} ${my + 2}Z`} fill="#5A0F1C" stroke={labio} strokeWidth={8} strokeLinejoin="round" /><path d={`M${mx - 25} ${my + 3}Q${mx} ${my} ${mx + 25} ${my + 2}L${mx + 21} ${my + 9}H${mx - 21}Z`} fill="#fff" /></g>
    : <g><path d={`M${mx - 24} ${my + 5}Q${mx} ${my + (p.boca === 'calma' ? 15 : 7)} ${mx + 24} ${my + (p.boca === 'media' ? -3 : 5)}`} stroke={labio} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M${mx - 27} ${my + 3}Q${mx} ${my + (p.boca === 'calma' ? 14 : 6)} ${mx + 27} ${my + (p.boca === 'media' ? -6 : 3)}`} {...ST} strokeWidth={5.5} fill="none" /></g>;
  const barba = `M-134-26Q-125 14-117 48Q-102 80-68 ${76 + ey * 0.45}Q-46 ${43 + ey * 0.6} ${mx} ${50 + ey * 0.6}Q46 ${43 + ey * 0.6} 68 ${76 + ey * 0.45}Q102 80 117 48Q125 14 134-26Q142 74 98 ${chin - 18}Q54 ${chin + 22} 0 ${chin + 23}Q-54 ${chin + 22}-98 ${chin - 18}Q-142 74-134-22Z`;
  const lag = p.lagrimas ?? 0;
  return <g>
    {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 133 - y * 9} ${8 + a * 16})`}><ellipse rx={20} ry={30} fill={PIEL} {...ST} strokeWidth={6} /><path d={`M${q * 4}-14Q${q * 14} 0 ${q * 1} 13`} stroke={dk} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
    <path d={cara} fill={PIEL} {...ST} strokeWidth={7} /><clipPath id="cara"><path d={cara} /></clipPath>
    <g clipPath="url(#cara)"><path d="M-140-150H-60Q-112-20-70 160H-140Z" fill="#7b2a4a" opacity={0.2} /><ellipse cx={46} cy={-70} rx={90} ry={50} fill="#FFC48A" opacity={0.4 * (1 - luz)} /><ellipse cx={ex - 76} cy={42 + ey} rx={24} ry={14} fill="#E2574C" opacity={0.3 + (p.rojo ?? 0) * 0.45} /><ellipse cx={ex + 76} cy={42 + ey} rx={24} ry={14} fill="#E2574C" opacity={0.3 + (p.rojo ?? 0) * 0.45} />{(p.rojo ?? 0) > 0 && <rect x={-150} y={-150} width={300} height={360} fill="#D9281F" opacity={(p.rojo ?? 0) * 0.2} />}</g>
    <path d={barba} fill={B} {...ST} strokeWidth={5} /><path d={`M-118 40Q-112 80-88 ${chin - 38}M-94 72Q-84 96-62 ${chin - 18}M-34 ${chin - 4}Q-18 ${chin + 8}-4 ${chin + 8}M118 40Q112 80 88 ${chin - 38}M94 72Q84 96 62 ${chin - 18}M34 ${chin - 4}Q18 ${chin + 8} 8 ${chin + 8}`} stroke="#4B3C40" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <path d={`M${mx - 50} ${80 + ey * 0.55}Q${mx - 26} ${55 + ey * 0.6} ${mx} ${62 + ey * 0.6}Q${mx + 26} ${55 + ey * 0.6} ${mx + 50} ${80 + ey * 0.55}`} stroke="#4B3C40" strokeWidth={4} fill="none" strokeLinecap="round" />
    {boca}
    {p.boca !== 'grito' && p.boca !== 'aire' && <path d={`M${mx - 9} ${my + 33}Q${mx} ${my + 38} ${mx + 9} ${my + 33}`} stroke="#54444a" strokeWidth={5} fill="none" strokeLinecap="round" />}
    {ojo(-1)}{ojo(1)}
    <path d={`M${ex * 1.5 - 5} ${8 + ey}Q${ex * 1.5 + 19} ${32 + ey} ${ex * 1.5 - 1} ${37 + ey}`} stroke={dk} strokeWidth={6.5} fill="none" strokeLinecap="round" />{a > 0.3 && <path d={`M${ex - 11} ${34 + ey}q5-7 10 0M${ex + 5} ${34 + ey}q5-7 10 0`} fill={INK} stroke={INK} strokeWidth={4} />}
    <Pelo t={t} a={a} y={y} />{ceja(-1)}{ceja(1)}
    {luz > 0 && <g clipPath="url(#cara)" opacity={luz}><ellipse cx={92} cy={96} rx={190} ry={170} fill="url(#turq)" opacity={0.46} style={{mixBlendMode: 'screen'}} /></g>}
    {luz > 0 && <path d={`M133-20Q140 70 92 ${chin - 4}Q60 ${chin + 20} 20 ${chin + 22}`} stroke={TURQ} strokeWidth={6} fill="none" strokeLinecap="round" opacity={luz * 0.8} />}
    {(p.sudor ?? 0) > 0 && (() => {const s = p.sudor!, yy = -46 + s * 104, xx = -112 - Math.sin(s * 3) * 7; return <g><path d={`M-108-52Q-119 ${-20 + s * 20} ${xx} ${yy}`} stroke="#BFF6FF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} /><path d={`M${xx} ${yy - 13}Q${xx + 11} ${yy + 4} ${xx} ${yy + 10}Q${xx - 11} ${yy + 4} ${xx} ${yy - 13}Z`} fill="#D9FBFF" {...ST} strokeWidth={3} /></g>;})()}
    {lag > 0 && [-1, 1].map((q) => {const cx = ex + q * 62, o = ey + 14; const r = Math.sin(t * 17 + q) * 4; return <g key={q} opacity={Math.min(1, lag * 2)}><path d={`M${cx - 10} ${o}Q${cx + q * 6 + r * 0.5} ${o + 50} ${cx + q * 12 - 12} ${o + 40 + 105 * lag}Q${cx + q * 14} ${o + 62 + 112 * lag} ${cx + q * 14 + 14} ${o + 38 + 105 * lag}Q${cx + q * 16 + r} ${o + 46} ${cx + 11} ${o}Z`} fill="#8FE6F6" {...ST} strokeWidth={4.5} /><path d={`M${cx + q * 3} ${o + 12}Q${cx + q * 12} ${o + 50} ${cx + q * 13} ${o + 26 + 90 * lag}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;})}
  </g>;
};
const Tenis: React.FC<{x: number; q: number}> = ({x, q}) => <g transform={`translate(${x} -30) scale(${q} 1)`}><path d="M-34 18Q-40-22-12-26Q14-28 24-10Q56-6 62 18Z" fill="#F6EFE0" {...ST} strokeWidth={6} /><path d="M-36 22H64" stroke="#E5342B" strokeWidth={9} strokeLinecap="round" /><path d="M8-16L20-4M22-10L32 2" {...ST} strokeWidth={4} /></g>;

export const Shifu: React.FC<{p: Pose; t: number; celular?: boolean; bajo?: number}> = ({p, t, celular, bajo = 0}) => {
  const r = p.resp, la = ((p.lean ?? 0) * Math.PI) / 180, luz = p.luz ?? 0, dx = p.dx ?? 0, up = r * 9 + (p.hombros ?? 0) * 16;
  const W = 118 + r * 5 + bajo * 8, sy = -346 - up, sh = (q: number): P => ({x: dx + q * (W - 8) - sy * Math.sin(la) * 0.9, y: sy + 10 + q * W * Math.sin(la) * 0.6});
  const cx = dx + 548 * Math.sin(la) * 0.95 + (p.hx ?? 0), cy = -552 - up * 0.9 + (p.hy ?? 0);
  const luzC = mix(PIEL, TURQ, luz * 0.35);
  const brazo = (q: -1 | 1) => {
    const S0 = sh(q), T0 = q < 0 ? p.hd : p.hi, tipo = q < 0 ? p.md : p.mi, k1 = ik(S0, T0, 1), k2 = ik(S0, T0, -1), sc = (k: P) => q * k.x + 0.9 * k.y, k = sc(k1.E) > sc(k2.E) ? k1 : k2, c = q > 0 ? luzC : PIEL;
    const an = (A: P, B: P) => (Math.atan2(B.y - A.y, B.x - A.x) * 180) / Math.PI;
    const d = `M${S0.x} ${S0.y}L${lerp(S0.x, k.E.x, 0.84)} ${lerp(S0.y, k.E.y, 0.84)}Q${k.E.x} ${k.E.y} ${lerp(k.H.x, k.E.x, 0.84)} ${lerp(k.H.y, k.E.y, 0.84)}L${k.H.x} ${k.H.y}`;
    const g = (q < 0 ? p.ad : p.ai) ?? an(k.E, k.H), id = `br${q}`;
    return <g key={q}>
      <path d={d} {...ST} strokeWidth={66} fill="none" /><path d={d} stroke={c} strokeWidth={53} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <mask id={id} maskUnits="userSpaceOnUse" x={-900} y={-1200} width={1800} height={1400}><path d={d} stroke="#fff" strokeWidth={53} strokeLinecap="round" strokeLinejoin="round" fill="none" /></mask>
      <g mask={`url(#${id})`}>
        <path d={d} transform={`translate(${q < 0 ? -15 : -13} 6)`} stroke="#7b2a4a" strokeWidth={18} fill="none" opacity={0.2} strokeLinecap="round" />
        {q < 0 ? <><g transform={`translate(${S0.x} ${S0.y}) rotate(${an(S0, k.E) - 90})`}><TatuajeAlto /></g><g transform={`translate(${k.E.x} ${k.E.y}) rotate(${an(k.E, k.H) - 90})`}><TatuajeBajo /></g></> : <g transform={`translate(${k.E.x} ${k.E.y}) rotate(${an(k.E, k.H) - 90})`}><Espinas /></g>}
        {luz > 0 && q > 0 && <path d={d} transform="translate(-15 -8)" stroke={TURQ} strokeWidth={9} fill="none" opacity={luz * 0.6} strokeLinecap="round" />}
      </g>
      {tipo === 'celular' && celular ? <g transform={`translate(${k.H.x - 40} ${k.H.y - 34}) rotate(${q > 0 ? p.ai ?? -8 : 8})`}><ManoCel c={luzC} luz={luz} /></g> : <g transform={`translate(${k.H.x} ${k.H.y}) rotate(${g}) scale(1 ${q < 0 ? 1 : -1})`}><ManoD tipo={tipo} c={c} /></g>}
    </g>;
  };
  const tl = `translate(${dx} 0) skewX(${-(p.lean ?? 0)})`, V = -350 - up;
  const cuerpo = `M-46 ${V - 8}Q${-W + 6} ${V - 4} ${-W - 6} ${V + 34}Q${-W + 2} ${V + 120}-92-150Q-88-90-96-46H96Q88-90 92-150Q${W - 2} ${V + 120} ${W + 6} ${V + 34}Q${W - 6} ${V - 4} 46 ${V - 8}Z`;
  const musc = `M-74 ${V + 2}Q-72 ${V + 84}-104 ${V + 112}Q-96-140-92-120Q-88-80-98-40Q0-22 98-40Q88-80 92-120Q96-140 104 ${V + 112}Q72 ${V + 84} 74 ${V + 2}L44 ${V - 4}Q40 ${V + 66} 0 ${V + 70}Q-40 ${V + 66}-44 ${V - 4}Z`;
  const cad = (p.cadena ?? 0);
  const eslabones = Array.from({length: 19}, (_, i) => {const u = i / 18, xx = lerp(-52, 52, u), yy = V + 4 + Math.sin(u * Math.PI) * (74 + cad * 8); return <ellipse key={i} cx={xx + Math.sin(u * Math.PI) * cad * Math.sin(t * 20) * 6} cy={yy} rx={5.6} ry={4.6} fill={i % 3 ? '#E3E8EE' : '#FFFFFF'} stroke={INK} strokeWidth={2.6} />;});
  return <g>
    <ellipse cy={6} rx={300} ry={26} fill="#0d0713" opacity={0.45} />
    <path d="M-236-22Q-240-56-190-58H190Q240-56 236-22Q230 14 0 14Q-230 14-236-22Z" fill="#C2241F" {...ST} strokeWidth={7} /><path d="M-226-16Q0 16 226-16" stroke="#FF7A5C" strokeWidth={5} fill="none" opacity={0.8} /><path d="M-160-2V8M-80 4V13M0 5V14M80 4V13M160-2V8" stroke="#7E1212" strokeWidth={5} />
    <g>{([-1, 1] as const).map((q) => {const d = `M${q * 52}-84Q${q * 170}-124 ${q * 226}-84Q${q * 238}-58 ${q * 150}-46L${q * -20}-34`; return <g key={q}><path d={d} {...ST} strokeWidth={74} fill="none" /><path d={d} stroke="#2B2733" strokeWidth={60} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${q * 70}-104Q${q * 170}-140 ${q * 226}-100`} stroke="#4A4456" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M${q * 120}-54Q${q * 160}-62 ${q * 190}-56`} stroke="#15121b" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;})}<Tenis x={-72} q={-1} /><Tenis x={72} q={1} /></g>
    <g transform={tl}>
      <path d={cuerpo} fill={PIEL} {...ST} strokeWidth={7} />
      <path d={`M-46 ${V - 70}L-54 ${V + 6}Q0 ${V + 66} 54 ${V + 6}L46 ${V - 70}Z`} fill={PIEL} /><path d={`M-46 ${V - 70}L-52 ${V - 2}M46 ${V - 70}L52 ${V - 2}`} {...ST} strokeWidth={7} />
      <path d={`M-46 ${V - 62}Q0 ${V - 12} 46 ${V - 62}L47 ${V - 40}Q0 ${V + 2}-47 ${V - 40}Z`} fill="#6a2430" opacity={0.35} />
      <g fill={INK} fontFamily="Pirata" textAnchor="middle"><text y={V - 4} fontSize={27}>Blessed</text><text y={V + 21} fontSize={21}>SAYONARA</text></g>
      <clipPath id="musc"><path d={musc} /></clipPath><path d={musc} fill="#FBF4E6" {...ST} strokeWidth={6.5} />
      <g clipPath="url(#musc)">{Array.from({length: 21}, (_, i) => <path key={i} d={`M${-100 + i * 10} ${V}Q${(-100 + i * 10) * 0.86}-160 ${-100 + i * 10}-20`} stroke="#D9CDBB" strokeWidth={2} fill="none" />)}<path d={`M-120 ${V}H-52Q-92-190-50-20H-120Z`} fill="#6b2a55" opacity={0.2} /><path d={`M-60 ${V + 128}Q-26 ${V + 146}-6 ${V + 130}Q22 ${V + 148} 60 ${V + 126}M-84-92Q-30-72 10-86M84-116Q40-92 26-98`} stroke="#A8968C" strokeWidth={5} fill="none" strokeLinecap="round" />{luz > 0 && <ellipse cx={104} cy={V + 90} rx={130} ry={150} fill="url(#turq)" opacity={luz * 0.7} />}</g>
      <path d={`M-44 ${V - 4}Q-40 ${V + 66} 0 ${V + 70}Q40 ${V + 66} 44 ${V - 4}`} stroke="#CFC1AE" strokeWidth={4} transform="translate(0 7)" fill="none" />
      {eslabones}
    </g>
    <g transform={`translate(${cx} ${cy}) rotate(${(p.lean ?? 0) * 0.6 + (p.tilt ?? 0)} 0 130)`}><Cabeza p={p} t={t} /></g>
    {brazo(1)}{brazo(-1)}
  </g>;
};
