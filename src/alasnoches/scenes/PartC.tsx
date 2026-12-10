import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {lerp, prog} from '../../por-esos-ojos/core/anim';
import {C, Plane, camKf} from '../../colapso/scenes/Stage';
import {FACE, faceAt} from '../../colapso/components/ParamFace';
import {INK} from '../../colapso/components/Stickman';
import {Her, Him, walkPose} from '../../aquelnap/components/Cast';
import {CityAbove, FutureCard, Glow} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {GARDEN, NIGHT, SCENES, WARM, wordAt, wordEnd} from '../data/timeline';
import {AngelGarden, GARDEN_Y, STATUE} from '../env/Garden';
import {BedTop, Blanket, DuvetTop, HER_ROOM, HerRoom, HisRoom, ROOM, TOP} from '../env/Rooms';
import {Banner, ChatCard, typedAt} from '../components/Phone';
import {Band, Dissolve, HuggedPillow, Screen, cl, talking} from './common';

const N = NIGHT;
const Wm = WARM;
const G = GARDEN;

/* ================================================================== 08 — typing, deleting, not sending */
export const S08: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[7];
  const t0 = sc.from;
  const antes = wordEnd(8, 'antes.');
  const lower = antes - 0.5;
  const typed = typedAt(t, [
    [t0 + 0.3, 'Hola, ¿cómo estás?'],
    [t0 + 2.0, ''],
    [t0 + 2.6, 'Te extraño mucho'],
    [t0 + 3.9, ''],
    [t0 + 4.4, '¿Podemos hablar?'],
    [lower - 0.25, ''],
  ]);
  const chatK = prog(t, t0, t0 + 0.4) * (1 - prog(t, lower, lower + 0.5));
  const phone = 1 - prog(t, lower, lower + 0.6);
  const face = faceAt(t, [
    [t0, 'insecure', {bags: 0.6}],
    [t0 + 1.6, 'hope', {bags: 0.5, smile: 0.1}],
    [t0 + 2.2, 'insecure', {bags: 0.6}],
    [t0 + 3.6, 'sad', {bags: 0.6}],
    [t0 + 4.5, 'insecure', {bags: 0.6, tremble: 0.5}],
    [lower + 0.4, 'sad', {bags: 0.7, wet: 0.6}],
  ]);
  const cam = camKf(t, [
    [t0 - 0.3, C(540, 1087 - 300 / 1.35, 1.35)],
    [lower, C(540, 1087 - 300 / 1.45, 1.45)],
    [sc.to + 0.3, C(540, 1087 - 40 / 2.3, 2.3)],
  ]);
  const fingerTap = Math.abs(Math.sin(t * 13)) * (typed.length > 0 ? 1 : 0) * phone;
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <HisRoom t={t} v={3} clock="3:02" lamp={0.2} monitor={0} cal={6} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={face} phone={phone} gaze={t < lower ? {x: Math.sin(t * 0.9) * 0.15, y: 0.8} : {x: -0.6, y: 0.6}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 4 + 6 * (1 - phone) + fingerTap, lean: 2 * (1 - phone), handL: phone < 0.5 ? {x: -60, y: -420} : undefined, handR: phone < 0.5 ? {x: 80, y: -415} : undefined}} rim={1.3 * phone + 0.4} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
        <Blanket t={t} y={70} />
      </Plane>
      <ChatCard
        top={150}
        left={250}
        width={580}
        k={chatK}
        status="últ. vez hace 168 días"
        msgs={[
          {me: false, text: 'jaja te quiero tonto ♥', when: '8 FEB'},
          {me: true, text: 'yo más 🌙'},
          {me: true, text: 'te extraño', when: 'HOY 3:46'},
        ]}
        typed={typed}
        caret={Math.sin(t * 9) > 0}
      />
    </AbsoluteFill>
  );
};

/* ================================================================== 09 — the dream: she writes, knocks, he opens, hug, the room blooms */
export const S09: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[8];
  const t0 = sc.from;
  const notif = t0 + 0.15;
  const buscarte = wordAt(9, 'buscarte,');
  const desea = wordAt(9, 'desea');
  const quiere = wordAt(9, 'quiere');
  const knock = buscarte + 0.2;
  const stand = knock + 0.25;
  const walkA = stand + 0.3;
  const walkB = desea + 0.5;
  const open = walkB + 0.05;
  const hugAt = quiere + 0.25;
  const bloom = prog(t, hugAt, sc.to + 0.4);
  // he goes from the bed to the door
  const doorStop = ROOM.doorX - 230;
  const x = t < walkA ? ROOM.x : t < walkB ? lerp(ROOM.x, doorStop, (t - walkA) / (walkB - walkA)) : doorStop;
  const seat = 1 - prog(t, stand, walkA);
  const walking = t > walkA && t < walkB ? (t - walkA) * 7 : undefined;
  const hug = prog(t, hugAt - 0.3, hugAt + 0.25);
  const herX = ROOM.doorX - 20 - 60 * hug;
  const hx = x + 70 * hug;
  const face = faceAt(t, [
    [t0, 'sad', {bags: 0.6}],
    [notif + 0.2, 'surprise', {bags: 0.5}],
    [notif + 0.8, 'confused', {bags: 0.4}],
    [knock, 'hope', {bags: 0.3}],
    [open + 0.3, 'surprise', {mouthO: 0.4, bags: 0.2}],
    [open + 0.8, 'smile', {bags: 0.1}],
    [hugAt + 0.2, 'tender', {bags: 0}],
  ]);
  const doorK = prog(t, open, open + 0.5);
  const cam = camKf(t, [
    [t0 - 0.3, C(ROOM.x, 1120, 1.35)],
    [knock, C(ROOM.x, 1100, 1.45)],
    [walkA + 0.2, C(ROOM.x + 300, 1200, 1.1)],
    [walkB, C(doorStop + 140, 1220, 1.1)],
    [hugAt, C(doorStop + 100, 1190, 1.4)],
    [sc.to + 0.4, C(doorStop + 100, 1170, 1.6)],
  ]);
  const room = 1 - bloom;
  const chars = (
    <g>
      {doorK > 0 && (
        <Her x={herX} y={ROOM.feetY} t={t} seed={7} face={faceAt(t, [[open, 'smile'], [open + 0.6, 'tender'], [hugAt + 0.3, 'tender', {happy: 0.9}]])} closeEyes={hug > 0.6 ? 1 : 0} gaze={{x: -0.7, y: 0}} pose={{tilt: -8 * hug, headX: -10 * hug, handL: hug > 0.02 ? {x: lerp(-96, -240, hug), y: lerp(-274, -440, hug)} : undefined}} rim={2} rimColor={Wm.gold} lightSide={-1} />
      )}
      <Him x={hx} y={ROOM.feetY} t={t} seed={3} face={face} closeEyes={hug > 0.6 ? 1 : 0} walking={walking} phone={t < stand ? 1 : 0} gaze={t < knock ? {x: 0, y: 0.75} : t < walkA ? {x: 0.9, y: 0} : {x: 0.8, y: 0}} pose={{...(walking === undefined ? {} : walkPose(walking)), seat, seatH: ROOM.bedSeat, tilt: 6 * hug, headX: 10 * hug, handR: hug > 0.02 ? {x: lerp(96, 240, hug), y: lerp(-274, -460, hug)} : undefined}} rim={1.4} rimColor={doorK > 0.3 ? Wm.gold : N.cyan} lightSide={doorK > 0.3 ? 1 : -1} shadow={room > 0.5} />
    </g>
  );
  return (
    <AbsoluteFill>
      {room > 0 && (
        <AbsoluteFill style={{opacity: room}}>
          <Plane cam={cam}>
            <HisRoom t={t} v={3} clock="3:33" lamp={0.2} monitor={0} cal={6} door={doorK} doorLight={doorK} phoneStand={0} />
          </Plane>
        </AbsoluteFill>
      )}
      {bloom > 0 && (
        <AbsoluteFill style={{opacity: bloom}}>
          <Plane cam={C(cam.x - doorStop - 70 + STATUE.x, cam.y - ROOM.feetY + GARDEN_Y + 30, cam.zoom)}>
            <AngelGarden t={t} grow={bloom} gold={1} statue={0.6} />
          </Plane>
        </AbsoluteFill>
      )}
      <Plane cam={cam}>
        {chars}
        {/* knock knock */}
        {t > knock - 0.05 && t < knock + 0.9 &&
          [0, 1].map((i) => {
            const q = prog(t, knock + i * 0.25, knock + i * 0.25 + 0.5);
            return (
              <text key={i} x={ROOM.doorX - 40 + i * 60} y={1180 - i * 50 - q * 30} fontFamily="Montserrat, sans-serif" fontWeight={900} fontSize={60} fill={Wm.white} opacity={Math.sin(q * Math.PI)} textAnchor="middle" style={{filter: `drop-shadow(0 0 10px ${Wm.gold})`}}>
                TOC
              </text>
            );
          })}
        {bloom > 0 &&
          Array.from({length: 26}).map((_, i) => {
            const q = (t * 0.3 + i * 0.13) % 1;
            return <circle key={i} cx={doorStop + 100 + Math.cos(i * 2.4) * (200 + q * 300)} cy={1300 + Math.sin(i * 2.4) * (200 + q * 200) - q * 200} r={4 + (i % 3) * 2} fill={i % 2 ? Wm.gold : '#FFFFFF'} opacity={bloom * Math.sin(q * Math.PI)} />;
          })}
      </Plane>
      <Banner top={190} k={prog(t, notif, notif + 0.25) * (1 - prog(t, knock - 0.2, knock + 0.2))} title="Ella 🌙" body="¿Estás despierto? Te extraño…" glow={Wm.gold} />
    </AbsoluteFill>
  );
};

/* ================================================================== 10 — only in your head: she turns into light, match cut to the pillow */
export const S10: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[9];
  const t0 = sc.from;
  const cabeza = wordAt(10, 'cabeza.');
  const fade = prog(t, t0 + 0.4, t0 + 1.6); // she loses her light
  const dis = prog(t, t0 + 0.9, t0 + 2.4); // particles
  const cut = cabeza - 0.25; // match cut to the bed
  const cold = prog(t, t0 + 0.8, cut);
  const hx = ROOM.doorX - 230 + 70;
  const herX = ROOM.doorX - 80;
  const face = faceAt(t, [
    [t0, 'tender'],
    [t0 + 1.0, 'tender', {happy: 0.3}],
    [t0 + 1.6, 'confused'],
    [cut + 0.2, 'confused', {bags: 0.4}],
    [sc.to, 'sad', {bags: 0.6, wet: 0.7}],
  ]);
  const eyesOpen = prog(t, t0 + 1.0, t0 + 1.5);
  const arms = 1 - prog(t, t0 + 2.2, t0 + 2.6) * 0.15;
  // the camera keeps his head at the same screen spot across the cut
  const zoom = lerp(1.6, 1.75, prog(t, t0, sc.to));
  const headStand = {x: hx, y: ROOM.feetY - 563};
  const headBed = {x: ROOM.x, y: ROOM.feetY - (ROOM.bedSeat + 214 + 119)};
  const camStand = C(headStand.x + 30, headStand.y + 110, zoom);
  const camBed = C(headBed.x + 30, headBed.y + 110, zoom);
  const after = t >= cut;
  const handR = {x: 240 * arms, y: -460 + 0 * arms};
  return (
    <AbsoluteFill>
      {!after && (
        <>
          <Plane cam={C(camStand.x - hx + STATUE.x, camStand.y - ROOM.feetY + GARDEN_Y + 30, zoom)}>
            <AngelGarden t={t} grow={1} gold={1 - cold} statue={0.6} />
          </Plane>
          <AbsoluteFill style={{background: N.midnight, opacity: cold * 0.55}} />
          <Plane cam={camStand}>
            <g opacity={1 - fade * 0.85}>
              <Her x={herX} y={ROOM.feetY} t={t} seed={7} face={FACE.tender} closeEyes={1} gaze={{x: -0.7, y: 0}} pose={{tilt: -8, headX: -10, handL: {x: -240, y: -440}}} rim={2 * (1 - fade)} rimColor={Wm.gold} lightSide={-1} />
            </g>
            <Dissolve x={herX} y={ROOM.feetY - 80} w={300} h={700} k={dis * 1.3} t={t} color={Wm.gold} />
            <Him x={hx} y={ROOM.feetY} t={t} seed={3} face={face} closeEyes={1 - eyesOpen} gaze={{x: 0.6, y: 0}} pose={{tilt: 6 * arms, headX: 10 * arms, handR}} rim={1.4} rimColor={cold > 0.5 ? N.cyan : Wm.gold} lightSide={1} />
          </Plane>
        </>
      )}
      {after && (
        <Plane cam={camBed}>
          <HisRoom t={t} v={3} clock="3:34" lamp={0} monitor={0} cal={6} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={face} gaze={{x: lerp(0.6, 0.2, prog(t, cut, sc.to)), y: lerp(0, 0.4, prog(t, cut, sc.to))}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6, headX: 10, handR: {x: 200, y: -460 + 380 - 380}, handL: {x: 60, y: -300}}} rim={1.3} rimColor={N.cyan} lightSide={-1} shadow={false} overHead={<HuggedPillow x={140} y={-ROOM.bedSeat - 214 + 120} />} />
          <Blanket t={t} y={70} />
        </Plane>
      )}
      {/* white flash on the cut */}
      <AbsoluteFill style={{background: '#E8F0FF', opacity: Math.max(0, 1 - Math.abs(t - cut) / 0.18) * 0.7, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

/* ================================================================== 11 — two lives (split): he can't change what she feels */
export const S11: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[10];
  const t0 = sc.from;
  const cambiar = wordAt(11, 'cambiar');
  const breathe = prog(t, cambiar - 0.6, cambiar + 0.6);
  const himFace = faceAt(t, [
    [t0, 'sad', {bags: 0.6, wet: 0.5}],
    [cambiar - 0.6, 'insecure', {bags: 0.6}],
    [cambiar + 0.6, 'sad', {bags: 0.6, lid: 0.5}],
    [sc.to, 'wistful', {bags: 0.6, smile: -0.1}],
  ]);
  const waterK = prog(t, t0 + 0.2, t0 + 0.6) * (1 - prog(t, cambiar + 0.4, cambiar + 0.8));
  const herX = lerp(980, 1000, waterK);
  const dance = t > cambiar + 0.6 ? Math.sin((t - cambiar) * 5) : 0;
  return (
    <AbsoluteFill style={{background: '#0A0820'}}>
      <Band top={0} height={956}>
        <Plane cam={C(ROOM.x, 1087 + 440 / 1.45, 1.45)}>
          <HisRoom t={t} v={3} clock="3:40" lamp={0} monitor={0} cal={6} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={himFace} phone={1 - prog(t, sc.to - 1.2, sc.to - 0.6)} gaze={{x: 0, y: 0.75}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 6, bob: -breathe * 6 * Math.sin(Math.PI * breathe)}} rim={1.2} rimColor={N.cyan} lightSide={-1} shadow={false} />
          <Blanket t={t} y={70} />
        </Plane>
      </Band>
      <Band top={964} height={956}>
        <Plane cam={C(herX - 120, HER_ROOM.feetY - 563 - 480 / 1.3 + 50, 1.3)}>
          <HerRoom t={t} />
          <Her x={herX} y={HER_ROOM.feetY} t={t} seed={7} face={faceAt(t, [[t0, 'smile'], [cambiar + 0.6, 'happy']])} talk={talking(t, cambiar + 0.7, sc.to, 0.5)} gaze={{x: 0.6, y: waterK > 0.5 ? 0.4 : 0}} headphones={t > cambiar + 0.4 ? 1 : 0} pose={{tilt: dance * 6, lean: dance * 2, handR: waterK > 0.1 ? {x: 150, y: -420} : undefined}} rim={1.4} rimColor={Wm.gold} lightSide={-1} />
          {/* watering can pouring on the plant */}
          {waterK > 0.05 && (
            <g transform={`translate(${herX + 160} ${HER_ROOM.feetY - 440}) rotate(${20 * waterK})`} opacity={waterK}>
              <rect x={-30} y={-30} width={70} height={56} rx={12} fill="#7AD4B0" stroke={INK} strokeWidth={5} />
              <path d="M 40 -10 L 100 -40" stroke={INK} strokeWidth={10} />
              {[0, 1, 2].map((k) => <circle key={k} cx={104 + k * 4} cy={-30 + ((t * 300 + k * 30) % 90)} r={4} fill="#9FD8FF" />)}
            </g>
          )}
        </Plane>
      </Band>
      <Screen>
        <rect x={0} y={956} width={1080} height={8} fill={N.violet} />
        <rect x={0} y={930} width={1080} height={60} fill={N.violet} opacity={0.35} filter="url(#blur14)" />
      </Screen>
    </AbsoluteFill>
  );
};

/* ================================================================== 12 — the angel garden: memories turn to petals */
export const S12walk: React.FC<{t: number; t1: number}> = ({t, t1}) => {
  const sc = SCENES[11];
  const t0 = sc.from;
  const walkEnd = t1 - 1.6;
  const x = lerp(-520, STATUE.x, Math.min(1, (t - t0) / (walkEnd - t0)));
  const walking = t < walkEnd ? (t - t0) * 4.5 : undefined;
  const grow = lerp(0.25, 1, prog(t, t0, t1));
  const mems: [string, number, number, number][] = [
    ['mar', t0 + 0.9, -320, 980],
    ['despertar', t0 + 2.2, 120, 900],
    ['bailar', t0 + 3.5, 520, 1000],
    ['montaña', t0 + 4.7, 860, 860],
  ];
  const reveal = prog(t, walkEnd - 0.4, t1);
  const cam = camKf(t, [
    [t0 - 0.3, C(-320, 420, 1.1)],
    [t0 + 1.2, C(-360, 1240, 1.15)],
    [walkEnd - 0.6, C(STATUE.x - 60, 1230, 1.1)],
    [t1 + 0.3, C(STATUE.x, 1000, 0.82)],
  ]);
  const next = mems.find((m) => t < m[1] + 1.4);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <AngelGarden t={t} grow={grow} />
        {mems.map(([kind, at, mx, my], i) => {
          const k = prog(t, at - 0.3, at + 0.3);
          const burst = prog(t, at + 0.9, at + 1.6);
          return (
            <g key={kind}>
              <g opacity={1 - burst}>
                <FutureCard x={mx} y={my - burst * 40} w={260} h={200} k={k * (1 - burst * 0.4)} kind={kind} t={t} tilt={i % 2 ? 5 : -5} />
              </g>
              {burst > 0 &&
                burst < 1 &&
                Array.from({length: 22}).map((_, j) => {
                  const a = j * 0.9;
                  const rr = 40 + burst * 300;
                  return <ellipse key={j} cx={mx + Math.cos(a) * rr} cy={my + Math.sin(a) * rr * 0.6 - burst * 200} rx={12} ry={6} fill={j % 2 ? '#F4A0B0' : G.halo} opacity={1 - burst} transform={`rotate(${j * 40 + burst * 200} ${mx + Math.cos(a) * rr} ${my})`} />;
                })}
            </g>
          );
        })}
        <Him x={x} y={GARDEN_Y + 40} t={t} seed={3} back={reveal > 0.5} face={faceAt(t, [[t0, 'tired', {bags: 0.6}], [t0 + 1, 'wistful', {bags: 0.6}]])} walking={walking} gaze={next ? {x: Math.max(-0.9, Math.min(0.9, (next[2] - x) / 300)), y: -0.4} : {x: 0, y: -0.7}} pose={{tilt: 5}} rim={1.4} rimColor={G.halo} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};
export const S12face: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const sc = SCENES[11];
  const deseando = wordAt(12, 'deseando');
  const face = faceAt(t, [
    [t0, 'wistful', {bags: 0.6, wet: 0.5}],
    [deseando - 0.6, 'sad', {bags: 0.6, wet: 0.9}],
    [deseando + 0.2, 'sad', {bags: 0.6, wet: 1, tear: 0.4, tremble: 0.3}],
    [sc.to - 0.1, 'cry', {bags: 0.6, tear: 1}],
  ]);
  const cam = camKf(t, [
    [t0 - 0.3, C(STATUE.x, GARDEN_Y - 560, 2.0)],
    [sc.to + 0.3, C(STATUE.x, GARDEN_Y - 560, 2.5)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={C(STATUE.x, 800, 1.2)} blur={6}>
        <AngelGarden t={t} grow={1} />
      </Plane>
      <Plane cam={cam}>
        <Glow x={STATUE.x} y={GARDEN_Y - 900} r={500} c={G.halo} o={0.35} />
        <Him x={STATUE.x} y={GARDEN_Y + 40} t={t} seed={3} face={face} gaze={{x: 0, y: -0.75}} pose={{tilt: -3}} rim={1.8} rimColor={G.halo} lightSide={1} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 13 — the same bed: then together, now alone */
export const S13: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[12];
  const t0 = sc.from;
  const ahora = wordAt(13, 'ahora');
  const falta = wordAt(13, 'falta.');
  const gone = prog(t, ahora - 0.2, ahora + 1.3);
  const cold = prog(t, ahora, ahora + 1.6);
  const warm = 1 - cold;
  const face = faceAt(t, [
    [t0, 'tender'],
    [t0 + 1.2, 'happy'],
    [ahora - 0.2, 'tender'],
    [ahora + 0.9, 'wistful'],
    [ahora + 1.8, 'sad', {wet: 0.9}],
    [falta - 0.2, 'sad', {wet: 1, tear: 0.35, tremble: 0.4}],
    [sc.to + 0.2, 'cry', {tear: 1}],
  ]);
  const herFace = faceAt(t, [[t0, 'happy'], [t0 + 1.4, 'tender']]);
  const headY = TOP.feetY - 563;
  const cam = camKf(t, [
    [t0 - 0.3, C(550, 1400, 1.05)],
    [ahora, C(530, 1360, 1.25)],
    [falta - 0.3, C(TOP.leftX + 20, headY + 60, 2.2)],
    [sc.to + 0.3, C(TOP.leftX + 10, headY + 30, 2.9)],
  ]);
  return (
    <AbsoluteFill>
      <Plane cam={cam}>
        <BedTop t={t} warm={warm} />
        <Him x={TOP.leftX} y={TOP.feetY} t={t} seed={3} face={face} talk={talking(t, t0 + 0.4, t0 + 1.4, 0.6)} gaze={{x: lerp(0.7, 0.4, cold), y: lerp(0, -0.3, cold)}} pose={{tilt: lerp(8, 2, cold), headX: lerp(8, 0, cold), handR: warm > 0.5 ? {x: 200, y: -440} : undefined}} rim={1.2} rimColor={warm > 0.5 ? Wm.gold : N.cyan} lightSide={1} shadow={false} />
        {gone < 1 && (
          <g opacity={1 - gone}>
            <Her x={TOP.rightX - 30} y={TOP.feetY + 20} t={t} seed={7} face={herFace} talk={talking(t, t0 + 1.3, t0 + 2.6, 0.6)} gaze={{x: -0.7, y: 0}} pose={{tilt: -16, headX: -40, handL: {x: -210, y: -420}}} rim={1.6} rimColor={Wm.gold} lightSide={-1} shadow={false} />
          </g>
        )}
        <DuvetTop t={t} warm={warm} her={1 - gone} />
        <Dissolve x={TOP.rightX} y={1420} w={260} h={380} k={gone * 1.2} t={t} color={Wm.gold} />
      </Plane>
    </AbsoluteFill>
  );
};

/* ================================================================== 14 — the window: one last night? */
export const S14: React.FC<{t: number}> = ({t}) => {
  const sc = SCENES[13];
  const t0 = sc.from;
  const si = wordAt(14, 'si');
  const por = wordAt(14, 'por');
  const rise = prog(t, t0, t0 + 0.6);
  const backAt = t0 + 0.9;
  const ghost = prog(t, si - 0.1, si + 0.5) * (1 - prog(t, por - 0.6, por));
  const through = prog(t, por - 0.4, por + 1.2);
  if (t < backAt) {
    // he stands up from the bed
    return (
      <AbsoluteFill>
        <Plane cam={C(ROOM.x, 1180, 1.25)}>
          <HisRoom t={t} v={3} clock="3:41" lamp={0} monitor={0} cal={6} />
          <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={faceAt(t, [[t0, 'sad', {bags: 0.6, wet: 0.7}], [t0 + 0.8, 'wistful', {bags: 0.6}]])} gaze={{x: -0.3, y: -0.4}} pose={{seat: 1 - rise, seatH: ROOM.bedSeat, tilt: 4}} rim={1.2} rimColor={N.cyan} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
    );
  }
  const walk = prog(t, backAt, backAt + 1.2);
  const s = lerp(1.15, 1.0, walk);
  const cam = camKf(t, [
    [backAt, C(540, 1150, 1.15)],
    [por - 0.4, C(540, 880, 1.35)],
    [por + 1.2, C(700, 410, 4.6)],
  ]);
  return (
    <AbsoluteFill>
      {through < 1 && (
        <AbsoluteFill style={{opacity: 1 - prog(t, por + 0.6, por + 1.2)}}>
          <Plane cam={cam}>
            <HisRoom t={t} v={3} clock="3:42" lamp={0} monitor={0} cal={6} />
            {/* the memory: both of them watching this same sky */}
            {ghost > 0 && (
              <g opacity={ghost * 0.85}>
                <Glow x={540} y={1350} r={420} c={Wm.gold} o={0.35} />
                <Him x={410} y={1980} s={1.05} t={t} seed={30} back rim={2} rimColor={Wm.gold} lightSide={1} pose={{handR: {x: 140, y: -330}}} />
                <Her x={680} y={1980} s={1.05} t={t} seed={31} back rim={2} rimColor={Wm.gold} lightSide={-1} pose={{handL: {x: -140, y: -330}, tilt: -8}} />
              </g>
            )}
            <g opacity={1 - ghost}>
              <Him x={540} y={lerp(2100, 1990, walk)} s={s} t={t} seed={3} back walking={walk < 1 ? (t - backAt) * 6 : undefined} rim={1.6} rimColor={N.cyan} lightSide={1} pose={{tilt: 3}} />
            </g>
          </Plane>
        </AbsoluteFill>
      )}
      {through > 0.5 && (
        <AbsoluteFill style={{opacity: prog(t, por + 0.6, por + 1.2)}}>
          <Plane cam={camKf(t, [[por + 0.6, C(540, 700, 1.25)], [sc.to, C(540, 1080, 0.95)]])}>
            <CityAbove t={t} />
          </Plane>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ ripple: a tear falls into the next memory */
export const Ripple: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = (t - at + 0.3) / 0.9;
  if (k <= 0 || k >= 1) return null;
  return (
    <Screen>
      {[0, 1, 2].map((i) => {
        const q = Math.max(0, k - i * 0.12);
        return <circle key={i} cx={540} cy={900} r={q * 1300} fill="none" stroke="#CDEBFF" strokeWidth={14 - i * 4} opacity={(1 - q) * 0.8} />;
      })}
      <circle cx={540} cy={900} r={k * 1300} fill="#CDEBFF" opacity={(1 - k) * 0.15} />
    </Screen>
  );
};

export const _unused = {interpolate, cl, MONT};
