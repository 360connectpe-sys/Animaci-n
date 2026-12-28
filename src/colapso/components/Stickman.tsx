import React from 'react';
import {EyeDetail, FaceParams, ParamFace} from './ParamFace';
export type {FaceParams, EyeDetail};

/**
 * «Colapso» stickman: big round pale head (near-white skin with soft side shading), thick uniform
 * #0E0E16 outline, capsule torso with real clothes, thin rounded stick limbs. Faces stay frontal:
 * gaze is pupils + a slight head tilt. `talk` (0..1) opens the mouth for lip-sync, so the features
 * change on every word. Origin = between the feet on the ground.
 */
export const INK = '#0E0E16';
const LW = 9;
const R = Math.PI / 180;
export const HEAD_R = 125;
const HIP = 230;
const UA = 92;
const FA = 86;

export type Expression = 'neutral' | 'smile' | 'grin' | 'calm' | 'tender' | 'sad' | 'worried' | 'thoughtful' | 'pout' | 'tired' | 'wistful';
export type Hand = {x: number; y: number};
export type Pose = {
  seat?: number; // 0 standing … 1 seated
  seatH?: number;
  liftL?: number;
  liftR?: number;
  bob?: number;
  lean?: number;
  tilt?: number;
  headX?: number;
  handL?: Hand;
  handR?: Hand;
  footL?: Hand; // explicit foot positions (planted steps)
  footR?: Hand;
};

export type Look = {skin: string; skinShade: string; top: string; topShade: string; trim: string; hair: string; long?: boolean; beanie?: string; hairStyle?: 'bob' | 'bun' | 'curly' | 'cap' | 'pony' | 'fade' | 'afro' | 'half' | 'braid' | 'wavy'; cropBack?: boolean; nails?: string; seams?: {c: string; l: number; r: number}; stitch?: string; chain?: string; watch?: string; bracelet?: string; streak?: string; skirt?: string; skirtShade?: string; messy?: boolean; earring?: string; hoop?: string; starEar?: string; clip?: string; tuftBack?: boolean; accent?: string; legs?: string; shoes?: string};
export const SKIN = '#FFF8EF';
export const SKIN_SHADE = '#E9DCCB';
export const LOOK_BOY_POLO: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#2E3340', topShade: '#1F232D', trim: '#E9ECF2', hair: '#1D1E27'};
export const LOOK_BOY_TEE: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#7D8796', topShade: '#5E6776', trim: '#C9CFD8', hair: '#1D1E27'};
export const LOOK_GIRL: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#B55D4C', topShade: '#8E4436', trim: '#E2CFAF', hair: '#2A1A17', long: true};

const hipY = (p: Pose) => -(HIP + ((p.seatH ?? 150) - HIP) * (p.seat ?? 0)) - (p.bob ?? 0);
const shoulderY = (p: Pose, breath: number) => hipY(p) - 214 - breath * 2.5;
export const restHands = (p: Pose): {handL: Hand; handR: Hand} => {
  const sy = shoulderY(p, 0);
  return {handL: {x: -96, y: sy + 170}, handR: {x: 96, y: sy + 170}};
};
export const headCenter = (x: number, y: number, s: number, p: Pose) => ({x: x + (p.headX ?? 0) * s, y: y + (shoulderY(p, 0) - HEAD_R + 6) * s});
export const shoulderTop = (p: Pose) => shoulderY(p, 0);

const ik = (S: Hand, T: Hand, side: number) => {
  let dx = T.x - S.x;
  let dy = T.y - S.y;
  let d = Math.hypot(dx, dy);
  const max = UA + FA - 0.5;
  let tx = T.x;
  let ty = T.y;
  if (d > max) {
    tx = S.x + (dx / d) * max;
    ty = S.y + (dy / d) * max;
    dx = tx - S.x;
    dy = ty - S.y;
    d = max;
  }
  d = Math.max(d, 20);
  const th = Math.atan2(dy, dx);
  const a = Math.acos(Math.max(-1, Math.min(1, (UA * UA + d * d - FA * FA) / (2 * UA * d))));
  const c1 = {x: S.x + UA * Math.cos(th + a), y: S.y + UA * Math.sin(th + a)};
  const c2 = {x: S.x + UA * Math.cos(th - a), y: S.y + UA * Math.sin(th - a)};
  const E = c1.x * side + c1.y * 0.4 >= c2.x * side + c2.y * 0.4 ? c1 : c2;
  return {E, H: {x: tx, y: ty}};
};
/** Convert a world point into body coordinates (for hands reaching something in the scene). */
export const toBody = (x: number, y: number, s: number, p: Pose, wx: number, wy: number): Hand => {
  const a = -(p.lean ?? 0) * R;
  const cy = hipY(p);
  const bx = (wx - x) / s;
  const by = (wy - y) / s;
  return {x: bx * Math.cos(a) - (by - cy) * Math.sin(a), y: cy + bx * Math.sin(a) + (by - cy) * Math.cos(a)};
};

export const blink = (t: number, seed: number) => {
  const per = 3.3 + (seed % 5) * 0.21;
  const d = (t + seed * 0.71) % per;
  return d < 0.15 ? Math.sin((d / 0.15) * Math.PI) : 0;
};

/* ------------------------------------------------------------------ face */
const Face: React.FC<{expr: Expression; gx: number; gy: number; closed: number; talk: number; blushK?: number; tears?: number; t?: number}> = ({expr, gx, gy, closed, talk, blushK = 1, tears = 0, t = 0}) => {
  const ex = 42;
  const ey = -4;
  const arcs = expr === 'calm' || expr === 'tender' || (expr === 'grin' && talk < 0.1);
  const lidSad = expr === 'sad' || expr === 'tired' ? 0.35 : expr === 'wistful' ? 0.28 : 0;
  const eyes = arcs
    ? [-1, 1].map((s) => <path key={s} d={`M ${s * ex - 19} ${ey + 6} Q ${s * ex} ${ey - 16} ${s * ex + 19} ${ey + 6}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />)
    : [-1, 1].map((s) => {
        const c = Math.min(1, Math.max(closed, lidSad));
        const px = s * ex + gx * 9;
        const py = ey + gy * 8;
        if (c > 0.85) return <path key={s} d={`M ${s * ex - 15} ${ey + 2} Q ${s * ex} ${ey + 9} ${s * ex + 15} ${ey + 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
        return (
          <g key={s}>
            <ellipse cx={px} cy={py + 13 * c * 0.5} rx={11} ry={13 * (1 - c)} fill={INK} />
            {c < 0.45 && <circle cx={px + 4} cy={py - 5} r={3.4} fill="#fff" />}
          </g>
        );
      });
  // eyebrows carry most of the emotion
  const brow: Record<Expression, [number, number] | null> = {
    neutral: [0, 0], smile: [-2, 0], grin: [-4, 0], calm: null, tender: [-2, 6], sad: [10, -14], worried: [8, -16], thoughtful: [-6, 8], pout: [4, -6], tired: [6, -8], wistful: [9, -12],
  };
  const b = brow[expr];
  const brows = b
    ? [-1, 1].map((s) => {
        const ix = s * 22;
        const ox = s * 62;
        const iy = -40 + b[0] * -1 + (b[1] < 0 ? b[1] : 0);
        const oy = -40 + (b[1] > 0 ? -b[1] : -b[1] * -0.2) + (expr === 'sad' || expr === 'worried' || expr === 'tired' || expr === 'wistful' ? 8 : 0);
        return <path key={s} d={`M ${ix} ${iy + (expr === 'thoughtful' && s > 0 ? -8 : 0)} Q ${(ix + ox) / 2} ${Math.min(iy, oy) - 6} ${ox} ${oy}`} stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      })
    : null;
  let mouth: React.ReactNode;
  if (talk > 0.06) {
    const w = expr === 'sad' || expr === 'worried' || expr === 'tired' ? 22 : expr === 'grin' || expr === 'smile' ? 30 : 25;
    const h = 6 + 26 * talk;
    const up = expr === 'sad' || expr === 'worried' ? -4 : 4; // corners
    mouth = (
      <g transform="translate(0 46)">
        <path d={`M ${-w} ${-up * 0.5} Q 0 ${-h * 0.35} ${w} ${-up * 0.5} Q ${w * 0.8} ${h} 0 ${h + 2} Q ${-w * 0.8} ${h} ${-w} ${-up * 0.5} Z`} fill="#3B1A1D" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {h > 16 && <ellipse cx={0} cy={h - 4} rx={w * 0.45} ry={Math.min(7, h * 0.22)} fill="#E46B6B" />}
        {(expr === 'grin' || expr === 'smile') && <path d={`M ${-w * 0.8} ${-up * 0.3 + 2} Q 0 ${-h * 0.2 + 2} ${w * 0.8} ${-up * 0.3 + 2} L ${w * 0.7} ${Math.min(10, h * 0.4)} Q 0 ${Math.min(10, h * 0.4) - 1} ${-w * 0.7} ${Math.min(10, h * 0.4)} Z`} fill="#fff" />}
      </g>
    );
  } else if (expr === 'grin') {
    mouth = (
      <g transform="translate(0 50)">
        <rect x={-34} y={-16} width={68} height={34} rx={14} fill="#fff" stroke={INK} strokeWidth={6} />
        <path d="M -32 1 L 32 1 M -16 -16 L -16 18 M 0 -16 L 0 18 M 16 -16 L 16 18" stroke={INK} strokeWidth={3.5} />
      </g>
    );
  } else if (expr === 'wistful') {
    mouth = <path d="M -17 46 Q 0 56 17 46" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  } else if (expr === 'smile' || expr === 'calm' || expr === 'tender') {
    mouth = <path d="M -24 40 Q 0 60 24 40" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  } else if (expr === 'sad' || expr === 'tired') {
    mouth = <path d="M -18 56 Q 0 44 18 56" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  } else if (expr === 'worried') {
    mouth = <path d="M -18 52 Q -9 46 0 50 Q 9 54 18 48" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  } else if (expr === 'pout') {
    mouth = <path d="M -16 52 Q 0 44 16 50" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  } else if (expr === 'thoughtful') {
    mouth = <path d="M -16 50 L 16 48" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  } else {
    mouth = <path d="M -18 48 Q 0 53 18 48" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  }
  const blush = expr === 'wistful' ? 0.2 : expr === 'tender' ? 0.6 : expr === 'grin' || expr === 'smile' || expr === 'calm' ? 0.4 : expr === 'sad' ? 0.12 : 0.25;
  return (
    <g>
      <ellipse cx={-66} cy={26} rx={20} ry={10} fill="#F4A39A" opacity={blush * blushK} />
      <ellipse cx={66} cy={26} rx={20} ry={10} fill="#F4A39A" opacity={blush * blushK} />
      {brows}
      {eyes}
      {mouth}
      {tears > 0 &&
        [-1, 1].map((s) => (
          <g key={`tr${s}`} opacity={tears}>
            <path d={`M ${s * 42 - 14} ${ey + 14} Q ${s * 42} ${ey + 20} ${s * 42 + 14} ${ey + 14}`} stroke="#BFE6FF" strokeWidth={5} fill="none" strokeLinecap="round" />
            {[0, 1].map((i) => {
              const k = (t * 0.45 + i * 0.5 + (s > 0 ? 0.27 : 0)) % 1;
              return (
                <g key={i} opacity={Math.sin(k * Math.PI)}>
                  <path d={`M ${s * 44} ${ey + 18} Q ${s * (46 + k * 4)} ${ey + 18 + k * 40} ${s * (48 + k * 6)} ${ey + 22 + k * 70}`} stroke="#BFE6FF" strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />
                  <ellipse cx={s * (48 + k * 6)} cy={ey + 26 + k * 70} rx={6} ry={8} fill="#CDEBFF" stroke="#0E0E16" strokeWidth={2} />
                  <circle cx={s * (46 + k * 6)} cy={ey + 23 + k * 70} r={2} fill="#fff" />
                </g>
              );
            })}
          </g>
        ))}
    </g>
  );
};

/* ------------------------------------------------------------------ hair */
const BoyHair: React.FC<{color: string; wet: number}> = ({color, wet}) => (
  <g>
    <path d={`M -126 -6 Q -134 -120 -10 -132 Q 118 -138 128 -10 Q 112 -60 70 -72 Q 34 -${58 - wet * 8} 0 -${78 - wet * 6} Q -40 -60 -78 -70 Q -112 -56 -126 -6 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -10 -128 Q 6 -100 0 -78" stroke="#3A3C4C" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M -70 -110 Q -30 -122 10 -120" stroke="#3A3C4C" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
    {wet > 0.3 && <path d="M 34 -62 Q 40 -40 30 -30" stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" />}
  </g>
);
const GirlHairBack: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <path d={`M -128 -10 C -150 70 -146 150 ${-118 + sway} 196 Q -70 214 0 204 Q 70 214 ${118 + sway} 196 C 146 150 150 70 128 -10 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
);
const GirlHairFront: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <g>
    <path d="M -130 30 Q -138 -104 -20 -132 Q 90 -146 128 -60 Q 138 -10 130 30 Q 110 -40 60 -58 Q 20 -40 -10 -70 Q -40 -40 -80 -52 Q -114 -30 -130 30 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d={`M -128 20 Q -134 90 ${-112 + sway} 150 Q -100 110 -100 40 Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M 128 20 Q 134 90 ${112 + sway} 150 Q 100 110 100 40 Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -60 -110 Q 0 -128 60 -110" stroke="#5A3A32" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

/** Extra hair styles for side characters (same ink/outline language as the classic rig). */
const BobBack: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <path d={`M -130 -10 C -150 40 -146 90 ${-122 + sway * 0.5} 118 Q -60 130 0 124 Q 60 130 ${122 + sway * 0.5} 118 C 146 90 150 40 130 -10 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
);
const BobFront: React.FC<{color: string; accent?: string}> = ({color, accent}) => (
  <g>
    <path d="M -132 40 Q -140 -110 -10 -134 Q 120 -140 132 40 Q 118 -30 70 -60 Q 0 -40 -60 -64 Q -116 -40 -132 40 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -70 -112 Q -10 -130 50 -116" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.18} strokeLinecap="round" />
    {accent && <rect x={58} y={-92} width={40} height={14} rx={7} fill={accent} stroke={INK} strokeWidth={5} transform="rotate(-28 78 -85)" />}
  </g>
);
/** Big loose curls: one mass behind the head and shoulders, a second row over the forehead. */
const AFRO_B = [[-150, 70, 52], [-172, 6, 56], [-164, -66, 58], [-124, -132, 60], [-62, -176, 60], [10, -190, 62], [80, -170, 60], [136, -122, 60], [168, -56, 58], [172, 14, 56], [148, 78, 50], [-118, 118, 40], [116, 122, 40]];
const curl = (x: number, y: number, r: number) => `M ${x - r * 0.45} ${y + r * 0.2} a ${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.62} ${r * 0.34} a ${r * 0.27} ${r * 0.27} 0 1 1 ${-r * 0.1} ${-r * 0.44}`;
const AfroBack: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <g transform={`translate(${sway * 0.7} ${Math.abs(sway) * 0.25})`}>
    {AFRO_B.map(([x, y, r], i) => <circle key={i} cx={x + sway * 0.05 * (i % 3)} cy={y} r={r} fill={color} stroke={INK} strokeWidth={LW} />)}
    <circle cy={-30} r={160} fill={color} />{AFRO_B.map(([x, y, r], i) => <path key={i} d={curl(x + sway * 0.05 * (i % 3), y, r)} stroke="#FFD9A0" strokeWidth={6} fill="none" opacity={0.42} strokeLinecap="round" />)}
  </g>
);
const AFRO_F = [[-112, -44, 34], [-88, -88, 38], [-40, -112, 40], [14, -116, 40], [66, -100, 38], [104, -60, 34]];
const AfroFront: React.FC<{color: string; sway: number; back: boolean}> = ({color, sway, back}) => (
  <g>
    {back && N14.map((i) => <circle key={`b${i}`} cx={-96 + (i % 4) * 64} cy={-60 + Math.floor(i / 4) * 62} r={52} fill={color} stroke={INK} strokeWidth={6} />)}
    {AFRO_F.map(([x, y, r], i) => <circle key={i} cx={x + sway * 0.3} cy={y} r={r} fill={color} stroke={INK} strokeWidth={LW} />)}
    {!back && <path d="M -112 -52 Q -60 -128 0 -132 Q 70 -128 106 -66 Q 60 -100 12 -106 Q -60 -104 -112 -52 Z" fill={color} />}
    {(back ? N14.map((i) => [-96 + (i % 4) * 64, -60 + Math.floor(i / 4) * 62, 50]) : AFRO_F).map(([x, y, r], i) => <path key={`h${i}`} d={curl(x + sway * 0.3, y, r)} stroke="#FFD9A0" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />)}
  </g>
);
/** Curls half up: loose curls on the shoulders, a curly knot on top and a parted fringe. */
const HALF_B = [[-122, -20, 40], [-140, 34, 42], [-138, 92, 42], [-120, 148, 38], [122, -20, 40], [140, 34, 42], [138, 92, 42], [120, 148, 38]];
const HALF_F = [[-46, -168, 32], [44, -170, 32], [0, -194, 40], [-108, -48, 32], [-82, -88, 36], [-40, -112, 36], [108, -48, 32], [84, -88, 36], [44, -112, 36], [2, -122, 32]];
const HalfBack: React.FC<{color: string; sway: number}> = ({color, sway}) => <g>{HALF_B.map(([x, y, q], i) => <g key={i} transform={`translate(${sway * (0.3 + y / 130)} 0)`}><circle cx={x} cy={y} r={q} fill={color} stroke={INK} strokeWidth={LW} /></g>)}{HALF_B.map(([x, y, q], i) => <path key={i} transform={`translate(${sway * (0.3 + y / 130)} 0)`} d={curl(x, y, q)} stroke="#fff" strokeWidth={5} fill="none" opacity={0.3} strokeLinecap="round" />)}</g>;
const HalfFront: React.FC<{color: string; sway: number}> = ({color, sway}) => <g>{HALF_F.map(([x, y, q], i) => <circle key={i} cx={x + (y < -150 ? sway * 0.5 : 0)} cy={y} r={q} fill={color} stroke={INK} strokeWidth={LW} />)}<path d="M -104 -56 Q -60 -128 0 -128 Q 60 -128 104 -56 Q 60 -106 0 -112 Q -60 -106 -104 -56 Z" fill={color} />{HALF_F.map(([x, y, q], i) => <path key={i} d={curl(x + (y < -150 ? sway * 0.5 : 0), y, q)} stroke="#fff" strokeWidth={4.5} fill="none" opacity={0.3} strokeLinecap="round" />)}</g>;
/** Side-parted fringe and one long braid over the shoulder. */
const BraidFront: React.FC<{color: string; sway: number; back: boolean}> = ({color, sway, back}) => <g>
  {N14.slice(0, 6).map((i) => <ellipse key={i} cx={(back ? 0 : 106) + sway * i * 0.35 + (i % 2 ? 5 : -5)} cy={64 + i * 37} rx={27 - i * 2} ry={25} fill={color} stroke={INK} strokeWidth={7} transform={`rotate(${i % 2 ? 24 : -24} ${(back ? 0 : 106) + sway * i * 0.35} ${64 + i * 37})`} />)}
  <rect x={(back ? 0 : 106) + sway * 2.1 - 15} y={268} width={30} height={14} rx={6} fill="#FF9C42" stroke={INK} strokeWidth={5} /><path d={`M ${(back ? 0 : 106) + sway * 2.1 - 12} 284 Q ${(back ? 0 : 106) + sway * 2.6} 326 ${(back ? 0 : 106) + sway * 2.1 + 12} 284 Z`} fill={color} stroke={INK} strokeWidth={6} />
  {back ? <circle r={126} fill={color} stroke={INK} strokeWidth={LW} /> : <path d="M -132 34 Q -142 -112 -8 -136 Q 128 -138 132 40 Q 124 62 108 62 Q 112 -20 40 -84 Q -20 -30 -104 -26 Q -112 10 -112 44 Q -124 52 -132 34 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />}<path d="M -78 -100 Q -30 -122 24 -114 M 52 -98 Q 92 -70 106 -20" stroke="#fff" strokeWidth={6} fill="none" opacity={0.2} strokeLinecap="round" /></g>;
/** Loose dark waves with a centre-left parting; the lower locks trail the head. */
const WavyBack: React.FC<{color: string; sway: number}> = ({color, sway}) => { const w = sway; return <g strokeLinejoin="round"><path d={`M -112 -70 Q -176 -10 -146 56 Q -186 104 ${-150 + w} 150 Q ${-178 + w * 1.6} 206 ${-128 + w * 2} 244 Q ${-84 + w * 2} 226 ${-66 + w * 2} 252 Q ${-20 + w * 2} 222 ${18 + w * 2} 250 Q ${54 + w * 2} 224 ${84 + w * 2} 246 Q ${142 + w * 2} 232 ${142 + w * 1.6} 180 Q ${182 + w} 134 146 78 Q 184 22 112 -70 Z`} fill={color} stroke={INK} strokeWidth={LW} /></g>; };
const WavyFront: React.FC<{color: string; sway: number; back: boolean}> = ({color, sway, back}) => <g strokeLinejoin="round" strokeLinecap="round">{back ? <path d={`M 0 -140 Q -136 -142 -138 -8 Q -176 50 -140 96 Q -172 146 ${-138 + sway} 190 Q ${-150 + sway * 2} 240 ${-90 + sway * 2} 246 Q ${-40 + sway * 2} 222 ${0 + sway * 2} 250 Q ${46 + sway * 2} 222 ${92 + sway * 2} 246 Q ${152 + sway * 2} 236 ${138 + sway} 186 Q 172 140 140 92 Q 176 44 138 -8 Q 136 -142 0 -140 Z`} fill={color} stroke={INK} strokeWidth={LW} /> : <path d={`M -26 -138 Q -146 -138 -140 -4 Q -172 34 -142 78 Q ${-160 + sway * 0.5} 112 ${-126 + sway * 0.6} 138 Q ${-96 + sway * 0.4} 112 -112 76 Q -92 38 -112 6 Q -96 -64 -30 -96 Q 40 -88 92 -44 Q 122 -6 112 34 Q 94 70 114 96 Q ${100 + sway * 0.4} 124 ${128 + sway * 0.6} 146 Q ${164 + sway * 0.5} 112 142 74 Q 172 26 138 -14 Q 132 -142 -26 -138 Z`} fill={color} stroke={INK} strokeWidth={LW} />}
  <path d={back ? 'M -20 -130 Q -90 -60 -84 40 Q -110 110 -84 190 M 10 -130 Q 40 -20 14 70 Q -10 140 20 210 M 50 -120 Q 110 -40 90 50 Q 114 120 92 190' : 'M -44 -118 Q -112 -92 -124 -20 M 14 -112 Q 96 -92 122 -26'} stroke="#fff" strokeWidth={6} fill="none" opacity={0.2} /></g>;
/** Cropped curls seen from behind: ears, nape and texture. */
const CropBack: React.FC<{color: string; skin: string; shade: string; rim: string; side: number; k: number}> = ({color, skin, shade, rim, side, k}) => <g strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((q) => <ellipse key={q} cx={q * 124} cy={20} rx={20} ry={28} fill={q === side ? skin : shade} stroke={INK} strokeWidth={8} />)}<circle r={122} fill={shade} stroke={INK} strokeWidth={LW} /><path d={side > 0 ? 'M 40 112 Q 104 90 116 20 L 60 40 Z' : 'M -40 112 Q -104 90 -116 20 L -60 40 Z'} fill={skin} />
  <path d="M -118 34 Q -140 -40 -108 -92 Q -100 -132 -62 -128 Q -38 -160 -2 -142 Q 34 -162 62 -130 Q 102 -130 110 -90 Q 140 -40 118 34 Q 98 40 90 66 Q 62 60 44 84 Q 20 72 0 90 Q -20 72 -44 84 Q -62 60 -90 66 Q -98 40 -118 34 Z" fill={color} stroke={INK} strokeWidth={LW} /><g fill="none" stroke="#fff" strokeWidth={6} opacity={0.2}>{[[-70, -96], [-14, -112], [44, -98], [-92, -40], [-36, -58], [22, -56], [74, -44], [-64, 6], [-6, 0], [50, 8], [-28, 46], [26, 46]].map(([x, y]) => <path key={`${x}${y}`} d={`M ${x} ${y} q 18 -20 34 -2 q 6 14 -8 18`} />)}</g><path d={`M ${side * 112} 24 Q ${side * 130} -40 ${side * 100} -90 Q ${side * 92} -120 ${side * 62} -118`} stroke={rim} strokeWidth={11} fill="none" opacity={0.75 * k} /></g>;
const N14 = Array.from({length: 14}).map((_, i) => i);
const Curly: React.FC<{color: string}> = ({color}) => (
  <g>
    {[[-104, -40, 46], [-80, -96, 50], [-26, -128, 52], [34, -128, 52], [86, -98, 50], [110, -42, 46], [-50, -70, 40], [10, -84, 40], [60, -62, 38]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={color} stroke={INK} strokeWidth={LW} />
    ))}
    {[[-50, -70, 40], [10, -84, 40], [60, -62, 38]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r - 5} fill={color} />
    ))}
  </g>
);
/** Modern fade: textured top, short graded sides. */
const Fade: React.FC<{color: string}> = ({color}) => (
  <g>
    <path d="M -127 8 Q -136 -70 -92 -104 L -80 -62 Q -106 -40 -108 14 Q -118 20 -127 8 Z" fill={color} opacity={0.55} />
    <path d="M 127 8 Q 136 -70 92 -104 L 80 -62 Q 106 -40 108 14 Q 118 20 127 8 Z" fill={color} opacity={0.55} />
    <path d="M -122 -34 Q -114 -72 -92 -92 M 122 -34 Q 114 -72 92 -92" stroke={color} strokeWidth={16} opacity={0.55} fill="none" />
    <path d="M -106 -62 Q -122 -128 -66 -146 Q -40 -176 6 -160 Q 48 -178 78 -146 Q 124 -128 106 -60 Q 92 -84 70 -78 Q 52 -96 28 -80 Q 4 -98 -18 -80 Q -44 -96 -62 -78 Q -88 -86 -106 -62 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -70 -128 Q -48 -146 -22 -138 M -14 -120 Q 14 -146 40 -136 M 44 -118 Q 66 -132 84 -118 M -84 -100 Q -62 -116 -42 -108 M 2 -102 Q 24 -114 42 -104" stroke="#fff" strokeWidth={5} opacity={0.2} fill="none" strokeLinecap="round" />
  </g>
);
const Bun: React.FC<{color: string}> = ({color}) => (
  <g>
    <circle cx={0} cy={-150} r={46} fill={color} stroke={INK} strokeWidth={LW} />
    <path d="M -128 10 Q -136 -112 -10 -134 Q 120 -138 128 10 Q 110 -50 60 -66 Q 10 -60 -30 -76 Q -96 -56 -128 10 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
  </g>
);
const PonyBack: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <path d={`M 96 -86 Q ${170 + sway} -40 ${150 + sway * 1.5} 90 Q ${130 + sway} 40 104 -20 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
);
const Cap: React.FC<{color: string; back?: boolean}> = ({color, back}) => (
  <g>
    <path d="M -124 -40 Q -122 -140 0 -142 Q 122 -140 124 -40 Q 0 -70 -124 -40 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    {!back && <path d="M -124 -42 Q -40 -74 70 -66 Q 170 -60 196 -36 Q 120 -36 -124 -30 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />}
    <circle cx={0} cy={-140} r={9} fill={INK} />
    <path d="M -30 -112 Q 0 -122 30 -112" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.25} strokeLinecap="round" />
  </g>
);

const Beanie: React.FC<{color: string; back?: boolean}> = ({color, back}) => (
  <g>
    <path d="M -122 -30 Q -126 -136 0 -140 Q 126 -136 122 -30 Q 64 -52 0 -52 Q -64 -52 -122 -30 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -128 -30 Q 0 -66 128 -30 L 124 -2 Q 0 -36 -124 -2 Z" fill="#1E2134" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    {[-90, -54, -18, 18, 54, 90].map((x) => (
      <path key={x} d={`M ${x} ${-40 + Math.abs(x) * 0.05} L ${x} ${-14 + Math.abs(x) * 0.1}`} stroke="#2C3048" strokeWidth={4} />
    ))}
    {!back && <path d="M -64 -110 Q 0 -126 60 -112" stroke="#2C3048" strokeWidth={6} fill="none" strokeLinecap="round" />}
    <circle cx={0} cy={-150} r={28} fill="#FFFFFF" stroke={INK} strokeWidth={LW} />
  </g>
);

/** The dark polo/hoodie draped over her head and shoulders (drawn above her head). */
export const DrapedPolo: React.FC<{color?: string; k?: number}> = ({color = '#2E3340', k = 1}) => (
  <g opacity={Math.min(1, k * 1.4)} transform={`translate(0 ${(1 - k) * -120})`}>
    <path d="M -168 150 Q -176 -60 -110 -128 Q 0 -196 110 -128 Q 176 -60 168 150 Q 150 190 120 200 Q 120 40 96 -30 Q 0 -100 -96 -30 Q -120 40 -120 200 Q -150 190 -168 150 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -96 -30 Q 0 -100 96 -30" stroke="#1F232D" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M -130 120 L -128 186 M 130 120 L 128 186" stroke="#E9ECF2" strokeWidth={6} strokeLinecap="round" />
    <path d="M -60 -150 Q 0 -170 60 -150" stroke="#454B5C" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** A bundled/held polo (while he takes it off and hands it over). */
export const HeldPolo: React.FC<{x: number; y: number; w?: number; rot?: number; color?: string}> = ({x, y, w = 1, rot = 0, color = '#2E3340'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${w} 1)`}>
    <path d="M -110 -26 Q -60 -52 0 -40 Q 60 -52 110 -26 Q 122 20 96 46 Q 40 30 0 44 Q -40 30 -96 46 Q -122 20 -110 -26 Z" fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -60 -10 Q 0 6 60 -10" stroke="#1F232D" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M -20 0 L -18 40 M 20 0 L 18 40" stroke="#E9ECF2" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ character */
export type StickProps = {
  look: Look;
  x: number;
  y: number;
  s?: number;
  t: number;
  seed?: number;
  expression?: Expression;
  gaze?: {x: number; y: number}; // -1..1
  pose?: Pose;
  talk?: number;
  closeEyes?: number;
  rim?: number; // warm/cold rim light amount
  rimColor?: string;
  lightSide?: -1 | 1;
  shadow?: boolean;
  wet?: number; // 0..1 (drops on the shirt, darker patches)
  outfit?: 'hoodie' | 'tee' | 'sweater';
  polo?: number; // draped polo over her head (0..1)
  vapor?: number; // cold breath puffs while talking
  overHead?: React.ReactNode; // anything drawn above the head layer (e.g. held polo)
  back?: boolean; // clean rear view (no face; arms drawn behind the torso)
  blush?: number; // cheek blush multiplier (default 1)
  tears?: number; // 0..1 tears welling and rolling down
  face?: FaceParams; // continuous, interpolable face (overrides `expression` when given)
  jacket?: {k: number; color: string; shade: string; trim?: string; len?: number}; // open jacket over the top (k 0..1 slides it on)
  turn?: number; // -1..1 three-quarter view: features, fringe and clothes slide towards that side
  eye?: EyeDetail; // iris, lashes and reflections (parametric face only)
  wind?: number; // extra hair sway
  shades?: {k: number; lens: string}; // glasses: k 1 on the eyes … 0 up on the hair
};

export const Stickman: React.FC<StickProps> = ({look, x, y, s = 1, t, seed = 1, expression = 'neutral', gaze = {x: 0, y: 0}, pose = {}, talk = 0, closeEyes = 0, rim = 0, rimColor = '#FFB45E', lightSide = 1, shadow = true, wet = 0, outfit = 'hoodie', polo = 0, vapor = 0, overHead, back = false, blush = 1, tears = 0, face, jacket, turn = 0, eye, wind = 0, shades}) => {
  const breath = Math.sin(t * 1.6 + seed);
  const p = pose;
  const seat = p.seat ?? 0;
  const hy = hipY(p);
  const sy = shoulderY(p, breath);
  const hands = {...restHands(p), ...(p.handL ? {handL: p.handL} : {}), ...(p.handR ? {handR: p.handR} : {})};
  const tilt = (p.tilt ?? 0) + Math.sin(t * 0.7 + seed) * 1.4 + gaze.x * 2.5;
  const headY = sy - HEAD_R + 6;
  const closed = Math.min(1, blink(t, seed) + closeEyes);
  const sway = Math.sin(t * 1.3 + seed) * 4 + wind * (14 + 9 * Math.sin(t * 2.3 + seed) + 5 * Math.sin(t * 4.1));
  const at = Math.abs(turn);
  const lean = p.lean ?? 0;
  const uid = `st${seed}${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const legs = [-1, 1].map((side) => {
    const lift = side < 0 ? p.liftL ?? 0 : p.liftR ?? 0;
    const H = {x: side * 34, y: hy};
    const Fs = {x: side * 40 + side * 4 * lift, y: -42 * lift};
    const foot = side < 0 ? p.footL : p.footR;
    if (foot) {
      Fs.x = foot.x;
      Fs.y = foot.y;
      H.x *= 1 - 0.45 * at;
    }
    const Ks = {x: (H.x + Fs.x) / 2 + side * (4 + 8 * lift) * (foot ? 1 - at : 1) + (foot ? turn * (7 - foot.y * 0.55) : 0), y: (H.y + Fs.y) / 2 - 12 * lift + (foot ? foot.y * 0.3 : 0)};
    const Kd = {x: side * 54, y: hy + 24};
    const Fd = {x: side * 44, y: 0};
    const F = {x: Fs.x + (Fd.x - Fs.x) * seat, y: Fs.y + (Fd.y - Fs.y) * seat};
    const K = {x: Ks.x + (Kd.x - Ks.x) * seat, y: Ks.y + (Kd.y - Ks.y) * seat};
    const bend = 0.5 * (1 - seat);
    return (
      <g key={side}>
        {[...(look.legs ? [[INK, 23], [look.legs, 12]] : [[INK, 13]])].map(([c, w], k) => (
          <path key={k} d={seat > 0.5 ? `M ${H.x} ${H.y} L ${K.x} ${K.y} L ${F.x} ${F.y}` : `M ${H.x} ${H.y} Q ${K.x + (K.x - (H.x + F.x) / 2) * bend} ${K.y} ${F.x} ${F.y}`} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {look.shoes ? (
          <g>
            <path d={`M ${F.x + side * 4 - 24} ${F.y + 2} Q ${F.x + side * 4 - 24} ${F.y - 18} ${F.x + side * 4} ${F.y - 18} Q ${F.x + side * 4 + 26} ${F.y - 16} ${F.x + side * 4 + 26} ${F.y + 2} Z`} fill={look.shoes} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${F.x + side * 4 - 22} ${F.y - 3} L ${F.x + side * 4 + 24} ${F.y - 3}`} stroke="#C9CFD8" strokeWidth={3} />
          </g>
        ) : (
          <ellipse cx={F.x + side * 4} cy={F.y - 2} rx={18 * (1 + 0.06 * lift)} ry={10} fill={INK} />
        )}
      </g>
    );
  });
  const arm = (side: -1 | 1) => {
    const S = {x: side * 74 * (1 - 0.3 * at), y: sy + 18};
    const {E, H} = ik(S, side < 0 ? hands.handL : hands.handR, side);
    return (
      <g key={side}>
        <path d={`M ${S.x} ${S.y} Q ${E.x + (E.x - (S.x + H.x) / 2) * 0.4} ${E.y + (E.y - (S.y + H.y) / 2) * 0.4} ${H.x} ${H.y}`} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
        <circle cx={H.x} cy={H.y} r={11} fill={INK} />
        {look.nails && (() => { const a = Math.atan2(H.y - E.y, H.x - E.x); return [-0.7, 0, 0.7].map((q) => <circle key={q} cx={H.x + 11 * Math.cos(a + q)} cy={H.y + 11 * Math.sin(a + q)} r={4.4} fill={look.nails} />); })()}
        {(side > 0 ? look.watch : look.bracelet) && (() => {
          const d = Math.hypot(E.x - H.x, E.y - H.y) || 1;
          const wx = H.x + ((E.x - H.x) / d) * 24;
          const wy = H.y + ((E.y - H.y) / d) * 24;
          const c = (side > 0 ? look.watch : look.bracelet) as string;
          return side > 0 ? <g><circle cx={wx} cy={wy} r={13} fill={c} stroke={INK} strokeWidth={4} /><circle cx={wx} cy={wy} r={7} fill="#FFF8E6" /></g> : <circle cx={wx} cy={wy} r={9} fill="none" stroke={c} strokeWidth={6} />;
        })()}
      </g>
    );
  };
  const bodyH = hy - sy + 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${uid}-head`}>
          <circle r={HEAD_R} />
        </clipPath>
        <clipPath id={`${uid}-body`}>
          <rect x={-90} y={sy - 6} width={180} height={bodyH} rx={74} />
        </clipPath>
        <linearGradient id={`${uid}-rim`} x1={lightSide > 0 ? '0' : '1'} y1="0" x2={lightSide > 0 ? '1' : '0'} y2="0">
          <stop offset="0.55" stopColor={rimColor} stopOpacity={0} />
          <stop offset="1" stopColor={rimColor} stopOpacity={0.5 * rim} />
        </linearGradient>
      </defs>
      {shadow && <ellipse cx={0} cy={4} rx={seat > 0.5 ? 110 : 96} ry={15} fill="#000" opacity={0.3} />}
      {legs}
      <g transform={`rotate(${lean} 0 ${hy})`}>
        {(look.long || look.hairStyle === 'bob' || look.hairStyle === 'pony' || look.hairStyle === 'afro' || look.hairStyle === 'half' || look.hairStyle === 'wavy') && (
          <g transform={`translate(${p.headX ?? 0} ${headY}) rotate(${tilt * 0.6} 0 ${HEAD_R})`}>
            {look.hairStyle === 'wavy' ? <WavyBack color={look.hair} sway={sway} /> : look.hairStyle === 'half' ? <HalfBack color={look.hair} sway={sway} /> : look.hairStyle === 'afro' ? <AfroBack color={look.hair} sway={sway} /> : look.hairStyle === 'bob' ? <BobBack color={look.hair} sway={sway} /> : look.hairStyle === 'pony' ? <PonyBack color={look.hair} sway={sway} /> : <GirlHairBack color={look.hair} sway={sway} />}
          </g>
        )}
        {back && arm(-1)}
        {back && arm(1)}
        {/* torso */}
        <g transform={`translate(0 ${hy}) scale(1 ${1 + breath * 0.012}) translate(0 ${-hy})`}>
          <rect x={-90} y={sy - 6} width={180} height={bodyH} rx={74} fill={look.top} stroke={INK} strokeWidth={LW} />
          <g clipPath={`url(#${uid}-body)`}>
            <rect x={-90} y={hy - 30} width={180} height={60} fill={look.topShade} opacity={0.6} />
            <rect x={lightSide > 0 ? -90 : 40} y={sy - 6} width={50} height={bodyH} fill="#000" opacity={0.12} />
            <rect x={-90} y={sy - 6} width={180} height={bodyH} fill={`url(#${uid}-rim)`} />
            {outfit === 'sweater' && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M -90 ${sy + 40 + i * 34} Q 0 ${sy + 52 + i * 34} 90 ${sy + 40 + i * 34}`} stroke={look.topShade} strokeWidth={4} fill="none" opacity={0.55} />)}
            {wet > 0 && [[-62, 30, 34], [62, 26, 30]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={sy + cy} rx={r} ry={r * 1.3} fill={look.topShade} opacity={0.45 * wet} />)}
          </g>
          {look.stitch && <g stroke={look.stitch} strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.9}><path d={`M ${70 * (lightSide > 0 ? 1 : -1)} ${sy + 60} V ${hy - 14}`} strokeDasharray="11 10" /><path d={`M ${-58 * lightSide - 9} ${hy - 58} l 18 18 m 0 -18 l -18 18`} /><path d={`M -56 ${hy - 20} Q 0 ${hy - 8} 56 ${hy - 20}`} strokeDasharray="9 9" /></g>}
          {outfit === 'hoodie' && back && <path d={`M -70 ${sy + 4} Q -80 ${sy + 80} 0 ${sy + 96} Q 80 ${sy + 80} 70 ${sy + 4}`} fill={look.topShade} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
          {outfit === 'hoodie' && !back && (
            <g>
              <path d={`M -54 ${hy - 72} Q 0 ${hy - 88} 54 ${hy - 72} L 46 ${hy - 20} L -46 ${hy - 20} Z`} fill="none" stroke={look.topShade} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M -70 ${sy + 2} Q 0 ${sy + 48} 70 ${sy + 2} Q 0 ${sy - 14} -70 ${sy + 2} Z`} fill={look.topShade} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
              {[-16, 16].map((cx) => (
                <g key={cx}>
                  <path d={`M ${cx} ${sy + 24} L ${cx + Math.sin(t * 1.2 + cx) * 2} ${sy + 96}`} stroke={look.trim} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={cx + Math.sin(t * 1.2 + cx) * 2} cy={sy + 102} r={7} fill={look.trim} stroke={INK} strokeWidth={3} />
                </g>
              ))}
            </g>
          )}
          {jacket && jacket.k > 0 && back && (
            <g>
              <path d={`M -98 ${sy + 12} Q -102 ${sy - 10} -64 ${sy - 12} L 64 ${sy - 12} Q 102 ${sy - 10} 98 ${sy + 12} L 96 ${hy + 14} L -96 ${hy + 14} Z`} fill={jacket.color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
              <path d={`M ${lightSide > 0 ? -92 : 56} ${sy + 12} L ${lightSide > 0 ? -56 : 92} ${sy + 12} L ${lightSide > 0 ? -58 : 90} ${hy + 9} L ${lightSide > 0 ? -90 : 58} ${hy + 9} Z`} fill={jacket.shade} opacity={0.6} />
              <path d={`M 0 ${sy + 40} L 0 ${hy + 10} M -78 ${sy + 62} Q 0 ${sy + 84} 78 ${sy + 62}`} stroke={jacket.shade} strokeWidth={5} fill="none" />
              <path d={`M -62 ${sy - 12} Q 0 ${sy + 34} 62 ${sy - 12} L 54 ${sy + 18} Q 0 ${sy + 52} -54 ${sy + 18} Z`} fill={jacket.shade} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <rect x={lightSide > 0 ? 72 : -92} y={sy + 14} width={20} height={hy - sy - 8} fill={rimColor} opacity={0.35 * Math.min(1.6, rim)} />
            </g>
          )}
          {jacket && jacket.k > 0 && !back && (
            <g opacity={Math.min(1, jacket.k * 1.6)} transform={`translate(0 ${(1 - jacket.k) * -70})`}>
              {[-1, 1].map((sd) => (
                <g key={sd}>
                  <path d={`M ${sd * 98} ${sy + 10} Q ${sd * 104} ${sy - 10} ${sd * 70} ${sy - 12} L ${sd * 30 + turn * 20} ${sy + 30} L ${sd * (26 + 10 * (1 - jacket.k)) + turn * 22} ${hy + 14 - (jacket.len ?? 0)} L ${sd * 98} ${hy + 14 - (jacket.len ?? 0)} Z`} fill={jacket.color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                  <path d={`M ${sd * 70} ${sy - 12} L ${sd * 30 + turn * 20} ${sy + 30} L ${sd * 52 + turn * 16} ${sy + 70} L ${sd * 88} ${sy + 4} Z`} fill={jacket.shade} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                  <rect x={sd > 0 ? 52 : -82} y={hy - 70 - (jacket.len ?? 0) * 0.55} width={30} height={8} rx={4} fill={jacket.trim ?? jacket.shade} />
                  {jacket.trim && <path d={`M ${sd * 52 + turn * 16} ${sy + 72} L ${sd * 33 + turn * 21} ${hy + 6 - (jacket.len ?? 0)} M ${sd * 90} ${hy + 5 - (jacket.len ?? 0)} L ${sd * 40 + turn * 20} ${hy + 5 - (jacket.len ?? 0)} M ${sd * 80} ${sy} L ${sd * 50 + turn * 16} ${sy + 58}`} stroke={jacket.trim} strokeWidth={5} fill="none" strokeLinecap="round" />}
                </g>
              ))}
            </g>
          )}
          {back && look.seams && [-1, 1].map((q) => { const k = q < 0 ? look.seams!.l : look.seams!.r; return <g key={`sm${q}`} transform={`translate(${q * 27} ${sy + 66}) rotate(${q * 16})`}><path d="M 0 -24 V 24" stroke="#04070C" strokeWidth={9} strokeLinecap="round" opacity={0.85} />{k > 0.02 && <path d={`M 0 24 V ${24 - 48 * k}`} stroke={look.seams!.c} strokeWidth={8} strokeDasharray="10 7" strokeLinecap="round" />}</g>; })}
          {outfit === 'tee' && !back && <path d={`M ${-40 + turn * 14} ${sy - 2} L ${turn * 18} ${sy + 42} L ${40 + turn * 14} ${sy - 2}`} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />}
          {outfit === 'sweater' && <path d={`M ${-50 + turn * 12} ${sy + 2} Q ${turn * 14} ${sy + 34} ${50 + turn * 12} ${sy + 2}`} fill="none" stroke={look.trim} strokeWidth={10} strokeLinecap="round" />}
          {wet > 0 && [0, 1, 2].map((i) => {
            const k = (t * 0.6 + i * 0.37 + seed * 0.1) % 1;
            return <ellipse key={i} cx={-50 + i * 50} cy={sy + 40 + k * 160} rx={4} ry={6} fill="#CFE3FF" opacity={0.7 * wet * Math.sin(k * Math.PI)} />;
          })}
        </g>
        {look.skirt && (() => {
          const w = 126 + 10 * Math.min(1, at);
          const f = seat > 0.5 ? 66 : 112;
          const a = sway * 1.5;
          return (
            <g>
              <path d={`M -84 ${hy - 46} Q 0 ${hy - 30} 84 ${hy - 46} L ${w + a} ${hy + f - 8} Q ${70 + a} ${hy + f + 16} ${36 + a} ${hy + f - 2} Q ${a} ${hy + f + 18} ${-36 + a} ${hy + f - 2} Q ${-70 + a} ${hy + f + 16} ${-w + a} ${hy + f - 8} Z`} fill={look.skirt} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
              <path d={`M -40 ${hy - 20} Q ${-54 + a * 0.6} ${hy + 40} ${-60 + a} ${hy + f - 6} M 4 ${hy - 18} L ${2 + a} ${hy + f - 4} M 44 ${hy - 20} Q ${58 + a * 0.6} ${hy + 40} ${64 + a} ${hy + f - 6}`} stroke={look.skirtShade ?? '#000'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
              <path d={`M ${lightSide * 80} ${hy - 40} L ${lightSide * (w - 8) + a} ${hy + f - 14}`} stroke={rimColor} strokeWidth={9} opacity={0.4 * Math.min(1.5, rim)} strokeLinecap="round" />
              <path d={`M -86 ${hy - 48} Q 0 ${hy - 30} 86 ${hy - 48}`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M -84 ${hy - 48} Q 0 ${hy - 30} 84 ${hy - 48}`} stroke={look.trim} strokeWidth={7} fill="none" strokeLinecap="round" />
            </g>
          );
        })()}
        {look.chain && !back && (
          <g fill="none" strokeLinecap="round">
            <path d={`M ${-46 + turn * 12} ${sy + 4} Q ${turn * 16} ${sy + 92} ${46 + turn * 12} ${sy + 4}`} stroke={INK} strokeWidth={11} />
            <path d={`M ${-46 + turn * 12} ${sy + 4} Q ${turn * 16} ${sy + 92} ${46 + turn * 12} ${sy + 4}`} stroke={look.chain} strokeWidth={6} strokeDasharray="7 5" />
            <circle cx={turn * 15 + Math.sin(t * 2) * 1.5} cy={sy + 56} r={9} fill={look.chain} stroke={INK} strokeWidth={4} />
          </g>
        )}
        {!back && arm(-1)}
        {!back && arm(1)}
        {/* head */}
        <g transform={`translate(${p.headX ?? 0} ${headY}) rotate(${tilt} 0 ${HEAD_R})`}>
          <circle r={HEAD_R} fill={look.skin} stroke={INK} strokeWidth={LW} />
          <g clipPath={`url(#${uid}-head)`}>
            <circle cx={lightSide > 0 ? -40 : 40} cy={34} r={HEAD_R} fill={look.skinShade} opacity={0.55} />
            <circle cx={lightSide > 0 ? -14 : 14} cy={-6} r={HEAD_R} fill={look.skin} />
            <circle cx={lightSide * 95} cy={0} r={HEAD_R} fill={rimColor} opacity={0.2 * rim} />
          </g>
          {back && (
            <g clipPath={`url(#${uid}-head)`}>
              <circle r={HEAD_R} fill={look.hair} />
              <path d="M -60 -96 Q 0 -118 60 -96" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.12} strokeLinecap="round" />
              <circle cx={lightSide * 95} cy={0} r={HEAD_R} fill={rimColor} opacity={0.25 * rim} />
            </g>
          )}
          {at > 0.02 && !back && (
            <g clipPath={`url(#${uid}-head)`}>
              <ellipse cx={-Math.sign(turn) * 132} cy={-14} rx={62 * at} ry={118} fill={look.beanie ? '#1E2134' : look.hair} stroke={INK} strokeWidth={6} />
            </g>
          )}
          <circle r={HEAD_R} fill="none" stroke={INK} strokeWidth={LW} />
          <g transform={`translate(${turn * 7} 0)`}>
          {look.hairStyle === 'wavy' ? <WavyFront color={look.hair} sway={sway} back={back} /> : look.hairStyle === 'braid' ? <BraidFront color={look.hair} sway={sway} back={back} /> : look.hairStyle === 'half' ? <HalfFront color={look.hair} sway={sway} /> : look.hairStyle === 'afro' ? <AfroFront color={look.hair} sway={sway} back={back} /> : look.hairStyle === 'bob' ? <BobFront color={look.hair} accent={look.accent} /> : look.hairStyle === 'curly' ? <Curly color={look.hair} /> : look.hairStyle === 'bun' ? <Bun color={look.hair} /> : look.hairStyle === 'fade' ? (back && (look.seams || look.cropBack) ? <CropBack color={look.hair} shade={look.skinShade} skin={look.skin} rim={rimColor} side={lightSide} k={rim} /> : back ? <g><ellipse cx={0} cy={-96} rx={110} ry={56} fill={look.hair} stroke={INK} strokeWidth={LW} /></g> : <Fade color={look.hair} />) : look.hairStyle === 'cap' ? <Cap color={look.accent ?? '#C8323C'} back={back} /> : look.beanie ? <Beanie color={look.beanie} back={back} /> : look.long ? <GirlHairFront color={look.hair} sway={sway} /> : back ? null : <BoyHair color={look.hair} wet={wet} />}
          {eye && !back && !look.hairStyle && !look.beanie && (
            <g stroke="#fff" fill="none" strokeLinecap="round">
              <path d="M -96 -72 Q -60 -112 -8 -118" strokeWidth={5} opacity={0.16} />
              <path d="M -78 -78 Q -46 -100 -14 -102" strokeWidth={3} opacity={0.14} />
              <path d="M 28 -118 Q 78 -106 102 -58" strokeWidth={4} opacity={0.14} />
              <path d="M 40 -98 Q 70 -88 88 -56" strokeWidth={3} opacity={0.12} />
            </g>
          )}
          </g>
          {look.messy && !back && <path d={`M -58 -122 Q -76 -168 -34 -150 Q -30 -184 4 -152 Q 26 -186 42 -146 Q 84 -162 74 -116 Q 8 -134 -58 -122 Z M -34 -78 Q -26 -44 -6 -50 Q -12 -66 -4 -82 M 22 -76 Q 30 -50 48 -54 Q 42 -66 50 -78`} fill={look.hair} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
          {look.clip && !back && <g transform={`translate(${74 + turn * 9} -72) rotate(38)`}><path d="M -30 -9 Q 0 -19 30 -9 Q 36 0 30 9 Q 0 15 -30 9 Q -36 0 -30 -9 Z" fill={look.clip} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M -18 0 H 18" stroke={INK} strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>}
          {look.clip && back && <g transform="translate(58 -62) rotate(38)"><path d="M -30 -9 Q 0 -19 30 -9 Q 36 0 30 9 Q 0 15 -30 9 Q -36 0 -30 -9 Z" fill={look.clip} stroke={INK} strokeWidth={6} /></g>}
          {look.tuftBack && back && <g><path d="M -66 -106 Q -88 -158 -44 -140 Q -36 -178 0 -144 Q 26 -178 44 -138 Q 88 -152 72 -102 Q 6 -138 -66 -106 Z" fill={look.hair} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M -70 -70 Q -58 0 -72 66 M -34 -92 Q -20 0 -34 92 M 6 -98 Q 18 0 4 100 M 46 -88 Q 58 0 44 90 M 82 -58 Q 90 0 78 56" stroke="#fff" opacity={0.14} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
          {look.earring && !back && [-1, 1].map((q) => <circle key={q} cx={q * 112 + turn * 10} cy={58 + Math.sin(t * 3 + q) * 2} r={8} fill={look.earring} stroke={INK} strokeWidth={4} />)}
          {look.starEar && !back && [-1, 1].map((q) => <g key={q} transform={`translate(${q * 116 + turn * 10} ${50}) rotate(${9 * Math.sin(t * 3 + q) + wind * 6})`}><path d="M 0 0 V 14" stroke={INK} strokeWidth={5} /><path d="M 0 12 L 6.5 26 L 21 28 L 10.5 38 L 13.5 53 L 0 45.5 L -13.5 53 L -10.5 38 L -21 28 L -6.5 26 Z" fill={look.starEar} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>)}
          {look.hoop && !back && [-1, 1].map((q) => <g key={q} transform={`translate(${q * 116 + turn * 10} ${50}) rotate(${10 * Math.sin(t * 5 + q) + wind * 8})`}><circle cy={24} r={25} fill="none" stroke={INK} strokeWidth={13} /><circle cy={24} r={25} fill="none" stroke={look.hoop} strokeWidth={6} /></g>)}
          {polo > 0 && <DrapedPolo k={polo} />}
          {!back && (face ? <g transform={`translate(${turn * 36} 0) scale(${1 - 0.13 * at} 1)`}><ParamFace f={face} gx={gaze.x} gy={gaze.y} closed={closed} talk={talk} t={t} eye={eye} uid={uid} /></g> : <Face expr={expression} gx={gaze.x} gy={gaze.y} closed={closed} talk={talk} blushK={blush} tears={tears} t={t} />)}
          {shades && !back && <g transform={`translate(${turn * 36} ${-4 - 92 * (1 - shades.k)}) scale(${1 - 0.13 * at} 1)`}>
            <path d="M -76 -6 L -122 -16 M 76 -6 L 122 -16 M -14 -6 Q 0 -14 14 -6" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
            {[-1, 1].map((q) => <g key={q}><rect x={q * 45 - 33} y={-27} width={66} height={52} rx={18} fill={shades.lens} fillOpacity={0.62} stroke={INK} strokeWidth={8} /><path d={`M ${q * 45 - 18} 10 L ${q * 45 + 2} -18`} stroke="#fff" strokeWidth={6} opacity={0.75} strokeLinecap="round" /></g>)}
          </g>}
          {vapor > 0 &&
            [0, 1, 2].map((i) => {
              const k = (t * 0.8 + i / 3) % 1;
              return <ellipse key={i} cx={gaze.x * 20 + 10 * Math.sin(i + t)} cy={78 + k * -40} rx={14 + k * 26} ry={9 + k * 14} fill="#ffffff" opacity={vapor * 0.22 * Math.sin(k * Math.PI)} />;
            })}
        </g>
      </g>
      {overHead}
    </g>
  );
};

export const StickmanBoy: React.FC<Omit<StickProps, 'look'> & {hasPolo?: boolean}> = ({hasPolo = true, ...p}) => (
  <Stickman look={hasPolo ? LOOK_BOY_POLO : LOOK_BOY_TEE} outfit={hasPolo ? 'hoodie' : 'tee'} {...p} />
);
export const StickmanGirl: React.FC<Omit<StickProps, 'look' | 'polo'> & {coveredByPolo?: number}> = ({coveredByPolo = 0, ...p}) => (
  <Stickman look={LOOK_GIRL} outfit="sweater" polo={coveredByPolo} {...p} />
);
