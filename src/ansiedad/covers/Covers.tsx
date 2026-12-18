import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {MONT} from '../../aquelnap/fonts';
import {Glow, ROOF_Y, Rooftop} from '../../aquelnap/env/World';
import {StringLights} from '../../lacancion/env/Places';
import {Blanket, HisRoom, ROOM} from '../../alasnoches/env/Rooms';
import {Friend} from '../../fuerza/components/Cast';
import {CityStreet, STREET_Y} from '../../fuerza/env/Club';
import {KEY, MEM, SHOW, SONG} from '../data/timeline';
import {Her, Him, JACKET} from '../components/Cast';
import {GlassFrame} from '../env/Places';

const st = {WebkitTextStroke: '11px #140A26', paintOrder: 'stroke fill'} as const;
const FAKE = {...FACE.smile, smile: 0.6, happy: 0, browIn: 0.25, lid: 0.12};
const Phrase: React.FC<{lines: [string, string?][]; size?: number}> = ({lines, size = 70}) => (
  <div style={{position: 'absolute', top: 240, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.08}}>
    {lines.map(([txt, c], i) => <div key={i} style={{color: c ?? '#fff', ...st, textShadow: `0 8px 0 #140A26, 0 0 34px ${c ?? 'rgba(255,255,255,0.4)'}`}}>{txt}</div>)}
  </div>
);
const Credits: React.FC = () => (
  <div style={{position: 'absolute', top: 1570, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
    <Img src={staticFile('ansiedad/images/portada.jpg')} style={{width: 132, height: 99, borderRadius: 12, border: '3px solid rgba(255,255,255,0.85)'}} />
    <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
      <div style={{fontWeight: 900, fontSize: 28, letterSpacing: 3, color: '#FF5A50'}}>{SONG.title} — {SONG.artist}</div>
      <div style={{fontWeight: 900, fontSize: 32, letterSpacing: 6}}>LO QUE FUIMOS</div>
      <div style={{fontWeight: 800, fontSize: 24}}>@terecordehoy</div>
    </div>
  </div>
);
const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,8,30,0.85) 0%, rgba(10,8,30,0) 32%, rgba(10,8,30,0) 66%, rgba(10,8,30,0.9) 100%)'}} />;

/** 1 — main, double life: party smile on the left, alone with the phone on the right. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.1;
  return (
    <AbsoluteFill style={{background: '#0A0E22'}}>
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 55% 0, 45% 100%, 0 100%)'}}>
        <Plane cam={C(420, 1180, 1.35)}>
          <Rooftop t={t} dawn={0.05} />
          <StringLights t={t} x0={-300} x1={900} y={420} sag={90} n={12} color={SHOW.magenta} k={1} />
          <Friend i={0} x={130} y={ROOF_Y} t={t} seed={21} face={FACE.happy} talk={0.4} gaze={{x: 0.6, y: 0}} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
          <Him x={380} y={ROOF_Y} t={t} seed={3} face={FAKE} gaze={{x: -0.4, y: 0}} jacket={JACKET} rim={2} rimColor={SHOW.magenta} lightSide={-1} />
        </Plane>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(55% 0, 100% 0, 100% 100%, 45% 100%)'}}>
        <Plane cam={C(660, 1180, 1.35)}>
          <HisRoom t={t} v={0} clock="3:12" lamp={0.2} monitor={0} />
          <Him x={740} y={ROOM.feetY} t={t} seed={3} face={{...FACE.sad, lid: 0.3, wet: 0.4}} phone={1} gaze={{x: 0, y: 0.7}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 8}} rim={1.6} rimColor="#BFD3FF" lightSide={1} shadow={false} />
          <Blanket t={t} y={70} />
        </Plane>
        <AbsoluteFill style={{background: 'rgba(20,30,80,0.3)', mixBlendMode: 'multiply'}} />
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d="M 594 0 L 486 1920" stroke="#fff" strokeWidth={6} opacity={0.8} />
      </svg>
      <Shade />
      <Phrase lines={[['FINGÍ OLVIDARTE,', KEY.fake], ['PERO NUNCA DEJÉ', '#fff'], ['DE ESPERARTE', KEY.notif]]} size={70} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 2 — the notification: dark room, the phone lights his face. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2;
  return (
    <AbsoluteFill style={{background: '#0A0E22'}}>
      <Plane cam={C(560, ROOM.feetY - 713 + 90, 2.3)}>
        <HisRoom t={t} v={0} clock="3:12" lamp={0} monitor={0} />
        <Glow x={ROOM.x} y={ROOM.feetY - 640} r={300} c="#BFD3FF" o={0.5} />
        <Him x={ROOM.x} y={ROOM.feetY} t={t} seed={3} face={{...FACE.hope, wide: 0.8, wet: 0.35}} phone={1} gaze={{x: 0, y: 0.72}} pose={{seat: 1, seatH: ROOM.bedSeat, tilt: 3}} rim={2} rimColor="#BFD3FF" lightSide={1} shadow={false} />
      </Plane>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 55%, rgba(0,0,0,0) 25%, rgba(5,6,20,0.8) 80%)'}} />
      <Shade />
      <Phrase lines={[['TODAVÍA ESPERABA', '#fff'], ['QUE ME ESCRIBIERAS', KEY.notif]]} size={74} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 3 — the reflection: the happy him with her in the glass. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.5;
  return (
    <AbsoluteFill style={{background: '#0A0E22'}}>
      <Plane cam={C(500, STREET_Y - 563 + 200, 1.6)} blur={1}>
        <CityStreet t={t} dawn={0} />
      </Plane>
      <Plane cam={C(500, STREET_Y - 563 + 200, 1.6)}>
        <Him x={430} y={STREET_Y} t={t} seed={3} face={{...FACE.wistful, wet: 0.4}} pose={{handR: {x: 150, y: -560}}} jacket={JACKET} rim={1.8} rimColor={SHOW.magenta} lightSide={-1} />
      </Plane>
      <AbsoluteFill style={{opacity: 0.55, mixBlendMode: 'screen', transform: 'scaleX(-1)'}}>
        <Plane cam={C(500, STREET_Y - 563 + 200, 1.6)}>
          <Glow x={500} y={1400} r={420} c={MEM.gold} o={0.4} />
          <Her x={660} y={STREET_Y} t={t} seed={7} face={FACE.happy} pose={{tilt: -8, headX: -10}} rim={2} rimColor={MEM.gold} lightSide={1} />
          <Him x={430} y={STREET_Y} t={t} seed={3} face={FACE.happy} pose={{tilt: 4, handR: {x: 150, y: -560}}} rim={2} rimColor={MEM.gold} lightSide={1} />
        </Plane>
      </AbsoluteFill>
      <GlassFrame t={t} />
      <Shade />
      <Phrase lines={[['EXTRAÑO A QUIEN', '#fff'], ['ERA CONTIGO', KEY.back]]} size={80} />
      <Credits />
    </AbsoluteFill>
  );
};
