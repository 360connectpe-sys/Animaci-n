import React from 'react';
import {INK, blink, clamp, lerp, mix, wob} from '../lib/m';
/**
 * Rig del canal: cabeza 38 %, torso 33 %, piernas 29 %. Origen = suelo entre los pies. Altura ≈ 420 u.
 * Extremidades de palito con cinemática inversa de dos huesos; torso con ropa ilustrada.
 */
export type P2 = {x: number; y: number; r?: number};
export type Hand = 'fist' | 'open' | 'point' | 'grip';
export type Mouth = 'smile' | 'flat' | 'o' | 'grin' | 'frown' | 'wavy' | 'smirk' | 'teeth';
export type Light = {side: -1 | 1; color: string; amt?: number};
export type Pose = {
  yaw?: number; back?: boolean; lean?: number; crouch?: number; tilt?: number; nod?: number;
  hl?: P2; hr?: P2; hls?: Hand; hrs?: Hand; hla?: number; hra?: number;
  fl?: P2; fr?: P2; brow?: [number, number]; ang?: [number, number];
  eye?: 'open' | 'arc'; open?: number; gx?: number; gy?: number; mouth?: Mouth; squash?: number; seated?: number;
};
export type Outfit = 'jacket' | 'suit' | 'shirt' | 'polo' | 'vest' | 'blouse' | 'overall' | 'tee' | 'uniform' | 'dress';
export type HairT = 'part' | 'curly' | 'short' | 'bald' | 'long' | 'bun' | 'hijab' | 'cap' | 'wave' | 'side' | 'afro' | 'grey';
export type Look = {
  id: string; skin: string; hair: HairT; hc: string; outfit: Outfit; c1: string; c2: string; c3?: string; pants: string; shoes?: string;
  glasses?: boolean; beard?: boolean; mous?: boolean; h?: number; w?: number; seed: number; cane?: boolean; wrinkles?: boolean; lash?: boolean;
};
const HIP = 132;
const TOR = 132;
const R = 77;
const UA = 60;
const LEG = 70;
const ik = (S: P2, T: P2, len: number, bend: number) => {
  let dx = T.x - S.x;
  let dy = T.y - S.y;
  let d = Math.hypot(dx, dy) || 0.001;
  const m = len * 2 - 0.4;
  if (d > m) {
    dx *= m / d;
    dy *= m / d;
    d = m;
  }
  const H = {x: S.x + dx, y: S.y + dy};
  const h = Math.sqrt(Math.max(0, len * len - (d / 2) * (d / 2)));
  return {E: {x: S.x + dx / 2 + (-dy / d) * h * bend, y: S.y + dy / 2 + (dx / d) * h * bend}, H};
};
const limb = (S: P2, E: P2, H: P2) => {
  // elbow/knee slightly rounded: organic curve through the joint
  const a = 0.72;
  const p = {x: lerp(S.x, E.x, a), y: lerp(S.y, E.y, a)};
  const q = {x: lerp(H.x, E.x, a), y: lerp(H.y, E.y, a)};
  return `M${S.x} ${S.y}L${p.x} ${p.y}Q${E.x} ${E.y} ${q.x} ${q.y}L${H.x} ${H.y}`;
};
/** Planted walk cycle. d = distance travelled in rig units; returns pose pieces. */
export const walk = (d: number, dir = 1, stride = 62, lift = 17, swing = 1): Pose & {bob: number} => {
  const foot = (off: number) => {
    const p = (((d / (2 * stride) + off) % 1) + 1) % 1;
    if (p < 0.5) {
      const k = p * 2;
      return {x: (stride / 2 - k * stride) * dir, y: 0, r: (k < 0.15 ? lerp(-16, 0, k / 0.15) : k > 0.75 ? lerp(0, 26, (k - 0.75) / 0.25) : 0) * dir};
    }
    const k = (p - 0.5) * 2;
    const e = k * k * (3 - 2 * k);
    return {x: (-stride / 2 + e * stride) * dir, y: -lift * Math.sin(Math.PI * Math.pow(k, 0.8)), r: lerp(30, -16, e) * dir};
  };
  const ph = (d / (2 * stride)) * Math.PI * 2;
  const a = Math.cos(ph) * swing;
  const arm = (s: number): P2 => ({x: s * 30 * dir + 4 * dir, y: -HIP - 18 - Math.abs(s) * 9 - (s * 1 > 0 ? s * 10 : 0)});
  const bob = -4 + 3.5 * Math.cos(ph * 2 + 0.5);
  return {fl: foot(0), fr: foot(0.5), hl: arm(-a), hr: arm(a), bob, crouch: 5 + 3.5 * Math.cos(ph * 2 + 0.4), yaw: 0.8 * dir, lean: 3.5 * dir, tilt: Math.sin(ph * 2) * 1.4};
};

const HandShape: React.FC<{p: P2; from: P2; kind: Hand; side: number; a?: number; rim?: string}> = ({p, from, kind, side, a, rim}) => {
  const ang = a ?? (Math.atan2(p.y - from.y, p.x - from.x) * 180) / Math.PI;
  const st = {stroke: INK, strokeLinecap: 'round' as const, strokeWidth: 5};
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${ang}) scale(1 ${side})`}>
      {kind === 'open' && <path d="M2 0L15 -9M4 0L18 -3M4 0L17 4M2 0L7 10" {...st} fill="none" />}
      {kind === 'point' && <path d="M2 -2L21 -3M2 2L6 9" {...st} fill="none" />}
      {kind === 'grip' && <path d="M0 -5L12 -7M0 0L13 0M0 5L11 6" {...st} strokeWidth={5.5} fill="none" />}
      <circle r={kind === 'fist' ? 8.5 : 7.5} fill={INK} stroke={rim} strokeWidth={rim ? 1 : 0} />
    </g>
  );
};

const Hair: React.FC<{l: Look; y: number; sw: number; back?: boolean}> = ({l, y, sw, back}) => {
  const c = l.hc;
  const hi = mix(c, '#ffffff', 0.32);
  const lo = mix(c, '#000000', 0.35);
  const st = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const sh = y * 9;
  if (back) {
    if (l.hair === 'bald') return <path d="M-76 6Q-70 44-44 60Q0 72 44 60Q70 44 76 6Q40 26 0 26Q-40 26-76 6Z" fill={c} {...st} />;
    const len = l.hair === 'long' ? 150 : l.hair === 'hijab' ? 96 : l.hair === 'bun' ? 56 : 52;
    return (
      <g>
        {(l.hair === 'curly' || l.hair === 'afro') && [-70, -46, -16, 16, 46, 70].map((x, i) => <circle key={i} cx={x} cy={-48 + Math.abs(x) * 0.6} r={32} fill={c} {...st} />)}
        <path d={`M-80 0C-84-104 84-104 80 0Q${84 + sw} ${len * 0.7} ${58 + sw} ${len}Q0 ${len + 14}${-58 + sw} ${len}Q${-84 + sw} ${len * 0.7}-80 0Z`} fill={c} {...st} />
        {l.hair === 'bun' && <circle cx={0} cy={-86} r={27} fill={c} {...st} />}
        <path d={`M-30-60Q${-40 + sw} 0 ${-30 + sw} ${len * 0.6}M24-62Q${34 + sw} 0 ${26 + sw} ${len * 0.6}`} stroke={lo} strokeWidth={3} fill="none" opacity={0.6} />
      </g>
    );
  }
  switch (l.hair) {
    case 'part':
      return (
        <g transform={`translate(${sh * 0.5} 0)`}>
          <path d={`M-81 -6C-88-62-52-94 -4-93C54-95 88-60 81-4C${74 + sw * 0.3}-20 66-30 52-34C30-38 12-42 4-60C-8-42-30-38-50-34C-66-30-76-20-81-6Z`} fill={c} {...st} />
          <path d={`M4-60Q8-78 0-91`} stroke={hi} strokeWidth={3} fill="none" opacity={0.75} />
          <path d="M-58-58Q-44-78-20-82M28-83Q52-78 63-58" stroke={hi} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.5} />
          <path d={`M-66-40Q-40-50-14-62M64-42Q40-50 18-64`} stroke={lo} strokeWidth={3} fill="none" />
          <path d={`M2-92Q${10 + sw}-108 ${20 + sw * 1.6}-104`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'curly':
    case 'afro': {
      const pts = [[-76, -22, 24], [-66, -56, 30], [-36, -80, 32], [2, -90, 34], [40, -80, 32], [68, -54, 30], [78, -20, 23], [-22, -58, 25], [20, -60, 26], [50, -48, 20], [-50, -44, 20]];
      return (
        <g transform={`translate(${sh * 0.5} 0)`}>
          {pts.map(([x, yy, r], i) => <circle key={i} cx={x + sw * 0.12 * (i % 3)} cy={yy} r={r} fill={c} {...st} />)}
          {pts.slice(0, 7).map(([x, yy, r], i) => <path key={i} d={`M${x - r * 0.5} ${yy - r * 0.2}Q${x} ${yy - r * 0.8} ${x + r * 0.5} ${yy - r * 0.3}`} stroke={hi} strokeWidth={3} fill="none" opacity={0.35} />)}
        </g>
      );
    }
    case 'short':
    case 'grey':
      return (
        <g transform={`translate(${sh * 0.5} 0)`}>
          <path d="M-79-8C-90-70-46-98 2-96C54-96 88-66 79-8C76-26 68-40 60-46C36-40 14-52-4-46C-26-40-44-52-60-42C-70-34-76-22-79-8Z" fill={c} {...st} />
          <path d="M-46-70Q-10-88 34-78" stroke={hi} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
        </g>
      );
    case 'side':
      return (
        <g transform={`translate(${sh * 0.5} 0)`}>
          <path d={`M-80-4C-90-64-58-98-10-96C${40 + sw}-110 88-78 80-4C74-30 64-42 40-44C6-44-24-52-44-66C-46-46-68-34-80-4Z`} fill={c} {...st} />
          <path d="M-30-78Q10-92 48-72M-24-66Q10-60 40-58" stroke={hi} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
        </g>
      );
    case 'wave':
      return (
        <g transform={`translate(${sh * 0.5} 0)`}>
          <path d={`M-81 6C-96-70-52-104 0-98C${50 + sw}-112 98-66 82 8C74-14 74-32 58-40C46-26 30-30 22-46C8-28-14-30-22-48C-34-30-50-30-60-38C-72-26-76-10-81 6Z`} fill={c} {...st} />
          <path d="M-52-66Q-34-84-8-84M14-84Q42-84 58-64" stroke={hi} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      );
    case 'bald':
      return (
        <g>
          <path d="M-79 4Q-90-16-76-34Q-64-24-68-2ZM79 4Q90-16 76-34Q64-24 68-2Z" fill={c} {...st} />
          <path d="M-34-58Q-18-68 2-66" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      );
    case 'long':
    case 'bun':
      return (
        <g transform={`translate(${sh * 0.5} 0)`}>
          <path d={`M-80 14C-92-70-48-98 0-96C52-98 92-66 80 14C74-10 66-32 44-42C24-36-4-40-22-58C-34-36-66-30-80 14Z`} fill={c} {...st} />
          {l.hair === 'bun' && <circle cx={0} cy={-104} r={25} fill={c} {...st} />}
          <path d="M-50-64Q-26-84 6-84" stroke={hi} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      );
    case 'hijab':
      return (
        <g transform={`translate(${sh * 0.4} 0)`}>
          <path fillRule="evenodd" d={`M-86 10C-98-74-50-102 0-102C50-102 98-74 86 10C86 60 60 ${92 + sw * 0.4} 0 94C-60 ${92 + sw * 0.4}-86 60-86 10ZM-60 4C-60 44-34 64 0 64C34 64 60 44 60 4C58-34 34-50 0-50C-34-50-58-34-60 4Z`} fill={c} {...st} />
          <path d="M-64-46Q-34-76 6-76M-60 60Q-20 84 40 74" stroke={hi} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      );
    case 'cap':
      return (
        <g transform={`translate(${sh * 0.6} -13)`}>
          <path d="M-79-12Q-88 4-78 22L-68 2ZM79-12Q88 4 78 22L68 2Z" fill={l.c3 && l.outfit === 'uniform' ? '#2a2018' : '#33231a'} {...st} />
          <path d="M-82-22C-84-82-44-100 0-100C44-100 84-82 82-22Q0-44-82-22Z" fill={c} {...st} />
          <path d={`M-84-22Q0-48 84-22Q${70 + y * 40}-2 ${y * 46}-10Q-60-4-84-22Z`} fill={lo} {...st} />
          <circle cy={-100} r={6} fill={lo} {...st} strokeWidth={4} />
          <path d="M-48-72Q-20-88 14-86" stroke={hi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      );
  }
};

const Clothes: React.FC<{l: Look; y: number; back?: boolean; W: number; t: number}> = ({l, y, back, W, t}) => {
  const T = -TOR;
  const {c1, c2} = l;
  const c3 = l.c3 ?? '#FFF8ED';
  const dk = mix(c1, '#000000', 0.28);
  const st = {stroke: INK, strokeWidth: 4.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const fine = {stroke: mix(c1, '#000000', 0.45), strokeWidth: 3, fill: 'none', strokeLinecap: 'round' as const};
  const o = y * 15;
  const fl = wob(t, l.seed) * 1.5;
  const body = `M${-W * 0.72} ${T}Q${-W} ${T + 6}${-W} ${T + 40}L${-W - 2} ${-8}Q${-W} 8${-W + 18} 8L${W - 18} 8Q${W} 8 ${W + 2} -8L${W} ${T + 40}Q${W} ${T + 6} ${W * 0.72} ${T}Z`;
  if (back)
    return (
      <g>
        <path d={body} fill={c1} {...st} strokeWidth={6} />
        <path d={`M0 ${T + 22}L0 4M${-W + 14} -30Q0 -22 ${W - 14} -30`} {...fine} />
        <path d={`M-24 ${T + 2}Q0 ${T + 16} 24 ${T + 2}`} {...fine} />
      </g>
    );
  const folds = <path d={`M${-W + 10} ${-44}Q${-W + 22} -38 ${-W + 30} -42M${W - 12} -60Q${W - 24} -52 ${W - 32} -56M${-W + 12} -18Q0 -8 ${W - 14} -20`} {...fine} opacity={0.55} />;
  const collar = (
    <g>
      <path d={`M${o - 25} ${T - 2}L${o - 5} ${T + 22}L${o - 27} ${T + 27}Z`} fill={c2} {...st} strokeWidth={4} />
      <path d={`M${o + 25} ${T - 2}L${o + 5} ${T + 22}L${o + 27} ${T + 27}Z`} fill={c2} {...st} strokeWidth={4} />
    </g>
  );
  const tie = (col: string) => (
    <g>
      <path d={`M${o - 8} ${T + 14}L${o + 8} ${T + 14}L${o + 5} ${T + 27}L${o - 5} ${T + 27}Z`} fill={col} {...st} strokeWidth={3.5} />
      <path d={`M${o - 5} ${T + 27}L${o + 5} ${T + 27}L${o + 11 + fl} -38L${o + fl} -24L${o - 11 + fl} -38Z`} fill={col} {...st} strokeWidth={3.5} />
    </g>
  );
  switch (l.outfit) {
    case 'jacket':
    case 'suit': {
      const g = l.outfit === 'jacket' ? 19 : 13;
      return (
        <g>
          <path d={body} fill={l.outfit === 'jacket' ? c2 : '#FFF8ED'} {...st} strokeWidth={6} />
          <path d={`M${o - 14} ${T}L${o} ${T + 24}L${o + 14} ${T}`} fill={l.skin} {...st} strokeWidth={4} />
          {l.outfit === 'suit' && tie(c3)}
          {l.outfit === 'jacket' && <path d={`M${o - 8} -40Q${o} -36 ${o + 8} -42M${o - 6} -70Q${o + 2} -66 ${o + 9} -70`} stroke="#c9c2b8" strokeWidth={3} fill="none" />}
          <path d={`M${-W * 0.72} ${T}Q${-W} ${T + 6}${-W} ${T + 40}L${-W - 4 - fl} 10L${o - g - 2 - fl} 10L${o - g + 2} ${T + 58}L${o - 17} ${T - 1}Z`} fill={c1} {...st} />
          <path d={`M${W * 0.72} ${T}Q${W} ${T + 6} ${W} ${T + 40}L${W + 4 - fl} 10L${o + g + 2 - fl} 10L${o + g - 2} ${T + 58}L${o + 17} ${T - 1}Z`} fill={c1} {...st} />
          <path d={`M${o - 17} ${T - 1}L${o - 40} ${T + 18}L${o - 30} ${T + 28}L${o - 38} ${T + 34}L${o - g + 1} ${T + 62}Z`} fill={dk} {...st} strokeWidth={4} />
          <path d={`M${o + 17} ${T - 1}L${o + 40} ${T + 18}L${o + 30} ${T + 28}L${o + 38} ${T + 34}L${o + g - 1} ${T + 62}Z`} fill={dk} {...st} strokeWidth={4} />
          <path d={`M${-W + 9} -38L${o - g - 9} -36M${o + g + 9} -36L${W - 9} -38`} {...fine} strokeWidth={4} />
          <circle cx={o + g + 7} cy={-52} r={3} fill={INK} />
          <path d={`M${-W + 6} -2L${o - g - 6} 1M${o + g + 6} 1L${W - 6} -2`} {...fine} strokeDasharray="4 5" strokeWidth={2} />
        </g>
      );
    }
    case 'shirt':
      return (
        <g>
          <path d={body} fill={c1} {...st} strokeWidth={6} />
          <path d={`M${o} ${T + 24}L${o} 6`} {...fine} />
          {[-84, -62, -40, -18].map((yy) => <circle key={yy} cx={o + 5} cy={yy} r={2.4} fill={INK} opacity={0.6} />)}
          <path d={`M${o + 16} ${T + 46}h22v20q-11 9-22 0Z`} fill="none" stroke={fine.stroke} strokeWidth={3} />
          {folds}
          {l.c3 && tie(c3)}
          {collar}
          <path d={`M${-W + 2} -3L${W - 2} -3`} stroke={INK} strokeWidth={8} />
          <rect x={o - 8} y={-9} width={16} height={11} rx={2} fill="#E9B44C" {...st} strokeWidth={3} />
        </g>
      );
    case 'uniform':
      return (
        <g>
          <path d={body} fill={c1} {...st} strokeWidth={6} />
          <path d={`M${o} ${T + 24}L${o} 6`} {...fine} />
          <path d={`M${o - 40} ${T + 44}h22v18h-22ZM${o + 18} ${T + 44}h22v18h-22Z`} fill={dk} {...st} strokeWidth={3} />
          <path d={`M${o + 22} ${T + 34}h15`} stroke="#FFD34E" strokeWidth={5} />
          {folds}
          {collar}
          <path d={`M${-W + 1} -14L${W - 1} -14`} stroke={INK} strokeWidth={13} />
          <rect x={o - 10} y={-21} width={20} height={14} rx={2} fill="#d8d8de" {...st} strokeWidth={3} />
        </g>
      );
    case 'vest':
      return (
        <g>
          <path d={body} fill={c2} {...st} strokeWidth={6} />
          <path d={`M${-W * 0.66} ${T}Q${-W + 8} ${T + 30} ${-W} ${T + 56}L${-W - 2} 8L${o - 3} 12L${o} ${T + 64}L${o - 20} ${T}Z`} fill={c1} {...st} />
          <path d={`M${W * 0.66} ${T}Q${W - 8} ${T + 30} ${W} ${T + 56}L${W + 2} 8L${o + 3} 12L${o} ${T + 64}L${o + 20} ${T}Z`} fill={c1} {...st} />
          {[-52, -34, -16].map((yy) => <circle key={yy} cx={o + 6} cy={yy} r={3} fill={INK} />)}
          <path d={`M${-W + 10} -26h26M${W - 36} -26h26`} {...fine} />
          {collar}
        </g>
      );
    case 'overall':
      return (
        <g>
          <path d={body} fill={c2} {...st} strokeWidth={6} />
          <path d={`M${-W} -52L${o - 30} -52L${o - 30} ${T + 34}L${o + 30} ${T + 34}L${o + 30} -52L${W} -52L${W + 2} -8Q${W} 8 ${W - 18} 8L${-W + 18} 8Q${-W} 8${-W - 2} -8Z`} fill={c1} {...st} />
          <path d={`M${o - 27} ${T + 36}L${-W * 0.6} ${T + 2}M${o + 27} ${T + 36}L${W * 0.6} ${T + 2}`} stroke={INK} strokeWidth={13} />
          <path d={`M${o - 27} ${T + 36}L${-W * 0.6} ${T + 2}M${o + 27} ${T + 36}L${W * 0.6} ${T + 2}`} stroke={c1} strokeWidth={6} />
          <path d={`M${o - 15} -80h30v20q-15 9-30 0Z`} fill={dk} {...st} strokeWidth={3} />
        </g>
      );
    case 'blouse':
      return (
        <g>
          <path d={body} fill={c1} {...st} strokeWidth={6} />
          <path d={`M${-W + 2} -44L${W - 2} -44L${W + 2} -8Q${W} 8 ${W - 18} 8L${-W + 18} 8Q${-W} 8${-W - 2} -8Z`} fill={l.pants} {...st} />
          <path d={`M${o} ${T + 20}L${o} -46`} {...fine} />
          {collar}
          <path d={`M${o - 20} ${T + 40}Q${o - 12} ${T + 70} ${o + 24} ${T + 74}`} stroke={c3} strokeWidth={4} fill="none" />
          <rect x={o + 16} y={T + 70} width={18} height={22} rx={3} fill="#fff" {...st} strokeWidth={3} />
        </g>
      );
    case 'dress':
      return (
        <g>
          <path d={body} fill={c1} {...st} strokeWidth={6} />
          <path d={`M${-W + 4} -46Q0 -34 ${W - 4} -46`} stroke={c2} strokeWidth={9} fill="none" />
          {[[-30, -80], [10, -92], [32, -70], [-10, -64], [-36, -20], [0, -14], [34, -24]].map(([x, yy], i) => <circle key={i} cx={x + o * 0.5} cy={yy} r={5} fill={c2} />)}
          <path d={`M${o - 20} ${T}Q${o} ${T + 24} ${o + 20} ${T}`} fill={l.skin} {...st} strokeWidth={4} />
        </g>
      );
    default:
      return (
        <g>
          <path d={body} fill={c1} {...st} strokeWidth={6} />
          {l.outfit === 'tee' && range3(T).map((yy) => <path key={yy} d={`M${-W + 3} ${yy}Q0 ${yy + 7} ${W - 3} ${yy}`} stroke={c2} strokeWidth={6} fill="none" opacity={0.8} />)}
          {folds}
          {l.outfit === 'polo' ? collar : <path d={`M${o - 22} ${T - 1}Q${o} ${T + 20} ${o + 22} ${T - 1}`} fill={l.skin} {...st} strokeWidth={4} />}
          {l.outfit === 'polo' && <path d={`M${o} ${T + 24}v24`} {...fine} />}
        </g>
      );
  }
};
const range3 = (T: number) => [T + 40, T + 62, T + 84, T + 106];

export const Char: React.FC<{
  l: Look; x: number; y: number; s?: number; t: number; p?: Pose; light?: Light; shadow?: number; front?: React.ReactNode; behind?: React.ReactNode;
  inL?: React.ReactNode; inR?: React.ReactNode; noLegs?: boolean; rim?: string; flat?: string;
}> = ({l, x, y, s = 1, t, p = {}, light = {side: -1, color: '#FFB3C7', amt: 0.75}, shadow = 0.3, front, behind, inL, inR, noLegs, rim, flat}) => {
  const yaw = p.yaw ?? 0;
  const ay = Math.abs(yaw);
  const W = (l.w ?? 56) * (1 - ay * 0.17);
  const br = Math.sin(t * 1.9 + l.seed) ;
  const crouch = p.crouch ?? 0;
  const seat = p.seated ?? 0;
  const hipY = -(HIP - crouch) + (seat ? HIP - seat : 0);
  const lean = p.lean ?? 0;
  const uid = `${l.id}${Math.round(x)}${Math.round(s * 100)}`;
  const armCol = flat ?? INK;
  const la = (lean * Math.PI) / 180;
  const sh = (side: number): P2 => {
    const sx = side * (W - 5) * (1 - ay * 0.45);
    const sy = -TOR + 19 - br * 1.2;
    return {x: sx * Math.cos(la) - sy * Math.sin(la), y: hipY + sx * Math.sin(la) + sy * Math.cos(la)};
  };
  const rest = (side: number): P2 => ({x: side * (W + 13) + Math.sin(la) * 60, y: hipY - 8 + br});
  const arm = (side: -1 | 1) => {
    const T = side < 0 ? p.hl ?? rest(-1) : p.hr ?? rest(1);
    const S = sh(side);
    // elbow hangs down/outwards
    const a = ik(S, T, UA, 1);
    const b = ik(S, T, UA, -1);
    const sc = (q: P2) => q.y * 0.8 + (q.x - S.x) * side * (1 - ay) - (q.x - S.x) * Math.sign(yaw || 1) * ay * 1.2;
    const c = sc(a.E) > sc(b.E) ? a : b;
    const d = limb(S, c.E, c.H);
    const hs = (side < 0 ? p.hls : p.hrs) ?? 'fist';
    return (
      <g key={side}>
        {rim && <path d={d} stroke={rim} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.55} />}
        <path d={d} stroke={armCol} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${c.H.x} ${c.H.y})`}>{side < 0 ? inL : inR}</g>
        <HandShape p={c.H} from={c.E} kind={hs} side={side < 0 ? 1 : -1} a={side < 0 ? p.hla : p.hra} rim={rim} />
      </g>
    );
  };
  const leg = (side: -1 | 1) => {
    const H = {x: side * 23 * (1 - ay * 0.6), y: hipY};
    const f = side < 0 ? p.fl : p.fr;
    const F = {x: (f?.x ?? side * 27 * (1 - ay * 0.4)), y: (f?.y ?? 0) - 9};
    const dir = ay > 0.35 ? Math.sign(yaw) : side;
    const k = ik(H, F, Math.min(LEG, Math.max(63, Math.hypot(F.x - H.x, F.y - H.y) / 2 + 0.6)), ay > 0.35 ? (Math.sign(yaw) > 0 ? -1 : 1) : side > 0 ? -1 : 1);
    const d = limb(H, k.E, k.H);
    return (
      <g key={side}>
        {rim && <path d={d} stroke={rim} strokeWidth={17} fill="none" opacity={0.4} />}
        <path d={d} stroke={INK} strokeWidth={14} fill="none" strokeLinejoin="round" />
        <path d={d} stroke={flat ?? l.pants} strokeWidth={6.5} fill="none" strokeLinejoin="round" />
        <g transform={`translate(${k.H.x} ${k.H.y}) rotate(${f?.r ?? 0}) scale(${dir * (ay > 0.35 ? 1 : 0.85)} 1)`}>
          <path d="M-13 -5Q-12 -12 0 -11Q18 -9 23 2L23 6L-13 6Z" fill={flat ?? l.shoes ?? '#FFF8ED'} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M-14 7L24 7" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
      </g>
    );
  };
  const bl = blink(t, l.seed);
  const op = clamp((p.open ?? 0.86) * (1 - bl), 0, 1.5);
  const ex = yaw * 25;
  const gx = (p.gx ?? 0) * 6.5;
  const gy = (p.gy ?? 0) * 6.5;
  const [bL, bR] = p.brow ?? [0, 0];
  const [aL, aR] = p.ang ?? [0, 0];
  const sw = wob(t, l.seed, 1.1) * 3 - lean * 0.5;
  const amt = light.amt ?? 0.7;
  const Ls = light.side;
  const eye = (side: -1 | 1) => {
    const near = 1 - (side * yaw > 0 ? ay * 0.32 : 0);
    const cx = ex + side * 30 * (1 - ay * 0.22);
    if ((p.eye ?? 'open') === 'arc') return <path key={side} d={`M${cx - 14 * near} 2Q${cx} -18 ${cx + 14 * near} 2`} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
    if (op < 0.14) return <path key={side} d={`M${cx - 13} -3Q${cx} 5 ${cx + 13} -3`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    const ry = 15 * Math.min(op, 1.35);
    return (
      <g key={side}>
        <ellipse cx={cx} cy={-4} rx={13 * near} ry={ry} fill="#fff" stroke={INK} strokeWidth={3.8} />
        <ellipse cx={cx + gx * near} cy={-4 + gy * Math.min(1, op)} rx={6.6 * near} ry={Math.min(7.6, ry - 1.5)} fill={INK} />
        <circle cx={cx + gx * near + 2.4} cy={-7 + gy * Math.min(1, op)} r={2.3} fill="#fff" />
        {l.lash && <path d={`M${cx + side * 10} ${-4 - ry * 0.7}l${side * 8} -6`} stroke={INK} strokeWidth={4} strokeLinecap="round" />}
      </g>
    );
  };
  const mx = ex * 1.12;
  const m = p.mouth ?? 'smile';
  const mst = {stroke: INK, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  const mouth =
    m === 'smile' ? <path d={`M${mx - 15} 28Q${mx} 41 ${mx + 15} 28`} {...mst} />
    : m === 'smirk' ? <path d={`M${mx - 13} 33Q${mx + 4} 37 ${mx + 16} 25`} {...mst} />
    : m === 'flat' ? <path d={`M${mx - 11} 33L${mx + 11} 33`} {...mst} />
    : m === 'frown' ? <path d={`M${mx - 13} 37Q${mx} 26 ${mx + 13} 37`} {...mst} />
    : m === 'wavy' ? <path d={`M${mx - 17} 33q6-7 11 0t11 0t11 0`} {...mst} />
    : m === 'o' ? <ellipse cx={mx} cy={36} rx={8} ry={11} {...mst} fill="#4a1420" />
    : m === 'teeth' ? <g><rect x={mx - 17} y={25} width={34} height={16} rx={6} {...mst} fill="#fff" /><path d={`M${mx - 6} 26v14M${mx + 6} 26v14`} stroke={INK} strokeWidth={2.5} /></g>
    : <g><path d={`M${mx - 19} 25Q${mx} 29 ${mx + 19} 25Q${mx + 16} 48 ${mx} 48Q${mx - 16} 48 ${mx - 19} 25Z`} {...mst} fill="#4a1420" /><path d={`M${mx - 9} 44Q${mx} 36 ${mx + 9} 44Q${mx} 49 ${mx - 9} 44Z`} fill="#F2707A" /></g>;
  const nx = Math.sin(la) * TOR;
  const headY = hipY - Math.cos(la) * (TOR - 2) - 64 - br * 1.5 + (p.nod ?? 0);
  const back = p.back;
  const far: -1 | 1 = yaw > 0 ? -1 : 1;
  const armsBehind = ay > 0.45 ? [far === -1 ? -1 : 1] : [];
  const sq = p.squash ?? 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (l.h ?? 1)})`}>
      <defs>
        <clipPath id={`h${uid}`}><circle r={R} /></clipPath>
        <clipPath id={`b${uid}`}><rect x={-W - 1} y={-TOR} width={W * 2 + 2} height={TOR + 8} rx={26} /></clipPath>
      </defs>
      {shadow > 0 && <ellipse cx={-Ls * 26} cy={3} rx={82 - crouch * 0.1} ry={12} fill="#080614" opacity={shadow} />}
      <g transform={`scale(${1 / Math.sqrt(sq)} ${sq})`}>
        {behind}
        {l.hair === 'long' && !back && (
          <path transform={`translate(${nx - yaw * 5} ${headY}) rotate(${(p.tilt ?? 0) * 0.5 + lean * 0.4})`} d={`M-78 0C-88 70${-92 + sw} 110 ${-66 + sw * 2} 134Q0 146 ${66 + sw * 2} 134C${92 + sw} 110 88 70 78 0Z`} fill={flat ?? l.hc} stroke={INK} strokeWidth={5} />
        )}
        {armsBehind.map((q) => arm(q as -1 | 1))}
        {!noLegs && (ay > 0.45 ? [leg(far), leg((-far) as -1 | 1)] : [leg(-1), leg(1)])}
        <g transform={`translate(0 ${hipY}) rotate(${lean}) scale(${1 + br * 0.006} ${1 + br * 0.008})`}>
          {l.outfit === 'dress' && <path d={`M${-W} -20Q${-W - 14} 30 ${-W - 10 + sw} 46Q0 58 ${W + 10 + sw} 46Q${W + 14} 30 ${W} -20Z`} fill={l.c1} stroke={INK} strokeWidth={5} />}
          <rect x={-13 + yaw * 6} y={-TOR - 12} width={26} height={24} fill={mix(l.skin, '#8a4b3c', 0.3)} stroke={INK} strokeWidth={4} />
          <Clothes l={l} y={yaw} back={back} W={W} t={t} />
          <g clipPath={`url(#b${uid})`}>
            <rect x={Ls < 0 ? -W - 4 : W * 0.38} y={-TOR} width={W * 0.62 + 4} height={TOR + 10} fill={light.color} opacity={amt * 0.32} />
            <rect x={Ls < 0 ? W * 0.45 : -W - 4} y={-TOR} width={W * 0.55 + 4} height={TOR + 10} fill="#0c0a24" opacity={0.2} />
            <rect x={-W - 4} y={-26} width={W * 2 + 8} height={40} fill="#0c0a24" opacity={0.12} />
            <ellipse cx={0} cy={-TOR} rx={W} ry={12} fill="#0c0a24" opacity={0.22} />
          </g>
        </g>
        <g transform={`translate(${nx + yaw * 5} ${headY}) rotate(${(p.tilt ?? 0) + wob(t, l.seed, 0.6) * 0.9 + lean * 0.5} 0 ${R * 0.8})`}>
          {l.hair === 'bun' && null}
          <circle r={R} fill={l.skin} stroke={INK} strokeWidth={6.5} />
          <g clipPath={`url(#h${uid})`}>
            <path d={Ls < 0 ? `M-90 -90L${4 + yaw * 14} -90Q${26 + yaw * 14} 0 ${-18 + yaw * 14} 90L-90 90Z` : `M90 -90L${-4 + yaw * 14} -90Q${-26 + yaw * 14} 0 ${18 + yaw * 14} 90L90 90Z`} fill={light.color} opacity={amt * 0.8} />
            <path d={Ls < 0 ? 'M90 -60Q76 40 0 82L90 90Z' : 'M-90 -60Q-76 40 0 82L-90 90Z'} fill="#3b2a66" opacity={0.13} />
          </g>
          {!back && (
            <g>
              <ellipse cx={ex - 46 * (1 - ay * 0.25)} cy={21} rx={12} ry={6.5} fill="#FF7F6E" opacity={0.42} />
              <ellipse cx={ex + 46 * (1 - ay * 0.25)} cy={21} rx={12} ry={6.5} fill="#FF7F6E" opacity={0.42} />
              {l.beard && <path d={`M${ex * 0.6 - 62} 18Q${ex - 40} 22 ${mx - 22} 18Q${mx} 12 ${mx + 22} 18Q${ex + 40} 22 ${ex * 0.6 + 62} 18Q56 74 0 ${R - 1}Q-56 74${ex * 0.6 - 62} 18Z`} fill={mix(l.hc, l.skin, 0.12)} stroke={INK} strokeWidth={3} clipPath={`url(#h${uid})`} />}
              {l.beard && <ellipse cx={mx} cy={34} rx={21} ry={12} fill={l.skin} />}
              {eye(-1)}
              {eye(1)}
              <path d={`M${ex - 43} ${-30 - bL * 11 + aL * 6}Q${ex - 30} ${-37 - bL * 13} ${ex - 17} ${-31 - bL * 11 - aL * 6}`} stroke={l.hair === 'grey' || l.hair === 'bald' ? '#6b6670' : INK} strokeWidth={6} fill="none" strokeLinecap="round" />
              <path d={`M${ex + 17} ${-31 - bR * 11 - aR * 6}Q${ex + 30} ${-37 - bR * 13} ${ex + 43} ${-30 - bR * 11 + aR * 6}`} stroke={l.hair === 'grey' || l.hair === 'bald' ? '#6b6670' : INK} strokeWidth={6} fill="none" strokeLinecap="round" />
              {l.wrinkles && <path d={`M${ex - 52} 4l-9 -4M${ex - 52} 9l-9 3M${ex + 52} 4l9 -4M${ex + 52} 9l9 3M${mx - 26} 22q-5 8 0 15M${mx + 26} 22q5 8 0 15`} stroke={INK} strokeWidth={2.6} fill="none" opacity={0.7} />}
              {mouth}
              {l.mous && <path d={`M${mx - 23} 26Q${mx - 10} 10 ${mx} 18Q${mx + 10} 10 ${mx + 23} 26Q${mx + 8} 28 ${mx} 23Q${mx - 8} 28${mx - 23} 26Z`} fill={l.hc} stroke={INK} strokeWidth={3} />}
              {l.glasses && <g fill="#cfe9ff" fillOpacity={0.25} stroke={INK} strokeWidth={4}><circle cx={ex - 30} cy={-3} r={21} /><circle cx={ex + 30} cy={-3} r={21} /><path d={`M${ex - 9} -4h18M${ex - 51} -5L-74 -10M${ex + 51} -5L74 -10`} fill="none" /></g>}
            </g>
          )}
          <Hair l={l} y={yaw} sw={sw} back={back} />
        </g>
        {front}
        {(ay > 0.45 ? [(-far) as -1 | 1] : ([-1, 1] as const)).map((q) => arm(q as -1 | 1))}
      </g>
    </g>
  );
};
