import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {make} from '../../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../../colapso/components/ParamFace';
import {EyeDetail, INK, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../../colapso/components/Stickman';
import {Layer, lerp, rnd, smooth, useFlat} from '../../r444/components/flat';
import {BEAT, PAL, count} from '../data/timeline';

export const SERIF = "'PlayfairLQF', 'Playfair Display', Georgia, serif";
let loaded = false;
const load = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  [['Playfair.woff2', 'normal', '400 900'], ['Playfair-Italic.woff2', 'italic', '400 900']].forEach(([f, style, weight]) => {
    const h = delayRender(f);
    new FontFace('PlayfairLQF', `url(${staticFile(`imitadora/fonts/${f}`)}) format('woff2')`, {style, weight}).load().then((x) => { document.fonts.add(x); continueRender(h); }).catch(() => continueRender(h));
  });
};
load();

const base = {skin: SKIN, skinShade: SKIN_SHADE};
const HE: Look = {...base, top: '#F4E6CB', topShade: '#D6C19A', trim: '#8A7A5E', hair: '#16121A', messy: true, legs: '#2C2A3A', shoes: '#FFFFFF'};
/** She looks exactly the same in the memories and in the present; only how she acts changes. */
const SHE: Look = {...base, top: '#FFF0D9', topShade: '#E2C9A4', trim: '#F2BE6A', hair: '#43251A', long: true, legs: '#E9CDB4', shoes: '#C41E36', skirt: '#C41E36', skirtShade: '#8A1026', chain: '#F2BE6A', earring: '#F2BE6A', bracelet: '#F2BE6A'};
export const JACKET = {k: 1, color: '#1D1A24', shade: '#322D3C', trim: '#F4E6CB'};
const TOPS = [['#4F7CA8', '#365A7E'], ['#E08A4E', '#B5662F'], ['#7C6BB8', '#594A92'], ['#5E9C84', '#417662'], ['#F0D9B0', '#CBB085'], ['#B5546A', '#8A394D'], ['#39405E', '#272C44']];
const HS: Partial<Look>[] = [{hairStyle: 'bob', accent: '#F2BE6A'}, {hairStyle: 'cap', accent: '#365A7E'}, {hairStyle: 'curly'}, {}, {hairStyle: 'bun'}, {beanie: '#8A394D'}, {hairStyle: 'fade'}, {long: true, hair: '#D2A05A'}, {hairStyle: 'pony'}];
const CROWD = Array.from({length: 20}).map((_, i) => make({...base, shoes: '#F1ECE4', top: TOPS[(i * 3) % 7][0], topShade: TOPS[(i * 3) % 7][1], trim: '#fff', hair: ['#17121C', '#4A2A1C', '#7A2E22', '#2A1C2E'][(i * 3) % 4], legs: ['#23263A', '#34466E', '#4A3E48'][i % 3], ...HS[(i * 4) % 9]}, (['sweater', 'hoodie', 'tee'] as const)[i % 3]));
export const HeRaw = make(HE, 'tee');
export const SheRaw = make(SHE, 'tee');
const EYE = {he: {iris: '#3A2618', iris2: '#80552F'}, she: {iris: '#6B3E1E', iris2: '#D59A55', lashes: 1}};

export type FigP = {who: 'he' | 'she' | number; x: number; y?: number; s?: number; sx?: number; t: number; seed?: number; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; seat?: number; back?: boolean; talk?: number; closeEyes?: number; wind?: number; reflect?: EyeDetail['reflect']; dilate?: number; mirror?: number; shadow?: number; rim?: number; rimColor?: string; dir?: -1 | 1; over?: React.ReactNode; p?: number; blur?: number; o?: number; tint?: boolean; sil?: string; rose?: 'L' | 'R' | null; roseRot?: number};
export const Fig: React.FC<FigP> = ({who, x, y = 0, s = 1, sx = 1, t, seed, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, seat, back, talk = 0, closeEyes = 0, wind = 0, reflect, dilate, mirror = 0, shadow = 0.36, rim, rimColor, dir, over, p = 1, blur: b0 = 0, o = 1, tint = true, sil, rose, roseRot = 0}) => {
  const {light, soft = 0} = useFlat();
  const extra = typeof who === 'number';
  const blur = extra ? Math.max(b0, soft) : b0;
  const R = who === 'he' ? HeRaw : who === 'she' ? SheRaw : CROWD[(who as number) % 20];
  const d = dir ?? light.dir;
  const eye: EyeDetail | undefined = extra ? undefined : {...EYE[who as 'he' | 'she'], lightX: d, reflect, dilate};
  const ps: Pose = seat ? {seat: 1, seatH: seat, ...pose} : pose;
  const rig = {t, seed: seed ?? (who === 'he' ? 5 : who === 'she' ? 7 : 40 + (who as number)), face, gaze, turn, pose: ps, back, talk, closeEyes, wind, rim: rim ?? light.k, rimColor: rimColor ?? light.color, lightSide: d, shadow: false, eye, jacket: who === 'he' ? JACKET : undefined} as unknown as StickProps;
  const hand = rose === 'L' ? ps.handL ?? {x: -96, y: -274} : ps.handR ?? {x: 96, y: -274};
  const body = (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`}>
      {rose && <g transform={`translate(${hand.x} ${hand.y}) rotate(${roseRot})`}><Rose /></g>}
      <R {...rig} x={0} y={0} />
      {over}
    </g>
  );
  return (
    <>
      {(shadow > 0 || mirror > 0) && !sil && (
        <Layer crisp p={p} blur={5 + blur} o={o}>
          {mirror > 0 && <g opacity={mirror} transform={`translate(${x} ${y + 8}) scale(${s * sx} ${-s * 0.82})`}><R {...rig} x={0} y={0} /></g>}
          <ellipse cx={x} cy={y + 4} rx={(seat ? 120 : 98) * s} ry={15 * s} fill="#0A0614" opacity={shadow} />
          {!seat && <path d={`M ${x - 52 * s} ${y + 2} L ${x + 52 * s} ${y + 2} L ${x + (-d * 330 + 96) * s} ${y + 86 * s} Q ${x - d * 370 * s} ${y + 110 * s} ${x + (-d * 330 - 96) * s} ${y + 86 * s} Z`} fill="#0A0614" opacity={shadow * 0.45} />}
        </Layer>
      )}
      <Layer crisp p={p} blur={blur} o={o} tint={tint && !sil}>{sil ? <g style={{filter: 'brightness(0)'}}>{body}</g> : body}</Layer>
    </>
  );
};
/** The red rose that ties every scene together. Origin = where the fingers hold the stem. */
export const Rose: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 60 Q 6 10 0 -64" stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M 0 60 Q 6 10 0 -64" stroke="#3E8A5A" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M 2 -6 Q 34 -36 44 -8 Q 26 10 2 -6 Z M 2 22 Q -32 0 -40 26 Q -20 38 2 22 Z" fill="#4FA36E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -32 -96 Q -40 -58 0 -56 Q 40 -58 32 -96 Q 30 -126 0 -126 Q -30 -126 -32 -96 Z" fill="#D8203A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -32 -100 Q -12 -84 0 -58 Q 14 -86 32 -100 M -20 -112 Q 0 -86 22 -112 M -8 -110 Q 2 -122 12 -108 Q 6 -96 -4 -102" stroke="#8A1026" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M -22 -84 Q -20 -72 -10 -66" stroke="#FF8A92" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ bachata: side, together, side, tap */
const LX = [-34, -96, -96, -156, -156, -156, -94, -94, -34];
const RX = [34, 34, -28, -28, -88, -26, -26, 34, 34];
const BX = [0, -34, -62, -96, -112, -92, -60, -30, 0];
/** Feet stay planted between counts; the free foot travels and the hip lifts on the tap (4 and 8). */
export const bachata = (t: number, amp = 1): {dx: number; pose: Pose} => {
  const c = ((count(t) % 8) + 8) % 8;
  const i = Math.floor(c);
  const f = c - i;
  const go = smooth(Math.min(1, f / 0.62));
  const dx = lerp(BX[i], BX[i + 1], smooth(Math.min(1, f / 0.8))) * amp;
  const foot = (a: number[]) => { const m = a[i] !== a[i + 1]; return {x: (lerp(a[i], a[i + 1], go) * amp + (1 - amp) * (a === LX ? -34 : 34)) - dx, y: m ? -22 * Math.sin(Math.PI * Math.min(1, f / 0.62)) * (0.5 + 0.5 * amp) : 0}; };
  const tap = i % 4 === 3 ? Math.sin(Math.PI * Math.min(1, f / 0.75)) : 0;
  const sway = Math.sin((c / 2) * Math.PI);
  return {dx, pose: {footL: foot(LX), footR: foot(RX), lean: (2.2 * sway + (i < 4 ? 5 : -5) * tap) * amp, bob: (5 * Math.abs(Math.sin(c * Math.PI)) - 4 + 9 * tap) * amp, tilt: (-2.4 * sway + (i < 4 ? -4 : 4) * tap) * amp, headX: -3 * sway * amp}};
};
/** A full turn drawn with the rig's own views: front → three-quarter → back → three-quarter → front. a in 0..1. */
export const spin = (a: number) => {
  const th = a * Math.PI * 2;
  const c = Math.cos(th);
  return {back: c < -0.12, turn: c < -0.12 ? 0 : Math.sin(th) * 0.95, sx: 1 - 0.16 * Math.abs(Math.sin(th))};
};
/** Running: longer stride, both feet leave the ground, elbows bent. */
export const run = (dist: number, dir: 1 | -1 = 1): Pose => {
  const p = dist / 430;
  const st = (u0: number) => { const u = ((u0 % 1) + 1) % 1; if (u < 0.42) return {x: 90 - 180 * (u / 0.42), y: 0}; const k = (u - 0.42) / 0.58; return {x: -90 + 180 * smooth(k), y: -92 * Math.sin(Math.PI * k) ** 0.9}; };
  const L = st(p);
  const R = st(p + 0.5);
  const sw = Math.cos(p * 2 * Math.PI) * 84;
  return {footL: {x: dir * L.x - 6, y: L.y}, footR: {x: dir * R.x + 6, y: R.y}, bob: 13 * Math.abs(Math.sin(p * 2 * Math.PI)), lean: 8 * dir, tilt: -4 * dir, handL: {x: -34 - dir * sw, y: -330 - Math.abs(sw) * 0.3}, handR: {x: 34 + dir * sw, y: -330 - Math.abs(sw) * 0.3}};
};

/** Petals (or dust) in screen space; `burst` pushes them out of a point. */
export const Petals: React.FC<{t: number; n?: number; o?: number; c?: string[]; wind?: number; speed?: number; seed?: number}> = ({t, n = 24, o = 1, c = ['#D8203A', '#F2776A', '#8A1026', '#F7B2B8'], wind = 60, speed = 1, seed = 0}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', opacity: o}}>{Array.from({length: n}).map((_, i) => {
    const q = i + seed * 31;
    const v = (110 + 130 * rnd(q)) * speed;
    const y = ((rnd(q * 7) * 2100 + t * v) % 2100) - 90;
    const x = ((((rnd(q * 3) * 1300 + t * wind * (0.6 + rnd(q + 2)) + 60 * Math.sin(t * 1.3 + q)) % 1300) + 1300) % 1300) - 110;
    const s = 0.7 + 1.3 * rnd(q + 5) ** 2;
    const f = Math.cos(t * (2 + rnd(q)) + q);
    return <path key={i} d="M 0 0 Q 12 -17 30 -8 Q 34 8 16 13 Q 4 12 0 0 Z" transform={`translate(${x} ${y}) rotate(${t * 60 * (rnd(q + 1) - 0.3) + q * 40}) scale(${s} ${s * (0.35 + 0.65 * Math.abs(f))})`} fill={c[i % c.length]} style={{filter: s > 1.6 ? 'blur(3px)' : undefined}} />;
  })}</svg>
);
/** She comes apart into petals: k 0..1, world position in the current layer. */
export const Dissolve: React.FC<{x: number; k: number; n?: number; p?: number; dir?: number}> = ({x, k, n = 46, p = 1, dir = 1}) => k <= 0 || k >= 1 ? null : (
  <Layer crisp p={p}>{Array.from({length: n}).map((_, i) => {
    const a = Math.min(1, Math.max(0, k * 1.5 - rnd(i) * 0.5));
    if (a <= 0) return null;
    const h = 30 + rnd(i + 5) * 640;
    return <path key={i} d="M 0 0 Q 12 -17 30 -8 Q 34 8 16 13 Q 4 12 0 0 Z" transform={`translate(${x + (rnd(i + 9) * 2 - 1) * (h > 430 ? 120 : 80) + dir * a * (120 + 320 * rnd(i + 2))} ${-h - a * 150 * (rnd(i + 3) - 0.35)}) rotate(${i * 47 + a * 320}) scale(${(0.8 + rnd(i + 4)) * (0.4 + Math.sin(a * Math.PI) * 0.8)})`} fill={[PAL.red, PAL.coral, '#8A1026', PAL.pink][i % 4]} opacity={Math.sin(a * Math.PI)} />;
  })}</Layer>
);
export const Rain: React.FC<{t: number; k?: number; floorY?: number}> = ({t, k = 1, floorY = 1250}) => k <= 0.01 ? null : (
  <svg width={1080} height={1920} style={{position: 'absolute', opacity: k}}>
    {Array.from({length: 80}).map((_, i) => { const y = ((rnd(i) * 2000 + t * 1650 * (0.7 + 0.5 * rnd(i + 2))) % 2060) - 80; return <path key={i} d={`M ${rnd(i + 4) * 1160 - y * 0.08} ${y} l -7 ${54 + 40 * rnd(i)}`} stroke="#C3D4FF" strokeWidth={1.6 + 2 * rnd(i + 8)} opacity={0.18 + 0.22 * rnd(i + 6)} />; })}
    {Array.from({length: 26}).map((_, i) => { const a = (t * (1.6 + rnd(i)) + rnd(i + 3)) % 1; const x = rnd(i + 11 + Math.floor(t * (1.6 + rnd(i)) + rnd(i + 3)) * 7) * 1080; const y = floorY + rnd(i + 7) * (1920 - floorY); return <g key={`s${i}`} opacity={0.5 * (1 - a)}><ellipse cx={x} cy={y} rx={8 + 34 * a} ry={2 + 8 * a} fill="none" stroke="#D5E2FF" strokeWidth={2.5} /><path d={`M ${x - 5} ${y - 4} l -6 ${-16 * a} M ${x + 5} ${y - 4} l 6 ${-16 * a}`} stroke="#D5E2FF" strokeWidth={3} strokeLinecap="round" /></g>; })}
  </svg>
);
export {FACE, faceAt, BEAT};
