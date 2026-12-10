import React from 'react';
import {Layer, rng} from '../../por-esos-ojos/core/camera';
import {INK} from '../../colapso/components/Stickman';
import {mix} from '../../colapso/components/ParkBackground';
import {Skyline, Stars, StringLights} from '../../lacancion/env/Places';
import {Glow} from '../../aquelnap/env/World';
import {NIGHT, WARM} from '../data/timeline';

const N = NIGHT;
const Wm = WARM;

/* ================================================================== sky over a day (0 night … 0.25 dawn … 0.5 noon … 0.75 sunset … 1 night) */
const SKY: [number, string, string, string][] = [
  [0, '#0A0E3A', N.electric, N.magenta],
  [0.25, '#7A6AD0', Wm.coral, Wm.peach],
  [0.5, '#4AA8FF', '#8FD4FF', '#DFF4FF'],
  [0.75, '#5A3AA8', Wm.sunset, Wm.gold],
  [1, '#0A0E3A', N.electric, N.magenta],
];
export const skyAt = (d: number) => {
  const x = ((d % 1) + 1) % 1;
  for (let i = 1; i < SKY.length; i++)
    if (x <= SKY[i][0]) {
      const k = (x - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0]);
      return [1, 2, 3].map((j) => mix(SKY[i - 1][j] as string, SKY[i][j] as string, k));
    }
  return [SKY[0][1], SKY[0][2], SKY[0][3]];
};
/** 1 at night, 0 at noon. */
export const nightness = (d: number) => {
  const x = ((d % 1) + 1) % 1;
  return Math.min(1, Math.abs(x - 0.5) * 2.4 - 0.1);
};

/* ================================================================== his room (night, vivid, lived-in) */
export const ROOM = {feetY: 1800, bedSeat: 380, deskSeat: 175, deskX: -470, doorX: 1700, x: 540};
type RoomProps = {
  t: number;
  day?: number; // sky phase (see skyAt), 1 = night
  v?: number; // night variant: objects slightly moved, clock, mug…
  clock?: string;
  lamp?: number; // bedside lamp 0..1
  monitor?: number; // computer screen light 0..1
  door?: number; // 0 closed … 1 open
  doorLight?: number; // warm light behind the door
  cal?: number; // calendar page index (fractional = page flipping)
  warm?: number; // warm memory grade of the room 0..1
  phoneStand?: number; // phone on the nightstand lights up
};
export const HisRoom: React.FC<RoomProps> = ({t, day = 1, v = 0, clock = '3:47', lamp = 1, monitor = 0.6, door = 0, doorLight = 0, cal = 0, warm = 0, phoneStand = 0}) => {
  const [s0, s1, s2] = skyAt(day);
  const nk = Math.max(0, nightness(day));
  const wall0 = mix(mix('#120E3A', '#5A4A9A', 1 - nk), '#5A2E3A', warm);
  const wall1 = mix(mix('#2A1A6A', '#8A7AC8', 1 - nk), '#8A4A4A', warm);
  const floor = mix(mix('#1E1450', '#4A3E8A', 1 - nk), '#5A3430', warm);
  const r = rng(11 + v);
  const curtain = (x0: number, w: number, seed: number) => {
    const sw = (k: number) => Math.sin(t * 0.9 + seed + k) * 12 * k;
    return (
      <g>
        <path d={`M ${x0} 190 L ${x0 + w} 190 Q ${x0 + w + sw(1)} 700 ${x0 + w + sw(1.6) + 16} 1230 Q ${x0 + w / 2 + sw(1.5)} 1252 ${x0 + sw(1.3)} 1230 Q ${x0 - 6 + sw(0.7)} 700 ${x0} 190 Z`} fill={mix(N.violet, Wm.coral, warm)} stroke={INK} strokeWidth={6} opacity={0.94} />
        {[0.3, 0.6].map((k, i) => <path key={i} d={`M ${x0 + w * k} 200 Q ${x0 + w * k + sw(0.8)} 700 ${x0 + w * k + sw(1.4)} 1226`} stroke={mix('#4A2AA8', '#A04A5A', warm)} strokeWidth={7} fill="none" />)}
      </g>
    );
  };
  const calPage = Math.floor(cal);
  const flip = cal - calPage;
  return (
    <g>
      <defs>
        <linearGradient id="hr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wall0} />
          <stop offset="1" stopColor={wall1} />
        </linearGradient>
        <linearGradient id="hr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s0} />
          <stop offset="0.7" stopColor={s1} />
          <stop offset="1" stopColor={s2} />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-800} width={3800} height={3200} fill="url(#hr-wall)" />
      {/* wall texture: soft vertical stripes */}
      {Array.from({length: 26}).map((_, i) => <rect key={i} x={-1300 + i * 150} y={0} width={70} height={1500} fill="#ffffff" opacity={0.018} />)}
      {/* LED strip along the ceiling */}
      <rect x={-1300} y={110} width={3800} height={10} fill={mix(N.pink, Wm.gold, warm)} opacity={0.4 + 0.6 * nk} />
      <rect x={-1300} y={80} width={3800} height={130} fill={mix(N.pink, Wm.gold, warm)} opacity={0.22 * nk} filter="url(#blur24)" />
      {/* window */}
      <svg x={170} y={230} width={740} height={970} viewBox="170 230 740 970" overflow="hidden">
        <rect x={170} y={230} width={740} height={970} fill="url(#hr-sky)" />
        <Layer depth={0.15}>
          <g opacity={nk}>
            <Stars t={t} n={50} />
            <Glow x={700} y={410} r={200} c="#E8E2FF" o={0.4} />
            <circle cx={700} cy={410} r={84} fill="#F4F0FF" />
            <circle cx={676} cy={392} r={14} fill="#DCD4F4" />
            <circle cx={724} cy={440} r={10} fill="#DCD4F4" />
          </g>
          {(() => {
            const x = ((day % 1) + 1) % 1;
            const sunK = Math.max(0, 1 - nk * 1.4);
            const sx = 220 + 600 * Math.min(1, Math.max(0, (x - 0.2) / 0.6));
            const sy = 1000 - 560 * Math.sin(Math.min(1, Math.max(0, (x - 0.2) / 0.6)) * Math.PI);
            return (
              <g opacity={sunK}>
                <Glow x={sx} y={sy} r={220} c={Wm.gold} o={0.55} />
                <circle cx={sx} cy={sy} r={70} fill="#FFF2C8" />
              </g>
            );
          })()}
          {[[300, 560, 160], [620, 680, 120], [420, 800, 140]].map(([x, y, w], i) => <ellipse key={i} cx={x + ((t * 14 + i * 80 + day * 900) % 240) - 120} cy={y} rx={w} ry={26} fill={mix('#C8A2FF', '#FFFFFF', 1 - nk)} opacity={0.35} />)}
          <Skyline t={t} base={1210} seed={91} n={12} w={66} x0={160} hMin={160} hMax={440} fill={mix('#160F4A', '#5A6AA8', 1 - nk)} win={N.cyan} winK={0.15 + 0.6 * nk} />
          <Skyline t={t} base={1220} seed={92} n={9} w={90} x0={150} hMin={80} hMax={240} fill={mix('#100A36', '#3A4A88', 1 - nk)} win={Wm.gold} winK={0.1 + 0.7 * nk} />
        </Layer>
        {/* rain-free glass reflection */}
        <path d="M 200 1200 L 420 230 L 500 230 L 280 1200 Z" fill="#ffffff" opacity={0.05} />
      </svg>
      <rect x={170} y={230} width={740} height={970} fill="none" stroke="#0B0820" strokeWidth={24} />
      <path d="M 540 230 L 540 1200 M 170 715 L 910 715" stroke="#0B0820" strokeWidth={14} />
      <rect x={150} y={1196} width={780} height={26} rx={6} fill={mix('#3A2A8A', '#8A5A4A', warm)} stroke={INK} strokeWidth={5} />
      {curtain(50, 170, 0)}
      {curtain(860, 170, 2)}
      {/* window light spilling on the floor */}
      <path d={`M 180 1500 L 900 1500 L 1100 2000 L 0 2000 Z`} fill={nk > 0.5 ? '#9DB8FF' : '#FFF2C8'} opacity={0.06} />

      {/* ---- left wall: calendar, shelf, desk with computer */}
      <g transform="translate(-120 520)">
        <rect x={-80} y={-30} width={160} height={190} rx={8} fill="#FFF8EE" stroke={INK} strokeWidth={5} />
        <rect x={-80} y={-30} width={160} height={46} rx={8} fill={N.pink} stroke={INK} strokeWidth={5} />
        <text x={0} y={4} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={26} fill="#fff">
          {['MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPT.', 'OCT.'][calPage % 8]}
        </text>
        {Array.from({length: 20}).map((_, i) => {
          const crossed = i < 6 + calPage * 3;
          const x = -62 + (i % 5) * 31;
          const y = 32 + Math.floor(i / 5) * 30;
          return (
            <g key={i}>
              <rect x={x} y={y} width={22} height={20} fill="#E8E2F4" />
              {crossed && <path d={`M ${x} ${y} L ${x + 22} ${y + 20} M ${x + 22} ${y} L ${x} ${y + 20}`} stroke={N.pink} strokeWidth={3} />}
            </g>
          );
        })}
        {flip > 0.02 && (
          <path d={`M -80 16 L 80 16 L 80 ${16 + 144 * (1 - flip)} Q 0 ${16 + 144 * (1 - flip) - 60 * Math.sin(flip * Math.PI)} -80 ${16 + 144 * (1 - flip)} Z`} fill="#FFF8EE" stroke={INK} strokeWidth={4} opacity={1 - flip * 0.4} />
        )}
      </g>
      <g transform="translate(-480 760)">
        <rect x={-300} y={0} width={560} height={22} fill={mix('#3A2A8A', '#8A5A4A', warm)} stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={-280 + i * 44 + (i > 3 ? 30 : 0)} y={-120 + (i % 3) * 10} width={36} height={120 - (i % 3) * 10} rx={4} fill={[N.cyan, N.pink, Wm.gold, N.violet, Wm.coral, N.electric, Wm.peach][i]} stroke={INK} strokeWidth={4} transform={i === 6 ? `rotate(14 ${-280 + i * 44 + 30} 0)` : undefined} />
        ))}
        <path d="M 120 0 Q 150 -70 200 -60 Q 230 -40 220 0" fill="#2E7A6A" stroke={INK} strokeWidth={4} />
        <rect x={150} y={-20} width={60} height={20} fill="#C86A4A" stroke={INK} strokeWidth={4} />
      </g>
      <g transform={`translate(${ROOM.deskX} 0)`}>
        {/* monitor glow on the wall */}
        <Glow x={0} y={1270} r={300} c={N.cyan} o={0.3 * monitor} />
        <rect x={-130} y={1140} width={260} height={170} rx={12} fill="#0B0820" stroke={INK} strokeWidth={7} />
        <rect x={-116} y={1154} width={232} height={142} rx={6} fill={mix('#1A1A4A', '#8FE6FF', monitor * 0.8)} />
        {monitor > 0.2 && [0, 1, 2, 3].map((i) => <rect key={i} x={-100} y={1172 + i * 28} width={120 + ((i * 53) % 80)} height={10} rx={4} fill="#ffffff" opacity={0.35 * monitor} />)}
        <path d="M -20 1310 L -30 1360 M 20 1310 L 30 1360" stroke={INK} strokeWidth={10} />
        <rect x={-320} y={1360} width={620} height={26} fill={mix('#3A2A8A', '#8A5A4A', warm)} stroke={INK} strokeWidth={6} />
        <path d="M -300 1386 L -300 1800 M 280 1386 L 280 1800" stroke={INK} strokeWidth={14} />
        <rect x={-110} y={1338} width={170} height={20} rx={6} fill="#2A2460" stroke={INK} strokeWidth={4} />
        {/* mug with steam (variant moves it) */}
        <g transform={`translate(${150 + v * 26} 1300)`}>
          <rect x={-26} y={0} width={52} height={58} rx={8} fill={[Wm.coral, N.cyan, '#F7F5FB'][v % 3]} stroke={INK} strokeWidth={5} />
          <path d="M 26 12 Q 46 20 26 40" stroke={INK} strokeWidth={5} fill="none" />
          {[0, 1].map((k) => {
            const q = (t * 0.4 + k * 0.5) % 1;
            return <path key={k} d={`M ${-6 + k * 12} ${-6 - q * 60} q 10 -16 0 -32`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.3 * Math.sin(q * Math.PI)} />;
          })}
        </g>
        {/* headphones on the desk */}
        <path d={`M ${-250 - v * 10} 1356 Q ${-210 - v * 10} 1270 ${-150 - v * 10} 1356`} stroke="#1E1A2C" strokeWidth={14} fill="none" />
        {[-250, -150].map((x) => <rect key={x} x={x - 18 - v * 10} y={1320} width={36} height={40} rx={14} fill="#1E1A2C" stroke={INK} strokeWidth={4} />)}
        {/* chair */}
        <rect x={-90} y={1460} width={180} height={300} rx={40} fill="#2A1E6A" stroke={INK} strokeWidth={7} opacity={0.9} />
        <rect x={-110} y={1600} width={220} height={34} rx={14} fill="#221858" stroke={INK} strokeWidth={6} />
        <path d="M 0 1634 L 0 1760 M -70 1790 L 70 1790" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      </g>

      {/* ---- right wall: photo strip, poster */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${1180 + i * 22} ${470 + i * 160}) rotate(${-6 + i * 6 + (v % 2) * 2})`}>
          <rect x={-62} y={-72} width={124} height={144} fill="#FFF2D8" stroke={INK} strokeWidth={4} />
          <rect x={-52} y={-62} width={104} height={98} fill={[Wm.coral, Wm.sunset, Wm.lilac][i]} />
          <circle cx={-18} cy={-20} r={14} fill="#FFF8EF" stroke={INK} strokeWidth={3} />
          <circle cx={18} cy={-20} r={14} fill="#FFF8EF" stroke={INK} strokeWidth={3} />
          <rect x={-30} y={-4} width={24} height={30} rx={8} fill="#17141F" />
          <rect x={6} y={-4} width={24} height={30} rx={8} fill="#EEDDBF" />
        </g>
      ))}
      <StringLights t={t} x0={1080} x1={1440} y={380} sag={50} n={7} color={Wm.gold} k={0.5 + 0.5 * nk} />

      {/* ---- door (far right) */}
      <g transform={`translate(${ROOM.doorX} 0)`}>
        <rect x={-170} y={620} width={340} height={1180} fill={mix('#FFE6A7', '#FFF1D6', 0.5)} opacity={doorLight} />
        <Glow x={0} y={1200} r={520} c={Wm.gold} o={0.55 * doorLight} />
        <rect x={-170} y={620} width={340} height={1180} fill="none" stroke={INK} strokeWidth={10} />
        <rect x={-190} y={600} width={380} height={30} fill={mix('#2A1E6A', '#8A5A4A', warm)} stroke={INK} strokeWidth={6} />
        {/* door panel opens towards the room (narrows to the left edge) */}
        <g transform={`translate(-170 0) scale(${1 - 0.86 * door} 1)`}>
          <rect x={0} y={630} width={340} height={1170} fill={mix('#3A2A8A', '#7A4A3A', warm)} stroke={INK} strokeWidth={8} />
          <rect x={40} y={700} width={260} height={420} rx={10} fill="none" stroke={mix('#2A1E6A', '#5A3A2A', warm)} strokeWidth={8} />
          <rect x={40} y={1200} width={260} height={520} rx={10} fill="none" stroke={mix('#2A1E6A', '#5A3A2A', warm)} strokeWidth={8} />
          <circle cx={300} cy={1230} r={16} fill={Wm.gold} stroke={INK} strokeWidth={4} />
        </g>
      </g>

      {/* ---- floor + rug + clothes */}
      <rect x={-1300} y={1500} width={3800} height={1000} fill={floor} />
      {Array.from({length: 22}).map((_, i) => <path key={i} d={`M ${-1300 + i * 180} 1500 L ${-1500 + i * 220} 2500`} stroke="#000" strokeWidth={4} opacity={0.12} />)}
      <ellipse cx={540} cy={1560} rx={760} ry={60} fill={mix(N.pink, Wm.gold, warm)} opacity={0.14 * (0.4 + nk)} filter="url(#blur14)" />
      <ellipse cx={560} cy={1860} rx={620} ry={70} fill={mix(N.violet, Wm.coral, warm)} opacity={0.35} />
      <ellipse cx={560} cy={1860} rx={560} ry={52} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.12} strokeDasharray="14 12" />
      <g transform={`translate(${1340 + v * 40} 1790) rotate(${v * 7})`}>
        <path d="M -110 0 Q -120 -60 -40 -70 Q 30 -90 90 -50 Q 130 -20 110 0 Z" fill="#2A2850" stroke={INK} strokeWidth={6} />
        <path d="M -40 -60 Q 0 -30 40 -66" stroke="#ECE8F4" strokeWidth={4} fill="none" />
      </g>
      <g transform={`translate(${-60 - v * 20} 1800)`}>
        {[0, 1].map((k) => (
          <path key={k} d={`M ${k * 70 - 34} 0 Q ${k * 70 - 34} -22 ${k * 70 - 6} -22 Q ${k * 70 + 26} -20 ${k * 70 + 26} 0 Z`} fill="#F7F5FB" stroke={INK} strokeWidth={5} transform={`rotate(${k * 18 - 6} ${k * 70} 0)`} />
        ))}
      </g>

      {/* ---- bed: headboard, mattress, rumpled sheet, pillows */}
      <rect x={-60} y={1170} width={1200} height={270} rx={40} fill={mix('#2A1E7A', '#7A3E4A', warm)} stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={10 + i * 228} y={1200} width={190} height={210} rx={26} fill="#ffffff" opacity={0.05} />)}
      <rect x={-80} y={1440} width={1240} height={200} rx={30} fill={mix('#E8E2FF', '#FFF1D6', warm)} stroke={INK} strokeWidth={8} />
      <path d={`M -70 1500 Q 200 ${1470 + Math.sin(v) * 10} 420 1500 Q 700 1540 1150 1490`} stroke={mix('#C8C0F0', '#F0D8B8', warm)} strokeWidth={8} fill="none" />
      <path d="M 300 1560 Q 380 1530 460 1580 M 760 1570 Q 820 1540 900 1575" stroke={mix('#C8C0F0', '#F0D8B8', warm)} strokeWidth={6} fill="none" />
      <ellipse cx={240} cy={1430} rx={170} ry={60} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <ellipse cx={840} cy={1430} rx={170} ry={60} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <path d="M 120 1418 Q 240 1400 360 1430 M 700 1420 Q 840 1400 980 1430" stroke="#D9D2F2" strokeWidth={6} fill="none" />

      {/* ---- nightstand with lamp, digital clock and phone */}
      <g transform="translate(1240 1640)">
        <Glow x={0} y={-380} r={300} c={Wm.gold} o={0.45 * lamp} />
        <rect x={-120} y={-210} width={240} height={210} rx={14} fill={mix('#3A2A8A', '#8A5A4A', warm)} stroke={INK} strokeWidth={6} />
        <rect x={-100} y={-120} width={200} height={70} rx={8} fill="none" stroke={INK} strokeWidth={4} opacity={0.6} />
        <circle cx={0} cy={-84} r={8} fill={Wm.gold} stroke={INK} strokeWidth={3} />
        {/* lamp */}
        <path d="M -40 -210 L -30 -330 M 40 -210 L 30 -330" stroke={INK} strokeWidth={0} />
        <rect x={-14} y={-330} width={28} height={120} fill="#2A2460" stroke={INK} strokeWidth={5} />
        <path d="M -80 -330 L -50 -440 L 50 -440 L 80 -330 Z" fill={mix('#6A5AC8', Wm.gold, lamp)} stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={-330} rx={80} ry={14} fill={Wm.white} opacity={0.7 * lamp} />
        {/* digital clock */}
        <rect x={-110} y={-280} width={80} height={56} rx={10} fill="#0B0820" stroke={INK} strokeWidth={5} transform="rotate(-4 -70 -250)" />
        <text x={-70} y={-240} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={24} fill={N.pink} transform="rotate(-4 -70 -250)" style={{filter: `drop-shadow(0 0 6px ${N.pink})`}}>
          {clock}
        </text>
        {/* phone */}
        <g transform="translate(60 -216)">
          <rect x={-34} y={-12} width={68} height={16} rx={6} fill={phoneStand > 0.1 ? '#BFD3FF' : '#0B0820'} stroke={INK} strokeWidth={4} />
          <Glow x={0} y={-10} r={130} c="#BFD3FF" o={0.45 * phoneStand} />
        </g>
      </g>
      {/* dust in the moonlight */}
      {Array.from({length: 16}).map((_, i) => {
        const q = (t * 0.03 + r()) % 1;
        return <circle key={i} cx={260 + r() * 560 + Math.sin(t * 0.6 + i) * 20} cy={1500 - q * 900} r={2 + r() * 2} fill="#E8E2FF" opacity={0.35 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
};
/** Blanket over the lap (drawn in front of the character). */
export const Blanket: React.FC<{t: number; warm?: number; y?: number}> = ({t, warm = 0, y = 0}) => (
  <g transform={`translate(0 ${y})`}>
    <path d={`M -100 1470 Q 300 ${1410 + Math.sin(t) * 6} 540 1440 Q 800 1480 1180 1440 L 1180 1900 L -100 1900 Z`} fill={mix(N.electric, Wm.coral, warm)} stroke={INK} strokeWidth={8} />
    <path d="M -100 1510 Q 300 1470 540 1500 Q 800 1530 1180 1490" stroke={mix('#5A8AFF', '#FFB59A', warm)} strokeWidth={8} fill="none" />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${60 + i * 190} 1530 q 30 80 -10 300`} stroke={mix('#1A4ACC', '#C85A6A', warm)} strokeWidth={6} fill="none" opacity={0.6} />)}
  </g>
);

/* ================================================================== bed seen from above (they lie on their backs) */
export const TOP = {feetY: 1895, leftX: 410, rightX: 690};
export const BedTop: React.FC<{t: number; warm: number}> = ({t, warm}) => {
  const k = warm;
  return (
    <g>
      <rect x={-1200} y={-800} width={3500} height={3600} fill={mix('#1A1250', '#5A3430', k)} />
      {Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${-1200 + i * 120} -800 L ${-1200 + i * 120} 2800`} stroke="#000" strokeWidth={5} opacity={0.12} />)}
      {/* window light falling across the bed */}
      <path d="M -300 400 L 500 200 L 1500 1600 L 700 1800 Z" fill={mix('#9DB8FF', '#FFE2A8', k)} opacity={0.1} />
      {/* nightstand from above: lamp halo + phone */}
      <g transform="translate(1110 760)">
        <rect x={-120} y={-110} width={240} height={220} rx={16} fill={mix('#3A2A8A', '#8A5A4A', k)} stroke={INK} strokeWidth={7} />
        <Glow x={-20} y={-10} r={200} c={Wm.gold} o={0.25 + 0.35 * k} />
        <circle cx={-20} cy={-10} r={64} fill={mix('#6A5AC8', Wm.gold, k)} stroke={INK} strokeWidth={6} />
        <circle cx={-20} cy={-10} r={22} fill={Wm.white} />
        <rect x={40} y={30} width={50} height={86} rx={10} fill="#0B0820" stroke={INK} strokeWidth={5} transform="rotate(12 65 73)" />
      </g>
      <g transform="translate(-30 900)">
        <rect x={-120} y={-110} width={240} height={220} rx={16} fill={mix('#3A2A8A', '#8A5A4A', k)} stroke={INK} strokeWidth={7} />
        <rect x={-60} y={-60} width={110} height={130} fill="#FFF2D8" stroke={INK} strokeWidth={4} transform="rotate(-8)" />
      </g>
      {/* bed frame + mattress + pillows */}
      <rect x={90} y={360} width={920} height={1900} rx={50} fill={mix('#2A1E7A', '#7A3E4A', k)} stroke={INK} strokeWidth={10} />
      <rect x={130} y={420} width={840} height={1820} rx={40} fill={mix('#D8D2F8', '#FFF1D6', k)} stroke={INK} strokeWidth={7} />
      <ellipse cx={TOP.leftX} cy={1330} rx={190} ry={120} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <ellipse cx={TOP.rightX} cy={1330} rx={190} ry={120} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <path d={`M ${TOP.rightX - 140} 1300 Q ${TOP.rightX} 1270 ${TOP.rightX + 140} 1310`} stroke="#D9D2F2" strokeWidth={6} fill="none" />
    </g>
  );
};
/** The duvet seen from above (in front of the bodies). `settle` 0..1 flattens her side. */
export const DuvetTop: React.FC<{t: number; warm: number; her: number}> = ({t, warm, her}) => {
  const k = warm;
  const bumpR = 40 * her;
  const top = 1520 + Math.sin(t * 1.4) * 4;
  return (
    <g>
      <path d={`M 120 ${top} Q 260 ${top - 30} ${TOP.leftX} ${top - 10} Q 560 ${top + 10 - bumpR * 0.2} ${TOP.rightX} ${top - 10 - bumpR * 0.4} Q 840 ${top - 30} 990 ${top} L 990 2260 L 120 2260 Z`} fill={mix(N.electric, Wm.coral, k)} stroke={INK} strokeWidth={9} />
      <path d={`M 120 ${top + 60} Q 540 ${top + 30} 990 ${top + 60}`} stroke={mix('#5A8AFF', '#FFC9A8', k)} strokeWidth={14} fill="none" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${220 + i * 210} ${top + 120} q ${30 - i * 10} 260 -20 600`} stroke={mix('#1A4ACC', '#C85A6A', k)} strokeWidth={7} fill="none" opacity={0.5} />)}
      {/* bodies under the duvet */}
      <ellipse cx={TOP.leftX} cy={1800} rx={120} ry={280} fill="#000" opacity={0.08} />
      <ellipse cx={TOP.rightX} cy={1800} rx={120 * her} ry={280 * her} fill="#000" opacity={0.08} />
    </g>
  );
};

/* ================================================================== her room (warm, her own life) */
export const HER_ROOM = {feetY: 1800, x: 540, seat: 300};
export const HerRoom: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="hrr-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7A3E6A" />
        <stop offset="1" stopColor="#C8686A" />
      </linearGradient>
      <linearGradient id="hrr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A3AA8" />
        <stop offset="0.6" stopColor={Wm.coral} />
        <stop offset="1" stopColor={Wm.gold} />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={3500} height={3200} fill="url(#hrr-wall)" />
    {Array.from({length: 40}).map((_, i) => <circle key={i} cx={-1100 + (i % 10) * 330 + (Math.floor(i / 10) % 2) * 160} cy={200 + Math.floor(i / 10) * 300} r={8} fill="#FFFFFF" opacity={0.06} />)}
    {/* window with evening sky */}
    <svg x={620} y={260} width={520} height={700} viewBox="620 260 520 700" overflow="hidden">
      <rect x={620} y={260} width={520} height={700} fill="url(#hrr-sky)" />
      <Layer depth={0.2}>
        <circle cx={900} cy={760} r={90} fill="#FFE9B8" opacity={0.9} />
        <Glow x={900} y={760} r={220} c={Wm.gold} o={0.5} />
        <Skyline t={t} base={980} seed={52} n={9} w={70} x0={600} hMin={120} hMax={320} fill="#7A3E6A" win={Wm.gold} winK={0.6} />
      </Layer>
    </svg>
    <rect x={620} y={260} width={520} height={700} fill="none" stroke="#4A1E3A" strokeWidth={20} />
    <path d="M 880 260 L 880 960" stroke="#4A1E3A" strokeWidth={12} />
    <StringLights t={t} x0={-200} x1={1200} y={200} sag={70} n={14} color={Wm.gold} />
    {/* bookshelf + plants + mirror + posters */}
    <g transform="translate(-120 420)">
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={-200} y={r * 190} width={420} height={18} fill="#8A4A3A" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-180 + i * 40} y={r * 190 - 110 + ((i + r) % 3) * 12} width={32} height={110 - ((i + r) % 3) * 12} rx={4} fill={[Wm.peach, Wm.lilac, Wm.coral, Wm.gold, '#8AD4B0', '#FFF1D6'][(i + r) % 6]} stroke={INK} strokeWidth={3} />)}
          <g transform={`translate(${150} ${r * 190})`}>
            <rect x={-30} y={-50} width={60} height={50} rx={6} fill="#E8A07A" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M 0 -50 Q ${-40 + k * 26} ${-110 - (k % 2) * 30} ${-30 + k * 22 + Math.sin(t + k + r) * 4} ${-150 + (k % 2) * 20}`} stroke="#3A9A6A" strokeWidth={10} fill="none" strokeLinecap="round" />)}
          </g>
        </g>
      ))}
    </g>
    <g transform="translate(1320 820)">
      <ellipse cx={0} cy={0} rx={120} ry={180} fill="#FFE6D0" stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={0} rx={100} ry={158} fill="#B8D8F0" opacity={0.6} />
      <path d="M -40 -100 L 30 -140 M -60 -40 L 40 -100" stroke="#fff" strokeWidth={8} opacity={0.6} />
    </g>
    {[[-560, 600, Wm.lilac], [-560, 900, Wm.gold]].map(([x, y, c], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 4 : -3})`}>
        <rect x={-90} y={-120} width={180} height={240} fill={c as string} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-20} r={50} fill="#FFF1D6" opacity={0.8} />
      </g>
    ))}
    {/* floor + rug */}
    <rect x={-1200} y={1500} width={3500} height={1000} fill="#8A4A4A" />
    {Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${-1200 + i * 190} 1500 L ${-1400 + i * 230} 2500`} stroke="#000" strokeWidth={4} opacity={0.12} />)}
    <ellipse cx={540} cy={1860} rx={600} ry={80} fill={Wm.peach} opacity={0.6} />
    <ellipse cx={540} cy={1860} rx={540} ry={60} fill="none" stroke="#FFF1D6" strokeWidth={5} opacity={0.5} strokeDasharray="16 12" />
    {/* her bed */}
    <rect x={-80} y={1200} width={900} height={240} rx={40} fill="#C8587A" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={1440} width={940} height={200} rx={30} fill="#FFE6E0" stroke={INK} strokeWidth={8} />
    <ellipse cx={180} cy={1430} rx={160} ry={56} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <ellipse cx={560} cy={1426} rx={120} ry={48} fill={Wm.lilac} stroke={INK} strokeWidth={7} />
    {Array.from({length: 8}).map((_, i) => <circle key={i} cx={-40 + i * 110} cy={1560} r={10} fill={Wm.coral} opacity={0.6} />)}
    {/* desk with a plant she waters (right) */}
    <g transform="translate(1180 0)">
      <rect x={-200} y={1400} width={400} height={24} fill="#8A4A3A" stroke={INK} strokeWidth={6} />
      <path d="M -180 1424 L -180 1800 M 180 1424 L 180 1800" stroke={INK} strokeWidth={14} />
      <rect x={-40} y={1330} width={80} height={70} rx={8} fill="#E8A07A" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M 0 1330 Q ${-60 + k * 30} ${1250 - (k % 2) * 40} ${-50 + k * 25 + Math.sin(t * 1.3 + k) * 6} ${1200 - (k % 3) * 20}`} stroke="#3A9A6A" strokeWidth={12} fill="none" strokeLinecap="round" />)}
      <rect x={-170} y={1340} width={110} height={60} rx={8} fill="#F7F5FB" stroke={INK} strokeWidth={5} />
    </g>
    <Glow x={700} y={600} r={500} c={Wm.gold} o={0.25} />
  </g>
);

/* ================================================================== sunset park (vivid memories) */
export const PARK = {feetY: 1780, bench: 160};
export const SunsetPark: React.FC<{t: number}> = ({t}) => {
  const r = rng(4);
  return (
    <g>
      <defs>
        <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A3AB8" />
          <stop offset="0.35" stopColor={Wm.lilac} />
          <stop offset="0.6" stopColor={Wm.coral} />
          <stop offset="0.85" stopColor={Wm.sunset} />
          <stop offset="1" stopColor={Wm.gold} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-800} width={3500} height={2600} fill="url(#sp-sky)" />
      <Layer depth={0.08}>
        <Glow x={600} y={1050} r={480} c={Wm.gold} o={0.6} />
        <circle cx={600} cy={1060} r={150} fill="#FFF0C0" />
        {[[-100, 420, 300], [700, 560, 260], [200, 760, 220], [1100, 380, 240]].map(([x, y, w], i) => (
          <ellipse key={i} cx={x + ((t * 10 + i * 70) % 160) - 80} cy={y} rx={w} ry={36} fill="#FFD9E0" opacity={0.5} />
        ))}
        {/* birds */}
        {[0, 1, 2].map((i) => {
          const x = ((t * 40 + i * 140) % 1600) - 300;
          const y = 500 + i * 50 + Math.sin(t + i) * 10;
          const w = Math.sin(t * 8 + i) * 8;
          return <path key={i} d={`M ${x - 18} ${y - w} Q ${x - 8} ${y - 6} ${x} ${y} Q ${x + 8} ${y - 6} ${x + 18} ${y - w}`} stroke="#4A2A5A" strokeWidth={4} fill="none" />;
        })}
      </Layer>
      <Layer depth={0.25}>
        <Skyline t={t} base={1200} seed={45} n={34} w={84} x0={-1200} hMin={120} hMax={360} fill="#A0507A" win={Wm.gold} winK={0.3} />
      </Layer>
      <Layer depth={0.45}>
        <path d="M -1200 1220 Q -500 1120 200 1200 Q 800 1130 1400 1200 Q 1900 1160 2300 1220 L 2300 1600 L -1200 1600 Z" fill="#7A4A7A" />
      </Layer>
      {/* sun rays between the trees */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${600 + (i - 1.5) * 80} 1060 L ${-200 + i * 420} 2000 L ${-60 + i * 420} 2000 Z`} fill="#FFE2A0" opacity={0.08 + 0.03 * Math.sin(t + i)} />)}
      <rect x={-1200} y={1300} width={3500} height={1200} fill="#5A8A4A" />
      <rect x={-1200} y={1300} width={3500} height={1200} fill={Wm.sunset} opacity={0.25} />
      <path d="M 380 1300 L 700 1300 L 1500 2400 L -420 2400 Z" fill="#E8B88A" />
      <path d="M 380 1300 L -420 2400 M 700 1300 L 1500 2400" stroke={INK} strokeWidth={4} opacity={0.3} />
      {/* flowers in the grass */}
      {Array.from({length: 46}).map((_, i) => {
        const x = -900 + r() * 2800;
        const y = 1320 + r() * 700;
        if (x > 280 && x < 820 && y < 1700) return null;
        const c = [Wm.coral, Wm.gold, '#FFFFFF', Wm.lilac][i % 4];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2 + i) * 6})`}>
            <path d="M 0 0 L 0 -26" stroke="#3A7A3A" strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.26) * 8} cy={-30 + Math.sin(k * 1.26) * 8} r={6} fill={c} />)}
            <circle cx={0} cy={-30} r={4} fill={Wm.sunset} />
          </g>
        );
      })}
      {/* big trees with moving leaves */}
      {[-260, 1340].map((x, i) => (
        <g key={x}>
          <path d={`M ${x} 1700 Q ${x + 20} 1300 ${x - 10} 900`} stroke="#5A3A3A" strokeWidth={60} fill="none" strokeLinecap="round" />
          {Array.from({length: 9}).map((_, k) => (
            <circle key={k} cx={x + Math.cos(k * 0.7) * (180 + (k % 3) * 40) + Math.sin(t * 1.2 + k) * 8} cy={800 + Math.sin(k * 0.9) * 140 + (k % 2) * 60} r={150 + (k % 3) * 30} fill={[`#E86A5A`, '#F08A4A', '#D8507A'][(k + i) % 3]} stroke={INK} strokeWidth={6} />
          ))}
        </g>
      ))}
      {/* lamp posts */}
      {[60, 1020].map((x) => (
        <g key={x}>
          <path d={`M ${x} 1640 L ${x} 1000`} stroke="#2A1E3A" strokeWidth={14} />
          <rect x={x - 30} y={950} width={60} height={70} rx={14} fill="#FFE6A7" stroke={INK} strokeWidth={5} />
          <Glow x={x} y={990} r={120} c={Wm.gold} o={0.4} />
        </g>
      ))}
      {/* bench */}
      <g>
        {[-260, 260].map((dx) => <path key={dx} d={`M ${540 + dx} 1780 L ${540 + dx} 1460`} stroke="#2A1E3A" strokeWidth={16} strokeLinecap="round" />)}
        {[0, 1].map((i) => <rect key={i} x={240} y={1430 + i * 50} width={600} height={34} rx={8} fill="#A0583A" stroke={INK} strokeWidth={6} />)}
        <rect x={220} y={1606} width={640} height={32} rx={8} fill="#B8683A" stroke={INK} strokeWidth={6} />
      </g>
      {/* falling leaves */}
      {Array.from({length: 14}).map((_, i) => {
        const q = (t * 0.12 + i * 0.137) % 1;
        const x = -100 + ((i * 197) % 1300) + Math.sin(t * 1.5 + i) * 50;
        const y = 300 + q * 1600;
        return <ellipse key={i} cx={x} cy={y} rx={14} ry={7} fill={[Wm.sunset, Wm.coral, Wm.gold][i % 3]} transform={`rotate(${t * 90 + i * 40} ${x} ${y})`} opacity={Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
};

/* ================================================================== café of memories (wood, plants, pendant lamps) */
export const CAFE2 = {feetY: 1840, seatH: 160, himX: 320, herX: 770};
export const CafeWarm: React.FC<{t: number; warm: number}> = ({t, warm}) => {
  const k = warm;
  const wall = mix('#2A1E5A', '#7A4A3A', k);
  const wood = mix('#4A3A7A', '#A0643A', k);
  const wood2 = mix('#3A2E66', '#8A5230', k);
  return (
    <g>
      <rect x={-1200} y={-800} width={3500} height={2600} fill={wall} />
      {Array.from({length: 30}).map((_, i) => <rect key={i} x={-1200 + (i % 10) * 360 + (Math.floor(i / 10) % 2) * 180} y={-100 + Math.floor(i / 10) * 70} width={340} height={60} fill="#000" opacity={0.06} />)}
      {/* big windows onto the evening street */}
      <svg x={-240} y={300} width={1560} height={860} viewBox="-240 300 1560 860" overflow="hidden">
        <rect x={-240} y={300} width={1560} height={860} fill={mix('#1B1650', '#F08A5A', k)} />
        <rect x={-240} y={300} width={1560} height={300} fill={mix('#120E3A', '#B05A8A', k)} />
        <Layer depth={0.3}>
          <Skyline t={t} base={1000} seed={81} n={24} w={90} x0={-400} hMin={200} hMax={560} fill={mix('#2A2270', '#7A3A5A', k)} win={mix(N.pink, Wm.gold, k)} winK={0.6} />
        </Layer>
        <rect x={-240} y={1000} width={1560} height={160} fill={mix('#231C5A', '#6A3A4A', k)} />
        {Array.from({length: 6}).map((_, i) => {
          const dir = i % 2 ? 1 : -1;
          const x = ((((t * (60 + i * 9) * dir + i * 320) % 1900) + 1900) % 1900) - 400;
          const bob = Math.abs(Math.sin(t * 6 + i)) * 6;
          return (
            <g key={i} transform={`translate(${x} ${1150 - bob})`} opacity={0.7}>
              <rect x={-34} y={-200} width={68} height={130} rx={30} fill={[N.cyan, N.pink, N.violet, Wm.gold][i % 4]} opacity={0.55} />
              <circle cx={0} cy={-240} r={44} fill={mix('#3A2E80', '#7A4A5A', k)} />
              <path d="M -16 -70 L -20 0 M 16 -70 L 20 0" stroke="#2A2270" strokeWidth={10} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      {[-240, 280, 800, 1320].map((x) => <rect key={x} x={x - 14} y={300} width={28} height={860} fill={wood2} stroke={INK} strokeWidth={4} />)}
      <rect x={-240} y={300} width={1560} height={860} fill="none" stroke={wood2} strokeWidth={30} />
      {/* low sun reflections on the glass */}
      {[[-60, 0.08], [520, 0.06], [1040, 0.07]].map(([x, o], i) => <path key={i} d={`M ${x} 300 L ${x + 140} 300 L ${x - 200} 1160 L ${x - 340} 1160 Z`} fill={mix('#E8E2FF', '#FFE2A0', k)} opacity={o} />)}
      {/* shelves with plants and cups */}
      {[[-200, 1230], [1280, 1230]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 140} y={y} width={280} height={16} fill={wood} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((j) => (
            <g key={j} transform={`translate(${x - 90 + j * 90} ${y})`}>
              <rect x={-24} y={-40} width={48} height={40} rx={6} fill={j % 2 ? '#E8A07A' : '#F7F5FB'} stroke={INK} strokeWidth={4} />
              {j !== 1 && [0, 1, 2].map((q) => <path key={q} d={`M 0 -40 Q ${-26 + q * 26} -90 ${-20 + q * 20 + Math.sin(t + q + j) * 4} -110`} stroke="#3A9A6A" strokeWidth={9} fill="none" strokeLinecap="round" />)}
            </g>
          ))}
        </g>
      ))}
      {/* hanging plant + pendant lamps */}
      {[150, 930].map((x, i) => (
        <g key={x} transform={`rotate(${Math.sin(t * 0.8 + i) * 1.5} ${x} -200)`}>
          <path d={`M ${x} -200 L ${x} 400`} stroke={INK} strokeWidth={5} />
          <path d={`M ${x - 80} 480 Q ${x} 370 ${x + 80} 480 Z`} fill={Wm.gold} stroke={INK} strokeWidth={5} />
          <ellipse cx={x} cy={482} rx={60} ry={12} fill={Wm.white} />
          <Glow x={x} y={520} r={260} c={Wm.gold} o={0.3 + 0.25 * k} />
          <path d={`M ${x} 520 L ${x - 260} 1700 L ${x + 260} 1700 Z`} fill={Wm.gold} opacity={0.05 + 0.05 * k} />
        </g>
      ))}
      <g transform={`translate(540 200) rotate(${Math.sin(t * 0.6) * 2})`}>
        <path d="M 0 -300 L 0 0" stroke={INK} strokeWidth={4} />
        <path d="M -60 0 Q 0 70 60 0 Z" fill="#C86A4A" stroke={INK} strokeWidth={5} />
        {Array.from({length: 7}).map((_, q) => <path key={q} d={`M ${-50 + q * 16} 20 Q ${-60 + q * 20} 120 ${-56 + q * 18 + Math.sin(t + q) * 6} ${180 + (q % 3) * 40}`} stroke="#3A9A6A" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      </g>
      {/* other customers at the back (soft) */}
      {[[-120, 0], [1220, 1]].map(([x, i]) => (
        <g key={x} opacity={0.75}>
          <ellipse cx={x} cy={1330} rx={140} ry={22} fill={wood} stroke={INK} strokeWidth={4} />
          {[-80, 80].map((dx, j) => {
            const nod = Math.sin(t * (2 + j) + i * 3) * 4;
            return (
              <g key={dx} transform={`translate(${x + dx} ${1330})`}>
                <rect x={-40} y={-150} width={80} height={140} rx={34} fill={[N.cyan, Wm.coral, N.violet, Wm.gold][(i * 2 + j) % 4]} stroke={INK} strokeWidth={4} />
                <circle cx={0} cy={-200 + nod} r={52} fill="#FFF8EF" stroke={INK} strokeWidth={4} />
                <path d={`M -14 ${-186 + nod} Q 0 ${-176 + nod} 14 ${-186 + nod}`} stroke={INK} strokeWidth={4} fill="none" />
              </g>
            );
          })}
        </g>
      ))}
      {/* floor */}
      <rect x={-1200} y={1160} width={3500} height={1300} fill={mix('#1E1650', '#5A3426', k)} />
      {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${-1200 + i * 140} 1160 L ${-1700 + i * 200} 2460`} stroke="#000" strokeWidth={4} opacity={0.14} />)}
      <rect x={-1200} y={1160} width={3500} height={18} fill={wood} />
      <ellipse cx={540} cy={1760} rx={760} ry={130} fill={mix(N.violet, Wm.gold, k)} opacity={0.14} filter="url(#blur14)" />
    </g>
  );
};
export const CafeChair: React.FC<{x: number; warm: number}> = ({x, warm}) => (
  <g transform={`translate(${x} ${CAFE2.feetY})`}>
    <rect x={-110} y={-450} width={220} height={260} rx={30} fill={mix('#3A2E8A', '#8A5230', warm)} stroke={INK} strokeWidth={7} />
    {[-60, 0, 60].map((dx) => <path key={dx} d={`M ${dx} -430 L ${dx} -210`} stroke={INK} strokeWidth={5} opacity={0.35} />)}
    <rect x={-120} y={-CAFE2.seatH - 26} width={240} height={36} rx={12} fill={mix('#2E2470', '#A0643A', warm)} stroke={INK} strokeWidth={7} />
    <path d="M -100 -140 L -100 0 M 100 -140 L 100 0" stroke={INK} strokeWidth={12} strokeLinecap="round" />
  </g>
);
/** Round wooden table with two cups; `steam` 0..1 makes his steam rise tall (memory trigger). */
export const CafeTable2: React.FC<{t: number; warm: number; steam?: number}> = ({t, warm, steam = 0}) => (
  <g>
    <path d="M 545 1700 L 545 1900" stroke={INK} strokeWidth={22} />
    <ellipse cx={545} cy={1700} rx={330} ry={46} fill={mix('#6A5AA8', '#B8743A', warm)} stroke={INK} strokeWidth={8} />
    <ellipse cx={545} cy={1694} rx={300} ry={32} fill="#FFFFFF" opacity={0.12} />
    {[[410, 0], [690, 1]].map(([cx, i]) => (
      <g key={cx} transform={`translate(${cx} 1690)`}>
        <ellipse cx={0} cy={0} rx={56} ry={12} fill="#F7F5FB" stroke={INK} strokeWidth={4} />
        <rect x={-34} y={-64} width={68} height={64} rx={10} fill={i ? Wm.coral : '#F7F5FB'} stroke={INK} strokeWidth={6} />
        <path d="M 34 -50 Q 58 -40 34 -18" stroke={INK} strokeWidth={6} fill="none" />
        {[0, 1, 2].map((q) => {
          const tall = i === 0 ? 1 + steam * 4 : 1;
          const ph = (t * 0.4 + q * 0.33 + i * 0.3) % 1;
          return <path key={q} d={`M ${-10 + q * 10} ${-72 - ph * 80 * tall} q ${12 + steam * 20} -20 0 -40 q -12 -20 0 -40`} stroke="#fff" strokeWidth={5 + steam * 4} fill="none" opacity={(0.35 + steam * 0.2) * Math.sin(ph * Math.PI)} strokeLinecap="round" />;
        })}
      </g>
    ))}
  </g>
);
