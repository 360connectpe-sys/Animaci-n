import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lerp} from '../../por-esos-ojos/core/anim';
import {INK, Pose} from '../../colapso/components/Stickman';
import {At, Cam3, Geo, Light, Stage, rnd, sm, smooth} from '../components/space';
import {Actor, FACE, walkFront} from '../components/Actors';
import {Motes} from '../env/Sets';

/**
 * The universe inside her eye: iris fibres become rays of light and small living memories float at
 * their own depth. The camera glides between them.
 */
const L: Light = {dir: 1, color: '#FFC27A', k: 1.4, tint: [1, 0.96, 0.9], shadow: 0, slant: 0};
type Mem = {x: number; y: number; z: number; r: number; kind: number};
const MEMS: Mem[] = [
  {x: -300, y: -800, z: 420, r: 400, kind: 0},
  {x: 330, y: -330, z: 1080, r: 400, kind: 1},
  {x: -330, y: -820, z: 1740, r: 400, kind: 2},
  {x: 320, y: -340, z: 2400, r: 400, kind: 3},
  {x: 0, y: -600, z: 3500, r: 520, kind: 4},
];
const BG = [['#FFB08A', '#FFD79A'], ['#F4A0B8', '#FFE0B0'], ['#FFC27A', '#F7D9DE'], ['#E98A7A', '#FFD18A'], ['#F08A6A', '#FFE3A0']];

const Memory: React.FC<{m: Mem; t: number}> = ({m, t}) => {
  const k = m.kind;
  const s = 0.84;
  const feet = 385;
  const face = k === 1 || k === 2 ? FACE.happy : k === 3 ? {...FACE.tender, smile: 0.4} : FACE.smile;
  const near = [150, 170, 165, 92, 130][k];
  const his: Pose = k === 0 ? walkFront(t * 150) : k === 3 ? {tilt: 9, handR: {x: 190, y: -420}} : k === 1 ? {handR: {x: 150, y: -420 + 30 * Math.sin(t * 6)}} : {};
  const hers: Pose = k === 0 ? walkFront(t * 150 + 125) : k === 3 ? {tilt: -10, handL: {x: -190, y: -400}} : {};
  const id = `mem${k}`;
  // actors are drawn in the memory's own flat space: same z, positions relative to its centre
  return (
    <>
      <At x={m.x} y={m.y} z={m.z} tint={false} pad={m.r * 1.3}>
        <defs>
          <radialGradient id={`${id}g`}><stop offset="0.72" stopColor={BG[k][1]} stopOpacity={0} /><stop offset="0.9" stopColor="#FFE7B8" stopOpacity={0.9} /><stop offset="1" stopColor="#FFC27A" stopOpacity={0} /></radialGradient>
          <linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={BG[k][0]} /><stop offset="1" stopColor={BG[k][1]} /></linearGradient>
          <clipPath id={`${id}c`}><circle r={m.r} /></clipPath>
        </defs>
        <g clipPath={`url(#${id}c)`}>
          <rect x={-m.r} y={-m.r} width={m.r * 2} height={m.r * 2} fill={`url(#${id}s)`} />
          <circle cx={k % 2 ? 190 : -190} cy={-80} r={k === 4 ? 150 : 90} fill="#FFF6DE" opacity={0.9} />
          {[-360, -230, -90, 60, 200, 320].map((x, i) => <rect key={i} x={x} y={60 - rnd(i + k * 9) * 220} width={110} height={500} fill={INK} opacity={0.1 + 0.05 * (i % 2)} />)}
          <path d={`M ${-m.r} 210 Q 0 ${170 + k * 6} ${m.r} 210 L ${m.r} ${m.r} L ${-m.r} ${m.r} Z`} fill="#C97B5E" opacity={0.75} />
          {k === 2 && <g><rect x={-330} y={150} width={660} height={36} rx={10} fill="#8C5638" stroke={INK} strokeWidth={7} /></g>}
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={`d${i}`} cx={-300 + i * 120 + 20 * Math.sin(t + i)} cy={-260 + ((i * 97) % 200)} r={14} fill="#fff" opacity={0.4} />)}
        </g>
      </At>
      <Clipped m={m}>
        <Actor who="he" jacket={k === 3 ? 'denim' : 'cream'} x={m.x - near} y={m.y + feet} z={m.z} s={s} t={t} face={face} closeEyes={k === 3 ? 1 : 0} turn={k === 4 ? 0.35 : 0.6} gaze={{x: 0.7, y: k === 4 ? -0.3 : 0}} pose={his} talk={k === 1 ? Math.max(0, 0.4 * Math.sin(t * 10)) : 0} shadow={false} sharp />
        <Actor who={k % 2 ? 'sheCream' : 'she'} x={m.x + near} y={m.y + feet} z={m.z} s={s} t={t} face={face} closeEyes={k === 3 ? 1 : 0} turn={k === 4 ? -0.35 : -0.6} gaze={{x: -0.7, y: k === 4 ? -0.3 : 0}} pose={hers} wind={0.7} shadow={false} sharp />
      </Clipped>
      <At x={m.x} y={m.y} z={m.z - 4} tint={false} pad={m.r * 1.4} blend="screen">
        <circle r={m.r * 1.16} fill={`url(#${id}g)`} />
      </At>
    </>
  );
};
const CamCtx = React.createContext<Cam3>({x: 0, y: 0, z: 0, f: 1});
const Clipped: React.FC<{m: Mem; children: React.ReactNode}> = ({m, children}) => {
  const c = React.useContext(CamCtx);
  const d = m.z - c.z;
  if (d < 60) return null;
  const s = c.f / d;
  return <AbsoluteFill style={{clipPath: `circle(${(m.r * s).toFixed(1)}px at ${(540 + (m.x - c.x) * s).toFixed(1)}px ${(960 + (m.y - c.y) * s).toFixed(1)}px)`}}>{children}</AbsoluteFill>;
};

/** The camera leans towards whichever memory is closest. */
const track = (z: number, a: 'x' | 'y') => {
  let n = 0;
  let w = 1e-6;
  MEMS.forEach((m) => { const q = Math.exp(-(((m.z - z - 950) / 430) ** 2)); n += q * m[a]; w += q; });
  return n / w;
};
export const EyeWorld: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = Math.min(1, Math.max(0, (t - from) / (to - from)));
  const glide = k * 0.45 + smooth(k) * 0.55;
  const z = lerp(-700, 2560, glide);
  const cam: Cam3 = {x: track(z, 'x') * 0.72, y: -580 + (track(z, 'y') + 580) * 0.45, z, f: 1250};
  const open = sm(t, from - 0.1, from + 0.45);
  const close = sm(t, to - 0.45, to);
  return (
    <CamCtx.Provider value={cam}>
      <Stage cam={cam} focus={z + 1000} ap={8} light={L} bg="radial-gradient(circle at 50% 50%, #FFE2A8 0%, #E9A65D 24%, #A85A2C 58%, #4A2414 100%)">
        <Geo>
          {Array.from({length: 72}).map((_, i) => {
            const a = (i / 72) * Math.PI * 2 + 0.05 * Math.sin(t + i);
            const r0 = 150 + 60 * rnd(i) + 260 * k;
            const w = 0.012 + 0.018 * rnd(i + 7);
            return <path key={i} d={`M ${540 + Math.cos(a) * r0} ${960 + Math.sin(a) * r0} L ${540 + Math.cos(a - w) * 1500} ${960 + Math.sin(a - w) * 1500} L ${540 + Math.cos(a + w) * 1500} ${960 + Math.sin(a + w) * 1500} Z`} fill={i % 3 ? '#FFD99A' : '#7A3C1C'} opacity={i % 3 ? 0.2 : 0.28} />;
          })}
        </Geo>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,246,222,0.95) 0%, rgba(255,226,168,0.5) 16%, rgba(255,226,168,0) 40%)', mixBlendMode: 'screen'}} />
        <Motes t={t} c={['#FFF6DE', '#FFD18A', '#F4A0B8']} n={40} z0={z + 200} z1={z + 3200} o={0.9} />
        {[...MEMS].reverse().map((m) => {
          const d = m.z - z;
          const o = d < 560 ? Math.max(0, (d - 300) / 260) : d > 1500 ? Math.max(0, 1 - (d - 1500) / 600) : 1;
          return o <= 0 ? null : <AbsoluteFill key={m.kind} style={{opacity: o}}><Memory m={m} t={t} /></AbsoluteFill>;
        })}
        {/* pupil edge: we arrive through it and it closes softly behind us */}
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(8,4,8,0) ${lerp(14, 78, open) - 60 * close}%, rgba(12,6,8,0.96) ${lerp(50, 118, open) - 74 * close}%)`}} />
      </Stage>
    </CamCtx.Provider>
  );
};
