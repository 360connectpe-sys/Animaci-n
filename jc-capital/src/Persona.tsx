import React from 'react';
import {INK, blink, clamp, lerp, mix, wob} from './m';
/** Personaje articulado. Origen: suelo entre los pies. Altura de referencia ≈ 740 u. Brazos y piernas con cinemática inversa. */
export type P = {x: number; y: number};
export type Mano = 'puno' | 'abierta' | 'agarra' | 'plana';
export type Boca = 'sonrisa' | 'risa' | 'o' | 'dientes' | 'media';
export type Pose = {
  yaw?: number; lean?: number; tilt?: number; nod?: number; crouch?: number;
  hl?: P; hr?: P; ml?: Mano; mr?: Mano; al?: number; ar?: number; codoL?: 1 | -1; codoR?: 1 | -1;
  fl?: P; fr?: P; ceja?: number; ang?: number; ojos?: 'abiertos' | 'felices' | 'bizcos'; abre?: number; gx?: number; gy?: number; boca?: Boca;
};
export type Id = 'A' | 'B' | 'C' | 'D' | 'E';
type Ficha = {piel: string; pelo: string; W: number; cintura: number; cadera: number; s: number; seed: number; cara: number; mujer?: boolean};
export const FICHA: Record<Id, Ficha> = {
  A: {piel: '#C98A62', pelo: '#2A1D1A', W: 112, cintura: 108, cadera: 98, s: 0.97, seed: 1, cara: 1.06},
  B: {piel: '#C68458', pelo: '#1D1718', W: 104, cintura: 96, cadera: 90, s: 0.97, seed: 2.7, cara: 1.03},
  C: {piel: '#D59B72', pelo: '#2C1F1B', W: 98, cintura: 80, cadera: 78, s: 1.08, seed: 4.1, cara: 0.95},
  D: {piel: '#EDB596', pelo: '#94683F', W: 112, cintura: 112, cadera: 124, s: 1.0, seed: 5.9, cara: 1.05, mujer: true},
  E: {piel: '#C1835A', pelo: '#4A3024', W: 76, cintura: 66, cadera: 80, s: 0.89, seed: 7.3, cara: 0.95, mujer: true},
};
const HIP = 292, TOR = 236, R = 88, SEG = 112;
const ST = {stroke: INK, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const ik = (S: P, T: P, len: number, bend: number) => {
  let dx = T.x - S.x, dy = T.y - S.y, d = Math.hypot(dx, dy) || 0.001;
  const m = len * 2 - 0.5;
  if (d > m) {dx *= m / d; dy *= m / d; d = m;}
  const h = Math.sqrt(Math.max(0, len * len - (d * d) / 4));
  return {E: {x: S.x + dx / 2 + (-dy / d) * h * bend, y: S.y + dy / 2 + (dx / d) * h * bend}, H: {x: S.x + dx, y: S.y + dy}};
};
const tubo = (S: P, E: P, H: P, a = 0.78) => `M${S.x} ${S.y}L${lerp(S.x, E.x, a)} ${lerp(S.y, E.y, a)}Q${E.x} ${E.y} ${lerp(H.x, E.x, a)} ${lerp(H.y, E.y, a)}L${H.x} ${H.y}`;
/** Caminar con pies plantados. dist en unidades locales. */
export const camina = (dist: number, dir: number, paso = 96): Pose => {
  const pie = (o: number): P => {
    const p = (((dist / (2 * paso) + o) % 1) + 1) % 1;
    if (p < 0.5) return {x: (paso / 2 - p * 2 * paso) * dir, y: 0};
    const k = (p - 0.5) * 2;
    return {x: (-paso / 2 + k * k * (3 - 2 * k) * paso) * dir, y: -26 * Math.sin(Math.PI * k)};
  };
  return {fl: pie(0), fr: pie(0.5), crouch: 6 + 5 * Math.cos((dist / paso) * Math.PI * 2)};
};

const ManoD: React.FC<{H: P; E: P; tipo: Mano; lado: number; c: string; giro?: number; reloj?: string; unas?: boolean}> = ({H, E, tipo, lado, c, giro, reloj, unas}) => {
  const a = giro ?? (Math.atan2(H.y - E.y, H.x - E.x) * 180) / Math.PI;
  const dedo = (d: string, w = 9) => <><path d={d} {...ST} strokeWidth={w + 7} fill="none" /><path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" /></>;
  return (
    <g transform={`translate(${H.x} ${H.y}) rotate(${a}) scale(1 ${lado})`}>
      {tipo === 'abierta' && [[-26, 20], [-9, 27], [9, 27], [25, 21]].map(([g, l], i) => <g key={i} transform={`rotate(${g})`}>{dedo(`M10 0L${l + 8} 0`, 8)}{unas && <circle cx={l + 8} r={3} fill="#E9A3A0" />}</g>)}
      {(tipo === 'abierta' || tipo === 'plana') && dedo('M4 10L13 25', 8)}
      {tipo === 'plana' && [-9, 0, 9].map((y) => <g key={y}>{dedo(`M8 ${y}L27 ${y * 0.9}`, 8)}</g>)}
      <circle cx={5} r={17} fill={c} {...ST} strokeWidth={5} />
      {tipo === 'agarra' && [-10, -1, 8].map((y) => <g key={y}>{dedo(`M4 ${y}L17 ${y}`, 6)}</g>)}
      {tipo === 'puno' && <path d="M12 -7L18 -6M13 1L19 1M12 8L17 8" {...ST} strokeWidth={2.6} opacity={0.6} fill="none" />}
      <circle cx={2} r={13} fill={c} />
      {reloj && <g transform="translate(-16 0)"><rect x={-7} y={-13} width={14} height={26} rx={4} fill={reloj} {...ST} strokeWidth={3.5} /><circle r={11} fill={mix(reloj, '#ffffff', 0.55)} {...ST} strokeWidth={3.5} /><path d="M0 0V-6M0 0L4 2" {...ST} strokeWidth={2} /></g>}
    </g>
  );
};

const PeloAtras: React.FC<{id: Id; y: number; sw: number}> = ({id, y, sw}) => {
  const c = FICHA[id].pelo;
  if (id === 'E') return <path d={`M-92-10C-104-96 104-96 92-10C${104 + sw} 40 ${108 + sw} 72 ${92 + sw} 104Q${60 + sw} 118 34 96L-34 96Q${-60 + sw} 118 ${-92 + sw} 104C${-108 + sw} 72 ${-104 + sw} 40-92-10Z`} fill={mix(c, '#000000', 0.25)} {...ST} strokeWidth={6} />;
  if (id === 'D') return <path d={`M-88 0C-98-104 98-104 88 0Q84 40 70 54L-70 54Q-84 40-88 0Z`} fill={mix(c, '#000000', 0.3)} {...ST} strokeWidth={6} />;
  return null;
};
const Trenza: React.FC<{x: number; sw: number; c: string}> = ({x, sw, c}) => (
  <g transform={`translate(${x} 40) rotate(${sw})`}>
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M-15 ${i * 23}Q0 ${i * 23 - 12} 15 ${i * 23}Q12 ${i * 23 + 26} 0 ${i * 23 + 30}Q-12 ${i * 23 + 26}-15 ${i * 23}Z`} fill={i % 2 ? c : mix(c, '#E9BE7C', 0.35)} {...ST} strokeWidth={4.5} /><path d={`M-6 ${i * 23 + 3}Q2 ${i * 23 + 12} 2 ${i * 23 + 22}`} stroke={mix(c, '#000000', 0.4)} strokeWidth={2.5} fill="none" /></g>)}
    <rect x={-9} y={118} width={18} height={9} rx={4} fill="#5A3A22" {...ST} strokeWidth={3.5} /><path d="M-8 128Q-13 148-3 154Q12 150 8 128Z" fill={c} {...ST} strokeWidth={4.5} />
  </g>
);
const Pelo: React.FC<{id: Id; y: number; sw: number}> = ({id, y, sw}) => {
  const c = FICHA[id].pelo, hi = mix(c, '#ffffff', 0.3);
  const st = {...ST, strokeWidth: 6}, o = y * 12;
  const luz = (d: string) => <path d={d} stroke={hi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />;
  if (id === 'A') return <g transform={`translate(${o * 0.6} 0)`}><path d="M-89 2C-97-34-94-62-74-82C-58-108-24-116 6-113C46-114 78-96 88-60C95-40 93-16 88 2L76-6C78-26 74-40 64-52C48-60 36-54 20-62C2-54-14-62-30-56C-46-60-58-52-66-44C-76-34-77-20-77-6Z" fill={c} {...st} />{luz('M-52-84Q-20-102 18-98M34-92Q58-84 68-68')}<path d="M-34-60L-28-78M-4-60L4-80M28-60L34-78" stroke={hi} strokeWidth={3} opacity={0.35} strokeLinecap="round" /></g>;
  if (id === 'B') return <g transform={`translate(${o * 0.6} 0)`}><path d={`M-88 6C-98-40-92-86-56-104C-20-118 34-118 62-100C94-80 97-38 88 6L78-2C80-22 78-34 72-42L56-36L48-46L30-34L20-44L2-33L-10-44L-28-33L-38-44L-54-34L-64-44C-76-34-79-20-78-2Z`} fill={c} {...st} />{luz('M-58-80Q-24-100 20-98M38-92Q62-82 72-62')}<path d="M-38-46L-30-64M-10-46L-2-66M20-46L28-64M48-48L54-62" stroke={hi} strokeWidth={3} opacity={0.4} strokeLinecap="round" /></g>;
  if (id === 'C') return <g transform={`translate(${o * 0.6} 0)`}><path d={`M-88 2C-100-46-92-92-60-112L-52-104C-40-124-8-132 4-122C30-134 60-122 66-108C92-96 99-46 88 2L76-4C78-26 72-40 64-50C58-38 46-32 36-30C38-40 36-48 30-54C22-40 8-32-6-28C-4-38-6-46-12-52C-24-38-38-32-50-30C-50-38-52-44-58-50C-72-38-77-22-76-4Z`} fill={c} {...st} />{luz('M-56-88Q-30-110 4-104M24-108Q56-104 70-78')}<path d="M-20-58Q-14-82 2-96M22-60Q26-80 40-94M-54-54Q-52-74-40-88" stroke={hi} strokeWidth={3.2} opacity={0.4} strokeLinecap="round" fill="none" /></g>;
  if (id === 'D') return (
    <g transform={`translate(${o * 0.6} 0)`}>
      <path d="M-90 14C-102-40-92-86-54-106C-20-120 26-120 56-106C92-86 102-40 90 14C82-6 78-28 62-46C40-66 20-74 4-82C-16-72-40-62-60-44C-78-26-82-6-90 14Z" fill={c} {...st} />
      <path d="M-70-40Q-50-78 0-90M70-40Q52-78 8-90M-46-58Q-30-86 2-100M48-58Q34-86 8-100" stroke={mix(c, '#F2CD8E', 0.55)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} />
      <g transform={`translate(${o * 0.5} -88)`}><path d="M-8-2Q0-9 8-2" {...ST} strokeWidth={6} fill="none" />{[-1, 1].map((q) => <g key={q}><path d={`M${q * 8} -8Q${q * 34} -22 ${q * 58} -8Q${q * 60} 14 ${q * 34} 15Q${q * 10} 14 ${q * 8} -8Z`} fill="#6D6470" fillOpacity={0.75} {...ST} strokeWidth={6.5} /><path d={`M${q * 20} -6L${q * 32} -9`} stroke="#fff" strokeWidth={4} opacity={0.7} strokeLinecap="round" /><path d={`M${q * 58} -4L${q * 80} 24`} {...ST} strokeWidth={6} /></g>)}</g>
    </g>
  );
  return (
    <g transform={`translate(${o * 0.6} 0)`}>
      <path d={`M-90 26C-104-46-90-98-40-112C-10-122 40-120 68-100C100-74 102-20 ${94 + sw} 30Q${98 + sw} 66 ${84 + sw} 86Q70 62 74 26C78-10 66-44 34-62C10-72-14-78-30-90C-34-60-60-46-72-18C-80 6-76 46-80 72Q${-96 + sw} 62-90 26Z`} fill={c} {...st} />
      <path d={`M-22-98C10-80 60-70 82-10M0-104Q58-94 86-36M-40-92Q-70-64-80-16M88 0Q92 40 ${82 + sw} 70`} stroke="#B9824F" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
  );
};

const manchas = Array.from({length: 112}, (_, i) => ({x: ((i % 8) - 3.5) * 25 + ((Math.floor(i / 8) % 2) * 12) + ((i * 7) % 9) - 4, y: Math.floor(i / 8) * 27 - 14 + ((i * 5) % 9), r: (i * 53) % 180, k: 0.75 + ((i * 7) % 5) / 9}));
const Ropa: React.FC<{id: Id; y: number; t: number; uid: string}> = ({id, y, t, uid}) => {
  const f = FICHA[id], w = 1 - Math.abs(y) * 0.13, W = f.W * w, C = f.cintura * w, H = f.cadera * w, T = -TOR, o = y * 20;
  const st = {...ST, strokeWidth: 6};
  const cuello = f.piel;
  const torso = `M${-W * 0.5} ${T - 4}Q${-W} ${T + 4} ${-W} ${T + 48}Q${-W + 6} ${-110} ${-C} ${-70}Q${-C - 2} -20 ${-H - 2} 26Q0 40 ${H + 2} 26Q${C + 2} -20 ${C} -70Q${W - 6} -110 ${W} ${T + 48}Q${W} ${T + 4} ${W * 0.5} ${T - 4}Z`;
  const sombra = <path d={`M${W * 0.3} ${T}Q${W * 0.62} -110 ${C * 0.42} 40L${W + 20} 40L${W + 20} ${T - 10}Z`} fill="#1A1030" opacity={0.2} />;
  const pliegue = (c: string) => <path d={`M${-W + 12} -150Q${-W * 0.6} -132 ${-W * 0.4} -138M${W - 12} -132Q${W * 0.6} -112 ${W * 0.36} -120M${-C + 8} -34Q${-C * 0.4} -14 4 -22M${C - 8} -56Q${C * 0.6} -38 ${C * 0.3} -42`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />;
  const def = <clipPath id={`t${uid}`}><path d={torso} /></clipPath>;
  if (id === 'A' || id === 'C') {
    const c = id === 'A' ? '#23694B' : '#CFCBC2', d = mix(c, '#000000', id === 'A' ? 0.35 : 0.25);
    return <g>{def}<path d={torso} fill={c} {...st} /><g clipPath={`url(#t${uid})`}>{sombra}{id === 'C' && Array.from({length: 26}, (_, i) => <path key={i} d={`M${-90 + ((i * 47) % 180)} ${T + 20 + ((i * 71) % 230)}h${10 + (i % 4) * 5}`} stroke="#A9A49A" strokeWidth={2} opacity={0.55} />)}<path d={`M${-W} 14Q0 28 ${W} 14`} stroke={d} strokeWidth={3} strokeDasharray="7 6" fill="none" /></g>{pliegue(d)}
      <path d={`M${o - 26} ${T - 8}L${o} ${T + 44}L${o + 26} ${T - 8}Z`} fill={cuello} {...ST} strokeWidth={5} />
      <path d={`M${o - 11} ${T + 36}h22v52h-22Z`} fill={mix(c, '#ffffff', 0.08)} {...ST} strokeWidth={4} /><circle cx={o} cy={T + 54} r={4} fill="#F3EEDF" {...ST} strokeWidth={2.5} /><circle cx={o} cy={T + 74} r={4} fill="#F3EEDF" {...ST} strokeWidth={2.5} />
      {[-1, 1].map((q) => <path key={q} d={`M${o + q * 34} ${T - 20}Q${o + q * 60} ${T - 4} ${o + q * 52} ${T + 26}L${o + q * 9} ${T + 40}Q${o + q * 20} ${T + 8} ${o + q * 34} ${T - 20}Z`} fill={mix(c, '#ffffff', 0.12)} {...ST} strokeWidth={5} />)}</g>;
  }
  if (id === 'B') return <g>{def}<path d={torso} fill="#D3BE98" {...st} /><g clipPath={`url(#t${uid})`}>{sombra}<path d={`M${-W} 14Q0 28 ${W} 14`} stroke="#A48D66" strokeWidth={3} strokeDasharray="7 6" fill="none" /></g>{pliegue('#9B855F')}<path d={`M${o - 42} ${T - 10}Q${o} ${T + 40} ${o + 42} ${T - 10}Z`} fill={cuello} {...ST} strokeWidth={5} /><path d={`M${o - 50} ${T - 8}Q${o} ${T + 56} ${o + 50} ${T - 8}`} stroke="#A48D66" strokeWidth={3.5} fill="none" /><path d={`M${o + 28} ${T + 84}h34M${o + 28} ${T + 93}h22`} stroke="#6E5E44" strokeWidth={4} strokeLinecap="round" /></g>;
  if (id === 'D') {
    const v = wob(t, 3) * 4;
    const top = `M${-W * 0.74} ${T + 46}Q0 ${T + 62} ${W * 0.74} ${T + 46}Q${W + 6} ${T + 72} ${W * 0.98} -120Q${C} -96 ${C} -70L${-C} -70Q${-C} -96 ${-W * 0.98} -120Q${-W - 6} ${T + 72} ${-W * 0.74} ${T + 46}Z`;
    return <g>
      <path d={`M${-W * 0.5} ${T - 2}Q${-W} ${T + 6} ${-W} ${T + 60}L${W} ${T + 60}Q${W} ${T + 6} ${W * 0.5} ${T - 2}Z`} fill={cuello} {...st} />
      <path d={`M${o - 22} ${T + 18}Q${o - 40} ${T + 12} ${o - 52} ${T + 16}M${o + 22} ${T + 18}Q${o + 40} ${T + 12} ${o + 52} ${T + 16}`} stroke={mix(cuello, '#8a4a30', 0.5)} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d={`M${-C} -72Q${-H - 10} 30 ${-H - 24 + v} 262Q0 284 ${H + 24 + v} 262Q${H + 10} 30 ${C} -72Z`} fill="#7B5638" {...st} />
      <path d={`M${H * 0.35} -60Q${H * 0.5} 90 ${H * 0.45 + v} 270L${H + 22 + v} 260Q${H + 8} 30 ${C - 3} -66Z`} fill="#1A1030" opacity={0.2} />
      <path d={`M${-C * 0.6} -50Q${-H * 0.62} 90 ${-H * 0.7 + v} 254M${-C * 0.2} -50Q${-H * 0.2} 110 ${-H * 0.28 + v} 262M${C * 0.35} -50Q${H * 0.36} 100 ${H * 0.4 + v} 262M${C * 0.75} -50Q${H * 0.8} 90 ${H * 0.86 + v} 250`} stroke="#543822" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={top} fill="#805A3B" {...st} />
      {[-1, 1].map((q) => <g key={q}><path d={`M${q * W * 0.44} ${T + 52}L${q * W * 0.36} ${T + 6}`} stroke={INK} strokeWidth={9} /><path d={`M${q * W * 0.8} ${T + 56}Q${q * W * 0.86} ${T + 20} ${q * W * 0.68} ${T - 2}L${q * W * 0.46} ${T}Q${q * W * 0.6} ${T + 24} ${q * W * 0.54} ${T + 60}Z`} fill="#805A3B" {...ST} strokeWidth={5} /><path d={`M${q * W * 0.82} ${T + 54}q${q * 12} -10 ${q * 2} -20q${q * 12} -8 ${-q * 4} -18q${q * 6} -10 ${-q * 10} -16`} stroke={INK} strokeWidth={4} fill="#6B4A30" strokeLinecap="round" /></g>)}
      <path d={`M${-W * 0.76} ${T + 48}${Array.from({length: 9}, (_, i) => `q${(W * 1.52) / 36} -11 ${(W * 1.52) / 18} 0t${(W * 1.52) / 18} 0`).join('')}`} stroke={INK} strokeWidth={4.5} fill="none" />
      <path d={`M${-W * 0.9} ${T + 84}Q0 ${T + 98} ${W * 0.9} ${T + 84}M${-W * 0.96} -116Q0 -100 ${W * 0.96} -116M${-C} -76Q0 -62 ${C} -76`} stroke="#543822" strokeWidth={4} fill="none" />
      <path d={`M${o} ${T + 56}Q${o + 4} -40 ${o * 0.5 + v * 0.4} 268`} stroke="#543822" strokeWidth={3} fill="none" />{[-168, -140, -112, -84, -50, -16, 20, 58, 98].map((q) => <circle key={q} cx={o * (q < 0 ? 1 : 0.8)} cy={q} r={4} fill="#A9825C" {...ST} strokeWidth={2.4} />)}
    </g>;
  }
  const v = wob(t, 6) * 2;
  const vest = `M${-W * 0.42} ${T + 2}L${-W * 0.66} ${T + 4}Q${-W * 0.72} ${T + 40} ${-W} ${T + 74}Q${-W + 4} -100 ${-C} -70Q${-H - 6} 0 ${-H - 4 + v} 128Q0 144 ${H + 4 + v} 128Q${H + 6} 0 ${C} -70Q${W - 4} -100 ${W} ${T + 74}Q${W * 0.72} ${T + 40} ${W * 0.66} ${T + 4}L${W * 0.42} ${T + 2}Q${o + 24} ${T + 48} ${o} ${T + 66}Q${o - 24} ${T + 48} ${-W * 0.42} ${T + 2}Z`;
  return <g>
    <path d={`M${-W * 0.5} ${T - 2}Q${-W} ${T + 6} ${-W} ${T + 80}L${W} ${T + 80}Q${W} ${T + 6} ${W * 0.5} ${T - 2}Z`} fill={cuello} {...st} />
    <clipPath id={`t${uid}`}><path d={vest} /></clipPath><path d={vest} fill="#D9B27C" {...st} />
    <g clipPath={`url(#t${uid})`}>{manchas.map((m, i) => <g key={i} transform={`translate(${m.x} ${m.y - 200}) rotate(${m.r}) scale(${m.k})`}><path d="M-9 3Q-11-8 0-9Q11-8 9 4L4 1Q3-4-1-4Q-5-3-4 4Z" fill="#231A18" /><circle cx={1} cy={2} r={2.8} fill="#A8743F" /></g>)}<path d={`M${W * 0.3} ${T}Q${W * 0.6} -90 ${C * 0.4} 0L${H * 0.5} 150H${H + 30}L${W + 20} ${T}Z`} fill="#1A1030" opacity={0.2} /></g>
    <path d={vest} fill="none" {...st} />
    <path d={`M${-W * 0.36} ${T - 4}Q${o} ${T + 40} ${W * 0.36} ${T - 4}`} stroke="#E9B94C" strokeWidth={3.5} fill="none" /><circle cx={o * 0.9} cy={T + 24} r={6} fill="#B3263B" stroke="#E9B94C" strokeWidth={3} />
  </g>;
};

type Props = {id: Id; x: number; y?: number; s?: number; t: number; p?: Pose; atras?: ('L' | 'R')[]; sin?: ('L' | 'R')[]; solo?: 'L' | 'R' | 'manoL' | 'manoR'; frente?: React.ReactNode; enL?: React.ReactNode; enR?: React.ReactNode; sombra?: number};
/** Convierte un punto del mundo a unidades locales del personaje. */
export const loc = (id: Id, x: number, w: P, y = 0, s = 1): P => ({x: (w.x - x) / (FICHA[id].s * s), y: (w.y - y) / (FICHA[id].s * s)});
export const Persona: React.FC<Props> = ({id, x, y = 0, s = 1, t, p = {}, atras = [], sin = [], solo, frente, enL, enR, sombra = 0.42}) => {
  const f = FICHA[id], yaw = clamp(p.yaw ?? 0, -1, 1), ay = Math.abs(yaw), W = f.W * (1 - ay * 0.13);
  const br = Math.sin(t * 2.1 + f.seed), crouch = p.crouch ?? 0, hip = -HIP + crouch, lean = p.lean ?? 0, la = (lean * Math.PI) / 180;
  const uid = `${id}${Math.round(x)}${Math.round(y)}`;
  const piel = f.piel, dk = mix(piel, '#5a2430', 0.28);
  const hombro = (q: number): P => {const sx = q * (W - 15), sy = -TOR + 30 - br * 1.5; return {x: sx * Math.cos(la) - sy * Math.sin(la), y: hip + sx * Math.sin(la) + sy * Math.cos(la)};};
  const manga = id === 'A' ? '#23694B' : id === 'B' ? '#D3BE98' : id === 'C' ? '#CFCBC2' : null;
  const brazo = (q: -1 | 1, soloMano = false) => {
    const S = hombro(q), T = (q < 0 ? p.hl : p.hr) ?? {x: q * (W + 22) + Math.sin(la) * 40, y: hip - 2 + br * 2};
    const a = ik(S, T, SEG, 1), b = ik(S, T, SEG, -1), forz = q < 0 ? p.codoL : p.codoR;
    const sc = (k: P) => k.y + (k.x - S.x) * q * 0.9;
    const c = forz ? (forz === 1 ? a : b) : sc(a.E) > sc(b.E) ? a : b;
    const d = tubo(S, c.E, c.H), k = 0.62, M = {x: lerp(S.x, c.E.x, k), y: lerp(S.y, c.E.y, k)};
    const reloj = id === 'A' && q < 0 ? '#C9CED6' : id === 'D' && q > 0 ? '#D9A83E' : undefined;
    const mano = <ManoD H={c.H} E={c.E} tipo={(q < 0 ? p.ml : p.mr) ?? 'puno'} lado={q < 0 ? 1 : -1} c={piel} giro={q < 0 ? p.al : p.ar} reloj={reloj} unas={f.mujer} />;
    if (soloMano) return mano;
    const an = Math.atan2(M.y - S.y, M.x - S.x), nx = -Math.sin(an), ny = Math.cos(an);
    const g0 = 24, g1 = 29;
    return (
      <g key={q}>
        <path d={d} {...ST} strokeWidth={id === 'D' ? 36 : 32} fill="none" /><path d={d} stroke={piel} strokeWidth={id === 'D' ? 25 : 21} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={d} transform="translate(4 4)" stroke={dk} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.45} />
        {q < 0 ? enL && <g transform={`translate(${c.H.x} ${c.H.y})`}>{enL}</g> : enR && <g transform={`translate(${c.H.x} ${c.H.y})`}>{enR}</g>}
        {mano}
        {manga && <g><path d={`M${S.x + nx * g0} ${S.y + ny * g0}Q${S.x - Math.cos(an) * 30} ${S.y - Math.sin(an) * 30} ${S.x - nx * g0} ${S.y - ny * g0}L${M.x - nx * g1} ${M.y - ny * g1}Q${M.x + Math.cos(an) * 8} ${M.y + Math.sin(an) * 8} ${M.x + nx * g1} ${M.y + ny * g1}Z`} fill={manga} /><path d={`M${S.x + nx * g0 + Math.cos(an) * 14} ${S.y + ny * g0 + Math.sin(an) * 14}L${M.x + nx * g1} ${M.y + ny * g1}Q${M.x + Math.cos(an) * 8} ${M.y + Math.sin(an) * 8} ${M.x - nx * g1} ${M.y - ny * g1}L${S.x - nx * g0 + Math.cos(an) * 14} ${S.y - ny * g0 + Math.sin(an) * 14}`} {...ST} strokeWidth={6} fill="none" /><path d={`M${lerp(S.x, M.x, 0.86) - nx * 26} ${lerp(S.y, M.y, 0.86) - ny * 26}L${lerp(S.x, M.x, 0.86) + nx * 26} ${lerp(S.y, M.y, 0.86) + ny * 26}`} stroke={mix(manga, '#000000', 0.3)} strokeWidth={3} strokeDasharray="6 5" /></g>}
      </g>
    );
  };
  if (solo) return <g transform={`translate(${x} ${y}) scale(${f.s * s})`}>{solo === 'L' ? brazo(-1) : solo === 'R' ? brazo(1) : solo === 'manoL' ? brazo(-1, true) : brazo(1, true)}</g>;
  const pant = id === 'A' ? '#41688C' : id === 'B' ? '#6D6A67' : '#7F9DB5';
  const pierna = (q: -1 | 1) => {
    const H = {x: q * f.cadera * 0.48 * (1 - ay * 0.3), y: hip + 8}, z = (q < 0 ? p.fl : p.fr) ?? {x: q * f.cadera * 0.56, y: 0};
    const F = {x: z.x, y: z.y - 20}, k = ik(H, F, Math.min(141, Math.hypot(F.x - H.x, F.y - H.y) / 2 + 1.2), ay > 0.3 ? (yaw > 0 ? -1 : 1) : q > 0 ? -1 : 1), d = tubo(H, k.E, k.H), dir = ay > 0.3 ? Math.sign(yaw) : q;
    return <g key={q}>
      <path d={d} {...ST} strokeWidth={f.mujer ? 32 : 46} fill="none" /><path d={d} stroke={f.mujer ? piel : pant} strokeWidth={f.mujer ? 21 : 34} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {!f.mujer && <path d={d} transform="translate(-6 0)" stroke={mix(pant, '#ffffff', 0.3)} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />}
      <g transform={`translate(${k.H.x} ${k.H.y}) scale(${dir} 1)`}>
        {f.mujer ? <g><path d="M-14 4Q-14-8 0-8Q24-2 38 12L38 18L-14 18Z" fill={piel} {...ST} strokeWidth={5} /><path d="M-16 19H40" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M-12-2Q4 0 12-8M14 14Q18 4 26 4" stroke={id === 'D' ? '#8A5230' : '#D9C09A'} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          : <g><path d="M-22 8Q-24-10-12-14H12Q20-4 38 0Q50 4 50 17H-22Z" fill={id === 'A' ? '#6B4630' : id === 'B' ? '#ECE7DD' : '#F4F4F2'} {...ST} strokeWidth={6} /><path d="M-23 19H51" stroke={id === 'A' ? '#33221A' : '#FFFFFF'} strokeWidth={8} strokeLinecap="round" /><path d="M-24 24H52" stroke={INK} strokeWidth={4} strokeLinecap="round" /><path d="M12-8L20 2M22-4L29 5" stroke={id === 'A' ? '#E0C9A5' : '#8C8A88'} strokeWidth={3.5} strokeLinecap="round" /></g>}
      </g>
    </g>;
  };
  const bl = blink(t, f.seed), ab = clamp((p.abre ?? 0.9) * (1 - bl), 0, 1.5), ex = yaw * 27, sw = wob(t, f.seed, 1.2) * 3 - lean * 0.6;
  const mj = p.ojos ?? 'abiertos', gx = (p.gx ?? 0) * 7, gy = (p.gy ?? 0) * 7, ce = p.ceja ?? 0, an = p.ang ?? 0, cs = f.cara;
  const ojo = (q: -1 | 1) => {
    const n = 1 - (q * yaw > 0 ? ay * 0.3 : 0), cx = ex + q * 33 * (1 - ay * 0.2);
    if (mj === 'felices') return <path key={q} d={`M${cx - 16 * n} 4Q${cx} -17 ${cx + 16 * n} 4`} {...ST} strokeWidth={6.5} fill="none" />;
    if (ab < 0.16) return <path key={q} d={`M${cx - 15 * n} 0Q${cx} 8 ${cx + 15 * n} 0`} {...ST} strokeWidth={5.5} fill="none" />;
    const ry = 17 * Math.min(1.3, ab), px = cx + (mj === 'bizcos' ? -q * 8.5 : gx * n), py = -2 + (mj === 'bizcos' ? 7 : gy) * Math.min(1, ab);
    return <g key={q}><ellipse cx={cx} cy={-2} rx={15.5 * n} ry={ry} fill="#fff" {...ST} strokeWidth={4.5} /><circle cx={px} cy={py} r={Math.min(8.6, ry - 1)} fill={id === 'D' ? '#5B7A5E' : '#4B2B1C'} /><circle cx={px} cy={py} r={Math.min(5.6, ry - 2)} fill={INK} /><circle cx={px + 3} cy={py - 3.5} r={2.7} fill="#fff" />{f.mujer && <path d={`M${cx + q * 12 * n} ${-2 - ry * 0.62}l${q * 9} -7M${cx + q * 14 * n} ${-2 - ry * 0.25}l${q * 9} -3`} {...ST} strokeWidth={4} />}</g>;
  };
  const mx = ex * 1.12, b = p.boca ?? 'sonrisa', labio = id === 'E' ? '#C93A48' : id === 'D' ? '#C8645E' : null;
  const bs = {...ST, strokeWidth: 5.5, fill: 'none'};
  const boca = b === 'sonrisa' ? <g><path d={`M${mx - 20} 38Q${mx} 56 ${mx + 20} 38`} {...bs} />{labio && <path d={`M${mx - 13} 44Q${mx} 54 ${mx + 13} 44`} stroke={labio} strokeWidth={5} fill="none" strokeLinecap="round" />}</g>
    : b === 'media' ? <path d={`M${mx - 13} 43Q${mx + 3} 48 ${mx + 16} 38`} {...bs} />
    : b === 'o' ? <ellipse cx={mx} cy={47} rx={10} ry={13} {...bs} fill="#571823" />
    : b === 'dientes' ? <g><path d={`M${mx - 25} 34Q${mx} 42 ${mx + 25} 34Q${mx + 18} 59 ${mx} 59Q${mx - 18} 59 ${mx - 25} 34Z`} {...bs} fill="#fff" stroke={INK} /><path d={`M${mx - 17} 53Q${mx} 63 ${mx + 17} 53`} stroke={labio ?? 'none'} strokeWidth={4} fill="none" /></g>
    : <g><path d={`M${mx - 27} 32Q${mx} 39 ${mx + 27} 32Q${mx + 22} 68 ${mx} 68Q${mx - 22} 68 ${mx - 27} 32Z`} {...bs} fill="#571823" /><path d={`M${mx - 21} 36Q${mx} 42 ${mx + 21} 36L${mx + 19} 44Q${mx} 50 ${mx - 19} 44Z`} fill="#fff" /><path d={`M${mx - 13} 62Q${mx} 50 ${mx + 13} 62Q${mx} 70 ${mx - 13} 62Z`} fill="#EE7480" /></g>;
  const hy = -TOR - 102 - br * 2 + (p.nod ?? 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${f.s * s})`}>
      {sombra > 0 && <><ellipse cx={0} cy={4} rx={f.cadera + 62} ry={20} fill="#0A0818" opacity={sombra * 0.6} /><ellipse cx={0} cy={3} rx={f.cadera + 22} ry={11} fill="#0A0818" opacity={sombra} /></>}
      {atras.map((q) => !sin.includes(q) && brazo(q === 'L' ? -1 : 1))}
      {pierna(-1)}{pierna(1)}
      {!f.mujer && <path d={`M${-f.cadera * 0.9} ${hip - 10}H${f.cadera * 0.9}L${f.cadera * 0.78} ${hip + 44}Q0 ${hip + 62} ${-f.cadera * 0.78} ${hip + 44}Z`} fill={pant} {...ST} strokeWidth={6} />}
      <g transform={`translate(0 ${hip}) rotate(${lean})`}>
        <g transform={`translate(${yaw * 7} ${hy}) rotate(${(p.tilt ?? 0)})`}><PeloAtras id={id} y={yaw} sw={sw} /></g>
        <path d={`M-27 ${-TOR - 34}L-32 ${-TOR + 8}Q0 ${-TOR + 30} 32 ${-TOR + 8}L27 ${-TOR - 34}Z`} fill={piel} {...ST} strokeWidth={6} /><path d={`M-24 ${-TOR - 26}Q0 ${-TOR + 4} 24 ${-TOR - 26}L26 ${-TOR - 10}Q0 ${-TOR + 14}-27 ${-TOR - 10}Z`} fill={dk} opacity={0.65} />
        <Ropa id={id} y={yaw} t={t} uid={uid} />
      </g>
      <g transform={`rotate(${lean} 0 ${hip}) translate(${yaw * 7} ${hip + hy}) rotate(${p.tilt ?? 0} 0 60)`}>
        <defs><clipPath id={`c${uid}`}><ellipse rx={R * cs} ry={R + 2} /></clipPath></defs>
        {[-1, 1].map((q) => (q * yaw > 0.5 ? null : <g key={q} transform={`translate(${q * R * cs * (1 - ay * 0.08) - yaw * 9} 6)`}><ellipse rx={14} ry={20} fill={piel} {...ST} strokeWidth={5.5} /><path d={`M${q * 2} -9Q${q * 8} 0 ${q * 1} 8`} stroke={dk} strokeWidth={3.5} fill="none" />{f.mujer && <circle cx={q * 2} cy={24} r={5} fill="#E9B94C" {...ST} strokeWidth={3} />}</g>))}
        <ellipse rx={R * cs} ry={R + 2} fill={piel} {...ST} strokeWidth={6.5} />
        <g clipPath={`url(#c${uid})`}><path d="M36-100Q74 0 14 100L110 100V-100Z" fill="#5a1c3a" opacity={0.17} /><ellipse cx={-30} cy={-66} rx={62} ry={34} fill="#FFE2A8" opacity={0.32} /><ellipse cx={ex - 50} cy={27} rx={17} ry={10} fill="#E8635A" opacity={id === 'D' ? 0.5 : 0.32} /><ellipse cx={ex + 50} cy={27} rx={17} ry={10} fill="#E8635A" opacity={id === 'D' ? 0.5 : 0.32} />{id === 'D' && [[-56, 18], [-46, 14], [48, 14], [57, 19], [-38, 20], [40, 21]].map(([a, c], i) => <circle key={i} cx={ex + a} cy={c} r={2} fill="#B46A48" opacity={0.7} />)}</g>
        {ojo(-1)}{ojo(1)}
        {[-1, 1].map((q) => {const cx = ex + q * 33 * (1 - ay * 0.2); return <path key={q} d={`M${cx - q * 17} ${-31 - ce * 9 - an * 6}Q${cx + q * 2} ${-41 - ce * 11} ${cx + q * 20} ${-30 - ce * 8 + an * 5}`} stroke={mix(f.pelo, '#000000', 0.25)} strokeWidth={f.mujer ? 6 : 9} fill="none" strokeLinecap="round" />;})}
        <path d={`M${ex * 1.35 - 5} 8Q${ex * 1.35 + 13} 22 ${ex * 1.35 - 4} 25`} stroke={mix(piel, '#5a1c20', 0.55)} strokeWidth={5} fill="none" strokeLinecap="round" />
        {boca}
        <Pelo id={id} y={yaw} sw={sw} />
        {id === 'D' && <><Trenza x={-82 + yaw * 10} sw={5 + sw} c={f.pelo} /><Trenza x={84 + yaw * 10} sw={-5 + sw} c={f.pelo} /></>}
      </g>
      {frente}
      {(['L', 'R'] as const).map((q) => !atras.includes(q) && !sin.includes(q) && brazo(q === 'L' ? -1 : 1))}
    </g>
  );
};
/** Mezcla suave entre dos poses (lo no numérico cambia a mitad). */
export const mezcla = (a: Pose, b: Pose, k: number): Pose => {
  if (k <= 0) return a; if (k >= 1) return b;
  const o: any = {...(k < 0.5 ? a : b)};
  for (const q of ['yaw', 'lean', 'tilt', 'nod', 'crouch', 'ceja', 'ang', 'gx', 'gy'] as const) o[q] = lerp(a[q] ?? 0, b[q] ?? 0, k);
  o.abre = lerp(a.abre ?? 0.9, b.abre ?? 0.9, k);
  for (const q of ['hl', 'hr'] as const) if (a[q] && b[q]) o[q] = {x: lerp(a[q]!.x, b[q]!.x, k), y: lerp(a[q]!.y, b[q]!.y, k)};
  return o;
};
