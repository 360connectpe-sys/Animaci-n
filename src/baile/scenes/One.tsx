import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Pose} from '../../colapso/components/Stickman';
import {HIT, P, S, T, audio, bars, cnt} from '../data/timeline';
import {Arm, Burst, Couple, FACE, HAND, Her, Him, INK, N, PETAL, Paper, Sc, Vinyl, Word, bell, drop, faceAt, fit, heart, knock, lay, lerp, mixc, pop, rnd, sm, smooth} from '../components/kit';

/* ================================================================== 01 — the record comes alive */
export const DISC = {x: 540, y: 930, r: 440};
/** Frame shared by the first and the last instant of the film (loop). */
export const RecordSet: React.FC<{t: number; rot: number; arm: number; title: number; zoom?: number; children?: React.ReactNode; hit?: number}> = ({t, rot, arm, title, zoom = 1, children, hit = 0}) => {
  const a = audio(t);
  const b = bars(t);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 48%, #23202A 0%, #0D0C10 58%, #050506 100%)'}}>
      <Sc><g transform={`translate(540 930) scale(${zoom}) translate(-540 -930)`}>
        {N(56).map((i) => { const an = (i / 56) * 6.283; const v = b[i % 28] * arm; const r0 = DISC.r + 34; return <path key={i} d={`M ${DISC.x + Math.cos(an) * r0} ${DISC.y + Math.sin(an) * r0} L ${DISC.x + Math.cos(an) * (r0 + 6 + 74 * v)} ${DISC.y + Math.sin(an) * (r0 + 6 + 74 * v)}`} stroke={[P.red, P.yellow, P.blue, P.orange][i % 4]} strokeWidth={9} strokeLinecap="round" opacity={0.9 * arm} />; })}
        {hit > 0 && hit < 1 && [0, 0.14].map((q) => hit > q && <circle key={q} cx={DISC.x} cy={DISC.y} r={DISC.r + 30 + 620 * (hit - q)} fill="none" stroke={P.red} strokeWidth={16 * (1 - hit)} opacity={1 - hit} />)}
        <Vinyl {...DISC} rot={rot} t={t} vib={arm * a.bass} /><Arm k={arm} />{children}
        <g opacity={title}>
          <Word text="BAILE" y={410} w={620} fill={P.ivory} each={(i) => ({y: -16 * knock(t - i * 0.02) * arm, r: (i % 2 ? 2.5 : -2.5) * knock(t) * arm, sy: 1 + 0.1 * a.bass * arm})} />
          <Word text="INoLVIDABLE" y={1580} w={930} fill={P.red} each={(i) => ({y: 14 * knock(t + 0.166 - i * 0.012) * arm, s: 1 + 0.05 * a.pulse * arm * (i % 3 === 0 ? 1 : 0.3)})} />
          <text x={540} y={1652} textAnchor="middle" fontFamily={HAND} fontSize={58} fill={P.ivory} opacity={0.9}>Bad Bunny</text>
        </g>
      </g></Sc>
    </AbsoluteFill>
  );
};
export const Vinilo: React.FC<{t: number}> = ({t}) => {
  const arm = sm(t, 0.02, 0.42);
  const rot = 210 * t;
  const out = sm(t, S(2), S(3.6));
  const gone = sm(t, S(5.2), S(7.6));
  const zoom = 1 + 0.1 * sm(t, S(1), S(5)) + 5.6 * Math.max(0, (t - S(6)) / (S(8) - S(6))) ** 3;
  const letters = 'BAILEINoLVIDABLE'.split('');
  return (
    <RecordSet t={t} rot={rot} arm={arm} title={1} zoom={zoom} hit={Math.min(1, Math.max(0, (t - S(1)) / 0.9))}>
      {/* the grooves unwind into the ground they dance on */}
      {out > 0 && <g>
        {N(7).map((i) => { const k = Math.min(1, Math.max(0, out * 1.5 - i * 0.07)); const r = DISC.r * (0.44 + i * 0.08); return <path key={i} d={`M ${540 - r} 1090 A ${r} ${lerp(r, r * 0.19, k)} 0 0 0 ${540 + r} 1090`} stroke={i % 2 ? P.yellow : P.ivory} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={`${k} 2`} opacity={0.9} />; })}
        <g transform={`translate(540 1110) scale(${pop(t, S(2), 0.5)}) translate(-540 -1110)`}>
          <Couple t={t} x={540} y={1110} s={0.86} st="sticker" herO={gone > 0.12 ? 0 : 1} turns={[[S(3.6), S(5)]]} gap={256} rim={1.2} rimColor={P.orange} face={gone > 0.12 ? faceAt(t, [[S(5), 'happy'], [S(6), 'surprise', {mouthO: 0.5}]]) : undefined} />
        </g>
        {/* she turns into type */}
        {gone > 0.1 && letters.map((c, i) => { const h = 40 + rnd(i) * 540; const k = Math.min(1, Math.max(0, gone * 1.35 - rnd(i + 4) * 0.3)); const a = rnd(i + 9) * 6.28; return <g key={i} transform={`translate(${655 + (rnd(i + 2) - 0.5) * 150 + Math.cos(a) * 560 * k * k} ${1110 - h + Math.sin(a) * 640 * k * k}) rotate(${(rnd(i + 5) - 0.5) * 40 + 260 * k * (rnd(i) - 0.5)}) scale(${lerp(0.9, 2.6, k)})`}><Word text={c} x={0} y={36} size={96} fill={[P.red, P.ivory, P.yellow, P.orange][i % 4]} /></g>; })}
      </g>}
    </RecordSet>
  );
};

/* ================================================================== 02 — OLVIDAR / BORRAR: paper, pencil and an eraser that loses */
const Tape: React.FC<{x: number; y: number; r: number; w?: number}> = ({x, y, r, w = 150}) => <rect x={-w / 2} y={-22} width={w} height={44} fill="#F2DFA8" opacity={0.82} transform={`translate(${x} ${y}) rotate(${r})`} />;
/** Zig-zag that an eraser follows over a 420 × 420 portrait. */
const ZIG = `M -190 -190 ${N(9).map((i) => `L ${i % 2 ? -190 : 190} ${-190 + (i + 1) * 42}`).join(' ')}`;
const zig = (k: number) => { const n = 9; const q = Math.min(n - 0.001, Math.max(0, k * n)); const i = Math.floor(q); const f = q - i; const px = (j: number) => (j === 0 ? -190 : (j - 1) % 2 ? -190 : 190); return {x: lerp(px(i), px(i + 1), f), y: -190 + (i + f) * 42}; };
const Portrait: React.FC<{t: number; erase: number; redraw: number}> = ({t, erase, redraw}) => (
  <g>
    <rect x={-262} y={-290} width={524} height={580} fill="#FFFDF8" stroke={INK} strokeWidth={6} filter="url(#boil)" /><Tape x={-220} y={-286} r={-32} /><Tape x={222} y={-284} r={30} />
    <mask id="er"><rect x={-300} y={-330} width={600} height={660} fill="#fff" /><path d={ZIG} stroke="#000" strokeWidth={76} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${erase} 2`} opacity={erase > 0 ? 0.93 : 0} /></mask>
    <mask id="rd"><path d={ZIG} stroke="#fff" strokeWidth={92} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${redraw} 2`} opacity={redraw > 0 ? 1 : 0} /></mask>
    <clipPath id="pc"><rect x={-256} y={-284} width={512} height={568} /></clipPath>
    <g clipPath="url(#pc)">
      <g mask="url(#er)"><Her t={t} x={0} y={880} s={1.52} st="pencil" face={{...FACE.smile, smile: 0.6}} turn={-0.14} gaze={{x: -0.4, y: 0}} wind={0.4} seed={21} /></g>
      {redraw > 0 && <g mask="url(#rd)"><Her t={t} x={0} y={880} s={1.52} st="pencil" face={{...FACE.smile, smile: 0.75}} turn={-0.14} gaze={{x: -0.55, y: 0}} wind={0.4} seed={22} /></g>}
    </g>
  </g>
);
const Eraser: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-58} y={-34} width={116} height={68} rx={16} fill="#FF9AA8" stroke={INK} strokeWidth={7} /><path d="M -58 -18 Q -58 -34 -42 -34 L 6 -34 L 6 34 L -42 34 Q -58 34 -58 18 Z" fill={P.blue} stroke={INK} strokeWidth={7} /><path d="M -46 -20 H -4" stroke="#fff" strokeWidth={6} opacity={0.5} /></g>;
export const Olvidar: React.FC<{t: number}> = ({t}) => {
  const e1 = sm(t, S(8.6), S(12.4));
  const r1 = sm(t, S(12.2), S(13.2));
  const push = sm(t, S(15.6), S(17.8));
  const e2 = sm(t, S(18.2), S(20.6));
  const r2 = sm(t, S(20.8), S(22));
  const erasing = (t > S(8.4) && t < S(12.5)) || (t > S(18) && t < S(20.8));
  const E = zig(t < S(15) ? e1 : e2);
  const pt = {x: 726, y: 900};
  const head = sm(t, S(22), S(25));
  const tilt = 2 * Math.sin(t * 6) * (erasing ? 1 : 0.3);
  const ink = sm(t, S(14.4), S(16.6));
  const hx = lerp(330, 640, bell(t, S(15.3), S(17.9), 0.4));
  // the pupil swallows the page: straight into QUERER
  const z = 1 + 0.05 * sm(t, S(8), S(20)) + 20 * head ** 4;
  const eye = {x: hx + 0, y: 1500 - 563 * 1.32};
  const size = fit('OLVIDAR', 'A', 1010, 6);
  const borrar = t >= HIT.borrar1 - 0.06;
  return (
    <AbsoluteFill>
      <Paper o={0.6} />
      <Sc><g transform={`translate(${lerp(540, 540, head)} ${lerp(960, 960, head)}) scale(${z}) translate(${-lerp(540, eye.x + 55, smooth(head * 1.6))} ${-lerp(960, eye.y - 5, smooth(head * 1.6))})`}>
        {N(11).map((i) => <path key={i} d={`M 60 ${330 + i * 128} H 1020`} stroke={P.blue} strokeWidth={2} opacity={0.14} />)}<path d="M 132 200 V 1760" stroke={P.red} strokeWidth={3} opacity={0.3} />
        {/* OLVIDAR: heavy, loses its ink, gets pushed out of the page */}
        {t > HIT.olvidar1 - 0.55 && push < 1 && <g>
          <defs><linearGradient id="inkout" x1="0" x2="0" y1="0" y2="1"><stop offset={Math.max(0, ink * 1.25 - 0.3)} stopColor={P.black} stopOpacity={ink > 0 ? 0.08 : 1} /><stop offset={Math.min(1, ink * 1.25)} stopColor={P.black} /></linearGradient></defs>
          <Word text="OLVIDAR" f="A" y={620} size={size} track={6} fill={ink > 0 ? 'url(#inkout)' : P.black} each={(i) => { const d = drop(t, HIT.olvidar1 - 0.5 + i * 0.04); const p = Math.max(0, push * 1.5 - (6 - i) * 0.06); return {y: -900 * d + 240 * p * p, x: 1300 * p * p, r: 5 * d * (i % 2 ? 1 : -1) + 70 * p, s: 1 + 0.03 * knock(t) * (1 - d)}; }} />
          {ink > 0 && N(9).map((i) => { const L = 60 + 240 * rnd(i + 3); const k = Math.max(0, ink * 1.4 - rnd(i) * 0.4); return <path key={i} d={`M ${110 + i * 108} ${606 + 20 * rnd(i)} q ${6 * Math.sin(i)} ${(L * k) / 2} 0 ${L * k}`} stroke={P.black} strokeWidth={9 + 9 * rnd(i + 6)} strokeLinecap="round" opacity={1 - push} />; })}
        </g>}
        {/* BORRAR: written by the eraser itself, and it never leaves completely */}
        {borrar && head < 0.6 && (() => {
          const k = sm(t, HIT.borrar1 - 0.06, HIT.borrar1 + 0.42);
          return <g opacity={1 - sm(head, 0.1, 0.4)}><rect x={40} y={318} width={1000 * k} height={300} fill={P.red} filter="url(#torn)" /><clipPath id="bw"><rect x={40} y={200} width={1000 * k} height={520} /></clipPath><g clipPath="url(#bw)"><Word text="BORRAR" f="A" y={574} w={900} track={4} fill={P.ivory} each={(i) => ({y: 6 * Math.sin(t * 20 + i) * bell(t, HIT.borrar1, HIT.borrar1 + 0.7, 0.2)})} /></g><Eraser x={60 + 960 * k} y={470 + 40 * Math.sin(k * 20)} r={-14} s={1.9} /></g>;
        })()}
        <g transform={`translate(${pt.x} ${pt.y}) rotate(${3 + tilt * 0.6})`}><Portrait t={t} erase={t < S(15) ? e1 * (r1 >= 1 ? 0 : 1) : e2 * (r2 >= 1 ? 0 : 1)} redraw={t < S(15) ? r1 : r2} /></g>
        {erasing && N(14).map((i) => { const a = (t * 2.2 + rnd(i)) % 1; return <path key={i} d={`M 0 0 q 8 -6 18 0`} transform={`translate(${pt.x + E.x + (rnd(i + 2) - 0.5) * 120} ${pt.y + E.y + 40 + 420 * a * a}) rotate(${i * 40 + a * 200})`} stroke={i % 2 ? '#E58A98' : '#55504A'} strokeWidth={6} strokeLinecap="round" fill="none" opacity={1 - a} />; })}
        <Him t={t} x={hx} y={1500} s={1.32} st="pencil" shadow={0.18} turn={head > 0.02 ? lerp(0.6, 0, sm(head, 0, 0.35)) : 0.6} gaze={{x: lerp(0.8, 0, sm(head, 0, 0.3)), y: erasing ? 0.1 + E.y / 500 : 0}} pose={{lean: (4 + 9 * bell(t, S(15.4), S(17.8), 0.3)) * (1 - sm(head, 0, 0.3)), tilt: (tilt + 2) * (1 - sm(head, 0, 0.3)), handR: erasing ? {x: 176, y: -440 + E.y * 0.16} : push > 0 && push < 1 ? {x: 190, y: -470} : {x: 110, y: -300}, handL: push > 0 && push < 1 ? {x: 160, y: -400} : {x: -100, y: -280}}} face={faceAt(t, [[S(8), 'insecure', {browKnit: 0.8, smile: -0.1}], [S(12), 'insecure', {browKnit: 0.6}], [S(12.8), 'surprise', {mouthO: 0.6}], [S(14.6), 'confused'], [S(16), 'insecure', {browKnit: 1, smile: -0.3}], [S(19), 'insecure', {browKnit: 0.7}], [S(21.4), 'sad', {smile: -0.3}], [S(23), 'wistful', {smile: 0.1, wide: 0.6, lid: 0}]])} />
        {erasing && <Eraser x={pt.x + E.x} y={pt.y + E.y} r={-20 + 10 * Math.sin(t * 30)} s={1.1} />}
        {/* the word he pushed out is back, inside his head */}
        {t > S(21.4) && <g opacity={1 - sm(head, 0.3, 0.7)} transform={`translate(${hx} ${eye.y - 215}) scale(${pop(t, S(21.4), 0.35)})`}><path d="M -230 40 Q -270 -70 -150 -92 Q -90 -190 30 -150 Q 160 -190 200 -84 Q 290 -20 210 52 Q 110 110 0 78 Q -140 112 -230 40 Z" fill="#FFFDF8" stroke={INK} strokeWidth={8} filter="url(#boil)" /><Word text="OLVIDAR" f="A" x={0} y={24} w={330} track={2} fill={P.black} each={(i) => ({y: 5 * Math.sin(t * 16 + i)})} /></g>}
      </g></Sc>
      <AbsoluteFill style={{background: P.black, opacity: sm(head, 0.985, 1) * 0.6}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 03 — QUERER: a red line finds his heart and we walk in */
export const World: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={P.yellow} />{N(16).map((i) => <path key={i} d={`M 540 700 L ${540 + 1500 * Math.cos((i / 16) * 6.283 + t * 0.25)} ${700 + 1500 * Math.sin((i / 16) * 6.283 + t * 0.25)} L ${540 + 1500 * Math.cos((i / 16) * 6.283 + 0.2 + t * 0.25)} ${700 + 1500 * Math.sin((i / 16) * 6.283 + 0.2 + t * 0.25)} Z`} fill={P.orange} opacity={0.35} />)}
    <circle cx={540} cy={700} r={190} fill="#FFF3CF" /><path d="M 0 1240 Q 270 1120 540 1230 T 1080 1220 V 1920 H 0 Z" fill={P.orange} /><path d="M 0 1330 Q 330 1240 620 1330 T 1080 1310 V 1920 H 0 Z" fill={P.green} /><rect width={1080} height={1920} fill="url(#ht)" opacity={0.05} />{children}
  </g>
);
export const Querer: React.FC<{t: number}> = ({t}) => {
  const line = sm(t, S(25), S(27.4));
  const lit = sm(t, S(27.2), S(28));
  const inn = sm(t, S(27.8), S(30));
  const beatK = knock(t, 2);
  const sc = 1 + 0.07 * beatK + 0.03 * audio(t).bass;
  const h = lerp(46, 392, inn) * sc;
  const cy = lerp(1100, 900, inn);
  const cx = lerp(578, 540, inn);
  const crack = sm(t, S(32), S(33.6));
  const burst = Math.max(0, t - S(32.6));
  const L = lay('QUERER', 'B', 236, 0).l;
  return (
    <AbsoluteFill style={{background: P.black}}>
      <Sc>
        {inn < 1 && <g opacity={1 - inn} transform={`translate(540 1100) scale(${1 + 3.2 * inn}) translate(-540 -1100)`}><Him t={t} x={540} y={1640} s={1.55} st="silW" pose={{handL: {x: -98, y: -290}, handR: {x: 30, y: -400}, bob: 4 * Math.sin(t * 3)}} /></g>}
        <path d="M 40 1660 C 220 1600 380 1700 470 1640 C 520 1600 470 1500 505 1400 C 540 1310 610 1330 600 1230 C 590 1150 560 1170 578 1100" stroke={P.red} strokeWidth={11} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${line} 2`} opacity={1 - inn} style={{filter: `drop-shadow(0 0 14px ${P.red})`}} />
        {lit > 0 && <g transform={`translate(${cx} ${cy})`}>
          <circle r={h * 1.7} fill={P.red} opacity={0.2 * lit} style={{filter: 'blur(40px)'}} />
          <path d={heart(h + 16)} fill={P.red} opacity={lit} /><clipPath id="hw"><path d={heart(h)} /></clipPath>
          {inn > 0 && <g clipPath="url(#hw)" opacity={inn}>
            <g transform="scale(0.78) translate(-540 -960)">
              <World t={t}>
                {t < S(31) ? <Couple t={t} x={540} y={1420} s={1.02} turns={[[S(29.6), S(31)]]} dir={-1} rim={1.5} rimColor="#FFF3CF" shadow={0.2} /> : <g><Him t={t} x={456} y={1420} s={1.02} turn={0.5} close={1} face={FACE.tender} rim={1.5} rimColor="#FFF3CF" dir={-1} shadow={0.2} pose={{tilt: 8, headX: 8, handR: {x: 186, y: -400}, bob: 3 * Math.sin(t * 5)}} /><Her t={t} x={632} y={1420} s={1.02} turn={-0.5} close={1} face={FACE.tender} rim={1.5} rimColor="#FFF3CF" dir={-1} shadow={0.2} pose={{tilt: -9, headX: -8, handL: {x: -188, y: -430}}} /></g>}
              </World>
            </g>
          </g>}
          {/* the crack */}
          {crack > 0 && <path d={`M ${-h * 0.05} ${-h * 0.56} L ${h * 0.12} ${-h * 0.3} L ${-h * 0.14} ${-h * 0.08} L ${h * 0.1} ${h * 0.2} L ${-h * 0.06} ${h * 0.46} L 0 ${h * 0.9}`} stroke={P.black} strokeWidth={lerp(4, 26, crack)} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${crack} 2`} />}
        </g>}
        {/* QUERER orbits the heart and is squeezed by every beat */}
        {t > HIT.querer1 - 0.35 && L.map((l, i) => {
          const k = pop(t, HIT.querer1 - 0.3 + i * 0.06, 0.4);
          const a = -Math.PI / 2 + (i - 2.5) * 0.44 + 0.1 * Math.sin(t * 1.2);
          const R = 545 * (1 + 0.05 * beatK);
          return k > 0 && <g key={i} transform={`translate(${540 + Math.cos(a) * R * 0.8} ${930 + Math.sin(a) * R}) rotate(${(a * 180) / Math.PI + 90}) scale(${k * (1 + 0.1 * beatK)} ${k * (1 - 0.08 * beatK)})`}><Word text={l.c} x={0} y={80} size={250} fill={P.ivory} /></g>;
        })}
        <Burst x={540} y={900} a={burst * 1.15} n={150} pow={1.25} s={2.6} />
      </Sc>
    </AbsoluteFill>
  );
};

/* ================================================================== 04 — BAILAR: six keys of ink under their feet */
export const Pista: React.FC<{t: number}> = ({t}) => {
  const y = 1330;
  const size = fit('BAILAR', 'B', 980, 4);
  const L = lay('BAILAR', 'B', size, 4).l;
  const {dx} = salsaDx(t);
  const x = 540 + 120 * Math.sin(cnt(t) * 0.39);
  const feet = [x - 135 + dx * 1.0, x + 135 + dx * 1.0];
  const press = (lx: number, w: number) => feet.reduce((a, f) => a + Math.max(0, 1 - Math.abs(f - (540 + lx)) / (w * 0.75)), 0) * knock(t);
  const wipe = sm(t, S(34) - 0.02, S(35.2));
  return (
    <AbsoluteFill>
      <Paper c="#FFFDF8" o={0.7} />
      <Sc>
        <circle cx={540} cy={820} r={360 + 26 * audio(t).bass} fill={P.red} /><circle cx={540} cy={820} r={360 + 26 * audio(t).bass} fill="url(#ht)" opacity={0.16} />
        {/* long red shadows, thrown by the same light */}
        <g opacity={0.9} transform={`translate(0 ${y - 4}) skewX(-52) scale(1 -0.36) translate(0 ${-(y - 4)})`}><Couple t={t} x={x} y={y - 4} s={1.0} st="silR" turns={[[S(36), S(37.6)]]} seed={60} /></g>
        <Word text="BAILAR" y={y + size * 0.75 + 6} size={size} track={4} fill={P.black} each={(i, l) => { const p = press(l.x, l.w); const k = pop(t, S(34) + i * 0.05, 0.4); return {y: 34 * p + (1 - k) * 700, sy: 1 - 0.12 * p, r: (i % 2 ? 2 : -2) * p, fill: p > 0.45 ? P.red : P.black}; }} />
        {L.map((l) => { const p = press(l.x, l.w); return p > 0.3 && <g key={l.i}>{N(5).map((q) => <path key={q} d={`M ${540 + l.x + (q - 2) * 34} ${y - 18 - 16 * p} l ${(q - 2) * 9} ${-34 * p}`} stroke={P.black} strokeWidth={8} strokeLinecap="round" />)}</g>; })}
        <Couple t={t} x={x} y={y - 4} s={1.0} st="silK" turns={[[S(36), S(37.6)]]} />
        {wipe < 1 && <Burst x={540} y={900} a={0.42 + (t - S(33.4)) * 1.6} n={150} pow={1.25} s={2.6} />}
      </Sc>
    </AbsoluteFill>
  );
};
const salsaDx = (t: number) => { const c = ((cnt(t) % 8) + 8) % 8; const B = [0, -36, -14, 0, 0, 36, 14, 0, 0]; const i = Math.floor(c); return {dx: lerp(B[i], B[i + 1], smooth(c - i))}; };

/* ================================================================== 05 — intimacy: two lines become one; then the bed */
const strand = (sg: number, t: number, k: number) => {
  // from each body, waves that wrap around each other and close as a heart
  const n = 60;
  const pts = N(n + 1).map((i) => { const u = i / n; const a = Math.PI / 2 + sg * u * Math.PI; const hx = 16 * Math.sin(a - Math.PI / 2) ** 3; const q = a - Math.PI / 2; const hy = -(13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)); const w = (1 - 0.55 * k) * 34 * Math.sin(u * 26 + t * 5 + (sg > 0 ? 0 : Math.PI)); return `${540 + hx * 29 + w * Math.cos(a)} ${880 + hy * 33 + w * Math.sin(a)}`; });
  return `M ${pts.join(' L ')}`;
};
export const Bed: React.FC<{t: number; wake: number}> = ({t, wake}) => {
  const cols = [P.red, P.yellow, P.blue, P.ivory, P.orange, P.violet, P.green];
  const br = 4 * Math.sin(t * 2.4);
  return (
    <g>
      <rect x={-900} y={-1200} width={1800} height={2400} fill={mixc('#171B3E', '#E8A25E', wake)} />{N(20).map((i) => <path key={i} d={`M ${-900 + i * 95} -1200 V 1200`} stroke="#000" strokeWidth={4} opacity={0.16} />)}
      <ellipse cx={0} cy={40} rx={620} ry={820} fill={'#5E1026'} opacity={0.6} />
      <rect x={-430} y={-640} width={860} height={1230} rx={40} fill="#7A4A34" stroke={INK} strokeWidth={12} /><rect x={-398} y={-590} width={796} height={1140} rx={26} fill={mixc('#C9CCE8', '#FFFDF8', wake)} stroke={INK} strokeWidth={9} />
      {[-190, 190].map((x) => <g key={x}><rect x={x - 172} y={-560} width={344} height={230} rx={70} fill={mixc('#E2E0F4', '#FFFFFF', wake)} stroke={INK} strokeWidth={9} /><path d={`M ${x - 120} -520 Q ${x} -560 ${x + 110} -520`} stroke={INK} strokeWidth={5} opacity={0.2} fill="none" /></g>)}
      <clipPath id="bedc"><rect x={-398} y={-700} width={796} height={620} /></clipPath>
      <g clipPath="url(#bedc)"><Him t={t} x={lerp(-112, -120, wake)} y={330} s={1.18} close={1 - sm(wake, 0.45, 0.7)} gaze={{x: 0.8 * sm(wake, 0.6, 0.9), y: 0.1}} turn={lerp(0.4, 0.5, wake)} face={faceAt(wake, [[0, 'tender', {happy: 0, smile: 0.6}], [0.6, 'neutral', {smile: 0}], [1, 'sad', {smile: -0.3}]])} pose={{tilt: lerp(13, 4, wake)}} /><Her t={t} x={112} y={334} s={1.18} o={1 - sm(wake, 0.12, 0.55)} close={1} turn={-0.4} face={{...FACE.tender, happy: 0, smile: 0.6}} pose={{tilt: -14}} /></g>
      {/* patchwork blanket */}
      <g transform={`translate(0 ${br})`}><path d="M -412 -120 Q -200 -166 0 -126 Q 210 -166 412 -120 L 420 560 Q 0 610 -420 560 Z" fill={P.red} stroke={INK} strokeWidth={11} /><clipPath id="blk"><path d="M -412 -120 Q -200 -166 0 -126 Q 210 -166 412 -120 L 420 560 Q 0 610 -420 560 Z" /></clipPath><g clipPath="url(#blk)">{N(7).map((r) => N(7).map((q) => <g key={`${r}${q}`} transform={`translate(${-414 + q * 119} ${-150 + r * 108})`}><rect width={115} height={104} fill={cols[(r * 3 + q * 2) % 7]} opacity={0.95} /><rect x={9} y={9} width={97} height={86} fill="none" stroke={P.black} strokeWidth={3} strokeDasharray="9 8" opacity={0.4} />{(r + q) % 3 === 0 && <path d={heart(24)} transform="translate(57 52)" fill={P.ivory} opacity={0.85} />}{(r + q) % 3 === 1 && <circle cx={57} cy={52} r={24} fill="url(#ht)" opacity={0.35} />}</g>))}</g><path d="M -412 -120 Q -200 -166 0 -126 Q 210 -166 412 -120 L 408 -50 Q 200 -96 0 -58 Q -200 -96 -408 -50 Z" fill={P.ivory} stroke={INK} strokeWidth={9} /></g>
    </g>
  );
};
export const Intimidad: React.FC<{t: number}> = ({t}) => {
  const near = sm(t, S(39), S(43));
  const k = sm(t, S(40), S(44));
  const bed = sm(t, S(45), S(46.4));
  const wake = sm(t, S(50.6), S(53.4));
  const gap = lerp(560, 176, near);
  const rot = lerp(-24, 0, sm(t, S(45), S(50.6)));
  return (
    <AbsoluteFill style={{background: P.black}}>
      {bed < 1 && <Sc>
        <rect width={1080} height={1920} fill="url(#ht)" opacity={0.25} />
        {[[-1, P.red], [1, P.blue]].map(([sg, c]) => <path key={sg as number} d={strand(sg as number, t, k)} stroke={c as string} strokeWidth={9 + 4 * audio(t).bass} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${sm(t, S(39.2), S(43.4))} 2`} style={{filter: `drop-shadow(0 0 16px ${c})`}} />)}
        <Him t={t} x={540 - gap / 2} y={1400} s={1.24} st="neonR" turn={0.6} gaze={{x: 0.7, y: 0}} close={near > 0.9 ? 1 : 0} pose={{tilt: 9 * near, headX: 8 * near, handR: {x: lerp(110, 186, near), y: -410}, handL: {x: -90, y: -280}}} face={{...FACE.tender, happy: 0, smile: 0.5}} />
        <Her t={t} x={540 + gap / 2} y={1400} s={1.24} st="silK" turn={-0.6} wind={0.6} pose={{tilt: -10 * near, headX: -8 * near, handL: {x: -lerp(110, 188, near), y: -430}, handR: {x: 90, y: -280}}} />
        <Her t={t} x={540 + gap / 2} y={1400} s={1.24} st="neonB" turn={-0.6} gaze={{x: -0.7, y: 0}} close={near > 0.9 ? 1 : 0} wind={0.6} pose={{tilt: -10 * near, headX: -8 * near, handL: {x: -lerp(110, 188, near), y: -430}, handR: {x: 90, y: -280}}} face={{...FACE.tender, happy: 0, smile: 0.5}} />
      </Sc>}
      {bed > 0 && <Sc><clipPath id="hz"><path d={heart(60 + 2300 * bed ** 2)} transform="translate(540 900)" /></clipPath><g clipPath="url(#hz)"><g transform={`translate(540 1020) rotate(${rot}) scale(${lerp(1.25, 1.02, sm(t, S(45), S(52)))})`}><Bed t={t} wake={wake} /></g>
        {/* morning comes through the blinds */}
        <g opacity={0.6 * wake}>{N(7).map((i) => <path key={i} d={`M ${-300 + i * 230} -50 L ${-190 + i * 230} -50 L ${520 + i * 230} 1970 L ${380 + i * 230} 1970 Z`} fill="#FFE2A0" opacity={0.42} />)}</g></g>
        <Word text="DESPERTAR" y={372} w={960} track={2} fill={mixc(P.ivory, P.black, sm(wake, 0.4, 0.8))} each={(i) => { const q = pop(t, HIT.despertar - 0.2 + i * 0.045, 0.45); return {y: 190 * (1 - q), sy: q, o: q > 0 ? 1 : 0, skew: -10 * (1 - q)}; }} />
      </Sc>}
    </AbsoluteFill>
  );
};

/* ================================================================== 06 — USTED: one face, cut in strips, three ways of remembering it */
export const Usted: React.FC<{t: number}> = ({t}) => {
  const second = t >= S(62.6) ? 1 : 0;
  const i0 = Math.floor(cnt(t) - 54);
  const e = (n: number, d = 0.26) => smooth((t - S(54 + n)) / d);
  const strips = [{y: 470, h: 300, st: 'color' as const, bg: P.yellow}, {y: 770, h: 290, st: 'neonR' as const, bg: P.black}, {y: 1060, h: 330, st: 'pencil' as const, bg: P.ivory}];
  const shift = (n: number) => { const seq = [[0, 40, -50, 24, -30], [0, -60, 44, -24, 50], [0, 54, -28, 60, -44]][n]; const c = Math.max(0, i0) / 2; const a = seq[Math.floor(c) % 5]; const b = seq[(Math.floor(c) + 1) % 5]; return lerp(a, b, smooth(((cnt(t) / 2) % 1) * 2.4)); };
  const who = second;
  const blink = bell(t, S(58.6), S(59.4), 0.12);
  return (
    <AbsoluteFill style={{background: second ? P.blue : P.red}}>
      <Sc>
        <rect width={1080} height={1920} fill="url(#htb)" opacity={0.13} />
        {N(3).map((i) => <circle key={i} cx={540} cy={930} r={520 + i * 170 + 40 * audio(t).high} fill="none" stroke={P.black} strokeWidth={3} opacity={0.25} />)}
        {strips.map((s, n) => {
          const k = e(n * 0.8);
          const id = `us${n}`;
          const C = who ? Him : Her;
          return k > 0 && (
            <g key={n} transform={`translate(${(n % 2 ? 1 : -1) * 1150 * (1 - k) + shift(n)} 0) rotate(${[-1.4, 1, -0.8][n]} 540 ${s.y})`}>
              <clipPath id={id}><rect x={90} y={s.y} width={900} height={s.h - 14} /></clipPath>
              <rect x={78} y={s.y - 12} width={924} height={s.h + 10} fill={P.ivory} filter="url(#torn)" /><g clipPath={`url(#${id})`}><rect x={90} y={s.y} width={900} height={s.h} fill={s.bg} />{n === 0 && <rect x={90} y={s.y} width={900} height={s.h} fill="url(#ht)" opacity={0.12} />}
                <C t={t} x={540} y={930 + 567 * 2.95} s={2.95} st={s.st} seed={31 + n} dilate={1} close={blink} gaze={{x: who ? 0.3 : -0.2, y: 0}} wind={0.5} face={{...(who ? FACE.wistful : FACE.smile), smile: who ? 0.15 : 0.55}} rim={1.2} rimColor={P.orange} /></g>
            </g>
          );
        })}
        {!second && t > HIT.usted1 - 0.12 && <Word text="USTED" y={1590} w={820} track={6} fill={P.ivory} each={(i) => { const q = pop(t, HIT.usted1 - 0.1 + i * 0.05, 0.36); return {s: q, r: (1 - q) * 30 * (i % 2 ? 1 : -1), y: -10 * knock(t - i * 0.03)}; }} />}
        {second === 1 && <Word text="USTED" f="A" y={1690} w={960} track={10} fill={P.yellow} each={(i) => { const q = pop(t, HIT.usted2 - 0.14 + i * 0.03, 0.3); return {sy: q, y: -8 * knock(t)}; }} />}
      </Sc>
    </AbsoluteFill>
  );
};
export {T, PETAL, World as WarmWorld};
export type {Pose};
