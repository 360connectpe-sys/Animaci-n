import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Camera, Defs, Layer} from '../core/camera';
import {blink, clamp, ease, kf, lerp, prog} from '../core/anim';
import {DURATION} from '../core/timeline';
import {EnvDefs, HumbleFront, HumbleRoom, LuxuryApartment, NightRoom, NightRoomFront, ParkFront, SunsetPark} from '../environments/Environments';
import {DressingRoom, LuxuryCar, MoreDefs, NightPath, Parking, Particles, Rooftop, RooftopRailing} from '../environments/More';
import {Character, EXPR, Expression, HER, HIM, POSE_SIT, POSE_STAND, Pose, mixExpr} from '../characters/Character';
import {EyesCloseUp} from '../characters/EyesCloseUp';
import {PAL} from '../core/theme';
import words from '../../../public/por-esos-ojos/narracion.words.json';

/** Optional authorised song: set to a file in public/ (e.g. 'por-esos-ojos/cancion.mp3') to mix it under the voice. */
export const MUSIC_FILE: string | null = null;

const W = words as {text: string; start: number; end: number}[];
const ELEGANT = {...HIM, outfit: 'elegant' as const};
const HUMBLE = {...HIM, beanie: true};

// --- rig geometry helpers (mirror Character.tsx constants) ---
const hipOf = (seated: boolean) => (seated ? -142 : -264);
const headOf = (x: number, y: number, s: number, seated: boolean) => ({x, y: y + s * (hipOf(seated) - 246 - 118 + 22)});
const handOf = (x: number, y: number, s: number, seated: boolean, a: [number, number], facing = 1) => {
  const R = Math.PI / 180;
  const sx = 80;
  const sy = hipOf(seated) - 246 + 44;
  const ex = sx + Math.sin(a[0] * R) * 92;
  const ey = sy + Math.cos(a[0] * R) * 92;
  const hx = ex + Math.sin((a[0] + a[1]) * R) * 86;
  const hy = ey + Math.cos((a[0] + a[1]) * R) * 86;
  return {x: x + facing * s * hx, y: y + s * hy, wx: x + facing * s * (ex + (hx - ex) * 0.78), wy: y + s * (ey + (hy - ey) * 0.78)};
};
/** Stick walk cycle. */
const walk = (p: number, amp = 1): Partial<Pose> => ({
  legF: [22 * Math.sin(p) * amp, -24 * Math.max(0, -Math.cos(p)) * amp],
  legB: [-22 * Math.sin(p) * amp, -24 * Math.max(0, Math.cos(p)) * amp],
  armF: [-16 * Math.sin(p) * amp + 4, 10],
  armB: [16 * Math.sin(p) * amp - 4, 10],
});
const withBlink = (e: Expression, t: number, off = 0): Expression => ({...e, open: e.open * (1 - blink(t, off))});

// --- subtitles: short chunks synced to word timings, keywords in warm yellow ---
const CHUNKS: [number, number][] = [
  [0, 3], [4, 9], [10, 16], [17, 22], [23, 28], [29, 34], [35, 38], [39, 43], [44, 47], [48, 49], [50, 53], [54, 58], [59, 65], [66, 70], [71, 76], [77, 80], [81, 86],
];
const KEYS = ['por', 'esos', 'ojos', 'fuerza', 'regida', 'nada', 'dinero', 'lujos', 'poder', 'vacío', 'debilidad', 'éxito', 'muerte', 'amor', 'vida', 'significado'];

const Subtitles: React.FC<{t: number}> = ({t}) => {
  const c = CHUNKS.find(([a, b]) => t >= W[a].start - 0.05 && t <= W[b].end + 0.25);
  if (!c) return null;
  const [a, b] = c;
  const appear = clamp((t - (W[a].start - 0.05)) / 0.12);
  return (
    <div style={{position: 'absolute', left: 80, right: 150, top: 1430, textAlign: 'center', fontFamily: 'Arial Black, Arial, Helvetica, sans-serif', fontWeight: 900, fontSize: 60, lineHeight: 1.18, opacity: appear, transform: `translateY(${(1 - appear) * 16}px)`}}>
      {W.slice(a, b + 1).map((w, i) => {
        const raw = (a + i === 0 ? '¿' : '') + w.text;
        const key = KEYS.some((k) => w.text.toLowerCase().replace(/[^a-záéíóúñ]/g, '').startsWith(k));
        const on = t >= w.start && t <= w.end + 0.1;
        return (
          <span key={i} style={{color: key ? '#F2C14E' : '#fff', WebkitTextStroke: '11px #000', paintOrder: 'stroke fill', display: 'inline-block', margin: '0 12px', transform: on ? 'scale(1.07)' : undefined}}>
            {raw}
          </span>
        );
      })}
    </div>
  );
};

/** Big cinematic text revealed word by word with a soft mask. */
const BigText: React.FC<{t: number; from: number; to: number; y: number; size?: number; color?: string}> = ({t, from, to, y, size = 76, color = PAL.warmWhite}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: size, lineHeight: 1.2, color, textShadow: '0 6px 26px rgba(0,0,0,0.8)'}}>
    {W.slice(from, to + 1).map((w, i) => {
      const p = clamp((t - W[from + i].start + 0.05) / 0.35);
      return (
        <span key={i} style={{display: 'inline-block', margin: '0 10px', opacity: p, clipPath: `inset(0 ${100 - p * 100}% 0 0)`, transform: `translateY(${(1 - p) * 12}px)`}}>
          {w.text}
        </span>
      );
    })}
  </div>
);

const Vignette: React.FC = () => <rect x={-1000} y={-1000} width={4000} height={4000} fill="url(#vignette)" />;

const AllDefs: React.FC = () => (
  <>
    <Defs />
    <EnvDefs />
    <MoreDefs />
  </>
);

// ---------------- scenes ----------------

const S1: React.FC<{t: number}> = ({t}) => {
  const pose: Pose = {...POSE_SIT, armF: [36, 100], armB: [25, 70], headTilt: kf(t, [[0, 10], [3.6, 4]]), headTurn: 0.35, breath: Math.sin(t * 1.6)};
  const phone = handOf(440, 1490, 1, true, pose.armF);
  const close = prog(t, 3.4, 4.5);
  const e = withBlink(mixExpr({...EXPR.neutral, lookX: 0.6, lookY: 0.7}, {...EXPR.nostalgic, open: 0.05}, close), t);
  const push = prog(t, 4.7, 5.6);
  const cam = {
    x: lerp(kf(t, [[0, 540], [4.6, 470]]), phone.x + 4, push),
    y: lerp(kf(t, [[0, 1120], [4.6, 960]]), phone.y - 30, push),
    zoom: kf(t, [[0, 0.88], [4.6, 1.55], [5.6, 9]]),
  };
  const hp = prog(t, 1.0, 2.2);
  return (
    <Camera cam={cam}>
      <AllDefs />
      <NightRoom t={t} />
      <Layer depth={1}>
        <Character uid="s1" look={HIM} x={440} y={1490} pose={pose} e={e} prop="phone" headphones={hp > 0.02} hpOffset={(1 - hp) * -90} />
      </Layer>
      <rect x={-400} y={-200} width={1900} height={2400} fill="#3b6dbf" opacity={0.1} style={{mixBlendMode: 'screen'}} />
      <NightRoomFront />
      <Vignette />
    </Camera>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const lt = t - 5.6;
  const count = Math.sin(lt * 7) * 4 * (1 - prog(t, 6.9, 7.3));
  const pose: Pose = {
    ...POSE_SIT,
    armF: [78 + count, 18],
    armB: [40, 55],
    lean: 12,
    headTilt: kf(t, [[5.6, 8], [6.9, 16], [7.6, 6]]),
    headTurn: kf(t, [[5.6, 0.4], [7.4, 0.4], [7.9, 0.75]]),
    breath: Math.sin(lt * 2) + 2.2 * Math.sin(Math.PI * prog(t, 6.6, 7.4)),
  };
  const e = withBlink(mixExpr(EXPR.worried, {...EXPR.worried, lookX: 0.9, lookY: -0.2, open: 0.8}, prog(t, 7.4, 7.9)), t, 0.4);
  const head = headOf(470, 1490, 1, true);
  const back = prog(t, 8.05, 8.6);
  const cam = {
    x: kf(t, [[5.6, 640], [6.8, 560], [7.9, head.x + 20], [8.05, head.x + 20], [8.6, 640]]),
    y: kf(t, [[5.6, 1214], [6.8, 1150], [7.9, head.y + 60], [8.05, head.y + 60], [8.6, 1212]]),
    zoom: kf(t, [[5.6, 2.8], [6.8, 1.7], [7.9, 1.6], [8.05, 1.6], [8.6, 3.4]]),
  };
  const spin = Math.abs(Math.cos(t * 22));
  return (
    <Camera cam={cam}>
      <AllDefs />
      <HumbleRoom t={t} />
      <Layer depth={1}>
        <rect x={380} y={1346} width={190} height={20} rx={6} fill="#6b4c33" />
        <rect x={392} y={1366} width={12} height={122} fill="#4b3424" />
        <rect x={546} y={1366} width={12} height={122} fill="#4b3424" />
        <Character uid="s2" look={HUMBLE} x={470} y={1490} pose={pose} e={e} prop="coin" />
        {back > 0 && <ellipse cx={640} cy={1204} rx={13 * spin + 1} ry={13} fill={PAL.gold} stroke={PAL.outline} strokeWidth={3} />}
      </Layer>
      <HumbleFront />
      <rect x={-400} y={-200} width={1900} height={2400} fill="#3b2a18" opacity={0.2} style={{mixBlendMode: 'multiply'}} />
      <Vignette />
    </Camera>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  if (t < 9.8) {
    // A: dressing room, the watch (match cut from the spinning coin), adjusting it
    const adj = Math.sin((t - 8.6) * 9) * 4 * (1 - prog(t, 9.3, 9.5));
    const reach = prog(t, 9.4, 9.8);
    const pose: Pose = {...POSE_STAND, armF: [lerp(80, 75, reach), lerp(70 + adj, 0, reach)], armB: [10, 70], headTilt: 10, headTurn: 0.2, breath: Math.sin(t * 2)};
    const w = handOf(440, 1500, 1, false, pose.armF);
    const cam = {x: kf(t, [[8.6, w.wx], [9.5, 470]]), y: kf(t, [[8.6, w.wy], [9.5, 1060]]), zoom: kf(t, [[8.6, 4.2], [9.5, 1.25]])};
    return (
      <Camera cam={cam}>
        <AllDefs />
        <DressingRoom t={t} />
        <Layer depth={1}>
          <Character uid="s3a" look={ELEGANT} x={440} y={1500} pose={pose} e={withBlink({...EXPR.neutral, lookY: 0.8, lookX: 0.6, smile: 0.25}, t)} />
        </Layer>
        <Vignette />
      </Camera>
    );
  }
  if (t < 11.0) {
    // B: parking, lateral travelling following the walk; the car slides into frame
    const x = kf(t, [[9.8, 180], [11.0, 560]]);
    const p = (Math.PI * (x - 180)) / 150;
    const pose: Pose = {...POSE_STAND, ...walk(p), headTurn: 0.4, breath: 0} as Pose;
    const cam = {x: x + 160, y: 1180, zoom: 1.15};
    return (
      <Camera cam={cam}>
        <AllDefs />
        <Parking t={t} />
        <Layer depth={1}>
          <LuxuryCar x={620} y={1450} scale={0.95} shine={(t - 9.8) / 1.2} />
          <Character uid="s3b" look={ELEGANT} x={x} y={1452 - 6 * Math.abs(Math.cos(p))} pose={pose} e={withBlink({...EXPR.neutral, smile: 0.35, brow: 0.1}, t)} />
        </Layer>
        <rect x={-1000} y={-200} width={4000} height={2400} fill={PAL.amber} opacity={0.08} style={{mixBlendMode: 'screen'}} />
        <Vignette />
      </Camera>
    );
  }
  // C: apartment by the window, low angle, apparently triumphant
  const cam = {x: 360, y: kf(t, [[11.0, 1400], [12.2, 1320]]), zoom: kf(t, [[11.0, 1.15], [12.2, 1.3]])};
  return (
    <Camera cam={cam}>
      <AllDefs />
      <LuxuryApartment t={t} warmth={1} />
      <Layer depth={1}>
        <Character uid="s3c" look={ELEGANT} x={250} y={1600} scale={1.05} pose={{...POSE_STAND, armF: [8, 4], armB: [-8, -4], headTilt: -4, breath: Math.sin(t * 1.5)}} e={withBlink({...EXPR.neutral, smile: 0.45, brow: 0.2}, t)} />
      </Layer>
      <rect x={-400} y={-200} width={1900} height={2400} fill={PAL.amber} opacity={0.12} style={{mixBlendMode: 'screen'}} />
      <Vignette />
    </Camera>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const warmth = 1 - prog(t, 12.2, 14.2);
  const raise = prog(t, 14.2, 14.8) * (1 - prog(t, 15.4, 16.0));
  const pose: Pose = {...POSE_SIT, armF: [lerp(14, 62, raise), lerp(10, 100, raise)], armB: [10, 8], lean: lerp(12, 20, prog(t, 15.4, 16.4)), headTilt: lerp(8, 16, prog(t, 14.4, 16.0)), headTurn: 0.1, breath: Math.sin(t * 1.3) + 1.5 * Math.sin(Math.PI * prog(t, 15.8, 16.8))};
  const e = withBlink(mixExpr({...EXPR.neutral, smile: 0.35}, {...EXPR.empty, lookX: raise > 0.5 ? 0.6 : 0, lookY: raise > 0.5 ? 0.5 : 0.7}, prog(t, 12.6, 14.6)), t, 0.2);
  const head = headOf(470, 1400, 0.8, true);
  const cam = {
    x: kf(t, [[12.2, 470], [15.9, 540], [16.3, 540], [17.9, head.x]]),
    y: kf(t, [[12.2, 1060], [15.9, 1120], [16.3, 1120], [17.9, head.y - 4]]),
    zoom: kf(t, [[12.2, 1.6], [15.9, 0.9], [16.3, 0.9], [17.9, 6.5]]),
  };
  return (
    <Camera cam={cam}>
      <AllDefs />
      <LuxuryApartment t={t} warmth={warmth} />
      <Layer depth={1}>
        <Character uid="s4" look={ELEGANT} x={470} y={1400} scale={0.8} pose={pose} e={e} />
      </Layer>
      <Vignette />
    </Camera>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  if (t >= 23.6) {
    // extreme close-up of her eyes; the light in them grows until it fills the frame
    const glow = kf(t, [[23.6, 0.35], [25.4, 0.6], [26.4, 1]]);
    const z = kf(t, [[23.6, 1.0], [26.4, 1.25]]);
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
          <AllDefs />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#sunsetSky)" />
          <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
            <ellipse cx={540} cy={1180} rx={980} ry={760} fill="#f7e3cf" stroke="#11131c" strokeWidth={18} />
            <ellipse cx={130} cy={1420} rx={160} ry={70} fill="#f29b92" opacity={0.3} />
            <ellipse cx={950} cy={1420} rx={160} ry={70} fill="#f29b92" opacity={0.3} />
            <path d="M -80 640 Q 200 430 540 470 Q 880 430 1160 660 L 1160 300 L -80 300 Z" fill="#1e1614" stroke="#11131c" strokeWidth={14} />
            <g transform={`translate(${540 + Math.sin(t * 0.7) * 6} 1060) scale(1.45)`}>
              <EyesCloseUp open={1 - blink(t, 0.9)} glow={glow} lookX={0.1} />
            </g>
          </g>
          <rect x={0} y={0} width={1080} height={1920} fill="#fff1d2" opacity={prog(t, 25.7, 26.4)} />
          <Vignette />
        </svg>
      </AbsoluteFill>
    );
  }
  const turn = prog(t, 18.3, 19.2);
  const smileHer = prog(t, 19.0, 19.9);
  const smileHim = prog(t, 19.5, 20.4);
  const her = headOf(740, 1480, 1, true);
  const wind = Math.sin(t * 1.4) * 2;
  const ots = prog(t, 21.4, 22.4);
  const cam = {
    x: lerp(kf(t, [[17.9, 500], [21.4, 600]]), her.x - 40, ots),
    y: lerp(1140, her.y + 10, ots),
    zoom: lerp(kf(t, [[17.9, 1.05], [21.4, 1.2]]), kf(t, [[22.4, 2.0], [23.6, 3.2]]), ots),
  };
  return (
    <Camera cam={cam}>
      <AllDefs />
      <SunsetPark t={t} />
      <Layer depth={1}>
        <Character uid="s5m" look={HIM} x={330} y={1480} pose={{...POSE_SIT, armF: [30, 60], headTurn: 0.5, headTilt: -2, breath: Math.sin(t * 1.4)}} e={withBlink(mixExpr({...EXPR.neutral, lookX: 0.7}, {...EXPR.inLove, grin: 0}, smileHim * 0.7), t, 0.5)} />
        <Character uid="s5f" look={HER} x={740} y={1480} facing={-1} pose={{...POSE_SIT, armF: [28, 64], headTurn: lerp(-0.3, 0.55, turn), headTilt: -3 + wind, breath: Math.sin(t * 1.5 + 1)}} e={withBlink(mixExpr({...EXPR.neutral, lookX: lerp(-0.6, 0.6, turn)}, {...EXPR.happy, grin: 0.4}, smileHer), t, 1.1)} />
      </Layer>
      <rect x={-400} y={-200} width={1900} height={2400} fill={PAL.amber} opacity={0.15} style={{mixBlendMode: 'screen'}} />
      <ParkFront />
      <Vignette />
    </Camera>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const herX = kf(t, [[26.4, 330], [33.0, 740]]);
  const hp = (Math.PI * (herX - 330)) / 170;
  const himX = kf(t, [[26.4, -140], [29.0, 130]]);
  const dissolve = prog(t, 29.0, 30.8);
  const spread = prog(t, 30.0, 32.6);
  const reach = prog(t, 27.8, 28.6);
  const himPose: Pose = {...POSE_STAND, ...walk(((himX + 140) / 140) * Math.PI, 1 - reach), armF: [lerp(4, 74, reach), lerp(10, 6, reach)], headTurn: 0.4} as Pose;
  const hand = handOf(himX, 1470, 0.9, false, himPose.armF);
  const handPush = prog(t, 29.4, 30.2) * (1 - prog(t, 31.2, 31.8));
  const cam = {
    x: lerp(herX - 60, hand.x, handPush),
    y: lerp(1150, hand.y, handPush),
    zoom: lerp(kf(t, [[26.4, 1.0], [29.0, 1.15], [33.0, 1.35]]), 2.3, handPush),
  };
  return (
    <Camera cam={cam}>
      <AllDefs />
      <NightPath t={t} />
      <Layer depth={1}>
        <g opacity={0.85 * (1 - dissolve)}>
          <Character uid="s6m" look={HIM} x={himX} y={1470} scale={0.9} pose={himPose} e={withBlink({...EXPR.holdingTears, lookX: 0.8}, t)} />
        </g>
        <Particles t={t} cx={himX} cy={1180} w={180} h={480} n={70} spread={spread} seed={21} opacity={prog(t, 29.2, 30.0)} />
        <Character uid="s6f" look={HER} x={herX} y={1470} scale={0.9} pose={{...POSE_STAND, ...walk(hp, 0.8), headTurn: 0.3, headTilt: -2} as Pose} e={withBlink({...EXPR.nostalgic, lookX: 0.8}, t, 0.3)} />
      </Layer>
      <rect x={-800} y={-200} width={2800} height={2400} fill="#1a2a55" opacity={0.18} style={{mixBlendMode: 'multiply'}} />
      <Vignette />
    </Camera>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const front = t >= 35.45;
  const calm = prog(t, 36.8, 37.6);
  const lift = prog(t, 35.7, 36.4) * (1 - prog(t, 37.3, 37.9));
  const pose: Pose = {...POSE_STAND, armF: [lerp(8, 58, lift), lerp(4, 110, lift)], armB: [-8, -4], headTilt: lerp(4, 12, lift), headTurn: front ? 0.55 : 0, breath: Math.sin(t * 1.2) + 1.8 * Math.sin(Math.PI * prog(t, 38.0, 39.2))};
  const e = withBlink(mixExpr({...EXPR.empty, lookX: 0.5, lookY: 0.55}, {...EXPR.sad, open: 0.06, smile: -0.2}, prog(t, 37.9, 38.6)), t, 0.6);
  const head = headOf(540, 1460, 1, false);
  const cam = {
    x: kf(t, [[33.0, 520], [35.4, 700], [35.5, 420], [38.5, head.x + 30], [40.5, head.x + 30]]),
    y: kf(t, [[33.0, 1180], [35.4, 1100], [35.5, 1120], [38.5, head.y + 40], [39.9, head.y + 40], [40.5, head.y - 500]]),
    zoom: kf(t, [[33.0, 1.1], [35.4, 1.35], [35.5, 1.2], [38.5, 2.3], [40.5, 2.3]]),
  };
  const memory = prog(t, 36.0, 36.8) * (1 - prog(t, 38.4, 39.2));
  return (
    <Camera cam={cam}>
      <AllDefs />
      <Rooftop t={t} calm={calm} />
      {/* translucent memory of her, reflected over the city */}
      <g opacity={0.22 * memory} style={{mixBlendMode: 'screen'}}>
        <Character uid="s7mem" look={HER} x={820} y={1250} scale={0.75} facing={-1} pose={{...POSE_STAND, headTurn: 0.4}} e={{...EXPR.happy, grin: 0.3}} />
      </g>
      {!front && <RooftopRailing />}
      <Layer depth={1}>
        <g filter="url(#rimLight)">
          <Character uid="s7" look={ELEGANT} x={540} y={1460} pose={pose} e={e} back={!front} prop={lift > 0.4 ? 'watch' : 'none'} />
        </g>
      </Layer>
      {/* soft rim light from the city */}
      <rect x={-800} y={-600} width={2800} height={3200} fill="#3a5a9a" opacity={0.08} style={{mixBlendMode: 'screen'}} />
      <Vignette />
    </Camera>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const cam = {x: 540, y: kf(t, [[40.5, 900], [44.65, 1150]]), zoom: kf(t, [[40.5, 1.7], [44.65, 0.72]])};
  return (
    <Camera cam={cam}>
      <AllDefs />
      <Rooftop t={t} calm={0.5} />
      <Layer depth={1}>
        <g filter="url(#silhouette)">
          <Character uid="s8" look={ELEGANT} x={540} y={1460} pose={{...POSE_STAND, headTilt: kf(t, [[40.6, 12], [43.0, -10]]), headTurn: 0.2, breath: Math.sin(t * 1.2)}} e={EXPR.neutral} />
        </g>
      </Layer>
      <Vignette />
    </Camera>
  );
};

// ---------------- film ----------------

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let scene: React.ReactNode;
  if (t < 5.6) scene = <S1 t={t} />;
  else if (t < 8.6) scene = <S2 t={t} />;
  else if (t < 12.2) scene = <S3 t={t} />;
  else if (t < 17.9) scene = <S4 t={t} />;
  else if (t < 26.4) scene = <S5 t={t} />;
  else if (t < 33.0) scene = <S6 t={t} />;
  else if (t < 40.5) scene = <S7 t={t} />;
  else scene = <S8 t={t} />;

  // transitions: phone light, door wipes, eye light, particles to city lights
  const phoneLight = Math.max(prog(t, 5.15, 5.6) * (t < 5.6 ? 1 : 0), t >= 5.6 ? 1 - prog(t, 5.6, 6.1) : 0);
  const doorA = t >= 9.55 && t < 9.95 ? (t - 9.55) / 0.4 : -1;
  const doorB = t >= 10.85 && t < 11.25 ? (t - 10.85) / 0.4 : -1;
  const eyeLight = Math.max(t < 17.9 ? prog(t, 17.45, 17.9) : 0, t >= 17.9 ? 1 - prog(t, 17.9, 18.5) : 0);
  const pathLight = t >= 26.4 ? 1 - prog(t, 26.4, 27.1) : 0;
  const bokeh = Math.max(t < 33 ? prog(t, 32.4, 33.0) : 0, t >= 33 ? 1 - prog(t, 33.0, 33.7) : 0);
  const flare = t > 35.25 && t < 35.75 ? Math.sin(((t - 35.25) / 0.5) * Math.PI) : 0;
  const black = prog(t, DURATION - 0.45, DURATION - 0.02);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scene}
      {/* phone screen light reveals the humble room */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #e6f0ff, #9cc2ff 60%, #5d86cf)', opacity: phoneLight}} />
      {doorA >= 0 && <AbsoluteFill style={{background: 'linear-gradient(90deg,#0b0a09,#2a2016 60%,#0b0a09)', transform: `translateX(${lerp(-1100, 1100, ease(doorA))}px)`}} />}
      {doorB >= 0 && <AbsoluteFill style={{background: 'linear-gradient(90deg,#050608,#1c1e24 50%,#050608)', transform: `translateX(${lerp(1100, -1100, ease(doorB))}px)`}} />}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%, #fff4dc, #f3c27a 55%, rgba(231,163,92,0))', opacity: eyeLight}} />
      <AbsoluteFill style={{background: '#fff1d2', opacity: pathLight * 0.9}} />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,230,180,0.35), rgba(0,0,0,0))', opacity: flare}} />
      {bokeh > 0 && (
        <svg width={1080} height={1920} style={{position: 'absolute', opacity: bokeh}}>
          {Array.from({length: 40}, (_, i) => {
            const x = (i * 263) % 1080;
            const y = 300 + ((i * 409) % 1300);
            return <circle key={i} cx={x} cy={y - bokeh * 80} r={10 + ((i * 7) % 30)} fill={i % 3 ? '#ffd98c' : '#9cc2ff'} opacity={0.35} />;
          })}
        </svg>
      )}

      {/* title and logo, introduced with a soft mask in scene 1 */}
      {t < 5.2 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: prog(t, 0.4, 1.2) * (1 - prog(t, 4.3, 5.0))}}>
          <div style={{clipPath: `inset(0 ${100 - prog(t, 0.4, 1.4) * 100}% 0 0 round 16px)`}}>
            <Img src={staticFile('por-esos-ojos/logo-original.jpg')} style={{width: 190, height: 190, borderRadius: 16, boxShadow: '0 10px 40px rgba(0,0,0,0.6)'}} />
          </div>
          <div style={{marginTop: 24, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 76, color: PAL.warmWhite, textShadow: '0 4px 20px rgba(0,0,0,0.7)', clipPath: `inset(0 ${100 - prog(t, 0.9, 2.0) * 100}% 0 0)`}}>Por Esos Ojos</div>
          <div style={{fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 30, color: PAL.gold, letterSpacing: 10, opacity: prog(t, 1.6, 2.3)}}>FUERZA REGIDA</div>
        </div>
      )}

      {/* subtitles (not over the big cinematic lines) */}
      {t < 37.0 && <Subtitles t={t} />}
      {t >= 37.0 && t < 40.6 && <BigText t={t} from={87} to={92} y={330} />}
      {t >= 40.6 && (
        <>
          <BigText t={t} from={93} to={94} y={260} size={88} color={PAL.gold} />
          <BigText t={t} from={95} to={101} y={400} size={70} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', opacity: prog(t, 43.7, 44.1) * (1 - black), fontFamily: 'Arial, sans-serif', fontWeight: 800, letterSpacing: 8, color: PAL.cream}}>
            <div style={{fontSize: 40}}>POR ESOS OJOS</div>
            <div style={{fontSize: 26, color: PAL.gold}}>FUERZA REGIDA</div>
          </div>
        </>
      )}
      <AbsoluteFill style={{background: '#000', opacity: black}} />

      {/* sound: loud narration on top, effects well below it */}
      <Audio src={staticFile('por-esos-ojos/narracion.wav')} volume={1} />
      {MUSIC_FILE && <Audio src={staticFile(MUSIC_FILE)} volume={0.18} />}
      <Audio src={staticFile('por-esos-ojos/sfx/ciudad.mp3')} volume={(f) => {
        const s = f / fps;
        return 0.1 * (s < 5.6 || (s > 12.2 && s < 17.9) || s > 33 ? 1 : 0.15);
      }} />
      <Audio src={staticFile('por-esos-ojos/sfx/viento.mp3')} volume={(f) => interpolate(f / fps, [17.9, 19, 26.4, 27.5, 44, 44.6], [0, 0.05, 0.05, 0.12, 0.12, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {[6.25, 6.95, 7.6].map((s) => (
        <Sequence key={`c${s}`} from={Math.round(s * fps)} durationInFrames={Math.round(0.5 * fps)}>
          <Audio src={staticFile('por-esos-ojos/sfx/moneda.mp3')} volume={0.22} />
        </Sequence>
      ))}
      {[8.85].map((s) => (
        <Sequence key={`r${s}`} from={Math.round(s * fps)} durationInFrames={Math.round(0.6 * fps)}>
          <Audio src={staticFile('por-esos-ojos/sfx/ropa.mp3')} volume={0.18} />
        </Sequence>
      ))}
      {[9.6, 10.9].map((s) => (
        <Sequence key={`d${s}`} from={Math.round(s * fps)} durationInFrames={Math.round(0.7 * fps)}>
          <Audio src={staticFile('por-esos-ojos/sfx/puerta.mp3')} volume={0.2} />
        </Sequence>
      ))}
      {[9.95, 10.3, 10.65, 27.2, 28.0, 28.8].map((s) => (
        <Sequence key={`p${s}`} from={Math.round(s * fps)} durationInFrames={Math.round(0.25 * fps)}>
          <Audio src={staticFile('por-esos-ojos/sfx/paso.mp3')} volume={0.16} />
        </Sequence>
      ))}
      {[5.15, 17.4, 32.4].map((s) => (
        <Sequence key={`w${s}`} from={Math.round(s * fps)} durationInFrames={Math.round(1.4 * fps)}>
          <Audio src={staticFile('por-esos-ojos/sfx/transicion.mp3')} volume={0.14} />
        </Sequence>
      ))}
      {[25.6, 29.2].map((s) => (
        <Sequence key={`b${s}`} from={Math.round(s * fps)} durationInFrames={Math.round(2 * fps)}>
          <Audio src={staticFile('por-esos-ojos/sfx/brillo.mp3')} volume={0.12} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
