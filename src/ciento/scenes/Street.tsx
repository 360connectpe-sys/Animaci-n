import React from 'react';
import {Bus, Dots, FACE, Fig, INK, N, Phone, Shoe, bell, faceAt, hb, lerp, mixPt, rnd, sm} from '../kit';
import {DOTS, P, T, audio} from '../data/timeline';
import {Bay, FRAMES, Rain} from './Cafe';

const G = 1195; // pavement
const S = 1.15;
export const LAMPS = [420, 720, 1020];
const Lamp: React.FC<{x: number; t: number}> = ({x, t}) => <g><path d={`M ${x + 74} ${G} V 330 Q ${x + 74} 270 ${x + 20} 268`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M ${x + 74} ${G} V 330 Q ${x + 74} 270 ${x + 20} 268`} stroke="#1B5F8C" strokeWidth={6} fill="none" /><rect x={x + 56} y={G - 60} width={36} height={60} rx={6} fill="#0F3E60" stroke={INK} strokeWidth={6} /><circle cx={x} cy={300} r={210} fill="url(#glowC)" opacity={0.5 + 0.06 * Math.sin(t * 7 + x)} /><path d={`M ${x - 34} 282 Q ${x} 240 ${x + 34} 282 Z`} fill="#1579B8" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><circle cx={x} cy={302} r={27} fill="#E4F8FF" stroke={INK} strokeWidth={6} /></g>;
const Wet: React.FC<{t: number; xs: number[]}> = ({t, xs}) => <g><rect x={-1500} y={G} width={4400} height={1100} fill="url(#floorN)" /><path d={`M -1500 ${G} H 2900`} stroke="#5AB9E6" strokeWidth={7} opacity={0.7} /><path d={`M -1500 ${G + 88} H 2900`} stroke={INK} strokeWidth={9} opacity={0.5} />{xs.map((x) => N(9).map((i) => <ellipse key={`${x}${i}`} cx={x + 8 * Math.sin(t * 2 + i + x)} cy={G + 60 + i * 66} rx={(62 - i * 4) * (0.7 + 0.3 * Math.sin(t * 3 + i * 1.7))} ry={9} fill={P.cyan} opacity={0.34 - i * 0.03} />))}</g>;
const walk = (x: number, f: number) => { const p = (x / 168) * Math.PI; return {footL: {x: 48 * Math.sin(p), y: -26 * Math.max(0, Math.cos(p))}, footR: {x: -48 * Math.sin(p), y: -26 * Math.max(0, -Math.cos(p))}, bob: 6 * Math.abs(Math.cos(p)), lean: 3 * f}; };

/** He leaves the café; three lamps wait above the pavement. */
export const Leave: React.FC<{t: number}> = ({t}) => {
  const u = t - T.street;
  const x = -20 + 300 * Math.max(0, u + 0.1);
  const cx = lerp(150, 470, sm(t, 24.6, 26.3));
  const door = sm(t, 24.5, 24.85) * (1 - sm(t, 25.1, 25.6));
  return (
    <g transform={`translate(${540 - cx} 0)`}>
      <g transform={`translate(${cx * 0.45 - 120} 0)`}><Bay t={t} wind={0.7} /></g>
      <Wet t={t} xs={[...LAMPS, -260]} />
      {/* façade */}
      <rect x={-900} y={120} width={1080} height={G - 120} fill="#0C3658" stroke={INK} strokeWidth={9} /><rect x={-900} y={120} width={1080} height={70} fill="#1579B8" stroke={INK} strokeWidth={8} />{N(14).map((i) => <path key={i} d={`M ${-880 + i * 76} 330 h 76 v 60 q -38 40 -76 0 Z`} fill={i % 2 ? P.ivory : '#1579B8'} stroke={INK} strokeWidth={6} />)}
      <rect x={-820} y={430} width={640} height={560} rx={8} fill="#CDEFFF" stroke={INK} strokeWidth={10} /><path d="M -500 430 V 990" stroke={INK} strokeWidth={14} /><path d="M -760 960 L -620 450 M -420 960 L -300 450" stroke="#fff" strokeWidth={26} opacity={0.5} /><path d="M -480 860 H -210" stroke={INK} strokeWidth={14} /><path d="M -345 860 V 990" stroke={INK} strokeWidth={12} /><path d="M -330 430 v 90" stroke={INK} strokeWidth={6} /><path d="M -374 566 q 4 -46 44 -46 q 40 0 44 46 Z" fill="#0F5E86" stroke={INK} strokeWidth={6} />
      <rect x={-130} y={430} width={230} height={G - 430} fill="#DDF5FF" stroke={INK} strokeWidth={10} /><ellipse cx={-15} cy={G + 20} rx={260} ry={34} fill={P.ivory} opacity={0.22} />
      <Fig who="him" t={t} x={x} y={G + 2} s={S} shadow turn={0.75} gaze={{x: 0.5, y: 0.7}} wind={1.1} pose={{...walk(x, 1), tilt: 7, handR: {x: 104, y: -330}, handL: {x: -84 + 26 * Math.sin((x / 168) * Math.PI), y: -262}}} face={faceAt(t, [[24.4, 'wistful', {smile: -0.15}], [25.6, 'wistful', {smile: -0.05, lid: 0.35}]])} />
      <Phone x={x + 122} y={G - 392} r={12} s={0.8} />
      <g transform={`translate(-130 430) scale(${1 - 0.72 * door} 1)`}><rect width={230} height={G - 430} fill="#1579B8" stroke={INK} strokeWidth={10} /><rect x={34} y={40} width={162} height={390} fill="#BFE6F7" stroke={INK} strokeWidth={8} /><circle cx={204} cy={500} r={11} fill={P.ivory} stroke={INK} strokeWidth={5} /></g>
      {LAMPS.map((l) => <Lamp key={l} x={l} t={t} />)}
    </g>
  );
};
/** Three lamps in a puddle: the dots again. A drop per accent; then a shoe from the other side. */
const DR = [26.16, 26.37, 26.84, 27.3, 27.54, 28.24];
export const Puddle: React.FC<{t: number}> = ({t}) => {
  const step = sm(t, 27.02, 27.3);
  const press = bell(t, 27.26, 27.5, 0.08);
  const PY = 1130;
  const hit = DR.map((d) => Math.max(0, t - d));
  const wob = hit.reduce((a, h) => a + (h > 0 ? Math.exp(-3.4 * h) * Math.sin(h * 24) : 0), 0);
  const ground = 980;
  const sx = lerp(1330, 812, step);
  const sy = ground - 150 * Math.sin(Math.PI * step) * (1 - step * 0.2);
  const his = <g transform={`translate(262 ${ground}) scale(0.8)`}><Shoe c="#F7FBFF" d="#C6D5E2" line="#0F6375" leg="#2B3A55" /></g>;
  const hers = <g transform={`translate(${sx} ${sy}) rotate(${-14 * (1 - step)}) scale(-0.74 ${0.74 * (1 - 0.05 * press)})`}><Shoe c="#F4E6C8" d="#D3BE97" line={P.cyan} leg="#2A2F45" star /></g>;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0A2745" /><rect y={880} width={1080} height={1040} fill="url(#floorN)" />{N(40).map((i) => { const y = 900 + ((i * 53) % 1000); return <path key={i} d={`M ${rnd(i) * 1080} ${y} h ${40 + 90 * rnd(i + 3)}`} stroke="#3E86B4" strokeWidth={4} strokeLinecap="round" opacity={0.25} />; })}
      {/* paving joints, and what is left of the far street */}
      <path d="M 0 880 H 1080" stroke="#5AB9E6" strokeWidth={6} opacity={0.6} />{N(9).map((i) => <path key={i} d={`M ${540 + (i - 4) * 150} 880 L ${540 + (i - 4) * 420} 1920`} stroke={INK} strokeWidth={6} opacity={0.35} />)}{N(5).map((i) => <circle key={i} cx={90 + i * 230} cy={550 + 60 * rnd(i)} r={90 + 50 * rnd(i + 2)} fill="url(#glowC)" opacity={0.35} />)}
      <clipPath id="pud"><path d={`M 80 ${PY} C 60 1000 300 970 540 988 C 800 966 1040 1010 1010 ${PY + 10} C 1030 1290 780 1360 540 1342 C 260 1366 60 1280 80 ${PY} Z`} /></clipPath>
      <path d={`M 80 ${PY} C 60 1000 300 970 540 988 C 800 966 1040 1010 1010 ${PY + 10} C 1030 1290 780 1360 540 1342 C 260 1366 60 1280 80 ${PY} Z`} fill="#0D5486" stroke="#8FE0FF" strokeWidth={8} />
      <g clipPath="url(#pud)"><g opacity={0.32} transform={`translate(0 ${2 * ground + 14}) scale(1 -1)`}>{his}{hers}</g>
        <g transform={`translate(${26 * wob} 0) skewX(${10 * wob})`}>{N(3).map((i) => N(4).map((r) => <ellipse key={`${i}${r}`} cx={DOTS.x + (i - 1) * 150 + 12 * Math.sin(t * 3 + r + i) * (r + 1) * 0.5} cy={PY + 86 + r * 36} rx={30 - r * 5} ry={7} fill={P.cyan} opacity={0.5 - r * 0.1} />))}<Dots t={t} on={[1, 1, 1]} x={DOTS.x} y={PY + 42} k={2.2} /></g>
        {hit.map((h, i) => { const x = [560, 410, 710, 830, 600, 480][i]; return h > 0 && h < 1.1 && N(3).map((q) => h > q * 0.12 && <ellipse key={`${i}${q}`} cx={x} cy={PY + 40 + (i % 2) * 40} rx={250 * (h - q * 0.12)} ry={78 * (h - q * 0.12)} fill="none" stroke="#DDF6FF" strokeWidth={8 * (1 - h / 1.1)} opacity={1 - h / 1.1} />); })}</g>
      {DR.map((d, i) => { const f = d - t; const x = [560, 410, 710, 830, 600, 480][i]; return f > 0 && f < 0.42 && <path key={d} transform={`translate(${x} ${PY + 40 + (i % 2) * 40 - 5200 * f * f - 300 * f})`} d="M 0 -30 Q 14 -4 0 4 Q -14 -4 0 -30 Z" fill="#CFF1FF" stroke={INK} strokeWidth={4} />; })}
      <ellipse cx={330} cy={ground + 4} rx={220} ry={14} fill={INK} opacity={0.4} /><ellipse cx={sx + 20} cy={ground + 4} rx={220 * step} ry={14} fill={INK} opacity={0.4 * step} />{his}{hers}
    </g>
  );
};
/** Eyes first, then the head. */
export const Rise: React.FC<{t: number}> = ({t}) => {
  const e = sm(t, 28.62, 28.86);
  const h = sm(t, 28.78, 29.16);
  return <g><g transform="translate(-160 -260) scale(1.3)"><Bay t={t} wind={0.7} /></g>{LAMPS.map((x, i) => <circle key={x} cx={90 + i * 430} cy={330} r={170} fill="url(#glowC)" opacity={0.8} />)}<rect width={1080} height={1920} fill={P.deep} opacity={0.25} />
    <Fig who="him" t={t} x={470} y={800 + 563 * 2.3} s={2.3} turn={lerp(0.4, 0.75, h)} gaze={{x: lerp(0.45, 0.85, e), y: lerp(0.95, 0, e)}} wind={0.9} rim={1} pose={{tilt: lerp(10, -3, h)}} face={faceAt(t, [[28.2, 'wistful', {smile: -0.05, lid: 0.1}], [28.6, 'wistful', {browUp: 0.4, lid: 0}], [29.1, 'hope', {smile: 0.1, wide: 0.6}]])} /></g>;
};
/** Shelter in front of the café: glass, bay and light line in the very same place as inside. */
export const Shelter: React.FC<{t: number; dots?: React.ReactNode}> = ({t, dots}) => (
  <g><Bay t={t} wind={0.5} /><Rain t={t} /><path d="M 160 -200 L 420 -200 L -80 1200 L -340 1200 Z M 760 -200 L 830 -200 L 330 1200 L 260 1200 Z" fill="#fff" opacity={0.055} />{dots}
    {FRAMES.map((x) => <g key={x}><rect x={x - 13} y={60} width={26} height={G - 60} fill="#0A2238" stroke={INK} strokeWidth={5} /><rect x={x - 9} y={60} width={5} height={G - 60} fill={P.cyan} opacity={0.55} /></g>)}
    <rect x={40} y={30} width={1000} height={50} rx={14} fill="#1579B8" stroke={INK} strokeWidth={8} /><rect x={220} y={74} width={680} height={15} rx={7} fill="#F2FBFF" stroke={INK} strokeWidth={5} /><path d="M 230 90 H 890 L 1130 1195 H -30 Z" fill={P.ivory} opacity={0.06} /><rect x={80} y={1060} width={920} height={24} fill="#0C2C48" stroke={INK} strokeWidth={6} opacity={0} />
    <Wet t={t} xs={[330, 780]} /></g>
);
const HER = {x: 690, s: 1.5, y: 640 + 563 * 1.5};
export const Stop: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 29.18, 34.2);
  const put = sm(t, 29.35, 30.15);
  const roll = t * 700;
  const out = Math.max(0, t - 33.3);
  return (
    <g>
      <g transform={`translate(${690} 640) scale(${1 + 0.16 * k}) translate(-690 -640)`}>
        <Shelter t={t} />
        <Bus x={420 + 900 * out * out * 1.6 + 4 * Math.sin(t * 24)} y={G - 30} s={1.12} t={t} roll={out * out * 900} />
        {FRAMES.map((x) => <rect key={x} x={x - 13} y={60} width={26} height={G - 60} fill="#0A2238" stroke={INK} strokeWidth={5} />)}
        <Fig who="her" t={t} x={HER.x} y={HER.y} s={HER.s} shadow turn={-0.35 + 0.1 * sm(t, 31.2, 31.9)} wind={0.7} rim={0.9} rimColor={P.sky}
          gaze={{x: lerp(-0.7, -0.35, sm(t, 31.6, 32.1)), y: lerp(0, 0.95, sm(t, 31.7, 32.2)) - 0.85 * sm(t, 33.5, 34.0)}}
          pose={{tilt: 7 * sm(t, 31.9, 32.6) - 5 * sm(t, 33.6, 34.1), handL: {x: -62, y: -268}, handR: {x: 58, y: -266}, bob: 3 * Math.sin(t * 2)}}
          face={faceAt(t, [[29.2, 'neutral', {smile: 0.05, browUp: 0.5, wide: 0.4}], [30.1, 'smile', {smile: 0.5}], [31.0, 'smile', {smile: 0.7}], [31.8, 'neutral', {smile: 0.1, browIn: 0.35}], [32.6, 'wistful', {smile: -0.22, lid: 0.42, browIn: 0.75}], [33.5, 'wistful', {smile: -0.2, lid: 0.4}], [34.1, 'wistful', {smile: 0, lid: 0.1}]])} />
      </g>
      {/* over his shoulder */}
      <g transform={`translate(${-40 * k} ${20 * k}) scale(${1 + 0.05 * k})`}>
        {put < 1 && <Phone x={452} y={lerp(1290, 1660, put)} r={14} s={2.1} lit={1 - put} />}
        <Fig who="him" t={t} x={120} y={960 + 563 * 2.5} s={2.5} back turn={0.2} wind={0.8} rim={1.1} pose={{handR: {x: lerp(128, 104, put), y: lerp(-372, -240, put)}, handL: {x: -100, y: -250}, bob: 2.5 * Math.sin(t * 2.2), tilt: 3}} />
        <g transform={`translate(${120 + 6 * Math.sin(t * 1.4)} ${960 + 2.5 * 2.5 * -Math.sin(t * 2.2)}) scale(2.5)`}><path d="M -66 -106 Q -88 -158 -44 -140 Q -36 -178 0 -144 Q 26 -178 44 -138 Q 88 -152 72 -102 Q 6 -138 -66 -106 Z" fill="#141722" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M -70 -70 Q -58 0 -72 66 M -34 -92 Q -20 0 -34 92 M 6 -98 Q 18 0 4 100 M 46 -88 Q 58 0 44 90 M 82 -58 Q 90 0 78 56" stroke="#3C5672" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      </g>
    </g>
  );
};
/** Face to face: same height, same light, a sliver of air between the hands. */
export const Face: React.FC<{t: number}> = ({t}) => {
  const on = [0, 1, 2].map((i) => sm(t, 35.95 + i * 0.3, 36.2 + i * 0.3));
  const hx = 540 + 0 * t;
  const settle = sm(t, 35.0, 35.7);
  const breath = Math.sin((t - 35.1) * 2.6);
  return <g><Shelter t={t} dots={<Dots t={t} on={on} ph={0} />} />
    <Fig who="him" t={t} x={330} y={G} s={S} shadow turn={0.62} gaze={{x: 0.85, y: lerp(0.6, 0, sm(t, 35.0, 35.5))}} wind={0.55 + 0.2 * Math.sin(t * 1.3)} pose={{handR: hb(...toT(mixPt({x: 470, y: 900}, {x: hx - 24, y: 884}, settle)), 330, G, S), handL: {x: -90, y: -258}, tilt: lerp(3, -2, settle), bob: 2.4 * Math.sin(t * 2.2)}} face={faceAt(t, [[34.6, 'wistful', {smile: -0.05}], [35.7, 'neutral', {smile: 0.12, browIn: 0.4}], [37.0, 'hope', {smile: 0.16, wet: 0.35}]])} />
    <Fig who="her" t={t} x={780} y={G} s={S} shadow turn={-0.62} gaze={{x: -0.85, y: lerp(0.35, 0, sm(t, 35.3, 35.9))}} wind={0.55 + 0.2 * Math.sin(t * 1.3)} pose={{handL: hb(...toT(mixPt({x: 640, y: 900}, {x: hx + 46, y: 884}, settle)), 780, G, S), handR: {x: 90, y: -258}, tilt: lerp(-3, 2, settle), bob: 5 * breath * sm(t, 35.2, 35.9)}} face={faceAt(t, [[34.6, 'wistful', {smile: -0.1}], [36.0, 'neutral', {smile: 0.05, browIn: 0.5, wide: 0.2}], [37.2, 'wistful', {smile: 0.1, lid: 0.1, wet: 0.4}]])} />
    <circle cx={hx + 11} cy={884} r={34 + 4 * audio(t).bass} fill="url(#glowC)" opacity={0.35 * settle} /></g>;
};
const toT = (p: {x: number; y: number}): [number, number] => [p.x, p.y];
