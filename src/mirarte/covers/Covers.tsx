import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {MONT} from '../../aquelnap/fonts';
import {HER_ROOM, HerRoom, PARK, SunsetPark} from '../../alasnoches/env/Rooms';
import {NightTint} from '../../km/scenes/PartA';
import {STREET_Y} from '../../fuerza/env/Club';
import {HURT, KEY, LOVE, MEET, SONG} from '../data/timeline';
import {HerNow, HerPast, HimNow, HimPast, NOW_JACKET} from '../components/Cast';
import {GoldenHug} from '../scenes/common';
import {MeetStreet} from '../scenes/PartA';

/** TikTok covers 1080×1920: phrase, faces and credits inside y 240–1680 (3:4 profile crop). */
const st = {WebkitTextStroke: '11px #170C2C', paintOrder: 'stroke fill'} as const;
const Phrase: React.FC<{lines: [string, string?][]; top?: number; size?: number}> = ({lines, top = 250, size = 82}) => (
  <div style={{position: 'absolute', top, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.08}}>
    {lines.map(([txt, c], i) => (
      <div key={i} style={{color: c ?? '#fff', ...st, textShadow: `0 8px 0 #170C2C, 0 0 34px ${c ?? 'rgba(255,255,255,0.4)'}`}}>
        {txt}
      </div>
    ))}
  </div>
);
const Credits: React.FC = () => (
  <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
    <Img src={staticFile('mirarte/images/portada.jpg')} style={{width: 100, height: 100, borderRadius: 14, border: '3px solid rgba(255,255,255,0.85)', boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}} />
    <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
      <div style={{fontWeight: 900, fontSize: 30, letterSpacing: 4, color: '#FFE3A8'}}>{SONG.title} · {SONG.artist}</div>
      <div style={{fontWeight: 900, fontSize: 34, letterSpacing: 6}}>LO QUE FUIMOS</div>
      <div style={{fontWeight: 800, fontSize: 24, color: '#E8E0FF'}}>@terecordehoy</div>
    </div>
  </div>
);
const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,8,34,0.85) 0%, rgba(14,8,34,0) 34%, rgba(14,8,34,0) 66%, rgba(14,8,34,0.88) 100%)'}} />;

/** 1 — seeing you again (main): face to face, their golden hug glowing behind them. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2.2;
  return (
    <AbsoluteFill style={{background: '#0E0A26'}}>
      <Plane cam={C(555, 1180, 1.4)} blur={7}>
        <MeetStreet t={t} t0={0} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(120,70,200,0.35), rgba(255,170,90,0.25))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{clipPath: 'circle(330px at 540px 760px)', opacity: 0.55, filter: 'sepia(0.25)'}}>
        <div style={{position: 'absolute', inset: 0, transform: 'translateY(-260px)'}}>
          <GoldenHug t={t} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 540px 760px, rgba(255,214,140,0.0) 260px, rgba(255,214,140,0.35) 330px, rgba(0,0,0,0) 420px)'}} />
      <Plane cam={C(555, 1300, 1.45)}>
        <HimNow x={380} y={STREET_Y} t={t} seed={3} face={{...FACE.tender, smile: 0.35}} gaze={{x: 0.85, y: 0}} pose={{tilt: 4}} jacket={NOW_JACKET} rim={2.4} rimColor={MEET.orange} lightSide={1} />
        <HerNow x={730} y={STREET_Y} t={t} seed={7} face={{...FACE.tender, smile: 0.15, browIn: 0.35, wet: 0.25}} gaze={{x: -0.85, y: 0.05}} pose={{tilt: -5}} rim={2.4} rimColor={MEET.magenta} lightSide={-1} />
      </Plane>
      <Shade />
      <Phrase lines={[['VOLVERTE A VER', '#fff'], ['FUE RECORDAR TODO', MEET.gold], ['LO QUE FUIMOS', '#fff']]} size={76} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 2 — two perspectives: his warm memories, her blue ones. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.6;
  return (
    <AbsoluteFill style={{background: '#0E0A26'}}>
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 54% 0, 46% 100%, 0 100%)'}}>
        <Plane cam={C(500, 1360, 1.35)}>
          <SunsetPark t={t} />
          <HimPast x={420} y={PARK.feetY + 130} t={t} seed={3} face={FACE.happy} gaze={{x: 0.4, y: -0.2}} rim={2} rimColor={LOVE.sunset} lightSide={1} />
        </Plane>
        <AbsoluteFill style={{background: 'rgba(255,190,110,0.15)', mixBlendMode: 'soft-light'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(54% 0, 100% 0, 100% 100%, 46% 100%)'}}>
        <Plane cam={C(420, 1040, 1.45)}>
          <HerRoom t={t} />
          <HerPast x={660} y={HER_ROOM.feetY} t={t} seed={7} face={{...FACE.sad, lid: 0.25, tear: 0.6}} phone={1} gaze={{x: -0.2, y: 0.6}} pose={{seat: 1, seatH: HER_ROOM.seat + 80, tilt: -8}} rim={1.6} rimColor={HURT.lavender} lightSide={-1} shadow={false} />
        </Plane>
        <NightTint k={0.85} />
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d="M 583 0 L 497 1920" stroke="#FFF1D6" strokeWidth={8} />
        <path d="M 583 0 L 497 1920" stroke={HURT.lavender} strokeWidth={34} opacity={0.3} />
      </svg>
      <Shade />
      <Phrase lines={[['ÉL QUERÍA VOLVER.', LOVE.gold], ['ELLA TENÍA MIEDO.', KEY.fear]]} size={80} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 3 — the second chance: close on their eyes, memories in the background. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 3.1;
  return (
    <AbsoluteFill style={{background: '#0E0A26'}}>
      <AbsoluteFill style={{opacity: 0.4, filter: 'blur(6px)'}}>
        <GoldenHug t={t} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(40,20,90,0.45)'}} />
      <Plane cam={C(555, STREET_Y - 563 + 60, 2.3)}>
        <HimNow x={400} y={STREET_Y} t={t} seed={3} face={{...FACE.hope, smile: 0.35}} gaze={{x: 0.9, y: 0}} jacket={NOW_JACKET} rim={2.6} rimColor={MEET.gold} lightSide={1} />
        <HerNow x={710} y={STREET_Y} t={t} seed={7} face={{...FACE.tender, smile: 0.2, browIn: 0.3}} gaze={{x: -0.9, y: 0}} rim={2.6} rimColor={MEET.magenta} lightSide={-1} />
      </Plane>
      <Shade />
      <Phrase lines={[['¿Y SI VOLVEMOS', '#fff'], ['A INTENTARLO?', KEY.back]]} size={88} />
      <Credits />
    </AbsoluteFill>
  );
};
