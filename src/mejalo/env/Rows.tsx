import React from 'react';
import {INK} from '../../colapso/components/Stickman';
import {MONT} from '../../aquelnap/fonts';
import {At, Geo, floorDisc, mix, poly, proj, rnd, useStage} from '../components/space';
import {Mood} from './Sets';

const SIG = ['CAFÉ', 'FLORES', 'LIBROS', 'PAN', 'HELADOS', 'CINE', 'DISCOS'];
const COL = ['#D94F9E', '#377DFF', '#F2B84B', '#2FA58F', '#E9724F', '#8054D6'];
/** Facades parallel to the picture plane (for lateral travelling shots). */
export const FacadeRow: React.FC<{m: Mood; t: number; z: number; from?: number; n?: number; w?: number; seed?: number; stalls?: boolean}> = ({m, t, z, from = -3600, n = 9, w = 860, seed = 0}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const k = i + seed;
      const h = 1500 + rnd(k * 9) * 1100;
      const c = mix(m.walls[k % m.walls.length], m.fog, Math.min(0.5, z / 7000));
      const a = COL[k % COL.length];
      const shop = m.lit[k % m.lit.length];
      const night = m.wet > 0;
      return (
        <At key={i} x={from + i * w} z={z} tint={false} pad={w}>
          <rect x={-w / 2} y={-h} width={w} height={h} fill={c} />
          <rect x={-w / 2} y={-h} width={60} height={h} fill={INK} opacity={0.14} />
          <rect x={w / 2 - 60} y={-h} width={60} height={h} fill="#fff" opacity={0.1} />
          <rect x={-w / 2 - 14} y={-h - 26} width={w + 28} height={44} fill={mix(c, '#FFFFFF', 0.25)} />
          {Array.from({length: 4}).map((_, r) => Array.from({length: 4}).map((__, q) => {
            const y = -h + 110 + r * 250;
            if (y > -800) return null;
            const on = rnd(k * 31 + r * 7 + q * 3) < m.litK;
            return (
              <g key={`${r}${q}`} transform={`translate(${-w / 2 + 90 + q * ((w - 180) / 3.55)} ${y})`}>
                <rect x={-8} y={-8} width={136} height={176} fill={mix(c, '#FFFFFF', 0.3)} />
                <rect width={120} height={160} fill={on ? m.lit[(q + r) % 2] : m.dark} />
                <path d="M 60 0 L 60 160 M 0 70 L 120 70" stroke={mix(c, INK, 0.35)} strokeWidth={7} />
                <path d="M 8 0 L 50 0 L 8 90 Z" fill="#fff" opacity={night ? 0.1 : 0.35} />
                <rect x={-14} y={166} width={148} height={14} fill={mix(c, '#FFFFFF', 0.4)} />
              </g>
            );
          }))}
          <rect x={-w / 2} y={-700} width={w} height={24} fill={mix(c, INK, 0.3)} />
          <rect x={-w / 2 + 60} y={-520} width={w - 330} height={450} fill={shop} />
          <rect x={-w / 2 + 60} y={-190} width={w - 330} height={120} fill={mix(a, INK, 0.2)} opacity={0.45} />
          {[0, 1, 2, 3].map((q) => <g key={q} transform={`translate(${-w / 2 + 130 + q * 125} -190)`}><rect x={-34} y={-70 - (q % 2) * 50} width={68} height={70 + (q % 2) * 50} rx={12} fill={COL[(k + q + 1) % 6]} opacity={0.8} /><circle cx={0} cy={-90 - (q % 2) * 50} r={18} fill="#fff" opacity={0.7} /></g>)}
          <path d={`M ${-w / 2 + 80} -520 L ${-w / 2 + 230} -520 L ${-w / 2 + 80} -260 Z`} fill="#fff" opacity={0.22} />
          <rect x={w / 2 - 230} y={-480} width={150} height={480} fill={mix(a, INK, 0.25)} stroke={mix(c, INK, 0.5)} strokeWidth={10} />
          <rect x={w / 2 - 205} y={-450} width={100} height={230} fill={shop} opacity={0.85} />
          <path d={`M ${-w / 2 + 30} -600 L ${w / 2 - 240} -600 L ${w / 2 - 210} -480 L ${-w / 2} -480 Z`} fill={a} />
          {Array.from({length: 5}).map((_, q) => { const x0 = -w / 2 + 30 + q * ((w - 270) / 5); return <path key={q} d={`M ${x0} -600 L ${x0 + (w - 270) / 10} -600 L ${x0 + (w - 270) / 10 - 8} -480 L ${x0 - 14} -480 Z`} fill="#FFF8EE" opacity={0.85} />; })}
          <rect x={-w / 2 + 150} y={-692} width={w - 470} height={78} rx={14} fill={mix(c, INK, 0.55)} />
          <text x={-w / 2 + 150 + (w - 470) / 2} y={-634} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={52} fill={night ? '#FFF0C8' : '#FFF8EE'} opacity={night && k % 4 === 1 ? 0.8 + 0.2 * Math.sin(t * 11) : 1}>{SIG[k % SIG.length]}</text>
        </At>
      );
    })}
  </>
);

/** Big station hall: arched windows, board, stairs, columns at several depths. */
export const Station: React.FC<{t: number}> = ({t}) => {
  const {cam} = useStage();
  const S = ['#2B3A78', '#22305F', '#3A4C9A'];
  const rows = ['NORTE  21:04', 'CENTRO 21:07', 'PLAYA  21:12', 'SUR    21:15'];
  return (
    <>
      <Geo>
        <defs>
          <linearGradient id="stw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1B2454" /><stop offset="0.55" stopColor="#4457A8" /><stop offset="1" stopColor="#5B5FB8" /></linearGradient>
          <linearGradient id="stf" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={proj(cam, 0, 0, 2600).y} y2={1920}><stop offset="0" stopColor="#7E86D6" /><stop offset="0.3" stopColor="#4A55A6" /><stop offset="1" stopColor="#1C2452" /></linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#stw)" />
        <path d={poly(cam, [[-9000, 0, cam.z + 61], [9000, 0, cam.z + 61], [9000, 0, 2600], [-9000, 0, 2600]])} fill="url(#stf)" />
        {Array.from({length: 26}).map((_, i) => <path key={i} d={poly(cam, [[-9000, 0, 2500 - i * 240], [9000, 0, 2500 - i * 240], [9000, 0, 2490 - i * 240], [-9000, 0, 2490 - i * 240]])} fill="#A9B4FF" opacity={0.22} />)}
        {Array.from({length: 40}).map((_, i) => <path key={`x${i}`} d={poly(cam, [[-6000 + i * 300, 0, cam.z + 61], [-5992 + i * 300, 0, cam.z + 61], [-5992 + i * 300, 0, 2600], [-6000 + i * 300, 0, 2600]])} fill="#A9B4FF" opacity={0.16} />)}
      </Geo>
      {Array.from({length: 11}).map((_, i) => (
        <At key={i} x={-4500 + i * 900} z={2600} tint={false} pad={460}>
          <rect x={-450} y={-3200} width={900} height={3200} fill={i % 2 ? S[0] : '#2F4085'} />
          <path d="M -320 -420 L -320 -1500 Q -320 -1840 0 -1840 Q 320 -1840 320 -1500 L 320 -420 Z" fill="#0F1740" />
          <path d="M -290 -450 L -290 -1490 Q -290 -1810 0 -1810 Q 290 -1810 290 -1490 L 290 -450 Z" fill="#6651B8" />
          {[-240, -120, 10, 130].map((x, q) => <rect key={q} x={x} y={-760 - ((i * 7 + q * 5) % 6) * 90} width={110} height={900} fill="#2A2470" />)}
          {Array.from({length: 14}).map((_, q) => <rect key={`w${q}`} x={-220 + (q % 7) * 66} y={-700 + Math.floor(q / 7) * 110} width={26} height={34} fill={q % 3 ? '#FFD18A' : '#53D9EA'} opacity={rnd(q + i * 5) > 0.4 ? 0.9 : 0.1} />)}
          <path d="M 0 -1810 L 0 -450 M -290 -1100 L 290 -1100 M -290 -1450 L 290 -1450 M -145 -1770 L -145 -450 M 145 -1770 L 145 -450" stroke="#1B2454" strokeWidth={16} />
          <rect x={-450} y={-300} width={900} height={300} fill="#1F2A62" />
        </At>
      ))}
      {/* stairs with depth */}
      <Geo>
        {Array.from({length: 11}).map((_, i) => { const z = 2500 - (10 - i) * 0 - i * 0 - (10 - i) * 80; const h = -(i + 1) * 78; const x0 = 900; const x1 = 2300; return <g key={i}><path d={poly(cam, [[x0, h, 1600 + i * 80], [x1, h, 1600 + i * 80], [x1, h + 78, 1600 + i * 80], [x0, h + 78, 1600 + i * 80]])} fill={i % 2 ? '#6E7AD0' : '#5E69BE'} /><path d={poly(cam, [[x0, h, 1600 + i * 80], [x1, h, 1600 + i * 80], [x1, h, 1680 + i * 80], [x0, h, 1680 + i * 80]])} fill="#A9B4FF" opacity={z ? 0.9 : 1} /></g>; })}
      </Geo>
      <At x={200} y={-1500} z={1500} pad={620} tint={false}>
        <path d="M -300 -900 L -300 -150 M 300 -900 L 300 -150" stroke={INK} strokeWidth={14} />
        <rect x={-460} y={-170} width={920} height={440} rx={26} fill="#0B0F28" stroke={INK} strokeWidth={12} />
        {rows.map((r, i) => <text key={i} x={-410} y={-80 + i * 96} fontFamily="monospace" fontWeight={700} fontSize={76} fill={i === Math.floor(t * 0.8) % 4 ? '#FFFFFF' : '#FFC76B'} style={{whiteSpace: 'pre'}}>{r}</text>)}
      </At>
      <At x={-1000} y={-1650} z={1700} pad={260} tint={false}>
        <circle r={190} fill="#FFF6DE" stroke={INK} strokeWidth={20} />
        {Array.from({length: 12}).map((_, i) => <path key={i} d="M 0 -160 L 0 -134" stroke={INK} strokeWidth={10} transform={`rotate(${i * 30})`} />)}
        <path d="M 0 0 L 0 -92" stroke={INK} strokeWidth={16} strokeLinecap="round" transform="rotate(272)" /><path d="M 0 0 L 0 -138" stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${20 + t * 6})`} />
      </At>
    </>
  );
};
export const Column: React.FC<{x: number; z: number; c?: string}> = ({x, z, c = '#5B6AC4'}) => {
  const {cam} = useStage();
  return (
    <>
      <Geo tight blur={8}><path d={floorDisc(cam, x - 60, z, 220, 90)} fill="#0A0A2A" opacity={0.5} /></Geo>
      <At x={x} z={z} pad={200} tint={false}>
        <rect x={-120} y={-3600} width={240} height={3600} fill={c} stroke={INK} strokeWidth={9} />
        <rect x={40} y={-3600} width={76} height={3600} fill="#FF9CCB" opacity={0.28} />
        <rect x={-116} y={-3600} width={60} height={3600} fill={INK} opacity={0.25} />
        <rect x={-150} y={-120} width={300} height={120} fill={mix(c, INK, 0.3)} stroke={INK} strokeWidth={9} />
        <rect x={-78} y={-1040} width={156} height={420} rx={12} fill="#0F1740" stroke={INK} strokeWidth={7} />
        <rect x={-64} y={-1026} width={128} height={392} rx={8} fill="#D94F9E" /><circle cx={0} cy={-870} r={44} fill="#FFD18A" /><rect x={-44} y={-760} width={88} height={14} rx={7} fill="#fff" /><rect x={-30} y={-730} width={60} height={10} rx={5} fill="#fff" opacity={0.8} />
      </At>
    </>
  );
};
export const Stall: React.FC<{x: number; z: number; i: number; t: number}> = ({x, z, i, t}) => (
  <At x={x} z={z} pad={330}>
    <ellipse cx={0} cy={4} rx={280} ry={26} fill="#120A22" opacity={0.25} />
    <path d="M -240 0 L -240 -640 M 240 0 L 240 -640" stroke={INK} strokeWidth={18} />
    <rect x={-250} y={-260} width={500} height={260} fill="#C98A62" stroke={INK} strokeWidth={9} />
    {Array.from({length: 22}).map((_, q) => <circle key={q} cx={-215 + (q % 11) * 43} cy={-275 - Math.floor(q / 11) * 34} r={26} fill={[['#FF8A5A', '#FFB45E'], ['#E2546A', '#F28A9A'], ['#8FCB6A', '#C8E28A']][i % 3][q % 2]} stroke={INK} strokeWidth={4} />)}
    <path d={`M -290 -620 Q 0 ${-790 + 6 * Math.sin(t * 1.4)} 290 -620 L 270 -540 L -270 -540 Z`} fill={COL[(i * 2) % 6]} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {[-180, -60, 60, 180].map((q) => <path key={q} d={`M ${q - 30} -690 L ${q + 30} -690 L ${q + 34} -542 L ${q - 34} -542 Z`} fill="#FFF8EE" opacity={0.8} />)}
  </At>
);
