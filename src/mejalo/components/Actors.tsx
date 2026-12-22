import React from 'react';
import {FACE, FaceParams, faceAt, mixFace} from '../../colapso/components/ParamFace';
import {EyeDetail, Look, Pose, SKIN, SKIN_SHADE, StickProps} from '../../colapso/components/Stickman';
import {make} from '../../aquelnap/components/Cast';
import {At, Geo, V3, coc, floorDisc, poly, proj, useStage} from './space';

/** Same classic rig: round head, real torso, stick limbs. Wardrobe separates present, memory and dream. */
const base = {skin: SKIN, skinShade: SKIN_SHADE, shoes: '#F7F5FB'};
const HE: Look = {...base, top: '#F6EAD2', topShade: '#D9C7A4', trim: '#8A7A5E', hair: '#17121C', legs: '#232838'};
const SHE: Look = {...base, top: '#F7D9DE', topShade: '#DDB0BB', trim: '#FFF8EE', hair: '#5A3322', long: true, legs: '#6F8FC4'};
export const JACKETS = {petrol: {k: 1, color: '#1F5E78', shade: '#143F55'}, cream: {k: 1, color: '#F3E3C6', shade: '#D8C29C'}, lavender: {k: 1, color: '#B7A3F0', shade: '#8F7CCB'}, denim: {k: 1, color: '#5D86BE', shade: '#456A9E'}};
const HeRig = make(HE, 'tee');
const SheRig = make(SHE, 'sweater');
const SheCreamRig = make({...SHE, top: '#FFF3DF', topShade: '#E3CDA6', trim: '#F4A0B8'}, 'sweater');
/** A stranger who shares only the hair (scene 1). */
const AlikeRig = make({...base, top: '#53C6C0', topShade: '#36948F', trim: '#EFFFFD', hair: '#5A3322', long: true, legs: '#2A3050'}, 'sweater');
/** The friendly date of scene 6. */
const FriendRig = make({...base, top: '#F2B84B', topShade: '#CB9130', trim: '#FFF6DE', hair: '#1B1424', hairStyle: 'bob', accent: '#FF7A8A', legs: '#2C3560'}, 'tee');

const EYES = {he: {iris: '#4A2E1C', iris2: '#8A5A34'}, she: {iris: '#8A5320', iris2: '#E9A65D', lashes: 1}, alike: {iris: '#2F6A66', iris2: '#7CC7BE', lashes: 1}, friend: {iris: '#2A2430', iris2: '#5B4A5E', lashes: 1}};

const TOPS = [['#377DFF', '#2459BC'], ['#D94F9E', '#A83576'], ['#6651B8', '#4A398C'], ['#F2B84B', '#C48F2C'], ['#2FA58F', '#1F7A69'], ['#E9724F', '#BC5233'], ['#E8E6F4', '#BDB9D2'], ['#2F3450', '#20243A'], ['#7BC6A4', '#579B7D'], ['#8C2F45', '#651F30']];
const HAIR = ['#151018', '#3E2418', '#8E3B22', '#D9A35A', '#2A1C16', '#6B4A8A', '#9A9AA8'];
const STYLE: Partial<Look>[] = [{}, {hairStyle: 'bob', accent: '#FFD166'}, {hairStyle: 'curly'}, {hairStyle: 'cap', accent: '#377DFF'}, {hairStyle: 'bun'}, {hairStyle: 'pony'}, {beanie: '#B5485E'}, {}, {hairStyle: 'cap', accent: '#2FA58F'}, {long: true, hair: '#D9A35A'}, {hairStyle: 'curly'}];
const CROWD = Array.from({length: 30}).map((_, i) => {
  const [top, topShade] = TOPS[(i * 7) % TOPS.length];
  const st = STYLE[(i * 5) % STYLE.length];
  return make({...base, top, topShade, trim: '#FFFFFF', hair: HAIR[(i * 3) % HAIR.length], legs: ['#1F2233', '#2F4270', '#3A2E40', '#5A5F70'][i % 4], ...st}, (['tee', 'sweater', 'hoodie'] as const)[i % 3]);
});

export type Who = 'he' | 'she' | 'sheCream' | 'alike' | 'friend' | number;
const RIGS = {he: HeRig, she: SheRig, sheCream: SheCreamRig, alike: AlikeRig, friend: FriendRig};

/** Planted steps. `dist` = distance travelled: the stance foot moves back exactly as fast as the body advances. */
const CYCLE = 250;
const q = CYCLE / 4;
const step = (p: number) => {
  const u = ((p % 1) + 1) % 1;
  if (u < 0.5) return {x: q - 4 * q * u, y: 0};
  const k = (u - 0.5) * 2;
  const e = k * k * (3 - 2 * k);
  return {x: -q + 2 * q * e, y: -34 * Math.sin(Math.PI * k)};
};
export const walkSide = (dist: number, dir: 1 | -1, k = 1): Pose => {
  const p = dist / CYCLE;
  const L = step(p);
  const R = step(p + 0.5);
  const sw = Math.cos(p * 2 * Math.PI) * 62 * k;
  return {
    footL: {x: dir * L.x * k - 8, y: L.y * k},
    footR: {x: dir * R.x * k + 8, y: R.y * k},
    bob: 6 * k * Math.abs(Math.sin(p * 2 * Math.PI)) - 5 * k,
    lean: 2.2 * dir * k,
    handL: {x: -58 - dir * sw, y: -284 - Math.abs(sw) * 0.28},
    handR: {x: 58 + dir * sw, y: -284 - Math.abs(sw) * 0.28},
  };
};
/** Walking towards (or away from) the lens: feet step in depth, weight shifts from side to side. */
export const walkFront = (dist: number, k = 1): Pose => {
  const p = dist / CYCLE;
  const L = step(p);
  const R = step(p + 0.5);
  const s = Math.sin(p * 2 * Math.PI);
  return {
    footL: {x: -34, y: L.y * 0.95 * k + L.x * 0.13 * k},
    footR: {x: 34, y: R.y * 0.95 * k + R.x * 0.13 * k},
    bob: 7 * k * Math.abs(s) - 5 * k,
    lean: 1.5 * s * k,
    headX: 4 * s * k,
    handL: {x: -98 + 8 * s * k, y: -276 - 26 * Math.max(0, s) * k},
    handR: {x: 98 + 8 * s * k, y: -276 - 26 * Math.max(0, -s) * k},
  };
};

/** Body outline as (x, height) pairs, used to cast a real projected shadow on the floor. */
const SIL: [number, number][] = [[-46, 0], [-40, 200], [-88, 250], [-90, 400], [-60, 446], [-98, 490], [-126, 565], [-90, 655], [0, 690], [90, 655], [126, 565], [98, 490], [60, 446], [90, 400], [88, 250], [40, 200], [46, 0], [24, 0], [16, 190], [-16, 190], [-24, 0]];

type AP = {
  who: Who;
  x: number;
  y?: number;
  z?: number;
  t: number;
  seed?: number;
  face?: FaceParams;
  gaze?: {x: number; y: number};
  turn?: number;
  pose?: Pose;
  seat?: number; // seat height: sits when given
  s?: number;
  back?: boolean;
  jacket?: keyof typeof JACKETS;
  talk?: number;
  closeEyes?: number;
  wind?: number;
  reflect?: EyeDetail['reflect'];
  dilate?: number;
  detail?: boolean;
  shadow?: boolean;
  mirror?: number; // wet-floor reflection opacity
  o?: number;
  sharp?: boolean;
  rimBoost?: number;
  over?: React.ReactNode;
  headphones?: number;
  phone?: number;
  sil?: string; // flat silhouette colour
};

/** One character in the 2.5D set: lit by the scene's lights, grounded by a projected shadow and (on wet floors) reflected. */
export const Actor: React.FC<AP> = ({who, x, y = 0, z = 0, t, seed, face = FACE.neutral, gaze = {x: 0, y: 0}, turn = 0, pose = {}, seat, s = 1, back, jacket, talk = 0, closeEyes = 0, wind = 0, reflect, dilate, detail, shadow = true, mirror = 0, o = 1, sharp, rimBoost = 0, over, headphones, phone, sil}) => {
  const ctx = useStage();
  const {cam, light} = ctx;
  const p = proj(cam, x, y, z);
  if (p.d < 60 || p.x < -420 * p.s * s || p.x > 1080 + 420 * p.s * s) return null;
  const R = typeof who === 'number' ? CROWD[who % CROWD.length] : RIGS[who];
  const sd = seed ?? (typeof who === 'number' ? 40 + who : {he: 5, she: 7, sheCream: 7, alike: 11, friend: 13}[who]);
  // local lamps add to the key light and pull the rim to their side
  let k = light.k;
  let dir: -1 | 1 = light.dir;
  let col = light.color;
  let slant = light.slant * -light.dir;
  let zs = light.depth ?? 0.25;
  let best = 0;
  (light.lamps ?? []).forEach((l) => {
    const d = Math.hypot(l.x - x, l.z - z);
    const a = l.k * Math.max(0, 1 - d / l.r) ** 1.5;
    k += a;
    if (a > best && a > light.k * 0.6) {
      best = a;
      dir = l.x >= x ? 1 : -1;
      col = l.color;
      slant = Math.max(-0.9, Math.min(0.9, (x - l.x) / 700));
      zs = Math.max(-0.7, Math.min(0.7, (z - l.z) / 700));
    }
  });
  const ps: Pose = seat ? {seat: 1, seatH: seat, ...pose} : pose;
  const det = detail ?? typeof who !== 'number';
  const eye: EyeDetail | undefined = det ? {...(typeof who === 'number' ? {iris: '#2F5F86', iris2: '#8FC4E8', lashes: 1} : EYES[who === 'sheCream' ? 'she' : who]), lightX: dir, dilate, reflect} : undefined;
  const rig: Partial<StickProps> & {headphones?: number; phone?: number} = {t, seed: sd, face, gaze, turn, pose: ps, back, talk, closeEyes, wind, rim: k + rimBoost, rimColor: col, lightSide: dir, shadow: false, eye, jacket: jacket ? JACKETS[jacket] : undefined, headphones, phone};

  const cap = seat ? 0 : 1;
  const sh: V3[] = SIL.map(([sx, sy]) => [x + sx * s * 0.9 + slant * sy * s, 0, z + zs * sy * s]);
  const b = coc(ctx, z);
  return (
    <>
      {shadow && y === 0 && !sil && (
        <Geo tight blur={3 + b + 3 * p.s} o={o}>
          {cap > 0 && <path d={poly(cam, sh)} fill="#1A1030" opacity={light.shadow} />}
          <path d={floorDisc(cam, x, z + 6, (seat ? 120 : 84) * s, 40 * s)} fill="#120A22" opacity={Math.min(0.6, light.shadow + 0.2)} />
        </Geo>
      )}
      {mirror > 0 && (
        <At x={x} y={0} z={z} o={mirror * o} extra={5 + 3 * p.s}>
          <g transform={`scale(${s} ${-s})`}><R {...(rig as StickProps)} x={0} y={0} /></g>
        </At>
      )}
      <At x={x} y={y} z={z} o={o} sharp={sharp} pad={260 * s} tint={!sil}>
        <g transform={`scale(${s})`} style={sil ? {filter: `brightness(0) opacity(0.9)`} : undefined}>
          <R {...(rig as StickProps)} x={0} y={0} />
          {over}
        </g>
      </At>
    </>
  );
};

/* ------------------------------------------------------------------ things seen inside the eyes */
/** Night city sliding across the pupil. */
export const cityReflect = (t: number, k = 1) => (s: number) => (
  <g opacity={k}>
    {[-7, -3.5, 0.5, 4.5, 8].map((x, i) => {
      const h = 5 + ((i * 37) % 5);
      return <rect key={i} x={x - 1.6 + Math.sin(t * 0.3) * 1.2} y={7 - h} width={3} height={h + 4} fill={['#377DFF', '#6651B8', '#D94F9E', '#53D9EA', '#6651B8'][i]} opacity={0.5} />;
    })}
    {Array.from({length: 9}).map((_, i) => {
      const x = (((i * 5.3 + t * (1.6 + (i % 3)) + s * 2) % 24) + 24) % 24 - 12;
      return <circle key={`b${i}`} cx={x} cy={3 + ((i * 2.9) % 6)} r={0.8 + (i % 3) * 0.35} fill={['#FFD18A', '#53D9EA', '#FF7AC0'][i % 3]} opacity={0.85} />;
    })}
  </g>
);
/** His silhouette against a warm sky, held in her pupils. */
export const himReflect = (k: number) => () => (
  <g opacity={k}>
    <ellipse cx={0} cy={5} rx={11} ry={8} fill="#FFB45E" opacity={0.75} />
    <circle cx={3.4} cy={2} r={2.2} fill="#FFF0D8" />
    <circle cx={-0.6} cy={2.6} r={2.5} fill="#1A0F14" />
    <rect x={-2.6} y={4.8} width={4} height={6} rx={1.7} fill="#1A0F14" />
    <path d="M -1.6 10 L -1.6 14 M 0.4 10 L 0.4 14" stroke="#1A0F14" strokeWidth={0.8} />
  </g>
);
export {FACE, faceAt, mixFace};
