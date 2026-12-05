import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Camera, Defs, Layer} from '../../por-esos-ojos/core/camera';
import {blink, clamp, ease, kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {Character, EXPR, HER, HIM, Pose, POSE_SIT, POSE_STAND, mixExpr} from '../../por-esos-ojos/characters/Character';
import {EnvDefs} from '../../por-esos-ojos/environments/Environments';
import {PAL} from '../../por-esos-ojos/core/theme';
import {BaileDefs, Scene01Room, Scene02Street, Scene03Apartment, Scene04Salon, Scene05Balcony, Scene06Empty, Scene07Garden} from '../env/scenes';
import {BEAT, CHUNKS, DURATION, FPS, KEYWORDS, SCENES} from '../core/timeline';

const R = Math.PI / 180;
const present = {...HIM, outfit: 'blouse' as const, top: '#6f8593'};
const memory = {...HIM, outfit: 'blouse' as const, top: '#F1D9AF'};
const woman = {...HER, top: '#A65D43'};

/* ---------- helpers ---------- */
const stand = (o: Partial<Pose> = {}): Pose => ({...POSE_STAND, ...o});
const sit = (o: Partial<Pose> = {}): Pose => ({...POSE_SIT, ...o});
/** Walk cycle from phase p (radians). */
const walk = (p: number, amp = 1): Partial<Pose> => ({
  legF: [24 * Math.sin(p) * amp, -26 * Math.max(0, -Math.cos(p)) * amp],
  legB: [-24 * Math.sin(p) * amp, -26 * Math.max(0, Math.cos(p)) * amp],
  armF: [-18 * Math.sin(p) * amp, 12],
  armB: [18 * Math.sin(p) * amp, 12],
});
/** World position of a front hand for a given arm pose (matches Character geometry, scale 1). */
const hand = (x: number, y: number, a: [number, number], seated: boolean, facing = 1) => {
  const hipY = seated ? -142 : -264;
  const sy = hipY - 202;
  const ex = 80 + Math.sin(a[0] * R) * 92;
  const ey = sy + Math.cos(a[0] * R) * 92;
  const hx = ex + Math.sin((a[0] + a[1]) * R) * 86;
  const hy = ey + Math.cos((a[0] + a[1]) * R) * 86;
  return {x: x + facing * hx, y: y + hy};
};
/** Blink helper that falls back to a neutral eye between blinks. */
const eye = (e: typeof EXPR.neutral, t: number, off = 0) => ({...e, open: e.open * (1 - blink(t, off))});

/** Salsa count: 8-count basic with weight transfer, her turn in the second half. */
const dance = (t: number) => {
  const n = (t - SCENES[3].start) / BEAT;
  const p = (((n % 8) + 8) % 8) / 8;
  const w = Math.sin(2 * Math.PI * p);
  const u = clamp((p - 0.55) / 0.4);
  const turn = u <= 0 || u >= 1 ? 1 : Math.cos(2 * Math.PI * u);
  const orbit = 60 * Math.sin(2 * Math.PI * u) * (u > 0 && u < 1 ? 1 : 0);
  return {
    heX: 380 + 22 * w,
    sheX: 690 - 22 * w + orbit,
    sheFacing: turn,
    he: stand({legF: [14 + 16 * w, 0], legB: [-14 - 16 * w, 0], armF: [-34 + 14 * w, 58], armB: [28 - 6 * w, 40], lean: 3 * w, headTurn: 0.4, headTilt: 3}),
    she: stand({legF: [-14 - 16 * w, 0], legB: [14 + 16 * w, 0], armF: [-54 - 36 * Math.sin(Math.PI * u), 70], armB: [-22, 46], lean: -3 * w, headTurn: 0.5 + 0.3 * Math.sin(Math.PI * u), headTilt: -3}),
  };
};

/* ---------- transitions: circle reveal of the next scene from an object or light ---------- */
const TRANSITIONS: {at: number; x: number; y: number}[] = [
  {at: 5.0, x: 480, y: 1000}, // disc -> street (sun-like circle)
  {at: 11.5, x: 540, y: 1000}, // street -> apartment (facade passes)
  {at: 18.4, x: 470, y: 1000}, // photo -> salon (inside the photo)
  {at: 29.8, x: 540, y: 1100}, // salon -> balcony (spin)
  {at: 37.4, x: 600, y: 1100}, // balcony -> empty salon (shadow of the railing)
  {at: 46.6, x: 240, y: 1040}, // empty salon -> garden (lamp light)
];
const TRANSITION_LEN = 0.6;

/* ---------- the seven scenes (lt = seconds since scene start) ---------- */
const Frame: React.FC<{cam: {x: number; y: number; zoom: number}; children: React.ReactNode; overlay?: React.ReactNode}> = ({cam, children, overlay}) => (
  <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Camera cam={cam}>
      <Defs />
      <EnvDefs />
      <BaileDefs />
      {children}
    </Camera>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vignette)" />
    </svg>
    {overlay && <svg width={1080} height={1920} style={{position: 'absolute'}}>{overlay}</svg>}
  </AbsoluteFill>
);

const S1: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const reach = ease(prog(lt, 0.6, 2.2));
  const pose = stand({armF: [lerp(14, 76, reach), lerp(8, 58, reach)], armB: [-8, 6], headTurn: lerp(0.1, 0.55, reach), headTilt: 6});
  const e = eye(mixExpr(EXPR.neutral, EXPR.nostalgic, prog(lt, 0.5, 2)), t, 0.8);
  return (
    <Frame cam={{x: kf(lt, [[0, 560], [5, 470]]), y: kf(lt, [[0, 1160], [5, 1080]]), zoom: kf(lt, [[0, 1.0], [5, 1.22]])}} overlay={
      <>
        <text x={540} y={250} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={92} fill={PAL.warmWhite} opacity={prog(lt, 0.3, 1.4)} stroke="#000" strokeWidth={6} paintOrder="stroke">BAILE INoLVIDABLE</text>
        <text x={540} y={330} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={34} letterSpacing={12} fill={PAL.gold} opacity={prog(lt, 1.0, 1.8)}>BAD BUNNY</text>
      </>
    }>
      <Scene01Room t={t} />
      <g opacity={0.35} transform={`translate(470 1115) rotate(${t * 200})`}>
        <path d="M 0 -58 A 58 58 0 0 1 58 0" stroke="#fff6dc" strokeWidth={4} fill="none" />
        <path d="M 0 58 A 58 58 0 0 1 -58 0" stroke="#fff6dc" strokeWidth={3} fill="none" opacity={0.5} />
      </g>
      <Layer depth={1}>
        <Character uid="g-p" look={memory} x={300} y={1560} pose={pose} e={e} />
      </Layer>
    </Frame>
  );
};

const S2: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const p = lt * 2 * Math.PI * 1.1;
  const hx = 260 + lt * 34;
  const wx = 540 + lt * 34;
  const smile = eye(mixExpr(EXPR.happy, EXPR.neutral, 0.4), t, 0.2);
  const shade = prog(lt, 1.5, 3) * (1 - prog(lt, 4.5, 5.5));
  return (
    <Frame cam={{x: kf(lt, [[0, 460], [6.5, 640]]), y: kf(lt, [[0, 1100], [6.5, 1080]]), zoom: kf(lt, [[0, 1.0], [6.5, 1.12]])}}>
      <Scene02Street t={t} />
      {/* projected shadows of the two of them, older, on the facades (symbolic, not permanent) */}
      <g opacity={0.16 * shade} filter="url(#b-blur)">
        <ellipse cx={320} cy={1200} rx={40} ry={60} fill="#000" />
        <rect x={280} y={1250} width={80} height={260} rx={30} fill="#000" />
        <ellipse cx={520} cy={1190} rx={36} ry={56} fill="#000" />
        <rect x={486} y={1236} width={70} height={250} rx={28} fill="#000" />
      </g>
      <Layer depth={1}>
        <Character uid="g-h2" look={present} x={hx} y={1620} pose={stand(walk(p))} e={smile} />
        <Character uid="g-w2" look={woman} x={wx} y={1620} facing={1} pose={stand({...walk(p + Math.PI), headTurn: 0.35, armF: [-14, 40], armB: [10, 26]})} e={mixExpr(EXPR.happy, EXPR.tender, 0.5)} />
      </Layer>
    </Frame>
  );
};

const S3: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const raise = ease(prog(lt, 1.6, 3.6)) * (1 - ease(prog(lt, 6.2, 7.6)));
  const a: [number, number] = [lerp(12, 46, raise), lerp(20, 92, raise)];
  const pose = sit({armF: a, armB: [14, 60], headTilt: lerp(8, 12, raise), headTurn: -0.1});
  const hp = hand(330, 1292, a, true);
  const e = eye(mixExpr(EXPR.nostalgic, EXPR.sad, prog(lt, 6, 8.5)), t, 0.6);
  const zoom = kf(lt, [[0, 1.0], [2.4, 1.0], [4.4, 1.55], [6.8, 1.55], [8.4, 1.0]]);
  return (
    <Frame cam={{x: lerp(540, hp.x, prog(lt, 2.4, 4.4)) * 0.9 + 54, y: lerp(1200, hp.y, prog(lt, 2.4, 4.4)), zoom}}>
      <Scene03Apartment t={t} />
      <Layer depth={1}>
        <Character uid="g-a3" look={present} x={330} y={1292} pose={pose} e={e} light={{side: 1, key: '#9db6dd', keyAmt: 0.2, shade: '#0a1430', shadeAmt: 0.4}} />
        {/* the photo: two small portraits of the same two people, held in the hand */}
        <g transform={`translate(${hp.x} ${hp.y}) rotate(${-6 + 4 * Math.sin(t)})`} opacity={prog(lt, 1.8, 2.6)}>
          <rect x={-58} y={-44} width={116} height={88} fill="#f1e6cf" stroke="#2a1c12" strokeWidth={5} />
          <rect x={-46} y={-32} width={92} height={64} fill="#5a4a3e" />
          <circle cx={-18} cy={-8} r={11} fill="#c48a64" /><path d="M -28 -12 Q -18 -26 -8 -12" fill="#15161c" />
          <circle cx={20} cy={-8} r={11} fill="#c48a64" /><path d="M 10 -12 Q 20 -26 30 -12" fill="#1c1514" />
          <rect x={-24} y={6} width={18} height={20} rx={5} fill="#6f8593" /><rect x={14} y={6} width={18} height={20} rx={5} fill="#A65D43" />
        </g>
      </Layer>
    </Frame>
  );
};

const S4: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const d = dance(t);
  const e1 = eye(mixExpr(EXPR.happy, EXPR.neutral, 0.3), t, 0.4);
  const e2 = eye(mixExpr(EXPR.inLove, EXPR.happy, 0.4), t, 1.2);
  return (
    <Frame cam={{x: 540 + 30 * Math.sin(lt * 0.5), y: 1120, zoom: kf(lt, [[0, 0.98], [5, 1.0], [11.4, 0.98]])}}>
      <Scene04Salon t={t} />
      <Layer depth={1}>
        <Character uid="g-h4" look={present} x={d.heX} y={1700} pose={d.he} e={e1} />
        <Character uid="g-w4" look={woman} x={d.sheX} y={1700} facing={d.sheFacing} pose={d.she} e={e2} />
      </Layer>
    </Frame>
  );
};

const S5: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const lean = ease(prog(lt, 0, 4));
  const fade = 1 - ease(prog(lt, 5.4, 6.6));
  const reach = ease(prog(lt, 5.8, 7.4));
  const he = stand({armF: [lerp(70, 44, reach), lerp(40, 84, reach)], armB: [-8, 6], lean: 4 + 2 * lean, headTurn: 0.2});
  const she = stand({armF: [-30, 60], armB: [-8, 6], lean: lerp(-10, 4, lean), headTilt: lerp(-10, 2, lean), headTurn: 0.6});
  return (
    <Frame cam={{x: kf(lt, [[0, 520], [5, 640], [7.4, 540]]), y: 1200, zoom: kf(lt, [[0, 1.0], [4, 1.14], [7.4, 0.96]])}}>
      <Scene05Balcony t={t} />
      <Layer depth={1}>
        <Character uid="g-h5" look={present} x={380} y={1500} pose={he} e={eye(mixExpr(EXPR.neutral, EXPR.accept, prog(lt, 5, 7)), t, 0.4)} />
        <g opacity={fade}>
          <Character uid="g-w5" look={woman} x={690} y={1500} facing={-1} pose={she} e={eye(mixExpr(EXPR.inLove, EXPR.tender, 0.5), t, 1.0)} />
        </g>
      </Layer>
    </Frame>
  );
};

const S6: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const step = Math.sin(lt * 2 * Math.PI * (BEAT ? 1 / (4 * BEAT) : 1));
  const ghostIn = prog(lt, 1.6, 2.6) * (1 - prog(lt, 4.6, 5.6));
  const gp = clamp((lt - 2) / 2.2);
  const reach = ease(prog(lt, 6.2, 8.2));
  const armRest = stand({armF: [lerp(40, 6, reach), lerp(70, 6, reach)], armB: [-8, 6], legF: [6 * step, 0], legB: [-6 * step, 0], headTilt: lerp(6, 10, reach), headTurn: 0.3, lean: 2 * step});
  const e = eye(mixExpr(EXPR.holdingTears, EXPR.accept, prog(lt, 3, 8)), t, 0.5);
  return (
    <Frame cam={{x: kf(lt, [[0, 540], [7.6, 560], [9.4, 560]]), y: kf(lt, [[0, 1220], [7.6, 1020], [9.4, 1020]]), zoom: kf(lt, [[0, 0.9], [6.8, 1.0], [7.6, 2.1], [9.4, 2.1]])}}>
      <Scene06Empty t={t} />
      <Layer depth={1}>
        <g opacity={0.3 * ghostIn}>
          <Character uid="g-ghost" look={woman} x={690} y={1700} facing={Math.cos(2 * Math.PI * gp)} pose={stand({armF: [-40, 60], armB: [-20, 50], headTurn: 0.5})} e={EXPR.nostalgic} />
        </g>
        <Character uid="g-h6" look={present} x={560} y={1700} pose={armRest} e={e} />
      </Layer>
    </Frame>
  );
};

const S7: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const lift = ease(prog(lt, 2.2, 6));
  const pose = sit({armF: [16, 52], armB: [14, 40], lean: 4, headTilt: lerp(-6, -14, lift), headTurn: 0.45});
  const e = eye(mixExpr(EXPR.sad, EXPR.accept, prog(lt, 1.5, 4.5)), t, 0.7);
  const endIn = prog(t, 49.6, 51.2);
  return (
    <Frame cam={{x: kf(lt, [[0, 740], [8.4, 560]]), y: 1200, zoom: kf(lt, [[0, 1.3], [8.4, 0.92]])}} overlay={
      <>
        <g opacity={endIn}>
          <text x={540} y={250} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={58} fill={PAL.warmWhite}>BAILE INoLVIDABLE</text>
          <text x={540} y={310} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={28} letterSpacing={10} fill={PAL.gold}>BAD BUNNY</text>
        </g>
        <rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={prog(t, DURATION - 0.9, DURATION - 0.02)} />
      </>
    }>
      <Scene07Garden t={t} />
      <Layer depth={1}>
        <Character uid="g-h7" look={present} x={720} y={1492} pose={pose} e={e} />
      </Layer>
    </Frame>
  );
};

const renderScene = (i: number, t: number) => {
  const s = SCENES[i];
  const lt = t - s.start;
  switch (i) {
    case 0: return <S1 t={t} lt={lt} />;
    case 1: return <S2 t={t} lt={lt} />;
    case 2: return <S3 t={t} lt={lt} />;
    case 3: return <S4 t={t} lt={lt} />;
    case 4: return <S5 t={t} lt={lt} />;
    case 5: return <S6 t={t} lt={lt} />;
    default: return <S7 t={t} lt={lt} />;
  }
};

/* ---------- subtitles: word-synced, white with black outline, keywords in warm yellow ---------- */
const Subtitles: React.FC<{t: number}> = ({t}) => {
  const c = CHUNKS.find((x) => t >= x.from - 0.05 && t <= x.to + 0.3);
  if (!c) return null;
  const a = clamp((t - (c.from - 0.05)) / 0.12);
  const lines = c.words.map((w) => w.text);
  const half = Math.ceil(lines.length / 2);
  const rows = lines.length > 4 ? [lines.slice(0, half), lines.slice(half)] : [lines];
  return (
    <div style={{position: 'absolute', left: 90, right: 150, top: 1380, textAlign: 'center', fontFamily: 'Arial Black, Arial, Helvetica, sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1.16, opacity: a}}>
      {rows.map((row, r) => (
        <div key={r}>
          {row.map((w, i) => {
            const key = KEYWORDS.some((k) => w.toLowerCase().replace(/[^a-záéíóúñ]/g, '').includes(k));
            const on = t >= (c.words[r * half + i]?.start ?? 0) && t <= (c.words[r * half + i]?.end ?? 0) + 0.12;
            return (
              <span key={i} style={{color: key ? '#F2C14E' : '#fff', WebkitTextStroke: '12px #000', paintOrder: 'stroke fill', display: 'inline-block', margin: '0 9px', transform: on ? 'scale(1.06)' : undefined}}>
                {w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/* ---------- the film ---------- */
export const BaileFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = Math.min(DURATION, frame / fps);
  const i = SCENES.findIndex((s) => t < s.end);
  const idx = i < 0 ? SCENES.length - 1 : i;
  const tr = TRANSITIONS.find((x) => t >= x.at - 0.2 && t <= x.at + TRANSITION_LEN);
  const trIndex = tr ? TRANSITIONS.indexOf(tr) : -1;
  const reveal = tr ? clamp((t - tr.at + 0.2) / (TRANSITION_LEN + 0.2)) : 0;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {trIndex >= 0 ? (
        <>
          <AbsoluteFill>{renderScene(trIndex, t)}</AbsoluteFill>
          <AbsoluteFill style={{clipPath: `circle(${reveal * 130}% at ${tr!.x}px ${tr!.y}px)`}}>{renderScene(trIndex + 1, t)}</AbsoluteFill>
        </>
      ) : (
        <AbsoluteFill>{renderScene(idx, t)}</AbsoluteFill>
      )}
      <Subtitles t={t} />
      <Audio src={staticFile('baile/mezcla.wav')} />
    </AbsoluteFill>
  );
};

export const BAILE_DURATION_FRAMES = Math.ceil(DURATION * FPS);
