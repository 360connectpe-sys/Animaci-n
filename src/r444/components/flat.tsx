import React, {createContext, useContext} from 'react';
import {AbsoluteFill} from 'remotion';
import {make} from '../../aquelnap/components/Cast';
import {FACE, FaceParams, faceAt} from '../../colapso/components/ParamFace';
import {EyeDetail, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../../colapso/components/Stickman';
import {lerp} from '../../por-esos-ojos/core/anim';

/**
 * Flat 2D stage: painted layers that pan at their own speed (classic multiplane drawing), one camera
 * with position and zoom. No perspective projection. World units = rig units, the ground is y = 0.
 */
export type Cam = {x: number; y: number; z: number};
export type Lit = {dir: -1 | 1; color: string; k: number; tint: [number, number, number]};
const Ctx = createContext<{cam: Cam; light: Lit; soft?: number}>({cam: {x: 0, y: -400, z: 1}, light: {dir: 1, color: '#fff', k: 0, tint: [1, 1, 1]}});
export const useFlat = () => useContext(Ctx);
export const CY = 930; // vertical centre of the picture window
const tid = (v: number[]) => 'f' + v.map((n) => Math.round(n * 100)).join('_');

export const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (6 * x - 15) + 10));
export const sm = (t: number, a: number, b: number) => smooth((t - a) / (b - a));
export const bell = (t: number, a: number, b: number, e = 0.3) => sm(t, a, a + e) * (1 - sm(t, b - e, b));
export const cams = (t: number, k: [number, Cam][]): Cam => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const q = smooth((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); const a = k[i - 1][1]; const b = k[i][1]; return {x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), z: lerp(a.z, b.z, q)}; }
  return k[k.length - 1][1];
};
export const C = (x: number, y: number, z: number): Cam => ({x, y, z});
export const drift = (c: Cam, t: number, k = 1): Cam => ({x: c.x + k * (3 * Math.sin(t * 0.8) + 1.5 * Math.sin(t * 1.9)), y: c.y + k * 2.4 * Math.sin(t * 0.7 + 2), z: c.z});

export const Flat: /* `soft` defocuses the painted set (never the characters) */ React.FC<{cam: Cam; light: Lit; bg?: string; soft?: number; children: React.ReactNode}> = ({cam, light, soft = 0, bg = '#090C18', children}) => (
  <Ctx.Provider value={{cam, light, soft}}>
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><defs>
        <filter id={tid(light.tint)} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix values={`${light.tint[0]} 0 0 0 0 0 ${light.tint[1]} 0 0 0 0 0 ${light.tint[2]} 0 0 0 0 0 1 0`} /></filter>
        <filter id="blur24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={24} /></filter>
      </defs></svg>
      {children}
    </AbsoluteFill>
  </Ctx.Provider>
);
/** One painted layer. p = pan speed: 0 stays still (sky), 1 moves with the characters, >1 passes in front. */
export const Layer: React.FC<{p?: number; blur?: number; o?: number; tint?: boolean; crisp?: boolean; blend?: 'screen' | 'multiply'; children: React.ReactNode}> = ({p = 1, blur: b0 = 0, crisp, o = 1, tint, blend, children}) => {
  const {cam, light, soft = 0} = useFlat();
  const blur = crisp ? b0 : Math.max(b0, soft);
  const z = p >= 1 ? 1 + (cam.z - 1) * (1 + (p - 1) * 0.6) : 1 + (cam.z - 1) * (0.3 + 0.7 * p);
  const f = [tint ? `url(#${tid(light.tint)})` : '', blur > 0.4 ? `blur(${blur}px)` : ''].filter(Boolean).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: o, filter: f || undefined, mixBlendMode: blend}}>
      <g transform={`translate(540 ${CY}) scale(${z}) translate(${-cam.x * p} ${-cam.y})`}>{children}</g>
    </svg>
  );
};

/* ------------------------------------------------------------------ cast */
const base = {skin: SKIN, skinShade: SKIN_SHADE, shoes: '#F7F5FB'};
export const LOOK_HE: Look = {...base, top: '#1C1B26', topShade: '#0F0E16', trim: '#8A8AA0', hair: '#17121C', hairStyle: 'fade', chain: '#DDE4F2', watch: '#FFC66D', legs: '#3A4054'};
export const LOOK_SHE: Look = {...base, top: '#A3183A', topShade: '#6E0E28', trim: '#FFF3E8', hair: '#341622', long: true, bracelet: '#FFC66D', legs: '#23202F', shoes: '#FFF3E8'};
const LOOK_SHE_WHITE: Look = {...LOOK_SHE, top: '#FFF3E8', topShade: '#D9C6BC', trim: '#A3183A'};
const Boy = make(LOOK_HE, 'tee');
const Girl = make(LOOK_SHE, 'tee');
const GirlW = make(LOOK_SHE_WHITE, 'sweater');
const T: [string, string][] = [['#278CFF', '#1B62B4'], ['#F238A7', '#AC2476'], ['#FFC66D', '#CC9542'], ['#783DFF', '#5429B8'], ['#FFF3E8', '#CDBDB2'], ['#24A08C', '#187163'], ['#E8623D', '#B24527'], ['#2D2F45', '#1D1F30']];
const HS: Partial<Look>[] = [{hairStyle: 'curly'}, {long: true}, {hairStyle: 'cap', accent: '#D91E36'}, {hairStyle: 'bun'}, {hairStyle: 'fade'}, {hairStyle: 'bob', accent: '#FFC66D'}, {beanie: '#680E26'}, {hairStyle: 'pony'}, {}];
const HC = ['#17121C', '#4A2A1C', '#D2A05A', '#7A2E22', '#2A1C2E'];
const EXTRAS = Array.from({length: 18}).map((_, i) => make({...base, top: T[(i * 3) % 8][0], topShade: T[(i * 3) % 8][1], trim: '#fff', hair: HC[(i * 2) % 5], legs: ['#23263A', '#34466E', '#3A2E40'][i % 3], ...HS[(i * 4) % 9]}, (['tee', 'hoodie', 'sweater'] as const)[i % 3]));
export type Who = 'he' | 'she' | 'sheW' | number;
export const JK = {he: {k: 1, color: '#2B3150', shade: '#191D33'}, she: {k: 1, color: '#1D1A26', shade: '#0F0D16'}};

type FP = {who: Who; x: number; y?: number; s?: number; t: number; seed?: number; face?: FaceParams; gaze?: {x: number; y: number}; turn?: number; pose?: Pose; seat?: number; back?: boolean; jacket?: boolean; talk?: number; closeEyes?: number; wind?: number; phone?: number; reflect?: EyeDetail['reflect']; dilate?: number; mirror?: number; shadow?: number; rim?: number; rimColor?: string; dir?: -1 | 1; over?: React.ReactNode; p?: number; blur?: number; o?: number; tint?: boolean};
/** A character on the ground line, with contact shadow, soft cast shadow and optional wet-floor reflection, all lit by the scene. */
export const Fig: React.FC<FP> = ({who, x, y = 0, s = 1, t, seed, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, seat, back, jacket, talk = 0, closeEyes = 0, wind = 0, phone, reflect, dilate, mirror = 0, shadow = 0.4, rim, rimColor, dir, over, p = 1, blur: b0 = 0, o = 1, tint = true}) => {
  const {light, soft = 0} = useFlat();
  const blur = typeof who === 'number' ? Math.max(b0, soft) : b0;
  const R = typeof who === 'number' ? EXTRAS[who % 18] : {he: Boy, she: Girl, sheW: GirlW}[who];
  const main = typeof who !== 'number';
  const d = dir ?? light.dir;
  const eye: EyeDetail | undefined = main ? (who === 'he' ? {iris: '#3A2A22', iris2: '#7A5638', lightX: d, reflect, dilate} : {iris: '#4F2A1A', iris2: '#C07A3E', lashes: 1, lightX: d, reflect, dilate}) : undefined;
  const sd = seed ?? (who === 'he' ? 5 : who === 'she' || who === 'sheW' ? 7 : 40 + (who as number));
  const jk = jacket ? (who === 'he' ? JK.he : JK.she) : undefined;
  const rig = {t, seed: sd, face, gaze, turn, pose: seat ? {seat: 1, seatH: seat, ...pose} : pose, back, talk, closeEyes, wind, phone, rim: rim ?? light.k, rimColor: rimColor ?? light.color, lightSide: d, shadow: false, eye, jacket: jk} as unknown as StickProps;
  return (
    <>
      {(shadow > 0 || mirror > 0) && (
        <Layer crisp p={p} blur={5 + blur} o={o}>
          {mirror > 0 && <g opacity={mirror} transform={`translate(${x} ${y + 6}) scale(${s} ${-s * 0.8})`}><R {...rig} x={0} y={0} /></g>}
          <ellipse cx={x} cy={y + 4} rx={(seat ? 120 : 96) * s} ry={15 * s} fill="#05030F" opacity={shadow} />
          {!seat && <path d={`M ${x - 50 * s} ${y + 2} L ${x + 50 * s} ${y + 2} L ${x + (-d * 330 + 96) * s} ${y + 86 * s} Q ${x - d * 370 * s} ${y + 110 * s} ${x + (-d * 330 - 96) * s} ${y + 86 * s} Z`} fill="#05030F" opacity={shadow * 0.45} />}
        </Layer>
      )}
      <Layer crisp p={p} blur={blur} o={o} tint={tint}>
        <g transform={`translate(${x} ${y}) scale(${s})`}><R {...rig} x={0} y={0} />{over}</g>
      </Layer>
    </>
  );
};
export const mixc = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), Math.min(1, Math.max(0, k)))).toString(16).padStart(2, '0')).join('');
export const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export {FACE, faceAt, lerp};
