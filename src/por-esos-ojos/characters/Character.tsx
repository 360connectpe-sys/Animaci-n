import React from 'react';
import {PAL} from '../core/theme';

/**
 * Big-head 2D style (reference: round solid head, simple expressive face, hoodie/beanie, thin stick limbs),
 * drawn with more finish: uniform thick outline, soft head gradient with rim light, blush, clothes with
 * seams, drawstrings, pocket and cuffs, knitted beanie with pompom, hair with highlights.
 * Origin = point between the feet on the ground; faces +x when facing = 1.
 */

export type Expression = {
  open: number; // eye openness 0..1
  happy: number; // 0..1 eyes become arcs ^ ^
  brow: number; // -1 .. 1
  browTilt: number; // >0 worried
  smile: number; // -1 .. 1
  grin: number; // 0..1 open smile with teeth
  mouthO: number; // 0..1
  tear: number; // 0..1
  lookX: number;
  lookY: number;
  blush: number;
};

export const EXPR: Record<string, Expression> = {
  neutral: {open: 1, happy: 0, brow: 0, browTilt: 0, smile: 0.1, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0, blush: 0.2},
  worried: {open: 0.9, happy: 0, brow: 0.2, browTilt: 0.9, smile: -0.5, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0.4, blush: 0},
  happy: {open: 1, happy: 1, brow: 0.4, browTilt: 0, smile: 1, grin: 1, mouthO: 0, tear: 0, lookX: 0, lookY: 0, blush: 0.5},
  surprised: {open: 1, happy: 0, brow: 1, browTilt: 0, smile: 0, grin: 0, mouthO: 1, tear: 0, lookX: 0, lookY: 0, blush: 0},
  nostalgic: {open: 0.5, happy: 0.3, brow: 0.1, browTilt: 0.5, smile: 0.4, grin: 0, mouthO: 0, tear: 0, lookX: 0.3, lookY: -0.2, blush: 0.2},
  sad: {open: 0.7, happy: 0, brow: -0.1, browTilt: 1, smile: -0.7, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0.8, blush: 0},
  inLove: {open: 0.85, happy: 0.6, brow: 0.4, browTilt: 0.2, smile: 0.7, grin: 0, mouthO: 0, tear: 0, lookX: 0.5, lookY: 0, blush: 0.9},
  empty: {open: 0.55, happy: 0, brow: -0.2, browTilt: 0.2, smile: -0.1, grin: 0, mouthO: 0, tear: 0, lookX: 0, lookY: 0.7, blush: 0},
  holdingTears: {open: 0.65, happy: 0, brow: 0, browTilt: 1, smile: -0.5, grin: 0, mouthO: 0, tear: 1, lookX: 0, lookY: 0.2, blush: 0.3},
};

EXPR.tender = {open: 0.75, happy: 0.35, brow: 0.15, browTilt: 0.35, smile: 0.55, grin: 0, mouthO: 0, tear: 0, lookX: 0.3, lookY: 0.2, blush: 0.6};
EXPR.accept = {open: 0.8, happy: 0.1, brow: 0.05, browTilt: 0.2, smile: 0.2, grin: 0, mouthO: 0, tear: 0, lookX: 0.1, lookY: 0.1, blush: 0.15};

export const mixExpr = (a: Expression, b: Expression, t: number): Expression => {
  const out = {} as Expression;
  (Object.keys(a) as (keyof Expression)[]).forEach((k) => (out[k] = a[k] + (b[k] - a[k]) * t));
  return out;
};

export type Outfit = 'hoodie' | 'elegant' | 'blouse';
export type Look = {sex: 'm' | 'f'; skin: [string, string]; hair: string; hairHi: string; outfit: Outfit; beanie?: boolean; top?: string; pants?: string};

export const HIM: Look = {sex: 'm', skin: ['#fbe9d2', '#ecc9a6'], hair: '#15161c', hairHi: '#4b5366', outfit: 'hoodie'};
export const HER: Look = {sex: 'f', skin: ['#fdeedd', '#f0cfb2'], hair: '#1e1614', hairHi: '#6b4a3c', outfit: 'blouse'};

/** Angles in degrees; arms/legs [upper, lower] from straight down, + = toward the facing side. */
export type Pose = {
  armF: [number, number];
  armB: [number, number];
  legF: [number, number];
  legB: [number, number];
  lean: number;
  headTilt: number;
  headTurn: number;
  breath: number;
  seated?: boolean;
};
export const POSE_STAND: Pose = {armF: [10, 4], armB: [-10, -4], legF: [3, 0], legB: [-3, 0], lean: 0, headTilt: 0, headTurn: 0, breath: 0};
export const POSE_SIT: Pose = {armF: [30, 60], armB: [22, 66], legF: [86, -88], legB: [82, -84], lean: 3, headTilt: 0, headTurn: 0, breath: 0, seated: true};

const OL = '#11131c';
const LW = 8; // thick uniform outline
const R = Math.PI / 180;
const HEAD_R = 118;

const Stick: React.FC<{pts: [number, number][]; w?: number}> = ({pts, w = 10}) => {
  const [a, b, c] = pts;
  // gentle curve through the joint
  const qx = b[0] + (b[0] - (a[0] + c[0]) / 2) * 0.4;
  const qy = b[1] + (b[1] - (a[1] + c[1]) / 2) * 0.4;
  return <path d={`M ${a[0]} ${a[1]} Q ${qx} ${qy} ${c[0]} ${c[1]}`} stroke={OL} strokeWidth={w} fill="none" strokeLinecap="round" />;
};

const Eye: React.FC<{cx: number; cy: number; e: Expression; side: number; f: boolean; detail?: boolean}> = ({cx, cy, e, side, f, detail}) => {
  const ix = cx + e.lookX * 5;
  const iy = cy + e.lookY * 4;
  if (e.happy > 0.6) {
    return <path d={`M ${cx - 17} ${cy + 6} Q ${cx} ${cy - 16} ${cx + 17} ${cy + 6}`} stroke={OL} strokeWidth={8} fill="none" strokeLinecap="round" />;
  }
  const open = Math.max(0, Math.min(1, e.open));
  if (open < 0.15) return <path d={`M ${cx - 15} ${cy} Q ${cx} ${cy + 8} ${cx + 15} ${cy}`} stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />;
  const ry = 16 * open * (1 + 0.25 * e.mouthO);
  const rx = 11 * (1 + 0.2 * e.mouthO);
  return (
    <g>
      <ellipse cx={ix} cy={iy} rx={rx} ry={ry} fill={detail ? '#2b170d' : OL} />
      {detail && (
        <g>
          <ellipse cx={ix} cy={iy + ry * 0.15} rx={rx * 0.72} ry={ry * 0.72} fill="#5b3418" opacity={0.85} />
          <ellipse cx={ix} cy={iy + ry * 0.1} rx={rx * 0.42} ry={ry * 0.45} fill="#0b0705" />
          <path d={`M ${ix - rx * 0.7} ${iy + ry * 0.25} Q ${ix} ${iy + ry * 0.75} ${ix + rx * 0.7} ${iy + ry * 0.25}`} stroke="#f0b86a" strokeWidth={1.6} fill="none" opacity={0.75} />
          <ellipse cx={ix} cy={iy} rx={rx} ry={ry} fill="none" stroke={OL} strokeWidth={2.2} />
        </g>
      )}
      <circle cx={ix + 4} cy={iy - ry * 0.45} r={4} fill="#fff" />
      <circle cx={ix - 3} cy={iy + ry * 0.4} r={2} fill="#fff" opacity={0.6} />
      {/* heavy lid for tired/empty/sad looks */}
      {open < 0.92 && <path d={`M ${cx - 17} ${cy - ry * 0.35} Q ${cx} ${cy - ry - 6} ${cx + 17} ${cy - ry * 0.35}`} fill={HIM.skin[0]} stroke={OL} strokeWidth={6} strokeLinecap="round" />}
      {f && open > 0.4 && <path d={`M ${cx + side * 12} ${cy - ry * 0.7} l ${side * 8} -7 M ${cx + side * 5} ${cy - ry * 0.95} l ${side * 5} -8`} stroke={OL} strokeWidth={4} strokeLinecap="round" />}
      {e.tear > 0.05 && <path d={`M ${cx + side * 8} ${cy + ry} q 4 12 0 ${18 * e.tear} q -4 -5 0 -${18 * e.tear}`} fill="#9fd6f2" stroke={OL} strokeWidth={2} opacity={e.tear} />}
    </g>
  );
};

export const Head: React.FC<{look: Look; e: Expression; turn?: number; uid: string; noBackHair?: boolean; detail?: boolean}> = ({look, e, turn = 0, uid, noBackHair, detail}) => {
  const fx = turn * 26;
  const f = look.sex === 'f';
  const by = -46 - e.brow * 9;
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-skin`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor={look.skin[0]} />
          <stop offset="0.8" stopColor={look.skin[0]} />
          <stop offset="1" stopColor={look.skin[1]} />
        </radialGradient>
        <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={look.hairHi} />
          <stop offset="0.4" stopColor={look.hair} />
        </linearGradient>
      </defs>
      {f && !noBackHair && <path d="M -124 -20 C -150 80 -140 200 -112 250 Q -60 270 0 258 Q 60 270 112 250 C 140 200 150 80 124 -20 Z" fill={`url(#${uid}-hair)`} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />}
      <circle r={HEAD_R} fill={`url(#${uid}-skin)`} stroke={OL} strokeWidth={LW} />
      {/* rim light */}
      <path d={`M ${HEAD_R * 0.55} ${-HEAD_R * 0.72} A ${HEAD_R - 10} ${HEAD_R - 10} 0 0 1 ${HEAD_R * 0.86} ${HEAD_R * 0.35}`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* blush */}
      <ellipse cx={-58 + fx} cy={30} rx={20} ry={10} fill="#f29b92" opacity={0.15 + 0.4 * e.blush} />
      <ellipse cx={58 + fx} cy={30} rx={20} ry={10} fill="#f29b92" opacity={0.15 + 0.4 * e.blush} />
      {/* brows */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * 26 + fx} ${by - s * 0 - e.browTilt * 8} Q ${s * 42 + fx} ${by - 10} ${s * 58 + fx} ${by + e.browTilt * 6}`} stroke={look.hair} strokeWidth={f ? 6 : 9} fill="none" strokeLinecap="round" />
      ))}
      <Eye cx={-42 + fx} cy={-6} e={e} side={-1} f={f} detail={detail} />
      <Eye cx={42 + fx} cy={-6} e={e} side={1} f={f} detail={detail} />
      {/* mouth */}
      {e.grin > 0.3 ? (
        <g>
          <path d={`M ${-40 + fx} 40 Q ${fx} 42 ${40 + fx} 40 Q ${36 + fx} ${72 + 6 * e.grin} ${fx} ${74 + 6 * e.grin} Q ${-36 + fx} ${72 + 6 * e.grin} ${-40 + fx} 40 Z`} fill="#3b1a1d" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${-34 + fx} 44 Q ${fx} 47 ${34 + fx} 44 L ${30 + fx} 54 Q ${fx} 57 ${-30 + fx} 54 Z`} fill="#fff" />
          <path d={`M ${-18 + fx} ${66 + 4 * e.grin} Q ${fx} ${60 + 4 * e.grin} ${18 + fx} ${66 + 4 * e.grin}`} fill="#e07a7a" opacity={0.8} />
        </g>
      ) : e.mouthO > 0.3 ? (
        <ellipse cx={fx} cy={52} rx={12} ry={15 * e.mouthO} fill="#3b1a1d" stroke={OL} strokeWidth={6} />
      ) : (
        <path d={`M ${-24 + fx} ${50 - e.smile * 4} Q ${fx} ${50 + e.smile * 18} ${24 + fx} ${50 - e.smile * 4}`} stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />
      )}
      {/* hair / beanie */}
      {look.beanie ? (
        <g transform="translate(0 -30)">
          <path d={`M -122 -12 Q -128 -128 0 -132 Q 128 -128 122 -12 Q 70 -34 0 -34 Q -70 -34 -122 -12 Z`} fill="#1c2233" stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M -126 -10 Q 0 -44 126 -10 L 120 18 Q 0 -10 -120 18 Z" fill="#232a3e" stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          {[-90, -60, -30, 0, 30, 60, 90].map((x) => (
            <path key={x} d={`M ${x} -26 L ${x * 1.02} ${4 - Math.abs(x) * 0.06}`} stroke="#3a4360" strokeWidth={4} />
          ))}
          <path d="M -70 -110 Q 0 -128 70 -110" stroke="#3a4360" strokeWidth={5} fill="none" opacity={0.7} />
          <circle cx={0} cy={-142} r={26} fill="#f4f1ea" stroke={OL} strokeWidth={6} />
          <path d="M -12 -150 q 8 -6 16 0" stroke="#d8d2c6" strokeWidth={4} fill="none" />
        </g>
      ) : f ? (
        <g>
          <path d="M -122 20 Q -132 -100 -30 -122 Q 60 -134 112 -84 Q 136 -40 122 20 Q 100 -60 30 -66 Q -10 -36 -60 -58 Q -104 -40 -122 20 Z" fill={`url(#${uid}-hair)`} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M -122 20 Q -104 -40 -60 -58 Q -10 -36 30 -66 Q 100 -60 122 20" stroke="#000" strokeWidth={6} fill="none" opacity={0.25} />
          <path d="M -60 -104 Q 0 -126 60 -104" stroke="#9a7766" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
          <path d="M -100 -40 Q -90 -80 -60 -100 M 70 -100 Q 100 -80 110 -40" stroke="#4a3a33" strokeWidth={5} fill="none" opacity={0.8} strokeLinecap="round" />
          <path d="M 30 -66 Q 40 -100 20 -120" stroke={OL} strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      ) : (
        <g>
          <path d="M -120 -8 Q -130 -104 -40 -126 Q 30 -140 92 -110 Q 132 -80 120 -8 Q 104 -54 70 -62 Q 64 -42 40 -46 Q 30 -66 8 -60 Q -4 -40 -26 -48 Q -36 -66 -62 -58 Q -96 -48 -120 -8 Z" fill={`url(#${uid}-hair)`} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M -120 -8 Q -104 -48 -62 -58 Q -36 -66 -26 -48 Q -4 -40 8 -60 Q 30 -66 40 -46 Q 64 -42 70 -62 Q 104 -54 120 -8" stroke="#000" strokeWidth={6} fill="none" opacity={0.25} />
          <path d="M -70 -104 Q -10 -126 50 -112" stroke="#6a7389" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
          <path d="M -96 -60 Q -80 -92 -50 -104 M 64 -100 Q 92 -86 104 -56" stroke="#3a4152" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
          <path d="M -30 -92 Q 10 -104 50 -96" stroke="#6a7389" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** True profile head (facing +x): own silhouette, nose, lips, chin and jaw; not a squashed frontal head. */
export const HeadProfile: React.FC<{look: Look; e: Expression; uid: string}> = ({look, e, uid}) => {
  const f = look.sex === 'f';
  const eyeY = -10 - (e.lookY * 4);
  const open = Math.max(0.12, Math.min(1, e.open));
  const smile = e.smile;
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-pskin`} cx="0.45" cy="0.35" r="0.8">
          <stop offset="0" stopColor={look.skin[0]} />
          <stop offset="1" stopColor={look.skin[1]} />
        </radialGradient>
      </defs>
      {f && <path d="M -118 -18 C -150 70 -144 200 -110 252 Q -40 268 0 250 Q -10 180 -30 110 Z" fill={look.hair} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />}
      {/* skull and face silhouette */}
      <path d="M -104 -96 Q -12 -150 80 -94 Q 116 -66 116 -22 L 128 4 Q 120 14 116 22 Q 120 34 110 40 Q 114 50 102 56 Q 100 66 84 72 Q 80 100 60 112 Q 20 128 -40 112 Q -92 92 -112 40 Q -126 -22 -104 -96 Z" fill={`url(#${uid}-pskin)`} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
      {/* ear */}
      <ellipse cx={-38} cy={10} rx={10} ry={17} fill={look.skin[1]} stroke={OL} strokeWidth={3.5} />
      <path d="M -34 2 Q -42 10 -34 20" stroke={OL} strokeWidth={2} fill="none" opacity={0.5} strokeLinecap="round" />
      {/* blush and jaw shade */}
      <ellipse cx={46} cy={26} rx={20} ry={11} fill="#f29b92" opacity={0.15 + 0.35 * e.blush} />
      <path d="M -40 112 Q 20 128 60 112" stroke={look.skin[1]} strokeWidth={10} fill="none" opacity={0.35} />
      {/* brow, eye with lid and lash, nostril */}
      <path d={`M 40 ${-44 - e.brow * 6 + e.browTilt * 6} Q 64 ${-54 - e.brow * 8} 90 ${-40 - e.brow * 4 + e.browTilt * 4}`} stroke={look.hair} strokeWidth={f ? 6 : 9} fill="none" strokeLinecap="round" />
      {e.happy > 0.6 ? (
        <path d={`M 52 ${eyeY + 4} Q 62 ${eyeY - 10} 74 ${eyeY + 4}`} stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <ellipse cx={62} cy={eyeY} rx={10} ry={11 * open} fill={OL} />
          <circle cx={65} cy={eyeY - 4 * open} r={3} fill="#fff" />
          {open < 0.92 && <path d={`M 50 ${eyeY - 4} Q 62 ${eyeY - 14} 74 ${eyeY - 4}`} fill={look.skin[0]} stroke={OL} strokeWidth={5} />}
        </g>
      )}
      <path d="M 116 -20 Q 110 -8 112 0" stroke={look.skin[1]} strokeWidth={4} fill="none" opacity={0.7} />
      {/* lips: closed line with smile, or open shape */}
      {e.mouthO > 0.3 ? (
        <ellipse cx={104} cy={50} rx={6} ry={8 * e.mouthO} fill="#5b2226" stroke={OL} strokeWidth={3} />
      ) : (
        <path d={`M 98 50 Q 106 ${52 + smile * 3} 110 ${48 - smile * 2}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
      {/* hair cap: short, or long fringe for her */}
      {f ? (
        <path d="M -116 -4 Q -120 -120 -10 -140 Q 70 -146 104 -84 Q 80 -100 50 -92 Q 20 -76 -20 -88 Q -80 -76 -116 -4 Z" fill={look.hair} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
      ) : (
        <path d="M -118 -6 Q -128 -112 -30 -132 Q 60 -140 98 -88 Q 80 -102 56 -96 Q 26 -80 -10 -96 Q -62 -86 -118 -6 Z" fill={look.hair} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
      )}
      <path d="M -60 -104 Q -10 -126 50 -110" stroke={look.hairHi} strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />
    </g>
  );
};

const Torso: React.FC<{look: Look; uid: string}> = ({look, uid}) => {
  // torso box from y = -240 (top) to y = 0 (hips); width 200
  if (look.outfit === 'blouse') {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-cl`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fbefdc" />
            <stop offset="0.7" stopColor={PAL.cream} />
            <stop offset="1" stopColor="#d8bf9c" />
          </linearGradient>
        </defs>
        <path d="M -84 -200 Q -84 -244 -40 -244 L 40 -244 Q 84 -244 84 -200 L 88 -20 Q 88 6 60 6 L -60 6 Q -88 6 -88 -20 Z" fill={look.top ?? `url(#${uid}-cl)`} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
        <path d="M -30 -244 L 0 -200 L 30 -244" fill="#ead2b4" stroke={OL} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={0} cy={-214} r={6} fill={PAL.gold} stroke={OL} strokeWidth={2.5} />
        <path d="M -50 -150 Q -40 -100 -46 -50 M 46 -160 Q 36 -110 44 -60" stroke="#d6bb96" strokeWidth={4} fill="none" />
        <path d="M -86 -30 Q 0 -16 86 -30" stroke="#c9ad88" strokeWidth={5} fill="none" />
      </g>
    );
  }
  const elegant = look.outfit === 'elegant';
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-cl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={elegant ? '#2b2e37' : '#5b6478'} />
          <stop offset="0.65" stopColor={elegant ? '#17181d' : '#465064'} />
          <stop offset="1" stopColor={elegant ? '#0b0c0f' : '#343c4d'} />
        </linearGradient>
      </defs>
      <path d="M -92 -196 Q -92 -246 -42 -246 L 42 -246 Q 92 -246 92 -196 L 96 -18 Q 96 8 66 8 L -66 8 Q -96 8 -96 -18 Z" fill={`url(#${uid}-cl)`} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
      {elegant ? (
        <g>
          <path d="M -34 -246 L -8 -206 L -20 -250 Z M 34 -246 L 8 -206 L 20 -250 Z" fill="#33363f" stroke={OL} strokeWidth={4} />
          <path d="M 0 -206 L 0 6" stroke="#2f323b" strokeWidth={4} />
          {[-180, -140, -100, -60, -20].map((y) => (
            <circle key={y} cx={4} cy={y} r={3.5} fill="#5a5e6c" />
          ))}
          <path d="M -30 -244 Q 0 -186 30 -244" stroke={PAL.gold} strokeWidth={4} fill="none" />
          <path d="M -30 -244 Q 0 -186 30 -244" stroke="#fff4c8" strokeWidth={1.5} fill="none" strokeDasharray="3 5" opacity={0.7} />
          <path d="M -94 -8 L 94 -8" stroke="#08090b" strokeWidth={10} />
          <rect x={-10} y={-15} width={20} height={14} rx={3} fill="#b39252" stroke={OL} strokeWidth={2} />
          <path d="M 50 -200 Q 40 -120 56 -40" stroke="#3c404c" strokeWidth={4} fill="none" opacity={0.7} />
        </g>
      ) : (
        <g>
          {/* hoodie: collar, drawstrings, zip seam, kangaroo pocket, hem rib */}
          <path d="M -58 -246 Q 0 -206 58 -246" stroke={OL} strokeWidth={6} fill="#3b4457" />
          <path d="M -18 -222 L -20 -150 M 18 -222 L 20 -150" stroke="#f1eee7" strokeWidth={6} strokeLinecap="round" />
          <circle cx={-20} cy={-146} r={7} fill="#f1eee7" stroke={OL} strokeWidth={2.5} />
          <circle cx={20} cy={-146} r={7} fill="#f1eee7" stroke={OL} strokeWidth={2.5} />
          <path d="M 0 -214 L 0 -10" stroke="#e8e4dc" strokeWidth={4} opacity={0.75} />
          <path d="M -58 -96 Q 0 -110 58 -96 L 66 -30 L -66 -30 Z" fill="#3e4759" stroke={OL} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -94 -22 L 94 -22" stroke="#2b3243" strokeWidth={8} />
          <path d="M -62 -190 Q -54 -150 -64 -110" stroke="#36405a" strokeWidth={4} fill="none" opacity={0.8} />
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
  back?: boolean; // seen from behind: no face, hair covers the head
  hpOffset?: number; // headphones vertical offset (to animate putting them on)
  /** Scene light that lands on the character: side = screen side of the key light (-1 left, 1 right). */
  light?: {side: number; key: string; keyAmt: number; shade: string; shadeAmt: number};
  detail?: boolean; // detailed eyes for close-ups
  skirtSway?: number; // degrees, dress inertia
  view?: 'front' | 'profile'; // profile = true side head and narrower torso
  headScale?: number; // 1 = big-head style; ~0.78 = normal proportions
};

const THIGH = 128;
const SHIN = 124;
const UPPER = 92;
const FORE = 86;

export const Character: React.FC<CharProps> = ({look, pose, e, x, y, scale = 1, facing = 1, uid, prop = 'none', headphones, back, hpOffset = 0, light, detail, skirtSway = 0, view = 'front', headScale = 1}) => {
  const seated = !!pose.seated;
  const hipY = seated ? -142 : -(THIGH + SHIN + 12);
  const topY = hipY - 246;
  const headY = topY - HEAD_R * headScale + 22 - pose.breath * 2;
  const shoulderY = topY + 44;
  const elegant = look.outfit === 'elegant';
  const shoe = elegant ? '#0c0c0f' : look.sex === 'f' ? '#3b2a24' : '#f1eee7';
  const leg = (hx: number, a: [number, number]) => {
    const kx = hx + Math.sin(a[0] * R) * THIGH;
    const ky = hipY + Math.cos(a[0] * R) * THIGH;
    const ax = kx + Math.sin((a[0] + a[1]) * R) * SHIN;
    const ay = ky + Math.cos((a[0] + a[1]) * R) * SHIN;
    return (
      <g key={`l${hx}`}>
        <Stick pts={[[hx, hipY], [kx, ky], [ax, ay]]} w={11} />
        <ellipse cx={ax + 10} cy={ay + 2} rx={24} ry={12} fill={shoe} stroke={OL} strokeWidth={6} />
      </g>
    );
  };
  const arm = (sx: number, a: [number, number], front: boolean) => {
    const ex = sx + Math.sin(a[0] * R) * UPPER;
    const ey = shoulderY + Math.cos(a[0] * R) * UPPER;
    const hx = ex + Math.sin((a[0] + a[1]) * R) * FORE;
    const hy = ey + Math.cos((a[0] + a[1]) * R) * FORE;
    return (
      <g key={`a${sx}`}>
        <Stick pts={[[sx, shoulderY], [ex, ey], [hx, hy]]} w={10} />
        {elegant && front && (
          <g transform={`translate(${ex + (hx - ex) * 0.78} ${ey + (hy - ey) * 0.78}) rotate(${-(a[0] + a[1])})`}>
            <rect x={-11} y={-7} width={22} height={14} rx={4} fill={PAL.gold} stroke={OL} strokeWidth={3} />
            <circle cx={0} cy={0} r={4} fill="#fff6d8" />
          </g>
        )}
        <circle cx={hx} cy={hy} r={14} fill={OL} />
        {front && prop === 'phone' && (
          <g transform={`translate(${hx + 4} ${hy - 30}) rotate(-10)`}>
            <rect x={-16} y={-28} width={32} height={58} rx={7} fill="#0d0f14" stroke={OL} strokeWidth={4} />
            <rect x={-11} y={-22} width={22} height={44} rx={3} fill="#9cc2ff" />
          </g>
        )}
        {front && prop === 'coin' && <circle cx={hx + 2} cy={hy - 20} r={12} fill={PAL.gold} stroke={OL} strokeWidth={4} />}
        {front && prop === 'watch' && (
          <g transform={`translate(${hx} ${hy - 18})`}>
            <rect x={-6} y={-24} width={12} height={48} rx={4} fill={PAL.gold} stroke={OL} strokeWidth={3} />
            <circle r={13} fill="#fff6d8" stroke={PAL.gold} strokeWidth={5} />
            <path d="M 0 0 L 0 -7 M 0 0 L 5 2" stroke={OL} strokeWidth={2} />
          </g>
        )}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={seated ? 60 : 0} cy={8} rx={seated ? 140 : 90} ry={16} fill="#000" opacity={0.32} />
      <g transform={`rotate(${pose.lean} 0 ${hipY})`}>
        {look.sex === 'f' && (
          <g transform={`translate(0 ${headY}) scale(${headScale})`}>
            <path d="M -124 -20 C -150 80 -140 200 -112 250 Q -60 270 0 258 Q 60 270 112 250 C 140 200 150 80 124 -20 Z" fill={look.hair} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          </g>
        )}
        {arm(-80, pose.armB, false)}
      </g>
      {leg(-30, pose.legB)}
      {leg(30, pose.legF)}
      {look.top && look.outfit === 'blouse' && look.sex === 'f' && (
        <g transform={`translate(0 ${hipY}) rotate(${skirtSway} 0 0)`}>
          <path d="M -70 -26 Q -92 60 -104 120 Q 0 146 104 120 Q 92 60 70 -26 Q 0 -10 -70 -26 Z" fill={look.top} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          <path d="M -40 -4 Q -50 60 -64 110 M 40 -4 Q 50 60 64 110" stroke="#000" strokeWidth={3} fill="none" opacity={0.25} />
          <path d="M -104 120 Q 0 146 104 120" stroke="#7d3f2c" strokeWidth={6} fill="none" />
        </g>
      )}
      <g transform={`rotate(${pose.lean} 0 ${hipY})`}>
        <g transform={`translate(0 ${hipY}) scale(${view === 'profile' ? 0.7 : 1} ${1 + pose.breath * 0.012})`}>
          {light && (
            <g>
              <clipPath id={`${uid}-tc`}>
                <path d="M -92 -196 Q -92 -246 -42 -246 L 42 -246 Q 92 -246 92 -196 L 96 -18 Q 96 8 66 8 L -66 8 Q -96 8 -96 -18 Z" />
              </clipPath>
            </g>
          )}
          {back ? (
            <path d="M -92 -196 Q -92 -246 -42 -246 L 42 -246 Q 92 -246 92 -196 L 96 -18 Q 96 8 66 8 L -66 8 Q -96 8 -96 -18 Z" fill={look.top ?? (look.outfit === 'elegant' ? '#15161b' : '#465064')} stroke={OL} strokeWidth={LW} strokeLinejoin="round" />
          ) : (
            <Torso look={look} uid={uid} />
          )}
          {light && (
            <g clipPath={`url(#${uid}-tc)`}>
              <rect x={-100} y={-260} width={200} height={280} fill={`url(#${uid}-lg)`} style={{mixBlendMode: 'multiply'}} />
              <rect x={-100} y={-260} width={200} height={280} fill={`url(#${uid}-kg)`} opacity={0.7} style={{mixBlendMode: 'screen'}} />
            </g>
          )}
        </g>
        <g transform={`translate(0 ${headY}) rotate(${pose.headTilt} 0 ${100 * headScale}) scale(${headScale})`}>
          {back ? (
            <g>
              <circle r={HEAD_R} fill={look.hair} stroke={OL} strokeWidth={LW} />
              <path d="M -80 -70 Q 0 -112 80 -70" stroke={look.hairHi} strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
              <path d="M -50 40 Q 0 70 50 40" stroke={look.hairHi} strokeWidth={5} fill="none" opacity={0.4} />
            </g>
          ) : (
            view === 'profile' ? <HeadProfile look={look} e={e} uid={uid} /> : <Head look={look} e={e} turn={pose.headTurn} uid={uid} noBackHair detail={detail} />
          )}
          {light && (
            <g clipPath={`url(#${uid}-hc)`}>
              <defs>
                <linearGradient id={`${uid}-lg`} x1={light.side * facing > 0 ? '0' : '1'} y1="0" x2={light.side * facing > 0 ? '1' : '0'} y2="0">
                  <stop offset="0" stopColor={light.shade} stopOpacity={light.shadeAmt} />
                  <stop offset="0.55" stopColor={light.shade} stopOpacity={0} />
                </linearGradient>
                <linearGradient id={`${uid}-kg`} x1={light.side * facing > 0 ? '1' : '0'} y1="0" x2={light.side * facing > 0 ? '0' : '1'} y2="0">
                  <stop offset="0" stopColor={light.key} stopOpacity={light.keyAmt} />
                  <stop offset="0.4" stopColor={light.key} stopOpacity={0} />
                </linearGradient>
              </defs>
              <clipPath id={`${uid}-hc`}>
                <circle r={HEAD_R - 3} />
              </clipPath>
              <rect x={-HEAD_R} y={-HEAD_R} width={HEAD_R * 2} height={HEAD_R * 2} fill={`url(#${uid}-lg)`} style={{mixBlendMode: 'multiply'}} />
              <rect x={-HEAD_R} y={-HEAD_R} width={HEAD_R * 2} height={HEAD_R * 2} fill={`url(#${uid}-kg)`} style={{mixBlendMode: 'screen'}} />
            </g>
          )}
        </g>
        {arm(80, pose.armF, true)}
      </g>
    </g>
  );
};
