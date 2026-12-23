import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

import {C, Flat, Lit, bell, lerp, mixc, rnd, sm, smooth} from '../../r444/components/flat';
import {Dissolve, FACE, Fig, Petals, Rose, SERIF, bachata, faceAt, run, spin} from '../components/cast';
import {B, MUSIC_END, PAL, SONG, audio, bars} from '../data/timeline';
import {LampPost, Living, Tree} from '../env/Sets';

/** Window of the player: 760 × 820 px, 30 % of the screen. */
export const WIN = {x: 160, y: 330, w: 760, h: 820, cy: 740};
export const WS = 0.86;
export const GOLDL: Lit = {dir: -1, color: '#FFC27A', k: 1.35, tint: [1, 0.95, 0.88]};
export const NIGHTL: Lit = {dir: 1, color: '#8FA8FF', k: 0.9, tint: [0.76, 0.8, 1]};
export const mixL = (a: Lit, b: Lit, k: number): Lit => ({dir: k > 0.5 ? b.dir : a.dir, color: mixc(a.color, b.color, k), k: lerp(a.k, b.k, k), tint: [0, 1, 2].map((i) => lerp(a.tint[i], b.tint[i], k)) as [number, number, number]});
const mmss = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`;

/* ------------------------------------------------------------------ interface */
export const Backdrop: React.FC<{t: number}> = ({t}) => {
  const a = audio(t);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(168deg, #0B1130 0%, #1A1440 34%, #471229 74%, #6A1228 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g style={{filter: 'blur(60px)'}}>{[[180, 340, '#2A3F9A', 300], [960, 700, '#8A1838', 330], [140, 1500, '#A8203E', 340], [900, 1760, '#3A2478', 300]].map(([x, y, c, r], i) => <ellipse key={i} cx={(x as number) + 60 * Math.sin(t * 0.4 + i * 2)} cy={(y as number) + 40 * Math.cos(t * 0.35 + i)} rx={r as number} ry={(r as number) * 0.7} fill={c as string} opacity={0.42 + 0.16 * a.bass} />)}</g>
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M -40 ${210 + i * 270} Q 300 ${120 + i * 270 + 50 * Math.sin(t * 0.5 + i)} 560 ${230 + i * 270} T 1130 ${180 + i * 270}`} stroke={PAL.gold} strokeWidth={1.6} fill="none" opacity={0.12} />)}
        {Array.from({length: 34}).map((_, i) => { const y = 1940 - ((rnd(i * 7) * 2000 + t * (18 + 40 * rnd(i))) % 2000); const g = Math.max(0, Math.sin(t * (1 + rnd(i + 3)) + i)); return <circle key={i} cx={rnd(i * 3) * 1080 + 24 * Math.sin(t * 0.6 + i)} cy={y} r={2 + 4 * rnd(i + 4)} fill={i % 3 ? PAL.gold : '#FFE9C8'} opacity={0.15 + 0.6 * g * (0.5 + 0.5 * a.mid)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
/** Optical letter centres of the title (Playfair Black, 92 px). */
const LETTER = (() => { const w = [44, 96, 44, 76, 78, 84, 82, 82, 78]; const g = 12; const tot = w.reduce((a, b) => a + b + g, -g); let x = 540 - tot / 2; return w.map((q) => { const c = x + q / 2; x += q + g; return c; }); })();
export const BAR = {x0: 130, x1: 950, y: 1512};
export const waveX = (i: number) => 138 + i * 29.8;
/** Title, controls and badge. `k` = morph 0..1: letters fall like petals, buttons blow away. */
export const Chrome: React.FC<{t: number; k?: number; prog?: number; bar?: boolean; wave?: boolean; phrase?: number}> = ({t, k = 0, prog, bar = true, wave = true, phrase = 0}) => {
  const p = prog ?? Math.min(1, t / MUSIC_END);
  const v = bars(t);
  const kx = lerp(BAR.x0, BAR.x1, p);
  const o = 1 - sm(k, 0.25, 0.8);
  return (
    <AbsoluteFill style={{color: PAL.ivory, fontFamily: SERIF}}>
      <div style={{position: 'absolute', top: 214, left: 160, width: 760, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: o * (1 - phrase), transform: `translateY(${-120 * k}px)`}}>
        <Img src={staticFile(SONG.cover)} style={{width: 116, height: 87, borderRadius: 10, border: '2px solid rgba(242,190,106,0.7)'}} />
        <div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 30, opacity: 0.85}}>@terecordehoy</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {SONG.title.split('').map((c, i) => { const q = smooth(Math.min(1, Math.max(0, k * 2.2 - i * 0.11))); return <text key={i} x={0} y={0} transform={`translate(${LETTER[i] + 90 * q * Math.sin(i * 2)} ${1268 + 520 * q * q}) rotate(${q * (i % 2 ? 70 : -80)})`} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={92} fill={PAL.ivory} opacity={1 - q}>{c}</text>; })}
        <text x={540} y={1332} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={36} letterSpacing={12} fill={PAL.gold} opacity={o} transform={`translate(0 ${120 * k * k})`}>{SONG.artist}</text>
        {wave && v.map((h, i) => <rect key={i} x={waveX(i) - 5} y={1420 - (6 + 62 * h) / 2} width={10} height={6 + 62 * h} rx={5} fill={i / 28 <= p ? PAL.red : PAL.ivory} opacity={i / 28 <= p ? 1 : 0.35} />)}
        {bar && <g><rect x={BAR.x0} y={BAR.y - 4} width={BAR.x1 - BAR.x0} height={8} rx={4} fill={PAL.ivory} opacity={0.28} /><rect x={BAR.x0} y={BAR.y - 4} width={kx - BAR.x0} height={8} rx={4} fill={PAL.red} /><circle cx={kx} cy={BAR.y} r={15 + 4 * audio(t).pulse} fill={PAL.gold} /></g>}
        <g fontFamily={SERIF} fontWeight={700} fontSize={28} fill={PAL.ivory} opacity={o * 0.85}><text x={BAR.x0} y={1564}>{mmss(p * MUSIC_END)}</text><text x={BAR.x1} y={1564} textAnchor="end">{mmss(MUSIC_END)}</text></g>
        <g fill={PAL.ivory} opacity={o} transform={`translate(540 1640)`}>
          <g transform={`translate(${-60 * k} ${240 * k * k}) rotate(${-50 * k})`}><circle r={50} fill="none" stroke={PAL.gold} strokeWidth={4} /><rect x={-17} y={-20} width={11} height={40} rx={3} /><rect x={6} y={-20} width={11} height={40} rx={3} /></g>
          {[-1, 1].map((q) => <g key={q} transform={`translate(${q * (150 + 200 * k)} ${200 * k * k}) scale(${q} 1) rotate(${60 * k})`}><path d="M -16 -20 L 14 0 L -16 20 Z" /><rect x={14} y={-20} width={7} height={40} rx={3} /></g>)}
          <path d="M 0 16 C -32 -6 -22 -30 0 -15 C 22 -30 32 -6 0 16 Z" fill={PAL.red} transform={`translate(${-290 - 160 * k} ${160 * k}) scale(${1.25 + 0.12 * audio(t).pulse})`} /><path d="M -18 -12 H 14 M 6 -20 L 16 -12 L 6 -4 M 18 12 H -14 M -6 4 L -16 12 L -6 20" stroke={PAL.ivory} strokeWidth={5} fill="none" strokeLinecap="round" transform={`translate(${290 + 160 * k} ${120 * k})`} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
/** A full scene living inside the little window; `k` 0 = window, 1 = whole screen. */
export const InWindow: React.FC<{k: number; children: React.ReactNode; border?: number; o?: number}> = ({k, children, border = 1, o = 1}) => {
  const x = lerp(WIN.x, 0, k);
  const y = lerp(WIN.y, 0, k);
  const r = lerp(WIN.x + WIN.w, 1080, k);
  const b = lerp(WIN.y + WIN.h, 1920, k);
  const s = lerp(WS, 1, k);
  const cy = lerp(WIN.cy, 930, k);
  return (
    <>
      {border * (1 - k) > 0.01 && <div style={{position: 'absolute', left: x - 12, top: y - 12, width: r - x + 24, height: b - y + 24, borderRadius: 40, boxShadow: '0 30px 90px rgba(4,2,20,0.75), 0 0 70px rgba(242,150,90,0.35)', opacity: border * (1 - k)}} />}
      <AbsoluteFill style={{clipPath: `inset(${y}px ${1080 - r}px ${1920 - b}px ${x}px round ${32 * (1 - k)}px)`, opacity: o}}>
        <div style={{position: 'absolute', left: 540 - 540 * s, top: cy - 930 * s, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '0 0'}}>{children}</div>
      </AbsoluteFill>
      {border * (1 - k) > 0.01 && <div style={{position: 'absolute', left: x, top: y, width: r - x, height: b - y, borderRadius: 32, border: `4px solid ${PAL.gold}`, boxSizing: 'border-box', opacity: border * (1 - k)}} />}
    </>
  );
};

/* ================================================================== 01 — the last memory (inside the window) */
const GAP = 262;
/** Couple dancing: same counts, joined hands; she stumbles, they laugh, she turns into his arms, then petals. */
export const Room1: React.FC<{t: number; hideHe?: boolean}> = ({t, hideHe}) => {
  const {dx, pose} = bachata(t);
  const slip = bell(t, B(2.2), B(4.6), 0.25);
  const laugh = bell(t, B(3), B(5.4), 0.25);
  const sp = Math.min(1, Math.max(0, (t - B(5)) / (B(7) - B(5))));
  const up = sm(t, B(4.4), B(5)) * (1 - sm(t, B(6.7), B(7.3)));
  const hug = sm(t, B(6.7), B(7.6));
  const gone = sm(t, B(8.3), B(10.3));
  const gap = lerp(lerp(GAP, 236, up), 186, hug);
  const S = spin(sp);
  const spinning = sp > 0 && sp < 1;
  const hx = -gap / 2 + dx * (1 - 0.4 * hug);
  const sx = gap / 2 + dx * (1 - 0.4 * hug) + 20 * slip;
  const j1 = (_: number) => gap / 2 - 4;
  const rest = (h: number) => ({x: j1(h), y: h});
  const cam = {x: 0, y: -400, z: lerp(1, 1.12, sm(t, 0.3, B(8)))};
  const w = 1;
  return (
    <Flat cam={cam} light={GOLDL}>
      <Living t={t} w={w} />
      {!hideHe && <Fig who="he" x={hx} t={t} turn={lerp(0.68, 0.5, hug)} gaze={{x: 0.75, y: 0}} talk={laugh * Math.max(0, 0.5 * Math.sin(t * 12))} closeEyes={hug > 0.6 && gone < 0.25 ? 1 : 0} face={faceAt(t, [[0, 'smile', {smile: 0.6}], [B(3), 'smile'], [B(3.6), 'happy'], [B(5.4), 'smile', {smile: 0.7}], [B(8), 'tender', {smile: 0.5}], [B(9), 'neutral', {browUp: 0.6, wide: 0.6}], [B(10), 'insecure', {smile: -0.1}]])} pose={{...pose, tilt: (pose.tilt ?? 0) + 8 * hug * (1 - gone), handR: up > 0.05 ? {x: lerp(j1(0), 150, up), y: lerp(-430, -588, up)} : hug > 0.05 ? {x: lerp(j1(0), 196, hug), y: lerp(-430, -400, hug)} : rest(-430), handL: hug > 0.05 ? {x: lerp(j1(0) - 30, 104, hug), y: lerp(-330, -350, hug)} : up > 0.05 ? {x: lerp(j1(0) - 30, -92, up), y: lerp(-330, -300, up)} : {x: j1(0) - 20, y: -330}}} />}
      {gone < 1 && <Fig who="she" x={sx} t={t} o={1 - gone} sx={spinning ? S.sx : 1} back={spinning && S.back} turn={spinning ? lerp(-0.68, S.turn, Math.sin(sp * Math.PI)) : lerp(-0.68, -0.45, hug)} gaze={{x: -0.75, y: 0}} wind={spinning ? 2.2 * Math.sin(sp * Math.PI) : 0.3} talk={laugh * Math.max(0, 0.55 * Math.sin(t * 13 + 1))} closeEyes={hug > 0.6 ? 1 : 0} face={faceAt(t, [[0, 'smile', {smile: 0.7}], [B(2.2), 'smile'], [B(2.8), 'surprise', {mouthO: 0.6}], [B(3.5), 'happy'], [B(7), 'happy'], [B(8), 'tender']])} pose={{...bachata(t - 0.02).pose, lean: (pose.lean ?? 0) + 9 * slip * Math.sin(t * 9), tilt: -(pose.tilt ?? 0) - 9 * hug - 6 * laugh, handL: up > 0.05 ? {x: lerp(-j1(0), -86, up), y: lerp(-430, -588, up)} : hug > 0.05 ? {x: lerp(-j1(0), -190, hug), y: lerp(-430, -430, hug)} : {x: -j1(0), y: -430}, handR: hug > 0.05 ? {x: lerp(-j1(0) + 30, -90, hug), y: -340} : up > 0.05 ? {x: 100, y: -340 - 60 * up} : {x: -j1(0) + 20, y: -330}}} />}
      <Dissolve x={sx} k={sm(t, B(8.2), B(11.4))} />
      <Petals t={t} n={10} o={0.5} c={['#FFE2A8', '#F2BE6A']} speed={0.4} wind={20} />
    </Flat>
  );
};
export const Baile: React.FC<{t: number}> = ({t}) => <AbsoluteFill><Backdrop t={t} /><InWindow k={0}><Room1 t={t} /></InWindow><Chrome t={t} /></AbsoluteFill>;

/* ================================================================== 02 — the player breaks open */
const GROUND = 1500;
const SPAN = 30 * 96;
/** The street that grows out of the interface. k 0 = player shapes, 1 = autumn avenue; s = metres run (px). */
export const Boulevard: React.FC<{t: number; k: number; s: number; p?: number; people?: boolean; night?: number}> = ({t, k, s, p = 0.18, people = true, night = 0}) => {
  const v = bars(t);
  const a = audio(t);
  const e = (x: number, y: number) => sm(k, x, y);
  const kb = e(0.15, 0.85);
  const kr = e(0.05, 0.7);
  const sky = e(0, 0.75);
  const kx = lerp(BAR.x0, BAR.x1, p);
  const sunX = lerp(kx, 772, e(0.05, 0.9));
  const sunY = lerp(BAR.y, 610, e(0.05, 0.9)) - 260 * Math.sin(Math.PI * e(0.05, 0.9)) * 0.4;
  const det = e(0.6, 1);
  const wrap = (x: number, m: number) => ((x % m) + m) % m;
  return (
    <AbsoluteFill style={{overflow: 'visible'}}>
      <AbsoluteFill style={{height: 2300, opacity: sky, background: `linear-gradient(180deg, ${mixc('#5E3A7E', '#0E1535', night)} 0%, ${mixc('#D85A62', '#2A2A66', night)} 34%, ${mixc('#F98F4C', '#5A4684', night)} 56%, ${mixc('#FFCF7E', '#8A6A9A', night)} 68%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs><radialGradient id="sung"><stop offset="0.15" stopColor="#FFF4D0" stopOpacity={0.9} /><stop offset="1" stopColor="#FFB060" stopOpacity={0} /></radialGradient></defs>
        <circle cx={sunX} cy={sunY} r={lerp(20, 520, e(0.2, 1))} fill="url(#sung)" opacity={0.85} /><circle cx={sunX} cy={sunY} r={lerp(17, 118, e(0.1, 0.95))} fill={mixc(PAL.gold, '#FFF2CC', kr)} />
        {Array.from({length: 6}).map((_, i) => <g key={i} opacity={det * 0.6} transform={`translate(${wrap(i * 330 + t * 14 - s * 0.03, 1700) - 300} ${280 + ((i * 137) % 420)}) scale(${0.7 + rnd(i) * 0.7})`}><path d="M -190 30 Q -200 -20 -130 -24 Q -110 -80 -40 -66 Q 10 -112 70 -62 Q 140 -70 146 -14 Q 206 -8 190 30 Z" fill="#FFD0B0" /></g>)}
        {Array.from({length: 5}).map((_, i) => { const x = wrap(200 + i * 46 + t * 60, 1300) - 100; const w = 7 * Math.sin(t * 8 + i); return <path key={`b${i}`} d={`M ${x - 15} ${470 + i * 22 - w} Q ${x - 5} ${462 + i * 22} ${x} ${474 + i * 22} Q ${x + 5} ${462 + i * 22} ${x + 15} ${470 + i * 22 - w}`} stroke="#5E2A3A" strokeWidth={4} fill="none" strokeLinecap="round" opacity={det} />; })}
        {/* waveform bars → buildings */}
        {Array.from({length: 30}).map((_, i) => {
          const j = i - 1;
          const real = j >= 0 && j < 28;
          const w1 = 88;
          const h1 = 340 + 420 * rnd(i * 3 + 1) + 40 * (real ? v[j] : 0);
          const x1 = wrap(i * 96 - 880 - s * 0.3 + 1100, SPAN) - 900;
          const h0 = real ? 6 + 62 * v[j] : 0;
          const x = lerp(real ? waveX(j) - 5 : x1, x1, kb);
          const w = lerp(10, w1, kb);
          const h = lerp(h0, h1, kb);
          const base = lerp(1420 + h0 / 2, 1240, kb);
          const c = mixc(j / 28 <= p ? PAL.red : PAL.ivory, mixc(['#B8505A', '#D8735A', '#9A4668', '#C9605A'][i % 4], '#3A3A78', night), e(0.2, 0.8));
          return (
            <g key={i} opacity={real ? 1 : e(0.4, 0.9)}>
              <rect x={x} y={base - h} width={w} height={h} rx={lerp(5, 3, kb)} fill={c} opacity={lerp(j / 28 <= p ? 1 : 0.35, 1, kb)} />
              {det > 0 && <g opacity={det}><rect x={x} y={base - h} width={w * 0.2} height={h} fill="#fff" opacity={0.12} /><rect x={x - 4} y={base - h - 8} width={w + 8} height={14} fill={mixc(c, '#FFFFFF', 0.25)} />{Array.from({length: 11}).map((__, q) => [0, 1].map((z) => q * 46 + 60 < h && <rect key={`${q}${z}`} x={x + 16 + z * 34} y={base - h + 24 + q * 46} width={22} height={28} rx={3} fill={rnd(i * 31 + q * 7 + z) > 0.45 ? '#FFE2A0' : '#6E2E48'} opacity={rnd(i * 31 + q * 7 + z) > 0.45 ? 0.8 + 0.2 * a.mid : 0.6} />))}</g>}
            </g>
          );
        })}
        {/* far pavement */}
        <rect x={-20} y={1236} width={1120} height={110 * det} fill={mixc('#C98A6A', '#4A4A82', night)} opacity={det} />
      </svg>
      {det > 0 && <svg width={1080} height={1920} style={{position: 'absolute', opacity: det}}>
        {Array.from({length: 5}).map((_, i) => <Tree key={i} x={wrap(i * 470 - s * 0.62, 2350) - 400} y={lerp(1900, 1310, det)} s={0.92} t={t} i={i} />)}
        {Array.from({length: 3}).map((_, i) => <LampPost key={i} x={wrap(i * 780 + 240 - s * 0.62, 2340) - 380} y={lerp(2200, 1318, det)} on={0.7} s={0.85} />)}
      </svg>}
      {/* progress bar → road */}
      <svg width={1080} height={2300} style={{position: 'absolute'}}>
        {(() => { const x0 = lerp(BAR.x0, -40, e(0, 0.4)); const x1 = lerp(BAR.x1, 1120, e(0, 0.4)); const y = lerp(BAR.y - 4, 1334, kr); const h = lerp(8, 960, kr); const c = mixc('#8A5A6A', mixc('#6E4A66', '#2B2A56', night), kr); return <g><rect x={x0} y={y} width={x1 - x0} height={h} rx={lerp(4, 0, kr)} fill={c} opacity={lerp(0.5, 1, kr)} /><rect x={x0} y={y} width={lerp(kx - BAR.x0, 1160, e(0.1, 0.5))} height={lerp(8, 14, kr)} rx={4} fill={mixc(PAL.red, '#F4B183', kr)} />{kr > 0.3 && Array.from({length: 9}).map((_, i) => <rect key={i} x={wrap(i * 190 - s, 1710) - 260} y={1640} width={112} height={14} rx={7} fill={PAL.ivory} opacity={0.75 * e(0.3, 0.7)} />)}{Array.from({length: 26}).map((_, i) => <path key={`l${i}`} d="M 0 0 q 10 -14 24 -6 q -8 14 -24 6 Z" transform={`translate(${wrap(rnd(i) * 1500 - s, 1500) - 200} ${1370 + rnd(i + 3) * 500}) rotate(${i * 40}) scale(1.5)`} fill={[PAL.red, PAL.orange, PAL.gold][i % 3]} opacity={det * 0.9} />)}</g>; })()}
      </svg>
      {people && det > 0.2 && <Flat cam={C(0, 0, 1)} bg="transparent" light={{...GOLDL, dir: 1}}>{[2, 5, 9, 12, 16].map((w, i) => { const d = i % 2 ? 1 : -1; const x = wrap(i * 460 + d * 100 * t - s * 0.8, 2300) - 1100; return <Fig key={w} who={w} x={x} y={430} s={0.86} t={t} turn={d * 0.75} pose={walk(110 * t + i * 60, d)} face={i % 2 ? FACE.smile : FACE.neutral} o={det} shadow={0.25} />; })}</Flat>}
    </AbsoluteFill>
  );
};
const walk = (d: number, dir: number) => { const p = run(d * 1.6, dir as 1 | -1); return {...p, footL: {x: (p.footL?.x ?? 0) * 0.62, y: (p.footL?.y ?? 0) * 0.35}, footR: {x: (p.footR?.x ?? 0) * 0.62, y: (p.footR?.y ?? 0) * 0.35}, bob: 3, lean: 2 * dir, tilt: 0, handL: {x: -80, y: -285}, handR: {x: 80, y: -285}}; };
export const Busca: React.FC<{t: number}> = ({t}) => {
  const k = sm(t, 6.15, 7.75);
  const sc = 560 * Math.max(0, t - 7.1) * sm(t, 6.9, 7.5);
  // he leans out of the window, his hand crosses the frame, then he jumps onto the bar that is becoming a road
  const out = sm(t, 5.15, 5.75);
  const jump = Math.min(1, Math.max(0, (t - 6.45) / 0.68));
  const land = {x: -190, y: GROUND - 930};
  const win = {x: lerp(-90, 262, out) * WS * 1.12, y: WIN.cy + 400 * WS * 1.12 - 930};
  const jx = lerp(win.x, land.x, jump);
  const jy = lerp(win.y, land.y, jump * jump) - 170 * Math.sin(Math.PI * jump);
  const js = lerp(WS * 1.12, 1.06, jump);
  const running = t > 7.12;
  const reach = {x: lerp(110, 250, out), y: lerp(-420, -470 - 12 * Math.sin(t * 9), out)};
  const slip = 5.86;
  // the rose slips and falls through the whole interface; the frame follows it down
  const rf = Math.min(1, Math.max(0, (t - slip) / 1.24));
  const handX = 540 + win.x + 250 * js;
  const handY = 930 + win.y - 480 * js;
  const rx = lerp(handX - 6, 452, sm(rf, 0.05, 1)) + 60 * Math.sin(rf * 7);
  const ry = lerp(handY, 1236, rf * rf);
  const follow = 190 * bell(t, 5.9, 7.35, 0.6);
  const chase = bell(t, 7.7, 8.55, 0.38);
  const sheX = lerp(1010, 830, sm(t, 6.95, 7.6)) - 170 * chase + 520 * sm(t, 8.45, 9.1);
  return (
    <AbsoluteFill style={{background: '#0B1130'}}>
      <Backdrop t={t} />
      <AbsoluteFill style={{transform: `translateY(${-follow}px)`}}>
        <InWindow k={0} border={1 - sm(t, 6.3, 6.95)} o={1 - sm(t, 6.35, 7.1)}><Room1 t={Math.min(t, B(10) + (t - B(10)) * 0.9)} hideHe /></InWindow>
        {k > 0 && <Boulevard t={t} k={k} s={sc} p={t / MUSIC_END} />}
        <Chrome t={t} k={k} bar={k <= 0} wave={k <= 0} />
        <Flat cam={C(0, 0, 1)} bg="transparent" light={{...GOLDL, dir: running ? 1 : -1}}>
          {t > 6.95 && <Fig who="she" x={sheX - 540} y={land.y} s={1.02} t={t} pose={run(sc + 200, 1)} turn={lerp(0.85, -0.5, bell(t, 7.95, 8.45, 0.16))} gaze={{x: lerp(0.6, -0.8, bell(t, 7.95, 8.45, 0.14)), y: 0}} wind={-2.4} face={faceAt(t, [[7, 'neutral', {smile: 0.2}], [8.1, 'smile', {smile: 0.5}], [8.6, 'neutral']])} />}
          <Fig who="he" x={jx - 30 + 50 * chase} y={jy} s={js} t={t} shadow={jump > 0.95 ? 0.36 : 0} rose={t < slip ? 'R' : running ? 'R' : null} roseRot={running ? 30 : 62} turn={0.78} gaze={{x: 0.85, y: t > slip && t < 7.1 ? 0.7 : 0}} pose={running ? {...run(sc, 1), handR: {x: 178 + 16 * chase, y: -452 + 14 * Math.sin(t * 9)}} : {handR: jump > 0 ? {x: 200, y: -470 + 140 * jump} : reach, handL: {x: lerp(80, -90, out), y: lerp(-350, -390, out)}, lean: lerp(0, 13, out) - 20 * Math.sin(Math.PI * jump), tilt: -5 * out, footL: {x: -34 - 30 * out - 40 * Math.sin(Math.PI * jump), y: -74 * Math.sin(Math.PI * jump)}, footR: {x: 40 + 26 * out + 30 * Math.sin(Math.PI * jump), y: -50 * Math.sin(Math.PI * jump)}}} face={faceAt(t, [[5.1, 'insecure', {smile: -0.1}], [5.8, 'insecure', {browUp: 0.4, mouthO: 0.4}], [6.4, 'surprise', {mouthO: 0.6}], [7.2, 'hope', {smile: 0.2}], [8.1, 'hope', {smile: 0.45}], [8.8, 'insecure', {smile: -0.1}]])} />

        </Flat>
        {t >= slip && !running && <svg width={1080} height={2300} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(${rx} ${ry}) rotate(${62 + rf * 500}) scale(${1.1 + 0.9 * Math.sin(rf * Math.PI)})`}><Rose /></g>{Array.from({length: 9}).map((_, i) => { const q = rf - i * 0.035; return q > 0 && <path key={i} d="M 0 0 Q 12 -17 30 -8 Q 34 8 16 13 Q 4 12 0 0 Z" transform={`translate(${lerp(handX, 452, q) + 90 * Math.sin(i * 3 + q * 6)} ${lerp(handY, 1236, q * q) - 60 - i * 16}) rotate(${i * 60 + q * 400}) scale(1.3)`} fill={i % 2 ? PAL.red : PAL.coral} opacity={0.85 * (1 - q)} />; })}</svg>}
      </AbsoluteFill>
      <Petals t={t} n={Math.round(34 * sm(k, 0.05, 0.6))} o={sm(k, 0.05, 0.5)} wind={running ? -260 : 40} />

    </AbsoluteFill>
  );
};
