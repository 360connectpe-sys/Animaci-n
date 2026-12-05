import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Camera, Defs, Layer} from '../../por-esos-ojos/core/camera';
import {blink, clamp, ease, kf, lerp, prog} from '../../por-esos-ojos/core/anim';
import {Character, EXPR, Expression, HER, HIM, Pose, POSE_SIT, POSE_STAND, mixExpr} from '../../por-esos-ojos/characters/Character';
import {EnvDefs} from '../../por-esos-ojos/environments/Environments';
import {KitDefs} from '../../por-esos-ojos/environments/kit';
import {BedroomFrontV2, BedroomV2, ParkFrontV2, ParkV2} from '../../por-esos-ojos/environments/V2';
import {NeoDefs, StationV, StreetV} from '../env/more';
import {CHUNKS, DURATION, FPS, KEYWORDS, PAL, SCENES} from '../core/timeline';

const R = Math.PI / 180;
const HS = 0.8; // normal head proportion
const him = {...HIM, outfit: 'blouse' as const, top: '#6f86ad'}; // retro blue shirt (from the reference's wardrobe)
const her = {...HER, outfit: 'blouse' as const, top: PAL.rose};
const stranger = {...HER, outfit: 'blouse' as const, top: PAL.lavender, hair: '#6a4a30', hairHi: '#a07850'};

/* extra expressions */
const E = {
  doubt: {open: 0.8, happy: 0, brow: 0.3, browTilt: 0.6, smile: -0.2, grin: 0, mouthO: 0, tear: 0, lookX: -0.3, lookY: 0.5, blush: 0} as Expression,
  vulnerable: {open: 0.7, happy: 0, brow: 0.1, browTilt: 0.85, smile: -0.25, grin: 0, mouthO: 0, tear: 0.25, lookX: 0, lookY: 0.6, blush: 0.3} as Expression,
  smileSoft: {open: 0.7, happy: 0.25, brow: 0.1, browTilt: 0.4, smile: 0.35, grin: 0, mouthO: 0, tear: 0, lookX: 0.2, lookY: -0.1, blush: 0.2} as Expression,
};

/* ---------- helpers ---------- */
const stand = (o: Partial<Pose> = {}): Pose => ({...POSE_STAND, ...o});
const sit = (o: Partial<Pose> = {}): Pose => ({...POSE_SIT, ...o});
const walk = (p: number, amp = 1): Partial<Pose> => ({
  legF: [24 * Math.sin(p) * amp, -26 * Math.max(0, -Math.cos(p)) * amp],
  legB: [-24 * Math.sin(p) * amp, -26 * Math.max(0, Math.cos(p)) * amp],
  armF: [-18 * Math.sin(p) * amp, 12],
  armB: [18 * Math.sin(p) * amp, 12],
});
/** World position of the front hand (scale 1, facing 1 or -1). */
const hand = (x: number, y: number, a: [number, number], seated: boolean, facing = 1) => {
  const hipY = seated ? -142 : -264;
  const sy = hipY - 202;
  const ex = 80 + Math.sin(a[0] * R) * 92;
  const ey = sy + Math.cos(a[0] * R) * 92;
  const hx = ex + Math.sin((a[0] + a[1]) * R) * 86;
  const hy = ey + Math.cos((a[0] + a[1]) * R) * 86;
  return {x: x + facing * hx, y: y + hy};
};
/** Head centre in world space (matches the rig with headScale). */
const headPos = (x: number, y: number, seated: boolean, scale = 1) => ({x, y: y + scale * ((seated ? -142 : -264) - 246 - 118 * HS + 22)});
const eye = (e: Expression, t: number, off = 0): Expression => ({...e, open: e.open * (1 - blink(t, off))});
const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const L = (x: number, y: number) => x + (y - x) * k;
  const m2 = (p: [number, number], q: [number, number]): [number, number] => [L(p[0], q[0]), L(p[1], q[1])];
  return {...a, legF: m2(a.legF, b.legF), legB: m2(a.legB, b.legB), armF: m2(a.armF, b.armF), armB: m2(a.armB, b.armB), lean: L(a.lean, b.lean), headTilt: L(a.headTilt, b.headTilt), headTurn: L(a.headTurn, b.headTurn)};
};

const Frame: React.FC<{cam: {x: number; y: number; zoom: number}; children: React.ReactNode; overlay?: React.ReactNode}> = ({cam, children, overlay}) => (
  <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Camera cam={cam}>
      <Defs />
      <EnvDefs />
      <KitDefs />
      <NeoDefs />
      {children}
    </Camera>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vignette)" />
    </svg>
    {overlay && <svg width={1080} height={1920} style={{position: 'absolute'}}>{overlay}</svg>}
  </AbsoluteFill>
);

/** Photo of the two of them (same characters, same wardrobe). */
const Photo: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <g opacity={opacity}>
    <rect x={-58} y={-44} width={116} height={88} fill="#f1e6cf" stroke="#2a1c12" strokeWidth={5} />
    <rect x={-46} y={-32} width={92} height={64} fill="#6b5a4e" />
    <circle cx={-18} cy={-10} r={11} fill="#d9a882" /><path d="M -28 -14 Q -18 -28 -8 -14" fill="#15161c" />
    <circle cx={20} cy={-10} r={11} fill="#e0b394" /><path d="M 10 -14 Q 20 -28 30 -14" fill="#1c1514" />
    <rect x={-26} y={4} width={18} height={20} rx={5} fill="#6f86ad" /><rect x={14} y={4} width={18} height={20} rx={5} fill={PAL.rose} />
  </g>
);

/* ===================== 1. Extrañar a alguien (0 – 9.6) ===================== */
const S1: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const ox = 230;
  const oy = 1440;
  const raise = ease(prog(lt, 1.8, 3.6));
  const a: [number, number] = [lerp(14, 48, raise), lerp(24, 94, raise)];
  const pose = sit({armF: a, armB: [16, 66], headTilt: lerp(10, 14, raise) + 1.2 * Math.sin(t * 0.9), headTurn: 0.15, lean: 5 + Math.sin(t * 1.4), breath: Math.sin(t * 1.5)});
  const hp = hand(ox, oy, a, true);
  const head = headPos(ox, oy, true);
  const e = eye(mixExpr(mixExpr(EXPR.sad, E.vulnerable, 0.5), E.vulnerable, prog(lt, 4.5, 8.5)), t, 0.4);
  const reveal = prog(lt, 5.6, 6.9); // title mask at the word "Neo Roneo"
  const photoZoom = prog(lt, 8.2, 9.5);
  const cam = {
    x: lerp(lerp(head.x, 380, ease(prog(lt, 0.3, 3.4))), hp.x, photoZoom),
    y: lerp(lerp(head.y + 38, 1160, ease(prog(lt, 0.3, 3.4))), hp.y, photoZoom),
    zoom: lerp(kf(lt, [[0, 5.6], [0.5, 5.6], [3.4, 1.15], [8.2, 1.3]]), 3.2, photoZoom),
  };
  return (
    <Frame cam={cam} overlay={
      <>
        <g style={{clipPath: `inset(0 ${100 - reveal * 100}% 0 0)`}}>
          <text x={540} y={300} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={118} fill={PAL.cream} stroke="#000" strokeWidth={8} paintOrder="stroke" letterSpacing={6}>NEO RONEO</text>
        </g>
        <line x1={260} y1={340} x2={260 + 560 * reveal} y2={340} stroke={PAL.rose} strokeWidth={3} />
        <text x={540} y={392} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={30} letterSpacing={9} fill={PAL.rose} opacity={prog(lt, 6.4, 7.2)}>RUSOWSKY · LATIN MAFIA</text>
      </>
    }>
      <BedroomV2 t={t} />
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.night} opacity={0.18} style={{mixBlendMode: 'multiply'}} />
      <Layer depth={1}>
        <Character uid="n1" look={him} x={ox} y={oy} headScale={HS} pose={pose} e={e} light={{side: 1, key: '#ffcf8a', keyAmt: 0.28, shade: '#101321', shadeAmt: 0.5}} />
        <g transform={`translate(${hp.x} ${hp.y}) rotate(${-8 + 3 * Math.sin(t * 0.8)})`} opacity={prog(lt, 2.0, 2.8)}>
          <Photo />
        </g>
      </Layer>
      <BedroomFrontV2 />
    </Frame>
  );
};

/* ===================== 2. Cuando era tu todo (9.6 – 15.6) ===================== */
const S2: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const stopT = 3.8;
  const moving = 1 - prog(lt, stopT - 0.5, stopT);
  const hx = 250 + 46 * Math.min(lt, stopT) + 0;
  const p = lt * 2 * Math.PI * 0.95;
  const lean = ease(prog(lt, 4.0, 5.2));
  const wx = hx + lerp(200, 184, lean);
  const W = walk(p, moving);
  const heP = stand({...W, armF: [10, 10], armB: W.armB as [number, number], headTurn: lerp(0.15, 0.55, prog(lt, 1.5, 3)), headTilt: 2 + 2 * lean, lean: 1.2 * Math.sin(p * 2) * moving});
  const sheP = stand({...W, armB: [2, 2], armF: W.armF as [number, number], headTurn: 0.35, headTilt: lerp(-2, -10, lean), lean: lerp(0, -11, lean)});
  const eh = eye(mixExpr(EXPR.happy, EXPR.tender, prog(lt, 3.5, 5)), t, 0.2);
  const es = eye(mixExpr(EXPR.happy, EXPR.inLove, prog(lt, 3.5, 5)), t, 1.0);
  const close = ease(prog(lt, 4.3, 5.4));
  const cam = {
    x: lerp(hx + 70, hx + 70, close),
    y: lerp(1180, 1090, close),
    zoom: lerp(1.0, 1.95, close),
  };
  return (
    <Frame cam={cam}>
      <ParkV2 t={t} />
      <Layer depth={1}>
        <Character uid="n2h" look={him} x={hx} y={1640} headScale={HS} pose={heP} e={eh} light={{side: 1, key: '#ffc27a', keyAmt: 0.4, shade: '#4a2a3a', shadeAmt: 0.3}} />
        <Character uid="n2w" look={her} x={wx} y={1640} headScale={HS} pose={sheP} e={es} light={{side: 1, key: '#ffc27a', keyAmt: 0.4, shade: '#4a2a3a', shadeAmt: 0.3}} />
      </Layer>
      <ParkFrontV2 />
    </Frame>
  );
};

/* ===================== 3. La última despedida (15.6 – 20.8) ===================== */
const S3: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const warm = 1 - ease(prog(lt, 2.2, 4.6));
  const approach = ease(prog(lt, 0.2, 1.4));
  const hugged = ease(prog(lt, 1.0, 1.6)) * (1 - ease(prog(lt, 2.8, 3.3)));
  const away = ease(prog(lt, 3.0, 5.0));
  const heX = 400;
  const gap = lerp(420, 168, approach);
  const sheX = lerp(heX + gap, 1260, away);
  // profile hug: both lean in and wrap their arms around the other's back
  const armH = lerp(12, 70, hugged);
  const armHB = lerp(8, 40, hugged);
  const he = stand({armF: [armH, armHB], armB: [armH * 0.8, armHB], lean: 1 + 6 * hugged, headTurn: 0, headTilt: lerp(2, 9, hugged) + 0.8 * Math.sin(t * 1.3), breath: Math.sin(t * 1.5)});
  const walking = away > 0.001 && away < 0.999;
  const she = walking
    ? stand({...walk(lt * 2 * Math.PI * 1.0, 1), headTilt: 2})
    : stand({armF: [armH, armHB], armB: [armH * 0.8, armHB], lean: 1 + 6 * hugged, headTurn: 0, headTilt: lerp(2, 9, hugged) + 0.8 * Math.sin(t * 1.3 + 1), breath: Math.sin(t * 1.5 + 1)});
  const eh = eye(mixExpr(EXPR.tender, EXPR.sad, prog(lt, 2.6, 4.2)), t, 0.5);
  const es = eye(mixExpr(EXPR.tender, EXPR.sad, prog(lt, 2.2, 3.4)), t, 1.1);
  const handsMid = {x: (heX + sheX) / 2 + 8, y: 1300};
  const detail = ease(prog(lt, 2.4, 3.2)) * (1 - ease(prog(lt, 3.9, 4.5)));
  const cam = {x: lerp(540, handsMid.x, detail), y: lerp(1250, handsMid.y, detail), zoom: lerp(kf(lt, [[0, 1.0], [2.4, 1.18]]), 2.4, detail)};
  // passers-by crossing in front of her as she walks away
  const cross = [0, 1, 2].map((i) => ({x: 1250 - (lt - 3.7 - i * 0.28) * 360, s: 0.8 + 0.06 * i}));
  return (
    <Frame cam={cam}>
      <StationV t={t} warm={warm} />
      <Layer depth={1}>
        <Character uid="n3h" look={him} view="profile" x={heX} y={1680} headScale={HS} pose={he} e={eh} light={{side: -1, key: warm > 0.5 ? '#ffd9a0' : '#9fb4ff', keyAmt: 0.25, shade: '#0b0d18', shadeAmt: 0.45}} />
        <g opacity={1 - ease(prog(lt, 4.2, 5.0))}>
          <Character uid="n3w" look={her} x={sheX} y={1680} headScale={HS} facing={lt > 2.9 ? 1 : -1} view="profile" pose={she} e={es} light={{side: -1, key: warm > 0.5 ? '#ffd9a0' : '#9fb4ff', keyAmt: 0.25, shade: '#0b0d18', shadeAmt: 0.45}} />
        </g>
        <g filter="url(#n-blurS)" opacity={0.85}>
          {cross.map((c, i) => (c.x > -200 && c.x < 1400 ? (
            <g key={i} transform={`translate(${c.x} 1690) scale(${c.s})`}>
              <ellipse cx={0} cy={-232} rx={22} ry={26} fill="#161a30" />
              <rect x={-26} y={-208} width={52} height={104} rx={20} fill="#1b2036" />
              <path d="M -10 -104 L -14 0 M 10 -104 L 14 0" stroke="#161a30" strokeWidth={14} strokeLinecap="round" />
            </g>
          ) : null))}
        </g>
      </Layer>
      {/* warm light turning cold */}
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.deep} opacity={0.4 * (1 - warm)} style={{mixBlendMode: 'multiply'}} />
    </Frame>
  );
};

/* ===================== 4. El mensaje que nunca envió (20.8 – 27.0) ===================== */
const TYPED = 'Hola, ¿cómo estás?';
const S4: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const ox = 330;
  const oy = 1255;
  const screenOn = 1 - ease(prog(lt, 3.9, 4.2));
  const typed = Math.round(clamp((lt - 0.4) / 1.4) * TYPED.length) - Math.round(clamp((lt - 3.0) / 0.9) * TYPED.length);
  const chatOpen = ease(prog(lt, 0.3, 0.9)) * (1 - ease(prog(lt, 4.0, 4.5)));
  const pose = stand({armF: [148, 22], armB: [-12, 20], breath: Math.sin(t * 1.3), headTilt: 0});
  const e = eye(mixExpr(E.doubt, E.vulnerable, prog(lt, 3.0, 5.5)), t, 0.8);
  const head = {x: ox - 0.8 * 582 - 20, y: oy};
  const push = ease(prog(lt, 4.4, 6.2));
  const cam = {x: lerp(150, head.x, push), y: lerp(1150, head.y - 20, push), zoom: lerp(kf(lt, [[0, 0.95], [3, 1.1]]), 2.3, push)};
  const dark = 0.62 + 0.2 * (1 - screenOn);
  return (
    <Frame cam={cam} overlay={
      <g opacity={chatOpen} style={{clipPath: `inset(0 0 ${100 - chatOpen * 100}% 0)`}}>
        <rect x={190} y={330} width={700} height={1040} rx={64} fill="#05070e" stroke="#2a3050" strokeWidth={8} />
        <rect x={214} y={354} width={652} height={992} rx={46} fill={PAL.night} />
        <rect x={214} y={354} width={652} height={110} rx={46} fill={PAL.deep} />
        <circle cx={284} cy={410} r={32} fill={PAL.rose} />
        <text x={336} y={402} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={34} fill={PAL.cream}>Ella</text>
        <text x={336} y={438} fontFamily="Arial, sans-serif" fontSize={24} fill={PAL.muted}>visto por última vez hace 8 meses</text>
        <rect x={250} y={540} width={420} height={78} rx={26} fill={PAL.muted} opacity={0.7} />
        <text x={276} y={590} fontFamily="Arial, sans-serif" fontSize={28} fill={PAL.cream}>Nos vemos pronto</text>
        <rect x={236} y={1200} width={500} height={84} rx={42} fill={PAL.deep} />
        <text x={266} y={1254} fontFamily="Arial, sans-serif" fontSize={34} fill="#ffffff">{TYPED.slice(0, Math.max(0, typed))}<tspan fill={PAL.rose}>{Math.floor(t * 2) % 2 ? '|' : ''}</tspan></text>
        <circle cx={800} cy={1242} r={44} fill={PAL.rose} />
        <path d="M 782 1242 L 818 1242 M 804 1224 L 820 1242 L 804 1260" stroke="#101321" strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* the finger stays over the send button */}
        <g transform={`translate(${800 + 4 * Math.sin(t * 1.2)} ${1330 - 22 * ease(prog(lt, 1.8, 2.6))})`} opacity={prog(lt, 1.6, 2.2)}>
          <rect x={-22} y={0} width={44} height={150} rx={22} fill="#d9a882" stroke="#2a1c12" strokeWidth={4} />
          <rect x={-14} y={6} width={28} height={16} rx={8} fill="#f0cfae" />
        </g>
        <rect x={214} y={354} width={652} height={992} rx={46} fill="#000" opacity={0.85 * (1 - screenOn)} />
      </g>
    }>
      <BedroomV2 t={t} />
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.night} opacity={dark} />
      {/* moonlight through the window falls on the bed */}
      <polygon points="170,1080 910,1080 700,1700 -300,1500" fill="#9fb4ff" opacity={0.1 + 0.08 * (1 - screenOn)} style={{mixBlendMode: 'screen'}} />
      <Layer depth={1}>
        <g transform={`translate(${ox} ${oy}) rotate(-90) scale(0.8)`}>
          <Character uid="n4" look={him} x={0} y={0} headScale={HS} view="profile" pose={pose} e={e} prop="phone" />
        </g>
        {/* the screen lights part of his face and the pillow */}
        <circle cx={ox - 0.8 * 600} cy={oy - 80} r={260} fill="url(#n-cool)" opacity={0.7 * screenOn} style={{mixBlendMode: 'screen'}} />
      </Layer>
    </Frame>
  );
};

/* ===================== 5. Un aroma familiar (27.0 – 34.7) ===================== */
const S5: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const turn = ease(prog(lt, 2.2, 3.6));
  const walkAmp = 1 - ease(prog(lt, 1.6, 2.4));
  const x = 150 + 150 * Math.min(1, lt / 2.0);
  const p = lt * 2 * Math.PI * 1.0;
  const view: 'front' | 'profile' = lt > 2.6 && lt < 3.2 ? 'front' : 'profile';
  const facing = lt > 3.2 ? -1 : 1;
  const e = eye(mixExpr(mixExpr(EXPR.sad, E.doubt, prog(lt, 2.0, 3.0)), E.vulnerable, prog(lt, 5.2, 6.4)), t, 0.4);
  const pose = stand({...walk(p, walkAmp), headTilt: lerp(6, 0, turn) + 4 * prog(lt, 5.4, 7.0), headTurn: 0.2, lean: 1 + 2 * prog(lt, 5.4, 7)});
  // she / stranger far away (walking left, from behind)
  const sx = lerp(80, 20, prog(lt, 3.0, 5.4));
  const reveal = ease(prog(lt, 5.0, 5.8));
  const memory = ease(prog(lt, 3.4, 4.2)) * (1 - ease(prog(lt, 5.2, 6.0)));
  const cam = {x: lerp(x + 140, x + 100, turn), y: 1200, zoom: lerp(1.0, 1.6, ease(prog(lt, 2.2, 3.3))) * (1 - 0.35 * ease(prog(lt, 5.2, 7.2))) + 0.35 * ease(prog(lt, 5.2, 7.2)) * 1.0};
  return (
    <Frame cam={cam} overlay={
      <g opacity={memory}>
        <rect x={150} y={260} width={780} height={780} rx={46} fill="#2a1d1a" stroke={PAL.rose} strokeWidth={4} />
        <rect x={156} y={266} width={768} height={768} rx={42} fill="#f5c88c" opacity={0.85} />
        <circle cx={540} cy={520} r={260} fill="url(#n-glow)" />
        <g transform="translate(540 960) scale(0.62)">
          <Character uid="n5m1" look={him} x={-110} y={0} headScale={HS} pose={stand({armF: [60, 54], armB: [30, 50], lean: 4, headTilt: 8})} e={EXPR.tender} />
          <Character uid="n5m2" look={her} x={110} y={0} headScale={HS} facing={-1} pose={stand({armF: [60, 54], armB: [30, 50], lean: 4, headTilt: -8})} e={EXPR.inLove} />
        </g>
      </g>
    }>
      <StreetV t={t} />
      <Layer depth={1}>
        <Character uid="n5" look={him} x={x} y={1720} headScale={HS} facing={facing} view={view} pose={pose} e={e} light={{side: facing, key: '#ffd9a0', keyAmt: 0.25, shade: '#101321', shadeAmt: 0.5}} />
        {/* the figure he thinks is her: seen from behind, then not her */}
        <g opacity={(prog(lt, 3.0, 3.8)) * (1 - reveal)} filter="url(#n-blurS)">
          <Character uid="n5g" look={her} x={sx} y={1540} scale={0.8} headScale={HS} back pose={stand({...walk(lt * 5.5, 0.9)})} e={EXPR.neutral} />
        </g>
        <g opacity={reveal}>
          <Character uid="n5s" look={stranger} x={sx - 10} y={1540} scale={0.8} headScale={HS} view="profile" facing={-1} pose={stand({...walk(lt * 5.5, 0.6), headTurn: 0.4})} e={EXPR.neutral} />
        </g>
        {/* a person with an umbrella passes close to him (foreground, defocused) */}
        <g transform={`translate(${1500 - (lt - 0.6) * 520} 1760) scale(1.1)`} filter="url(#n-blurS)" opacity={0.9}>
          <path d="M -90 -330 Q 0 -420 90 -330 Z" fill="#9385A6" />
          <line x1={0} y1={-330} x2={0} y2={-110} stroke="#0b0d18" strokeWidth={6} />
          <ellipse cx={0} cy={-150} rx={20} ry={24} fill="#161a30" />
          <rect x={-24} y={-128} width={48} height={110} rx={18} fill="#1b2036" />
          <path d="M -10 -18 L -14 60 M 10 -18 L 14 60" stroke="#161a30" strokeWidth={14} strokeLinecap="round" />
        </g>
      </Layer>
    </Frame>
  );
};

/* ===================== 6. Dejar ir (34.7 – 47.4) ===================== */
const S6: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const heX = 330;
  const sheX = 700;
  const reachShe = ease(prog(lt, 2.6, 4.4));
  const reachHe = ease(prog(lt, 3.2, 4.9));
  const lower = ease(prog(lt, 9.0, 11.0));
  const fade = 1 - ease(prog(lt, 5.8, 7.6));
  const cold = ease(prog(lt, 5.6, 8.4));
  const aHe: [number, number] = [lerp(lerp(10, 18, reachHe), 6, lower), lerp(lerp(4, 6, reachHe), 8, lower)];
  const aShe: [number, number] = [lerp(10, 18, reachShe), lerp(4, 6, reachShe)];
  const he = stand({armF: aHe, armB: [-8, 6], headTilt: lerp(0, 4, reachHe) + lerp(0, 12, prog(lt, 9, 11.4)), lean: lerp(1, 4, reachHe), headTurn: 0.35, breath: Math.sin(t * 1.3) + 1.6 * Math.sin(Math.PI * prog(lt, 9.6, 11.4))});
  const she = stand({armF: aShe, armB: [-8, 6], headTilt: 2, headTurn: 0.35, breath: Math.sin(t * 1.4 + 1)});
  const eh = eye(mixExpr(mixExpr(EXPR.tender, E.vulnerable, prog(lt, 5.4, 8)), EXPR.holdingTears, prog(lt, 10.2, 12.4)), t, 0.6);
  const es = eye(EXPR.tender, t, 1.2);
  const mid = hand(heX, 1660, [18, 6], false);
  const detail = ease(prog(lt, 3.8, 4.8)) * (1 - ease(prog(lt, 6.6, 7.6)));
  const hhe = headPos(heX, 1660, false);
  const eyes = ease(prog(lt, 10.4, 12.2));
  const cam = {
    x: lerp(lerp(540, mid.x + 30, detail), hhe.x + 6, eyes),
    y: lerp(lerp(1180, mid.y, detail), hhe.y - 4, eyes),
    zoom: lerp(lerp(kf(lt, [[0, 1.0], [3, 1.1]]), 2.5, detail), 5.2, eyes),
  };
  return (
    <Frame cam={cam}>
      <ParkV2 t={t} />
      <Layer depth={1}>
        <g opacity={fade}>
          <Character uid="n6w" look={her} x={sheX} y={1660} headScale={HS} facing={-1} pose={she} e={es} light={{side: -1, key: '#ffc27a', keyAmt: 0.4 * (1 - cold), shade: '#4a2a3a', shadeAmt: 0.3}} />
        </g>
        <Character uid="n6h" look={him} x={heX} y={1660} headScale={HS} pose={he} e={eh} light={{side: 1, key: cold > 0.5 ? '#9fb4ff' : '#ffc27a', keyAmt: 0.3, shade: '#252B45', shadeAmt: 0.3 + 0.2 * cold}} />
      </Layer>
      <ParkFrontV2 />
      {/* warm golden light turns cold and desaturated */}
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.deep} opacity={0.5 * cold} style={{mixBlendMode: 'multiply'}} />
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.lavender} opacity={0.22 * cold} style={{mixBlendMode: 'soft-light'}} />
    </Frame>
  );
};

/* ===================== 7. Aprender a vivir con el recuerdo (47.4 – 61.27) ===================== */
const S7: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const walkP = clamp(lt / 3.4);
  const x = lerp(-120, 360, ease(walkP));
  const sat = ease(prog(lt, 3.3, 3.9));
  const memory = ease(prog(lt, 5.2, 6.2)) * (1 - ease(prog(lt, 8.2, 9.2)));
  const breath = Math.sin(lt * 1.3) + 2.2 * Math.sin(Math.PI * prog(lt, 9.6, 11.4));
  const e = eye(mixExpr(mixExpr(EXPR.accept, E.vulnerable, prog(lt, 4.5, 7)), E.smileSoft, prog(lt, 10.8, 12.0)), t, 0.7);
  const stp = stand({...walk(lt * 2 * Math.PI * 0.95, 1 - ease(prog(lt, 3.0, 3.4))), headTilt: 4});
  const sitP = sit({armF: [8, 40], armB: [8, 34], lean: 3, headTilt: lerp(6, -4, prog(lt, 9.6, 11.4)), headTurn: 0.4, breath});
  const cam = {x: kf(lt, [[0, 200], [4, 420], [13.87, 540]]), y: kf(lt, [[0, 1200], [13.87, 1150]]), zoom: kf(lt, [[0, 1.5], [4, 1.4], [13.87, 0.86]])};
  return (
    <Frame cam={cam}>
      <ParkV2 t={t} />
      {/* dawn: lavender and rose instead of the golden sunset */}
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.lavender} opacity={0.32} style={{mixBlendMode: 'soft-light'}} />
      <rect x={-700} y={-300} width={2600} height={2800} fill={PAL.deep} opacity={0.18} style={{mixBlendMode: 'multiply'}} />
      <Layer depth={1}>
        <g opacity={1 - sat}>
          <Character uid="n7w" look={him} x={x} y={1472} headScale={HS} pose={stp} e={e} light={{side: 1, key: '#f1d5b5', keyAmt: 0.3, shade: '#252B45', shadeAmt: 0.4}} />
        </g>
        <g opacity={sat}>
          <Character uid="n7s" look={him} x={360} y={1472} headScale={HS} pose={sitP} e={e} light={{side: 1, key: '#f1d5b5', keyAmt: 0.3, shade: '#252B45', shadeAmt: 0.4}} />
        </g>
        {/* the memory of her, sitting where she used to */}
        <g opacity={0.5 * memory}>
          <Character uid="n7m" look={her} x={640} y={1472} headScale={HS} pose={sit({armF: [8, 40], armB: [8, 34], lean: 2, headTilt: -10, headTurn: 0.5})} e={EXPR.tender} />
        </g>
      </Layer>
      <ParkFrontV2 />
    </Frame>
  );
};

/* ===================== film ===================== */
const renderScene = (i: number, t: number) => {
  const lt = t - SCENES[i].start;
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

type Kind = 'dissolve' | 'whip' | 'wipe';
const TRANSITIONS: {at: number; kind: Kind; len: number}[] = [
  {at: 9.6, kind: 'dissolve', len: 0.9}, // photo -> memory
  {at: 15.6, kind: 'wipe', len: 0.6}, // memory -> station (the train passes)
  {at: 20.8, kind: 'dissolve', len: 0.9}, // cold platform -> dark bedroom
  {at: 27.0, kind: 'dissolve', len: 0.8}, // black screen -> street
  {at: 34.7, kind: 'dissolve', len: 0.8}, // street -> memory
  {at: 47.4, kind: 'dissolve', len: 1.0}, // memory fades into dawn
];
const clipFor = (kind: Kind, p: number): React.CSSProperties => (kind === 'wipe' ? {clipPath: `inset(0 ${100 - p * 100}% 0 0)`} : kind === 'dissolve' ? {opacity: p} : {});

const Subtitles: React.FC<{t: number}> = ({t}) => {
  const c = CHUNKS.find((x) => t >= x.from - 0.05 && t <= x.to + 0.3);
  if (!c) return null;
  const a = clamp((t - (c.from - 0.05)) / 0.14);
  const ws = c.words.map((w) => w.text);
  const half = Math.ceil(ws.length / 2);
  const rows = ws.length > 3 ? [ws.slice(0, half), ws.slice(half)] : [ws];
  return (
    <div style={{position: 'absolute', left: 90, right: 150, top: 1390, textAlign: 'center', fontFamily: 'Arial Black, Arial, Helvetica, sans-serif', fontWeight: 900, fontSize: 62, lineHeight: 1.16, clipPath: `inset(0 ${100 - a * 100}% 0 0)`}}>
      {rows.map((row, r) => (
        <div key={r}>
          {row.map((w, i) => {
            const idx = r * half + i;
            const key = KEYWORDS.some((k) => w.toLowerCase().replace(/[^a-záéíóúñ]/g, '').includes(k));
            const on = t >= (c.words[idx]?.start ?? 0) && t <= (c.words[idx]?.end ?? 0) + 0.12;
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

export const NeoFilm: React.FC = () => {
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
            <AbsoluteFill>{renderScene(k, t)}</AbsoluteFill>
            <AbsoluteFill style={clipFor(tr.kind, p)}>{renderScene(k + 1, t)}</AbsoluteFill>
          </>
        );
      })() : (
        <AbsoluteFill>{renderScene(idx, t)}</AbsoluteFill>
      )}
      <Subtitles t={t} />
      <Audio src={staticFile('neo/mezcla.wav')} />
    </AbsoluteFill>
  );
};

export const NEO_FRAMES = Math.ceil(DURATION * FPS);
