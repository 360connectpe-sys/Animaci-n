import React from 'react';
import {Candle, Fig, INK, N, faceAt, groove, lerp, mixc, pulse, rnd, sm} from './kit';
import {P} from './data/timeline';
export type C = {x: number; y: number; z: number; r?: number};
export const camAt = (t: number, k: [number, C][]): C => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const q = sm(t, k[i - 1][0], k[i][0]); const a = k[i - 1][1]; const b = k[i][1]; return {x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), q)), r: lerp(a.r ?? 0, b.r ?? 0, q)}; } return k[k.length - 1][1]; };
export const Cam: React.FC<{c: C; children: React.ReactNode; cx?: number; cy?: number}> = ({c, children, cx = 540, cy = 960}) => <g transform={`translate(${cx} ${cy}) rotate(${c.r ?? 0}) scale(${c.z}) translate(${-c.x} ${-c.y})`}>{children}</g>;
const S = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Dance hall. lv 0–3: floor, wall, ceiling light up one after another. `sh` slides the layers for the 2D arc. One key light: upper left. */
export const Club: React.FC<{t: number; lv?: number; sh?: number; crowd?: number; children?: React.ReactNode; front?: React.ReactNode; bar?: boolean; floorY?: number}> = ({t, lv = 3, sh = 0, crowd = 1, children, front, floorY = 1330}) => {
  const a = Math.min(1, lv); const b = Math.min(1, Math.max(0, lv - 1)); const c = Math.min(1, Math.max(0, lv - 2));
  const p = pulse(t, 4);
  return <g><rect x={-400} y={-300} width={1900} height={2600} fill="url(#club)" />
    <g transform={`translate(${sh * 0.35} 0)`} {...S}>
      {/* LED wall */}
      {N(7).map((i) => N(4).map((j) => { const on = 0.5 + 0.5 * Math.sin(i * 1.3 + j * 1.9 + Math.floor((t - 0.39) * 2) * 1.7); return <rect key={`${i}${j}`} x={-230 + i * 224} y={330 + j * 190} width={206} height={172} rx={16} fill={mixc('#1C1E52', [P.mag, P.blue, '#7A3FD0', P.cyan][(i + j * 3) % 4], (0.12 + 0.55 * on) * (0.2 + 0.8 * b))} strokeWidth={7} />; }))}
      {[-150, 1010].map((x) => <g key={x}><rect x={x} y={820} width={220} height={500} rx={14} fill="#1A1C44" />{[930, 1110, 1245].map((y, i) => <g key={y}><circle cx={x + 110} cy={y} r={[74, 84, 38][i] * (1 + 0.035 * p)} fill="#2A2C66" /><circle cx={x + 110} cy={y} r={[34, 40, 16][i] * (1 + 0.06 * p)} fill="#4A4EA0" strokeWidth={6} /></g>)}</g>)}
      {/* truss and lamps */}
      <path d="M -300 210 H 1400 M -300 270 H 1400" strokeWidth={12} />{N(15).map((i) => <path key={i} d={`M ${-280 + i * 116} 270 l 58 -60 l 58 60`} strokeWidth={7} fill="none" />)}
      {N(6).map((i) => <g key={i} transform={`translate(${-60 + i * 240} 288) rotate(${-14 + 7 * Math.sin(t * 0.9 + i)})`}><path d={`M -34 40 L 34 40 L 190 1500 H -250 Z`} fill={`url(#${['bC', 'bM', 'bB'][i % 3]})`} stroke="none" opacity={(0.55 + 0.25 * p) * c} /><path d="M -34 0 H 34 L 42 54 H -42 Z" fill="#2B2F6C" /><ellipse cy={54} rx={40} ry={11} fill={mixc('#34376F', '#FFFFFF', c)} strokeWidth={6} /></g>)}
    </g>
    {crowd > 0 && <g transform={`translate(${sh * 0.65} 0)`} opacity={0.96}>{N(7).map((i) => { const g = groove(t + 0.0, 0.5 + 0.3 * rnd(i), rnd(i) > 0.5 ? 2 : 0, 0.4 + 0.6 * rnd(i + 4)); return <Fig key={i} who={(['a', 'd', 'c', 'e', 'b', 'ami2', 'a'] as const)[i]} t={t + i} x={-110 + i * 208 + g.dx * 0.6} y={floorY + 14 - 26 * (i % 2)} s={0.66 + 0.04 * rnd(i)} pose={g.pose} turn={g.turn} filter="url(#night)" />; })}</g>}
    <g transform={`translate(${sh} 0)`} {...S}><rect x={-500} y={floorY} width={2100} height={900} fill="url(#clubF)" />
      {N(6).map((r) => N(9).map((i) => { const y0 = floorY + 6 + 96 * r * (1 + r * 0.16); const y1 = floorY + 6 + 96 * (r + 1) * (1 + (r + 1) * 0.16); const z0 = 1 + (y0 - floorY) / 620; const z1 = 1 + (y1 - floorY) / 620; const x = (q: number, z: number) => 540 + (q - 4.5) * 176 * z; const on = ((i + r + Math.floor((t - 0.39) * 2)) % 3 + 3) % 3 === 0 ? 1 : 0; return <path key={`${r}${i}`} d={`M ${x(i, z0)} ${y0} H ${x(i + 1, z0)} L ${x(i + 1, z1)} ${y1} H ${x(i, z1)} Z`} fill={mixc('#1B2154', [P.mag, P.blue, P.cyan][(i * 2 + r) % 3], (0.1 + 0.5 * on * (0.55 + 0.45 * p)) * a)} strokeWidth={5} />; }))}</g>
    {children}{front}
    <g fill="#fff">{N(16).map((i) => <circle key={i} cx={(rnd(i) * 1300 - 100 + 20 * Math.sin(t + i))} cy={(rnd(i + 30) * 1500 - t * 26 * (0.4 + rnd(i))) % 1500 + 260} r={3 + 3 * rnd(i + 7)} opacity={0.4 * c} />)}</g></g>;
};
/** The couple's flat: hallway wall, fridge, coat rack, door on the right (x 660–1000). open 0–1 swings the door. */
export const Flat: React.FC<{t: number; open?: number; beyond?: React.ReactNode; children?: React.ReactNode; fridge?: number; light?: number; knob?: boolean}> = ({t, open = 0, beyond, children, fridge = 0, light = 1, knob = true}) => { const wx = lerp(340, 26, open); return <g {...S}>
  <rect x={-700} y={-300} width={2600} height={2600} fill={mixc('#1B2E52', '#2F5480', light)} stroke="none" />{N(14).map((i) => <path key={i} d={`M ${-680 + i * 170} -300 V 1420`} stroke="#1B2E52" strokeWidth={5} opacity={0.5} />)}
  <rect x={-700} y={1130} width={2600} height={300} fill="#223C66" /><path d="M -700 1165 H 1900" stroke="#4F7BA8" strokeWidth={6} />
  <rect x={-700} y={1420} width={2600} height={900} fill="#5A3A3E" />{N(9).map((i) => <path key={i} d={`M -700 ${1436 + i * i * 9 + i * 34} H 1900`} stroke="#3B2530" strokeWidth={5} opacity={0.7} />)}
  {/* fridge */}
  <g><rect x={-330} y={640} width={300} height={786} rx={26} fill="#D7E4EE" /><path d="M -330 890 H -30" /><rect x={-64} y={760} width={12} height={90} rx={6} fill="#8FA6BC" strokeWidth={5} />{fridge > 0 && <g><path d={`M -30 890 L ${-30 + 190 * fridge} 930 V 1450 L -30 1410 Z`} fill="#B9CCDC" /><rect x={-316} y={904} width={282} height={500} fill="#F2FBFF" />{[1040, 1190, 1310].map((y) => <path key={y} d={`M -312 ${y} H -36`} stroke="#A9C6DA" strokeWidth={7} />)}<rect x={-290} y={970} width={44} height={66} fill={P.orange} strokeWidth={5} /><circle cx={-200} cy={1012} r={24} fill="#7BC47F" strokeWidth={5} /><rect x={-150} y={1126} width={90} height={60} rx={8} fill={P.cyan} strokeWidth={5} /><path d="M -30 904 L 520 1500 H -260 Z" fill="#DDF6FF" stroke="none" opacity={0.26 * fridge} /><circle cx={-170} cy={1150} r={520} fill="url(#gC)" stroke="none" opacity={0.4 * fridge} /></g>}</g>
  {/* picture and coat hooks */}
  <g transform="translate(330 560)"><rect x={-110} y={-90} width={220} height={180} rx={8} fill="#FFF3DE" /><rect x={-88} y={-68} width={176} height={136} fill="#7FB9D8" strokeWidth={5} /><path d="M -88 50 L -30 -14 L 14 30 L 44 4 L 88 48 V 68 H -88 Z" fill="#E98B5E" strokeWidth={5} /><circle cx={40} cy={-34} r={18} fill="#FFD98A" strokeWidth={4} /></g>
  <circle cx={540} cy={330} r={520} fill="url(#gA)" stroke="none" opacity={0.42 * light} /><path d="M 540 -300 V 250" strokeWidth={7} /><path d="M 470 320 Q 480 246 540 246 Q 600 246 610 320 Z" fill="#E9B45C" /><ellipse cx={540} cy={322} rx={42} ry={12} fill="#FFF3DE" strokeWidth={5} />
  {/* door */}
  <rect x={624} y={420} width={412} height={1016} fill="#8A5A48" /><clipPath id="dw"><rect x={660} y={456} width={340} height={970} /></clipPath><g clipPath="url(#dw)"><rect x={660} y={456} width={340} height={970} fill="#15204A" stroke="none" />{beyond}</g><rect x={660} y={456} width={340} height={970} fill="none" />
  <g transform={`translate(1000 0) skewY(${-9 * open})`}><rect x={-wx} y={456} width={wx} height={970} fill="#B5694F" />{open < 0.75 && [540, 1000].map((y) => <rect key={y} x={-wx * 0.86} y={y} width={wx * 0.66} height={y === 540 ? 380 : 340} rx={10} fill="#9A543F" strokeWidth={6} />)}{knob && open < 0.9 && <g transform={`translate(${-wx + 46 * (1 - open)} 985)`}><rect x={-22} y={-60} width={44} height={120} rx={12} fill="#8A5A2C" strokeWidth={5} /><circle r={29} fill={P.brass} /><path d="M -14 -12 a 18 18 0 0 1 16 -8" stroke="#fff" strokeWidth={5} fill="none" /></g>}</g>
  {children}</g>; };
/** Bedroom at night. Bed left, wardrobe mirror right. */
export const Bedroom: React.FC<{t: number; mirror?: React.ReactNode; children?: React.ReactNode; warm?: number}> = ({t, mirror, children, warm = 0}) => <g {...S}>
  <rect x={-600} y={-500} width={2400} height={2700} fill={mixc('#223A66', '#5B4A6E', warm)} stroke="none" />{N(12).map((i) => <path key={i} d={`M ${-560 + i * 190} -500 V 830`} stroke="#182A4E" strokeWidth={5} opacity={0.6} />)}
  <rect x={-600} y={830} width={2400} height={1400} fill="#3E3350" />{N(7).map((i) => <path key={i} d={`M -600 ${850 + i * i * 9 + i * 40} H 1800`} stroke="#2A2340" strokeWidth={5} />)}
  <g transform="translate(-150 0)"><rect x={150} y={150} width={250} height={320} fill="#101B3E" /><circle cx={330} cy={225} r={32} fill="#FFF3DE" strokeWidth={5} />{N(9).map((i) => <rect key={i} x={162 + i * 26} y={400 - 50 * rnd(i)} width={24} height={70 + 50 * rnd(i)} fill="#1C2C5C" strokeWidth={3} />)}<path d="M 275 150 V 470 M 150 310 H 400" strokeWidth={6} /><path d="M 120 130 H 430" stroke="#8A5A48" strokeWidth={16} /><path d={`M 130 140 Q ${176 + 8 * Math.sin(t)} 300 ${140 + 8 * Math.sin(t * 1.1)} 520 L 96 520 V 140 Z`} fill="#3E6AA0" /></g>
  {/* bed */}
  <rect x={-240} y={560} width={70} height={330} rx={16} fill="#7A4A3E" /><path d="M -200 730 H 470 Q 500 730 500 770 V 850 H -200 Z" fill="#6E8FC4" /><path d="M -200 760 Q 100 725 470 748" stroke="#A9C3EA" strokeWidth={7} fill="none" /><rect x={-170} y={670} width={190} height={74} rx={32} fill="#E9EEF8" /><path d="M -160 850 V 910 M 450 850 V 910" strokeWidth={18} />
  {/* wardrobe mirror */}
  <rect x={520} y={190} width={420} height={690} rx={18} fill="#8A5A48" /><clipPath id="mi"><rect x={548} y={218} width={364} height={634} rx={8} /></clipPath><rect x={548} y={218} width={364} height={634} rx={8} fill="#33507E" /><g clipPath="url(#mi)">{mirror}<path d="M 560 860 L 760 200 H 840 L 640 860 Z" fill="#fff" opacity={0.1} stroke="none" /></g><rect x={548} y={218} width={364} height={634} rx={8} fill="none" />
  {children}</g>;
/** The sleeve's two figures, redrawn in layers: the hollow in the stone, wax, candles. Window coordinates (756 wide, origin top-left). */
export const Dolls: React.FC<{t: number; t0?: number; tug?: number; awake?: number; closed?: number; stitch?: number}> = ({t, tug = 0, awake = 0, closed = 0}) => { const L = 0.08 * Math.sin(t * 1.4); return <g {...S}>
  <rect x={-60} y={-60} width={880} height={880} fill="#8C9DB2" stroke="none" />{N(26).map((i) => <ellipse key={i} cx={rnd(i) * 800} cy={rnd(i + 40) * 800} rx={20 + 60 * rnd(i + 8)} ry={8 + 16 * rnd(i + 3)} fill={i % 2 ? '#7C8EA5' : '#A7B6C6'} stroke="none" opacity={0.6} />)}
  <path d="M 60 300 Q 20 120 190 70 Q 380 20 580 80 Q 760 130 730 340 Q 740 560 600 690 Q 400 770 190 700 Q 20 620 60 300 Z" fill="#5C6E88" strokeWidth={7} /><path d="M 84 306 Q 54 150 204 100 Q 380 56 566 108 Q 716 154 700 340 Q 706 540 582 658 Q 400 730 204 668 Q 58 600 84 306 Z" fill="#42546F" stroke="none" />
  <path d="M 110 640 q 60 30 130 10 q 90 40 160 6 q 100 30 170 -20" stroke="#D9E3EC" strokeWidth={13} fill="none" opacity={0.5} />
  {([[62, 330, 30, '#E9B45C'], [100, 470, 26, '#D93C93'], [640, 235, 30, '#E9B45C'], [676, 420, 27, '#C66BD0'], [560, 640, 25, '#E9B45C'], [94, 196, 22, '#E9B45C']] as const).map(([x, y, r, c], i) => <Candle key={i} x={x} y={y} r={r} c={c} t={t} i={i} />)}
  <Fig who="her" t={t * 0.6} x={226} y={654} s={0.68} r={7} rim={0.5} rimColor="#FFB860" wind={0.05} pose={{handL: {x: -148, y: -330 + 6 * L}, handR: {x: 142, y: -318}, footL: {x: -44, y: 0}, footR: {x: 40, y: 0}, tilt: -6}} close={closed} face={faceAt(0, [[0, 'neutral', {smile: 0.1}]])} gaze={{x: 0.2, y: 0.1}} />
  <Candle x={382} y={600} r={34} c="#FF5A3C" t={t} i={9} />
  <Fig who="him" t={t * 0.6} x={536} y={672} s={0.66} r={-6} rim={0.5} rimColor="#FFB860" shades={lerp(1, 0.18, awake)} pose={{handL: {x: -140 - 26 * tug, y: -330 - 40 * tug}, handR: {x: 142, y: -322}, footL: {x: -42, y: 0}, footR: {x: 46, y: 0}, tilt: 6 - 10 * tug, lean: -3 * tug}} close={closed} gaze={{x: lerp(-0.7 * tug, 0, awake), y: lerp(0.5 * tug, 0, awake)}} face={faceAt(awake, [[0, 'neutral'], [1, 'wistful', {smile: -0.1, browUp: 0.3, wet: 0.7}]])} />
</g>; };
