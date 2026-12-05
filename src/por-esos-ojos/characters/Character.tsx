import React from 'react';
import {LINE, PAL} from '../core/theme';

/**
 * Hybrid 2D character in the reference language: big round solid head with a dark uniform outline,
 * soft-gradient face, volumetric hair, simple expressive eyes, independent brows and mouth,
 * oval torso with detailed clothes, thin curved stick limbs, small hands and simple feet.
 * Local origin = point between the feet on the ground. Facing +x when facing = 1.
 */

export type Expression = {
  open: number; // eye openness 0..1 (0 = closed line)
  happy: number; // 0..1: eyes turn into soft arcs
  brow: number; // -1 lowered .. 1 raised
  browTilt: number; // >0 worried/sad (inner ends up)
  smile: number; // -1 sad .. 1 smile
  grin: number; // 0..1 open toothy smile
  mouthO: number; // 0..1 small "o" (surprise)
  tear: number; // 0..1 contained tear
  lookX: number; // -1..1
  lookY: number; // -1..1
  blush: number; // 0..1
};

export const EXPR: Record<string, Expression> = {
  neutral: {open: 1, happy: 0, brow: 0, browTilt: 0, smile: 0, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0, blush: 0},
  worried: {open: 0.9, happy: 0, brow: 0.2, browTilt: 0.8, smile: -0.4, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0.3, blush: 0},
  happy: {open: 1, happy: 1, brow: 0.4, browTilt: 0, smile: 1, grin: 0.6, mouthO: 0, tear: 0, lookX: 0, lookY: 0, blush: 0.3},
  surprised: {open: 1, happy: 0, brow: 1, browTilt: 0, smile: 0, grin: 0, mouthO: 1, tear: 0, lookX: 0, lookY: 0, blush: 0},
  nostalgic: {open: 0.55, happy: 0.2, brow: 0.1, browTilt: 0.5, smile: 0.3, grin: 0, mouthO: 0, tear: 0, lookX: 0.3, lookY: -0.2, blush: 0},
  sad: {open: 0.65, happy: 0, brow: -0.1, browTilt: 0.9, smile: -0.7, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0.7, blush: 0},
  inLove: {open: 0.8, happy: 0.5, brow: 0.4, browTilt: 0.2, smile: 0.6, grin: 0, mouthO: 0, tear: 0, lookX: 0.5, lookY: 0, blush: 0.8},
  empty: {open: 0.7, happy: 0, brow: -0.2, browTilt: 0.2, smile: -0.15, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0.6, blush: 0},
  holdingTears: {open: 0.6, happy: 0, brow: 0, browTilt: 1, smile: -0.5, grin: 0, mouthO: 0, tear: 1, lookX: 0, lookY: 0.2, blush: 0.2},
};

/** Blend two expressions (for progressive changes). */
export const mixExpr = (a: Expression, b: Expression, t: number): Expression => {
  const out = {} as Expression;
  (Object.keys(a) as (keyof Expression)[]).forEach((k) => (out[k] = a[k] + (b[k] - a[k]) * t));
  return out;
};

export type Outfit = 'worn' | 'elegant' | 'blouse';
export type Look = {sex: 'm' | 'f'; skin: [string, string]; hair: string; hairHi: string; outfit: Outfit};

export const HIM: Look = {sex: 'm', skin: ['#f2d3b6', '#d9a983'], hair: '#16171c', hairHi: '#3b4150', outfit: 'worn'};
export const HER: Look = {sex: 'f', skin: ['#f6dcc4', '#e0b394'], hair: '#1c1514', hairHi: '#4a3a33', outfit: 'blouse'};

/** Angles in degrees. Arms/legs: [upper, lower] measured from straight down, + = toward facing direction. */
export type Pose = {
  armF: [number, number];
  armB: [number, number];
  legF: [number, number];
  legB: [number, number];
  lean: number; // torso lean (deg, + forward)
  headTilt: number; // deg
  headTurn: number; // -1..1 shifts face features sideways
  breath: number; // -1..1
  seated?: boolean;
};

export const POSE_STAND: Pose = {armF: [8, 4], armB: [-6, -2], legF: [3, 0], legB: [-3, 0], lean: 0, headTilt: 0, headTurn: 0, breath: 0};
export const POSE_SIT: Pose = {armF: [30, 60], armB: [20, 70], legF: [85, -85], legB: [80, -82], lean: 4, headTilt: 0, headTurn: 0, breath: 0, seated: true};

const R = Math.PI / 180;
const limb = (x: number, y: number, a1: number, l1: number, a2: number, l2: number) => {
  // a measured from straight down, + = forward (+x)
  const ex = x + Math.sin(a1 * R) * l1;
  const ey = y + Math.cos(a1 * R) * l1;
  const hx = ex + Math.sin((a1 + a2) * R) * l2;
  const hy = ey + Math.cos((a1 + a2) * R) * l2;
  return {ex, ey, hx, hy};
};

const Stick: React.FC<{x: number; y: number; ex: number; ey: number; hx: number; hy: number; w?: number; color?: string}> = ({x, y, ex, ey, hx, hy, w = 11, color = PAL.outline}) => (
  <path d={`M ${x} ${y} Q ${ex + (ex - (x + hx) / 2) * 0.35} ${ey + (ey - (y + hy) / 2) * 0.35} ${hx} ${hy}`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />
);

const Eye: React.FC<{cx: number; cy: number; e: Expression; flip: number}> = ({cx, cy, e, flip}) => {
  const open = Math.max(0, Math.min(1, e.open));
  const ix = cx + e.lookX * 4 * flip;
  const iy = cy + e.lookY * 4;
  if (e.happy > 0.6) {
    return <path d={`M ${cx - 13} ${cy + 4} Q ${cx} ${cy - 12} ${cx + 13} ${cy + 4}`} stroke={PAL.outline} strokeWidth={6} fill="none" strokeLinecap="round" />;
  }
  if (open < 0.12) {
    return <path d={`M ${cx - 12} ${cy} Q ${cx} ${cy + 7} ${cx + 12} ${cy}`} stroke={PAL.outline} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
  }
  const ry = 14 * open * (1 + 0.25 * e.mouthO);
  return (
    <g>
      <ellipse cx={ix} cy={iy} rx={9.5 * (1 + 0.15 * e.mouthO)} ry={ry} fill={PAL.outline} />
      <circle cx={ix + 3 * flip} cy={iy - ry * 0.4} r={3.2} fill="#fff" />
      <circle cx={ix - 2.5 * flip} cy={iy + ry * 0.35} r={1.6} fill="#fff" opacity={0.7} />
      {/* heavy upper lid when not fully open */}
      {open < 0.95 && <path d={`M ${cx - 14} ${cy - 2 - ry * 0.2} Q ${cx} ${cy - ry - 4} ${cx + 14} ${cy - 2 - ry * 0.2}`} stroke={PAL.outline} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {e.tear > 0.05 && <path d={`M ${cx + 6 * flip} ${cy + ry} q ${3 * flip} 10 0 ${14 * e.tear} q -${3 * flip} -4 0 -${14 * e.tear}`} fill="#9fd3ef" opacity={0.9 * e.tear} />}
    </g>
  );
};

export const Head: React.FC<{look: Look; e: Expression; turn?: number; uid: string}> = ({look, e, turn = 0, uid}) => {
  const fx = turn * 22; // face features slide toward the turn direction
  const flip = turn >= 0 ? 1 : -1;
  const browY = -38 - e.brow * 8;
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-skin`} cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor={look.skin[0]} />
          <stop offset="1" stopColor={look.skin[1]} />
        </radialGradient>
        <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={look.hairHi} />
          <stop offset="0.45" stopColor={look.hair} />
          <stop offset="1" stopColor={look.hair} />
        </linearGradient>
      </defs>
      {/* long hair behind the head */}
      {look.sex === 'f' && (
        <path d="M -128 -30 Q -150 120 -112 210 Q -40 236 0 214 Q 60 238 116 208 Q 152 118 128 -30 Z" fill={`url(#${uid}-hair)`} stroke={PAL.outline} strokeWidth={LINE} strokeLinejoin="round" />
      )}
      <ellipse cx={0} cy={0} rx={122} ry={114} fill={`url(#${uid}-skin)`} stroke={PAL.outline} strokeWidth={LINE} />
      {/* blush */}
      {e.blush > 0.02 && (
        <>
          <ellipse cx={-52 + fx} cy={28} rx={18} ry={9} fill="#ef8f8a" opacity={0.35 * e.blush} />
          <ellipse cx={52 + fx} cy={28} rx={18} ry={9} fill="#ef8f8a" opacity={0.35 * e.blush} />
        </>
      )}
      {/* hair cap with highlight streaks */}
      {look.sex === 'm' ? (
        <g>
          <path d="M -121 -6 Q -132 -92 -58 -116 Q 6 -136 70 -112 Q 128 -88 122 -8 Q 104 -58 64 -66 Q 40 -40 2 -58 Q -36 -40 -70 -60 Q -104 -46 -121 -6 Z" fill={`url(#${uid}-hair)`} stroke={PAL.outline} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M -70 -96 Q -20 -118 40 -104" stroke="#5a6273" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d="M -40 -80 Q 0 -94 46 -86" stroke="#5a6273" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <path d="M 2 -58 Q 10 -84 4 -108" stroke={PAL.outline} strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      ) : (
        <g>
          <path d="M -124 10 Q -134 -96 -40 -118 Q 40 -132 104 -90 Q 134 -56 124 12 Q 108 -54 40 -62 Q 0 -30 -50 -52 Q -100 -40 -124 10 Z" fill={`url(#${uid}-hair)`} stroke={PAL.outline} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M -80 -94 Q -10 -122 60 -100" stroke="#7a6255" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      {/* brows */}
      <path d={`M ${-58 + fx} ${browY + e.browTilt * 6} Q ${-40 + fx} ${browY - 8} ${-22 + fx} ${browY - e.browTilt * 7}`} stroke={look.hair} strokeWidth={look.sex === 'm' ? 9 : 6} fill="none" strokeLinecap="round" />
      <path d={`M ${22 + fx} ${browY - e.browTilt * 7} Q ${40 + fx} ${browY - 8} ${58 + fx} ${browY + e.browTilt * 6}`} stroke={look.hair} strokeWidth={look.sex === 'm' ? 9 : 6} fill="none" strokeLinecap="round" />
      {/* eyes (female eyes a bit larger, with lashes) */}
      <g transform={look.sex === 'f' ? `translate(${fx} 0) scale(1.12) translate(${-fx} 0)` : undefined}>
        <Eye cx={-40 + fx} cy={-6} e={e} flip={flip} />
        <Eye cx={40 + fx} cy={-6} e={e} flip={flip} />
        {look.sex === 'f' && e.open > 0.3 && e.happy < 0.6 && (
          <>
            <path d={`M ${-52 + fx} ${-18} l -6 -6 M ${52 + fx} ${-18} l 6 -6`} stroke={PAL.outline} strokeWidth={4} strokeLinecap="round" />
          </>
        )}
      </g>
      {/* mouth */}
      {e.grin > 0.3 ? (
        <g>
          <path d={`M ${-30 + fx} 40 Q ${fx} ${58 + 12 * e.grin} ${30 + fx} 40 Z`} fill="#fff" stroke={PAL.outline} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M ${-15 + fx} 42 L ${-15 + fx} 54 M ${fx} 43 L ${fx} 58 M ${15 + fx} 42 L ${15 + fx} 54`} stroke={PAL.outline} strokeWidth={3} />
        </g>
      ) : e.mouthO > 0.3 ? (
        <ellipse cx={fx} cy={46} rx={9} ry={11 * e.mouthO} fill="#5b2226" stroke={PAL.outline} strokeWidth={4} />
      ) : (
        <path d={`M ${-20 + fx} ${44 - e.smile * 3} Q ${fx} ${44 + e.smile * 14} ${20 + fx} ${44 - e.smile * 3}`} stroke={PAL.outline} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

const Torso: React.FC<{look: Look; uid: string}> = ({look, uid}) => {
  if (look.outfit === 'blouse') {
    return (
      <g>
        <path d="M -66 -70 Q -82 20 -60 92 Q 0 116 60 92 Q 82 20 66 -70 Q 0 -96 -66 -70 Z" fill={PAL.cream} stroke={PAL.outline} strokeWidth={LINE} strokeLinejoin="round" />
        <path d="M -22 -84 Q 0 -54 22 -84" stroke={PAL.outline} strokeWidth={4} fill="#e9cfae" />
        <path d="M -60 40 Q 0 58 60 40" stroke="#d9bf9c" strokeWidth={5} fill="none" />
        <circle cx={0} cy={-56} r={5} fill={PAL.gold} />
      </g>
    );
  }
  const elegant = look.outfit === 'elegant';
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-cloth`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={elegant ? '#24262d' : '#8c9097'} />
          <stop offset="0.6" stopColor={elegant ? '#14151a' : '#767a82'} />
          <stop offset="1" stopColor={elegant ? '#0c0d10' : '#62666e'} />
        </linearGradient>
      </defs>
      <path d="M -70 -74 Q -88 20 -64 96 Q 0 122 64 96 Q 88 20 70 -74 Q 0 -100 -70 -74 Z" fill={`url(#${uid}-cloth)`} stroke={PAL.outline} strokeWidth={LINE} strokeLinejoin="round" />
      {elegant ? (
        <g>
          <path d="M -26 -88 L 0 -40 L 26 -88" stroke="#3a3d46" strokeWidth={5} fill="none" />
          <path d="M -30 -86 Q 0 -30 30 -86" stroke={PAL.gold} strokeWidth={3.5} fill="none" />
          {[-20, 10, 40, 70].map((y) => (
            <circle key={y} cx={0} cy={y} r={3} fill="#4a4d57" />
          ))}
        </g>
      ) : (
        <g>
          <path d="M -24 -86 Q 0 -66 24 -86" stroke="#5c6068" strokeWidth={6} fill="none" />
          {/* worn spots */}
          <ellipse cx={-30} cy={30} rx={10} ry={6} fill="#6a6e76" opacity={0.6} />
          <ellipse cx={34} cy={-10} rx={7} ry={4} fill="#6a6e76" opacity={0.5} />
          <path d="M 40 70 l 8 6 l -4 4" stroke="#5c6068" strokeWidth={2.5} fill="none" />
        </g>
      )}
    </g>
  );
};

export type CharProps = {
  look: Look;
  pose: Pose;
  e: Expression;
  x: number;
  y: number;
  scale?: number;
  facing?: number;
  uid: string;
  prop?: 'phone' | 'coin' | 'watch' | 'none';
  headphones?: boolean;
};

export const Character: React.FC<CharProps> = ({look, pose, e, x, y, scale = 1, facing = 1, uid, prop = 'none', headphones}) => {
  const seated = !!pose.seated;
  const hipY = seated ? -112 : -190; // hip height above the ground
  const torsoY = hipY - 95;
  const headY = torsoY - 190 - pose.breath * 2;
  const shoulderY = torsoY - 55;
  const elegant = look.outfit === 'elegant';
  const pants = look.sex === 'f' ? '#2a2d36' : elegant ? '#0f1014' : '#2b2f38';
  const shoe = elegant ? '#0b0b0d' : look.sex === 'f' ? '#3a2c27' : '#d9d6cf';
  const legs = [
    {x: 22, a: pose.legF, front: true},
    {x: -22, a: pose.legB, front: false},
  ];
  const arms = [
    {x: 64, a: pose.armF, front: true},
    {x: -64, a: pose.armB, front: false},
  ];
  const drawLeg = (l: (typeof legs)[number]) => {
    const k = limb(l.x, hipY, l.a[0], 98, l.a[1], 96);
    return (
      <g key={`leg${l.x}`} opacity={l.front ? 1 : 0.92}>
        <Stick x={l.x} y={hipY} ex={k.ex} ey={k.ey} hx={k.hx} hy={k.hy} w={13} color={pants} />
        <Stick x={l.x} y={hipY} ex={k.ex} ey={k.ey} hx={k.hx} hy={k.hy} w={3} color={PAL.outline} />
        <ellipse cx={k.hx + 12} cy={k.hy + 4} rx={22} ry={11} fill={shoe} stroke={PAL.outline} strokeWidth={5} />
      </g>
    );
  };
  const drawArm = (a: (typeof arms)[number]) => {
    const k = limb(a.x * 0.85, shoulderY, a.a[0], 86, a.a[1], 80);
    return (
      <g key={`arm${a.x}`}>
        <Stick x={a.x * 0.85} y={shoulderY} ex={k.ex} ey={k.ey} hx={k.hx} hy={k.hy} w={11} />
        {elegant && a.front && <rect x={k.hx - 9} y={k.hy - 16} width={18} height={9} rx={3} fill={PAL.gold} stroke={PAL.outline} strokeWidth={2.5} transform={`rotate(${-(a.a[0] + a.a[1])} ${k.hx} ${k.hy})`} />}
        <circle cx={k.hx} cy={k.hy} r={12} fill={look.skin[1]} stroke={PAL.outline} strokeWidth={4.5} />
        {a.front && prop === 'phone' && (
          <g transform={`translate(${k.hx + 6} ${k.hy - 26}) rotate(-12)`}>
            <rect x={-14} y={-24} width={30} height={52} rx={6} fill="#0d0f14" stroke={PAL.outline} strokeWidth={3} />
            <rect x={-10} y={-19} width={22} height={40} rx={3} fill="#8fb8ff" opacity={0.9} />
          </g>
        )}
        {a.front && prop === 'coin' && <circle cx={k.hx + 4} cy={k.hy - 14} r={9} fill={PAL.gold} stroke={PAL.outline} strokeWidth={3} />}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      {/* contact shadow */}
      <ellipse cx={0} cy={4} rx={seated ? 120 : 80} ry={14} fill="#000" opacity={0.3} />
      {drawArm(arms[1])}
      {legs.map(drawLeg).reverse()}
      <g transform={`rotate(${pose.lean} 0 ${hipY})`}>
        <g transform={`translate(0 ${torsoY}) scale(1 ${1 + pose.breath * 0.012})`}>
          <Torso look={look} uid={uid} />
        </g>
        <g transform={`translate(0 ${headY}) rotate(${pose.headTilt} 0 80)`}>
          <Head look={look} e={e} turn={pose.headTurn} uid={uid} />
          {headphones && (
            <g>
              <path d="M -128 -10 Q -128 -150 0 -150 Q 128 -150 128 -10" stroke="#20232b" strokeWidth={12} fill="none" />
              <rect x={-146} y={-30} width={30} height={56} rx={12} fill="#2b2f3a" stroke={PAL.outline} strokeWidth={4} />
              <rect x={116} y={-30} width={30} height={56} rx={12} fill="#2b2f3a" stroke={PAL.outline} strokeWidth={4} />
            </g>
          )}
        </g>
        {drawArm(arms[0])}
      </g>
    </g>
  );
};
