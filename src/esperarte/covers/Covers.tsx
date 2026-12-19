import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {MONT} from '../../aquelnap/fonts';
import {Glow} from '../../aquelnap/env/World';
import {HER_ROOM, HerRoom} from '../../alasnoches/env/Rooms';
import {NightTint} from '../../km/scenes/PartA';
import {Dancer} from '../../fuerza/components/Cast';
import {HOPE, KEY, SONG} from '../data/timeline';
import {He, She} from '../components/Cast';
import {ACAD, Academy} from '../env/Places';
import {choreo} from '../scenes/Scenes';

const st = {WebkitTextStroke: '11px #140A26', paintOrder: 'stroke fill'} as const;
const Phrase: React.FC<{lines: [string, string?][]; size?: number}> = ({lines, size = 74}) => (
  <div style={{position: 'absolute', top: 240, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.08}}>
    {lines.map(([txt, c], i) => <div key={i} style={{color: c ?? '#fff', ...st, textShadow: `0 8px 0 #140A26, 0 0 34px ${c ?? 'rgba(255,255,255,0.4)'}`}}>{txt}</div>)}
  </div>
);
const Credits: React.FC = () => (
  <div style={{position: 'absolute', top: 1580, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
    {SONG.title && <div style={{fontWeight: 900, fontSize: 28, letterSpacing: 3, color: HOPE.pink}}>{SONG.title} — {SONG.artist}</div>}
    <div style={{fontWeight: 900, fontSize: 34, letterSpacing: 6}}>LO QUE FUIMOS</div>
    <div style={{fontWeight: 800, fontSize: 24}}>@terecordehoy</div>
  </div>
);
const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,8,30,0.85) 0%, rgba(10,8,30,0) 32%, rgba(10,8,30,0) 66%, rgba(10,8,30,0.9) 100%)'}} />;
const SEATED = HER_ROOM.feetY - (HER_ROOM.seat + 80 + 333);

/** 1 — main: she holds her phone in the academy; the mirror keeps the golden rehearsals. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.4;
  const reflection = (
    <g style={{filter: 'sepia(0.4)'}}>
      {[260, 560, 820].map((x, i) => (
        <g key={i} transform={`translate(${x} ${ACAD.feetY - 280}) scale(0.72) translate(${-x} ${-ACAD.feetY})`}>
          {i === 1 ? <He x={x} y={ACAD.feetY} t={t} seed={4} back pose={choreo(t)} shadow={false} /> : i === 0 ? <She x={x} y={ACAD.feetY} t={t} seed={7} back pose={choreo(t)} shadow={false} /> : <Dancer i={3} x={x} y={ACAD.feetY} t={t} seed={601} back pose={choreo(t)} shadow={false} />}
        </g>
      ))}
      <rect x={-200} y={380} width={1700} height={950} fill={HOPE.gold} opacity={0.25} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Plane cam={C(540, 1200, 1.3)}>
        <Academy t={t} dawn={0.9} reflection={reflection} />
        <She x={540} y={ACAD.feetY + 120} s={1.1} t={t} seed={7} face={{...FACE.wistful, lid: 0.2, wet: 0.35}} phone={1} gaze={{x: 0, y: 0.7}} rim={2} rimColor="#BFD3FF" lightSide={-1} />
      </Plane>
      <Shade />
      <Phrase lines={[['ME ACOSTUMBRASTE', '#fff'], ['A ESPERARTE', KEY.hope]]} size={80} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 2 — only when you wanted: window at night, phone light, a clock. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2;
  return (
    <AbsoluteFill>
      <Plane cam={C(300, SEATED + 120, 1.9)}>
        <HerRoom t={t} />
        <Glow x={300} y={SEATED + 120} r={240} c="#BFD3FF" o={0.4} />
        <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={{...FACE.hope, wide: 0.6, wet: 0.3}} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -6}} rim={1.8} rimColor="#BFD3FF" lightSide={-1} shadow={false} />
      </Plane>
      <NightTint k={0.8} />
      <div style={{position: 'absolute', top: 640, right: 120, padding: '10px 22px', borderRadius: 18, background: 'rgba(10,10,30,0.75)', fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#FF6F7F'}}>3:20</div>
      <Shade />
      <Phrase lines={[['SOLO ME BUSCABAS', '#fff'], ['CUANDO QUERÍAS', KEY.att]]} size={76} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 3 — from hours to silence: two moments side by side. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1;
  const half = (happy: boolean) => (
    <Plane cam={C(happy ? 442 : 158, SEATED + 140, 1.9)}>
      <HerRoom t={t} />
      <She x={300} y={HER_ROOM.feetY} t={t} seed={7} face={happy ? FACE.happy : {...FACE.sad, lid: 0.35}} talk={happy ? 0.4 : 0} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: happy ? -3 : -12}} rim={1.8} rimColor={happy ? HOPE.gold : '#BFD3FF'} lightSide={-1} shadow={false} />
    </Plane>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)'}}>{half(true)}</AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)'}}>
        {half(false)}
        <NightTint k={0.9} />
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d="M 540 0 L 540 1920" stroke="#fff" strokeWidth={6} opacity={0.8} />
      </svg>
      <Shade />
      <Phrase lines={[['DE HABLAR TODOS LOS DÍAS', '#fff'], ['A SER DESCONOCIDOS', KEY.silence]]} size={58} />
      <Credits />
    </AbsoluteFill>
  );
};
