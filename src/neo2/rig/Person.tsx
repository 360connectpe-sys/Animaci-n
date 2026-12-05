import React from 'react';

/**
 * Neo Roneo V2 rig — FRONT VIEW ONLY.
 * There is no profile, back or three-quarter variant and the head geometry never turns:
 * direction is shown with the pupils, small head tilts, body shifts and the camera.
 * Origin = point between the feet on the ground (y up is negative). Units = px at scale 1.
 */

export const OL = '#1b1c28';
const R = Math.PI / 180;

/* ------------------------------------------------------------------ expressions */
export type Ex = {
  open: number; // upper lid 0 closed .. 1 open
  low: number; // lower lid raise (genuine smile / squint) 0..1
  lookX: number; // -1 .. 1 (screen left / right)
  lookY: number; // -1 up .. 1 down
  browY: number; // whole brow raise -1..1
  browIn: number; // inner ends up (sadness, worry) 0..1
  browAsym: number; // one brow up (doubt) -1..1
  curve: number; // mouth curve -1 sad .. 1 smile
  mouth: number; // mouth open 0..1
  teeth: number; // 0..1 upper teeth visible
  width: number; // mouth width multiplier
  asym: number; // lopsided mouth (doubt) -1..1
  blush: number;
  wet: number; // glassy eyes, no cartoon tears
};

const N: Ex = {open: 0.95, low: 0.05, lookX: 0, lookY: 0, browY: 0, browIn: 0, browAsym: 0, curve: 0.05, mouth: 0, teeth: 0, width: 1, asym: 0, blush: 0.25, wet: 0};
const ex = (o: Partial<Ex>): Ex => ({...N, ...o});

export const EX = {
  neutral: N,
  joy: ex({open: 0.78, low: 0.55, browY: 0.25, curve: 0.9, mouth: 0.32, teeth: 0.9, width: 1.15, blush: 0.6}),
  tender: ex({open: 0.72, low: 0.35, browY: 0.08, browIn: 0.18, curve: 0.5, blush: 0.75}),
  nostalgia: ex({open: 0.64, low: 0.2, lookY: -0.25, browIn: 0.4, curve: 0.12, blush: 0.3, wet: 0.2}),
  sad: ex({open: 0.62, low: 0.05, lookY: 0.55, browIn: 0.85, browY: -0.05, curve: -0.45, width: 0.9, blush: 0.15, wet: 0.45}),
  doubt: ex({open: 0.82, lookX: 0.5, lookY: 0.2, browIn: 0.25, browAsym: 0.6, curve: -0.12, asym: 0.55, width: 0.9, blush: 0.15}),
  surprise: ex({open: 1, low: 0, browY: 0.85, curve: 0, mouth: 0.28, width: 0.55, blush: 0.15}),
  lonely: ex({open: 0.52, lookY: 0.5, browIn: 0.55, curve: -0.22, width: 0.9, blush: 0.1, wet: 0.25}),
  vulnerable: ex({open: 0.7, lookY: 0.3, browIn: 1, browY: 0.05, curve: -0.3, mouth: 0.07, width: 0.85, blush: 0.35, wet: 0.7}),
  accept: ex({open: 0.62, low: 0.22, browIn: 0.3, curve: 0.28, blush: 0.25, wet: 0.15}),
  closed: ex({open: 0, low: 0.1, browIn: 0.3, curve: 0.1}),
};

export const mix = (a: Ex, b: Ex, k: number): Ex => {
  const o = {} as Ex;
  (Object.keys(a) as (keyof Ex)[]).forEach((key) => (o[key] = a[key] + (b[key] - a[key]) * k));
  return o;
};
export const look = (e: Ex, x: number, y?: number): Ex => ({...e, lookX: x, lookY: y ?? e.lookY});

/** Natural, irregular blinks (closedness 0..1) from a seed; deterministic. */
export const blinkAmt = (t: number, seed: number) => {
  let s = (seed * 9301 + 49297) % 233280;
  let at = 0.6 + (s / 233280) * 1.6;
  while (at < t + 0.3) {
    const d = t - at;
    if (d >= 0 && d < 0.17) return Math.sin((d / 0.17) * Math.PI);
    s = (s * 9301 + 49297) % 233280;
    at += 2.1 + (s / 233280) * 2.9;
  }
  return 0;
};

/* ------------------------------------------------------------------ looks */
export type Who = 'him' | 'her' | 'stranger';
type Look = {skin: string; skinD: string; hair: string; hairHi: string; top: string; topD: string; trim: string; skirt?: string; skirtD?: string; shoe: string; sole: string; long: boolean};
export const LOOKS: Record<Who, Look> = {
  him: {skin: '#f6dcc0', skinD: '#e2b896', hair: '#17171f', hairHi: '#4c5470', top: '#6f86ad', topD: '#4f6488', trim: '#f1e6d2', shoe: '#ecebe6', sole: '#9a9aa2', long: false},
  her: {skin: '#f9e3cc', skinD: '#e8c2a2', hair: '#24181a', hairHi: '#6e4a40', top: '#d5a38b', topD: '#b07f6a', trim: '#f1d5b5', skirt: '#9a4f3f', skirtD: '#713629', shoe: '#5a3424', sole: '#3a2016', long: true},
  stranger: {skin: '#efd2b6', skinD: '#d8ae8c', hair: '#3b2620', hairHi: '#7a5546', top: '#9385a6', topD: '#6e6284', trim: '#e9dcc8', skirt: '#3b3550', skirtD: '#2a2540', shoe: '#2b2733', sole: '#15131a', long: true},
};

/* ------------------------------------------------------------------ pose */
export type Hand = {x: number; y: number; bend?: 'out' | 'down' | 'up' | 'in'};
export type Pose = {
  lean: number; // deg, whole upper body around the hips
  tilt: number; // deg, head
  headX: number;
  nod: number; // px, head down
  breath: number; // -1..1
  shrug: number; // 0..1
  bob: number; // px, hips up (+) / down (-)
  liftL: number; // frontal step: foot lift 0..1
  liftR: number;
  stepL: number; // foot x offset
  stepR: number;
  handL: Hand; // body coordinates (origin = feet)
  handR: Hand;
  seated: boolean;
  seatH: number;
  hairSway: number; // -1..1 secondary motion
  skirtSway: number;
};
export const HIP = 250;
export const SHOULDER = HIP + 182; // shoulder line height above ground (standing)
export const restHand = (side: number, seated = false, seatH = 150): Hand => ({x: side * 84, y: -(seated ? seatH : HIP) - 182 + 196, bend: 'out'});
export const pose = (o: Partial<Pose> = {}): Pose => {
  const seated = o.seated ?? false;
  const seatH = o.seatH ?? 150;
  return {lean: 0, tilt: 0, headX: 0, nod: 0, breath: 0, shrug: 0, bob: 0, liftL: 0, liftR: 0, stepL: 0, stepR: 0, handL: restHand(-1, seated, seatH), handR: restHand(1, seated, seatH), seated, seatH, hairSway: 0, skirtSway: 0, ...o};
};
export const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const L = (p: number, q: number) => p + (q - p) * k;
  const H = (p: Hand, q: Hand): Hand => ({x: L(p.x, q.x), y: L(p.y, q.y), bend: k < 0.5 ? p.bend : q.bend});
  return {...a, lean: L(a.lean, b.lean), tilt: L(a.tilt, b.tilt), headX: L(a.headX, b.headX), nod: L(a.nod, b.nod), breath: L(a.breath, b.breath), shrug: L(a.shrug, b.shrug), bob: L(a.bob, b.bob), liftL: L(a.liftL, b.liftL), liftR: L(a.liftR, b.liftR), stepL: L(a.stepL, b.stepL), stepR: L(a.stepR, b.stepR), handL: H(a.handL, b.handL), handR: H(a.handR, b.handR), hairSway: L(a.hairSway, b.hairSway), skirtSway: L(a.skirtSway, b.skirtSway)};
};

/** Frontal walk cycle (toward the camera or a stylised lateral drift); phase in radians. */
export const walkCycle = (ph: number, amt = 1): Partial<Pose> => ({
  liftL: amt * Math.max(0, Math.sin(ph)) ** 1.4,
  liftR: amt * Math.max(0, -Math.sin(ph)) ** 1.4,
  bob: amt * (2 + 5 * Math.abs(Math.cos(ph))) - 4 * amt,
  lean: amt * 1.4 * Math.sin(ph),
  tilt: amt * -1.2 * Math.sin(ph),
  hairSway: amt * 0.35 * Math.sin(ph + 0.8),
  skirtSway: amt * 0.6 * Math.sin(ph + 0.6),
  handL: {x: -84 - 4 * amt * Math.sin(ph), y: -236 - 14 * amt * Math.max(0, -Math.sin(ph)), bend: 'out'},
  handR: {x: 84 - 4 * amt * Math.sin(ph), y: -236 - 14 * amt * Math.max(0, Math.sin(ph)), bend: 'out'},
});

/* ------------------------------------------------------------------ geometry */
const hipY = (p: Pose) => -(p.seated ? p.seatH : HIP) - p.bob;
const shoulderY = (p: Pose) => hipY(p) - 182 - 2 * p.breath - 12 * p.shrug;
const UA = 98;
const FA = 90;

type Pt = {x: number; y: number};
const rot = (pt: Pt, c: Pt, deg: number): Pt => {
  const a = deg * R;
  const dx = pt.x - c.x;
  const dy = pt.y - c.y;
  return {x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a)};
};

/** Two-bone IK in body space (before lean). */
const armIK = (side: number, p: Pose, h: Hand) => {
  const S = {x: side * 70, y: shoulderY(p) + 16};
  let tx = h.x;
  let ty = h.y;
  let dx = tx - S.x;
  let dy = ty - S.y;
  let d = Math.hypot(dx, dy);
  const max = UA + FA - 0.5;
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
  const dir = h.bend === 'down' ? {x: 0, y: 1} : h.bend === 'up' ? {x: 0, y: -1} : h.bend === 'in' ? {x: -side, y: 0} : {x: side, y: 0.35};
  const sc = (c: Pt) => c.x * dir.x + c.y * dir.y;
  const E = sc(c1) >= sc(c2) ? c1 : c2;
  return {S, E, H: {x: tx, y: ty}};
};

/** World position of a hand (applies lean, scale and position) — used for shared anchors. */
export const handWorld = (x: number, y: number, s: number, p: Pose, side: -1 | 1) => {
  const {H} = armIK(side, p, side < 0 ? p.handL : p.handR);
  const q = rot(H, {x: 0, y: hipY(p)}, p.lean);
  return {x: x + q.x * s, y: y + q.y * s};
};
/** Convert a world point into this character's body space (inverse of handWorld), for contact targets. */
export const toBody = (x: number, y: number, s: number, p: Pose, wx: number, wy: number): Pt => rot({x: (wx - x) / s, y: (wy - y) / s}, {x: 0, y: hipY(p)}, -p.lean);
/** Head centre in world space. */
export const headWorld = (x: number, y: number, s: number, p: Pose) => {
  const c = {x: p.headX, y: shoulderY(p) - 22 - 100 + p.nod};
  const q = rot(c, {x: 0, y: hipY(p)}, p.lean);
  return {x: x + q.x * s, y: y + q.y * s};
};

/* ------------------------------------------------------------------ face */
const EyeV: React.FC<{cx: number; side: number; e: Ex; blink: number; uid: string; L: Look; fem: boolean}> = ({cx, side, e, blink, uid, L, fem}) => {
  const cy = 8;
  const browUp = side * e.browAsym > 0 ? Math.abs(e.browAsym) : 0;
  const open = Math.max(0, Math.min(1, e.open * (1 - blink) + browUp * 0.08));
  const low = Math.min(0.9, e.low);
  const w = 19;
  const top = cy - 15 * open - 2;
  const bot = cy + 12 - 10 * low;
  const id = `${uid}-eye${side}`;
  const ix = cx + e.lookX * 8;
  const iy = cy + 2 + e.lookY * 5;
  if (open < 0.08) {
    return <path d={`M ${cx - w} ${cy + 2} Q ${cx} ${cy + 9 - low * 6} ${cx + w} ${cy + 2}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
  }
  const shape = `M ${cx - w} ${cy + 1} Q ${cx - 2} ${top - 8 * open} ${cx + w} ${cy + 1} Q ${cx + 2} ${bot + 4} ${cx - w} ${cy + 1} Z`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={shape} />
        </clipPath>
      </defs>
      <path d={shape} fill="#fbf7f2" />
      <g clipPath={`url(#${id})`}>
        <circle cx={ix} cy={iy} r={11.5} fill="#4a2c1d" />
        <circle cx={ix} cy={iy} r={11.5} fill="none" stroke="#24140c" strokeWidth={2.2} />
        <circle cx={ix} cy={iy + 1} r={6.5} fill="#120a06" />
        <circle cx={ix + 4} cy={iy - 4} r={3.2} fill="#fff" />
        <circle cx={ix - 3.5} cy={iy + 4} r={1.6} fill="#fff" opacity={0.7} />
        {e.wet > 0.05 && <path d={`M ${cx - w} ${bot - 1} Q ${cx} ${bot - 6} ${cx + w} ${bot - 1}`} stroke="#cfe6ff" strokeWidth={3} fill="none" opacity={0.55 * e.wet} />}
        {/* upper lid shadow */}
        <path d={`M ${cx - w - 2} ${cy - 18} L ${cx + w + 2} ${cy - 18} L ${cx + w + 2} ${cy + 1} Q ${cx} ${top - 8 * open + 6} ${cx - w - 2} ${cy + 1} Z`} fill="#000" opacity={0.08} />
      </g>
      {/* lash line (upper lid) */}
      <path d={`M ${cx - w - 1} ${cy + 2} Q ${cx - 2} ${top - 8 * open} ${cx + w + 1} ${cy + 1}`} stroke={OL} strokeWidth={4.2} fill="none" strokeLinecap="round" />
      {fem && <path d={`M ${cx + side * (w - 2)} ${cy - 1} l ${side * 7} -5`} stroke={OL} strokeWidth={3} strokeLinecap="round" />}
      {/* lower lid */}
      <path d={`M ${cx - w + 4} ${cy + 5} Q ${cx} ${bot + 4} ${cx + w - 4} ${cy + 5}`} stroke={L.skinD} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.9} />
      {/* crease */}
      <path d={`M ${cx - w + 2} ${top - 8 * open - 2} Q ${cx} ${top - 13 * open - 6} ${cx + w - 2} ${top - 8 * open - 2}`} stroke={L.skinD} strokeWidth={2} fill="none" opacity={0.6 * open} />
    </g>
  );
};

const Face: React.FC<{e: Ex; blink: number; uid: string; L: Look; fem: boolean}> = ({e, blink, uid, L, fem}) => {
  const browBase = -32 - e.browY * 9;
  const mw = 21 * e.width;
  const my = 60;
  const cl = -e.curve * 7 + e.asym * 4; // corners y (negative = up)
  const cr = -e.curve * 7 - e.asym * 4;
  const mid = e.curve * 7;
  return (
    <g>
      {/* blush */}
      <ellipse cx={-56} cy={38 - e.low * 5} rx={19} ry={10} fill="#ee8f86" opacity={0.08 + 0.32 * e.blush} />
      <ellipse cx={56} cy={38 - e.low * 5} rx={19} ry={10} fill="#ee8f86" opacity={0.08 + 0.32 * e.blush} />
      {/* brows */}
      {[-1, 1].map((s) => {
        const up = s * e.browAsym > 0 ? Math.abs(e.browAsym) * 8 : -Math.abs(e.browAsym) * 2;
        const inner = browBase - e.browIn * 10 - up;
        const outer = browBase + 2 + e.browIn * 3 - up;
        return <path key={s} d={`M ${s * 18} ${inner + 2} Q ${s * 36} ${Math.min(inner, outer) - 7} ${s * 58} ${outer + 4}`} stroke={L.hair} strokeWidth={fem ? 5 : 6.5} fill="none" strokeLinecap="round" />;
      })}
      <EyeV cx={-38} side={-1} e={e} blink={blink} uid={uid} L={L} fem={fem} />
      <EyeV cx={38} side={1} e={e} blink={blink} uid={uid} L={L} fem={fem} />
      {/* nose: small, centred */}
      <path d="M -3 26 Q 3 37 -4 41" stroke={L.skinD} strokeWidth={3} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={36} rx={6} ry={3} fill={L.skinD} opacity={0.35} />
      {/* mouth */}
      {e.mouth > 0.04 ? (
        <g>
          <path d={`M ${-mw} ${my + cl} Q 0 ${my + mid - 2} ${mw} ${my + cr} Q ${mw * 0.6} ${my + mid + 6 + e.mouth * 22} 0 ${my + mid + 7 + e.mouth * 24} Q ${-mw * 0.6} ${my + mid + 6 + e.mouth * 22} ${-mw} ${my + cl} Z`} fill="#5c2328" stroke={OL} strokeWidth={3.2} strokeLinejoin="round" />
          {e.teeth > 0.05 && <path d={`M ${-mw * 0.8} ${my + cl * 0.8 + 1} Q 0 ${my + mid} ${mw * 0.8} ${my + cr * 0.8 + 1} L ${mw * 0.66} ${my + mid + 6} Q 0 ${my + mid + 9} ${-mw * 0.66} ${my + mid + 6} Z`} fill="#fff" opacity={e.teeth} />}
          <path d={`M ${-mw * 0.4} ${my + mid + 4 + e.mouth * 20} Q 0 ${my + mid + e.mouth * 14} ${mw * 0.4} ${my + mid + 4 + e.mouth * 20}`} fill="#d9757a" opacity={0.75} />
        </g>
      ) : (
        <g>
          <path d={`M ${-mw} ${my + cl} Q 0 ${my + mid * 1.6} ${mw} ${my + cr}`} stroke={OL} strokeWidth={3.6} fill="none" strokeLinecap="round" />
          <path d={`M ${-mw * 0.45} ${my + 9 + mid * 0.6} Q 0 ${my + 12 + mid * 0.6} ${mw * 0.45} ${my + 9 + mid * 0.6}`} stroke={L.skinD} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

const HEAD = 'M 0 -104 C 60 -104 100 -64 100 -6 C 100 48 64 98 0 104 C -64 98 -100 48 -100 -6 C -100 -64 -60 -104 0 -104 Z';

/** Short male hair, fringe strands follow `sway`. */
const HairShort: React.FC<{L: Look; sway: number; uid: string}> = ({L, sway, uid}) => {
  const tips: [number, number][] = [[-92, -30], [-74, -46], [-54, -40], [-34, -56], [-12, -46], [10, -60], [32, -48], [52, -58], [72, -42], [90, -30]];
  let d = 'M -106 -2 C -114 -86 -56 -128 2 -128 C 66 -128 116 -88 106 -2 ';
  [...tips].reverse().forEach(([x, y], i) => {
    const sx = x + sway * (6 + Math.abs(y) * 0.08);
    const prev = i === 0 ? [106, -2] : tips[tips.length - i];
    d += `Q ${(prev[0] + sx) / 2 + 4} ${y - 30} ${sx} ${y} `;
  });
  d += 'Q -104 -24 -106 -2 Z';
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={L.hairHi} />
          <stop offset="0.45" stopColor={L.hair} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${uid}-hair)`} stroke={OL} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M -60 -104 Q 0 -124 56 -106" stroke={L.hairHi} strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d={`M -40 -86 Q ${-30 + sway * 4} -66 ${-34 + sway * 6} -52 M 18 -92 Q ${24 + sway * 4} -72 ${12 + sway * 6} -58 M 60 -84 Q ${70 + sway * 3} -66 ${62 + sway * 5} -50`} stroke="#000" strokeWidth={3} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* sideburns */}
      <path d="M -103 -4 L -98 28 L -92 -6 Z M 103 -4 L 98 28 L 92 -6 Z" fill={L.hair} />
    </g>
  );
};

/** Long hair: back mass (drawn behind the body) and front curtains. */
const HairLongBack: React.FC<{L: Look; sway: number}> = ({L, sway}) => {
  const w = sway * 14;
  return (
    <path
      d={`M -112 -40 C -134 60 -128 170 ${-104 + w} 250 Q ${-80 + w} 268 ${-58 + w} 252 Q ${-30 + w} 270 ${-4 + w} 254 Q ${28 + w} 270 ${54 + w} 252 Q ${80 + w} 268 ${104 + w} 250 C 128 170 134 60 112 -40 Z`}
      fill={L.hair}
      stroke={OL}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
  );
};
const HairLongFront: React.FC<{L: Look; sway: number; uid: string}> = ({L, sway, uid}) => {
  const w = sway * 10;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={L.hairHi} />
          <stop offset="0.5" stopColor={L.hair} />
        </linearGradient>
      </defs>
      {/* cap with side parting, fringe swept to the right */}
      <path d={`M -110 40 C -118 -70 -62 -130 6 -128 C 76 -126 120 -76 110 40 C 102 -10 92 -42 70 -60 C 40 -40 0 -46 -30 -70 C -36 -40 -60 -40 -84 -40 C -96 -20 -104 10 -110 40 Z`} fill={`url(#${uid}-hair)`} stroke={OL} strokeWidth={4.5} strokeLinejoin="round" />
      {/* face-framing curtains */}
      <path d={`M -110 30 C -114 80 ${-112 + w} 140 ${-100 + w} 176 Q ${-86 + w} 150 -84 100 C -84 60 -90 20 -96 -10 Z`} fill={L.hair} stroke={OL} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M 110 30 C 114 80 ${112 + w} 140 ${100 + w} 176 Q ${86 + w} 150 84 100 C 84 60 90 20 96 -10 Z`} fill={L.hair} stroke={OL} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -50 -108 Q 6 -126 60 -102" stroke={L.hairHi} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d={`M -30 -70 Q -14 -96 6 -118 M 70 -60 Q 54 -90 34 -112`} stroke="#000" strokeWidth={2.6} fill="none" opacity={0.3} />
    </g>
  );
};

/* ------------------------------------------------------------------ body parts */
const Stick: React.FC<{a: Pt; b: Pt; c: Pt; w?: number; color?: string}> = ({a, b, c, w = 7, color = OL}) => {
  const qx = b.x + (b.x - (a.x + c.x) / 2) * 0.5;
  const qy = b.y + (b.y - (a.y + c.y) / 2) * 0.5;
  return <path d={`M ${a.x} ${a.y} Q ${qx} ${qy} ${c.x} ${c.y}`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />;
};

const HandV: React.FC<{at: Pt; from: Pt; L: Look; open?: boolean}> = ({at, from, L, open}) => {
  const ang = (Math.atan2(at.y - from.y, at.x - from.x) * 180) / Math.PI - 90;
  return (
    <g transform={`translate(${at.x} ${at.y}) rotate(${ang})`}>
      <path d={open ? 'M -9 -4 Q -11 10 -6 16 Q 0 20 6 16 Q 11 10 9 -4 Q 0 -8 -9 -4 Z' : 'M -9 -4 Q -11 8 -5 13 Q 0 16 5 13 Q 11 8 9 -4 Q 0 -8 -9 -4 Z'} fill={L.skin} stroke={OL} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 8 0 Q 14 4 11 9" stroke={OL} strokeWidth={2.6} fill={L.skin} strokeLinecap="round" />
    </g>
  );
};

const Arm: React.FC<{side: -1 | 1; p: Pose; L: Look; who: Who}> = ({side, p, L, who}) => {
  const {S, E, H} = armIK(side, p, side < 0 ? p.handL : p.handR);
  const k = 0.3;
  const sl = {x: S.x + (E.x - S.x) * k, y: S.y + (E.y - S.y) * k};
  const sleeve = who === 'him' ? 24 : 22;
  return (
    <g>
      <Stick a={S} b={E} c={H} />
      {/* sleeve cap on the upper arm */}
      <path d={`M ${S.x} ${S.y} L ${sl.x} ${sl.y}`} stroke={OL} strokeWidth={sleeve + 7} strokeLinecap="round" />
      <path d={`M ${S.x} ${S.y} L ${sl.x} ${sl.y}`} stroke={L.top} strokeWidth={sleeve} strokeLinecap="round" />
      {who === 'him' && <path d={`M ${sl.x - 10} ${sl.y + 2} L ${sl.x + 10} ${sl.y + 2}`} stroke={L.topD} strokeWidth={3} opacity={0.6} transform={`rotate(${(Math.atan2(E.y - S.y, E.x - S.x) * 180) / Math.PI - 90} ${sl.x} ${sl.y})`} />}
      <HandV at={H} from={E} L={L} />
    </g>
  );
};

const Leg: React.FC<{side: -1 | 1; p: Pose; L: Look}> = ({side, p, L}) => {
  const lift = side < 0 ? p.liftL : p.liftR;
  const step = side < 0 ? p.stepL : p.stepR;
  const hy = hipY(p);
  const H = {x: side * 26, y: hy};
  let K: Pt;
  let F: Pt;
  if (p.seated) {
    K = {x: side * 50 + step * 0.5, y: hy + 26};
    F = {x: side * 38 + step, y: -lift * 20};
  } else {
    F = {x: side * 32 + step + side * 4 * lift, y: -46 * lift};
    K = {x: (H.x + F.x) / 2 + side * (3 + 9 * lift), y: (H.y + F.y) / 2 - 14 * lift};
  }
  const sc = (p.seated ? 1.12 : 1) + 0.08 * lift;
  return (
    <g>
      <Stick a={H} b={K} c={F} w={7.5} />
      {p.seated && <circle cx={K.x} cy={K.y} r={6.5} fill={OL} />}
      <g transform={`translate(${F.x} ${F.y}) scale(${sc})`}>
        <path d="M -19 -2 Q -21 -17 -2 -19 Q 19 -18 19 -3 Q 19 6 0 6 Q -19 6 -19 -2 Z" fill={L.shoe} stroke={OL} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M -18 1 Q 0 7 18 1" stroke={L.sole} strokeWidth={4} fill="none" />
        {L.long ? <path d="M -12 -12 Q 0 -6 12 -12" stroke={OL} strokeWidth={2.4} fill="none" /> : <path d="M -6 -15 L 6 -15 M -7 -10 L 7 -10" stroke="#b9b8b2" strokeWidth={2.2} />}
      </g>
    </g>
  );
};

const TORSO_HIM = 'M -64 -182 Q -80 -182 -80 -160 L -78 -30 Q -78 -6 -60 -2 L 60 -2 Q 78 -6 78 -30 L 80 -160 Q 80 -182 64 -182 Q 30 -190 0 -190 Q -30 -190 -64 -182 Z';
const TORSO_HER = 'M -60 -182 Q -76 -182 -76 -160 L -66 -40 Q -64 -26 -50 -24 L 50 -24 Q 64 -26 66 -40 L 76 -160 Q 76 -182 60 -182 Q 30 -190 0 -190 Q -30 -190 -60 -182 Z';

const TorsoHim: React.FC<{L: Look; uid: string}> = ({L, uid}) => (
  <g>
    <defs>
      <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={L.top} />
        <stop offset="1" stopColor={L.topD} />
      </linearGradient>
    </defs>
    {/* knit sweater with soft shoulders */}
    <path d="M -64 -182 Q -80 -182 -80 -160 L -78 -30 Q -78 -6 -60 -2 L 60 -2 Q 78 -6 78 -30 L 80 -160 Q 80 -182 64 -182 Q 30 -190 0 -190 Q -30 -190 -64 -182 Z" fill={`url(#${uid}-top)`} stroke={OL} strokeWidth={4.5} strokeLinejoin="round" />
    {/* shirt collar peeking out */}
    <path d="M -26 -188 L 0 -164 L 26 -188 Q 0 -178 -26 -188 Z" fill={L.trim} stroke={OL} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -30 -190 Q 0 -174 30 -190" stroke={L.topD} strokeWidth={7} fill="none" />
    {/* ribbed hem and cable knit */}
    <path d="M -77 -26 Q 0 -18 77 -26" stroke={L.topD} strokeWidth={3} fill="none" />
    {Array.from({length: 13}).map((_, i) => (
      <path key={i} d={`M ${-66 + i * 11} -22 L ${-66 + i * 11} -4`} stroke={L.topD} strokeWidth={2} opacity={0.7} />
    ))}
    <path d="M -22 -150 Q -28 -110 -22 -70 Q -16 -50 -22 -34 M 22 -150 Q 28 -110 22 -70 Q 16 -50 22 -34" stroke={L.topD} strokeWidth={2.6} fill="none" opacity={0.55} />
    <path d="M -58 -120 Q -50 -90 -56 -60 M 58 -130 Q 50 -96 56 -66" stroke="#9fb2d2" strokeWidth={2.4} fill="none" opacity={0.45} />
  </g>
);

const TorsoHer: React.FC<{L: Look; uid: string; p: Pose}> = ({L, uid, p}) => {
  const w = p.skirtSway * 12;
  const seated = p.seated;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={L.top} />
          <stop offset="1" stopColor={L.topD} />
        </linearGradient>
        <linearGradient id={`${uid}-sk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={L.skirt} />
          <stop offset="1" stopColor={L.skirtD} />
        </linearGradient>
      </defs>
      {/* skirt (A-line, drapes over the knees when seated) */}
      {seated ? (
        <path d={`M -60 -30 Q -98 0 -100 44 Q -50 56 0 50 Q 50 56 100 44 Q 98 0 60 -30 Z`} fill={`url(#${uid}-sk)`} stroke={OL} strokeWidth={4.5} strokeLinejoin="round" />
      ) : (
        <path d={`M -58 -34 Q -80 30 ${-96 + w} 118 Q ${-48 + w} 130 ${0 + w} 124 Q ${48 + w} 130 ${96 + w} 118 Q 80 30 58 -34 Z`} fill={`url(#${uid}-sk)`} stroke={OL} strokeWidth={4.5} strokeLinejoin="round" />
      )}
      {!seated && <path d={`M -30 -20 Q -40 50 ${-46 + w * 0.8} 120 M 10 -18 Q 12 50 ${14 + w * 0.9} 124 M 44 -22 Q 56 40 ${62 + w} 120`} stroke={L.skirtD} strokeWidth={2.6} fill="none" opacity={0.8} />}
      {/* blouse */}
      <path d="M -60 -182 Q -76 -182 -76 -160 L -66 -40 Q -64 -26 -50 -24 L 50 -24 Q 64 -26 66 -40 L 76 -160 Q 76 -182 60 -182 Q 30 -190 0 -190 Q -30 -190 -60 -182 Z" fill={`url(#${uid}-top)`} stroke={OL} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M -24 -188 L 0 -150 L 24 -188" fill={L.skin} stroke={OL} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M -28 -190 L -6 -146 M 28 -190 L 6 -146" stroke={L.trim} strokeWidth={4} opacity={0.8} />
      {[-130, -100, -70].map((y) => (
        <circle key={y} cx={0} cy={y} r={3.4} fill={L.trim} stroke={OL} strokeWidth={1.6} />
      ))}
      <path d="M -64 -38 Q 0 -30 64 -38" stroke={L.skirtD} strokeWidth={7} fill="none" />
      <path d="M -50 -140 Q -44 -100 -50 -60 M 50 -140 Q 44 -100 50 -60" stroke={L.topD} strokeWidth={2.4} fill="none" opacity={0.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ character */
export type Light = {key: string; side: -1 | 1; amt: number; shade: string; shadeAmt: number};
export const LIGHT_NEUTRAL: Light = {key: '#ffffff', side: 1, amt: 0, shade: '#101321', shadeAmt: 0.25};

export const Person: React.FC<{
  who: Who;
  x: number;
  y: number;
  s?: number;
  p: Pose;
  e: Ex;
  t: number;
  uid: string;
  blinkSeed?: number;
  light?: Light;
  only?: 'armL' | 'armR';
  skip?: ('armL' | 'armR')[];
  shadow?: boolean;
  noLegs?: boolean;
}> = ({who, x, y, s = 1, p, e, t, uid, blinkSeed = 1, light = LIGHT_NEUTRAL, only, skip = [], shadow = true, noLegs}) => {
  const L = LOOKS[who];
  const fem = who !== 'him';
  const hy = hipY(p);
  const sy = shoulderY(p);
  const headC = {x: p.headX, y: sy - 22 - 100 + p.nod};
  const sway = p.hairSway + 0.12 * Math.sin(t * 1.7 + blinkSeed);
  const bl = blinkAmt(t, blinkSeed);
  const lean = `rotate(${p.lean} 0 ${hy})`;
  const gx = light.side > 0 ? ['0', '1'] : ['1', '0'];
  const shadeGrad = (
    <linearGradient id={`${uid}-lt`} x1={gx[1]} y1="0" x2={gx[0]} y2="0">
      <stop offset="0" stopColor={light.shade} stopOpacity={light.shadeAmt} />
      <stop offset="0.55" stopColor={light.shade} stopOpacity={0} />
      <stop offset="0.75" stopColor={light.key} stopOpacity={0} />
      <stop offset="1" stopColor={light.key} stopOpacity={light.amt} />
    </linearGradient>
  );
  if (only) {
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g transform={lean}>
          <Arm side={only === 'armL' ? -1 : 1} p={p} L={L} who={who} />
        </g>
      </g>
    );
  }
  const torsoY = sy + 182 + 2 * p.breath + 12 * p.shrug; // = hip
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>{shadeGrad}</defs>
      {shadow && !p.seated && <ellipse cx={0} cy={4} rx={86} ry={14} fill="#000" opacity={0.28} />}
      {shadow && p.seated && <ellipse cx={0} cy={hy + 6} rx={96} ry={12} fill="#000" opacity={0.3} />}
      {shadow && p.seated && <ellipse cx={0} cy={6} rx={80} ry={12} fill="#000" opacity={0.25} />}
      <g transform={lean}>
        {L.long && (
          <g transform={`translate(${headC.x} ${headC.y}) rotate(${p.tilt * 0.6} 0 100)`}>
            <HairLongBack L={L} sway={sway} />
          </g>
        )}
      </g>
      {!noLegs && (
        <g>
          <Leg side={-1} p={p} L={L} />
          <Leg side={1} p={p} L={L} />
        </g>
      )}
      <g transform={lean}>
        {/* neck */}
        <path d={`M -14 ${sy - 30} L -14 ${sy + 4} L 14 ${sy + 4} L 14 ${sy - 30} Z`} fill={L.skinD} stroke={OL} strokeWidth={3.5} />
        <g transform={`translate(0 ${torsoY}) scale(1 ${1 + 0.012 * p.breath + 0.064 * p.shrug})`}>
          {who === 'him' ? <TorsoHim L={L} uid={uid} /> : <TorsoHer L={L} uid={uid} p={p} />}
          <path d={who === 'him' ? TORSO_HIM : TORSO_HER} fill={`url(#${uid}-lt)`} opacity={0.9} />
        </g>
        {!skip.includes('armL') && <Arm side={-1} p={p} L={L} who={who} />}
        {!skip.includes('armR') && <Arm side={1} p={p} L={L} who={who} />}
        <g transform={`translate(${headC.x} ${headC.y}) rotate(${p.tilt} 0 100)`}>
          {!L.long && (
            <g>
              <ellipse cx={-99} cy={18} rx={11} ry={16} fill={L.skinD} stroke={OL} strokeWidth={3} />
              <ellipse cx={99} cy={18} rx={11} ry={16} fill={L.skinD} stroke={OL} strokeWidth={3} />
            </g>
          )}
          <defs>
            <radialGradient id={`${uid}-skin`} cx="0.45" cy="0.38" r="0.75">
              <stop offset="0" stopColor={L.skin} />
              <stop offset="0.78" stopColor={L.skin} />
              <stop offset="1" stopColor={L.skinD} />
            </radialGradient>
          </defs>
          <path d={HEAD} fill={`url(#${uid}-skin)`} stroke={OL} strokeWidth={4.5} />
          <path d={HEAD} fill={`url(#${uid}-lt)`} opacity={0.85} />
          <Face e={e} blink={bl} uid={uid} L={L} fem={fem} />
          {L.long ? <HairLongFront L={L} sway={sway} uid={uid} /> : <HairShort L={L} sway={sway} uid={uid} />}
        </g>
      </g>
    </g>
  );
};
