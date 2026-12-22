import React from 'react';
import {INK} from '../../colapso/components/Stickman';
import {At, Geo, V3, coc, mix, poly, proj, rnd, useStage} from '../components/space';
import {FarCity, Mood, NIGHT, SUNSET, Sky} from './Sets';

/** Box room in perspective. The back wall has real openings, so what is outside moves with its own parallax. */
export type RoomSpec = {X: number; H: number; Z: number; wall: string; side: string; floor: [string, string]; plank: string; ceil: string; holes: [number, number, number, number][]; frame: string};
export const Room: React.FC<{r: RoomSpec; grid?: number; children?: React.ReactNode}> = ({r, grid = 2}) => {
  const ctx = useStage();
  const {cam} = ctx;
  const n = Math.max(cam.z + 61, -3000);
  const rect = (x0: number, y0: number, x1: number, y1: number, z = r.Z) => poly(cam, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]);
  const id = `rm${r.floor[0].slice(1)}${r.wall.slice(1)}`;
  const b = coc(ctx, r.Z) * 0.75;
  const fy = proj(cam, 0, 0, r.Z).y;
  return (
    <>
      <Geo blur={b}>
        <defs>
          <linearGradient id={`${id}f`} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={fy} y2={Math.max(1920, fy + 300)}><stop offset="0" stopColor={r.floor[0]} /><stop offset="1" stopColor={r.floor[1]} /></linearGradient>
          <linearGradient id={`${id}w`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix(r.wall, INK, 0.22)} /><stop offset="0.6" stopColor={r.wall} /><stop offset="1" stopColor={mix(r.wall, INK, 0.12)} /></linearGradient>
        </defs>
        <path fillRule="evenodd" fill={`url(#${id}w)`} d={rect(-r.X, 0, r.X, -r.H) + r.holes.map((h) => rect(...h)).join('')} />
        <path d={rect(-r.X, 0, r.X, -46)} fill={mix(r.wall, INK, 0.4)} />
        {r.holes.map(([x0, y0, x1, y1], i) => (
          <g key={i}>
            <path fillRule="evenodd" fill={r.frame} d={rect(x0 - 26, y0 + 26, x1 + 26, y1 - 26) + rect(x0, y0, x1, y1)} />
            {Array.from({length: grid - 1}).map((_, k) => { const x = x0 + ((x1 - x0) * (k + 1)) / grid; return <path key={k} d={rect(x - 9, y0, x + 9, y1)} fill={r.frame} />; })}
            <path d={rect(x0 + (x1 - x0) * 0.08, y0, x0 + (x1 - x0) * 0.2, y1)} fill="#fff" opacity={0.1} />
            <path d={rect(x0 + (x1 - x0) * 0.24, y0, x0 + (x1 - x0) * 0.28, y1)} fill="#fff" opacity={0.1} />
            <path d={rect(x0 - 44, y0 + 60, x1 + 44, y0 + 26)} fill={mix(r.frame, '#FFFFFF', 0.25)} />
          </g>
        ))}
      </Geo>
      <Geo blur={b * 0.4}>
        <path d={poly(cam, [[-r.X, -r.H, n], [r.X, -r.H, n], [r.X, -r.H, r.Z], [-r.X, -r.H, r.Z]])} fill={r.ceil} />
        <path d={poly(cam, [[-r.X, 0, n], [-r.X, -r.H, n], [-r.X, -r.H, r.Z], [-r.X, 0, r.Z]])} fill={r.side} />
        <path d={poly(cam, [[r.X, 0, n], [r.X, -r.H, n], [r.X, -r.H, r.Z], [r.X, 0, r.Z]])} fill={mix(r.side, INK, 0.15)} />
        <path d={poly(cam, [[-r.X, 0, n], [r.X, 0, n], [r.X, 0, r.Z], [-r.X, 0, r.Z]])} fill={`url(#${id}f)`} />
        {Array.from({length: 21}).map((_, i) => { const x = -r.X + (i * 2 * r.X) / 20; return <path key={i} d={poly(cam, [[x, 0, n], [x + 5, 0, n], [x + 5, 0, r.Z], [x, 0, r.Z]])} fill={r.plank} opacity={0.5} />; })}
        {Array.from({length: 40}).map((_, i) => { const x = -r.X + Math.floor(rnd(i) * 20) * (r.X / 10); const z = n + rnd(i + 50) * (r.Z - n); return <path key={`p${i}`} d={poly(cam, [[x, 0, z], [x + r.X / 10, 0, z], [x + r.X / 10, 0, z + 6], [x, 0, z + 6]])} fill={r.plank} opacity={0.6} />; })}
      </Geo>
    </>
  );
};
/** Sun (or neon) coming through an opening: a shaft in the air and its patch on the floor. */
export const Shaft: React.FC<{hole: [number, number, number, number]; z: number; dx: number; dz: number; c: string; o?: number}> = ({hole: [x0, y0, x1, y1], z, dx, dz, c, o = 0.4}) => {
  const {cam} = useStage();
  const f = (x: number, y: number): V3 => [x + dx * -y, 0, z + dz * -y];
  const A: V3 = [x0, y1, z];
  const B: V3 = [x1, y1, z];
  return (
    <>
      <Geo blur={6} blend="screen" o={o}><path d={poly(cam, [f(x0, y0), f(x1, y0), f(x1, y1), f(x0, y1)])} fill={c} /></Geo>
      <Geo blur={26} blend="screen" o={o * 0.42}><path d={poly(cam, [A, B, f(x1, y1), f(x0, y1)])} fill={c} /></Geo>
    </>
  );
};

export const Table: React.FC<{x: number; z: number; w?: number; t: number; cups?: number[]; c?: string; steam?: boolean; o?: number}> = ({x, z, w = 300, t, cups = [-70, 70], c = '#A9683C', steam = true, o = 1}) => (
  <At x={x} z={z} pad={w} o={o}>
    <ellipse cx={0} cy={4} rx={150} ry={22} fill="#120A22" opacity={0.35} />
    <path d="M 0 -240 L 0 -16 M -90 0 Q 0 -40 90 0" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d="M 0 -240 L 0 -16" stroke="#5C3A28" strokeWidth={10} />
    <path d={`M ${-w} -250 Q ${-w} -216 0 -208 Q ${w} -216 ${w} -250 Z`} fill={mix(c, INK, 0.35)} stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={-252} rx={w} ry={36} fill={c} stroke={INK} strokeWidth={8} />
    <ellipse cx={-w * 0.2} cy={-258} rx={w * 0.62} ry={17} fill="#fff" opacity={0.13} />
    {cups.map((cx, i) => <Cup key={i} x={cx} y={-256} t={t + i * 1.7} steam={steam} c={i % 2 ? '#F4A0B8' : '#9ADDF4'} />)}
  </At>
);
export const Cup: React.FC<{x: number; y: number; t: number; s?: number; c?: string; steam?: boolean}> = ({x, y, t, s = 1, c = '#9ADDF4', steam = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={44} ry={11} fill="#FFF8EE" stroke={INK} strokeWidth={5} />
    <path d="M 26 -40 Q 54 -40 48 -18 Q 42 -6 24 -10" fill="none" stroke={INK} strokeWidth={9} />
    <path d="M -30 -54 L 30 -54 Q 30 0 0 0 Q -30 0 -30 -54 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={0} cy={-54} rx={30} ry={8} fill="#7A4A2E" stroke={INK} strokeWidth={5} />
    <path d="M -20 -40 Q -18 -20 -8 -10" stroke="#fff" strokeWidth={5} opacity={0.5} fill="none" strokeLinecap="round" />
    {steam && [0, 1, 2].map((i) => { const k = (t * 0.35 + i / 3) % 1; return <path key={i} d={`M ${-10 + i * 10} ${-64 - k * 80} q ${14 * Math.sin(t * 1.6 + i)} -18 0 -36 q ${-14 * Math.sin(t * 1.6 + i)} -18 0 -36`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.45 * Math.sin(k * Math.PI)} strokeLinecap="round" />; })}
  </g>
);
export const Pendant: React.FC<{x: number; z: number; H: number; c?: string; t: number; drop?: number}> = ({x, z, H, c = '#FFD18A', t, drop = 420}) => (
  <>
    <At x={x} y={-H} z={z} pad={300}>
      <g transform={`rotate(${Math.sin(t * 0.8 + x) * 1.2})`}>
        <path d={`M 0 0 L 0 ${drop}`} stroke={INK} strokeWidth={8} />
        <path d={`M -84 ${drop + 74} Q -76 ${drop} 0 ${drop - 6} Q 76 ${drop} 84 ${drop + 74} Z`} fill="#D9663F" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <ellipse cx={0} cy={drop + 76} rx={82} ry={14} fill="#FFF6DE" stroke={INK} strokeWidth={6} />
      </g>
    </At>
    <At x={x} y={-H} z={z} tint={false} blend="screen" pad={500}><defs><radialGradient id="pend"><stop offset="0" stopColor={c} stopOpacity={0.8} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={0} cy={drop + 90} r={330} fill="url(#pend)" opacity={0.6} /></At>
  </>
);
export const Plant: React.FC<{x: number; z: number; t: number; s?: number; c?: [string, string]; y?: number}> = ({x, z, t, s = 1, c = ['#2F7D66', '#6CC39A'], y = 0}) => (
  <At x={x} y={y} z={z} pad={260 * s}>
    <g transform={`scale(${s})`}>
      {[-70, -44, -18, 12, 38, 66].map((a, i) => { const w = Math.sin(t * 0.9 + i) * 2.5; return <g key={i} transform={`translate(0 -110) rotate(${a + w})`}><path d={`M 0 0 Q -46 -120 0 ${-230 - (i % 3) * 40} Q 46 -120 0 0 Z`} fill={c[i % 2]} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={`M 0 -10 L 0 ${-190 - (i % 3) * 40}`} stroke={INK} strokeWidth={3} opacity={0.4} /></g>; })}
      <path d="M -70 -120 L 70 -120 L 54 0 L -54 0 Z" fill="#E9A65D" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -62 -90 L 62 -90" stroke="#fff" strokeWidth={8} opacity={0.35} />
    </g>
  </At>
);
export const Chair: React.FC<{x: number; z: number; c?: string}> = ({x, z, c = '#8C5638'}) => (
  <At x={x} z={z} pad={200}>
    <path d="M -80 0 L -76 -160 M 80 0 L 76 -160" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M -84 -160 L -96 -420 Q 0 -460 96 -420 L 84 -160 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -50 -190 L -58 -400 M 0 -190 L 0 -414 M 50 -190 L 58 -400" stroke={INK} strokeWidth={6} opacity={0.35} />
  </At>
);

/* ================================================================== cafés */
export const CAFE: RoomSpec = {X: 1250, H: 1500, Z: 1250, wall: '#C98A62', side: '#A96A4C', floor: ['#D79A66', '#7A4630'], plank: '#6A3A28', ceil: '#6A3F34', frame: '#5A3328', holes: [[-1010, -330, -90, -1230], [90, -330, 1010, -1230]]};
export const CAFE_N: RoomSpec = {...CAFE, wall: '#5A3A66', side: '#472E5C', floor: ['#6A4A7A', '#281C3E'], plank: '#22163A', ceil: '#2A1C3C', frame: '#2C1C3C'};
export const CafeSet: React.FC<{t: number; night?: boolean}> = ({t, night}) => {
  const m: Mood = night ? NIGHT : SUNSET;
  const r = night ? CAFE_N : CAFE;
  const ctx = useStage();
  return (
    <>
      <Sky m={m} t={t} sun={night ? undefined : [300, 330]} />
      <FarCity m={m} t={t} zs={[14000, 7000, 4200]} k={1.1} />
      {night && <Geo blur={coc(ctx, 2600)} blend="screen">{Array.from({length: 22}).map((_, i) => { const p = proj(ctx.cam, ((rnd(i) * 4200 + t * (i % 2 ? 130 : -90)) % 4200 + 4200) % 4200 - 2100, -60 - rnd(i + 9) * 500, 2600); return <circle key={i} cx={p.x} cy={p.y} r={14 + rnd(i) * 20} fill={['#FFD18A', '#FF6FB5', '#53D9EA'][i % 3]} opacity={0.7} />; })}</Geo>}
      <Room r={r} grid={3} />
      {!night && r.holes.map((h, i) => <Shaft key={i} hole={h} z={r.Z} dx={0.45} dz={-0.95} c="#FFD18A" o={0.42} />)}
      {/* shelves and frames on the back wall pier */}
      <Pendant x={-620} z={760} H={r.H} t={t} />
      <Pendant x={600} z={680} H={r.H} t={t} drop={380} />
      <Plant x={-1050} z={980} t={t} s={1.6} />
      <Plant x={1080} z={900} t={t} s={1.5} />
    </>
  );
};
