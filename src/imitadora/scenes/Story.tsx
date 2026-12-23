import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, StickProps} from '../../colapso/components/Stickman';
import {walkSide} from '../../mejalo/components/Actors';
import {Avenue, Cafe, lampGlow} from '../../r444/env/Sets';
import {C, Flat, Layer, Lit, bell, cams, drift, lerp, mixc, rnd, sm, smooth} from '../../r444/components/flat';
import {Dissolve, FACE, Fig, HeRaw, JACKET, Petals, Rain, Rose, SERIF, SheRaw, bachata, faceAt, run, spin} from '../components/cast';
import {B, MUSIC_END, PAL, PHRASE, T, WORDS, audio} from '../data/timeline';
import {BenchNight, Flowers, Kiosk, Living, Park, ShopWindow, Station} from '../env/Sets';
import {Backdrop, Boulevard, Chrome, GOLDL, InWindow, NIGHTL, Room1, mixL} from './Player';

const raw = (p: object) => p as unknown as StickProps;
const SEAT = 150;

/* ================================================================== 03 — the impostor: the glass remembers her smile */
export const Vitrina: React.FC<{t: number}> = ({t}) => {
  const cold = sm(t, B(20), B(24));
  const L = mixL({...GOLDL, dir: 1}, {dir: 1, color: '#9DB8E8', k: 1, tint: [0.84, 0.9, 1]}, cold);
  const give = sm(t, B(18.4), B(19.6));
  const cam = drift(cams(t, [[B(18) - 0.2, C(0, -470, 1.0)], [B(20.6), C(10, -480, 1.12)], [B(21), C(90, -545, 1.62)], [B(23.4), C(105, -555, 1.8)], [B(23.8), C(-190, -550, 1.95)], [B(26), C(-205, -560, 2.3)]]), t, 0.7);
  // reflection: the same two people, same places, but she runs the scene he remembers
  const take = sm(t, B(19.6), B(20.8));
  const refl = (
    <Layer p={0.95} o={0.86}>
      <clipPath id="pane"><rect x={-596} y={-1106} width={1192} height={952} /></clipPath>
      <g clipPath="url(#pane)">
        <g transform="translate(20 -92) scale(0.9)"><HeRaw {...raw({x: 0, y: 0, t, seed: 105, shadow: false, jacket: JACKET, turn: 0.6, gaze: {x: 0.7, y: 0}, face: {...FACE.smile, smile: 0.8}, rim: 1.6, rimColor: '#FFD890', lightSide: 1, eye: {iris: '#3A2618', iris2: '#80552F'}, pose: {handR: {x: 170, y: -400}}})} /></g>
        <g transform={`translate(${lerp(330, 300, take)} -92) scale(0.9)`}><SheRaw {...raw({x: 0, y: 0, t, seed: 107, shadow: false, turn: -0.5, gaze: {x: -0.6, y: lerp(0.4, 0, take)}, face: faceAt(t, [[B(18), 'smile'], [B(20), 'surprise', {mouthO: 0.4, smile: 0.4}], [B(21), 'happy'], [B(26), 'happy']]), wind: 0.8, rim: 1.6, rimColor: '#FFD890', lightSide: 1, eye: {iris: '#6B3E1E', iris2: '#D59A55', lashes: 1}, pose: {tilt: -7 * take, bob: 8 * Math.abs(Math.sin(t * 6.6)) * take, handL: {x: lerp(-96, -62, take), y: lerp(-300, -420, take)}, handR: {x: lerp(96, 20, take), y: lerp(-280, -400, take)}}})} /><g transform={`translate(${-62} -420) rotate(-8)`} opacity={take}><Rose /></g></g>
        <rect x={-596} y={-1106} width={1192} height={952} fill="#FFC890" opacity={0.16} />
      </g>
    </Layer>
  );
  return (
    <Flat cam={cam} light={L} soft={t > B(23.6) ? 4 : 0}>
      <ShopWindow t={t} cold={cold} glass={refl} />
      <Fig who="he" x={-330 + 60 * give} y={64} t={t} turn={0.6} rose="R" roseRot={18} gaze={{x: lerp(0.8, 0.6, sm(t, B(22), B(23))), y: 0}} face={faceAt(t, [[B(18), 'hope', {smile: 0.5}], [B(19.5), 'smile', {smile: 0.9}], [B(21.5), 'smile', {smile: 0.55}], [B(23), 'confused', {smile: 0.12, mouthO: 0}], [B(24.4), 'insecure', {smile: -0.05}], [B(25.8), 'sad', {smile: -0.3, wet: 0.5}]])} pose={{...walkSide(-60 + 60 * give, 1, 1 - give), handR: {x: lerp(110, 176, give), y: lerp(-330, lerp(-425, -330, sm(t, B(24), B(25.6))), give)}, tilt: lerp(-3, 7, sm(t, B(23), B(25))), bob: -8 * sm(t, B(24.6), B(25.6))}} />
      <Fig who="she" x={60} y={64} t={t} turn={-0.36} gaze={{x: lerp(-0.1, -0.5, sm(t, B(19), B(20))), y: 0.1}} wind={0.4} face={{...FACE.neutral, smile: -0.04, lid: 0.26, browUp: 0.05, blush: 0.05}} pose={{handL: {x: -92, y: -270}, handR: {x: 92, y: -270}, lean: 2}} />
      <Petals t={t} n={12} o={0.7 * (1 - cold)} wind={90} />
    </Flat>
  );
};

/* ================================================================== 04 — four places slide past; he keeps walking on the same spot */
export const Lugares: React.FC<{t: number}> = ({t}) => {
  const t0 = T.lugares;
  const step = 2 * (60 / 126);
  const v = 250;
  const x = v * (t - t0);
  const SETS: [React.FC<{t: number}>, Lit][] = [[({t: q}) => <Cafe t={q} w={0.75} />, {...GOLDL}], [Park, {...GOLDL, dir: 1}], [Station, {...NIGHTL, color: '#FFDDA0', k: 1.1, tint: [0.86, 0.86, 1]}], [Flowers, {...GOLDL, color: '#FFE2B0'}]];
  const pose = (i: number): React.ReactNode => {
    const s = t0 + i * step;
    const k = sm(t, s + step * 0.62, s + step * 1.12);
    const o = 0.95 * (1 - k);
    const f = {t, o, rim: 1.7, rimColor: '#FFD890', shadow: 0.2 * o};
    const X = 330;
    return (
      <>
        {i === 0 && <><Fig who="he" seed={205} x={X - 120} y={-40} s={0.9} seat={SEAT} turn={0.6} gaze={{x: 0.7, y: 0}} face={FACE.smile} {...f} /><Fig who="she" seed={207} x={X + 140} y={-40} s={0.9} seat={SEAT} turn={-0.6} gaze={{x: -0.7, y: 0}} face={FACE.happy} {...f} /></>}
        {i === 1 && <><Fig who="he" seed={205} x={X - 110} y={-20} s={0.9} turn={0.5} gaze={{x: 0.7, y: 0}} face={FACE.happy} pose={{...walkSide(170 * t, 1), handR: {x: 122, y: -262}}} {...f} /><Fig who="she" seed={207} x={X + 130} y={-20} s={0.9} turn={-0.3} gaze={{x: -0.6, y: 0}} face={FACE.smile} pose={{...walkSide(170 * t + 125, 1), handL: {x: -122, y: -262}}} {...f} /></>}
        {i === 2 && <><Fig who="he" seed={205} x={X - 88} y={-20} s={0.9} turn={0.5} closeEyes={1} face={{...FACE.tender, happy: 0}} pose={{tilt: 8, handR: {x: 190, y: -400}}} {...f} /><Fig who="she" seed={207} x={X + 82} y={-20} s={0.9} turn={-0.5} closeEyes={1} face={{...FACE.tender, happy: 0}} pose={{tilt: -9, handL: {x: -190, y: -430}}} {...f} /></>}
        {i === 3 && <><Fig who="he" seed={205} x={X - 125} y={-20} s={0.9} turn={0.6} rose="R" gaze={{x: 0.7, y: 0}} face={FACE.smile} pose={{handR: {x: 140, y: -400}}} {...f} /><Fig who="she" seed={207} x={X + 130} y={-20} s={0.9} turn={-0.6} gaze={{x: -0.5, y: 0.3}} face={FACE.happy} pose={{tilt: -8, handL: {x: -90, y: -380}, handR: {x: 0, y: -420}}} {...f} /></>}
        <Dissolve x={X - 60} k={sm(t, s + step * 0.6, s + step * 1.5)} n={36} />
      </>
    );
  };
  const D = 0.3;
  return (
    <AbsoluteFill>
      {SETS.map(([S, L], i) => {
        const s = t0 + i * step;
        const inn = i === 0 ? 1 : smooth((t - s + D / 2) / D);
        const out = i === 3 ? 0 : smooth((t - s - step + D / 2) / D);
        if (inn <= 0 || out >= 1) return null;
        return (
          <AbsoluteFill key={i} style={{transform: `translateX(${(1 - inn) * 1080 - out * 1080}px)`}}>
            <Flat cam={C(60 * (t - s), -440, 1.12)} light={L}><S t={t} />{pose(i)}
              {[0, 1, 2].map((e) => { const d = e % 2 ? 1 : -1; const ex = d > 0 ? -900 - e * 170 + 420 * (t - s + 0.2) : 1010 - 420 * (t - s + 0.2); return <Fig key={e} who={i * 4 + e} x={ex} y={-46} s={0.86} t={t} turn={d * 0.75} pose={walkSide(420 * (t - s) + e * 70, d as 1 | -1)} blur={1.2} shadow={0.2} />; })}
            </Flat>
          </AbsoluteFill>
        );
      })}
      <Flat cam={C(0, -440, 1.12)} bg="transparent" light={SETS[Math.max(0, Math.min(3, Math.floor((t - t0) / step)))][1]}>
        <Fig who="he" x={-170} y={40} s={1.08} t={t} rose="L" roseRot={150} turn={0.62} gaze={{x: 0.8, y: 0}} pose={{...walkSide(x, 1), handL: {x: -92, y: -272}, handR: {x: 100 + 60 * Math.abs(Math.sin(((t - t0) / step) * Math.PI)), y: -290 - 110 * Math.abs(Math.sin(((t - t0) / step) * Math.PI))}}} face={faceAt(t, [0, 1, 2, 3].flatMap((i) => [[t0 + i * step + 0.05, 'hope', {smile: 0.35 - i * 0.06}], [t0 + (i + 0.95) * step, 'wistful', {smile: -0.05 * i, lid: 0.3}]] as [number, string, object][]))} />
      </Flat>
      <Petals t={t} n={14} o={0.8} wind={-420} />
    </AbsoluteFill>
  );
};

/* ================================================================== 05 — absence */
export const Banca: React.FC<{t: number}> = ({t}) => {
  const here = sm(t, B(34.6), B(35.8)) * (1 - sm(t, B(39.2), B(40)));
  const open = sm(t, B(39.7), B(40.2));
  const cam = drift(cams(t, [[B(34) - 0.2, C(-10, -440, 1.5)], [B(37.6), C(-10, -455, 1.62)], [B(39.6), C(-10, -440, 1.55)], [B(42.4), C(20, -560, 0.94)]]), t, 0.6);
  return (
    <Flat cam={cam} light={mixL(NIGHTL, {...GOLDL, dir: 1, k: 1.5, tint: [0.96, 0.92, 0.96]}, here * 0.8)}>
      <BenchNight t={t} />
      <Fig who="he" x={-105} y={-16} t={t} seat={SEAT} mirror={0.16} rose="R" roseRot={lerp(78, 60, open)} turn={0.12} dir={1} closeEyes={sm(t, B(35.8), B(36.4)) * (1 - open)} gaze={{x: 0.7 * open, y: 0.6 * open}} pose={{tilt: lerp(7 * here, 5, open), headX: 6 * here, handL: {x: -46, y: -262}, handR: {x: lerp(60, 112, sm(t, B(38), B(39))), y: -236}}} face={faceAt(t, [[B(34), 'wistful', {smile: 0}], [B(36), 'tender', {smile: 0.45, happy: 0}], [B(39.4), 'tender', {smile: 0.5, happy: 0}], [B(40.4), 'insecure', {smile: -0.1}], [B(41.6), 'sad', {smile: -0.35, wet: 0.7}]])} />
      {here > 0.02 && <Fig who="she" x={92} y={-16} t={t} o={here * 0.92} seat={SEAT} rim={1.8} rimColor="#FFD890" closeEyes={1} turn={-0.2} shadow={0.15} face={{...FACE.tender, smile: 0.5, happy: 0}} pose={{tilt: -17, headX: -44, handL: {x: -80, y: -240}, handR: {x: 46, y: -262}}} />}
      <Dissolve x={92} k={sm(t, B(39.1), B(41.2))} n={40} />
      <Rain t={t} k={sm(t, B(34.4), B(36)) * (1 - 0.45 * here)} floorY={1080} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 46% 34% at 54% 46%, rgba(255,205,130,0.4), rgba(255,190,120,0) 100%)', opacity: here, mixBlendMode: 'screen'}} />
    </Flat>
  );
};

/* ================================================================== 06 — running through the past: every lamp is a memory */
export const Correr: React.FC<{t: number}> = ({t}) => {
  const t0 = T.correr;
  const v = 620; // one lamp (620 units) per second ≈ every two counts
  const x = 270 + v * (t - t0);
  const g = lampGlow(x - 96);
  const warm = smooth((g - 0.42) / 0.3);
  const p = run(v * (t - t0), 1);
  const cam = C(x + 110, -450, 1.16);
  const hero = (w: number) => <Fig who="he" x={x} y={30} t={t} rose="R" roseRot={20} mirror={0.2 * (1 - w)} turn={0.7} gaze={{x: 0.8, y: 0}} pose={p} face={w > 0.5 ? {...FACE.happy, happy: 0.3} : {...FACE.insecure, smile: -0.1, wet: 0.4, mouthO: 0.35}} rim={1.2 + g} rimColor={PAL.gold} />;
  return (
    <AbsoluteFill>
      <Flat cam={cam} light={{...NIGHTL, k: 0.9 + g, color: g > 0.4 ? PAL.gold : '#8FA8FF'}}>
        <Avenue t={t} cars={5} />
        {[0, 1, 2].map((i) => <Fig key={i} who={i * 5 + 1} x={270 + 620 + i * 930 - 60 * (t - t0)} y={-26} s={0.92} t={t} turn={-0.7} pose={walkSide(70 * t + i * 80, -1)} blur={1} shadow={0.3} over={<g transform="translate(60 -700)"><path d="M 36 430 L 0 -70" stroke={INK} strokeWidth={10} /><path d="M -190 0 Q -170 -140 0 -150 Q 170 -140 190 0 Q 140 -30 95 0 Q 48 -30 0 0 Q -48 -30 -95 0 Q -140 -30 -190 0 Z" fill={[PAL.wine, PAL.petrol, '#4A3A82'][i]} stroke={INK} strokeWidth={8} /></g>} />)}
        <Layer>{Array.from({length: 9}).map((_, i) => { const px = Math.floor(cam.x / 330) * 330 - 1200 + i * 330; return <g key={px}><ellipse cx={px} cy={150 + 80 * rnd(px)} rx={130} ry={17} fill="#7E8CE0" opacity={0.45} /><ellipse cx={px + 20} cy={146 + 80 * rnd(px)} rx={50} ry={5} fill="#FFE2A8" opacity={0.6} /></g>; })}</Layer>
        {hero(0)}
        <Rain t={t} k={1} floorY={1300} />
      </Flat>
      {warm > 0.01 && (
        <AbsoluteFill style={{opacity: warm}}>
          <Boulevard t={t} k={1} s={v * 1.16 * (t - t0) + 900} people={false} />
          <Flat cam={cam} bg="transparent" light={{...GOLDL, dir: 1}}>
            {hero(1)}
            <Fig who="she" x={x + 250} y={30} t={t} turn={-0.2} gaze={{x: -0.7, y: 0}} wind={-2} pose={{...run(v * (t - t0) + 215, 1), handL: {x: -118, y: -300}}} face={FACE.happy} />
          </Flat>
          <Petals t={t} n={22} wind={-420} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== 07 — let her come back (rain turns to petals, night to dawn) */
export const Amanece: React.FC<{t: number}> = ({t}) => {
  const w = sm(t, B(50) - 0.1, B(51.8));
  const k = sm(t, B(50.4), B(54.6));
  const hx = lerp(-520, -177, k);
  const o = sm(t, B(51), B(55));
  // the two of them stay centred while the painted layers slide at their own speed: a circular move made of drawings
  const cam = {x: lerp(-90, 70, o), y: lerp(-520, -450, o), z: lerp(0.98, 1.4, o)};
  return (
    <Flat cam={cam} light={mixL(NIGHTL, {...GOLDL, dir: 1, k: 1.6}, w)}>
      <Kiosk t={t} w={w} />
      <Fig who="he" x={hx + 60 * o} y={-10} t={t} rose="L" roseRot={150} turn={0.62} gaze={{x: 0.8, y: 0}} pose={{...walkSide(hx + 520, 1, 1 - sm(t, B(54), B(54.8))), handL: {x: -92, y: -272}}} face={faceAt(t, [[B(50), 'insecure'], [B(51.4), 'hope', {smile: 0.2}], [B(53), 'smile', {smile: 0.6}], [B(55), 'smile', {smile: 0.85}]])} />
      <Fig who="she" x={183 + 60 * o} y={-10} t={t} o={sm(t, B(50), B(51))} turn={-0.6} gaze={{x: -0.7, y: 0}} wind={1.1} pose={{tilt: -5 * sm(t, B(52), B(54)), handL: {x: -70, y: -290}, handR: {x: 88, y: -285}}} face={faceAt(t, [[B(50.6), 'neutral', {smile: 0.2}], [B(52.6), 'smile', {smile: 0.75}]])} />
      <Rain t={t} k={1 - sm(t, B(50) - 0.1, B(51.2))} />
      <Petals t={t} n={34} o={w} wind={70} speed={lerp(2.4, 0.9, w)} />
    </Flat>
  );
};

/* ================================================================== 08 — the blow: the same gesture, two answers */
const Raise: React.FC<{t: number; w: number; mem: boolean; a: number; look?: number; seedK?: number; cam?: {x: number; y: number; z: number}; down?: number; frozen?: number}> = ({t, w, mem, a, look = 0, cam, down = 0, frozen}) => {
  const S = spin(a);
  const st = frozen ?? t;
  const hand = {x: lerp(196, 104, down), y: lerp(-556, -300, down)};
  return (
    <Flat cam={cam ?? C(12, -450, 1.4)} light={mixL({...NIGHTL, k: 1}, {...GOLDL, dir: 1, k: 1.6}, w)}>
      <Kiosk t={st} w={w} />
      <Fig who="he" x={-175} y={-10} t={t} turn={0.6} gaze={{x: lerp(0.8, 0.5, down), y: lerp(-0.1, 0.5, down)}} pose={{handR: hand, handL: {x: -88, y: -290}, tilt: lerp(-2, 7, down), bob: -6 * down}} face={mem ? FACE.happy : faceAt(t, [[B(55), 'smile', {smile: 0.85}], [B(57.2), 'smile', {smile: 0.75}], [B(58.8), 'confused', {smile: 0.2, mouthO: 0}], [B(61.4), 'insecure', {smile: 0.05}], [B(63), 'sad', {smile: -0.3, wet: 0.8}]])} rose="L" roseRot={150} />
      <Fig who="she" x={185} y={-10} t={t} sx={mem ? S.sx : 1} back={mem && S.back} turn={mem ? lerp(-0.6, S.turn, Math.sin(Math.min(1, a) * Math.PI)) : -0.5} gaze={{x: mem ? -0.6 : lerp(-0.55, -0.2, look), y: mem ? 0 : lerp(-0.15, 0.75, look)}} wind={mem ? 2.4 * Math.sin(a * Math.PI) : 0.25} pose={mem ? {handL: {x: -163, y: -556}, handR: {x: 116, y: -390}, tilt: -4, bob: 8 * Math.abs(Math.sin(a * 6.28))} : {handL: {x: -92, y: -270}, handR: {x: 92, y: -270}, tilt: 5 * look}} face={mem ? FACE.happy : {...FACE.neutral, smile: -0.06, lid: lerp(0.2, 0.42, look), browIn: 0.25 * look, blush: 0.05}} />
      {mem && <Petals t={t} n={26} wind={90} />}
      {!mem && <Petals t={st} n={10} o={0.5} wind={20} speed={0.4} c={['#5E3A5A', '#8A4A5E']} />}
    </Flat>
  );
};
const herInEye = (k: number) => () => <g opacity={k}><ellipse cx={0} cy={6} rx={11} ry={8} fill="#7E9CD8" opacity={0.6} /><path d="M -4.8 10 Q -5.6 -2.8 0 -3.2 Q 5.6 -2.8 4.8 10 Z" fill="#2A150E" /><circle cx={0} cy={1.2} r={2.7} fill="#FFEBDC" /><rect x={-2.5} y={4} width={5} height={5} rx={2} fill="#FFF0D9" /><path d="M -4 8.4 L 4 8.4 L 5.4 14 L -5.4 14 Z" fill={PAL.red} /></g>;
export const Golpe: React.FC<{t: number}> = ({t}) => {
  if (t < B(56)) return <Raise t={t} w={1} mem={false} a={0} down={1 - sm(t, B(55), B(55.9))} cam={C(12, -450, 1.4)} />;
  if (t < B(57.2)) return <Raise t={t} w={1} mem a={sm(t, B(56), B(57.3))} />;
  if (t < 28.17) return <Raise t={t} w={lerp(0.75, 0.3, sm(t, B(57.2), 28.2))} mem={false} a={0} />;
  if (t < 29.47) {
    // «TÚ»: the world holds its breath
    const hold = 28.17;
    const k = sm(t, hold, hold + 0.5);
    return (
      <Flat cam={C(lerp(-128, -120, k), -566, lerp(4.4, 5.5, k) + 0.06 * (t - hold))} soft={9} light={{dir: 1, color: '#A9BCF0', k: 1.2, tint: [0.88, 0.92, 1]}}>
        <Kiosk t={hold} w={0.2} />
        <Fig who="he" x={-128} y={-10} t={t} shadow={0} turn={0.12} dilate={0.8} gaze={{x: 0.15, y: 0}} reflect={herInEye(1)} seed={9} face={faceAt(t, [[hold, 'insecure', {smile: 0.02, browKnit: 0.3, wet: 0.7, tear: 0.02}], [29.2, 'sad', {smile: -0.15, lid: 0.12, wet: 1, tear: 0.36, tremble: 0.4}]])} />
      </Flat>
    );
  }
  if (t < B(64.2)) {
    // identical compositions, side by side: then / now
    const k = sm(t, 29.47, 29.8);
    const a = (((t - 29.6) / 1.25) % 1 + 1) % 1;
    return (
      <AbsoluteFill>
        <Raise t={t} w={0} mem={false} a={0} look={sm(t, 30.0, 30.7)} down={sm(t, 30.35, 31)} cam={C(12, -806, 1.3)} />
        <AbsoluteFill style={{clipPath: `polygon(0 0, 100% 0, 100% ${lerp(1920, 880, k)}px, 0 ${lerp(1920, 980, k)}px)`}}><AbsoluteFill style={{transform: `translateY(${-420 * k}px)`}}><Raise t={t} w={1} mem a={a} cam={C(12, -452, 1.3)} /></AbsoluteFill></AbsoluteFill>
        <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={`M -10 ${lerp(1920, 980, k)} L 1090 ${lerp(1920, 880, k)}`} stroke={PAL.gold} strokeWidth={8} /></svg>
      </AbsoluteFill>
    );
  }
  const q = sm(t, B(64.2), B(66));
  return <Raise t={t} w={0} mem={false} a={0} look={1} down={1} cam={C(lerp(12, -40, q), -490, lerp(1.5, 1.42, q))} />;
};

/* ================================================================== 09 — the last dance, and back inside the player */
const Room9: React.FC<{t: number}> = ({t}) => {
  const {dx, pose} = bachata(t, 1 - sm(t, B(70.6), B(71.2)));
  const both = sm(t, B(66.6), B(67.6)) * (1 - sm(t, B(69.6), B(70.6)));
  const a = Math.min(1, Math.max(0, (t - B(69)) / (B(70.6) - B(69))));
  const S = spin(a);
  const spinning = a > 0 && a < 1;
  const go = sm(t, B(70.8), B(71.9)); // to the table
  const back = sm(t, B(72.2), B(73.6)); // to the armchair
  const sit = sm(t, B(73.4), B(74.2));
  const x = lerp(lerp(-110 + dx, 330, go), -420, back);
  const moving = (go > 0 && go < 1) || (back > 0 && back < 1);
  const dist = 440 * go + 750 * back;
  const placed = t > B(72);
  const cold: Lit = {dir: -1, color: '#A9B4FF', k: 1.1, tint: [0.82, 0.82, 1]};
  const hold = {x: 128, y: -430};
  const shadows = (
    <g style={{filter: 'blur(5px)'}}>
      <g opacity={0.42} style={{filter: 'brightness(0)'}}><g transform={`translate(${x * 0.9 + 40} -70) scale(1.18)`}><HeRaw {...raw({x: 0, y: 0, t, seed: 305, shadow: false, jacket: JACKET, turn: spinning ? S.turn : 0.6, back: spinning && S.back, pose: sit > 0.5 ? {seat: 1, seatH: SEAT, tilt: 6} : {...pose, handR: hold, handL: {x: 90, y: -330}}})} /></g></g>
      {both > 0 && <g opacity={0.42 * both} style={{filter: 'brightness(0)'}}><g transform={`translate(${(150 + dx) * 0.9 + 60} -70) scale(1.18)`}><SheRaw {...raw({x: 0, y: 0, t, seed: 307, shadow: false, turn: -0.6, wind: 0.6, pose: {...pose, handL: {x: -128, y: -430}, handR: {x: -90, y: -330}}})} /></g></g>}
    </g>
  );
  return (
    <Flat cam={cams(t, [[B(65.5), C(0, -500, 1.06)], [B(69), C(10, -480, 1.12)], [B(71), C(60, -460, 1.06)], [B(74), C(-38, -425, 0.79)]])} light={cold}>
      <Living t={t} w={0} shadows={shadows} />
      {sit < 0.5 && <Fig who="he" x={x} y={lerp(0, -10, back)} t={t} sx={spinning ? S.sx : 1} back={(spinning && S.back)} rose={placed ? null : 'L'} roseRot={spinning ? 150 : 20} turn={spinning ? S.turn : moving ? (back > 0 ? -0.7 : 0.7) : 0.6} gaze={{x: back > 0 ? -0.5 : 0.6, y: go > 0.5 && !back ? 0.6 : 0.1}} pose={moving ? {...walkSide(dist, back > 0 ? -1 : 1), handL: {x: placed ? -90 : 70, y: placed ? -280 : -360}} : go >= 1 && !back ? {handL: {x: 104, y: -340}, handR: {x: 120, y: -300}, lean: 5} : {...pose, handR: a > 0 ? {x: 130, y: -560} : hold, handL: {x: 88, y: -330}}} face={faceAt(t, [[B(66), 'sad', {smile: -0.1, wet: 0.6}], [B(67.6), 'wistful', {smile: 0.3, lid: 0.35, wet: 0.5}], [B(70.6), 'wistful', {smile: 0.2, wet: 0.5}], [B(71.4), 'sad', {smile: -0.2, wet: 0.6}]])} closeEyes={bell(t, B(67.2), B(69.4), 0.3)} />}
      {sit >= 0.5 && <Fig who="he" x={-420} y={-10} t={t} seat={SEAT + 6} turn={0.4} gaze={{x: 0.7, y: 0.15}} pose={{tilt: 5, lean: 3, handL: {x: -46, y: -262}, handR: {x: 50, y: -262}}} face={faceAt(t, [[B(73), 'sad', {smile: -0.2, wet: 0.6}], [B(76), 'wistful', {smile: 0.08, lid: 0.3, wet: 0.5}]])} />}
      {placed && <Layer><g transform="translate(548 -262) rotate(-82)"><Rose /></g></Layer>}
      <Petals t={t} n={8} o={0.6} c={['#8FA0E0', '#C9D2FF']} speed={0.3} wind={14} />
    </Flat>
  );
};
export const Ultimo: React.FC<{t: number}> = ({t}) => {
  const out = sm(t, B(71.6), B(74.4));
  const loop = sm(t, 36.45, 36.98);
  const p = lerp(Math.min(1, t / MUSIC_END), 0, sm(t, 36.62, 36.98));
  const ph = sm(t, 34.35, 34.9) * (1 - sm(t, 36.4, 36.75));
  return (
    <AbsoluteFill style={{background: '#0B1130'}}>
      {out > 0 && <Backdrop t={t * (1 - loop) + 0 * loop} />}
      <InWindow k={1 - out} border={out}>
        <Room9 t={t} />
        {loop > 0 && <AbsoluteFill style={{opacity: loop}}><Room1 t={0} /></AbsoluteFill>}
      </InWindow>
      <AbsoluteFill style={{opacity: sm(out, 0.45, 1), transform: `translateY(${(1 - out) * 220}px)`}}><Chrome t={loop > 0.5 ? 0 : t} prog={p} phrase={ph} /></AbsoluteFill>
      <div style={{position: 'absolute', top: 150, left: 70, right: 70, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 50, lineHeight: 1.28, color: PAL.ivory, opacity: ph, textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>
        <div>{PHRASE[0]}</div><div>que todavía <span style={{color: PAL.gold}}>tienes enfrente</span></div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ type */
export const Words: React.FC<{t: number}> = ({t}) => (
  <>{WORDS.filter((w) => t >= w.at - 0.05 && t < w.to).map((w) => {
    const out = 1 - sm(t, w.to - 0.32, w.to);
    const big = w.k === 'big';
    const pulse = 1 + 0.02 * audio(t).pulse;
    const n = w.text.length;
    return (
      <div key={w.text} style={{position: 'absolute', top: (w.y ?? 400) - (w.size ?? 110) * 0.62, left: 30, right: 30, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontStyle: big ? 'normal' : 'italic', fontSize: w.size ?? 110, lineHeight: 1.2, color: w.c, opacity: out, transform: `scale(${pulse * (big ? 1 + 0.05 * sm(t, w.at, w.to) : 1)})`, whiteSpace: 'nowrap'}}>
        {w.text.split('').map((c, i) => { const s0 = w.at + (i / n) * (big ? 0.12 : 0.42); const e = sm(t, s0, s0 + (big ? 0.22 : 0.42)); return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: e * (w.k === 'glass' ? 0.94 : 1), transform: big ? `scale(${1.35 - 0.35 * e})` : `translateY(${(1 - e) * 34}px) rotate(${(1 - e) * 8}deg)`, filter: e < 1 ? `blur(${(1 - e) * 9}px)` : undefined, textShadow: `0 5px 0 rgba(20,8,24,0.55), 0 8px 40px rgba(20,6,24,0.75)${w.c === PAL.red ? ', 0 0 2px #FFF6E6' : ''}`, WebkitTextStroke: w.c === PAL.red ? '5px #FFF6E6' : undefined, paintOrder: 'stroke fill'}}>{c}</span>; })}
        {w.k === 'glass' && <div style={{position: 'absolute', top: '86%', left: 0, right: 0, transform: 'scaleY(-0.55)', opacity: 0.22 * sm(t, w.at + 0.3, w.at + 0.8), filter: 'blur(3px)'}}>{w.text}</div>}
      </div>
    );
  })}</>
);
export {mixc, rnd};
