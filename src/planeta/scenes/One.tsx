import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Glyph, N, Paper, Sc, Word, fit, lay, pop} from '../../baile/components/kit';
import {BEAT, COVER, DURATION, HIT, P, T, audio, b, bars, cnt} from '../data/timeline';
import {DanceHer, DanceHim, FACE, Her, Him, INK, Shoe, bell, faceAt, lerp, mixc, rnd, sm, smooth} from '../cast';

export const BEATK = (t: number, d = 6) => { const f = ((cnt(t) % 1) + 1) % 1; return Math.exp(-d * f); };
export const HALF = (t: number, d = 6) => { const f = (((cnt(t) * 2) % 1) + 1) % 1; return Math.exp(-d * f); };
/** 22 whole turns in the film ≈ 34 rpm: the last frame hands over to the first with the same angle and speed. */
export const ROT = (t: number) => (t / DURATION) * 360 * 22;
export const DISC = {x: 540, y: 1070, r: 446};
export const LABEL = 0.42;

/** The record. The sleeve sits whole and undistorted inside the label, with air around it. */
export const Disc: React.FC<{x?: number; y?: number; r?: number; rot: number; t: number; label?: boolean; vib?: number}> = ({x = DISC.x, y = DISC.y, r = DISC.r, rot, t, label = true, vib = 0}) => {
  const lr = r * LABEL;
  const q = lr * 1.27;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 6} cy={14} fill={P.ink} opacity={0.28} /><circle r={r} fill={P.ink} />
      {N(22).map((i) => { const g = r * (0.46 + (0.52 * i) / 22) + vib * 2.4 * Math.sin(i * 1.9 + t * 38); return <circle key={i} r={g} fill="none" stroke={i % 5 === 0 ? '#4A4560' : '#2B2740'} strokeWidth={i % 5 === 0 ? 4 : 2.4} />; })}
      {[24, 204].map((a) => <g key={a} transform={`rotate(${a})`}><path d={`M 0 0 L ${r * 0.98} ${-r * 0.13} A ${r} ${r} 0 0 1 ${r * 0.98} ${r * 0.13} Z`} fill="#fff" opacity={0.09} /><path d={`M 0 0 L ${r * 0.99} ${-r * 0.045} A ${r} ${r} 0 0 1 ${r * 0.99} ${r * 0.045} Z`} fill="#fff" opacity={0.13} /></g>)}
      {label && <g transform={`rotate(${rot})`}><circle r={lr} fill={P.paper} stroke={P.ink} strokeWidth={6} /><circle r={lr * 0.955} fill="none" stroke={P.coral} strokeWidth={4} /><image href={staticFile(COVER)} x={-q / 2} y={-q / 2} width={q} height={q} preserveAspectRatio="xMidYMid meet" /></g>}
    </g>
  );
};
/** Tone arm from the right corner; `skip` makes the needle jump. */
export const Needle: React.FC<{skip: number; o?: number; y?: number}> = ({skip, o = 1, y = 0}) => (
  <g opacity={o} transform={`translate(${118} ${560 + y})`}><circle r={56} fill="#2B2742" stroke={P.ink} strokeWidth={8} /><circle r={30} fill={P.lime} stroke={P.ink} strokeWidth={6} /><g transform={`rotate(${-23 + 9 * skip}) translate(0 ${-34 * skip})`}><path d="M 0 -70 L 0 360 Q 0 400 34 440" stroke={P.ink} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M 0 -70 L 0 360 Q 0 400 34 440" stroke="#F2EBDC" strokeWidth={11} fill="none" strokeLinecap="round" /><rect x={-22} y={-104} width={44} height={54} rx={9} fill={P.blue} stroke={P.ink} strokeWidth={7} /><g transform="translate(40 446) rotate(-42)"><rect x={-20} y={-12} width={40} height={72} rx={8} fill={P.coral} stroke={P.ink} strokeWidth={7} /></g></g></g>
);
export const FOOT = {x: 836, y: 1268, k: 0.6};
/** Height of the hanging trainer above the groove. The film ends on it falling and starts with it landing. */
export const hang = (t: number) => { const a = t > 20 ? t - DURATION : t; const q = Math.min(0, a - b(0)); /* seconds before the kick, ≤ 0 */ const fall = 7600 * q * q; return -Math.min(190, fall); };
const Splash: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => k <= 0 || k >= 1 ? null : <g>{[0, 0.18].map((d) => k > d && <ellipse key={d} cx={x} cy={y} rx={60 + 520 * (k - d)} ry={(60 + 520 * (k - d)) * 0.34} fill="none" stroke={d ? P.lime : P.coral} strokeWidth={16 * (1 - k)} opacity={1 - k} />)}{N(11).map((i) => { const a = Math.PI * (1.06 + (i / 10) * 0.88); return <path key={i} d={`M ${x + Math.cos(a) * (90 + 190 * k)} ${y + Math.sin(a) * (40 + 130 * k)} l ${Math.cos(a) * 54 * (1 - k)} ${Math.sin(a) * 44 * (1 - k)}`} stroke={P.ink} strokeWidth={10} strokeLinecap="round" />; })}</g>;

/* ================================================================== 01 — the first step */
export const Paso: React.FC<{t: number}> = ({t}) => {
  const hit = (t - b(0)) / 0.55;
  const skip = bell(t, b(0), b(0.62), 0.1) + 0.6 * bell(t, HIT.normal - 0.03, HIT.normal + 0.24, 0.08);
  const shrink = sm(t, b(0.42), b(1.05)); // the giant foot becomes her, standing on the word
  const rs = lerp(6.45 * FOOT.k * 1.02, 0.8, shrink);
  const size = fit('NORMAL', 'B', 720, 4);
  const L = lay('NORMAL', 'B', size, 4).l;
  const cap = size * 0.75;
  const base = 1330;
  const crook = sm(t, HIT.normal - 0.02, HIT.normal + 0.2);
  const again = sm(t, b(2.55), b(3.4)); // second phrase: everything starts to float
  const up = sm(t, HIT.altura - 0.12, b(5.7));
  const ltr = (i: number) => { const s = [-9, 13, -15, 8, -12, 10][i]; const fl = Math.sin(t * 2.3 + i * 1.4); return {y: crook * [22, -20, 30, -8, 24, -14][i] - again * (50 + 26 * fl) - up * ([210, 330, 190, 300, 250, 360][i] + 14 * fl) - 9 * BEATK(t - i * 0.02) * crook, r: crook * s * 0.62 + again * 6 * Math.sin(t * 1.7 + i) + up * 5 * fl, x: crook * [-6, 5, -3, 4, 7, 9][i]}; };
  const mid = {a: ltr(2), b: ltr(3)};
  const floorY = base - cap + lerp(0, (mid.a.y + mid.b.y) / 2 - 10, shrink);
  const fx = lerp(FOOT.x, 540, shrink);
  const fy = lerp(FOOT.y, floorY, shrink) - 260 * Math.sin(Math.PI * shrink) * 0.4;
  const shoeO = 1 - sm(shrink, 0.02, 0.2);
  const look = sm(t, b(2.0), b(2.25));
  const turnH = sm(t, b(2.75), b(3.4));
  return (
    <AbsoluteFill>
      <Paper c={P.paper} o={0.28} />
      <Sc>
        <Disc rot={ROT(t)} t={t} vib={audio(t).bass} /><Needle skip={skip} />
        <Splash k={hit} x={FOOT.x} y={FOOT.y} />
        {t > b(0.3) && <g>{L.map((l) => { const e = ltr(l.i); const q = pop(t, b(0.35) + l.i * 0.045, 0.34); return <g key={l.i} transform={`translate(${540 + l.x + e.x} ${base - cap / 2 + e.y + 260 * (1 - q)}) rotate(${e.r}) scale(${q}) translate(0 ${cap / 2})`}><Glyph c={l.c} f="B" size={size} fill={P.ink} stroke={P.paper} sw={26} /><Glyph c={l.c} f="B" size={size} fill={l.i % 2 ? P.coral : P.ink} /></g>; })}</g>}
        {t > HIT.altura - 0.16 && <Word text="ALTURA" f="A" y={470} w={700} track={14} fill={P.blue} each={(i) => { const q = pop(t, HIT.altura - 0.14 + i * 0.05, 0.42); return {sy: q * (1 + 0.24 * up), y: 0, o: q > 0 ? 1 : 0}; }} />}
        {shoeO < 1 && <Her t={t} x={fx + 36 * rs - 44 * rs * (1 - shrink) * 1.9} y={fy} s={rs} o={1} wind={0.8 + 1.6 * up} gaze={{x: -0.2, y: 0}} turn={shrink < 1 ? 0.2 : undefined} {...herSteady(t, shrink, up)} face={faceAt(t, [[0, 'smile'], [b(2), 'smile', {smile: 0.8}], [b(3.6), 'happy', {happy: 0.4}], [b(5), 'happy']])} />}
        {shoeO > 0 && <g transform={`translate(${FOOT.x} ${FOOT.y + hang(t)}) scale(${lerp(FOOT.k, rs / 6.3, shrink)})`} opacity={shoeO}><Shoe squash={Math.max(0, 1 - Math.abs(hit - 0.1) * 6)} /></g>}
        {/* the audience; his pupils get there before his head does */}
        {[[90, 0.97, 0], [250, 1.0, 1], [860, 0.95, 2], [1010, 1.02, 3]].map(([x, s, i]) => { const T0 = i % 2 ? Him : Her; return <T0 key={i} t={t} x={x} y={2215 + 260 * (1 - sm(t, b(0.7 + i * 0.12), b(1.4 + i * 0.12))) - 16 * HALF(t - i * 0.05)} s={s} st="silB" seed={60 + i} pose={{handL: {x: -110, y: i % 2 ? -590 : -300}, handR: {x: 110, y: -300}}} />; })}
        <Him t={t} x={545} y={2205 + 300 * (1 - sm(t, b(0.8), b(1.5))) - 10 * BEATK(t)} s={1.12} rim={1.2} rimColor={P.coral} gaze={{x: lerp(0.75, -0.1, look), y: lerp(0.25, -1, look)}} turn={lerp(0.6, -0.05, turnH)} dilate={look} pose={{tilt: lerp(5, -4, turnH), handL: {x: -100, y: -280}, handR: {x: 100, y: -280}}} face={faceAt(t, [[0, 'neutral', {smile: 0.2}], [b(2.1), 'neutral', {wide: 0.6, browUp: 0.3}], [b(3.4), 'hope', {smile: 0.35, wide: 0.9}], [b(5), 'smile', {smile: 0.7, blush: 0.6}]])} />
      </Sc>
    </AbsoluteFill>
  );
};
const herSteady = (t: number, shrink: number, up: number) => { const c = cnt(t); const f = Math.sin(c * Math.PI); const w = 1 - shrink; return shrink < 1 ? {pose: {footL: {x: -36, y: -60 * w}, footR: {x: 44, y: 0}, handL: {x: -150, y: -420}, handR: {x: 150, y: -420}}} : {turn: 0.35 * f, pose: {footL: {x: -40, y: 0}, footR: {x: 44, y: -22 * Math.max(0, Math.sin(c * Math.PI * 2)) * (1 - up)}, lean: (7 + 5 * up) * f, tilt: -8 * f, bob: -10 * Math.abs(Math.sin(c * Math.PI)) + 4, handL: {x: -160 - 10 * f, y: -430 - 90 * f - 40 * up}, handR: {x: 160 - 10 * f, y: -430 + 90 * f - 40 * up}}}; };

/* ================================================================== 02 — CHULA: the U is a half-pipe; the hoop becomes an orbit */
const bowl = (u: number, Z: number) => ({x: u * 0.142 * Z, y: -(0.004 + 0.186 * (1 - Math.sqrt(Math.max(0, 1 - (u * 0.95) ** 2)))) * Z}); // from the glyph itself
const Building: React.FC<{a: number; r: number; w: number; h: number; i: number; t: number}> = ({a, r, w, h, i, t}) => {
  const grp = i % 4;
  const beat = Math.floor(cnt(t));
  return (
    <g transform={`rotate(${a}) translate(0 ${-r + 8})`} stroke={P.ink} strokeWidth={5}>
      <rect x={-w / 2} y={-h} width={w} height={h + 6} fill={['#3A3480', '#5A3A86', '#24508E', '#7A3A72'][i % 4]} />{i % 3 === 0 && <path d={`M ${-w / 2} ${-h} L 0 ${-h - 34} L ${w / 2} ${-h} Z`} fill={P.coral} />}{i % 3 === 1 && <path d={`M 0 ${-h} v -36`} strokeWidth={6} />}{i % 5 === 2 && <path d={`M ${-w / 2 + 6} ${-h} q ${w / 2 - 6} -40 ${w - 12} 0 Z`} fill={P.teal} />}
      {N(Math.floor(h / 26) - 1).map((q) => [-1, 1].map((e) => { const on = (beat + q + (e > 0 ? 1 : 0)) % 4 === grp || rnd(i * 7 + q * 3 + e) > 0.62; return <rect key={`${q}${e}`} x={e * w * 0.22 - 6} y={-h + 12 + q * 26} width={12} height={14} fill={on ? P.gold : '#17132E'} strokeWidth={0} opacity={on ? 0.75 + 0.25 * HALF(t) : 1} />; }))}
    </g>
  );
};
export const Sky: React.FC<{t: number; planets?: boolean}> = ({t, planets = true}) => (
  <g>{N(80).map((i) => { const x = rnd(i) * 1080; const y = rnd(i + 3) * 1920; const s = 3 + 7 * rnd(i + 6); return i % 6 ? <circle key={i} cx={x} cy={y} r={s * 0.45} fill={P.paper} opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 2 + i))} /> : <path key={i} d={`M ${x} ${y - s * 2} Q ${x} ${y} ${x + s * 2} ${y} Q ${x} ${y} ${x} ${y + s * 2} Q ${x} ${y} ${x - s * 2} ${y} Q ${x} ${y} ${x} ${y - s * 2} Z`} fill={P.lime} opacity={0.85} />; })}
    {planets && <g><g transform={`translate(${890 + 10 * Math.sin(t)} 330)`}><circle r={92} fill={P.plum} stroke={P.ink} strokeWidth={7} /><path d="M -84 -34 Q 0 6 84 -34 M -90 12 Q 0 50 88 16" stroke="#C57BB0" strokeWidth={12} fill="none" /><ellipse rx={164} ry={34} transform="rotate(-24)" fill="none" stroke={P.paper} strokeWidth={7} /></g><g transform={`translate(150 ${480 + 8 * Math.sin(t * 1.3)})`}><circle r={54} fill={P.teal} stroke={P.ink} strokeWidth={7} /><circle r={54} fill="url(#dots)" opacity={0.2} /></g></g>}</g>
);
/** Word bent over an arc of radius R centred at (x, y). */
export const Arc: React.FC<{text: string; x: number; y: number; R: number; size: number; t: number; at: number; fill: string; gap?: number; sway?: number; f?: 'A' | 'B'; stroke?: string}> = ({text, x, y, R, size, t, at, fill, gap = 0, sway = 0, f = 'A', stroke}) => { const L = lay(text, f, size, gap).l; return <g>{L.map((l) => { const q = pop(t, at - 0.14 + l.i * 0.045, 0.36); const a = (l.x / R) * (180 / Math.PI) + sway; return q > 0 && <g key={l.i} transform={`translate(${x} ${y}) rotate(${a}) translate(0 ${-R}) scale(${q}) translate(0 ${-7 * BEATK(t - l.i * 0.02)})`}>{stroke && <Glyph c={l.c} f={f} size={size} fill={stroke} stroke={stroke} sw={22} />}<Glyph c={l.c} f={f} size={size} fill={fill} /></g>; })}</g>; };
export const Chula: React.FC<{t: number}> = ({t}) => {
  const flood = sm(t, b(6) - 0.02, b(6.7));
  const size = fit('CHULA', 'B', 720, 6);
  const L = lay('CHULA', 'B', size, 6).l;
  const uC = L[2].x + 0.086 * size; // centre of the inside of the U
  const Z = 2150;
  const z = lerp(1, Z / size, sm(t, b(7.35), b(8.35)));
  const outK = sm(t, b(10.1), b(11.4)); // through the hoop to the planet
  const bx = 540 + uC;
  const by = 1130;
  const T0 = {x: lerp(bx, 540, sm(z, 1, 4)), y: lerp(by, 1370, sm(z, 1, 6))};
  // the glide: one swing down-up per beat, then it throws her into the spin
  const swing = t < b(9.1) ? -Math.cos((cnt(t) - 7) * Math.PI) : lerp(-Math.cos(2.1 * Math.PI), 0, sm(t, b(9.1), b(9.5)));
  const u = 0.62 * swing * Math.min(1, (z - 1) / 4 + 0.3);
  const p = bowl(u, size * z);
  const spinK = Math.min(1, Math.max(0, (t - b(8.75)) / (BEAT * 1.15)));
  const th = spinK * Math.PI * 2;
  const back = Math.cos(th) < -0.12;
  const hop = Math.sin(Math.PI * spinK) * 120;
  const hs = lerp(0.075, 0.8, sm(z, 1, Z / size));
  const slope = u * 26;
  const spun = spinK > 0 && spinK < 1;
  const ringK = sm(t, b(9.35), b(10.9));
  const ringP = {x: lerp(T0.x + p.x + 100, 540, ringK), y: lerp(T0.y + p.y - 386, 1240, ringK) - 220 * Math.sin(Math.PI * ringK)};
  const city = t >= b(10.05);
  const R = 410;
  const sway = 3 * Math.sin(cnt(t) * Math.PI * 0.5);
  return (
    <AbsoluteFill style={{background: P.paper}}>
      <Paper c={P.paper} o={0.28} />
      <Sc>
        {flood < 1 && <Disc rot={ROT(t)} t={t} />}
        <circle cx={DISC.x} cy={DISC.y} r={1500 * flood ** 1.4 + 2} fill={P.lime} /><circle cx={DISC.x} cy={DISC.y} r={1500 * flood ** 1.4 + 2} fill="url(#dots)" opacity={0.07} />
        {/* speed lines answer the voice */}
        {N(16).map((i) => <path key={i} d={`M ${540 + Math.cos(i * 0.3927) * 620} ${960 + Math.sin(i * 0.3927) * 900} l ${Math.cos(i * 0.3927) * 260 * BEATK(t)} ${Math.sin(i * 0.3927) * 260 * BEATK(t)}`} stroke={P.ink} strokeWidth={12} strokeLinecap="round" opacity={0.8 * flood} />)}
        <g transform={`translate(${T0.x} ${T0.y}) scale(${z}) translate(${-uC} 0)`}>
          {L.map((l) => { const q = pop(t, HIT.chula1 - 0.2 + l.i * 0.05, 0.36); const q2 = l.i !== 2 ? 1 + 0.1 * bell(t, HIT.chula2 - 0.05, HIT.chula2 + 0.3, 0.1) : 1; return <g key={l.i} transform={`translate(${l.x} ${(1 - q) * 420}) scale(${q * q2} ${q * (1 + (l.i !== 2 ? 0.08 * BEATK(t - l.i * 0.03) : 0))})`}><Glyph c={l.c} f="B" size={size} fill={l.i === 2 ? P.coral : P.ink} /></g>; })}
        </g>
        {t > HIT.chula2 - 0.16 && outK < 0.2 && <Word text="CHULA" f="A" y={420} w={560} track={10} fill={P.ink} o={1 - sm(t, b(9.2), b(9.9))} each={(i) => { const q = pop(t, HIT.chula2 - 0.14 + i * 0.04, 0.32); return {s: q, y: -14 * BEATK(t - 0.03 * i), r: (i - 2) * 2}; }} />}
        {/* ink trail of the foot on the curve */}
        {z > 5 && <path d={`M ${N(22).map((i) => { const tt = t - i * 0.02; const uu = 0.62 * (tt < b(9.1) ? -Math.cos((cnt(tt) - 7) * Math.PI) : swing); const q = bowl(uu, size * z); return `${T0.x + q.x} ${T0.y + q.y - 4}`; }).join(' L ')}`} stroke={P.ink} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6 * (1 - spinK)} />}
        {t > HIT.chula1 - 0.25 && <Her t={t} x={T0.x + p.x} y={T0.y + p.y - hop} s={hs} sx={spun ? 1 - 0.16 * Math.abs(Math.sin(th)) : 1} r={slope * 0.7} back={spun && back} turn={spun ? (back ? 0 : Math.sin(th) * 0.95) : 0.55 * Math.sign(Math.sin((cnt(t) - 7) * Math.PI) || 1)} wind={spun ? 2.8 * Math.sin(Math.PI * spinK) : -1.8 * Math.sin((cnt(t) - 7) * Math.PI)} face={FACE.happy} gaze={{x: 0.4, y: 0}} rim={1.2} rimColor={P.paper} pose={{footL: {x: -62, y: -6}, footR: {x: 66, y: -6}, bob: -34 + 30 * spinK, lean: -10 * Math.sin((cnt(t) - 7) * Math.PI) * (1 - spinK), tilt: 5 * swing, handL: spun ? {x: -70, y: -590} : {x: -170, y: -400 - 60 * swing}, handR: spun ? {x: 74, y: -592} : {x: 170, y: -400 + 60 * swing}}} />}
        {/* her hoop leaves, crosses the frame and opens onto the night */}
        {t > b(9.35) && <g>
          <clipPath id="hoop"><ellipse cx={ringP.x} cy={ringP.y} rx={26 + 1700 * outK ** 2} ry={26 + 1700 * outK ** 2} /></clipPath>
          <g clipPath="url(#hoop)"><rect width={1080} height={1920} fill={P.ink} /><rect width={1080} height={1920} fill="url(#nightg)" /><defs><radialGradient id="nightg" cx="0.5" cy="0.62" r="0.8"><stop offset="0" stopColor="#3B2E86" /><stop offset="0.6" stopColor="#1A1540" /><stop offset="1" stopColor={P.ink} /></radialGradient></defs><Sky t={t} />
            {city && <g transform={`translate(540 1240) scale(${lerp(1.7, 1, sm(t, b(10.2), b(12)))}) rotate(${sway * 0.6}) translate(-540 -1240)`}>
              {/* back half of the orbit */}
              <path d="M 0 0" /><g transform="translate(540 1240) rotate(-14)"><path d="M -520 0 A 520 118 0 0 1 520 0" fill="none" stroke={P.ink} strokeWidth={24} /><path d="M -520 0 A 520 118 0 0 1 520 0" fill="none" stroke={P.gold} strokeWidth={13} /></g>
              <g transform="translate(540 1240)">{N(30).map((i) => { const a = -174 + i * 12; return Math.abs(a) < 15 ? null : <Building key={i} a={a} r={R} w={44 + 16 * rnd(i)} h={70 + 120 * rnd(i + 4) * pop(t, b(10.6) + Math.abs(a) * 0.004, 0.5)} i={i} t={t} />; })}</g>
              <Disc x={540} y={1240} r={R} rot={ROT(t)} t={t} vib={audio(t).bass} />
              {t > HIT.planeta1 - 0.2 && <Arc text="PLANETA" x={540} y={1240} R={R * 0.55} size={168} t={t} at={HIT.planeta1} fill={P.paper} gap={7} sway={-sway * 0.4} stroke={P.ink} />}
              <DanceHer t={t} x={540} y={1240 - R + 4} s={0.74} face={FACE.happy} rim={1.4} rimColor={P.gold} wind={0.4} />
              <g transform="translate(540 1240) rotate(-14)"><path d="M -520 0 A 520 118 0 0 0 520 0" fill="none" stroke={P.ink} strokeWidth={26} /><path d="M -520 0 A 520 118 0 0 0 520 0" fill="none" stroke={P.gold} strokeWidth={15} />{(() => { const a = cnt(t) * 0.9; return <circle cx={Math.cos(a) * 520} cy={Math.abs(Math.sin(a)) * 118} r={24} fill={P.teal} stroke={P.ink} strokeWidth={6} />; })()}</g>
            </g>}
          </g>
          {outK < 0.98 && <g transform={`translate(${ringP.x} ${ringP.y}) rotate(${ringK * 400})`}><ellipse rx={(26 + 1700 * outK ** 2) * (city ? 1 : 0.4 + 0.6 * Math.abs(Math.cos(ringK * 9)))} ry={26 + 1700 * outK ** 2} fill="none" stroke={P.ink} strokeWidth={26} /><ellipse rx={(26 + 1700 * outK ** 2) * (city ? 1 : 0.4 + 0.6 * Math.abs(Math.cos(ringK * 9)))} ry={26 + 1700 * outK ** 2} fill="none" stroke={P.gold} strokeWidth={14} /></g>}
        </g>}
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — gravity turns over */
const Cup: React.FC<{c: string}> = ({c}) => <g stroke={P.ink} strokeWidth={7} strokeLinejoin="round"><path d="M -32 -84 L 32 -84 L 22 0 L -22 0 Z" fill={c} /><path d="M -29 -60 L 29 -60 L 22 -4 L -22 -4 Z" fill={P.coral} opacity={0.7} strokeWidth={0} /><path d="M 6 -84 L 24 -132" strokeWidth={8} stroke={P.blue} /></g>;
export const Gravedad: React.FC<{t: number}> = ({t}) => {
  const flip = sm(t, HIT.chula4 - 0.1, HIT.chula4 + 0.72);
  const rot = 180 * flip + 8 * Math.sin(Math.max(0, t - 13.3) * 5) * Math.exp(-2.4 * Math.max(0, t - 13.3));
  const fl = sm(t, HIT.chula4 + 0.35, b(23.4)); // things let go
  const near = 1 - sm(t, b(18.9), b(19.7)); // close on him first
  const eye = sm(t, b(24.1), b(26));
  const cx = 540;
  const cy = 950;
  const R = 505;
  const c = cnt(t);
  // camera: from his bungled step to the whole wheel
  const Zm = lerp(1, 1.24, near);
  const fo = {x: lerp(cx, 540, near), y: lerp(cy, 1050, near)};
  const side2 = sm(t, HIT.chula4 + 0.42, HIT.chula4 + 1.15);
  const fall = sm(t, b(21), b(22.6));
  const zIn = 500 / 11.2; // the wheel is his pupil
  const zE = lerp(1, 2.75 / zIn, 1 - (1 - eye) ** 2.2);
  const wheel = (
    <g>
      <circle cx={cx} cy={cy} r={R + 30} fill={P.coral} /><circle cx={cx} cy={cy} r={R + 30} fill="url(#dots)" opacity={0.1} />
      <clipPath id="wheelc"><circle cx={cx} cy={cy} r={R + 40} /></clipPath><g clipPath="url(#wheelc)"><g transform={`rotate(${rot} ${cx} ${cy})`}>
        {/* the floor is a ring: city outside, party inside */}
        <circle cx={cx} cy={cy} r={R + 8} fill="none" stroke={P.ink} strokeWidth={58} />{N(40).map((i) => <circle key={i} cx={cx + Math.cos(i * 0.157) * (R + 8)} cy={cy + Math.sin(i * 0.157) * (R + 8)} r={8} fill={[P.gold, P.paper, P.teal][i % 3]} opacity={(i + Math.floor(c * 2)) % 3 ? 0.45 : 1} />)}
        <path d={`M ${cx - 450} ${cy - 170} Q ${cx} ${cy - 330 + 60 * fl} ${cx + 450} ${cy - 170}`} stroke={P.ink} strokeWidth={6} fill="none" />{N(11).map((i) => { const u = (i + 0.5) / 11; const x = cx - 450 + 900 * u; const y = cy - 170 - 320 * u * (1 - u) * (1 - 0.4 * fl); return <g key={i} transform={`translate(${x} ${y}) rotate(${-rot * fl})`}><circle cy={18} r={34} fill={P.gold} opacity={0.18 + 0.25 * HALF(t - i * 0.02)} /><circle cy={18} r={14} fill="#FFF3CF" stroke={P.ink} strokeWidth={5} /></g>; })}
        {/* glasses and letters drift off the floor */}
        {[[-232, 0, P.lime, 0], [250, 0, P.teal, 1], [322, -2, P.paper, 2]].map(([x, , col, i]) => { const n = i as number; const yy = Math.sqrt(R * R - (x as number) ** 2) - 24; return <g key={n} transform={`translate(${cx + (x as number) + 40 * fl * Math.sin(t * 1.3 + n)} ${cy + yy - fl * (260 + 110 * n) + 14 * Math.sin(t * 2 + n) * fl}) rotate(${fl * (120 + 60 * n) + 20 * Math.sin(t + n) * fl})`}><Cup c={col as string} /></g>; })}
        <DanceHim t={t} c={c - 0.5} clumsy={1} x={lerp(cx - 222, cx + 215, side2)} y={cy + Math.sqrt(R * R - 236 ** 2) - 20 - 26 * Math.sin(Math.PI * flip) - 40 * fall} s={0.86} r={lerp(-2, -6, flip) + 7 * Math.sin(t * 3.2) * flip} gaze={{x: 0.7, y: -0.1}} face={t < HIT.chula4 - 0.1 ? faceAt(t, [[b(17), 'neutral', {smile: 0.1, browKnit: 0.5}], [b(18), 'insecure', {smile: 0.05}], [b(18.8), 'smile', {smile: 0.75, blush: 0.7}]]) : {...FACE.surprise, mouthO: 0.8, smile: 0.2}} rim={1.2} rimColor={P.paper} />
      </g></g>
      {/* she keeps dancing the right way up: the room is what turns */}
      {(() => { const sg = HIT.chula4; const lag = bell(t, sg + 0.02, sg + 1.05, 0.3); const side = lerp(214, 150, side2); return <DanceHer t={t} x={cx + side} y={cy + Math.sqrt(R * R - side * side) - 22 - 26 * bell(t, sg, sg + 0.7, 0.25)} s={0.9} wind={-3.4 * lag} gaze={{x: t < sg ? -0.85 * bell(t, b(17.9), b(19.6), 0.2) : 0.2, y: -0.1 * lag}} face={faceAt(t, [[b(17), 'smile', {smile: 0.6}], [b(18.6), 'smile', {smile: 0.85, browUp: 0.4}], [b(20), 'happy']])} rim={1.3} rimColor={P.lime} />; })()}
    </g>
  );
  return (
    <AbsoluteFill>
      <Paper c={P.paper} o={0.28} />
      <Sc>
        {eye <= 0 ? <g transform={`translate(540 950) scale(${Zm}) translate(${-fo.x} ${-fo.y})`}>
          <rect x={-1000} y={-1000} width={3100} height={4000} fill={mixc(P.blue, P.blue, 0)} /><rect x={-1000} y={-1000} width={3100} height={4000} fill="url(#dots)" opacity={0.08} />{wheel}
        </g> : (() => {
          // pull back: the wheel shrinks into the iris and his face builds around it
          const Zf = zIn * zE; // rig scale of the face
          const ex = lerp(540, 700, eye);
          const ey = lerp(950, 860, eye);
          return <g>
            <rect width={1080} height={1920} fill={P.lime} opacity={sm(eye, 0.3, 0.8)} /><rect width={1080} height={1920} fill="url(#dots)" opacity={0.07 * eye} />
            <Him t={t} x={ex - 42 * Zf} y={ey + 567 * Zf} s={Zf} seed={88} dilate={1} gaze={{x: 0, y: 0}} face={{...FACE.hope, smile: 0.5, wide: 0.3, lid: 0, blush: 0.6}} pose={{tilt: 0}} rim={0.7} rimColor={P.coral} />
            {[0, 1].map((q) => <g key={q} opacity={1 - sm(eye, 0.86, 0.985)}><clipPath id={`iris${q}`}><circle cx={ex - q * 84 * Zf} cy={ey} r={11.2 * Zf} /></clipPath><g clipPath={`url(#iris${q})`}><rect width={1080} height={1920} fill={P.blue} /><g transform={`translate(${ex - q * 84 * Zf} ${ey}) scale(${Zf / zIn}) translate(-540 -950)`}>{q === 0 || eye > 0.35 ? wheel : null}</g></g><circle cx={ex - q * 84 * Zf} cy={ey} r={11.6 * Zf} fill="none" stroke={P.ink} strokeWidth={Math.max(8, 2.2 * Zf)} /><circle cx={ex - q * 84 * Zf + 4 * Zf} cy={ey - 5 * Zf} r={3 * Zf} fill="#fff" opacity={sm(eye, 0.4, 0.9)} /></g>)}
          </g>;
        })()}
        {t > HIT.chula3 - 0.2 && t < HIT.chula4 + 0.5 && <Word text="CHULA" y={450} w={710} track={6} fill={P.paper} stroke={P.ink} sw={20} each={(i) => { const q = pop(t, HIT.chula3 - 0.18 + i * 0.05, 0.36); const g = sm(t, HIT.chula4 - 0.04 + i * 0.02, HIT.chula4 + 0.5); const h = bell(t, HIT.chula4 - 0.06, HIT.chula4 + 0.18, 0.08); return {s: q * (1 + 0.14 * h), y: -560 * g * g, r: 40 * g * (i % 2 ? 1 : -1)}; }} />}
        {t > HIT.planeta2 - 0.2 && eye < 0.6 && <Word text="PLANETA" f="A" y={410} w={710} track={8} fill={P.paper} stroke={P.ink} sw={20} o={1 - sm(eye, 0, 0.4)} each={(i) => { const q = pop(t, HIT.planeta2 - 0.18 + i * 0.045, 0.36); const x = i - 3; return {s: q, y: 7 * x * x - 8 * BEATK(t - 0.02 * i), r: x * 3.4}; }} />}
      </Sc>
    </AbsoluteFill>
  );
};
export {Her, Him, INK, T, bars, smooth};
