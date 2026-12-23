import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Glyph, N, Paper, Sc, Word, fit, lay, pop} from '../../baile/components/kit';
import IG from '../data/igual.json';
import {BEAT, DURATION, HIT, P, T, audio, b, cnt} from '../data/timeline';
import {DanceHer, DanceHim, FACE, Her, Him, Mini, Shoe, bell, faceAt, lerp, mixc, paso, rnd, sm, smooth} from '../cast';
import {BEATK, DISC, Disc, FOOT, HALF, Needle, ROT, Sky, hang} from './One';

/* ================================================================== 04 — one against the crowd */
const PT = IG as [number, number][];
const SPAN = 1130 / Math.ceil(PT.length / 8);
const WIDE = 1130;
export const Multitud: React.FC<{t: number}> = ({t}) => {
  const t0 = T.multitud;
  const inn = sm(t, t0 - 0.02, t0 + 0.55); // out of his eye, onto the page
  const c = cnt(t);
  const form = (i: number) => sm(t, HIT.otra - 0.75 + 0.25 * rnd(i), HIT.igual - 0.02 + 0.06 * rnd(i + 3));
  const cy = 1010;
  const SX = 720 / 838;
  const stepB = Math.floor(c * 2) % 2;
  // she walks right to left, on the off-beat, and goes through the hole of the A
  const enter = sm(t, b(27), b(35.8));
  const cross = sm(t, HIT.igual + 0.1, HIT.igual + 0.78);
  const holeX = 540 + 159 * SX;
  const hx = t < HIT.igual + 0.1 ? lerp(1010, 935, 0) - 0 + lerp(180, 0, enter) : lerp(935, 150, cross);
  const hy = 1180 - 10 * Math.abs(Math.sin((c + 0.5) * Math.PI));
  const wk = (hx * 0.02 + (t < HIT.igual ? (c + 0.5) * 0.5 : 0)) * 1;
  const her = {footL: {x: 46 * Math.sin(wk * 6.283), y: -26 * Math.max(0, Math.cos(wk * 6.283))}, footR: {x: -46 * Math.sin(wk * 6.283), y: -26 * Math.max(0, -Math.cos(wk * 6.283))}, handL: {x: -70 - 60 * Math.sin(wk * 6.283), y: -300}, handR: {x: 70 - 60 * Math.sin(wk * 6.283), y: -300}, lean: -4, bob: 6 * Math.abs(Math.sin(wk * 6.283))};
  const cu = sm(t, b(36.6), b(37.1));
  return (
    <AbsoluteFill style={{background: P.lime}}>
      <Paper c={P.paper} o={0.28} />
      <Sc>
        {inn < 1 && <g><rect width={1080} height={1920} fill={P.lime} opacity={1 - inn} /><g transform={`translate(700 860) scale(${1 + 30 * inn ** 3}) translate(-700 -860)`} opacity={1 - sm(inn, 0.75, 1)}><Him t={t} x={700 - 42 * 2.75} y={860 + 567 * 2.75} s={2.75} seed={88} dilate={1} face={{...FACE.hope, smile: 0.5, wide: 0.3, lid: 0, blush: 0.6}} rim={0.7} rimColor={P.coral} /></g></g>}
        <g transform={`translate(540 960) scale(${lerp(0.2, 1, inn)}) translate(-540 -960)`} opacity={sm(inn, 0.45, 0.8)}>
          {/* the magazine: masthead, columns, a printed sun */}
          <rect x={56} y={186} width={968} height={1560} fill="none" stroke={P.ink} strokeWidth={5} /><path d="M 56 250 H 1024 M 56 566 H 1024" stroke={P.ink} strokeWidth={4} /><circle cx={760} cy={1010} r={330 + 10 * audio(t).bass} fill={P.coral} opacity={0.9 * (1 - 0.75 * sm(t, HIT.monton, HIT.igual))} /><circle cx={760} cy={1010} r={330 + 10 * audio(t).bass} fill="url(#dots)" opacity={0.14} />
          {N(3).map((q) => N(7).map((r) => <rect key={`${q}${r}`} x={96 + q * 304} y={1560 + r * 24} width={r === 6 ? 150 : 270} height={9} fill={P.ink} opacity={0.28} />))}
          {N(18).map((i) => <rect key={i} x={866 + i * 7} y={1650} width={i % 3 ? 3 : 5} height={62} fill={P.ink} />)}
          <Word text="CHULA" y={536} w={720} track={4} fill={P.ink} each={(i) => { const q = pop(t, HIT.chula5 - 0.26 + i * 0.05, 0.36); return {s: q, y: -9 * BEATK(t - 0.03 * i), fill: i === 2 ? P.coral : P.ink}; }} />
          {t > HIT.otra - 0.4 && <g opacity={0.3 * sm(t, HIT.igual - 0.35, HIT.igual) * (1 - sm(cross, 0.25, 0.75))}><Word text="IGUAL" f="A" y={cy + 178 * SX} size={405 * SX} fill={P.blue} /></g>}
          {/* the crowd: printed in blue, everybody on the beat, everybody the same way */}
          {PT.map(([px, py], i) => {
            const k = form(i);
            const more = t > HIT.monton - 0.5 ? 1 : i % 2 ? 0 : 1; // «montón»: twice as many
            const show = Math.floor(i / 8) % 2 ? pop(t, HIT.monton - 0.35 + rnd(i) * 0.35, 0.3) : pop(t, b(27) + rnd(i) * 0.7, 0.4);
            if (show <= 0 || !more) return null;
            const row = i % 8;
            const v = 52;
            const col = Math.floor(i / 8);
            const step = Math.floor(c * 2) + smooth(Math.min(1, ((c * 2) % 1) * 1.7));
            const x0 = ((((col * SPAN + row * 47 + step * v * 0.5) % WIDE) + WIDE) % WIDE) - 25;
            const y0 = 810 + row * 102;
            const tx = 540 + px * SX;
            const ty = cy + py * SX + 13;
            let x = lerp(x0, tx, k);
            let y = lerp(y0, ty, k);
            // she breaks the pattern where she passes
            const d = Math.hypot(x - hx, y - (hy - 90));
            const passed = cross > 0 ? Math.max(0, 1 - d / 150) : 0;
            const after = cross > 0 && x > hx ? sm(cross, 0, 1) : 0;
            const ang = Math.atan2(y - (hy - 90), x - hx);
            x += Math.cos(ang) * 95 * passed + after * 24 * (rnd(i) - 0.5) * 2;
            y += Math.sin(ang) * 95 * passed + after * 24 * (rnd(i + 1) - 0.5) * 2;
            const sc = lerp(1.95, 0.62, k) * show;
            return <g key={i} transform={`translate(${x} ${y - (k > 0.9 ? 3 * BEATK(t) : 0)}) rotate(${after * 60 * (rnd(i + 5) - 0.5) + passed * 40}) scale(${sc})`} opacity={k < 0.5 && x > 1040 ? 0 : 1}><Mini step={k > 0.95 ? 0 : (stepB + col) % 2} c={P.blue} arm={passed > 0.1 ? 1 : 0} /></g>;
          })}
          {/* the page number that isn't: PLANETA as the cover line, orbiting her sun */}
          {t > HIT.planeta3 - 0.2 && <Word text="PLANETA" f="A" y={760} w={500} track={12} fill={P.coral} stroke={P.paper} sw={16} o={1 - sm(t, HIT.monton - 0.3, HIT.monton)} each={(i) => { const q = pop(t, HIT.planeta3 - 0.18 + i * 0.045, 0.34); return {s: q, y: 26 * Math.sin(i * 0.9 + t * 3) * 0.5}; }} />}
          <Her t={t} x={hx} y={hy} s={0.34} turn={-0.7} gaze={{x: -0.7, y: 0}} wind={1.2} face={FACE.smile} pose={her} rim={1} rimColor={P.lime} shadow={0.3} />{cross > 0 && cross < 1 && Math.abs(hx - holeX) < 130 && <circle cx={hx} cy={hy - 90} r={150} fill="none" stroke={P.coral} strokeWidth={10} opacity={1 - Math.abs(hx - holeX) / 130} />}
        </g>
        {/* he picks her out: one eyebrow, half a smile */}
        {cu > 0 && <g transform={`translate(0 ${150 + 1000 * (1 - cu)})`}><path d="M -20 1130 L 1100 990 V 1940 H -20 Z" fill={P.blue} stroke={P.ink} strokeWidth={10} /><path d="M -20 1130 L 1100 990 V 1940 H -20 Z" fill="url(#dots)" opacity={0.1} /><Him t={t} x={470} y={2560} s={1.95} turn={-0.2} gaze={{x: -0.75, y: -0.35}} face={{...FACE.smile, smile: 0.35, browUp: 0.1}} rim={1.2} rimColor={P.lime} pose={{tilt: -5}} over={undefined} /><rect x={0} y={0} width={0} height={0} /></g>}
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — two lines of ink that almost touch */
const orbit = (sg: 1 | -1, u: number) => { // open curves leaving each trainer; the gap between them never closes
  const a = u * Math.PI * 2;
  const cx = sg < 0 ? 296 : 784;
  const x = cx + sg * -1 * Math.cos(a) * 226 * (1 - 0.06 * Math.sin(a * 3));
  const y = 900 + Math.sin(a) * 540;
  const r = sg * 0.02;
  return {x: 540 + (x - 540) * Math.cos(r) - (y - 900) * Math.sin(r) * 0.6, y: 900 + (y - 900) * Math.cos(r) + (x - 540) * Math.sin(r) * 0.6};
};
const pth = (sg: 1 | -1, a: number, z: number) => `M ${N(60).map((i) => { const p = orbit(sg, lerp(a, z, i / 59)); return `${p.x} ${p.y}`; }).join(' L ')}`;
export const Orbitas: React.FC<{t: number}> = ({t}) => {
  const draw = sm(t, b(38), b(41));
  const c = cnt(t);
  const offer = sm(t, b(38.6), b(39.6)) * (1 - 0.35 * sm(t, b(43), b(44)));
  const sp = Math.min(1, Math.max(0, (t - b(40.4)) / (BEAT * 1.6)));
  const th = sp * Math.PI * 2;
  const spun = sp > 0 && sp < 1;
  const back = Math.cos(th) < -0.12;
  const invite = sm(t, b(42.2), b(43));
  const beck = invite * Math.max(0, Math.sin(c * Math.PI * 2));
  const kal = sm(t, HIT.alucinar - 0.14, HIT.alucinar + 0.36);
  const fy = 1440;
  const hisCopy = sm(t, b(43.2), b(44));
  const p2 = paso(c, 0.55, t);
  const wedge = (
    <g>
      <path d="M 0 0 L 330 -1240 L -330 -1240 Z" fill={P.paper} /><path d={`M 0 -200 L 150 ${-560 - 40 * HALF(t)} L 0 -860 L -150 ${-560 - 40 * HALF(t)} Z`} fill={P.coral} /><path d="M 0 -300 L 84 -560 L 0 -760 L -84 -560 Z" fill={P.lime} /><circle cy={-1000} r={92 + 16 * BEATK(t)} fill={P.blue} /><circle cy={-1000} r={44} fill={P.gold} />
      {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 104} ${-430 - 150 * Math.sin(t * 1.4)}) rotate(${q * 40 + t * 60 * q}) scale(0.22)`}><g transform="translate(-40 110)"><path d="M -206 -48 Q -222 -170 -172 -214 Q -90 -186 4 -214 Q 40 -150 110 -124 Q 236 -104 288 -48 L 294 0 H -190 Z" fill={q > 0 ? P.coral : P.blue} stroke={P.ink} strokeWidth={26} strokeLinejoin="round" /><path d="M -210 -26 H 290" stroke={P.paper} strokeWidth={30} /></g></g>)}
      {N(5).map((i) => <ellipse key={i} cx={(i % 2 ? 1 : -1) * (30 + i * 16)} cy={-640 - i * 110} rx={17} ry={34} fill={i % 2 ? P.coral : P.blue} transform={`rotate(${(i % 2 ? 1 : -1) * 12} 0 ${-640 - i * 110})`} />)}
      <path d="M 0 0 L 330 -1240 M 0 0 L -330 -1240" stroke={P.ink} strokeWidth={7} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Paper c={P.paper} o={0.28} />
      <Sc>
        <circle cx={540} cy={900} r={230 + 14 * audio(t).bass} fill={P.lime} /><circle cx={540} cy={900} r={230 + 14 * audio(t).bass} fill="url(#dots)" opacity={0.12} />
        {([[-1, P.blue], [1, P.coral]] as const).map(([sg, col]) => <g key={sg}><path d={pth(sg, 0.25, 0.25 + 1 * draw)} stroke={P.ink} strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.12} transform="translate(8 14)" /><path d={pth(sg, 0.25, 0.25 + 1 * draw)} stroke={col} strokeWidth={14} fill="none" strokeLinecap="round" />{draw > 0.98 && N(2).map((q) => { const p = orbit(sg, 0.25 + ((c * 0.12 + q * 0.5) % 1)); return <circle key={q} cx={p.x} cy={p.y} r={17 + 6 * HALF(t)} fill={col} stroke={P.ink} strokeWidth={6} />; })}</g>)}
        {/* he offers his hand; she answers with a turn of her own and a look that says: follow */}
        <Him t={t} x={296 + (hisCopy > 0.5 ? p2.dx * 0.7 : 0)} y={fy} s={1.06} shadow={0.25} turn={0.6} gaze={{x: 0.8, y: hisCopy > 0.5 ? 0.45 * Math.sin(t * 5) : 0}} rim={1} rimColor={P.lime} pose={hisCopy > 0.5 ? p2.pose : {handR: {x: lerp(96, 204, offer), y: lerp(-274, -392, offer)}, handL: {x: -90, y: -282}, lean: 5 * offer, tilt: -3, bob: 3 * Math.sin(t * 6)}} face={faceAt(t, [[b(38), 'smile', {smile: 0.5}], [b(39.4), 'hope', {smile: 0.5}], [b(41), 'surprise', {mouthO: 0.35, smile: 0.3}], [b(42.4), 'smile', {smile: 0.7, blush: 0.6}], [b(44), 'neutral', {smile: 0.3, browKnit: 0.4}]])} />
        <Her t={t} x={784} y={fy} s={1.06} sx={spun ? 1 - 0.16 * Math.abs(Math.sin(th)) : 1} shadow={0.25} back={spun && back} turn={spun ? (back ? 0 : Math.sin(th) * 0.95) : lerp(-0.45, 0.35, sm(t, b(39.9), b(40.4))) * (1 - invite) - 0.62 * invite} gaze={{x: lerp(-0.6, -0.85, invite), y: 0}} wind={spun ? 3 * Math.sin(Math.PI * sp) : -1.6 * bell(t, b(42), b(42.8), 0.2)} rim={1} rimColor={P.gold} face={faceAt(t, [[b(38), 'neutral', {smile: 0.3}], [b(39.6), 'smile', {smile: 0.5, browUp: 0.3}], [b(41), 'happy'], [b(42.6), 'smile', {smile: 0.8, lid: 0.12}]])} pose={{footL: {x: -36, y: 0}, footR: {x: spun ? 20 : 48, y: spun ? -30 : 0}, handL: spun ? {x: -78, y: -588} : {x: lerp(-94, -190, invite), y: lerp(-280, -452 - 44 * beck, invite)}, handR: spun ? {x: 80, y: -588} : {x: lerp(96, 104, invite), y: lerp(-280, -268, invite)}, lean: -4 * invite, tilt: lerp(0, -9, invite), bob: 5 * Math.sin(c * Math.PI * 2)}} />
        {kal > 0 && <g><clipPath id="kc"><circle cx={540} cy={960} r={1240 * kal ** 1.4} /></clipPath><g clipPath="url(#kc)"><rect width={1080} height={1920} fill={P.blue} /><g transform={`translate(540 960) rotate(${t * 26}) scale(${1 + 0.05 * BEATK(t)})`}>{N(12).map((i) => <g key={i} transform={`rotate(${i * 30}) scale(${i % 2 ? -1 : 1} 1)`}><g clipPath="url(#wdg)">{wedge}</g></g>)}<clipPath id="wdg"><path d="M 0 0 L 338 -1260 L -338 -1260 Z" /></clipPath></g>
          <circle cx={540} cy={960} r={205} fill={P.ink} /><circle cx={540} cy={960} r={186} fill={P.lime} /><DanceHer t={t} x={540} y={1130} s={0.5} face={FACE.happy} />
          <g><rect x={150} y={1255} width={750} height={210} fill={P.paper} stroke={P.ink} strokeWidth={9} transform="rotate(-3 525 1360)" /><g transform="rotate(-3 525 1360)"><Word text="ALUCINAR" x={525} y={1420} w={680} track={3} fill={P.ink} each={(i) => { const q = pop(t, HIT.alucinar - 0.08 + i * 0.04, 0.36); return {s: q, y: 12 * Math.sin(t * 9 + i * 0.8), fill: i % 2 ? P.coral : P.ink}; }} /></g></g>
        </g></g>}
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — she keeps the beat */
const Spaced: React.FC<{t: number}> = ({t}) => <Word text="SOLITARIA" f="A" y={440} size={118} track={34} fill={P.paper} each={(i) => { const q = pop(t, HIT.solitaria - 0.16 + i * 0.05, 0.4); return {o: Math.min(1, q), y: 40 * (1 - q) - 8 * BEATK(t - 0.03 * i)}; }} />;
export const Ritmo: React.FC<{t: number}> = ({t}) => {
  const c = cnt(t);
  if (t < HIT.extra - 0.08) {
    // fingertips
    const k = sm(t, b(47.1), HIT.tocar);
    const w = Math.max(0, (t - HIT.tocar) / 0.42);
    const g = lerp(330, 62, k);
    return (
      <AbsoluteFill><Paper c={P.paper} o={0.28} /><Sc>
        <rect width={1080} height={1920} fill={P.coral} opacity={w > 0 ? 0 : 0} />{w > 0 && <circle cx={540} cy={960} r={1500 * Math.min(1, w)} fill={P.coral} />}{N(3).map((i) => w > i * 0.14 && <circle key={i} cx={540} cy={960} r={1300 * (w - i * 0.14)} fill="none" stroke={[P.lime, P.paper, P.blue][i]} strokeWidth={44} />)}
        {([[-1, P.blue, '#1F38C4', -14], [1, P.coral, '#C4233F', 11]] as const).map(([sg, col, shd, r]) => <g key={sg} transform={`translate(${540 + sg * g} ${960 + 7 * Math.sin(t * 9 + sg)}) rotate(${r}) scale(${sg} 1)`}>
          <path d="M 150 0 Q 420 -60 1000 -190" stroke={P.ink} strokeWidth={118} fill="none" strokeLinecap="round" /><path d="M 330 -146 L 1200 -400 L 1240 80 L 372 62 Z" fill={col} stroke={P.ink} strokeWidth={14} strokeLinejoin="round" /><path d="M 330 -146 L 412 -170 L 454 64 L 372 62 Z" fill={shd} stroke={P.ink} strokeWidth={11} strokeLinejoin="round" />
          <circle cx={150} cy={0} r={92} fill={P.ink} /><path d={`M 96 -26 L ${-44 + 8 * Math.sin(t * 7)} -10`} stroke={P.ink} strokeWidth={46} strokeLinecap="round" /><path d={`M 100 30 L 6 62`} stroke={P.ink} strokeWidth={42} strokeLinecap="round" /><path d="M 130 74 L 66 128" stroke={P.ink} strokeWidth={40} strokeLinecap="round" /><path d="M 160 -84 L 108 -140" stroke={P.ink} strokeWidth={42} strokeLinecap="round" /><path d="M 86 -38 L -26 -24" stroke="#5B5480" strokeWidth={7} strokeLinecap="round" />
          {sg > 0 && [0, 1, 2, 3, 4].map((q) => <rect key={q} x={288} y={-98 + q * 27} width={22} height={22} rx={9} fill={P.gold} stroke={P.ink} strokeWidth={6} transform="rotate(-9 300 -40)" />)}
        </g>)}
        {w > 0 && w < 1.2 && N(12).map((i) => <path key={i} d={`M ${540 + Math.cos(i * 0.5236) * (70 + 160 * w)} ${950 + Math.sin(i * 0.5236) * (70 + 160 * w)} l ${Math.cos(i * 0.5236) * 60 * (1 - w)} ${Math.sin(i * 0.5236) * 60 * (1 - w)}`} stroke={P.ink} strokeWidth={14} strokeLinecap="round" />)}
        {t > HIT.tocar - 0.16 && <Word text="TOCAR" y={560} w={680} track={6} fill={P.ink} stroke={P.paper} sw={20} each={(i) => { const q = pop(t, HIT.tocar - 0.14 + i * 0.035, 0.3); return {s: q, r: (i - 2) * 2}; }} />}
      </Sc></AbsoluteFill>
    );
  }
  const night = sm(t, HIT.solitaria - 0.42, HIT.solitaria - 0.02);
  const cols = [P.coral, P.gold, P.lime, P.teal, P.blue, P.plum];
  const fan = (i: number) => pop(t, HIT.extra - 0.06 + i * 0.05, 0.5);
  // he finally lands the step on b(55) and stays on the beat with her
  const got = sm(t, b(54.4), b(55));
  const inL = sm(t, b(53), b(54.4));
  return (
    <AbsoluteFill style={{background: P.coral}}>
      <Sc>
        {N(12).map((i) => { const a0 = -180 + i * 15; const q = fan(i % 6 + (i > 5 ? 3 : 0) * 0.4); const a = (a0 * Math.PI) / 180; const z = a + (15.4 * Math.PI) / 180 * q; const r = 1750 * q; return <path key={i} d={`M 540 1500 L ${540 + Math.cos(a) * r} ${1500 + Math.sin(a) * r} L ${540 + Math.cos(z) * r} ${1500 + Math.sin(z) * r} Z`} fill={cols[i % 6]} stroke={P.ink} strokeWidth={7} strokeLinejoin="round" />; })}
        <rect y={1500} width={1080} height={420} fill={P.ink} /><path d="M 0 1500 H 1080" stroke={P.gold} strokeWidth={10} /><rect width={1080} height={1920} fill="url(#dots)" opacity={0.05} />
        {night < 1 && (['EXTRA', 'ORDI', 'NARIA'] as const).map((w, r) => <Word key={w} text={w} x={530} y={[500, 720, 940][r]} size={fit('EXTRA', 'B', 700, 0)} fill={P.ink} stroke={P.paper} sw={20} o={1 - night} each={(i) => { const q = pop(t, HIT.extra - 0.08 + r * 0.24 + i * 0.05, 0.36); return {s: q, y: -10 * BEATK(t - 0.03 * (i + r * 2)), x: 10 * Math.sin(t * 3 + r)}; }} />)}
        <g opacity={night}><rect width={1080} height={1920} fill={P.ink} /><Sky t={t} planets={false} /><rect width={1080} height={1920} fill={P.ink} opacity={0.35} /><path d="M 500 -20 L 610 -20 L 920 1500 L 190 1500 Z" fill={P.paper} opacity={0.12} /><ellipse cx={555} cy={1500} rx={lerp(100, 400, night)} ry={lerp(20, 78, night)} fill={P.paper} /><ellipse cx={555} cy={1500} rx={lerp(100, 400, night)} ry={lerp(20, 78, night)} fill="url(#dots)" opacity={0.1} /></g>
        {t > HIT.solitaria - 0.2 && <g transform={`translate(${-18} 0)`}><Spaced t={t} /></g>}
        {/* him: from the shadow, wrong… then right */}
        {inL > 0 && <DanceHim t={t} c={lerp(c - 0.5, c, got)} clumsy={0.7 * (1 - got)} x={lerp(-160, 330, inL)} y={1512} s={0.98} shadow={0.3} o={lerp(0.75, 1, got)} gaze={{x: 0.8, y: 0}} face={faceAt(t, [[b(53), 'neutral', {smile: 0.3, browKnit: 0.4}], [b(54.8), 'surprise', {mouthO: 0.3, smile: 0.4}], [b(55.4), 'happy']])} rim={1.3} rimColor={P.lime} />}
        <DanceHer t={t} x={lerp(540, 730, inL)} y={t < HIT.solitaria - 0.4 ? 1500 : 1512} s={lerp(0.78, 0.98, night)} shadow={0.3} wind={0.4} gaze={{x: lerp(0.2, -0.85, sm(t, b(55), b(55.5))), y: 0}} face={faceAt(t, [[HIT.extra, 'happy'], [b(54.8), 'smile', {smile: 0.7}], [b(55.6), 'smile', {smile: 1, blush: 0.6, browUp: 0.3}]])} rim={1.3} rimColor={P.coral} />
        {got > 0 && <g>{N(14).map((i) => { const k = (t - b(55)) / 0.7; return k > 0 && k < 1 && <path key={i} d={`M ${530 + Math.cos(i * 0.449) * (200 + 420 * k)} ${1180 + Math.sin(i * 0.449) * (200 + 420 * k)} l ${Math.cos(i * 0.449) * 70 * (1 - k)} ${Math.sin(i * 0.449) * 70 * (1 - k)}`} stroke={[P.lime, P.coral, P.gold][i % 3]} strokeWidth={13} strokeLinecap="round" />; })}</g>}
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — the trip, seen from above, back to the first step */
const Top: React.FC<{hair: string; jk: string; long?: boolean; arm: number; hoop?: boolean}> = ({hair, jk, long, arm, hoop}) => (
  <g stroke={P.ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M -96 10 Q -150 ${-40 - 30 * arm} -70 -150 M 96 10 Q 150 ${-40 - 30 * arm} 70 -150`} strokeWidth={17} fill="none" /><circle cx={-70} cy={-152} r={13} fill={P.ink} /><circle cx={70} cy={-152} r={13} fill={P.ink} />
    <ellipse cy={14} rx={122} ry={62} fill={jk} /><path d="M -60 -36 Q 0 -8 60 -36" fill="none" strokeWidth={6} opacity={0.5} />
    {long && <path d="M -92 6 C -120 90 -80 170 0 178 C 80 170 120 90 92 6 Z" fill={hair} />}<circle r={92} fill="#FFF8EF" /><path d="M -92 -14 A 92 92 0 1 0 92 -14 Q 40 -58 0 -40 Q -46 -62 -92 -14 Z" fill={hair} /><path d="M 0 -40 Q 8 20 -6 84 M -44 -36 Q -40 24 -56 66 M 46 -36 Q 46 20 58 62" stroke="#fff" strokeWidth={5} opacity={0.16} fill="none" />
    {hoop && [-1, 1].map((q) => <circle key={q} cx={q * 100} cy={-14} r={18} fill="none" stroke={P.gold} strokeWidth={8} />)}
  </g>
);
export const Viaje: React.FC<{t: number}> = ({t}) => {
  const go = sm(t, b(55.4), b(57.6));
  const land = sm(t, b(58.7), b(60)); // sky → record
  const top = sm(t, b(57.5), b(58.3)) * (1 - sm(t, b(59.1), b(59.9)));
  const day = sm(t, b(59.1), b(59.8));
  const arrive = sm(t, b(59.9), b(60.7)); // foot comes in from above, then hangs
  const spinT = 200 * (t - b(57)) ** 1.25;
  const R = DISC.r;
  return (
    <AbsoluteFill>
      <Paper c={P.paper} o={0.28} />
      <Sc>
        <rect width={1080} height={1920} fill={P.ink} opacity={1 - day} />
        {/* orbits stretch into stars; stars settle as the grooves and the dust of the record */}
        {N(120).map((i) => { const a = rnd(i) * 6.283; const u = (rnd(i + 4) + (t - b(57)) * (0.5 + 1.7 * go * (1 - land))) % 1; const r = 60 + 1250 * u ** 1.6; const len = 14 + 420 * go * (1 - land) * u; return <path key={i} d={`M ${540 + Math.cos(a) * r} ${DISC.y + Math.sin(a) * r} L ${540 + Math.cos(a) * (r + len)} ${DISC.y + Math.sin(a) * (r + len)}`} stroke={[P.paper, P.coral, P.lime, P.blue, P.teal][i % 5]} strokeWidth={4 + 8 * u} strokeLinecap="round" opacity={(1 - land) * Math.min(1, u * 5) * go} />; })}
        {N(4).map((i) => { const k = 1 - land; return <ellipse key={i} cx={540} cy={DISC.y} rx={lerp(R * (0.55 + i * 0.14), 330 + i * 210, k)} ry={lerp(R * (0.55 + i * 0.14), 110 + i * 90, k)} transform={`rotate(${k * (i * 38 - 30 + t * 40)} 540 ${DISC.y})`} fill="none" stroke={[P.coral, P.blue, P.gold, P.teal][i]} strokeWidth={lerp(3, 13, k)} opacity={go * (1 - sm(land, 0.75, 1))} />; })}
        {land > 0 && <g transform={`translate(540 ${DISC.y}) scale(${lerp(0.2, 1, land)}) translate(-540 ${-DISC.y})`} opacity={sm(land, 0.1, 0.55)}><Disc rot={ROT(t)} t={t} vib={audio(t).bass * (1 - arrive) + audio(0).bass * arrive} /></g>}
        {/* the couple from above, turning around the same centre */}
        {top > 0 && <g transform={`translate(540 ${DISC.y}) rotate(${spinT}) scale(${lerp(0.3, 1.45, top) * lerp(1, 0.55, sm(t, b(58.9), b(59.9)))})`} opacity={Math.min(1, top * 2)}><g transform="translate(0 178)"><Top hair="#1B1222" jk={P.coral} long arm={1} hoop /></g><g transform="translate(0 -178) rotate(180)"><Top hair="#17121C" jk={P.blue} arm={1} /></g></g>}
        {t > HIT.viajar - 0.2 && t < b(60.2) && <Word text="VIAJAR" y={470} w={700} track={8} fill={P.paper} stroke={P.ink} sw={20} o={1 - sm(t, b(59.5), b(60.1))} each={(i) => { const q = pop(t, HIT.viajar - 0.18 + i * 0.045, 0.34); const s = bell(t, HIT.viajar, HIT.viajar + 0.8, 0.3); return {s: q, sx: 1 + 0.18 * s, skew: -16 * s, x: (i - 2.5) * 10 * s}; }} />}
        <Needle skip={0} o={sm(t, b(59.7), b(60.4))} y={-300 * (1 - sm(t, b(59.7), b(60.4)))} />
        {t > b(59.8) && <g transform={`translate(${FOOT.x} ${FOOT.y + hang(t) - 900 * (1 - arrive)}) scale(${FOOT.k})`}><Shoe /></g>}
        {/* the audience is already waiting for the first beat, exactly as in frame one */}
        {(() => { const k = sm(t, b(60.1), DURATION - 0.02); const drop0 = 500 * (1 - k); return k > 0 && <g transform={`translate(0 ${drop0})`}><Crowd0 t={t} /></g>; })()}
      </Sc>
    </AbsoluteFill>
  );
};
/** Same audience, same place as at t = 0. */
const Crowd0: React.FC<{t: number}> = ({t}) => <g>{[[90, 0.97, 0], [250, 1.0, 1], [860, 0.95, 2], [1010, 1.02, 3]].map(([x, s, i]) => { const R = i % 2 ? Him : Her; return <R key={i} t={0} x={x} y={2475 - 16 * HALF(-i * 0.05)} s={s} st="silB" seed={60 + i} pose={{handL: {x: -110, y: i % 2 ? -590 : -300}, handR: {x: 110, y: -300}}} />; })}<Him t={0} x={545} y={2505 - 10 * BEATK(0)} s={1.12} rim={1.2} rimColor={P.coral} gaze={{x: 0.75, y: 0.25}} turn={0.6} pose={{tilt: 5, handL: {x: -100, y: -280}, handR: {x: 100, y: -280}}} face={{...FACE.neutral, smile: 0.2}} /><g opacity={0}>{t}</g></g>;
export {Glyph, lay};
