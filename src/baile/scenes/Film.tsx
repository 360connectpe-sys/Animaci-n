import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Camera, Defs, Layer} from '../../por-esos-ojos/core/camera';
import {blink, clamp, ease, kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {Character, EXPR, HER, HIM, Pose, POSE_SIT, POSE_STAND, mixExpr} from '../../por-esos-ojos/characters/Character';
import {EnvDefs} from '../../por-esos-ojos/environments/Environments';
import {PAL} from '../../por-esos-ojos/core/theme';
import {BaileDefs, Scene01Room, Scene02Street, Scene03Apartment, Scene04Salon, Scene05Balcony, Scene06Empty, Scene07Garden} from '../env/scenes';
import {BEAT, CHUNKS, DURATION, FPS, KEYWORDS, SCENES} from '../core/timeline';
import {dancerLegs} from '../core/footwork';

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

/** Salsa count (120 BPM): 8-count basic, weight transfer on each count pair, her full turn in counts 3-8. */
const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const L = (x: number, y: number) => x + (y - x) * k;
  const m2 = (p: [number, number], q: [number, number]): [number, number] => [L(p[0], q[0]), L(p[1], q[1])];
  return {...a, legF: m2(a.legF, b.legF), legB: m2(a.legB, b.legB), armF: m2(a.armF, b.armF), armB: m2(a.armB, b.armB), lean: L(a.lean, b.lean), headTilt: L(a.headTilt, b.headTilt), headTurn: L(a.headTurn, b.headTurn)};
};
const dance = (t: number) => {
  const n = (t - SCENES[3].start) / BEAT;
  const p = (((n % 8) + 8) % 8) / 8;
  const w = Math.sin(2 * Math.PI * p);
  const u = clamp((p - 0.375) / 0.625);
  const spinning = u > 0 && u < 1;
  const c = Math.cos(2 * Math.PI * u);
  const turn = spinning ? (c >= 0 ? 1 : -1) * Math.max(0.3, Math.abs(c)) : 1; // never a sliver: she stays readable while turning
  const orbit = spinning ? 70 * Math.sin(2 * Math.PI * u) : 0;
  const bounce = Math.sin(2 * Math.PI * p * 2);
  const skirtSway = spinning ? 26 * Math.sin(2 * Math.PI * u) : 5 * w;
  const lf = dancerLegs(n, 'lead');
  const ff = dancerLegs(n, 'follow');
  // views instead of squashing: front (facing 1), true profile near the middle of the turn, back past it
  const sheView: 'front' | 'profile' = spinning && Math.abs(turn) < 0.45 ? 'profile' : 'front';
  const sheBack = spinning && turn < -0.45;
  const sheFacing = spinning && Math.abs(turn) < 0.45 ? (turn >= 0 ? 1 : -1) : 1;
  return {
    heX: 380 + 22 * w,
    sheX: 690 - 22 * w + orbit,
    sheFacing,
    sheView,
    sheBack,
    skirtSway,
    he: stand({legF: lf.legF, legB: lf.legB, armF: [-34 + 14 * w, 58], armB: [28 - 6 * w, 40], lean: 3 * w, headTurn: 0.4 + 0.1 * bounce, headTilt: 3 + 2 * bounce}),
    she: stand({legF: ff.legF, legB: ff.legB, armF: [-54 - 36 * Math.sin(Math.PI * u), 70], armB: [-22, 46], lean: -3 * w, headTurn: 0.5 + 0.3 * Math.sin(Math.PI * u), headTilt: -3 + bounce}),
  };
};

/* ---------- transitions: wipe, curtain, slide and dissolve (no circles) ---------- */
type Kind = 'wipe' | 'curtain' | 'down' | 'whip' | 'dissolve';
const TRANSITIONS: {at: number; kind: Kind; len: number}[] = [
  {at: 5.0, kind: 'wipe', len: 0.5}, // disc -> street: a wipe like the tonearm sweeping
  {at: 11.5, kind: 'curtain', len: 0.6}, // street -> apartment: curtains part
  {at: 18.4, kind: 'down', len: 0.6}, // photo -> salon: the frame opens downward
  {at: 29.8, kind: 'whip', len: 0.5}, // salon -> balcony: whip pan
  {at: 37.4, kind: 'dissolve', len: 0.6}, // balcony -> memory salon
  {at: 46.6, kind: 'dissolve', len: 0.9}, // memory -> final garden
];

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
  const reach = ease(prog(lt, 0.9, 2.6));
  const pose = stand({armF: [lerp(14, 76, reach), lerp(8, 58, reach)], armB: [-8, 6], headTurn: lerp(0.1, 0.55, reach), headTilt: 6 + 1.5 * Math.sin(t * 1.2), lean: 1.2 * Math.sin(t * 1.6)});
  const e = eye(mixExpr(EXPR.neutral, EXPR.nostalgic, prog(lt, 1.2, 2.8)), t, 0.8);
  const fadeIn = 1 - prog(lt, 0, 1.0);
  const spin = t * 200;
  const titleP = prog(lt, 0.8, 1.9);
  return (
    <Frame cam={{x: kf(lt, [[0, 470], [3.0, 330], [5, 330]]), y: kf(lt, [[0, 1115], [3.0, 1260], [5, 1260]]), zoom: kf(lt, [[0, 3.1], [3.0, 1.12], [5, 1.22]])}} overlay={
      <>
        <rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={fadeIn} />
        <g style={{clipPath: `inset(0 ${100 - titleP * 100}% 0 0)`}}>
          <text x={540} y={250} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={92} fill={PAL.warmWhite} stroke="#000" strokeWidth={6} paintOrder="stroke">BAILE INoLVIDABLE</text>
        </g>
        <line x1={300} y1={292} x2={300 + 480 * titleP} y2={292} stroke={PAL.gold} strokeWidth={3} opacity={titleP} />
        <text x={540} y={340} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={34} letterSpacing={12} fill={PAL.gold} opacity={prog(lt, 1.2, 2.0)}>BAD BUNNY</text>
      </>
    }>
      <Scene01Room t={t} />
      <g transform="translate(470 1115)">
        <g transform={`rotate(${spin})`}>
          {[22, 30, 38, 46, 54, 62].map((r) => (
            <circle key={r} cx={0} cy={0} r={r} fill="none" stroke="#2a2a30" strokeWidth={1.4} />
          ))}
          <path d="M 0 -64 A 64 64 0 0 1 64 0" stroke="#fff6dc" strokeWidth={5} fill="none" opacity={0.35} />
        </g>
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
    <Frame cam={{
      x: kf(lt, [[0, 540], [11.4, 540]]),
      y: kf(lt, [[0, 1150], [2.8, 1150], [3.4, 980], [5.8, 980], [6.6, 1150], [8.8, 1150], [9.4, 1560], [11.4, 1560]]),
      zoom: kf(lt, [[0, 0.95], [2.8, 0.95], [3.4, 1.35], [5.8, 1.35], [6.6, 1.0], [8.8, 1.0], [9.4, 1.25], [11.4, 1.25]]),
    }}>
      <Scene04Salon t={t} />
      <Layer depth={1}>
        <Character uid="g-h4" look={present} x={d.heX} y={1700} pose={d.he} e={e1} />
        <Character uid="g-w4" look={woman} x={d.sheX} y={1700} facing={d.sheFacing} view={d.sheView} back={d.sheBack} pose={d.she} e={e2} skirtSway={d.skirtSway} />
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
  const d = dance(t);
  const her = 1 - ease(prog(lt, 3.8, 5.6));
  const warm = prog(lt, 4.2, 6.0);
  const alone = prog(lt, 5.6, 6.6);
  const lower = ease(prog(lt, 7.0, 9.1));
  const hx = lerp(d.heX, 560, alone);
  const last: Pose = stand({legF: [24, 0], legB: [-10, 0], armF: [lerp(36, 6, lower), lerp(40, 10, lower)], armB: [-10, 20], lean: 4, headTilt: 6, headTurn: 0.5});
  return (
    <Frame cam={{x: lerp(540, hx, 0.6 * alone), y: 1150, zoom: kf(lt, [[0, 1.0], [4, 1.0], [6.6, 1.0], [9.2, 1.22]])}}>
      <Scene04Salon t={t} />
      <g opacity={warm}>
        <Scene06Empty t={t} />
      </g>
      <Layer depth={1}>
        <g opacity={her}>
          <Character uid="g-w6" look={woman} x={d.sheX} y={1700} facing={d.sheFacing} view={d.sheView} back={d.sheBack} pose={d.she} e={eye(mixExpr(EXPR.inLove, EXPR.tender, 0.5), t, 1.1)} skirtSway={d.skirtSway} />
        </g>
        <Character uid="g-h6" look={present} x={hx} y={1700} pose={mixPose(d.he, last, alone)} e={eye(mixExpr(EXPR.happy, EXPR.sad, prog(lt, 5.6, 7)), t, 0.4)} />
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
        <rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={prog(t, 54.5, DURATION - 0.01)} />
      </>
    }>
      <Scene07Garden t={t} />
      <Layer depth={1}>
        <Character uid="g-h7" look={present} x={730} y={1522} pose={pose} e={e} />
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
const clipFor = (kind: Kind, p: number): React.CSSProperties => {
  switch (kind) {
    case 'wipe': return {clipPath: `inset(0 ${100 - p * 100}% 0 0)`};
    case 'curtain': return {clipPath: `inset(0 ${50 - p * 50}% 0 ${50 - p * 50}%)`};
    case 'down': return {clipPath: `inset(0 0 ${100 - p * 100}% 0)`};
    case 'dissolve': return {opacity: p};
    default: return {};
  }
};
export const BaileFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = Math.min(DURATION, frame / fps);
  const i = SCENES.findIndex((s) => t < s.end);
  const idx = i < 0 ? SCENES.length - 1 : i;
  const k = TRANSITIONS.findIndex((x) => t >= x.at && t < x.at + x.len);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {k >= 0 ? (() => {
        const tr = TRANSITIONS[k];
        const p = ease(clamp((t - tr.at) / tr.len));
        return (
          <>
            <AbsoluteFill style={tr.kind === 'whip' ? {transform: `translateX(${-p * 1080}px)`} : undefined}>{renderScene(k, t)}</AbsoluteFill>
            <AbsoluteFill style={tr.kind === 'whip' ? {transform: `translateX(${(1 - p) * 1080}px)`} : clipFor(tr.kind, p)}>{renderScene(k + 1, t)}</AbsoluteFill>
          </>
        );
      })() : (
        <AbsoluteFill>{renderScene(idx, t)}</AbsoluteFill>
      )}
      <Subtitles t={t} />
      <Audio src={staticFile('baile/mezcla.wav')} />
    </AbsoluteFill>
  );
};

export const BAILE_DURATION_FRAMES = Math.ceil(DURATION * FPS);
