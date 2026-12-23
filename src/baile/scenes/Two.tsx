import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {HIT, P, S, T, audio, bars, cnt, DURATION} from '../data/timeline';
import {Burst, Chair, Couple, FACE, Glyph, HAND, Her, Him, INK, N, PETAL, Palm, Paper, Sc, Shatter, Word, bell, drop, faceAt, fit, heart, knock, lay, lerp, mixc, pop, rnd, salsa, sm, smooth} from '../components/kit';
import {DISC, RecordSet, WarmWorld} from './One';

/* ================================================================== 07 — a Caribbean street explodes open */
const FC = ['#FF7038', '#267D62', '#FFC857', '#ED6A5A', '#4FA3C7', '#7545CA'];
const House: React.FC<{i: number; x: number; t: number; w?: number}> = ({i, x, t, w = 330}) => {
  const c = FC[i % 6];
  const sh = FC[(i + 3) % 6];
  const h = 900 + (i % 3) * 90;
  return (
    <g transform={`translate(${x} 1240)`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} /><rect x={-w / 2} y={-h} width={26} height={h} fill="#000" opacity={0.12} stroke="none" /><path d={`M ${-w / 2 - 14} ${-h} H ${w / 2 + 14} V ${-h - 34} Q ${w / 4} ${-h - 74} 0 ${-h - 74} Q ${-w / 4} ${-h - 74} ${-w / 2 - 14} ${-h - 34} Z`} fill={mixc(c, '#FFFFFF', 0.45)} />
      {[-82, 82].map((q) => <g key={q} transform={`translate(${q} ${-h + 300})`}><path d="M -46 90 V -90 Q 0 -146 46 -90 V 90 Z" fill="#3A1E2C" /><path d="M -46 90 V -90 Q -30 -120 -4 -124 V 90 Z" fill={sh} opacity={q < 0 ? 1 : 0.95} /><path d={`M 46 90 V -84 l 36 -16 V 106 Z`} fill={sh} />{[-60, -30, 0, 30, 60].map((y) => <path key={y} d={`M -40 ${y} H -10 M 52 ${y - 4} l 24 -10`} strokeWidth={4} opacity={0.5} />)}{q > 0 && <path d="M -24 90 Q -26 30 0 26 Q -20 4 0 -10 Q 22 4 4 26 Q 28 32 28 90 Z" fill={INK} stroke="none" opacity={0.6} />}</g>)}
      {/* balcony with plants */}
      <rect x={-w / 2 + 16} y={-h + 400} width={w - 32} height={20} fill="#FFFDF8" />{N(9).map((q) => <path key={q} d={`M ${-w / 2 + 34 + q * ((w - 68) / 8)} ${-h + 330} V ${-h + 400}`} strokeWidth={6} />)}<path d={`M ${-w / 2 + 16} ${-h + 328} H ${w / 2 - 16}`} strokeWidth={11} />
      {N(6).map((q) => <path key={`p${q}`} d={`M 0 0 Q ${-24 + q * 3} 30 ${-8 + 5 * Math.sin(t * 1.6 + q)} 66 Q 22 34 0 0 Z`} transform={`translate(${-w / 2 + 46 + q * ((w - 92) / 5)} ${-h + 410})`} fill={q % 2 ? '#3FA583' : P.green} strokeWidth={4} />)}
      <path d="M -60 0 V -250 Q 0 -310 60 -250 V 0 Z" fill={sh} /><path d="M 0 -286 V 0" strokeWidth={5} /><circle cx={16} cy={-120} r={7} fill={P.yellow} strokeWidth={4} /><path d="M -60 -250 Q 0 -310 60 -250 L 40 -250 Q 0 -286 -40 -250 Z" fill={P.yellow} />
      {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 118} -210)`}><rect x={-18} y={-34} width={36} height={56} rx={6} fill="#FFE9A8" strokeWidth={5} /><path d="M -24 -34 L 0 -58 L 24 -34 Z" fill={INK} /></g>)}
    </g>
  );
};
const Conga: React.FC<{x: number; y: number; s: number; t: number; c: string}> = ({x, y, s, t, c}) => <g transform={`translate(${x} ${y + 12 * knock(t)}) scale(${s} ${s * (1 - 0.06 * knock(t))})`} stroke={INK} strokeWidth={8}><path d="M -70 -210 Q -96 -90 -52 0 H 52 Q 96 -90 70 -210 Z" fill={c} /><path d="M -84 -130 Q 0 -112 84 -130 M -74 -52 Q 0 -36 74 -52" fill="none" stroke={P.yellow} strokeWidth={11} /><ellipse cy={-212} rx={72} ry={20} fill="#FFF6E2" /></g>;
const Trumpet: React.FC<{x: number; y: number; s: number; t: number; r: number}> = ({x, y, s, t, r}) => { const h = audio(t).high; return <g transform={`translate(${x} ${y}) rotate(${r - 6 * h}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M -200 -8 H 90 Q 150 -14 190 -74 V 74 Q 150 14 90 8 H -200 Z" fill={P.yellow} /><ellipse cx={192} rx={16} ry={74} fill="#E0A030" /><path d="M -90 8 Q -120 70 -60 70 H 30 Q 80 70 60 8" fill="none" strokeWidth={26} /><path d="M -90 8 Q -120 70 -60 70 H 30 Q 80 70 60 8" fill="none" stroke={P.yellow} strokeWidth={12} />{[-60, -26, 8].map((q, i) => <g key={q}><rect x={q - 11} y={-58 + 10 * ((Math.floor(cnt(t)) + i) % 2)} width={22} height={60} rx={5} fill="#FFF3CF" strokeWidth={6} /></g>)}<rect x={-226} y={-16} width={28} height={32} rx={6} fill="#E0A030" />{[0, 1, 2].map((q) => <path key={q} d={`M ${230 + q * 40 * (0.5 + h)} ${-60 - q * 16} Q ${262 + q * 44 * (0.5 + h)} 0 ${230 + q * 40 * (0.5 + h)} ${60 + q * 16}`} stroke={P.ivory} strokeWidth={10} fill="none" strokeLinecap="round" opacity={h} />)}</g>; };
const Street: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs><linearGradient id="cs" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7545CA" /><stop offset="0.3" stopColor="#ED3F5A" /><stop offset="0.52" stopColor="#FF7038" /><stop offset="0.68" stopColor="#FFC857" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#cs)" /><circle cx={540} cy={470} r={170} fill="#FFF3CF" /><circle cx={540} cy={470} r={230 + 20 * audio(t).high} fill="#FFF3CF" opacity={0.25} />
    <House i={0} x={70} t={t} /><House i={2} x={400} t={t} /><House i={1} x={725} t={t} /><House i={4} x={1050} t={t} />
    {[0, 1].map((r) => <g key={r}><path d={`M -20 ${360 + r * 150} Q 540 ${560 + r * 130} 1100 ${330 + r * 170}`} stroke={INK} strokeWidth={5} fill="none" />{N(14).map((i) => { const u = (i + 0.5) / 14; const x = -20 + 1120 * u; const y = (1 - u) ** 2 * (360 + r * 150) + 2 * u * (1 - u) * (560 + r * 130) + u * u * (330 + r * 170); return r ? <g key={i}><circle cx={x} cy={y + 14} r={12} fill="#FFF3CF" stroke={INK} strokeWidth={4} /><circle cx={x} cy={y + 14} r={30} fill={P.yellow} opacity={0.2 + 0.25 * ((Math.floor(cnt(t)) + i) % 2)} /></g> : <path key={i} d={`M ${x - 28} ${y} h 56 l -28 ${60 + 6 * Math.sin(t * 4 + i)} Z`} fill={[P.red, P.ivory, P.blue, P.yellow][i % 4]} stroke={INK} strokeWidth={5} />; })}</g>)}
    <rect y={1236} width={1080} height={700} fill="#8E4A5E" /><rect y={1232} width={1080} height={22} fill="#5A2A44" />{N(9).map((r) => N(9).map((q) => <path key={`${r}${q}`} d="M 0 0 q 60 -14 118 0 v 62 q -58 12 -118 0 Z" transform={`translate(${-60 + q * 126 + (r % 2) * 63} ${1276 + r * 72})`} fill={(r * 3 + q * 5) % 4 ? '#A65C6C' : '#7E3E54'} opacity={0.6} />))}
  </g>
);
export const Calle: React.FC<{t: number}> = ({t}) => {
  const t0 = T.calle;
  const open = sm(t, t0 - 0.02, t0 + 0.5);
  const y = 1420;
  const size = fit('BAILAR', 'B', 1040, 0);
  const x = 540;
  const {dx} = salsa(t);
  const feet = [x - 140 + dx, x + 140 + dx];
  return (
    <AbsoluteFill style={{background: P.blue}}>
      <Sc>
        <rect width={1080} height={1920} fill="url(#htb)" opacity={0.13} />
        {N(20).map((i) => { const a = (i / 20) * 6.283; return <path key={i} d={`M 540 900 L ${540 + Math.cos(a) * 1500} ${900 + Math.sin(a) * 1500} L ${540 + Math.cos(a + 0.17) * 1500} ${900 + Math.sin(a + 0.17) * 1500} Z`} fill={FC[i % 6]} opacity={bell(open, 0, 1, 0.3)} />; })}
        <clipPath id="burst"><path d={`M ${N(40).map((i) => { const a = (i / 40) * 6.283; const r = 1500 * open ** 1.6 * (i % 2 ? 0.78 : 1.12) + 30 * open; return `${540 + Math.cos(a) * r} ${900 + Math.sin(a) * r}`; }).join(' L ')} Z`} /></clipPath>
        <g clipPath="url(#burst)">
          <g transform={`translate(540 960) scale(${1.12 - 0.12 * open + 0.012 * knock(t, 2)}) translate(-540 -960)`}><Street t={t} />
            <Palm x={-20} y={1330} s={1.15} t={t} i={1} /><Palm x={1080} y={1340} s={-1.2} t={t} i={2} />
          </g>
          <g transform="translate(1080 1340) scale(-1.2 1.2)"><Palm x={0} y={0} t={t} i={2} /></g>
          <Conga x={150} y={1380} s={0.95} t={t} c={P.red} /><Conga x={940} y={1390} s={0.86} t={t + 0.166} c={P.blue} /><Trumpet x={190} y={760 + 14 * Math.sin(t * 3)} s={0.66} t={t} r={-24} /><g transform="translate(1080 0) scale(-1 1)"><Trumpet x={180} y={820 + 14 * Math.sin(t * 3 + 1)} s={0.6} t={t} r={-18} /></g>
          <Word text="BAILAR" y={y + size * 0.75 + 4} size={size} fill={P.ivory} stroke={INK} sw={16} each={(i, l) => { const p = feet.reduce((a, f) => a + Math.max(0, 1 - Math.abs(f - (540 + l.x)) / (l.w * 0.8)), 0) * knock(t); const q = pop(t, t0 + 0.12 + i * 0.05, 0.42); return {y: 36 * p + 760 * (1 - q), sy: 1 - 0.1 * p, r: (i % 2 ? 2 : -2) * p, fill: p > 0.4 ? P.yellow : [P.ivory, '#FFE9C8'][i % 2]}; }} />
          <Couple t={t} x={x} y={y} s={1.16} turns={[[S(66), S(67.6)], [S(69.6), S(71.2)]]} rim={1.6} rimColor={P.yellow} dir={1} shadow={0.35} talk />
          <Burst x={540} y={840} a={(t - t0) * 0.9} n={30} c={[P.red, P.yellow, P.ivory, P.green, P.orange]} pow={1.5} s={1.7} seed={5} />
        </g>
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 08 — absence: two white chairs */
const Casita: React.FC<{t: number; k: number}> = ({t, k}) => {
  const g = (c: string) => mixc(c, '#EDE8DC', k);
  return (
    <g stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <Palm x={150} y={1230} s={1.0} t={t} i={0} c={[g('#267D62'), g('#3FA583')]} trunk={g('#8A5A3C')} />
      <path d="M 190 1230 V 830 H 890 V 1230 Z" fill={g('#FF9A6A')} /><path d="M 130 846 L 300 640 H 790 L 950 846 Z" fill={g('#C2413E')} />{N(12).map((i) => <path key={i} d={`M ${200 + i * 62} 838 L ${324 + i * 41} 650`} strokeWidth={4} opacity={0.4} />)}
      {[330, 750].map((x) => <g key={x}><rect x={x - 68} y={918} width={136} height={150} fill={g('#FFE9A8')} /><path d={`M ${x} 918 V 1068 M ${x - 68} 992 H ${x + 68}`} strokeWidth={5} /><path d={`M ${x - 68} 910 h -44 v 168 h 44 Z M ${x + 68} 910 h 44 v 168 h -44 Z`} fill={g('#267D62')} /></g>)}
      <path d="M 480 1230 V 910 H 600 V 1230 Z" fill={g('#4FA3C7')} /><circle cx={582} cy={1080} r={7} fill={g('#FFC857')} />
      <rect x={170} y={1206} width={740} height={34} fill={g('#E8D2B0')} />
      <path d="M -20 1236 Q 540 1206 1100 1236 V 1940 H -20 Z" fill={g('#5FA36A')} />{N(34).map((i) => <path key={i} d="M 0 0 q -6 -20 -12 -26 M 0 0 q 2 -22 0 -32 M 0 0 q 8 -18 14 -24" transform={`translate(${rnd(i) * 1080} ${1290 + rnd(i + 3) * 600})`} strokeWidth={5} strokeLinecap="round" fill="none" stroke={g('#267D62')} />)}
      <g transform="translate(1110 1250) scale(-1.05 1.05)"><Palm x={0} y={0} t={t} i={3} c={[g('#267D62'), g('#3FA583')]} trunk={g('#8A5A3C')} /></g>
    </g>
  );
};
export const Ausencia: React.FC<{t: number}> = ({t}) => {
  const grey = sm(t, S(72.4), S(79));
  const gone = sm(t, S(76), S(81));
  const br = HIT.olvidar2;
  const wipe = sm(t, HIT.borrar2 - 0.75, HIT.borrar2 + 0.1);
  const turnK = sm(t, S(80.4), S(82));
  const reach = sm(t, S(81.6), S(83.4));
  const sy = 1530;
  const size = fit('OLVIDAR', 'B', 980, 0);
  const L = lay('OLVIDAR', 'B', size, 0).l;
  const W = 'M -80 120 C 300 40 760 120 1160 180 C 700 280 300 260 -80 380 C 300 300 760 340 1160 420 C 700 520 300 520 -80 620 C 300 640 760 660 1160 760 C 700 880 300 860 -80 980 C 300 1000 760 1010 1160 1120 C 700 1240 300 1230 -80 1340 C 300 1370 760 1380 1160 1480 C 700 1600 300 1600 -80 1720 C 300 1760 760 1760 1160 1860';
  return (
    <AbsoluteFill>
      <Paper c="#FFFDF8" o={0.55} />
      <Sc>
        <mask id="wipe"><rect width={1080} height={1920} fill="#fff" /><path d={W} stroke="#000" strokeWidth={250} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${wipe} 2`} opacity={wipe > 0 ? 1 : 0} /></mask>
        <g mask="url(#wipe)" opacity={1 - sm(wipe, 0.88, 1)}><rect width={1080} height={1260} fill={mixc('#FF9E6A', '#F1ECE0', grey)} /><circle cx={770} cy={440} r={120} fill={mixc('#FFF3CF', '#FBF8F0', grey)} /><Casita t={t} k={grey} /></g>
        <rect width={1080} height={1920} fill="url(#ht)" opacity={0.04} />
        {/* the word breaks at the same time as she does */}
        {t > br - 0.5 && t < br + 1.5 && <g transform={`translate(540 ${560})`}>{L.map((l) => { const q = pop(t, br - 0.45 + l.i * 0.04, 0.35); const k = Math.max(0, (t - br - 0.12 - (6 - l.i) * 0.05) / 1.05); return <g key={l.i} transform={`translate(${l.x} 0) scale(${q})`}>{k > 0 ? <Shatter c={l.c} f="B" size={size} k={k} seed={l.i + 3} fill={P.black} dir={1} /> : <Glyph c={l.c} f="B" size={size} fill={P.black} />}</g>; })}</g>}
        <Chair x={330} y={sy} s={1.12} /><Chair x={760} y={sy} s={1.12} />
        <Him t={t} x={330} y={sy - 4} s={1.1} seat={176} turn={lerp(0.35, 0.72, turnK)} gaze={{x: lerp(0.3, 0.85, turnK), y: 0.25 * reach}} pose={{tilt: lerp(0, 5, reach), lean: 5 * reach, handL: {x: -52, y: -290}, handR: {x: lerp(62, 214, reach), y: lerp(-290, -286, reach)}}} face={faceAt(t, [[S(72), 'smile', {smile: 0.6}], [S(77), 'smile', {smile: 0.45}], [S(81), 'neutral', {browIn: 0.3}], [S(84), 'wistful', {smile: -0.05, wet: 0.5}], [S(88), 'sad', {smile: -0.3, wet: 0.7}]])} rim={1.1 * (1 - grey)} dir={1} />
        {gone < 1 && <g><clipPath id="hgone"><rect x={500} y={1530 - 700 * (1 - gone)} width={560} height={900} /></clipPath><g clipPath="url(#hgone)"><Her t={t} x={760} y={sy - 4} s={1.1} seat={176} turn={-0.45} gaze={{x: -0.6, y: 0}} face={FACE.smile} pose={{tilt: -4, handL: {x: -84, y: -290}, handR: {x: 52, y: -290}}} wind={0.5} rim={1.1 * (1 - grey)} dir={1} /></g></g>}
        {/* torn paper bits of her */}
        {t > S(76) && N(70).map((i) => { const a = Math.max(0, (t - S(76) - rnd(i) * 1.5) / 1.5); if (a <= 0 || a > 1) return null; const h = 700 * rnd(i) ** 0.9; return <path key={i} d={`M ${-14 - 10 * rnd(i + 1)} -12 L ${12 + 8 * rnd(i + 2)} ${-16 + 8 * rnd(i + 3)} L ${16} ${10 + 8 * rnd(i + 4)} L -10 14 Z`} transform={`translate(${760 + (rnd(i + 5) - 0.5) * 250 + a * 260 * rnd(i + 6) + 40 * Math.sin(a * 7 + i)} ${1530 - 700 + h - a * 420 * rnd(i + 7) - 60 * a}) rotate(${a * 400 + i * 30}) scale(${1.4 * (1 - a * 0.5)})`} fill={['#D2553A', '#FFF8EF', '#17100F', '#A33A24', '#FFC857'][i % 5]} stroke={INK} strokeWidth={3} opacity={1 - a ** 3} />; })}
        {t > HIT.borrar2 - 0.1 && <Word text="BORRAR" f="A" y={760} w={980} track={2} fill={P.black} filter="url(#boil)" each={(i) => { const q = pop(t, HIT.borrar2 - 0.08 + i * 0.04, 0.3); return {o: q > 0 ? 1 - 0.75 * sm(t, HIT.borrar2 + 0.3, S(89)) : 0, sy: q}; }} />}
        {wipe > 0 && wipe < 1 && (() => { const k = wipe * 10; const i = Math.min(9, Math.floor(k)); const f = k - i; const xs = i % 2 ? lerp(1160, -80, f) : lerp(-80, 1160, f); return <g transform={`translate(${xs} ${180 + i * 170 + 90 * f}) rotate(-18)`}><rect x={-150} y={-86} width={300} height={172} rx={34} fill="#FF9AA8" stroke={INK} strokeWidth={13} /><path d="M -150 -46 Q -150 -86 -110 -86 H 20 V 86 H -110 Q -150 86 -150 46 Z" fill={P.blue} stroke={INK} strokeWidth={13} /></g>; })()}
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — QUERER again: every letter is a window */
export const Ventanas: React.FC<{t: number}> = ({t}) => {
  const rows = ['QUE', 'RER'];
  const size = [fit('QUE', 'A', 1000, 14), fit('RER', 'A', 1000, 14)];
  const zoomK = sm(t, S(95.6), S(98));
  const Mini: React.FC<{i: number}> = ({i}) => {
    const u = 0.62;
    const f = {t, y: 0, s: u, rim: 1.2, rimColor: '#FFF3CF'};
    switch (i) {
      case 0: return <><rect x={-300} y={-900} width={600} height={1200} fill={P.orange} /><circle cx={40} cy={-560} r={90} fill="#FFF3CF" /><rect x={-300} y={-60} width={600} height={400} fill={P.green} /><Couple t={t} x={0} y={0} s={u} gap={250} seed={100} /></>;
      case 1: return <><rect x={-300} y={-900} width={600} height={1200} fill={P.blue} />{N(18).map((q) => <circle key={q} cx={-280 + rnd(q) * 560} cy={-880 + rnd(q + 3) * 700} r={3 + 4 * rnd(q)} fill={P.ivory} />)}<rect x={-300} y={-40} width={600} height={400} fill="#17307E" /><Him {...f} x={-58} turn={0.5} close={1} face={{...FACE.tender, happy: 0}} pose={{tilt: 8, handR: {x: 186, y: -400}}} seed={111} /><Her {...f} x={56} turn={-0.5} close={1} face={{...FACE.tender, happy: 0}} pose={{tilt: -10, handL: {x: -188, y: -430}}} seed={112} /></>;
      case 2: return <><rect x={-300} y={-900} width={600} height={1200} fill={P.yellow} /><rect x={-300} y={-50} width={600} height={400} fill="#E8A040" /><Him {...f} x={-76} turn={0.6} gaze={{x: 0.7, y: 0}} face={FACE.happy} talk={Math.max(0, 0.5 * Math.sin(t * 12))} seed={113} pose={{handR: {x: 150, y: -460 + 30 * Math.sin(t * 8)}}} /><Her {...f} x={86} turn={-0.5} gaze={{x: -0.7, y: 0}} face={FACE.happy} seed={114} pose={{tilt: -6, bob: 6 * Math.sin(t * 15), handL: {x: -40, y: -480}}} /></>;
      case 3: return <><rect x={-300} y={-900} width={600} height={1200} fill={P.violet} /><circle cx={-60} cy={-600} r={70} fill={P.ivory} /><rect x={-300} y={-50} width={600} height={400} fill="#4A2A8E" /><Him {...f} x={-70} back seed={115} pose={{tilt: 4, handR: {x: 116, y: -262}}} /><Her {...f} x={70} back seed={116} pose={{tilt: -8, headX: -14, handL: {x: -116, y: -262}}} /></>;
      case 4: return <><rect x={-300} y={-900} width={600} height={1200} fill={P.green} /><rect x={-300} y={-50} width={600} height={400} fill="#174E3D" /><Him {...f} x={-84} turn={0.6} gaze={{x: 0.7, y: 0}} face={FACE.smile} seed={117} pose={{handR: {x: 120, y: -400}}} /><Her {...f} x={84} turn={-0.6} gaze={{x: -0.5, y: 0.2}} face={{...FACE.surprise, mouthO: 0, smile: 0.6, happy: 0}} seed={118} pose={{handL: {x: -76, y: -400}, handR: {x: 30, y: -430}}} /><g transform="translate(0 -262) rotate(8) scale(0.9)"><path d="M 0 60 V -40" stroke={INK} strokeWidth={9} /><path d={heart(34)} transform="translate(0 -60)" fill={P.red} stroke={INK} strokeWidth={6} /></g></>;
      default: return <><rect x={-300} y={-900} width={600} height={1200} fill={P.red} /><g transform="translate(0 -40)"><Couple t={t + 0.6} x={0} y={0} s={u} gap={250} seed={120} turns={[[S(93), S(94.6)], [S(97), S(98.6)]]} /></g><rect x={-300} y={-40} width={600} height={400} fill="#8E0F28" /></>;
    }
  };
  return (
    <AbsoluteFill style={{background: P.black}}>
      <Sc><g transform={`translate(540 960) scale(${1 + 0.05 * knock(t, 2) * (1 - zoomK) + 9 * zoomK ** 3}) translate(${-lerp(540, 540, zoomK)} ${-lerp(960, 1290, zoomK)})`}>
        {rows.map((r, ri) => lay(r, 'A', size[ri], 14).l.map((l) => {
          const i = ri * 3 + l.i;
          const q = pop(t, S(88.7 + i * 0.7), 0.42);
          if (q <= 0) return null;
          const base = ri ? 1650 : 890;
          const id = `win${i}`;
          const h = 0.859 * size[ri];
          return (
            <g key={i} transform={`translate(${540 + l.x} ${base}) scale(${q * (1 + 0.04 * knock(t - 0.03 * i))}) rotate(${(1 - q) * (i % 2 ? 30 : -30)} 0 ${-h / 2})`}>
              <g transform="translate(12 14)"><Glyph c={l.c} f="A" size={size[ri]} fill={[P.red, P.yellow, P.blue, P.orange, P.ivory, P.violet][i]} /></g>
              <clipPath id={id}><path d={(gpath(l.c, size[ri])).d} transform={(gpath(l.c, size[ri])).tr} /></clipPath><clipPath id={`${id}b`}><rect x={-l.w / 2 + 12} y={-h} width={l.w - 24} height={h} /></clipPath>
              <g clipPath={`url(#${id}b)`} opacity={0.34}><g transform={`translate(0 ${-h * 0.16}) scale(${(l.w / 330) * 1.02})`}><Mini i={i} /></g></g>
              <g clipPath={`url(#${id})`}><g transform={`translate(0 ${-h * 0.16}) scale(${(l.w / 330) * 1.02})`}><Mini i={i} /></g></g>
              <Glyph c={l.c} f="A" size={size[ri]} fill="none" stroke={P.ivory} sw={6} />
            </g>
          );
        }))}
      </g></Sc>
      <AbsoluteFill style={{background: P.yellow, opacity: sm(zoomK, 0.86, 1)}} />
    </AbsoluteFill>
  );
};
const gpath = (c: string, size: number) => { const e = Glyph({c, f: 'A', size}) as React.ReactElement; const p = e.props as {d: string; transform: string}; return {d: p.d, tr: p.transform}; };

/* ================================================================== 10 — four spins, four places, one dancer left */
const Kitchen: React.FC<{t: number}> = ({t}) => (
  <g stroke={INK} strokeWidth={7}><rect width={1080} height={1320} fill="#FFC857" stroke="none" />{N(9).map((r) => N(12).map((q) => <rect key={`${r}${q}`} x={q * 92 - 10} y={640 + r * 76} width={88} height={72} fill={(r + q) % 2 ? '#FFFDF8' : '#4FA3C7'} strokeWidth={3} opacity={0.9} />))}<rect x={-10} y={980} width={1100} height={340} fill="#267D62" /><rect x={-10} y={960} width={1100} height={34} fill="#FFFDF8" />{[120, 380, 700, 960].map((x) => <g key={x}><rect x={x - 100} y={1020} width={200} height={250} rx={8} fill="#2F9474" /><circle cx={x + 70} cy={1140} r={9} fill={P.yellow} /></g>)}<rect x={360} y={330} width={360} height={290} fill="#FF9E6A" /><circle cx={600} cy={440} r={50} fill="#FFF3CF" /><path d="M 540 330 V 620 M 360 474 H 720" strokeWidth={9} /><path d="M 330 310 H 750 M 350 316 Q 380 420 346 520 H 440 Q 470 400 450 316 Z M 730 316 Q 700 420 734 520 H 640 Q 610 400 630 316 Z" fill={P.red} /><g transform="translate(180 960)"><rect x={-60} y={-110} width={120} height={110} rx={12} fill="#D9DCE4" /><path d="M -80 -96 H -60 M 60 -96 H 80" strokeWidth={14} /><path d={`M -20 -130 q ${14 * Math.sin(t * 4)} -30 0 -60 M 20 -130 q ${-14 * Math.sin(t * 4)} -30 0 -60`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g><g transform="translate(880 960)"><path d="M -50 0 Q -70 -90 0 -96 Q 70 -90 50 0 Z" fill={P.orange} /><path d="M 0 -96 q 10 -40 40 -44" fill="none" strokeWidth={12} /></g><rect y={1316} width={1080} height={610} fill="#C2553E" stroke="none" />{N(8).map((r) => N(9).map((q) => <rect key={`f${r}${q}`} x={q * 130 - 40 + (r % 2) * 65} y={1330 + r * 80} width={124} height={74} fill="#000" opacity={0.08} stroke="none" />))}</g>
);
const Ballroom: React.FC<{t: number}> = ({t}) => (
  <g stroke={INK} strokeWidth={7}><rect width={1080} height={1320} fill="#7A1636" stroke="none" />{N(8).map((i) => <rect key={i} x={i * 150 - 30} y={0} width={70} height={1320} fill="#5E1028" stroke="none" />)}{[210, 870].map((x) => <g key={x}><path d={`M ${x - 130} 1210 V 620 Q ${x} 440 ${x + 130} 620 V 1210 Z`} fill="#245BFF" /><circle cx={x + 40} cy={690} r={36} fill={P.ivory} /><path d={`M ${x} 536 V 1210 M ${x - 130} 860 H ${x + 130}`} stroke={P.yellow} strokeWidth={10} /><path d={`M ${x - 150} 1230 V 620 Q ${x} 412 ${x + 150} 620 V 1230`} stroke={P.yellow} strokeWidth={16} fill="none" /></g>)}<g transform={`translate(540 0) rotate(${2 * Math.sin(t * 2)})`}><path d="M 0 0 V 380" strokeWidth={9} stroke={P.yellow} /><path d="M -210 470 Q -190 390 0 380 Q 190 390 210 470 Q 0 540 -210 470 Z" fill={P.yellow} />{N(9).map((i) => <g key={i}><path d={`M ${-200 + i * 50} ${476 + 20 * Math.sin((i / 8) * 3.14)} v 40`} stroke={P.ivory} strokeWidth={6} /><circle cx={-200 + i * 50} cy={524 + 20 * Math.sin((i / 8) * 3.14)} r={17} fill="#FFF3CF" /><circle cx={-200 + i * 50} cy={524 + 20 * Math.sin((i / 8) * 3.14)} r={46} fill={P.yellow} opacity={0.22} stroke="none" /></g>)}</g><rect y={1300} width={1080} height={630} fill="#B5683A" stroke="none" />{N(12).map((i) => <path key={i} d={`M ${i * 98} 1300 L ${i * 98} 1930`} strokeWidth={4} opacity={0.35} />)}<rect y={1294} width={1080} height={20} fill={P.yellow} /></g>
);
export const Giros: React.FC<{t: number}> = ({t}) => {
  const b = [S(98), S(100), S(102), S(103.4)];
  const i = t < b[1] ? 0 : t < b[2] ? 1 : t < b[3] ? 2 : 3;
  const sets = [<Kitchen key="k" t={t} />, <Ballroom key="b" t={t} />, <g key="s"><rect width={1080} height={1920} fill="#0C0B12" />{N(9).map((q) => <path key={q} d={`M ${q * 136 - 20} 0 Q ${q * 136 + 40 + 8 * Math.sin(t * 2 + q)} 640 ${q * 136 - 10} 1290 H ${q * 136 + 112} Q ${q * 136 + 150 + 8 * Math.sin(t * 2 + q)} 640 ${q * 136 + 118} 0 Z`} fill={q % 2 ? '#5E0F26' : '#7A1430'} opacity={0.55} />)}<rect y={1290} width={1080} height={640} fill="#1A1622" /></g>];
  const cut = b[Math.min(2, i)];
  const k = i < 3 ? sm(t, cut - 0.02, cut + 0.36) : 1;
  const idx = Math.min(2, i);
  const alone = sm(t, S(103), S(103.8));
  const y = 1500;
  const turns: [number, number][] = [[S(98) - 0.1, S(99.3)], [S(100) - 0.24, S(101.2)], [S(102) - 0.24, S(103.4)]];
  const px = 540 + 135 * 1.18;
  return (
    <AbsoluteFill style={{background: P.yellow}}>
      <Sc>
        {idx > 0 && sets[idx - 1]}
        {/* the skirt opens and the next room comes out of it */}
        <clipPath id="skirt"><path d={(() => { const r = 1900 * k ** 1.7 + 4; return `M ${N(24).map((q) => { const a = (q / 24) * 6.283 + k * 2.4; const rr = r * (1 + 0.09 * Math.cos(q * Math.PI)); return `${px + Math.cos(a) * rr} ${y - 330 + Math.sin(a) * rr}`; }).join(' L ')} Z`; })()} /></clipPath>
        <g clipPath="url(#skirt)">{sets[idx]}</g>
        {idx === 2 && <g opacity={k}><path d="M 480 -20 L 600 -20 L 900 1560 L 180 1560 Z" fill={P.ivory} opacity={0.14} /><ellipse cx={540} cy={1530} rx={390} ry={64} fill={P.ivory} opacity={0.22} /></g>}
        {t > HIT.bailar3 - 0.12 && <Word text="BAILAR" y={620} w={900} track={6} fill={P.ivory} each={(q) => { const o = pop(t, HIT.bailar3 - 0.1 + q * 0.045, 0.3); return {o: o > 0 ? (q % 2 && Math.sin(t * 40) > 0.7 ? 0.5 : 1) : 0, s: o}; }} filter={`drop-shadow(0 0 16px ${P.red})`} />}
        <Couple t={t} x={540} y={y} s={1.18} turns={turns} herO={1 - alone} rim={1.4} rimColor={idx === 2 ? P.ivory : P.yellow} dir={1} shadow={0.35} face={alone > 0.5 ? {...FACE.wistful, smile: 0.1} : undefined} />
        {alone > 0 && alone < 1 && N(30).map((q) => <path key={q} d={PETAL} transform={`translate(${px + (rnd(q) - 0.5) * 220 + 260 * alone * (rnd(q + 4) - 0.3)} ${y - rnd(q + 1) * 760 - 120 * alone}) rotate(${q * 50 + 200 * alone}) scale(2)`} fill={q % 2 ? P.red : '#D2553A'} opacity={1 - alone} />)}
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — NOVIAS: a carousel of other people */
const Pola: React.FC<{x: number; y: number; r?: number; s?: number; bg: string; children: React.ReactNode; id: string}> = ({x, y, r = 0, s = 1, bg, children, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-168} y={-206} width={352} height={430} fill="#000" opacity={0.28} /><rect x={-176} y={-216} width={352} height={430} rx={5} fill="#FFFDF8" stroke={INK} strokeWidth={5} /><clipPath id={id}><rect x={-152} y={-192} width={304} height={316} /></clipPath><g clipPath={`url(#${id})`}><rect x={-152} y={-192} width={304} height={316} fill={bg} /><rect x={-152} y={-192} width={304} height={316} fill="url(#ht)" opacity={0.12} />{children}</g></g>
);
const BG = [P.yellow, P.red, P.blue, P.green, P.violet, P.orange];
const Face: React.FC<{t: number; o?: number; look?: number; seed: number; smile?: number}> = ({t, o, look = 0, seed, smile = 0.7}) => <Her t={t} x={0} y={532} s={0.9} other={o} seed={seed} face={{...FACE.smile, smile, happy: 0}} gaze={{x: look, y: 0}} turn={look * 0.4} wind={0.4} />;
export const Otras: React.FC<{t: number}> = ({t}) => {
  const spinA = (t - S(105)) * 1.55;
  const inn = sm(t, S(105) - 0.02, S(106.4));
  const cards = N(6).map((i) => { const a = spinA + (i / 6) * 6.283; return {i, a, z: Math.sin(a), x: 540 + Math.cos(a) * 400 * inn, y: 900 + Math.sin(a) * 150}; }).sort((p, q) => p.z - q.z);
  const front = cards[5];
  const flash = Math.max(0, (front.z - 0.965) / 0.035);
  const draw = (c: (typeof cards)[0]) => { const her = c.i === front.i && flash > 0.35; return <Pola key={c.i} id={`car${c.i}`} x={c.x} y={c.y} r={7 * Math.cos(c.a)} s={(0.78 + 0.34 * c.z) * lerp(0.2, 1, inn)} bg={her ? P.ivory : BG[c.i]}>{her ? <Face t={t} seed={330 + c.i} smile={0.8} /> : <Face t={t} o={c.i} seed={300 + c.i} look={-Math.cos(c.a)} smile={0.5 + 0.4 * Math.sin(c.i)} />}</Pola>; };
  return (
    <AbsoluteFill style={{background: P.yellow}}>
      <Sc>
        <rect width={1080} height={1920} fill="url(#htb)" opacity={0.1} />
        <path d="M 0 0 H 1080 V 620 L 0 760 Z" fill={P.violet} /><path d="M 0 0 H 1080 V 620 L 0 760 Z" fill="url(#hatch)" opacity={0.12} />
        {/* the word as a ticker that never ends */}
        {[0, 1, 2].map((r) => t > HIT.novias - 0.2 + r * 0.09 && <g key={r} transform={`rotate(-7.4 540 960) translate(${(r % 2 ? 1 : -1) * ((t * 230) % 1010) - (r % 2 ? 1010 : 0)} 0)`}>{N(4).map((q) => <Word key={q} text="NOVIAS" f="A" x={500 + q * 1010} y={[440, 1560, 1846][r]} w={940} track={4} fill={r === 1 ? P.red : r === 2 ? P.black : P.ivory} />)}</g>)}
        {cards.filter((c) => c.z < 0).map(draw)}
        <Him t={t} x={540} y={1560} s={1.28} st="sticker" turn={0.5 * Math.sin(spinA * 1.3)} gaze={{x: Math.cos(front.a), y: 0.05}} pose={{tilt: 4 * Math.sin(t * 3), handL: {x: -104, y: -290}, handR: {x: 104, y: -290}}} face={flash > 0.35 ? {...FACE.hope, smile: 0.1, browIn: 0.8, wet: 0.5} : {...FACE.neutral, smile: 0.42 + 0.1 * Math.sin(t * 5), browIn: 0.25}} />
        <g transform="translate(0 330)">{cards.filter((c) => c.z >= 0).map(draw)}</g>
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 12 — NINGUNA: a hundred photos, one face */
export const Ninguna: React.FC<{t: number}> = ({t}) => {
  const flip0 = HIT.ninguna - 0.16;
  const one = sm(t, S(116.6), S(118));
  const flash = bell(t, S(118.6), S(119.4), 0.12);
  return (
    <AbsoluteFill>
      <Paper c={P.ivory} o={0.6} />
      <Sc>
        {N(28).map((i) => {
          const c = i % 4;
          const r = Math.floor(i / 4);
          const X = 150 + c * 262;
          const Y = 190 + r * 268;
          const d = drop(t, S(112) + (27 - i) * 0.022, 0.5);
          const fl = Math.min(1, Math.max(0, (t - flip0 - 0.022 * Math.hypot(c - 1.5, r - 3) * 3) / 0.34));
          const her = fl > 0.5;
          const sx = Math.abs(Math.cos(fl * Math.PI));
          const tone = [P.ivory, '#EADFCB', '#F6D9D2'][i % 3];
          return <g key={i} transform={`translate(${X} ${Y - 2200 * d}) rotate(${(rnd(i) - 0.5) * 22 * (1 - fl) + 30 * d}) scale(${(0.74 + 0.02 * knock(t)) * sx + 0.001} ${0.74})`} opacity={1 - one}><Pola id={`nn${i}`} x={0} y={0} bg={her ? tone : BG[(i * 5) % 6]}>{her ? <Face t={t} seed={400} smile={0.7} /> : <Face t={t} o={(i * 5) % 6} seed={420 + i} look={(rnd(i) - 0.5) * 1.6} />}</Pola></g>;
        })}
        {one > 0 && <g><rect width={1080} height={1920} fill={P.red} opacity={one} /><rect width={1080} height={1920} fill="url(#htb)" opacity={0.12 * one} /><g transform={`translate(540 930) rotate(${lerp(-9, -2.5, one)}) scale(${lerp(0.6, 2.35, one)})`}><Pola id="nnb" x={0} y={0} bg={P.ivory}><Face t={t} seed={440} smile={0.75} /></Pola></g></g>}
        {t > HIT.ninguna - 0.14 && <Word text="NINGUNA" y={lerp(1010, 1640, one)} w={1000} fill={P.ivory} stroke={P.black} sw={22} each={(i) => { const q = pop(t, HIT.ninguna - 0.12 + i * 0.035, 0.34); return {s: q, y: -10 * knock(t - 0.02 * i), fill: one > 0.5 ? P.yellow : P.ivory}; }} />}
      </Sc>
      <AbsoluteFill style={{background: P.black, opacity: sm(t, S(119.3), S(120)) + 0 * flash}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 13 — MI SOL / LUNA: gravity lets go, the thread does not */
export const Luna: React.FC<{t: number}> = ({t}) => {
  const off = sm(t, HIT.sol + 0.12, HIT.sol + 0.9);
  const fl = sm(t, S(121), S(124.6));
  const toMoon = sm(t, S(125), S(127.4));
  const away = sm(t, S(121), S(129));
  const inn = sm(t, S(120) - 0.02, S(121.4));
  const E = {x: 300, y: lerp(2300, 1640, inn) + 420 * toMoon};
  const M = {x: lerp(1500, 610, toMoon), y: lerp(560, 1290, toMoon), r: lerp(200, 330, toMoon)};
  const hx = lerp(300, 560, fl) + lerp(0, 40, toMoon);
  const hy = lerp(E.y - 238, 1330, fl) + lerp(0, M.y - M.r - 1330 + 6, toMoon) - 24 * Math.sin(t * 2) * fl * (1 - toMoon);
  const sx = lerp(760, 940, away);
  const syy = lerp(900, 520, away);
  const hs = 0.86;
  const p0 = {x: hx + 62 * hs, y: hy - 420 * hs};
  const p1 = {x: sx - 70 * 0.6, y: syy - 300 * 0.6};
  const music = sm(t, S(124), S(126));
  const wav = (o: number) => { const pts = N(41).map((i) => { const u = i / 40; const x = lerp(p0.x, p1.x, u); const y = lerp(p0.y, p1.y, u); const nx = -(p1.y - p0.y); const ny = p1.x - p0.x; const l = Math.hypot(nx, ny) || 1; const am = Math.sin(u * Math.PI); const d = am * (lerp(60, 26, away) * Math.sin(u * 7 - t * 4) + o * music * 1.0); return `${x + (nx / l) * d} ${y + (ny / l) * d}`; }); return `M ${pts.join(' L ')}`; };
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${mixc('#4A2A9A', '#14143A', off)} 0%, ${mixc('#1C1450', '#0A0A1E', off)} 60%, #07070F 100%)`}}>
      <Sc>
        {N(90).map((i) => { const x = rnd(i) * 1080; const y = ((rnd(i + 3) * 1920 + t * 26 * (0.4 + rnd(i))) % 1920); const s = 3 + 7 * rnd(i + 6); return i % 5 ? <circle key={i} cx={x} cy={y} r={s * 0.5} fill={P.ivory} opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))} /> : <path key={i} d={`M ${x} ${y - s * 2} Q ${x} ${y} ${x + s * 2} ${y} Q ${x} ${y} ${x} ${y + s * 2} Q ${x} ${y} ${x - s * 2} ${y} Q ${x} ${y} ${x} ${y - s * 2} Z`} fill={P.yellow} opacity={0.8} />; })}
        {/* constellation of the two chairs */}
        <g stroke={P.ivory} strokeWidth={3} opacity={0.5} fill="none">{[[760, 1240], [890, 1210]].map(([x, y], q) => <g key={q}><path d={`M ${x} ${y} l 8 -150 l 66 -8 l 6 86 l -76 6 M ${x + 78} ${y - 72} l 6 78`} strokeDasharray="6 9" />{[[0, 0], [8, -150], [74, -158], [80, -72], [84, 6]].map(([a, b], i) => <circle key={i} cx={x + a} cy={y + b} r={6} fill={P.ivory} />)}</g>)}</g>
        {/* the sun, which goes out with the word */}
        <g transform={`translate(${lerp(330, 300, off)} ${lerp(470, 440, off)}) scale(${lerp(1, 0.0, toMoon) + 0.001})`}>{N(18).map((i) => <path key={i} d="M -20 -230 L 0 -320 L 20 -230 Z" transform={`rotate(${i * 20 + t * 24}) scale(${lerp(1 + 0.12 * knock(t, 2), 0.5, off)})`} fill={P.orange} opacity={1 - off} />)}<circle r={lerp(210, 150, off)} fill={mixc(P.yellow, '#3A3450', off)} stroke={INK} strokeWidth={8} /><circle r={lerp(210, 150, off)} fill="url(#ht)" opacity={0.15} /></g>
        {[[900, 1500, 74, P.orange, 1], [120, 960, 52, P.violet, 0], [960, 860, 40, P.green, 0]].map(([x, y, r, c, ring], i) => <g key={i} transform={`translate(${(x as number) + 24 * Math.sin(t * 0.8 + i)} ${(y as number) + 18 * Math.cos(t * 0.9 + i) + 140 * toMoon}) rotate(${t * 20 + i * 40})`}><circle r={r as number} fill={c as string} stroke={INK} strokeWidth={7} /><path d={`M ${-(r as number) * 0.9} -8 Q 0 ${(r as number) * 0.3} ${(r as number) * 0.9} -8`} stroke={INK} strokeWidth={6} fill="none" opacity={0.5} />{ring ? <ellipse rx={(r as number) * 1.75} ry={(r as number) * 0.4} fill="none" stroke={P.yellow} strokeWidth={10} /> : null}</g>)}
        {/* moon, with the word half in its shadow */}
        <g transform={`translate(${M.x} ${M.y})`}><circle r={M.r * 1.5} fill={P.ivory} opacity={0.1} /><circle r={M.r} fill="#E9E4D6" stroke={INK} strokeWidth={9} /><path d={`M 0 ${-M.r} A ${M.r} ${M.r} 0 0 1 0 ${M.r} A ${M.r * 0.72} ${M.r} 0 0 0 0 ${-M.r} Z`} fill="#B9B3A4" />{[[-0.4, -0.3, 0.17], [-0.1, 0.35, 0.22], [0.35, -0.1, 0.12], [-0.55, 0.25, 0.1], [0.1, -0.55, 0.1]].map(([a, b, r], i) => <circle key={i} cx={a * M.r} cy={b * M.r} r={r * M.r} fill="#CFC8B8" stroke="#A8A294" strokeWidth={5} />)}</g>
        {t > HIT.sol - 0.62 && t < S(125.8) && <Word text="MI SOL" y={1130} w={860} fill={mixc(P.yellow, '#4A4468', off)} o={1 - sm(t, S(124.8), S(125.8))} each={(i) => { const q = pop(t, HIT.sol - 0.6 + i * 0.07, 0.4); return {s: q, y: 60 * off * off * (i % 2 ? 1 : 0.4), r: off * (i % 2 ? 7 : -6)}; }} />}
        {t > HIT.luna - 0.26 && <Word text="LUNA" y={560} w={900} track={10} fill={P.ivory} each={(i) => { const q = pop(t, HIT.luna - 0.24 + i * 0.06, 0.45); return {s: q, y: 12 * Math.sin(t * 2 + i), fill: ['#8A86A0', '#BDB8C4', '#E4DFD8', P.ivory][i]}; }} />}
        {/* small painted Earth */}
        <g transform={`translate(${E.x} ${E.y}) rotate(${-t * 30})`}><circle r={240} fill={P.blue} stroke={INK} strokeWidth={9} /><path d="M -170 -120 Q -60 -200 20 -130 Q 60 -60 -20 -20 Q -90 60 -150 0 Z M 60 40 Q 160 0 190 80 Q 130 190 50 160 Q 10 100 60 40 Z M -120 110 Q -60 90 -40 150 Q -90 190 -120 110 Z" fill={P.green} stroke={INK} strokeWidth={6} />{[-150, 10, 120].map((a) => <g key={a} transform={`rotate(${a}) translate(0 -236)`}><Palm x={0} y={8} s={0.13} t={t} /></g>)}</g>
        {[-36, -18, 0, 18, 36].map((o, i) => (i === 2 || music > 0) && <path key={o} d={wav(o)} stroke={i === 2 ? P.red : P.ivory} strokeWidth={i === 2 ? 8 : 3} fill="none" strokeLinecap="round" opacity={i === 2 ? 1 : 0.55 * music} />)}
        {music > 0 && N(5).map((i) => { const u = ((t * 0.32 + i / 5) % 1); return <g key={i} transform={`translate(${lerp(p0.x, p1.x, u)} ${lerp(p0.y, p1.y, u) - 20 * Math.sin(u * 9 + i)}) scale(${Math.sin(u * Math.PI)})`} opacity={music}><ellipse rx={17} ry={12} fill={P.ivory} transform="rotate(-20)" /><path d="M 15 -4 V -66 q 22 8 24 32" stroke={P.ivory} strokeWidth={7} fill="none" /></g>; })}
        <Her t={t} x={sx} y={syy} s={0.6} r={10 * Math.sin(t * 1.4) + 12} turn={-0.4} gaze={{x: -0.7, y: 0.5}} wind={1.6} face={{...FACE.smile, smile: 0.4}} rim={1.4} rimColor={P.ivory} pose={{handL: {x: -120, y: -500}, handR: {x: 130, y: -460}, footL: {x: -44, y: -20 + 12 * Math.sin(t * 3)}, footR: {x: 50, y: 10 * Math.sin(t * 3 + 1)}}} />
        <Him t={t} x={hx} y={hy} s={hs} r={lerp(0, -14, fl) * (1 - toMoon) + 5 * Math.sin(t * 1.7) * fl * (1 - toMoon)} turn={0.5} gaze={{x: 0.6, y: -0.7}} rim={1.3} rimColor={off > 0.5 ? P.ivory : P.yellow} pose={toMoon > 0.6 ? {seat: 1, seatH: 120, handR: {x: 104, y: -470}, handL: {x: -90, y: -170}} : {handR: {x: lerp(90, 130, fl), y: lerp(-330, -580, fl)}, handL: {x: -130, y: -400}, footL: {x: -50, y: -34 * fl + 14 * Math.sin(t * 4) * fl}, footR: {x: 56, y: -6 * fl}}} face={faceAt(t, [[S(120), 'hope', {smile: 0.3}], [HIT.sol, 'hope', {smile: 0.2}], [HIT.sol + 0.8, 'wistful', {wet: 0.5}], [S(128), 'wistful', {smile: 0.15, wet: 0.5}]])} />
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 14 — PIENSO: the lid opens, the word becomes a maze */
export const Pienso: React.FC<{t: number}> = ({t}) => {
  const lid = pop(t, S(129.2), 0.4);
  const inside = sm(t, S(131.4), S(132.4));
  const maze = sm(t, S(133), S(134));
  const shot = sm(t, S(135), S(136));
  const hx = 540;
  const hy = 1330;
  const s = 2.35;
  const items = N(16);
  const size = fit('PIENSO', 'B', 1040, 0);
  const row = 210;
  return (
    <AbsoluteFill style={{background: P.black}}>
      {inside < 1 && <><Paper c={P.orange} o={0.8} /><Sc><rect width={1080} height={1920} fill="url(#htb)" opacity={0.12} />
        <g transform={`translate(540 700) scale(${1 + 3.4 * inside ** 2}) translate(-540 -700)`}>
          {N(12).map((i) => <path key={i} d={`M 540 760 L ${540 + 1500 * Math.cos(-0.2 - i * 0.25)} ${760 + 1500 * Math.sin(-0.2 - i * 0.25)} L ${540 + 1500 * Math.cos(-0.32 - i * 0.25)} ${760 + 1500 * Math.sin(-0.32 - i * 0.25)} Z`} fill={P.yellow} opacity={0.5 * Math.min(1, lid)} />)}
          <clipPath id="lidb"><rect x={0} y={hy + (-606) * 0 - 520} width={1080} height={1600} /></clipPath><clipPath id="lidt"><rect x={0} y={0} width={1080} height={hy - 520} /></clipPath>
          <g clipPath="url(#lidt)" transform={`translate(${-250 * lid} ${-150 * lid}) rotate(${-52 * lid} 330 810)`}><Him t={t} x={hx} y={hy + 563 * s - 380} s={s} face={FACE.wistful} seed={51} /></g>
          <ellipse cx={540} cy={812} rx={270 * Math.min(1, lid * 2)} ry={52 * Math.min(1, lid)} fill="#2A1420" stroke={INK} strokeWidth={13} />
          {items.map((i) => {
            const k = Math.max(0, (t - S(129.5) - rnd(i) * 0.4) / 0.95);
            if (k <= 0) return null;
            const a = -Math.PI / 2 + ((i % 8) - 3.5) * 0.32;
            const d = 760 * (1 - Math.exp(-k * 2.2)) * (0.6 + 0.5 * rnd(i + 2));
            const X = 540 + Math.cos(a) * d;
            const Y = 800 + Math.sin(a) * d + 26 * Math.sin(t * 3 + i);
            const q = Math.min(1, k * 4);
            const r = (rnd(i + 4) - 0.5) * 50 + 20 * Math.sin(t * 2 + i);
            const kind = i % 7;
            return <g key={i} transform={`translate(${X} ${Y}) rotate(${r}) scale(${q})`}>
              {kind === 0 && <g transform="scale(0.5)"><Pola id={`pm${i}`} x={0} y={0} bg={P.ivory}><Face t={t} seed={460 + i} /></Pola></g>}
              {kind === 1 && <path d={heart(54)} fill={P.red} stroke={INK} strokeWidth={8} />}
              {kind === 2 && <g><circle r={68} fill="#151518" stroke={INK} strokeWidth={6} /><circle r={50} fill="none" stroke="#3E3E46" strokeWidth={4} /><circle r={24} fill={P.red} /><circle r={5} fill={INK} /></g>}
              {kind === 3 && <g stroke={INK} strokeWidth={7}><rect x={-76} y={-46} width={152} height={92} rx={24} fill={P.blue} /><path d="M -40 44 L -58 78 L -6 46 Z" fill={P.blue} /><path d="M -46 -14 H 46 M -46 14 H 16" stroke={P.ivory} strokeWidth={11} strokeLinecap="round" /></g>}
              {kind === 4 && <Couple t={t} x={0} y={110} s={0.32} seed={470 + i} st="sticker" />}
              {kind === 5 && <g stroke={INK} strokeWidth={8}><circle r={60} fill={P.ivory} /><path d="M 0 0 V -38" strokeLinecap="round" transform={`rotate(${t * 400})`} /><path d="M 0 0 V -26" stroke={P.red} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 60})`} /></g>}
              {kind === 6 && <Chair x={0} y={70} s={0.42} />}
            </g>;
          })}
          <g clipPath="url(#lidb)"><Him t={t} x={hx} y={hy + 563 * s - 380} s={s} gaze={{x: 0.3 * Math.sin(t * 3), y: -0.8}} face={faceAt(t, [[S(129), 'wistful'], [S(130), 'surprise', {mouthO: 0.5}], [S(131.6), 'wistful', {smile: 0.2}]])} seed={52} /></g>
        </g></Sc></>}
      {inside > 0 && <Sc><g opacity={inside}>
        <rect width={1080} height={1920} fill={P.black} />
        <g transform={`translate(540 960) scale(${lerp(1.5, 1, smooth(inside)) * (1 + 0.9 * shot)}) translate(-540 -960)`}>
          {/* rows of the same word slide against each other: corridors */}
          {N(9).map((r) => { const m = r === 4; const o = m ? 1 : maze; const dir = r % 2 ? 1 : -1; return o > 0 && <g key={r} opacity={m ? 1 : 0.92 * o} transform={`translate(${m ? 0 : dir * 60 * Math.sin(t * 2.4 + r) * (1 - shot)} 0)`}><Word text="PIENSO" y={960 + (r - 4) * row + size * 0.375} size={size * lerp(1, 0.94, maze)} fill={m ? P.ivory : [P.red, '#5A5860', P.blue, '#5A5860', P.orange][r % 5]} each={(i) => { const q = m ? pop(t, HIT.pienso - 0.32 + i * 0.05, 0.4) : 1; return {s: q, sy: m ? 1 + 0.12 * audio(t).bass : 1}; }} /></g>; })}
        </g>
        {(() => { const u = sm(t, S(131.8), S(135.2)); const px = lerp(90, 640, u); const py = 960 - size * 0.375 * lerp(1, 0.94, maze) + 2; return <g opacity={1 - shot}><Him t={t} x={px} y={py} s={0.36} turn={0.6} gaze={{x: 0.8, y: 0}} st="sticker" face={FACE.hope} pose={{footL: {x: 40 * Math.sin(t * 11), y: -22 * Math.max(0, Math.cos(t * 11))}, footR: {x: -40 * Math.sin(t * 11), y: -22 * Math.max(0, -Math.cos(t * 11))}, handR: {x: 100 + 60 * sm(t, S(134), S(135)), y: -330 - 80 * sm(t, S(134), S(135))}}} />{maze > 0 && <Her t={t} x={800} y={py} s={0.36 * pop(t, S(133.6), 0.4)} turn={-0.5} gaze={{x: -0.7, y: 0}} st="sticker" face={FACE.smile} />}</g>; })()}
        {/* he almost reaches her and it is only a photograph */}
        {shot > 0 && <g transform={`translate(540 930) rotate(${lerp(10, -3, shot)}) scale(${lerp(0.3, 1.9, shot)})`}><Pola id="shot" x={0} y={0} bg={P.orange}><g transform="translate(0 116) scale(0.42)"><Couple t={S(134)} x={0} y={0} seed={490} /></g></Pola></g>}
      </g></Sc>}
      <AbsoluteFill style={{background: '#FFFDF8', opacity: bell(t, S(135), S(135.9), 0.14)}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 15 — the last turn on the record (and the loop) */
export const Final: React.FC<{t: number}> = ({t}) => {
  const t0 = S(136);
  const spinT: [number, number] = [S(136.9), S(138.2)];
  const gone = sm(t, S(137.5), S(138.5));
  const still = sm(t, S(139), S(139.8));
  const into = sm(t, S(139.9), S(141.2)); // he shrinks into the label
  const arm = 1 - sm(t, S(140.2), DURATION - 0.03);
  const left = DURATION - t;
  const rot = -260 * left * Math.min(1, left / 0.7) * 0.5;
  const photo = 1 - sm(t, t0 - 0.02, t0 + 0.5);
  const ground = 1 - into;
  return (
    <AbsoluteFill>
      <RecordSet t={t} rot={rot} arm={arm} title={sm(t, S(136.2), S(137.6))} zoom={1 + 0.13 * (1 - sm(t, t0, S(141)))}>
        <g opacity={ground}>{N(7).map((i) => { const r = DISC.r * (0.44 + i * 0.08); return <path key={i} d={`M ${540 - r} 1090 A ${r} ${r * 0.19 * ground} 0 0 0 ${540 + r} 1090`} stroke={i % 2 ? P.yellow : P.ivory} strokeWidth={4} fill="none" opacity={0.9} />; })}</g>
        <g transform={`translate(540 ${lerp(1110, 930 + 10, into)}) scale(${lerp(1, 0.02, into)}) translate(-540 -1110)`} opacity={1 - sm(into, 0.8, 1)}>
          {t < S(139) && <g><Couple t={t} x={540} y={1110} s={0.86} st="sticker" turns={[spinT]} herO={1 - gone} gap={256} rim={1.2} rimColor={P.orange} face={gone > 0.6 ? {...FACE.wistful, smile: 0.2} : undefined} /></g>}
          {t >= S(139) && <Him t={t} x={540 - 110 + 60 * still} y={1110} s={0.86} st="sticker" close={1} face={{...FACE.tender, happy: 0, smile: 0.42}} pose={{...salsa(t, 0.7).pose, handR: {x: 100, y: -300}, handL: {x: -100, y: -300}}} />}
          {gone > 0 && gone < 1 && N(26).map((i) => <path key={i} d={PETAL} transform={`translate(${655 + (rnd(i) - 0.5) * 180 + 300 * gone * (rnd(i + 3) - 0.2)} ${1100 - rnd(i + 1) * 560 - 160 * gone}) rotate(${i * 50 + 260 * gone}) scale(1.9)`} fill={i % 2 ? P.red : '#D2553A'} opacity={1 - gone} />)}
        </g>
      </RecordSet>
      {photo > 0 && <Sc><g transform={`translate(540 930) rotate(${-3 - 200 * (1 - photo)}) scale(${1.9 * photo})`}><Pola id="shot2" x={0} y={0} bg={P.orange}><g transform="translate(0 116) scale(0.42)"><Couple t={S(134)} x={0} y={0} seed={495} /></g></Pola></g></Sc>}
    </AbsoluteFill>
  );
};
export {HAND, Img, staticFile, bars, WarmWorld, drop};
