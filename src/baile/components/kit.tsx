import React from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';
import {make} from '../../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../../colapso/components/ParamFace';
import {EyeDetail, INK, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../../colapso/components/Stickman';
import {bell, lerp, mixc, rnd, sm, smooth} from '../../r444/components/flat';
import {spin} from '../../imitadora/components/cast';
import GL from '../data/glyphs.json';
import {P, audio, cnt} from '../data/timeline';

export const HAND = "'CaveatLQF', cursive";
let loaded = false;
if (typeof document !== 'undefined' && !loaded) {
  loaded = true;
  const h = delayRender('caveat');
  new FontFace('CaveatLQF', `url(${staticFile('baile/Caveat.ttf')})`).load().then((f) => { document.fonts.add(f); continueRender(h); }).catch(() => continueRender(h));
}
export type Kid = React.ReactNode;
export const Sc: React.FC<{children: Kid; style?: React.CSSProperties}> = ({children, style}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden', ...style}}>{children}</svg>;
export const N = (n: number) => Array.from({length: n}).map((_, i) => i);

/* ================================================================== type as objects: every letter is an outline we own */
type Font = 'B' | 'A';
const G = GL as unknown as Record<Font, {cap: number; g: Record<string, [number, string]>}>;
export const CAP = {B: 0.75, A: 0.859};
export const lay = (text: string, f: Font, size: number, track = 0) => {
  const k = size / 1000;
  const cs = text.split('');
  const ws = cs.map((c) => (c === ' ' ? 260 : G[f].g[c][0]) * k + track);
  const tot = ws.reduce((a, b) => a + b, -track);
  let x = -tot / 2;
  return {w: tot, l: cs.map((c, i) => { const cx = x + (ws[i] - track) / 2; x += ws[i]; return {c, x: cx, w: ws[i] - track, d: c === ' ' ? '' : G[f].g[c][1], i}; })};
};
/** Size that makes a word span `w` pixels. */
export const fit = (text: string, f: Font, w: number, track = 0) => { const a = lay(text, f, 1000).w; return ((w - track * (text.length - 1)) / a) * 1000; };
/** One glyph, baseline at 0, centred. */
export const Glyph: React.FC<{c: string; f: Font; size: number; fill?: string; stroke?: string; sw?: number}> = ({c, f, size, fill, stroke, sw = 0}) => { const [w, d] = G[f].g[c]; const k = size / 1000; return <path d={d} transform={`scale(${k}) translate(${-w / 2} 0)`} fill={fill} stroke={stroke} strokeWidth={sw / k} strokeLinejoin="round" paintOrder="stroke" />; };
export type LT = {x?: number; y?: number; r?: number; s?: number; sx?: number; sy?: number; o?: number; fill?: string; skew?: number};
export const Word: React.FC<{text: string; f?: Font; x?: number; y: number; w?: number; size?: number; track?: number; fill?: string; stroke?: string; sw?: number; each?: (i: number, l: {x: number; w: number}) => LT; o?: number; filter?: string}> = ({text, f = 'B', x = 540, y, w, size, track = 0, fill = P.ivory, stroke, sw, each, o = 1, filter}) => {
  const z = size ?? fit(text, f, w ?? 800, track);
  const L = lay(text, f, z, track);
  const mid = -z * CAP[f] * 0.5;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o} style={filter ? {filter} : undefined}>
      {L.l.map((l) => { if (l.c === ' ') return null; const e = each?.(l.i, l) ?? {}; if ((e.o ?? 1) <= 0.005) return null; return <g key={l.i} opacity={e.o ?? 1} transform={`translate(${l.x + (e.x ?? 0)} ${(e.y ?? 0) + mid}) rotate(${e.r ?? 0}) skewX(${e.skew ?? 0}) scale(${(e.s ?? 1) * (e.sx ?? 1)} ${(e.s ?? 1) * (e.sy ?? 1)}) translate(0 ${-mid})`}><Glyph c={l.c} f={f} size={z} fill={e.fill ?? fill} stroke={stroke} sw={sw} /></g>; })}
    </g>
  );
};
/** A glyph broken into six irregular shards that fly with gravity. k 0..1. */
export const Shatter: React.FC<{c: string; f: Font; size: number; k: number; seed: number; fill: string; dir?: number}> = ({c, f, size, k, seed, fill, dir = 1}) => {
  const w = (G[f].g[c][0] * size) / 1000 / 2 + 8;
  const h = size * CAP[f] + 16;
  const id = `sh${f}${seed}${React.useId().replace(/[^a-z0-9]/gi, '')}`;
  const jx = (n: number) => (rnd(seed * 13 + n) - 0.5) * w * 0.7;
  const jy = (n: number) => (rnd(seed * 17 + n) - 0.5) * h * 0.16;
  const m = [[jx(1), -h * 0.67 + jy(1)], [jx(2), -h * 0.33 + jy(2)]];
  const lf = [-h * 0.62 + jy(3), -h * 0.36 + jy(4)];
  const rt = [-h * 0.7 + jy(5), -h * 0.3 + jy(6)];
  const tp = jx(7);
  const bt = jx(8);
  const pg = [[[-w, -h], [tp, -h], m[0], [-w, lf[0]]], [[tp, -h], [w, -h], [w, rt[0]], m[0]], [[-w, lf[0]], m[0], m[1], [-w, lf[1]]], [m[0], [w, rt[0]], [w, rt[1]], m[1]], [[-w, lf[1]], m[1], [bt, 14], [-w, 14]], [m[1], [w, rt[1]], [w, 14], [bt, 14]]];
  return <>{pg.map((p, i) => { const a = k * (0.75 + 0.5 * rnd(seed * 7 + i)); const q = i % 2 ? 1 : -1; return <g key={i} opacity={1 - sm(a, 0.75, 1.1)} transform={`translate(${q * a * (60 + 160 * rnd(seed + i)) + dir * a * 90} ${-a * 190 * rnd(seed * 3 + i) + a * a * 760}) rotate(${q * a * (60 + 160 * rnd(seed * 5 + i))} ${p[0][0] / 2} ${-h / 2})`}><clipPath id={`${id}${i}`}><path d={`M ${p.map((v) => v.join(' ')).join(' L ')} Z`} /></clipPath><g clipPath={`url(#${id}${i})`}><Glyph c={c} f={f} size={size} fill={fill} /></g></g>; })}</>;
};
/** Fall with weight and two bounces: 0 = up at `from`, 1 = resting. Returns the remaining offset factor (1 → 0). */
export const drop = (t: number, t0: number, d = 0.62) => { const k = (t - t0) / d; if (k <= 0) return 1; if (k >= 1) return 0; if (k < 0.45) return 1 - (k / 0.45) ** 2; const q = (k - 0.45) / 0.33; if (q < 1) return 0.13 * 4 * q * (1 - q); const z = (k - 0.78) / 0.22; return 0.035 * 4 * z * (1 - z); };
/** Overshooting pop 0 → 1. */
export const pop = (t: number, t0: number, d = 0.4) => { const k = (t - t0) / d; if (k <= 0) return 0; if (k >= 1) return 1; return 1 + 2.6 * (k - 1) ** 3 + 1.6 * (k - 1) ** 2; };
/** Same phase as the congas: a small knock that dies fast. */
export const knock = (t: number, div = 1) => { const c = (cnt(t) / div) % 1; return Math.exp(-5 * (c < 0 ? c + 1 : c)); };

/* ================================================================== hand-made finishes for the same two characters */
const flood = (id: string, c: string) => <filter id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB"><feFlood floodColor={c} /><feComposite in2="SourceAlpha" operator="in" /></filter>;
const lines = (id: string, c: string, glow: number) => (
  <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
    <feColorMatrix in="SourceGraphic" values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -1.5 -1.5 -1.5 1.75 0`} result="l" />
    <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="big" /><feMorphology in="SourceAlpha" operator="erode" radius="4" result="small" /><feComposite in="big" in2="small" operator="out" result="edge" />
    <feMerge result="m"><feMergeNode in="l" /><feMergeNode in="edge" /></feMerge>
    <feFlood floodColor={c} /><feComposite in2="m" operator="in" result="ink" />
    <feGaussianBlur in="ink" stdDeviation={glow} result="g" /><feMerge>{glow > 0 && <feMergeNode in="g" />}<feMergeNode in="ink" /></feMerge>
  </filter>
);
export const Defs: React.FC<{t: number}> = ({t}) => {
  const f = Math.floor(t * 9) % 5;
  return (
    <svg width={0} height={0} style={{position: 'absolute'}}><defs>
      {flood('silW', P.ivory)}{flood('silK', P.black)}{flood('silR', P.red)}{flood('silB', P.blue)}{flood('silY', P.yellow)}{flood('silV', P.violet)}
      {lines('neonR', P.red, 9)}{lines('neonB', P.blue, 9)}{lines('chalk', P.ivory, 0)}
      <filter id="pencil" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feColorMatrix values="0.38 0.5 0.22 0 0.06 0.38 0.5 0.22 0 0.055 0.38 0.5 0.22 0 0.04 0 0 0 1 0" result="g" /><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={1} seed={f + 2} /><feDisplacementMap in="g" scale={7} xChannelSelector="R" yChannelSelector="G" /></filter>
      <filter id="boil" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={1} seed={f + 11} /><feDisplacementMap in="SourceGraphic" scale={8} xChannelSelector="R" yChannelSelector="G" /></filter>
      <filter id="torn" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={4} /><feDisplacementMap in="SourceGraphic" scale={26} xChannelSelector="R" yChannelSelector="G" /></filter>
      <filter id="sticker" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d" /><feFlood floodColor="#FFFDF8" /><feComposite in2="d" operator="in" result="w" /><feGaussianBlur in="d" stdDeviation="7" result="b" /><feOffset in="b" dx="7" dy="13" result="o" /><feComponentTransfer in="o" result="s"><feFuncR type="linear" slope="0" /><feFuncG type="linear" slope="0" /><feFuncB type="linear" slope="0" /><feFuncA type="linear" slope="0.4" /></feComponentTransfer><feMerge><feMergeNode in="s" /><feMergeNode in="w" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="mono" colorInterpolationFilters="sRGB"><feColorMatrix values="0.38 0.5 0.22 0 0.02 0.36 0.48 0.21 0 0.02 0.33 0.45 0.2 0 0.02 0 0 0 1 0" /></filter>
      <pattern id="ht" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={9} cy={9} r={4} /></pattern>
      <pattern id="htb" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={13} cy={13} r={7} /></pattern>
      <pattern id="hatch" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M 0 6 H 12" stroke="#000" strokeWidth={2.4} /></pattern>
    </defs></svg>
  );
};
const F = {color: '', silW: 'silW', silK: 'silK', silR: 'silR', silB: 'silB', silY: 'silY', silV: 'silV', neonR: 'neonR', neonB: 'neonB', chalk: 'chalk', pencil: 'pencil', sticker: 'sticker', mono: 'mono', boil: 'boil'};
export type Style = keyof typeof F;

/* ---- the couple of our first «Baile inolvidable», redrawn: his blue sweater, her terracotta dress */
const base = {skin: SKIN, skinShade: SKIN_SHADE, shoes: '#FFFDF8'};
const HIM: Look = {...base, top: '#6E93B0', topShade: '#4C6F8C', trim: '#F4EFE6', hair: '#121018', messy: true, legs: '#2B3040', chain: '#FFC857'};
const HER: Look = {...base, top: '#D2553A', topShade: '#A33A24', trim: '#FFC857', hair: '#17100F', long: true, legs: '#E9CDB4', shoes: '#FFC857', skirt: '#D2553A', skirtShade: '#8E2C1A', earring: '#FFC857', bracelet: '#FFC857'};
const HimR = make(HIM, 'sweater');
const HerR = make(HER, 'tee');
export const OTHERS = ([{hairStyle: 'bob', accent: '#ED173D', hair: '#8E3B22', top: '#267D62', topShade: '#1A5A46', skirt: '#267D62'}, {hairStyle: 'curly', hair: '#2A1C16', top: '#FFC857', topShade: '#CC9A35', skirt: '#245BFF'}, {hairStyle: 'bun', hair: '#C98A4A', top: '#7545CA', topShade: '#54309A', skirt: '#7545CA'}, {hairStyle: 'pony', hair: '#4A2A1C', top: '#245BFF', topShade: '#1A41B8'}, {long: true, hair: '#D9A35A', top: '#F4EFE6', topShade: '#CFC6B6', skirt: '#FF7038'}, {hairStyle: 'cap', accent: '#ED173D', hair: '#17100F', top: '#FF7038', topShade: '#C24F20'}] as Partial<Look>[]).map((l, i) => make({...HER, skirt: undefined, chain: undefined, long: undefined, ...l} as Look, i % 2 ? 'sweater' : 'tee'));
const EYE = {him: {iris: '#2F2018', iris2: '#7A5230'}, her: {iris: '#5A2F18', iris2: '#C98A4A', lashes: 1}};
export type RP = {t: number; x: number; y: number; s?: number; sx?: number; st?: Style; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; seat?: number; back?: boolean; talk?: number; close?: number; wind?: number; reflect?: EyeDetail['reflect']; dilate?: number; rim?: number; rimColor?: string; dir?: -1 | 1; o?: number; seed?: number; shadow?: number; other?: number; r?: number};
const Rig: React.FC<RP & {who: 'him' | 'her'}> = ({who, t, x, y, s = 1, sx = 1, st = 'color', face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, seat, back, talk = 0, close = 0, wind = 0, reflect, dilate, rim = 0, rimColor = P.orange, dir = 1, o = 1, seed, shadow = 0, other, r = 0}) => {
  const R = other !== undefined ? OTHERS[other % OTHERS.length] : who === 'him' ? HimR : HerR;
  const eye = other !== undefined ? {iris: '#2A2430', iris2: '#6E5A66', lashes: 1, lightX: dir} : {...EYE[who], lightX: dir, reflect, dilate};
  const p = {t, x: 0, y: 0, seed: seed ?? (who === 'him' ? 5 : 7), face, gaze, turn, pose: seat ? {seat: 1, seatH: seat, ...pose} : pose, back, talk, closeEyes: close, wind, rim, rimColor, lightSide: dir, shadow: false, eye} as unknown as StickProps;
  if (o <= 0.005) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o}>
      {shadow > 0 && <ellipse cx={0} cy={5} rx={seat ? 118 : 96} ry={14} fill="#000" opacity={shadow} />}
      <g filter={F[st] ? `url(#${F[st]})` : undefined}><R {...p} /></g>
    </g>
  );
};
export const Him: React.FC<RP> = (p) => <Rig who="him" {...p} />;
export const Her: React.FC<RP> = (p) => <Rig who="her" {...p} />;

/* ---- salsa on 180 bpm: side, replace, close, hold · other side */
const LX = [-34, -104, -104, -34, -34, -34, -34, -34, -34];
const RX = [34, 34, 34, 34, 34, 104, 104, 34, 34];
const BX = [0, -36, -14, 0, 0, 36, 14, 0, 0];
export const salsa = (t: number, amp = 1): {dx: number; pose: Pose} => {
  const c = ((cnt(t) % 8) + 8) % 8;
  const i = Math.floor(c);
  const f = c - i;
  const dx = lerp(BX[i], BX[i + 1], smooth(Math.min(1, f / 0.75))) * amp;
  const ft = (a: number[], own: number[]) => { const base0 = a === LX ? -34 : 34; const v = lerp(a[i], a[i + 1], smooth(Math.min(1, f / 0.6))); const lift = own.includes(i) ? -20 * Math.sin(Math.PI * Math.min(1, f / 0.62)) : 0; return {x: base0 + (v - base0) * amp - dx, y: lift * (0.4 + 0.6 * amp)}; };
  const hold = i % 4 === 3 ? Math.sin(Math.PI * f) : 0;
  const w = Math.sin((c / 4) * Math.PI);
  return {dx, pose: {footL: ft(LX, [0, 2, 5]), footR: ft(RX, [1, 4, 6]), lean: (-3.4 * w + (i < 4 ? 4 : -4) * hold) * amp, bob: (6 * Math.abs(Math.sin(c * Math.PI)) - 3 + 6 * hold) * amp, tilt: (3 * w - (i < 4 ? 4 : -4) * hold) * amp, headX: 4 * w * amp}};
};
/** The couple dancing. `turns` = list of [start, end] of her spins. */
export const Couple: React.FC<{t: number; x: number; y: number; s?: number; st?: Style; stH?: Style; turns?: [number, number][]; amp?: number; gap?: number; herO?: number; himO?: number; rim?: number; rimColor?: string; dir?: -1 | 1; shadow?: number; face?: FaceParams; close?: number; seed?: number; talk?: boolean}> = ({t, x, y, s = 1, st = 'color', stH, turns = [], amp = 1, gap = 270, herO = 1, himO = 1, rim = 1.1, rimColor, dir = 1, shadow = 0, face, close = 0, seed = 0, talk}) => {
  const {dx, pose} = salsa(t, amp);
  const cur = turns.find(([a, b]) => t >= a - 0.22 && t <= b + 0.22);
  const k = cur ? Math.min(1, Math.max(0, (t - cur[0]) / (cur[1] - cur[0]))) : 0;
  const up = cur ? sm(t, cur[0] - 0.22, cur[0] + 0.05) * (1 - sm(t, cur[1] - 0.05, cur[1] + 0.22)) : 0;
  const S = spin(k);
  const on = k > 0 && k < 1;
  const j = gap / 2 - 2;
  const hand = (sg: number, hi: boolean) => ({x: sg * lerp(j - (hi ? 0 : 14), hi ? j + 18 * sg : 98, up), y: lerp(hi ? -436 : -334, hi ? -584 : -300, up)});
  const f = face ?? FACE.happy;
  const fl = {...f, happy: Math.min(f.happy, on ? 1 : 0.4 + 0.6 * bell((cnt(t) % 16) / 16, 0.3, 0.8, 0.1))};
  return (
    <g>
      <Him t={t} x={x + (-gap / 2 + dx) * s} y={y} s={s} st={st} o={himO} seed={5 + seed} turn={0.66} gaze={{x: 0.75, y: 0}} close={close} face={fl} talk={talk ? Math.max(0, 0.4 * Math.sin(t * 11)) : 0} rim={rim} rimColor={rimColor} dir={dir} shadow={shadow} pose={{...pose, handR: hand(1, true), handL: up > 0.3 ? {x: -112, y: -330} : hand(1, false)}} />
      <Her t={t} x={x + (gap / 2 + dx) * s} y={y} s={s} sx={on ? S.sx : 1} st={stH ?? st} o={herO} seed={7 + seed} back={on && S.back} turn={on ? lerp(-0.66, S.turn, Math.sin(k * Math.PI)) : -0.66} gaze={{x: -0.75, y: 0}} close={close} face={f} rim={rim} rimColor={rimColor} dir={dir} shadow={shadow} wind={on ? 2.6 * Math.sin(k * Math.PI) : 0.5 * Math.sin(cnt(t) * 1.57)} pose={{...pose, tilt: -(pose.tilt ?? 0) - 3, handL: hand(-1, true), handR: up > 0.3 ? {x: 118, y: -400} : hand(-1, false)}} />
    </g>
  );
};

/* ================================================================== paper, petals, stage dressing */
export const Paper: React.FC<{c?: string; o?: number; children?: Kid}> = ({c = P.ivory, o = 1}) => <AbsoluteFill style={{background: c}}><Img src={staticFile('baile/images/paper.jpg')} style={{width: 1080, height: 1920, mixBlendMode: 'multiply', opacity: o}} /></AbsoluteFill>;
/** Film: gate weave, dust and scratches at 12 fps, vignette. */
export const Film: React.FC<{t: number; dark: boolean}> = ({t, dark}) => {
  const f = Math.floor(t * 12);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Img src={staticFile('baile/images/scratches.png')} style={{position: 'absolute', left: -160 + 150 * (rnd(f) - 0.5), top: -300 + 560 * (rnd(f + 7) - 0.5), width: 1420, height: 2524, opacity: dark ? 0.2 : 0.16, mixBlendMode: dark ? 'screen' : 'difference', transform: `scaleX(${f % 2 ? 1 : -1})`}} />
      <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((f * 37) % 200), top: -((f * 53) % 200), width: 1280, height: 2120, opacity: 0.07, mixBlendMode: 'overlay'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 78% 66% at 50% 48%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)', opacity: dark ? 0.6 : 0.26}} />
    </AbsoluteFill>
  );
};
export const heart = (s: number) => `M 0 ${0.92 * s} C ${-0.5 * s} ${0.5 * s} ${-1.06 * s} ${0.1 * s} ${-1.02 * s} ${-0.42 * s} C ${-0.98 * s} ${-0.98 * s} ${-0.3 * s} ${-1.08 * s} 0 ${-0.52 * s} C ${0.3 * s} ${-1.08 * s} ${0.98 * s} ${-0.98 * s} ${1.02 * s} ${-0.42 * s} C ${1.06 * s} ${0.1 * s} ${0.5 * s} ${0.5 * s} 0 ${0.92 * s} Z`;
export const PETAL = 'M 0 0 Q 12 -17 30 -8 Q 34 8 16 13 Q 4 12 0 0 Z';
/** Burst of petals from a point; k in seconds since the burst. */
export const Burst: React.FC<{x: number; y: number; a: number; n?: number; c?: string[]; pow?: number; seed?: number; s?: number}> = ({x, y, a, n = 90, c = [P.red, '#B30F2C', '#FF5470'], pow = 1, seed = 0, s = 1.6}) => a <= 0 ? null : <g>{N(n).map((i) => { const q = i + seed * 37; const an = rnd(q) * 6.283; const v = (500 + 1300 * rnd(q + 3)) * pow; const e = 1 - Math.exp(-a * 2.6); return <path key={i} d={PETAL} transform={`translate(${x + (Math.cos(an) * v * e) / 2.2} ${y + (Math.sin(an) * v * e) / 1.7 + 160 * a * a}) rotate(${q * 47 + a * 260 * (rnd(q + 5) - 0.4)}) scale(${s * (0.6 + 1.2 * rnd(q + 6)) * Math.min(1, a * 9)} ${s * (0.6 + 1.2 * rnd(q + 6)) * Math.min(1, a * 9) * (0.35 + 0.65 * Math.abs(Math.cos(a * 4 + q)))})`} fill={c[i % c.length]} />; })}</g>;
/** White plastic chair, the one from our first edition. */
export const Chair: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#FFFDF8', o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={126} ry={13} fill="#000" opacity={0.25} stroke="none" />
    <path d="M -92 -150 L -108 0 L -84 0 L -66 -150 Z M 92 -150 L 108 0 L 84 0 L 66 -150 Z" fill={c} />
    <path d="M -88 -168 Q -112 -330 -92 -420 Q 0 -462 92 -420 Q 112 -330 88 -168 Z" fill={c} />
    {[-56, -28, 0, 28, 56].map((q) => <path key={q} d={`M ${q - 7} -206 L ${q * 1.12 - 7} -392 Q ${q * 1.12} -402 ${q * 1.12 + 7} -392 L ${q + 7} -206 Z`} fill="#C9D3D6" strokeWidth={5} />)}
    <path d="M -128 -260 Q -132 -280 -108 -280 L -92 -276 L -88 -160 L -108 -160 Z M 128 -260 Q 132 -280 108 -280 L 92 -276 L 88 -160 L 108 -160 Z" fill={c} />
    <rect x={-108} y={-184} width={216} height={36} rx={14} fill={c} /><path d="M -90 -172 H 60" stroke="#fff" strokeWidth={5} fill="none" />
  </g>
);
export const Palm: React.FC<{x: number; y: number; s?: number; t: number; c?: [string, string]; i?: number; trunk?: string}> = ({x, y, s = 1, t, c = ['#267D62', '#3FA583'], i = 0, trunk = '#8A5A3C'}) => {
  const w = 3 * Math.sin(t * 1.4 + i);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <path d={`M -26 0 Q -10 -340 ${34 + w * 2} -690 L ${66 + w * 2} -690 Q 40 -340 30 0 Z`} fill={trunk} />{N(11).map((q) => <path key={q} d={`M ${-22 + q * 5.6} ${-40 - q * 60} q 26 14 ${50 - q * 1.6} -4`} fill="none" strokeWidth={5} opacity={0.6} />)}
      <g transform={`translate(${50 + w * 2} -694)`}>{[-170, -140, -205, -100, -62, -28, 8, 32].map((a, q) => <g key={a} transform={`rotate(${a + w * (q % 2 ? 1 : 1.6)})`}><path d="M 0 0 Q 150 -84 330 46 Q 288 26 262 60 Q 244 18 212 48 Q 196 8 162 38 Q 146 0 112 28 Q 90 -2 60 18 Q 30 14 0 0 Z" fill={c[q % 2]} /><path d="M 0 0 Q 150 -62 320 40" fill="none" strokeWidth={4} opacity={0.5} /></g>)}<circle cx={-14} cy={22} r={20} fill="#7A4A2E" /><circle cx={20} cy={26} r={20} fill="#8E5A38" /></g>
    </g>
  );
};
/** Vinyl. The label is our own artwork (the official sleeve was not supplied). */
export const Vinyl: React.FC<{x: number; y: number; r: number; rot: number; t: number; live?: number; label?: Kid; vib?: number}> = ({x, y, r, rot, t, label, vib = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 10} fill="#000" opacity={0.5} cy={16} /><circle r={r} fill="#141416" stroke="#2C2C30" strokeWidth={5} />
    {N(26).map((i) => { const q = r * (0.4 + (0.58 * i) / 26); const v = vib * 3 * Math.sin(i * 1.7 + t * 40); return <circle key={i} r={q + v} fill="none" stroke={i % 6 === 0 ? '#3E3E46' : '#26262B'} strokeWidth={i % 6 === 0 ? 4 : 2.4} />; })}
    <g opacity={0.55}>{[20, 200].map((a) => <g key={a} transform={`rotate(${a + 4 * Math.sin(rot / 57)})`}><path d={`M 0 0 L ${r * 0.97} ${-r * 0.15} A ${r} ${r} 0 0 1 ${r * 0.97} ${r * 0.15} Z`} fill="#fff" opacity={0.13} /><path d={`M 0 0 L ${r * 0.98} ${-r * 0.05} A ${r} ${r} 0 0 1 ${r * 0.98} ${r * 0.05} Z`} fill="#fff" opacity={0.2} /></g>)}</g>
    <g transform={`rotate(${rot})`}><circle r={r * 0.36} fill={P.red} stroke={P.black} strokeWidth={6} /><circle r={r * 0.33} fill="none" stroke={P.ivory} strokeWidth={3} /><circle r={r * 0.36} fill="url(#ht)" opacity={0.12} />
      {label ?? <g transform={`scale(${r / 430})`}><g transform="translate(-52 54) scale(0.17)" ><Chair x={0} y={0} /></g><g transform="translate(52 54) scale(0.17)"><Chair x={0} y={0} /></g><path d="M -108 58 H 108" stroke={P.ivory} strokeWidth={4} /><Word text="BAILE" y={-58} x={0} size={44} fill={P.ivory} /><Word text="INoLVIDABLE" y={100} x={0} size={27} fill={P.yellow} /></g>}
      <circle r={r * 0.028} fill={P.black} stroke={P.ivory} strokeWidth={3} /></g>
  </g>
);
/** Tone arm: k 0 parked … 1 on the groove. */
export const Arm: React.FC<{k: number; x?: number; y?: number; s?: number}> = ({k, x = 960, y = 520, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill="#2A2A30" stroke={INK} strokeWidth={8} /><circle r={36} fill={P.yellow} stroke={INK} strokeWidth={6} /><g transform={`rotate(${lerp(-13, 21, k)})`}><path d="M 0 -84 L 0 420 Q 0 470 -44 520" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 0 -84 L 0 420 Q 0 470 -44 520" stroke="#D9DCE4" strokeWidth={12} fill="none" strokeLinecap="round" /><rect x={-26} y={-120} width={52} height={64} rx={10} fill="#8A8E9C" stroke={INK} strokeWidth={7} /><g transform="translate(-52 530) rotate(40)"><rect x={-24} y={-16} width={48} height={86} rx={8} fill={P.ivory} stroke={INK} strokeWidth={7} /><path d="M 0 70 L 0 92" stroke={P.red} strokeWidth={7} /></g></g></g>
);
export const Handle: React.FC<{dark: boolean}> = ({dark}) => <div style={{position: 'absolute', top: 132, left: 0, right: 0, textAlign: 'center', fontFamily: HAND, fontWeight: 700, fontSize: 38, letterSpacing: 1, color: dark ? P.ivory : P.black, opacity: 0.5}}>@terecordehoy</div>;
export {FACE, faceAt, INK, lerp, sm, smooth, bell, rnd, mixc, spin, audio};
