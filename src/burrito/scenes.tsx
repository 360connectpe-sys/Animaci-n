import React from 'react';
import {B, BEAT, C, INK, N, Pt, View, bell, bt, kf, lerp, mix, mixc, rnd, sm, wob} from './base';
import {Bow, BurroFront, BurroSide, Cat, Dog, Ear, FX, Face, Hat, HatP, earPt, face, faces, gait, mixF} from './cast';
import {Arch, Cobbles, Finder, Garland, House, Lamp, Nativity, Phone, Row, Shadow, Sky, Snow, Star, Table, Tree} from './set';
type S = React.FC<{t: number}>;
const swing = (t: number, k = 1) => Math.sin(bt(t) * Math.PI * k);
const bob = (t: number, k = 1) => Math.abs(Math.sin(bt(t) * Math.PI * k));

/* ====================================================== 1 · the ear in the lens (0–4.30) */
const HITS = [B(2), B(4)]; // the ear lands on the hat
const GRAB = B(5.5); // third time: caught
const earA = (t: number) => kf(t, [[0.9, 20], [HITS[0] - 0.3, -14], [HITS[0], 96], [HITS[0] + 0.28, 60], [HITS[0] + 0.55, -10], [HITS[1] - 0.26, -20], [HITS[1], 98], [HITS[1] + 0.26, 58], [HITS[1] + 0.5, -14], [GRAB - 0.2, 10], [GRAB, 150]]);
export const Selfie: S = ({t}) => {
  const pull = kf(t, [[0, 0], [0.1, 0.0], [0.26, 0.12], [0.62, 1]]);
  const caught = sm(t, GRAB - 0.05, GRAB + 0.03);
  const knee = 0.5 + 0.5 * Math.sin(bt(t) * Math.PI * 2);
  const calm = sm(t, GRAB + 0.1, GRAB + 0.3); // the comic pause
  const down = Math.max(...HITS.map((h) => sm(t, h - 0.05, h + 0.02) * (1 - sm(t, h + 0.5, h + 0.8))));
  const fix = Math.max(...HITS.map((h) => bell(t, h + 0.38, h + 0.98, 0.16)), bell(t, 0.78, 1.18, 0.14));
  const cx = 640; const cy = 1500; const s = 1.72;
  const squ = HITS.reduce((a, h) => a + wob(t, h, 4, 8), 0) * 0.05;
  const hold = 1 - pull;
  // paws ride the edge of the giant ear, then settle
  const eyy = lerp(1100, 2560, pull); const edge = eyy - 800;
  const dipY = knee * (1 - 0.8 * sm(t, GRAB + 0.1, GRAB + 0.3)); const E1 = {x: 204 + 72 + 27 * swing(t) * (1 - sm(t, GRAB + 0.1, GRAB + 0.3)), y: 1480 + (-556 + dipY * 53) * 1.4, L: 400};
  const rest = {L: {x: -80, y: -88}, R: {x: 80, y: -88}};
  const on = {L: {x: -118, y: (edge - cy) / s + 12}, R: {x: 118, y: (edge - cy) / s + 24}};
  const hk = 1 - sm(t, 0.56, 0.74);
  const hatH = {L: {x: -122, y: -318 + 70 * down}, R: {x: 122, y: -318 + 70 * down}};
  let hL = mix(mix(rest.L, on.L, hk), hatH.L, fix); let hR = mix(mix(rest.R, on.R, hk), hatH.R, fix);
  const eA = earA(t) + 3 * Math.sin(t * 9) * (1 - calm);
  const eB = 26 * Math.sin(bt(t) * Math.PI * 2 + 1) * (1 - caught) + (caught ? 22 : 0);
  const g = earPt(E1.x, E1.y, E1.L, eA, eB, 0.72);
  const grab = {x: (g.x - cx) / s, y: (g.y - cy) / s};
  hL = mix(hL, grab, sm(t, GRAB - 0.14, GRAB - 0.01));
  const f = faces(t, [[0, FX.focus], [HITS[0], {...FX.dead, lid: 0.3}], [HITS[0] + 0.85, FX.focus], [HITS[1], {...FX.dead, lid: 0.3}], [HITS[1] + 0.8, {...FX.focus, ang: -18, brow: -12}], [GRAB + 0.12, FX.dead], [GRAB + 0.45, {...FX.dead, lid: 0.5, browR: 26}]], 0.16);
  const bx = 204; const loose = sm(t, B(6.35), B(6.6));
  const fly = Math.max(0, t - B(6.6));
  const bq = earPt(E1.x, E1.y, E1.L, eA, eB, 0.5);
  return <g><View x={540} y={960} z={lerp(1, 1.05, sm(t, 0.9, 3.6))}><Sky t={t} /><Row cx={540} y={1130} w={230} h={360} t={t} dim={0.6} seed={5} /><Row cx={600} y={1330} w={390} h={600} t={t} seed={2} gap={1.12} /><Garland x0={-60} y0={330} x1={1140} y1={300} sag={70} n={11} t={t} r={17} /><Cobbles cx={540} y={1330} w={190} />
    <circle cx={60} cy={760} r={620} fill="url(#gH)" opacity={0.4} /><Shadow x={270} y={1480} w={210} /><Shadow x={650} y={1504} w={230} />
    <BurroFront t={t} x={bx} y={1480} s={1.4} dip={knee * (1 - 0.8 * calm)} sway={14 * swing(t) * (1 - calm)} headR={5 * swing(t) * (1 - calm)} f={faces(t, [[0, FX.joy], [GRAB, {...FX.wow, px: 0.6}], [GRAB + 0.4, {...FX.smile, px: 0.9, brow: 14, ang: 10}]])} eL={{a: -22 + 24 * Math.sin(bt(t) * Math.PI * 2) * (1 - calm), b: -20 * Math.cos(bt(t) * Math.PI * 2) * (1 - calm)}} eR={null} bow={false} legL={0.5 * Math.max(0, swing(t)) * (1 - calm)} legR={0.5 * Math.max(0, -swing(t)) * (1 - calm)} />
    <Cat t={t} x={cx} y={cy} s={s} sy={1 - Math.abs(squ)} sx={1 + Math.abs(squ)} f={f} handL={hL} handR={hR} head={{r: kf(t, [[HITS[0] - 0.02, 0], [HITS[0] + 0.05, 5], [HITS[0] + 0.3, 0], [HITS[1] - 0.02, 0], [HITS[1] + 0.05, 5], [HITS[1] + 0.3, 0]]), y: 26 * down * 0.4}} hat={{down: Math.max(down * 1.0, 0) - 0.06 * fix, tilt: 6 * down, px: 22 * swing(t - 0.1) * (1 - calm), py: 14 * Math.cos(bt(t) * Math.PI * 2) * (1 - calm)}} tail={0.6 * swing(t, 0.5)} bell={14 * swing(t)} />
    {/* the troublesome ear lives between the two of them */}
    {t > 0.5 && <g><Ear x={E1.x} y={E1.y} L={E1.L} w={64} a={eA} b={eB} bow={loose < 0.02} />{caught > 0.5 && <Cat t={t} x={cx} y={cy} s={s} handL={hL} handR={{x: 80, y: -88}} onlyArms />}{loose > 0 && fly <= 0 && <Bow x={bq.x} y={bq.y + 10 * loose} r={bq.a * 0.75 + 40 * loose} s={1.06} tail={30 * loose} />}{fly > 0 && <Bow x={bq.x + 1500 * fly} y={bq.y - 1500 * fly + 900 * fly * fly} r={bq.a * 0.75 + 40 + 700 * fly} s={1.06 + fly} />}</g>}
    {HITS.map((h) => { const k = (t - h) / 0.35; return k > 0 && k < 1 && <g key={h}>{N(7).map((i) => { const a = -2.9 + i * 0.42; return <path key={i} d={`M ${640 + Math.cos(a) * (270 + 70 * k)} ${880 + Math.sin(a) * (250 + 70 * k)} l ${Math.cos(a) * 52 * (1 - k)} ${Math.sin(a) * 52 * (1 - k)}`} stroke={C.ivory} strokeWidth={13} strokeLinecap="round" />; })}</g>; })}
  </View>
    {pull < 1 && <g><Ear x={-260} y={eyy} L={2050} w={680} a={74 - 6 * pull + 2 * Math.sin(t * 20) * hold} b={14} bow bs={0.62} o={16} /></g>}
    {hk > 0.02 && <View x={540} y={960}><Cat t={t} x={cx} y={cy} s={s * lerp(2, 1, sm(t, 0.3, 0.64))} handL={{x: hL.x / lerp(2, 1, sm(t, 0.3, 0.64)), y: hL.y / lerp(2, 1, sm(t, 0.3, 0.64))}} handR={{x: hR.x / lerp(2, 1, sm(t, 0.3, 0.64)), y: hR.y / lerp(2, 1, sm(t, 0.3, 0.64))}} onlyPaws /></View>}
    <Snow t={t} n={16} /><Finder t={t} fx={kf(t, [[0.7, 640], [1.35, 640], [1.5, 560], [1.9, 640], [2.5, 640], [2.65, 560], [3.1, 640]])} fy={kf(t, [[0.7, 1010], [1.35, 1010], [1.5, 800], [1.9, 1010]])} fw={480 * sm(t, 0.6, 0.78)} lock={1 - down} /></g>;
};

/* ====================================================== 2 · a solemn gallop of one cobble (4.30–8.75) */
const RIDE = {x: -24, y: -318};
const Rider: React.FC<{t: number; f: Face; handL?: Pt; handR?: Pt; hat?: HatP; r?: number; y?: number; x?: number; head?: {x?: number; y?: number; r?: number}; b?: number; feet?: [Pt, Pt]; s?: number; flip?: boolean; tail?: number}> = ({t, f, handL = {x: 30, y: -96}, handR = {x: 112, y: -92}, hat, r = 0, y = 0, x = 0, head, b = 0, feet, flip, tail = 0}) => <Cat t={t} x={RIDE.x + x} y={RIDE.y + y - b} s={0.82} sx={flip ? -1 : 1} r={r} f={f} handL={handL} handR={handR} footL={feet?.[0] ?? {x: -58, y: 34}} footR={feet?.[1] ?? {x: 58, y: 34}} ride hat={hat} head={head} tail={tail} bell={12 * Math.sin(t * 11)} />;
export const Start: S = ({t}) => {
  const go = B(9); // hooves begin
  const d = Math.max(0, t - go) * 70;
  const ph = d / ((2 * 14) / 0.52);
  const pt = sm(t, 4.7, 5.05);
  const ant = bell(t, 5.02, 5.42, 0.14);
  const b = 8 * Math.abs(Math.sin(ph * Math.PI * 2)) - 16 * ant;
  return <g><Sky t={t} /><View x={560 + d * 0.3} y={960}><Row cx={560} y={1190} w={220} h={330} t={t} dim={0.6} seed={9} /><g transform="translate(990 1190) scale(0.4)"><Nativity x={0} y={0} t={t} /></g></View><View x={540 + d * 0.4} y={960}><Row cx={300} y={1330} w={400} h={600} t={t} seed={3} half={560} gap={1.1} /><Lamp x={905} y={1350} /><Cobbles cx={540} y={1330} w={190} />
    <circle cx={60} cy={760} r={620} fill="url(#gH)" opacity={0.35} /><Shadow x={440 + d} y={1470} w={300} />
    <BurroSide t={t} x={430 + d} y={1470} s={1.5} ph={ph} S={14 / 1.5} lift={36} bounce={b} headR={-7 * sm(t, 4.9, 5.3) - 3 * swing(t)} f={faces(t, [[4.3, FX.wow], [4.7, FX.smile], [5.3, {...FX.focus, smile: 0.2, brow: 0, ang: 6}]])} eN={{a: -8 - 8 * Math.sin(ph * 12.6), b: 10}} eF={{a: 16 + 6 * Math.sin(ph * 12.6 + 1), b: 8}} tail={0.5 * swing(t)}
      rider={<Rider t={t} b={b} f={faces(t, [[4.3, {...FX.wow, px: 0.9, py: -0.7}], [4.75, {...FX.focus, px: 0.8, py: -0.2}]])} r={-10 * ant} handR={mix({x: 112, y: -92}, {x: 166, y: -196 - 8 * wob(t, 5, 4, 4)}, pt)} hat={{px: -30 * ant + 10 * swing(t), py: 10 * ant}} head={{r: 4 * pt}} tail={0.5 * swing(t, 0.5)} />} />
    {(() => { const u = (t - 4.3) / 1.1; return u < 1 && <g><path d={`M ${lerp(420, 640, u)} ${lerp(660, 420, u)} Q ${lerp(560, 720, u)} ${lerp(420, 400, u)} ${lerp(640, 900, u)} ${lerp(400, 480, u)}`} stroke="#fff" strokeWidth={8} strokeDasharray="6 26" strokeLinecap="round" fill="none" opacity={0.6 * (1 - u)} /><Bow x={lerp(420, 960, u)} y={620 - 900 * u * (1 - u) + 140 * u * u - 40} r={760 * u} s={lerp(1.4, 0.35, u)} /></g>; })()}</View><Snow t={t} /></g>;
};
/** Wide: the truth about their speed. One lit stone measures it. */
export const Wide: S = ({t}) => {
  const a = 6.26; const u = t - a;
  const stone = 190 * 0.86; // width of a first-row cobble
  const d = lerp(0, stone * 0.94, Math.min(1, u / 1.75));
  const ph = d / ((2 * 9) / 0.52);
  const x0 = 332; const s = 0.74;
  const dogX = -170 + 760 * Math.max(0, u - 0.1); const dph = dogX / ((2 * 24 * 0.95) / 0.52);
  const b = 7 * Math.abs(Math.sin(ph * Math.PI * 2));
  const look = kf(t, [[6.6, 0.6], [6.9, -0.7], [7.75, 0.95]]);
  const cz = {x: lerp(540, 400, sm(t, 7.75, 8.05)), y: lerp(1060, 1052, sm(t, 7.75, 8.05)), z: lerp(1.16, 3.1, sm(t, 7.75, 8.05))};
  return <g><Sky t={t} /><View {...cz} x={lerp(540, cz.x, 0.5)} y={lerp(960, cz.y, 0.6)} z={lerp(1, cz.z, 0.45)}><Row cx={540} y={1130} w={190} h={300} t={t} dim={0.6} seed={1} half={900} /></View><View {...cz}><Row cx={540} y={1262} w={300} h={470} t={t} seed={4} gap={1.1} half={900} /><Lamp x={80} y={1280} h={520} /><Lamp x={960} y={1280} h={520} /><Garland x0={80} y0={760} x1={960} y1={760} sag={64} n={11} t={t} r={14} /><Cobbles cx={540} y={1330} w={190} half={900} />
    {/* the one cobble they conquer */}
    <rect x={stone * 2 + 5} y={1312} width={stone - 10} height={36} rx={16} fill="#FFD27A" stroke={INK} strokeWidth={6} />
    <Shadow x={x0 + d} y={1338} w={150} /><BurroSide t={t} x={x0 + d - 20} y={1338} s={s} ph={ph} S={9 / s} lift={30} bounce={b} headR={-10} f={faces(t, [[6, {...FX.smile, open: 0.1, brow: 14}], [7.6, FX.smile]])} eN={{a: -6 + 7 * Math.sin(ph * 12.6), b: 8}} eF={{a: 16 - 8 * Math.sin(ph * 12.6), b: 8}} tail={Math.sin(ph * 6.3)}
      rider={<Rider t={t} b={b} f={{...faces(t, [[6, FX.focus], [6.75, {...FX.wow, mouth: 0, brow: 10}], [7.35, FX.dead], [7.95, {...FX.dead, lid: 0.48}]]), px: t < 7.75 ? look : lerp(0.95, 0, sm(t, 7.95, 8.1)), py: 0.1}} handR={mix({x: 166, y: -196}, {x: 112, y: -92}, sm(t, 6.9, 7.3))} hat={{px: 8 * Math.sin(ph * 12.6)}} head={{r: 5 * look * (1 - sm(t, 7.9, 8.1))}} />} />
    {(() => { const bb = 5 * Math.abs(Math.sin(dph * 6.28)); return <g><Shadow x={dogX} y={1420} w={210} /><Dog t={t} x={dogX} y={1420} s={0.95} ph={dph} S={24} bounce={bb} f={faces(t, [[6, {...FX.smile, open: 0.1}]])} gift wag={Math.sin(t * 16)} ear={6 * Math.sin(dph * 6.28)} /></g>; })()}</View><Snow t={t} n={20} /></g>;
};

/* ====================================================== 3 · at last, speed (8.75–13.15) */
const DR = 420; // world units per beat = one full cycle, so every beat has its hoof
export const Run: S = ({t}) => {
  const q = bt(t); const d = DR * q; const X = d;
  const S_ = (DR * 0.52) / 2; const s = 1;
  const wide = t >= B(19.5);
  const bn = 26 * Math.abs(Math.sin(q * Math.PI * 2));
  const up = sm(t, B(16.7), B(17.6));
  const off = -34 * Math.sin(q * Math.PI * 2 - 1.1); // pompom late against the hooves
  const arches = [B(20.5), B(21.5), B(22.35)]; const ax = arches.map((a) => DR * bt(a));
  const hit = arches.map((a) => sm(t, a - 0.05, a + 0.02) * (1 - sm(t, a + 0.15, a + 0.5)));
  const cam = wide ? {x: X + 70, y: 1010, z: 1.08} : {x: lerp(X + 10, X - 10, up), y: lerp(1325, 960, up), z: lerp(2.55, 1.75, up)};
  const pose = t < arches[0] ? 0 : t < arches[1] ? 1 : t < arches[2] ? 2 : 3;
  const since = pose ? t - arches[pose - 1] : 1; const k = sm(since, 0, 0.14);
  const P: {r: number; x: number; y: number; hl: Pt; hr: Pt; feet: [Pt, Pt]; f: Face; hat: HatP; flip?: boolean}[] = [
    {r: 0, x: 0, y: 0, hl: {x: 30, y: -96}, hr: {x: 112, y: -92}, feet: [{x: -58, y: 34}, {x: 58, y: 34}], f: FX.wow, hat: {px: -60, py: -30}},
    {r: -34, x: -30, y: -78, hl: {x: 34, y: 36}, hr: {x: 112, y: 6}, feet: [{x: -128, y: -60}, {x: -74, y: -10}], f: {...FX.wow, mouth: 0.9}, hat: {px: -120, py: -110}},
    {r: 10, x: 8, y: -4, hl: {x: 34, y: -20}, hr: {x: 100, y: -30}, feet: [{x: -58, y: 34}, {x: 58, y: 34}], f: {...FX.resign, open: 1.1}, hat: {px: 30, py: 40}, flip: true},
    {r: 0, x: 0, y: -10, hl: {x: 20, y: -80}, hr: {x: 112, y: -92}, feet: [{x: -58, y: 34}, {x: 58, y: 34}], f: {...FX.dead, open: 1.15, lid: 0.2}, hat: {stiff: 1, py: 20}},
  ];
  const A = P[Math.max(0, pose - 1)]; const Z = P[pose]; const m = (a: number, b: number) => lerp(a, b, k); const hat: HatP = {px: m(A.hat.px ?? 0, Z.hat.px ?? 0) + (pose === 3 ? 0 : off), py: m(A.hat.py ?? 0, Z.hat.py ?? 0) + (pose === 3 ? 0 : off * 0.7), stiff: pose === 3 ? k * (1 + wob(t, arches[2] + 0.1, 6, 6) * 0.2) : 0};
  const dust = N(6).map((i) => { const n = Math.floor(q * 2) - i; const age = q / 1 - n / 2; const hx = DR * (n / 2) + (n % 2 ? 120 : -110); return <g key={n} opacity={Math.max(0, 1 - age / 1.6) * 0.85}>{N(3).map((j) => <circle key={j} cx={hx - 40 * j - 50 * age} cy={1470 - 26 * age * (1 + j) - 6} r={(12 + 9 * j) * (0.6 + age)} fill="#E9E4FF" />)}</g>; });
  return <g><Sky t={t} /><View x={540 + d * 0.12} y={960 + (cam.y - 960) * 0.4} z={1.02}><Row cx={540 + d * 0.12} y={1240} w={220} h={360} t={t} dim={0.6} seed={6} /></View><View x={cam.x} y={cam.y} z={cam.z} r={wide ? 0 : 1.2 * Math.sin(q * Math.PI)}><g><Row cx={cam.x} y={1330} w={400} h={620} t={t} seed={7} gap={1.12} half={760} />{wide && ax.map((x, i) => <Arch key={i} x={x + 20} y={1350} t={t} hit={hit[i]} />)}</g><Cobbles cx={cam.x} y={1330} w={190} half={760} rows={9} />
    {!wide && N(4).map((i) => <path key={i} d={`M ${X - 420 - i * 70} ${1240 + i * 60} h ${-160 - 60 * rnd(i + Math.floor(q * 4))}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />)}{dust}
    <Shadow x={X} y={1472} w={230 - bn} /><BurroSide t={t} x={X} y={1470} s={s} ph={q} S={S_} lift={92} bounce={bn} fly={1} tail={0.8 + 0.6 * Math.sin(q * 12.5)} headR={-6 + 5 * Math.sin(q * Math.PI * 2)} f={faces(t, [[8.7, {...FX.joy, mouth: 0.8}]])} eN={{a: -14 + 10 * Math.sin(q * 12.57 - 0.9), b: -22 + 18 * Math.sin(q * 12.57 - 1.8)}} eF={{a: 2 + 10 * Math.sin(q * 12.57 - 1.2), b: -20 + 18 * Math.sin(q * 12.57 - 2.2)}}
      rider={<Rider t={t} b={bn * 1.25} r={m(A.r, Z.r)} x={m(A.x, Z.x)} y={m(A.y, Z.y)} handL={mix(A.hl, Z.hl, k)} handR={mix(A.hr, Z.hr, k)} feet={[mix(A.feet[0], Z.feet[0], k), mix(A.feet[1], Z.feet[1], k)]} f={pose ? mixF(A.f, Z.f, k) : faces(t, [[8.7, FX.wow], [B(18.2), {...FX.wow, smile: 0.8, mouth: 0.75}]])} hat={hat} flip={Z.flip} tail={-0.6} />} />
    {wide && ax.map((x, i) => t > arches[i] - 0.02 && t < arches[i] + 0.4 ? <g key={i}>{N(10).map((j) => { const a = j * 0.63; const u = (t - arches[i]) / 0.4; return <circle key={j} cx={x + Math.cos(a) * (120 + 260 * u)} cy={760 + Math.sin(a) * (120 + 220 * u)} r={13 * (1 - Math.max(0, u))} fill={['#FFC94D', '#FF8E96', '#fff'][j % 3]} />; })}</g> : null)}</View><Snow t={t * 1.6} n={18} /></g>;
};

/* ====================================================== 4 · the crib, the bow, the golden ball (13.15–17.75) */
export const Eyes: S = ({t}) => { const z = lerp(4.1, 3.5, sm(t, 13.15, 14.5)); const u = Math.min(1, Math.max(0, (t - 13.6) / 0.75)); return <g><Sky t={t} /><g filter="url(#bl)"><View x={540} y={960}><Row cx={540} y={1330} w={400} h={600} t={t} seed={8} /></View></g><View x={0} y={-500} z={z}><BurroFront t={t} x={0} y={0} s={1} f={{...FX.tender, open: 1.15 * (t > 14.0 && t < 14.12 ? 0.2 : 1), mouth: 0.12, py: -0.15}} eL={{a: -26, b: -12}} eR={{a: 24, b: 14}} bow={false} headR={0} />{[-50, 50].map((q) => <g key={q}><g transform={`translate(${q - 3} -502)`} opacity={sm(t, 13.2, 13.5) * (t > 14.0 && t < 14.12 ? 0 : 1)}><Star x={0} y={0} r={13 + 1.5 * Math.sin(t * 7)} glow={0.9} rot={8 * Math.sin(t * 3)} o={2.4} /></g></g>)}{t > 13.55 && <Bow x={lerp(10, 62, u) + 46 * Math.sin(u * 7) * (1 - u)} y={lerp(-770, -330, u * (0.6 + 0.4 * u))} r={50 * Math.sin(u * 8) * (1 - u) + 10} s={0.62} />}</View><circle cx={540} cy={200} r={900} fill="url(#gG)" opacity={0.35} /></g>; };
const DW = 200; const CX0 = 0; // a slow walk
export const Crib: S = ({t}) => {
  const u = t - 14.5; const d = u * 125; const ph = d / ((2 * 34) / 0.52);
  const X = -260 + d; const s = 1.18; const b = 6 * Math.abs(Math.sin(ph * Math.PI * 2));
  const tie = sm(t, 15.35, 15.75); const pick = bell(t, 14.62, 15.2, 0.2);
  const gx = {x: 66, y: -176}; // bow rides in the paw, then to the ear
  const earAt = {x: 236, y: -300};
  const hand = t < 15.0 ? mix({x: 112, y: -92}, {x: 148, y: -60}, pick) : mix({x: 130, y: -110}, earAt, sm(t, 15.05, 15.45) * (1 - sm(t, 15.95, 16.25)));
  const held = t > 14.84 && t < 15.62;
  const sc = 0.82; const hw = {x: RIDE.x + hand.x * sc, y: RIDE.y + hand.y * sc - b};
  const cam = camCrib(t);
  return <g><Sky t={t} /><View x={540 + d * 0.15} y={960}><Row cx={540} y={1220} w={220} h={340} t={t} dim={0.6} seed={12} /></View><View {...cam}><Nativity x={250} y={1345} s={1.32} t={t} /><Lamp x={-420} y={1350} /><Lamp x={860} y={1350} /><Garland x0={-420} y0={690} x1={860} y1={690} sag={-150} n={13} t={t} r={15} /><Cobbles cx={cam.x} y={1345} w={190} half={900} /><ellipse cx={250} cy={1420} rx={560} ry={90} fill="#FFC96B" opacity={0.3} />
    <Shadow x={X} y={1490} w={250} /><BurroSide t={t} x={X} y={1490} s={s} ph={ph} S={34 / s} lift={30} bounce={b} headR={lerp(-2, -10, sm(t, 15.8, 16.3))} f={faces(t, [[14.4, FX.tender], [15.6, {...FX.tender, open: 0.12, smile: 1}], [16.3, {...FX.tender, px: 0.2, py: -0.5}]])} eN={{a: -8, b: 8 * Math.sin(t * 2)}} eF={{a: lerp(14, 8, tie) + 9 * wob(t, 15.6, 3, 4), b: 6}} bow={t >= 15.62} tail={0.3 * swing(t, 0.5)}
      rider={<><Rider t={t} b={b} f={faces(t, [[14.4, FX.wow], [14.85, FX.tender], [15.3, {...FX.focus, ang: -6, px: 0.8, py: -0.4, smile: 0.2}], [15.85, {...FX.tender, open: 0.12, smile: 1}], [16.4, {...FX.tender, px: 0.5, py: -0.5}]])} handR={hand} handL={t > 15.05 && t < 16.2 ? mix({x: 30, y: -96}, {x: 200, y: -262}, sm(t, 15.15, 15.5) * (1 - sm(t, 15.95, 16.2))) : undefined} head={{r: 5 * sm(t, 15.1, 15.5)}} hat={{px: 6 * swing(t)}} />{t < 14.86 && <Bow x={106} y={-352} r={12} s={0.7} />}{held && <Bow x={hw.x + 6} y={hw.y - 10} r={-8 + 14 * Math.sin(t * 16) * bell(t, 15.35, 15.65, 0.08)} s={0.72} />}</>} />
    {t > 15.6 && t < 16.3 && N(7).map((i) => { const a = i * 0.9; const k = (t - 15.6) / 0.7; return <Star key={i} x={X + 262 + Math.cos(a) * 130 * k} y={778 + Math.sin(a) * 120 * k} r={16 * (1 - k)} glow={0.4} o={4} />; })}</View><Ball t={t} /><Snow t={t} n={18} /></g>;
};
const camCrib = (t: number) => ({x: kf(t, [[14.5, -190], [15.7, -20], [17.6, 150]]), y: kf(t, [[14.5, 930], [15.9, 960], [17.2, 985]]), z: kf(t, [[14.5, 1.25], [15.8, 1.14], [17.0, 0.95]])});
/** The family waits inside the reflection; the ball swallows the frame. */
export const Ball: S = ({t}) => { const k = sm(t, 16.75, 17.78); if (k <= 0) return null; const r = lerp(60, 1500, k * k * k * 0.9 + k * 0.1); const y = lerp(-120, 960, sm(t, 16.75, 17.35)); const z = r / 620; return <g><path d={`M 540 -20 V ${y - r}`} stroke={INK} strokeWidth={9} /><g transform={`translate(540 ${y}) scale(${z})`}><clipPath id="bc"><circle r={560} /></clipPath><rect x={-70} y={-670} width={140} height={110} rx={20} fill={C.gold} stroke={INK} strokeWidth={14} /><circle r={620} fill="url(#ball)" stroke={INK} strokeWidth={16} /><g clipPath="url(#bc)" opacity={0.95}><g opacity={0.82}><Tree x={-60} y={330} s={0.62} t={t} /></g><g opacity={0.92}><Cat t={t} x={-210} y={380} s={0.9} abu hat={null} f={FX.smile} handR={{x: 120, y: -330 + 26 * Math.sin(t * 12)}} /><Dog t={t} x={160} y={380} s={0.9} f={FX.smile} wag={Math.sin(t * 16)} /></g><path d="M -560 380 Q 0 330 560 380 V 600 H -560 Z" fill="#8E4B12" opacity={0.45} /></g><path d="M -470 -120 Q -430 -400 -170 -490" stroke="#FFFBE0" strokeWidth={46} strokeLinecap="round" fill="none" opacity={0.85} /><circle r={600} fill="#FFD25A" opacity={0.2 + 0.8 * sm(t, 17.45, 17.76)} /></g></g>; };

/* ====================================================== 5 · the proud walk (17.75–22.25) */
const V5 = 165; // units per beat, half a cycle
export const Parade: S = ({t}) => {
  const q = bt(t); const q0 = bt(17.75); const D = (n: number) => (n - q0) * V5; const d = D(q); const ph = q / 2; const S5 = (V5 * 2 * 0.52) / 2;
  const stop = sm(t, 21.0, 21.5); const X = Math.min(d, D(bt(21.45))); const walk = 1 - sm(t, 21.35, 21.5);
  const cam = {x: lerp(X - 10, X + 110, sm(t, 20.6, 21.3)), y: 1000, z: lerp(0.9, 0.93, stop)};
  const b = 13 * Math.abs(Math.sin(ph * Math.PI * 2)) * walk;
  const lamps = N(8).map((i) => -300 + i * 330 + 90);
  const sw = 9 * swing(t);
  const PX = D(bt(21.45)) + 500;
  const call = sm(t, 21.35, 21.6);
  return <g><Sky t={t} /><View x={540 + d * 0.15} y={960}><Row cx={540 + d * 0.15} y={1220} w={220} h={340} t={t} dim={0.6} seed={15} /></View><View {...cam}><Row cx={cam.x} y={1325} w={390} h={580} t={t} seed={11} gap={1.14} half={860} />{lamps.map((x, i) => <Lamp key={i} x={x} y={1348} on={sm(X + 200, x - 10, x + 60) * (1 + 0.3 * bell(X + 200, x, x + 160, 40))} />)}{N(7).map((i) => <Garland key={i} x0={lamps[i]} y0={690} x1={lamps[i + 1]} y1={690} sag={46} n={5} t={t} r={13} on={0.25 + 0.75 * sm(X + 200, lamps[i] - 10, lamps[i] + 60)} />)}<Cobbles cx={cam.x} y={1345} w={190} half={860} rows={8} />
    {t > 20.3 && <Phone x={PX} y={1470} s={1.12} t={t} />}
    <Shadow x={X - 20} y={1480} w={250} /><BurroSide t={t} x={X - 20} y={1480} s={1.2} ph={X / (V5 * 2)} S={S5 / 1.2} lift={66} bounce={b} headR={-12 - sw * 0.7} f={faces(t, [[17.7, {...FX.happy, mouth: 0, brow: 16}], [20.9, FX.joy]])} eN={{a: -8 + 14 * Math.sin(q * Math.PI - 0.6), b: 12 * Math.sin(q * Math.PI - 1.4)}} eF={{a: 16 + 14 * Math.sin(q * Math.PI - 0.9), b: 12 * Math.sin(q * Math.PI - 1.8)}} bow tail={swing(t)}
      rider={<Rider t={t} b={b} r={-sw} f={faces(t, [[17.7, FX.smile], [18.6, {...FX.happy, mouth: 0}], [20.95, {...FX.wow, px: 0.9}], [21.4, {...FX.joy, px: 0.2}]])} handL={mix({x: -86 + 20 * swing(t), y: -110}, {x: -120, y: -210}, 0)} handR={mix({x: 100, y: -120 - 26 * swing(t)}, {x: 142 + 26 * Math.sin(t * 15), y: -330 + 14 * Math.cos(t * 15)}, call)} head={{r: sw * 0.9}} hat={{px: 30 * Math.sin(q * Math.PI - 1.2)}} tail={0.7 * swing(t)} />} />
    {(() => { const dx = X - 480 + 40; const dp = dx / ((2 * 26) / 0.52); const bb = 6 * Math.abs(Math.sin(dp * 6.28)) * walk; return <g><Shadow x={dx + 6} y={1528} w={210} /><Dog t={t} x={dx} y={1528} s={0.92} ph={dp} S={28} bounce={bb} f={{...FX.smile, open: 1}} headR={-6 + 6 * swing(t)} wag={Math.sin(q * 6.28)} ear={12 * Math.sin(q * 6.28)} gift /></g>; })()}</View><Snow t={t} n={20} /><circle cx={540} cy={960} r={1500} fill="#FFD25A" opacity={1 - sm(t, 17.75, 18.05)} /></g>;
};

/* ====================================================== 6–8 · everyone in the picture (22.25–35.85) */
const SNAP = B(58); // 33.40
export const PosePlace: React.FC<{t: number; children: React.ReactNode; z?: number; r?: number; y?: number}> = ({t, children, z = 1, r = 0, y = 960}) => <View x={540} y={y} z={z} r={r}><Sky t={t} /><Row cx={620} y={1120} w={230} h={360} t={t} dim={0.55} seed={21} /><Row cx={820} y={1270} w={380} h={540} t={t} seed={10} gap={1.1} half={620} /><Tree x={110} y={1370} s={1.12} t={t} /><Garland x0={150} y0={560} x1={1160} y1={420} sag={80} n={10} t={t} r={16} /><Cobbles cx={540} y={1350} w={190} /><Table x={1000} y={1400} s={0.86} t={t} /><circle cx={40} cy={860} r={760} fill="url(#gH)" opacity={0.42} />{children}</View>;
export const Family: S = ({t}) => {
  const arrive = sm(t, 22.25, 23.35);
  const wk = bell(t, 22.2, 23.4, 0.12);
  const st = (22.25 - t) * 0; void st;
  const dance = sm(t, 31.28, 31.5); const freeze = t >= SNAP; const T = Math.min(t, SNAP); const q = bt(T);
  const sw = Math.sin(q * Math.PI) * dance; const hop = Math.abs(Math.sin(q * Math.PI)) * dance;
  // faces hold their breath
  const breath = sm(t, 29.55, 29.75) * (1 - sm(t, 30.35, 30.45));
  const enter = B(52.6); // 30.32 the ear comes back in
  const duck = bell(t, enter - 0.06, enter + 0.62, 0.14);
  const hatFly = (t - (enter + 0.12)) / 0.42; // from the cat to the dog
  const dogHat = hatFly >= 1;
  // donkey position: three nosy entrances
  const peek = [{a: B(47.05), b: B(48.5)}, {a: B(49.25), b: B(50.5)}];
  const away = sm(t, 26.75, 26.95) * (1 - sm(t, 29.02, 29.35));
  const lift = sm(t, 24.7, 26.7) * (1 - sm(t, 26.74, 26.86)); // the ear the audience notices first
  const laugh = sm(t, 30.75, 31.0);
  // --- cat
  const jump = freezeJump(t); const swap = sm(t, 31.4, 32.1); // she goes to hug the donkey, the kitten takes the open side
  const cX = lerp(260, 530, arrive) + 250 * swap - 34 * sw; const cs = 1.14;
  const cY = 1392 - 40 * wk * Math.abs(Math.sin(q * Math.PI * 2)) - 74 * hop - jump * 150;
  const push = bell(t, 29.08, 29.62, 0.14); // both paws re-centre the donkey
  const wig = Math.sin(q * Math.PI + 0.3) * dance;
  const catF = faces(t, [[22.2, FX.joy], [23.4, FX.focus], [23.95, {...FX.focus, py: -0.7}], [24.5, FX.resign], [26.5, FX.focus], [26.95, {...FX.dead, px: -0.95}], [28.05, {...FX.dead, px: 0.95, lid: 0.5}], [28.75, {...FX.focus, py: -0.3}], [29.35, FX.smile], [29.6, FX.hold], [enter - 0.02, {...FX.wow, py: -0.6}], [enter + 0.6, {...FX.dead, px: 0.7}], [31.2, FX.joy], [31.7, FX.happy], [32.5, {...FX.joy, mouth: 0.9}], [33.1, {...FX.happy, mouth: 1}]]);
  const armsUp = {L: {x: -118 - 22 * wig, y: -240 - 90 * wig}, R: {x: 118 - 22 * wig, y: -240 + 90 * wig}};
  const catHat: HatP | null = t < enter + 0.12 ? {px: 10 * swing(t) * (1 - breath) - 40 * wk, tilt: kf(t, [[23.4, -9], [23.75, -9], [24.05, 0]]), down: kf(t, [[23.3, 0.12], [23.8, 0.12], [24.05, -0.04]])} : null;
  const jL = {x: -132, y: -330}; const jR = {x: 136, y: -300};
  // --- grandmother
  const aX = lerp(1120, 838, sm(t, 22.3, 23.1)) - 352 * swap + 22 * sw - 24 * sm(t, 23.35, 23.65) * (1 - sm(t, 25.4, 25.8)); const lean = bell(t, 23.5, 25.55, 0.3); const as = 1.24;
  const fixing = bell(t, 23.62, 24.3, 0.15); const lick = bell(t, 24.35, 24.72, 0.1); const wetK = bell(t, 24.78, 25.45, 0.14);
  const hc = (x: number, y: number): Pt => ({x: (x - aX + 40 * lean) / as, y: (y - 1412) / as});
  let aL: Pt = {x: -78, y: -86}; aL = mix(aL, hc(cX + 120, cY - 372), fixing); aL = mix(aL, {x: -14, y: -212}, lick); aL = mix(aL, hc(cX + 118 + 12 * Math.sin(t * 22), cY - 330 + 18 * Math.cos(t * 22)), wetK); aL = mix(aL, {x: -150, y: -204}, laugh); aL = mix(aL, {x: -186, y: -236}, swap); // hug
  const aF = faces(t, [[22.2, FX.smile], [23.5, {...FX.smile, px: -0.8, py: 0.3}], [25.5, FX.smile], [29.6, FX.hold], [30.42, FX.wow], [30.78, FX.happy], [31.6, {...FX.happy, mouth: 1}]]);
  const shake = laugh * 7 * Math.sin(t * 30) * (freeze ? 0 : 1);
  // --- donkey
  const nose = peek.map((p) => bell(t, p.a, p.b, 0.2));
  const bX = lerp(-160, 232, sm(t, 22.45, 23.3)) + 60 * bell(t, 28.95, 29.6, 0.3) + 26 * sw; const bs = 1.24;
  const burF = faces(t, [[22.2, FX.joy], [23.4, FX.smile], [25, {...FX.smile, open: 0.1}], [29.3, FX.smile], [29.6, FX.hold], [30.0, {...FX.hold, px: 0.8, py: -0.8}], [30.8, {...FX.wow, smile: 0.6}], [31.25, FX.joy], [32, {...FX.happy, mouth: 1}]]);
  const eR = t < 26.8 ? {a: lerp(122, 14, lift) + 2 * Math.sin(t * 14) * lift, b: lerp(30, 16, lift)} : {a: kf(t, [[29.9, 122], [30.4, 60], [31.1, 40], [31.6, 58]]) + 26 * Math.sin(q * Math.PI * 2 + 1) * dance, b: 24 * Math.sin(q * Math.PI * 2) * dance + 6};
  const shot = freeze ? 1 : 0;
  const dX = lerp(1300, 540, sm(t, 22.7, 23.6)) + 50 * swap + 20 * sw;
  const hatPos = hatFly > 0 && hatFly < 1 ? {x: lerp(cX, dX - 158, hatFly) + 40 * Math.sin(hatFly * 3), y: lerp(cY - 340, 1290, hatFly) - 420 * hatFly * (1 - hatFly) * 1.6, r: 380 * hatFly} : null;
  const people = <><Shadow x={bX} y={1398} w={180} /><Shadow x={aX} y={1414} w={160} />
    {away < 0.99 && <BurroFront t={T} x={bX - 620 * away} y={1394} s={bs} dip={(0.35 + 0.5 * Math.abs(Math.sin(q * Math.PI))) * dance + 0.18 * Math.abs(Math.sin(bt(t) * Math.PI)) * (1 - breath) * (1 - dance) * (t < 29.4 ? 1 : 0)} sway={18 * sw} headR={7 * sw - 5 * breath} f={burF} eL={{a: -20 - 40 * dance - 20 * Math.sin(q * Math.PI * 2 + 0.6) * dance, b: -22 * Math.sin(q * Math.PI * 2 + 1.5) * dance}} eR={eR} bow legL={dance * Math.max(0, Math.sin(q * Math.PI))} legR={dance * Math.max(0, -Math.sin(q * Math.PI))} />}
    <Cat t={T} x={aX - 40 * lean} y={1412 - Math.abs(shake) * 0.8 - 26 * hop} s={as} abu hat={null} f={aF} handL={aL} handR={mix(mix({x: 78, y: -86}, {x: 36, y: -128}, laugh * (1 - dance)), {x: -120, y: -150}, swap)} head={{r: -8 * lean + 9 * laugh * Math.sin(t * 9) * (freeze ? 0.4 : 1) - 10 * laugh, y: shake * 0.6}} r={-4 * lean} seed={6} />
    <Shadow x={cX} y={1402} w={130 - 50 * (hop + jump)} /></>;
  const dog = <><Shadow x={dX} y={1516} w={210} o={0.45} /><Dog t={T} x={dX + 10} y={1516 - 34 * Math.abs(Math.sin(q * Math.PI + 1)) * dance} s={0.98} flip S={t < 23.6 ? 26 : 0} ph={t < 23.6 ? -dX / 90 : 0} f={faces(t, [[22.2, FX.smile], [29.6, FX.hold], [enter + 0.1, FX.wow], [enter + 0.6, {...FX.dead, smile: -0.4}], [31.4, {...FX.happy, mouth: 0.9}]])} hat={dogHat ? {down: 0.92 + 0.12 * wob(t, enter + 0.54, 4, 6), px: 26 * Math.sin(q * Math.PI * 2 - 1) * dance, tilt: 5 * sw} : null} wag={Math.sin(T * 15) * (1 - breath)} ear={16 * Math.sin(q * Math.PI * 2) * dance} headR={-6 * sw} headY={-6 * breath} r={-3 * sw} /></>;
  const cat = <Cat t={T} x={cX} y={cY + 84 * duck} s={cs} sy={1 - 0.3 * duck - 0.04 * breath} sx={1 + 0.12 * duck} r={-6 * sw + 10 * jump} f={catF} hat={catHat} wet={t > 23.4 && t < 26.8 ? 0.02 + 0.98 * sm(t, 24.85, 25.4) - 0.6 * bell(t, 25.5, 25.75, 0.1) : 0} head={{r: 8 * sw + 4 * wetK * Math.sin(t * 22) - 5 * lean}} handL={mix(mix(mix({x: -78, y: -86}, {x: -172, y: -196}, push), armsUp.L, dance), jL, jump)} handR={mix(mix(mix({x: 78, y: -86}, {x: -150, y: -132}, push), armsUp.R, dance), jR, jump)} footL={mix({x: -40 + 10 * wk * Math.sin(q * 6.28), y: -26 * Math.max(0, sw)}, {x: -104, y: -44}, jump)} footR={mix({x: 40, y: -26 * Math.max(0, -sw)}, {x: 104, y: -58}, jump)} tail={0.7 * Math.sin(q * Math.PI * 2) * Math.max(dance, 0.2)} bell={18 * sw} />;
  // big noses at 24 mm
  const nosy = nose.map((k, i) => k > 0.001 && <g key={i} transform={i ? `translate(${lerp(1500, 905, k)} 1010) rotate(${-16 + 3 * Math.sin(t * 9)}) scale(-3.0 3.0)` : `translate(${lerp(-420, 165, k)} 880) rotate(${16 + 3 * Math.sin(t * 9)}) scale(3.0)`}><WideHead t={t} up={i ? 0.5 : 0} /></g>);
  const timer = (t - 29.3) / (enter + 0.72 - 29.3);
  const fw = freeze ? 0 : 390;
  return <g><PosePlace t={t} z={kf(t, [[22.25, 1.06], [23.6, 1], [29.4, 1], [30.2, 1.03], [31.3, 1]])}>{people}{cat}{(fixing > 0.02 || wetK > 0.02) && <Cat t={T} x={aX - 40 * lean} y={1412} s={as} abu hat={null} handL={aL} handR={{x: 78, y: -86}} r={-4 * lean} seed={6} onlyArms />}{dog}{hatPos && <g transform={`translate(${hatPos.x} ${hatPos.y}) rotate(${hatPos.r})`}><Hat w={lerp(1.14, 0.7, hatFly)} /></g>}
    {/* re-centring: the head comes back over the kitten, between two paws */}
  </PosePlace>{nosy}
    {t > enter - 0.3 && t < enter + 0.75 && <Ear x={kf(t, [[enter - 0.3, -1750], [enter + 0.06, -420]])} y={kf(t, [[enter + 0.12, 860], [enter + 0.7, 300]])} L={1420} w={165} a={kf(t, [[enter - 0.3, 78], [enter + 0.1, 92], [enter + 0.7, 0]])} b={16 * Math.sin((t - enter) * 14)} bow bs={0.8} o={12} />}
    <Snow t={t} n={14} /><Finder t={t} o={1 - shot} fx={kf(t, [[26.95, cX], [27.2, 250], [27.85, 250], [28.1, 850], [28.75, 850], [29, 540]])} fy={kf(t, [[27.1, 1090], [27.35, 900], [28.75, 1010], [29, 1090]])} fw={fw} lock={t > 29 ? 1 : 0.6} timer={t > 29.3 && t < enter + 0.7 ? timer : t > 31.4 && t < SNAP ? (t - 31.4) / (SNAP - 31.4) : undefined} /></g>;
};
const freezeJump = (t: number) => sm(t, SNAP - 0.24, SNAP - 0.02);
/** Donkey nose at 24 mm: the muzzle swells, the eyes recede. */
const WideHead: React.FC<{t: number; up?: number}> = ({t, up = 0}) => <WH t={t} up={up} />;
const WH: React.FC<{t: number; up: number}> = ({t, up}) => { const g = 0.04 * Math.sin(bt(t) * Math.PI * 2); return <g strokeLinejoin="round"><Ear x={-46} y={-66} a={-30 + 14 * Math.sin(t * 8)} b={-20} L={190} w={36} /><Ear x={46} y={-66} a={30 + 14 * Math.sin(t * 8 + 1)} b={20} L={190} w={36} bow={up > 0} /><path d="M -78 -30 C -84 -90 -46 -104 0 -104 C 46 -104 84 -90 78 -30 C 92 30 100 60 90 110 H -90 C -100 60 -92 30 -78 -30 Z" fill={C.grey} stroke={INK} strokeWidth={6} /><path d="M -28 -98 Q -30 -134 -4 -130 Q 24 -138 26 -96 Q 14 -66 0 -56 Q -20 -70 -28 -98 Z" fill="#3E3358" stroke={INK} strokeWidth={6} />{[-1, 1].map((q) => <g key={q}><circle cx={q * 36} cy={-24} r={21} fill="#231A3A" stroke={INK} strokeWidth={5} /><circle cx={q * 36 - 6} cy={-32} r={7} fill="#fff" /><circle cx={q * 36 + 6} cy={-16} r={3.5} fill="#fff" /><path d={`M ${q * 36 - 16} ${-60 - 6 * Math.sin(t * 9)} q 16 -9 32 0`} stroke="#3E3358" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}<g transform={`translate(0 86) scale(${1.42 + g} ${1.42 - g})`}><path d="M 0 -58 C 66 -58 96 -26 94 14 C 92 62 48 78 0 78 C -48 78 -92 62 -94 14 C -96 -26 -66 -58 0 -58 Z" fill="#F3E9EE" stroke={INK} strokeWidth={5} /><path d="M -74 -14 Q -60 -42 -28 -48" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />{[-1, 1].map((q) => <ellipse key={q} cx={q * 34} cy={-10} rx={16 + 3 * Math.sin(t * 13)} ry={19} fill="#6E5A78" stroke={INK} strokeWidth={4} />)}<path d="M -46 28 Q 0 42 46 28 Q 40 66 0 66 Q -40 66 -46 28 Z" fill="#7A1F3D" stroke={INK} strokeWidth={5} /><path d="M -26 34 Q 0 40 26 34 L 22 50 H -22 Z M 0 37 V 50" fill="#fff" stroke={INK} strokeWidth={3.5} /></g></g>; };
export const SNAP_AT = SNAP;
export {BEAT, House, gait, face, mixc, DW, CX0};
