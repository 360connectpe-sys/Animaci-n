import React from 'react';

/**
 * «Compartir» character base: big round head, thick uniform outline, capsule hoodie with cords,
 * thin rounded stick limbs. Faces are FRONTAL only (gaze = pupils + slight tilt); `back` is a clean
 * rear view used only in the final scene. Origin = between the feet on the ground.
 */
export const INK = '#0E0E16';
const LW = 9;
const R = Math.PI / 180;

export type Expression = 'calm' | 'happy' | 'neutral' | 'smile' | 'sleepy' | 'tender' | 'thoughtful';
export type Facing = 'front' | 'left' | 'right' | 'up';

export type Look = {
  skin: string;
  skinShade: string;
  hoodie: string;
  hoodieShade: string;
  cord: string;
  beanie?: string;
  hair?: string;
};
export const LOOK_HIM: Look = {skin: '#FFE6C7', skinShade: '#F0C9A0', hoodie: '#3A3F4B', hoodieShade: '#2A2E38', cord: '#FFFFFF', beanie: '#141624'};
export const LOOK_HER: Look = {skin: '#FFE6C7', skinShade: '#F0C9A0', hoodie: '#B85D4B', hoodieShade: '#8E4436', cord: '#E5D3B3', hair: '#2A1A17'};

export type Hand = {x: number; y: number};
export type ToonPose = {
  seated?: boolean;
  seatH?: number;
  liftL?: number; // frontal step 0..1
  liftR?: number;
  bob?: number;
  lean?: number; // deg
  tilt?: number; // head deg
  headX?: number;
  handL?: Hand; // body coordinates
  handR?: Hand;
};

const HIP = 230;
const UA = 92;
const FA = 86;
export const HEAD_R = 125;

const hipY = (p: ToonPose) => -(p.seated ? p.seatH ?? 150 : HIP) - (p.bob ?? 0);
const shoulderY = (p: ToonPose, breath: number) => hipY(p) - 214 - breath * 2.5;
export const restHands = (p: ToonPose): {handL: Hand; handR: Hand} => {
  const sy = shoulderY(p, 0);
  return {handL: {x: -96, y: sy + 170}, handR: {x: 96, y: sy + 170}};
};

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

/** World position of a hand (for shared anchors such as holding hands). */
export const handWorld = (x: number, y: number, s: number, p: ToonPose, side: -1 | 1, breath = 0) => {
  const hands = {...restHands(p), ...p};
  const S = {x: side * 74, y: shoulderY(p, breath) + 18};
  const {H} = ik(S, side < 0 ? hands.handL! : hands.handR!, side);
  const a = (p.lean ?? 0) * R;
  const cy = hipY(p);
  const q = {x: H.x * Math.cos(a) - (H.y - cy) * Math.sin(a), y: cy + H.x * Math.sin(a) + (H.y - cy) * Math.cos(a)};
  return {x: x + q.x * s, y: y + q.y * s};
};
export const toBody = (x: number, y: number, s: number, p: ToonPose, wx: number, wy: number): Hand => {
  const a = -(p.lean ?? 0) * R;
  const cy = hipY(p);
  const bx = (wx - x) / s;
  const by = (wy - y) / s;
  return {x: bx * Math.cos(a) - (by - cy) * Math.sin(a), y: cy + bx * Math.sin(a) + (by - cy) * Math.cos(a)};
};
export const headCenter = (x: number, y: number, s: number, p: ToonPose) => ({x: x + (p.headX ?? 0) * s, y: y + (shoulderY(p, 0) - HEAD_R + 6) * s});

/** Blink closedness from a seed: one natural blink every 3–4 s. */
export const blink = (t: number, seed: number) => {
  const per = 3.2 + (seed % 5) * 0.17;
  const d = (t + seed * 0.71) % per;
  return d < 0.16 ? Math.sin((d / 0.16) * Math.PI) : 0;
};

/* ------------------------------------------------------------------ face */
const Face: React.FC<{expr: Expression; gx: number; gy: number; closed: number}> = ({expr, gx, gy, closed}) => {
  const ex = 42;
  const ey = -6;
  const arcs = expr === 'calm' || expr === 'happy' || expr === 'tender';
  const eyes = arcs
    ? [-1, 1].map((s) => <path key={s} d={`M ${s * ex - 19} ${ey + 6} Q ${s * ex} ${ey - 16} ${s * ex + 19} ${ey + 6}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />)
    : [-1, 1].map((s) => {
        const sleepy = expr === 'sleepy';
        const c = Math.max(closed, sleepy ? 0.55 : 0);
        const px = s * ex + gx * 9;
        const py = ey + gy * 7;
        if (c > 0.85) return <path key={s} d={`M ${s * ex - 15} ${ey + 2} Q ${s * ex} ${ey + 9} ${s * ex + 15} ${ey + 2}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
        return (
          <g key={s}>
            <ellipse cx={px} cy={py} rx={11} ry={13 * (1 - c)} fill={INK} />
            {c < 0.4 && <circle cx={px + 4} cy={py - 5} r={3.4} fill="#fff" />}
            {sleepy && <path d={`M ${s * ex - 17} ${ey - 3} L ${s * ex + 17} ${ey - 3}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
          </g>
        );
      });
  const mouth =
    expr === 'happy' ? (
      <g>
        <path d="M -34 34 Q 0 36 34 34 Q 30 70 0 72 Q -30 70 -34 34 Z" fill="#3B1A1D" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -28 38 Q 0 41 28 38 L 25 48 Q 0 51 -25 48 Z" fill="#fff" />
      </g>
    ) : expr === 'calm' || expr === 'tender' || expr === 'smile' ? (
      <path d="M -24 40 Q 0 60 24 40" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
    ) : expr === 'sleepy' ? (
      <path d="M -14 48 Q 0 54 14 48" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />
    ) : expr === 'thoughtful' ? (
      <path d="M -16 48 Q 2 44 18 50" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />
    ) : (
      <path d="M -18 46 Q 0 52 18 46" stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" />
    );
  const blush = expr === 'tender' || expr === 'happy' ? 0.55 : expr === 'calm' || expr === 'smile' ? 0.35 : 0.18;
  return (
    <g>
      <ellipse cx={-64} cy={26} rx={20} ry={11} fill="#F29B92" opacity={blush} />
      <ellipse cx={64} cy={26} rx={20} ry={11} fill="#F29B92" opacity={blush} />
      {eyes}
      {mouth}
    </g>
  );
};

const Beanie: React.FC<{color: string; back?: boolean}> = ({color, back}) => (
  <g>
    <path d={`M -122 -30 Q -126 -136 0 -140 Q 126 -136 122 -30 Q 64 -52 0 -52 Q -64 -52 -122 -30 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M -128 -30 Q 0 -66 128 -30 L 124 -2 Q 0 -36 -124 -2 Z" fill="#1E2134" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    {[-90, -54, -18, 18, 54, 90].map((x) => (
      <path key={x} d={`M ${x} ${-40 + Math.abs(x) * 0.05} L ${x} ${-14 + Math.abs(x) * 0.1}`} stroke="#2C3048" strokeWidth={4} />
    ))}
    {!back && <path d="M -64 -110 Q 0 -126 60 -112" stroke="#2C3048" strokeWidth={6} fill="none" strokeLinecap="round" />}
    <circle cx={0} cy={-150} r={28} fill="#FFFFFF" stroke={INK} strokeWidth={LW} />
  </g>
);

const HairBack: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <path d={`M -128 -10 C -150 70 -146 150 ${-118 + sway} 196 Q -70 214 0 204 Q 70 214 ${118 + sway} 196 C 146 150 150 70 128 -10 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
);
const HairFront: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <g>
    <path d={`M -130 30 Q -138 -104 -20 -132 Q 90 -146 128 -60 Q 138 -10 130 30 Q 110 -40 60 -58 Q 20 -40 -10 -70 Q -40 -40 -80 -52 Q -114 -30 -130 30 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d={`M -128 20 Q -134 90 ${-112 + sway} 150 Q -100 110 -100 40 Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M 128 20 Q 134 90 ${112 + sway} 150 Q 100 110 100 40 Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -60 -110 Q 0 -128 60 -110" stroke="#5A3A32" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

const HairBackView: React.FC<{color: string; sway: number}> = ({color, sway}) => (
  <path d={`M -128 -10 Q -140 -130 0 -136 Q 140 -130 128 -10 C 146 70 142 150 ${116 + sway} 196 Q 0 214 ${-116 + sway} 196 C -142 150 -146 70 -128 -10 Z`} fill={color} stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
);

/* ------------------------------------------------------------------ character */
export type ToonProps = {
  look: Look;
  x: number;
  y: number;
  s?: number;
  t: number;
  seed?: number;
  expression?: Expression;
  facing?: Facing;
  pose?: ToonPose;
  back?: boolean;
  cup?: boolean; // holding a steaming cup with both hands
  warmLight?: number; // 0..1 warm rim from screen right
  lightSide?: -1 | 1;
  shadow?: boolean;
  closeEyes?: number; // 0..1 extra lid closing (slow blink, sleepiness)
  hideLegs?: boolean;
};

export const Toon: React.FC<ToonProps> = ({look, x, y, s = 1, t, seed = 1, expression = 'neutral', facing = 'front', pose = {}, back, cup, warmLight = 0, lightSide = 1, shadow = true, closeEyes = 0, hideLegs = false}) => {
  const breath = Math.sin(t * 1.6 + seed);
  const p: ToonPose = {...pose};
  const hy = hipY(p);
  const sy = shoulderY(p, breath);
  const hands = {...restHands(p), ...(cup ? {handL: {x: -34, y: sy + 120}, handR: {x: 34, y: sy + 120}} : {}), ...(pose.handL ? {handL: pose.handL} : {}), ...(pose.handR ? {handR: pose.handR} : {})};
  const gx = facing === 'left' ? -1 : facing === 'right' ? 1 : 0;
  const gy = facing === 'up' ? -1 : 0;
  const tilt = (p.tilt ?? 0) + Math.sin(t * 0.7 + seed) * 1.5 + gx * 2;
  const headY = sy - HEAD_R + 6;
  const closed = Math.min(1, blink(t, seed) + closeEyes);
  const sway = Math.sin(t * 1.3 + seed) * 4;
  const lean = p.lean ?? 0;
  const uid = `tn${seed}-${Math.round(x)}`;
  const legs = [-1, 1].map((side) => {
    const lift = side < 0 ? p.liftL ?? 0 : p.liftR ?? 0;
    const H = {x: side * 34, y: hy};
    let K;
    let F;
    if (p.seated) {
      K = {x: side * 54, y: hy + 24};
      F = {x: side * 44, y: 0};
    } else {
      F = {x: side * 40 + side * 4 * lift, y: -42 * lift};
      K = {x: (H.x + F.x) / 2 + side * (4 + 8 * lift), y: (H.y + F.y) / 2 - 12 * lift};
    }
    return (
      <g key={side}>
        <path d={`M ${H.x} ${H.y} Q ${K.x + (K.x - (H.x + F.x) / 2) * 0.5} ${K.y} ${F.x} ${F.y}`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" />
        {p.seated && <circle cx={K.x} cy={K.y} r={7} fill={INK} />}
        <ellipse cx={F.x + side * 4} cy={F.y - 2} rx={18 * (1 + 0.06 * lift)} ry={10} fill={INK} />
      </g>
    );
  });
  const arm = (side: -1 | 1) => {
    const S = {x: side * 74, y: sy + 18};
    const {E, H} = ik(S, side < 0 ? hands.handL : hands.handR, side);
    return (
      <g key={side}>
        <path d={`M ${S.x} ${S.y} Q ${E.x + (E.x - (S.x + H.x) / 2) * 0.4} ${E.y + (E.y - (S.y + H.y) / 2) * 0.4} ${H.x} ${H.y}`} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
        <circle cx={H.x} cy={H.y} r={11} fill={INK} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${uid}-head`}>
          <circle r={HEAD_R} />
        </clipPath>
        <clipPath id={`${uid}-body`}>
          <rect x={-90} y={sy - 6} width={180} height={hy - sy + 30} rx={74} />
        </clipPath>
        <linearGradient id={`${uid}-warm`} x1={lightSide > 0 ? '0' : '1'} y1="0" x2={lightSide > 0 ? '1' : '0'} y2="0">
          <stop offset="0.55" stopColor="#FFB45E" stopOpacity={0} />
          <stop offset="1" stopColor="#FFB45E" stopOpacity={0.45 * warmLight} />
        </linearGradient>
      </defs>
      {shadow && <ellipse cx={0} cy={4} rx={p.seated ? 110 : 96} ry={15} fill="#000" opacity={0.28} />}
      {!hideLegs && legs}
      <g transform={`rotate(${lean} 0 ${hy})`}>
        {look.hair && !back && (
          <g transform={`translate(${p.headX ?? 0} ${headY}) rotate(${tilt * 0.6} 0 ${HEAD_R})`}>
            <HairBack color={look.hair} sway={sway} />
          </g>
        )}
        {back && arm(-1)}
        {back && arm(1)}
        {/* hoodie capsule */}
        <g transform={`translate(0 ${hy}) scale(1 ${1 + breath * 0.012}) translate(0 ${-hy})`}>
          <rect x={-90} y={sy - 6} width={180} height={hy - sy + 30} rx={74} fill={look.hoodie} stroke={INK} strokeWidth={LW} />
          <g clipPath={`url(#${uid}-body)`}>
            <rect x={-90} y={hy - 30} width={180} height={60} fill={look.hoodieShade} opacity={0.6} />
            <rect x={lightSide > 0 ? 40 : -90} y={sy - 6} width={50} height={hy - sy + 30} fill={lightSide > 0 ? '#ffffff' : '#000'} opacity={0.06} />
            <rect x={-90} y={sy - 6} width={180} height={hy - sy + 30} fill={`url(#${uid}-warm)`} />
          </g>
          {!back ? (
            <g>
              <path d={`M -54 ${hy - 72} Q 0 ${hy - 88} 54 ${hy - 72} L 46 ${hy - 20} L -46 ${hy - 20} Z`} fill="none" stroke={look.hoodieShade} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M -56 ${sy + 4} Q 0 ${sy + 40} 56 ${sy + 4}`} fill={look.hoodieShade} stroke={INK} strokeWidth={7} />
              {[-16, 16].map((cx) => (
                <g key={cx}>
                  <path d={`M ${cx} ${sy + 22} L ${cx + Math.sin(t * 1.2 + cx) * 2} ${sy + 96}`} stroke={look.cord} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={cx + Math.sin(t * 1.2 + cx) * 2} cy={sy + 102} r={7} fill={look.cord} stroke={INK} strokeWidth={3} />
                </g>
              ))}
            </g>
          ) : (
            <path d={`M -70 ${sy + 4} Q -80 ${sy + 80} 0 ${sy + 96} Q 80 ${sy + 80} 70 ${sy + 4}`} fill={look.hoodieShade} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          )}
        </g>
        {cup && !back && (
          <g transform={`translate(0 ${sy + 104})`}>
            {[0, 1, 2].map((i) => {
              const k = ((t * 0.45 + i / 3) % 1);
              return <path key={i} d={`M ${-12 + i * 12} ${-40 - k * 90} q ${10 * Math.sin(t * 2 + i)} -14 0 -28 q ${-10 * Math.sin(t * 2 + i)} -14 0 -28`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55 * Math.sin(k * Math.PI)} />;
            })}
            <path d="M 32 -26 Q 58 -26 56 -4 Q 54 14 30 12" stroke={INK} strokeWidth={8} fill="none" />
            <rect x={-38} y={-40} width={74} height={66} rx={14} fill="#F4EBDD" stroke={INK} strokeWidth={LW} />
            <rect x={-38} y={-40} width={74} height={14} rx={7} fill="#C79A6B" opacity={0.6} />
          </g>
        )}
        {!back && arm(-1)}
        {!back && arm(1)}
        {/* head */}
        <g transform={`translate(${p.headX ?? 0} ${headY}) rotate(${tilt} 0 ${HEAD_R})`}>
          {back && look.hair ? (
            <HairBackView color={look.hair} sway={sway} />
          ) : (
            <g>
              <circle r={HEAD_R} fill={look.skin} stroke={INK} strokeWidth={LW} />
              <g clipPath={`url(#${uid}-head)`}>
                <circle cx={lightSide > 0 ? -40 : 40} cy={34} r={HEAD_R} fill={look.skinShade} opacity={0.35} />
                <circle cx={lightSide > 0 ? -14 : 14} cy={-6} r={HEAD_R} fill={look.skin} />
                <circle cx={lightSide * 90} cy={0} r={HEAD_R} fill="#FFB45E" opacity={0.18 * warmLight} />
              </g>
              <circle r={HEAD_R} fill="none" stroke={INK} strokeWidth={LW} />
              {!back && <Face expr={expression} gx={gx} gy={gy} closed={closed} />}
              {look.hair && <HairFront color={look.hair} sway={sway} />}
            </g>
          )}
          {look.beanie && <Beanie color={look.beanie} back={back} />}
        </g>
      </g>
    </g>
  );
};

export const Protagonist: React.FC<Omit<ToonProps, 'look'>> = (p) => <Toon look={LOOK_HIM} {...p} />;
export const Partner: React.FC<Omit<ToonProps, 'look'>> = (p) => <Toon look={LOOK_HER} {...p} />;
