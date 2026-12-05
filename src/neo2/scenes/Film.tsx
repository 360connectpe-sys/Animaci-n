import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Camera, Defs} from '../../por-esos-ojos/core/camera';
import {clamp, ease, kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {EX, Ex, Light, Person, Pose, headWorld, handWorld, look, mix, mixPose, pose, toBody, walkCycle} from '../rig/Person';
import {BedTop, Bedroom, Station} from '../env/rooms';
import {DawnPark, ParkGolden, Street, rainLayers} from '../env/outdoors';
import {Rain, Silhouette, mixC, proj} from '../env/kit';
import {ChatCloseUp} from './Chat';
import {Subtitles} from './Subtitles';
import {DURATION, FPS} from '../../neo/core/timeline';

type Cam = {x: number; y: number; zoom: number};
const camKf = (t: number, keys: [number, Cam][]): Cam => ({
  x: kf(t, keys.map(([k, c]) => [k, c.x])),
  y: kf(t, keys.map(([k, c]) => [k, c.y])),
  zoom: kf(t, keys.map(([k, c]) => [k, c.zoom])),
});
const C = (x: number, y: number, zoom: number): Cam => ({x, y, zoom});

const Shot: React.FC<{cam: Cam; children: React.ReactNode; grade?: string; gradeAmt?: number; over?: React.ReactNode}> = ({cam, children, grade, gradeAmt = 0, over}) => (
  <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Camera cam={cam}>
      <Defs />
      <defs>
        <filter id="n2-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={6} />
        </filter>
        <filter id="n2-blurL" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={16} />
        </filter>
      </defs>
      {children}
    </Camera>
    {grade && gradeAmt > 0 && <AbsoluteFill style={{background: grade, opacity: gradeAmt, mixBlendMode: 'soft-light'}} />}
    {over}
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect width={1080} height={1920} fill="url(#vignette)" />
    </svg>
  </AbsoluteFill>
);

const L_MOON: Light = {key: '#a9bdf0', side: 1, amt: 0.22, shade: '#0b0d1c', shadeAmt: 0.5};
const L_GOLD: Light = {key: '#ffc27a', side: 1, amt: 0.35, shade: '#5a2a3a', shadeAmt: 0.3};
const L_COLD: Light = {key: '#9fb4ff', side: -1, amt: 0.25, shade: '#0b0d1c', shadeAmt: 0.5};
const L_DAWN: Light = {key: '#ffd0a6', side: 1, amt: 0.3, shade: '#2b3358', shadeAmt: 0.35};
const lightMix = (a: Light, b: Light, k: number): Light => ({key: mixC(a.key, b.key, k), side: k < 0.5 ? a.side : b.side, amt: lerp(a.amt, b.amt, k), shade: mixC(a.shade, b.shade, k), shadeAmt: lerp(a.shadeAmt, b.shadeAmt, k)});

/** Breath, idle sway, shoulders: keeps every held pose alive. */
const alive = (t: number, seed: number, amt = 1): Partial<Pose> => ({breath: Math.sin(t * 1.5 + seed) * amt, tilt: 1.2 * Math.sin(t * 0.6 + seed) * amt});

/* ================================================================== 1. EXTRAÑAR A ALGUIEN 0–9.6 */
const S1X = 450;
const S1Y = 1700;
const s1pose = (t: number) => {
  const raise = ease(prog(t, 1.4, 2.6));
  return pose({seated: true, seatH: 170, ...alive(t, 0), nod: 6, tilt: 3 + Math.sin(t * 0.6) * 1.2, handL: {x: lerp(-56, -54, raise), y: lerp(-150, -268, raise), bend: 'out'}, handR: {x: lerp(56, 54, raise), y: lerp(-150, -268, raise), bend: 'out'}});
};
const s1photo = (t: number) => {
  const p = s1pose(t);
  const a = handWorld(S1X, S1Y, 1, p, -1);
  const b = handWorld(S1X, S1Y, 1, p, 1);
  return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
};
const s1cam = (t: number): Cam => {
  const head = headWorld(S1X, S1Y, 1, s1pose(t));
  const ph = s1photo(t);
  return camKf(t, [
    [0, C(head.x, head.y + 10, 4.6)],
    [0.7, C(head.x, head.y + 14, 4.4)],
    [3.4, C(S1X + 10, 1330, 1.9)],
    [6.0, C(520, 1240, 1.12)],
    [7.3, C(510, 1250, 1.14)],
    [9.6, C(ph.x, ph.y, 4.6)],
    [10.3, C(ph.x, ph.y, 6.5)],
  ]);
};
/** Screen rect of the photo (for the photo → memory transition). */
export const s1PhotoRect = (t: number) => {
  const cam = s1cam(t);
  const ph = s1photo(t);
  const cx = (ph.x - cam.x) * cam.zoom + 540;
  const cy = (ph.y - cam.y) * cam.zoom + 960;
  return {x: cx - 58 * cam.zoom, y: cy - 44 * cam.zoom, w: 116 * cam.zoom, h: 88 * cam.zoom};
};

const PhotoOfUs: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <clipPath id="ph-in">
        <rect x={-50} y={-36} width={100} height={72} />
      </clipPath>
      <linearGradient id="ph-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9a6f88" />
        <stop offset="1" stopColor="#f6d29a" />
      </linearGradient>
    </defs>
    <rect x={-58} y={-44} width={116} height={88} fill="#f3ead8" stroke="#141522" strokeWidth={3} />
    <g clipPath="url(#ph-in)">
      <rect x={-50} y={-36} width={100} height={72} fill="url(#ph-sky)" />
      <rect x={-50} y={8} width={100} height={30} fill="#8a8a50" />
      <path d="M -12 36 L -4 8 L 4 8 L 12 36 Z" fill="#e8c79a" />
      <circle cx={-34} cy={-6} r={16} fill="#4f6a3a" />
      <circle cx={36} cy={-4} r={18} fill="#4f6a3a" />
      <Person who="him" x={-12} y={34} s={0.088} p={pose({handR: {x: 66, y: -236, bend: 'down'}})} e={EX.joy} t={0} uid="ph1" shadow={false} />
      <Person who="her" x={12} y={34} s={0.088} p={pose({handL: {x: -66, y: -236, bend: 'down'}})} e={EX.joy} t={0} uid="ph2" shadow={false} />
    </g>
    <rect x={-58} y={-44} width={116} height={88} fill="#fff" opacity={0.06 + 0.03 * Math.sin(t * 2)} />
  </g>
);

const S1: React.FC<{t: number}> = ({t}) => {
  const p = s1pose(t);
  const ph = s1photo(t);
  const cam = s1cam(t);
  const e = mix(mix(look({...EX.nostalgia, curve: -0.05}, 0, 0.8), look(EX.sad, 0, 0.7), prog(t, 2.6, 4.2)), look(EX.lonely, 0, 0.7), prog(t, 6.5, 8.5));
  const reveal = prog(t, 6.05, 7.0);
  return (
    <Shot
      cam={cam}
      grade="#3a4a8a"
      gradeAmt={0.25}
      over={
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <g style={{clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`}} opacity={1 - prog(t, 7.9, 8.4)}>
            <text x={540} y={330} textAnchor="middle" fontFamily="Inter Display, Inter, Arial" fontWeight={800} fontSize={124} letterSpacing={10} fill="#F1D5B5" style={{filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.55))'}}>
              NEO RONEO
            </text>
          </g>
          <line x1={540 - 280 * reveal} y1={370} x2={540 + 280 * reveal} y2={370} stroke="#D5A38B" strokeWidth={3} opacity={1 - prog(t, 7.9, 8.4)} />
          <text x={540} y={420} textAnchor="middle" fontFamily="Inter, Arial" fontWeight={600} fontSize={30} letterSpacing={8} fill="#D5A38B" opacity={prog(t, 6.6, 7.4) * (1 - prog(t, 7.9, 8.4))}>
            RUSOWSKY · LATIN MAFIA
          </text>
        </svg>
      }
    >
      <Bedroom t={t} />
      <Person who="him" x={S1X} y={S1Y} p={p} e={e} t={t} uid="s1" blinkSeed={3} light={L_MOON} skip={['armL', 'armR']} />
      <g transform={`translate(${ph.x} ${ph.y}) rotate(${-4 + Math.sin(t * 0.8) * 1.5})`} opacity={prog(t, 1.3, 1.9)}>
        <PhotoOfUs t={t} />
      </g>
      <Person who="him" x={S1X} y={S1Y} p={p} e={e} t={t} uid="s1a" light={L_MOON} only="armL" />
      <Person who="him" x={S1X} y={S1Y} p={p} e={e} t={t} uid="s1b" light={L_MOON} only="armR" />
    </Shot>
  );
};

/* ================================================================== 2. CUANDO ERA TU TODO 9.6–15.6 */
const S2: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const walkAmt = 1 - prog(lt, 2.4, 3.1);
  const ph = lt * 2 * Math.PI * 0.85;
  const zc = -0.42 * Math.min(lt, 2.4) - 0.42 * 0.35 * (1 - walkAmt);
  const hx = 430;
  const sx = 650;
  const Y = 1760;
  const lean = ease(prog(lt, 3.3, 4.2));
  const W = walkCycle(ph, walkAmt);
  const Ws = walkCycle(ph + Math.PI * 0.15, walkAmt);
  const mid = {x: (hx + sx) / 2, y: Y - 236 + 6 * Math.sin(ph) * walkAmt};
  const heBase = pose({...W, ...alive(t, 1, 1 - walkAmt), tilt: (W.tilt ?? 0) + lerp(0, 6, lean), headX: lerp(0, 4, lean)});
  const sheBase = pose({...Ws, ...alive(t, 2, 1 - walkAmt), tilt: (Ws.tilt ?? 0) + lerp(0, -9, lean), headX: lerp(0, -6, lean), lean: lerp(Ws.lean ?? 0, -2.5, lean), nod: lerp(0, 6, lean)});
  const he: Pose = {...heBase, handR: {...toBody(hx, Y, 1, heBase, mid.x, mid.y), bend: 'down'}};
  const she: Pose = {...sheBase, handL: {...toBody(sx, Y, 1, sheBase, mid.x, mid.y), bend: 'down'}};
  const glanceH = prog(lt, 0.7, 1.0) * (1 - prog(lt, 1.8, 2.1)) + prog(lt, 3.0, 3.4);
  const glanceS = prog(lt, 1.1, 1.4) * (1 - prog(lt, 2.4, 2.7));
  const eh = mix(look(EX.joy, lerp(0, 0.85, glanceH), lerp(0, 0.1, glanceH)), look(EX.tender, 0.6, 0.2), prog(lt, 3.3, 4.2));
  const es = mix(look(EX.joy, lerp(0.1, -0.85, glanceS), 0), {...EX.tender, open: 0.35, lookX: -0.3, lookY: 0.3}, prog(lt, 3.3, 4.2));
  const cam = camKf(lt, [
    [0, C(540, 1400, 1.0)],
    [2.4, C(540, 1380, 1.12)],
    [3.3, C(540, 1330, 1.25)],
    [4.4, C(530, 1260, 1.95)],
    [5.0, C(530, 1290, 2.0)],
    [5.9, C(mid.x, mid.y, 3.0)],
  ]);
  return (
    <Shot cam={cam} grade="#ffb070" gradeAmt={0.22 - 0.12 * prog(lt, 5.0, 6.0)}>
      <ParkGolden t={t} zc={zc} />
      <Person who="him" x={hx} y={Y} p={he} e={eh} t={t} uid="s2h" blinkSeed={5} light={L_GOLD} />
      <Person who="her" x={sx} y={Y} p={she} e={es} t={t} uid="s2s" blinkSeed={8} light={L_GOLD} />
    </Shot>
  );
};

/* ================================================================== 3. LA ÚLTIMA DESPEDIDA 15.6–20.8 */
const S3: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const Y = 1700;
  const hx = 430;
  const away = prog(lt, 2.8, 4.4);
  const sx = lerp(650, 1180, away);
  const stepping = away > 0.001 && away < 0.999;
  const sep = ease(prog(lt, 1.9, 2.7));
  const mid = {x: 540, y: Y - 236};
  const heBase = pose({...alive(t, 3), shrug: 0.25 * prog(lt, 1.0, 2.0)});
  const sheBase = pose({...alive(t, 4), ...(stepping ? walkCycle(lt * 2 * Math.PI * 0.95, 0.8) : {}), nod: 4});
  const herHand = {x: lerp(mid.x + 6, mid.x + 90, sep), y: lerp(mid.y, mid.y + 20, sep)};
  const hisHand = {x: lerp(mid.x - 6, mid.x + 26 - 40 * prog(lt, 3.6, 4.6), sep), y: lerp(mid.y, mid.y - 6 + 30 * prog(lt, 3.6, 4.6), sep)};
  const he: Pose = {...heBase, handR: {...toBody(hx, Y, 1, heBase, hisHand.x, hisHand.y), bend: 'down'}};
  const she: Pose = sep < 0.99 ? {...sheBase, handL: {...toBody(sx, Y, 1, sheBase, herHand.x + (sx - 650), herHand.y), bend: 'down'}} : sheBase;
  const eh = mix(look(EX.sad, 0.55, 0.25), look(EX.vulnerable, 0.85, 0.15), prog(lt, 2.8, 4.0));
  const es = mix(look(EX.sad, -0.4, 0.55), look(EX.sad, -0.9, 0.1), prog(lt, 1.2, 2.0));
  const warm = 1 - prog(lt, 2.0, 4.2);
  const trainX = -Math.pow(Math.max(0, lt - 4.3), 2) * 900;
  const cam = camKf(lt, [
    [0, C(540, Y - 236, 3.0)],
    [0.5, C(540, Y - 236, 2.8)],
    [1.6, C(540, 1330, 1.2)],
    [1.9, C(540, Y - 232, 2.4)],
    [2.7, C(560, Y - 226, 2.5)],
    [3.3, C(480, 1300, 1.25)],
    [5.2, C(450, 1240, 1.6)],
  ]);
  // passers-by crossing in front of the camera, hiding her as she leaves
  const pass = [0, 1, 2].map((i) => ({x: 1500 - (lt - 3.1 - i * 0.3) * 900, s: 1.05 + i * 0.08}));
  const hide = 1 - prog(lt, 3.75, 3.85);
  return (
    <Shot cam={cam} grade={mixC('#2b3a7a', '#ffb070', warm * 0.6)} gradeAmt={0.3} over={<AbsoluteFill style={{background: '#000', opacity: prog(lt, 4.8, 5.2)}} />}>
      <Station t={t} warm={warm} trainX={trainX} doorOpen={1 - prog(lt, 4.0, 4.3)} />
      <Person who="him" x={hx} y={Y} p={he} e={eh} t={t} uid="s3h" blinkSeed={6} light={lightMix(L_GOLD, L_COLD, 1 - warm)} />
      <g opacity={hide}>
        <Person who="her" x={sx} y={Y} p={she} e={es} t={t} uid="s3s" blinkSeed={9} light={lightMix(L_GOLD, L_COLD, 1 - warm)} />
      </g>
      <g filter="url(#n2-blurL)">
        {pass.map((p, i) => (p.x > -300 && p.x < 1500 ? <Silhouette key={i} x={p.x} y={2050} s={p.s} color={['#11131f', '#171a2a', '#0e1019'][i]} t={t} seed={i} umbrella={i === 1 ? '#232742' : undefined} /> : null))}
      </g>
      {rainLayers(t)}
    </Shot>
  );
};

/* ================================================================== 4. EL MENSAJE 20.8–27.0 */
const S4: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const X = 540;
  const Y = 1114;
  const glow = prog(lt, 0.15, 0.8) * (1 - prog(lt, 5.2, 6.0));
  const lower = prog(lt, 5.0, 5.8);
  const p = pose({...alive(t, 5), handL: {x: -32, y: lerp(-366, -300, lower), bend: 'out'}, handR: {x: 32, y: lerp(-366, -300, lower), bend: 'out'}, shrug: 0.15});
  const e = mix(mix(look(EX.lonely, 0, 0.85), look(EX.doubt, 0.15, 0.85), prog(lt, 1.0, 1.6)), mix(look(EX.vulnerable, 0, 0.4), EX.closed, prog(lt, 5.7, 6.1)), prog(lt, 4.1, 4.7));
  const phone = handWorld(X, Y, 1, p, 1);
  const chatIn = prog(lt, 1.05, 1.45);
  const chatOut = prog(lt, 4.2, 4.55);
  const chat = chatIn * (1 - chatOut);
  const cam = camKf(lt, [
    [0, C(540, 820, 1.25)],
    [1.2, C(540, 760, 1.7)],
    [4.4, C(540, 640, 2.9)],
    [6.2, C(540, 600, 3.5)],
  ]);
  const head = headWorld(X, Y, 1, p);
  return (
    <AbsoluteFill>
      <Shot cam={cam} grade="#1a2450" gradeAmt={0.35} over={<AbsoluteFill style={{background: '#000', opacity: Math.max(1 - prog(lt, 0, 0.5), prog(lt, 5.85, 6.2))}} />}>
        <BedTop t={t} moon={0.6 + 0.4 * (1 - glow)} />
        <Person who="him" x={X} y={Y} p={p} e={e} t={t} uid="s4" blinkSeed={7} light={L_MOON} noLegs shadow={false} skip={['armL', 'armR']} />
        {/* blanket over the lower body (top view) */}
        <path d={`M 64 860 Q 300 ${840 + Math.sin(t * 1.4) * 4} 540 846 Q 780 ${840 + Math.sin(t * 1.4) * 4} 1016 860 L 1016 2260 L 64 2260 Z`} fill="#535779" stroke="#141522" strokeWidth={4} />
        <path d="M 64 880 Q 540 920 1016 880" stroke="#9385a6" strokeWidth={14} fill="none" opacity={0.8} />
        {[220, 360, 500, 640, 790].map((x, i) => (
          <path key={x} d={`M ${x} 940 Q ${x + (i % 2 ? 40 : -30)} 1400 ${x} 2100`} stroke={i % 2 ? '#3f4366' : '#6d70a0'} strokeWidth={i % 2 ? 9 : 5} fill="none" opacity={0.7} />
        ))}
        {/* phone (back) between the hands, lighting his face */}
        <g transform={`translate(${X} ${phone.y - 4})`}>
          <rect x={-44} y={-84} width={88} height={168} rx={14} fill="#1b1d28" stroke="#141522" strokeWidth={3} />
          <circle cx={-24} cy={-62} r={7} fill="#2c2f3c" />
          <rect x={-44} y={-90} width={88} height={6} fill="#cfe0ff" opacity={glow * 0.9} />
        </g>
        <Person who="him" x={X} y={Y} p={p} e={e} t={t} uid="s4a" light={L_MOON} only="armL" />
        <Person who="him" x={X} y={Y} p={p} e={e} t={t} uid="s4b" light={L_MOON} only="armR" />
        <circle cx={head.x} cy={head.y + 40} r={260} fill="url(#s4-glow)" opacity={glow} />
        <defs>
          <radialGradient id="s4-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#cfe0ff" stopOpacity={0.45} />
            <stop offset="1" stopColor="#cfe0ff" stopOpacity={0} />
          </radialGradient>
        </defs>
      </Shot>
      {chat > 0.001 && (
        <AbsoluteFill style={{opacity: Math.min(1, chat * 1.4), transform: `scale(${lerp(0.35, 1, ease(chatIn)) * lerp(1, 1.04, prog(lt, 1.4, 4.2))})`, transformOrigin: '540px 760px'}}>
          <ChatCloseUp t={t} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 5. UN AROMA FAMILIAR 27.0–34.7 */
const S5: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const X = 540;
  const Y = 1720;
  const walkAmt = 1 - prog(lt, 1.9, 2.4);
  const ph = lt * 2 * Math.PI * 0.8;
  const zc = -0.4 * Math.min(lt, 1.9) - 0.4 * 0.25 * (1 - walkAmt);
  // stranger: walks toward the camera faster, passes at his right and leaves the frame
  const zs = 2.7 - 1.05 * lt;
  const memIn = prog(lt, 3.95, 4.3);
  const memOut = prog(lt, 6.35, 6.42);
  const memory = memIn * (1 - memOut);
  const back = lt >= 6.4;
  const hugArm = back ? 1 - ease(prog(lt, 6.4, 7.1)) : prog(lt, 4.2, 4.7);
  const look5 = prog(lt, 1.9, 2.3);
  const eWalk = look(EX.lonely, 0, 0.35);
  let e: Ex = mix(eWalk, look({...EX.surprise, mouth: 0.08, width: 0.5}, 0.9, 0), look5);
  e = mix(e, look(EX.nostalgia, 0.6, -0.1), prog(lt, 2.6, 3.6));
  if (memory > 0.5) e = mix(EX.joy, look(EX.joy, 0.7, 0), prog(lt, 4.6, 5.0));
  if (back) e = mix(look({...EX.surprise, mouth: 0, curve: -0.1}, 0.8, 0), look(EX.sad, 0.5, 0.5), prog(lt, 6.8, 7.6));
  const base = pose({...walkCycle(ph, walkAmt), ...alive(t, 6, 1 - walkAmt), tilt: lerp(0, 4, look5)});
  const her = {x: 740, y: Y};
  const he: Pose = memory > 0.5 || (back && hugArm > 0.01)
    ? {...base, handR: {...toBody(X, Y, 1, base, lerp(her.x + 50, X + 130, back ? 1 - hugArm : 0), lerp(Y - 420, Y - 260, back ? 1 - hugArm : 0)), bend: 'up'}}
    : base;
  const sheP = pose({...alive(t, 7), tilt: -9, headX: -20, lean: -4});
  const she: Pose = {...sheP, handL: {...toBody(her.x, Y, 1, sheP, X - 30, Y - 330), bend: 'down'}};
  const cam = camKf(lt, [
    [0, C(540, 1300, 1.05)],
    [1.9, C(540, 1290, 1.1)],
    [2.4, C(560, 1260, 1.25)],
    [3.6, C(600, 1220, 1.7)],
    [6.4, C(600, 1220, 1.75)],
    [7.7, C(560, 1250, 1.45)],
  ]);
  const flash = Math.max(0, 1 - Math.abs(lt - 4.05) / 0.25) * 0.85;
  const vp = {x: 540, y: 1080};
  const sp = proj(vp, 230, 640, Math.max(0.3, zs));
  const strangerVis = zs > 0.5 && zs < 3.2 && memory < 0.5;
  const strangerFront = zs < 1;
  const stranger = strangerVis ? (
    <g filter={zs < 0.85 ? 'url(#n2-blur)' : undefined}>
      <Person who="stranger" x={sp.x} y={sp.y} s={1 / zs} p={pose({...walkCycle(lt * 2 * Math.PI * 1.05, 1)})} e={look(EX.neutral, -0.1, 0.1)} t={t} uid="s5x" blinkSeed={12} light={L_COLD} />
      <g transform={`translate(${sp.x} ${sp.y}) scale(${1 / zs})`}>
        <path d="M 60 -440 L 60 -760" stroke="#141522" strokeWidth={6} />
        <path d="M -150 -730 Q 60 -900 270 -730 Q 220 -748 165 -730 Q 112 -748 60 -730 Q 8 -748 -45 -730 Q -98 -748 -150 -730 Z" fill="#2a2440" stroke="#141522" strokeWidth={4} />
      </g>
    </g>
  ) : null;
  return (
    <AbsoluteFill>
      <Shot cam={cam} grade="#2b3a7a" gradeAmt={0.28} over={<AbsoluteFill style={{background: '#000', opacity: 1 - prog(lt, 0, 0.6)}} />}>
        <Street t={t} zc={zc} warm={prog(lt, 2.6, 3.9)} />
        {!strangerFront && stranger}
        <Person who="him" x={X} y={Y} p={he} e={e} t={t} uid="s5h" blinkSeed={10} light={lightMix(L_COLD, L_GOLD, prog(lt, 2.8, 3.9) * 0.6)} />
        {strangerFront && stranger}
        {rainLayers(t)}
      </Shot>
      {memory > 0 && (
        <AbsoluteFill style={{opacity: memory}}>
          <Shot cam={cam} grade="#ffb070" gradeAmt={0.25}>
            <ParkGolden t={t} />
            <Person who="her" x={her.x} y={Y} p={she} e={look(EX.joy, -0.6, 0)} t={t} uid="s5sa" light={L_GOLD} only="armL" />
            <Person who="him" x={X} y={Y} p={{...he, tilt: 6, headX: 8}} e={e} t={t} uid="s5m" blinkSeed={10} light={L_GOLD} skip={['armR']} />
            <Person who="him" x={X} y={Y} p={{...he, tilt: 6, headX: 8}} e={e} t={t} uid="s5ma" light={L_GOLD} only="armR" />
            <Person who="her" x={her.x} y={Y} p={she} e={look(EX.joy, -0.6, 0)} t={t} uid="s5s" blinkSeed={13} light={L_GOLD} skip={['armL']} />
          </Shot>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: '#ffe2b0', opacity: flash, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 6. DEJAR IR 34.7–47.4 */
const S6: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const Y = 1760;
  const hx = 380;
  const sx = 720;
  const reachS = ease(prog(lt, 0.7, 2.6));
  const reachH = ease(prog(lt, 1.0, 2.8));
  const gone = prog(lt, 2.8, 4.3);
  const lower = ease(prog(lt, 7.2, 8.3));
  const cold = prog(lt, 3.3, 6.8);
  const hy = Y - 330;
  const heBase = pose({...alive(t, 8), shrug: 0.1 * reachH});
  const sheBase = pose({...alive(t, 9)});
  const tremble = Math.sin(t * 9) * 1.4 * prog(lt, 4.5, 5.5) * (1 - lower);
  const hisTarget = {x: lerp(lerp(hx + 84, 524, reachH), hx + 84, lower), y: lerp(lerp(Y - 236, hy, reachH), Y - 236, lower) + tremble};
  const herTarget = {x: lerp(sx - 84, 580, reachS), y: lerp(Y - 236, hy - 4, reachS)};
  const he: Pose = {...heBase, nod: 12 * lower, handR: {...toBody(hx, Y, 1, heBase, hisTarget.x, hisTarget.y), bend: 'down'}};
  const she: Pose = {...sheBase, handL: {...toBody(sx, Y, 1, sheBase, herTarget.x, herTarget.y), bend: 'down'}};
  let eh = mix(look(EX.tender, 0.8, 0.1), look(EX.nostalgia, 0.7, 0.2), prog(lt, 1.6, 2.6));
  eh = mix(eh, look(EX.vulnerable, 0.75, 0.1), prog(lt, 3.0, 4.4));
  eh = mix(eh, look(EX.sad, 0.1, 0.9), lower);
  eh = mix(eh, look({...EX.vulnerable, wet: 0.9}, 0.05, 0.5), prog(lt, 8.9, 9.8));
  eh = mix(eh, look({...EX.vulnerable, wet: 0.9}, 0.75, 0.2), prog(lt, 11.1, 11.5));
  eh = mix(eh, EX.closed, prog(lt, 11.9, 12.5));
  const es = mix(look(EX.tender, -0.8, 0.1), look(EX.nostalgia, -0.7, 0.2), prog(lt, 1.6, 2.6));
  const cam = camKf(lt, [
    [0, C(550, 1290, 1.15)],
    [1.2, C(550, 1300, 1.25)],
    [2.3, C(551, hy, 3.1)],
    [3.9, C(551, hy, 3.3)],
    [5.4, C(470, 1290, 1.35)],
    [7.2, C(450, 1270, 1.45)],
    [8.9, C(420, 1240, 1.7)],
    [11.4, C(hx, Y - 546, 4.5)],
    [12.7, C(hx, Y - 546, 4.8)],
  ]);
  const motes = Array.from({length: 14}).map((_, i) => {
    const k = clamp((lt - 2.8 - i * 0.06) / 1.6);
    return {x: sx + ((i * 47) % 160) - 80 + Math.sin(i + t) * 10, y: Y - 120 - ((i * 83) % 420) - k * 260, o: Math.sin(k * Math.PI) * 0.8, r: 3 + (i % 3)};
  });
  return (
    <Shot cam={cam} grade={mixC('#ffb070', '#2b3a7a', cold)} gradeAmt={0.26} over={<AbsoluteFill style={{background: '#ffe9cc', opacity: prog(lt, 12.25, 12.7)}} />}>
      <ParkGolden t={t} cold={cold} />
      <Person who="him" x={hx} y={Y} p={he} e={eh} t={t} uid="s6h" blinkSeed={11} light={lightMix(L_GOLD, L_COLD, cold)} />
      <g opacity={1 - gone} style={{filter: `blur(${gone * 6}px)`}} transform={`translate(0 ${-gone * 18})`}>
        <Person who="her" x={sx} y={Y} p={she} e={es} t={t} uid="s6s" blinkSeed={14} light={L_GOLD} />
      </g>
      {motes.map((m, i) => (m.o > 0.01 ? <circle key={i} cx={m.x} cy={m.y} r={m.r} fill="#ffe2b0" opacity={m.o} /> : null))}
    </Shot>
  );
};

/* ================================================================== 7. LA NOSTALGIA 47.4–61.27 */
const S7: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const Y = 1760;
  const hx = 420;
  const sx = 660;
  const memIn = prog(lt, 2.3, 2.9);
  const memOut = prog(lt, 4.6, 5.2);
  const lean = ease(prog(lt, 3.0, 3.5)) * (1 - ease(prog(lt, 4.2, 4.6)));
  const inhale = prog(lt, 8.0, 9.0) * (1 - prog(lt, 9.0, 10.0));
  const sit = (o: Partial<Pose>) => pose({seated: true, seatH: 160, handL: {x: -44, y: -148, bend: 'out'}, handR: {x: 44, y: -148, bend: 'out'}, ...o});
  const he = sit({...alive(t, 12), shrug: 0.7 * inhale, breath: Math.sin(t * 1.3) + inhale * 2, tilt: lerp(1, 5, lean), headX: 4 * lean});
  const she = sit({...alive(t, 13), tilt: -12 * lean, headX: -28 * lean, lean: -5 * lean, nod: 6 * lean});
  let e = mix(look(EX.nostalgia, 0, 0.1), look(EX.nostalgia, 0.75, 0.2), prog(lt, 1.2, 1.7));
  e = mix(e, look(EX.tender, 0.7, 0.1), memIn * (1 - memOut));
  e = mix(e, look(EX.lonely, 0.6, 0.4), prog(lt, 5.0, 5.6) * (1 - prog(lt, 6.6, 7.4)));
  e = mix(e, look(EX.nostalgia, 0, -0.2), prog(lt, 6.6, 7.4));
  e = mix(e, {...EX.closed, curve: 0.05}, prog(lt, 8.0, 8.5) * (1 - prog(lt, 9.4, 9.9)));
  e = mix(e, look(EX.accept, 0, -0.15), prog(lt, 11.9, 13.0));
  const sun = prog(lt, 0, 13.8);
  const cam = camKf(lt, [
    [0, C(540, 1250, 0.95)],
    [2.0, C(530, 1270, 1.05)],
    [5.2, C(520, 1290, 1.15)],
    [8.0, C(440, 1310, 1.7)],
    [10.0, C(440, 1300, 1.75)],
    [13.87, C(540, 1180, 0.9)],
  ]);
  return (
    <Shot cam={cam} grade={mixC('#ffb070', '#ffd0a6', sun)} gradeAmt={0.18 + 0.12 * memIn * (1 - memOut)} over={<AbsoluteFill style={{background: '#ffe9cc', opacity: 1 - prog(lt, 0, 0.7)}} />}>
      <DawnPark t={t} sun={sun} />
      <ellipse cx={540} cy={1766} rx={330} ry={18} fill="#000" opacity={0.22} />
      <Person who="him" x={hx} y={Y} p={he} e={e} t={t} uid="s7h" blinkSeed={15} light={L_DAWN} />
      {memIn > 0 && memOut < 1 && (
        <g opacity={memIn * (1 - memOut)}>
          <Person who="her" x={sx} y={Y} p={she} e={look(EX.tender, -0.7, 0.1)} t={t} uid="s7s" blinkSeed={16} light={L_GOLD} />
        </g>
      )}
    </Shot>
  );
};

/* ================================================================== edit */
const SCN = [
  {from: 0, to: 9.6, C: (t: number) => <S1 t={t} />},
  {from: 9.6, to: 15.6, C: (t: number) => <S2 t={t} lt={t - 9.6} />},
  {from: 15.6, to: 20.8, C: (t: number) => <S3 t={t} lt={t - 15.6} />},
  {from: 20.8, to: 27.0, C: (t: number) => <S4 t={t} lt={t - 20.8} />},
  {from: 27.0, to: 34.7, C: (t: number) => <S5 t={t} lt={t - 27.0} />},
  {from: 34.7, to: 47.4, C: (t: number) => <S6 t={t} lt={t - 34.7} />},
  {from: 47.4, to: DURATION + 1, C: (t: number) => <S7 t={t} lt={t - 47.4} />},
];

export const NeoFilmV2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = Math.min(DURATION, frame / fps);
  const i = SCN.findIndex((s) => t < s.to);
  const cur = SCN[i < 0 ? SCN.length - 1 : i];
  // photo → memory: the park grows out of the photo in his hands (9.25–10.1)
  const photoT = t >= 9.25 && t < 10.1;
  // street → memory park: match dissolve on his figure (34.4–34.95)
  const dissolve = t >= 34.4 && t < 34.95;
  let body: React.ReactNode = cur.C(t);
  if (photoT) {
    const k = ease(clamp((t - 9.25) / 0.85));
    const r = s1PhotoRect(Math.min(t, 9.6));
    const L = lerp(r.x, 0, k);
    const T = lerp(r.y, 0, k);
    const Rr = lerp(1080 - r.x - r.w, 0, k);
    const B = lerp(1920 - r.y - r.h, 0, k);
    body = (
      <>
        <AbsoluteFill>{t < 9.6 ? <S1 t={t} /> : <S1 t={9.6} />}</AbsoluteFill>
        <AbsoluteFill style={{clipPath: `inset(${T}px ${Rr}px ${B}px ${L}px)`, opacity: clamp((t - 9.25) / 0.2)}}>
          <S2 t={t} lt={Math.max(0, t - 9.6)} />
        </AbsoluteFill>
      </>
    );
  } else if (dissolve) {
    const k = ease(clamp((t - 34.4) / 0.55));
    body = (
      <>
        <AbsoluteFill>
          <S5 t={t} lt={t - 27.0} />
        </AbsoluteFill>
        <AbsoluteFill style={{opacity: k}}>
          <S6 t={t} lt={Math.max(0, t - 34.7)} />
        </AbsoluteFill>
      </>
    );
  }
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {body}
      <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((frame * 37) % 200), top: -((frame * 53) % 200), width: 1280, height: 2120, opacity: 0.07, mixBlendMode: 'overlay'}} />
      <Subtitles t={t} />
      <Audio src={staticFile('neo2/mezcla.wav')} />
    </AbsoluteFill>
  );
};

export const NEO2_FRAMES = Math.ceil(DURATION * FPS);
