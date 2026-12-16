import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {MONT} from '../../aquelnap/fonts';
import {CAFE2, CafeChair, CafeTable2, CafeWarm} from '../../alasnoches/env/Rooms';
import {CityStreet, STREET_Y} from '../../fuerza/env/Club';
import {DUSK, KEY, LOVE, SONG} from '../data/timeline';
import {Her, Him, JACKET, Partner} from '../components/Cast';

const st = {WebkitTextStroke: '11px #170C2C', paintOrder: 'stroke fill'} as const;
const Phrase: React.FC<{lines: [string, string?][]; size?: number}> = ({lines, size = 76}) => (
  <div style={{position: 'absolute', top: 250, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.08}}>
    {lines.map(([txt, c], i) => <div key={i} style={{color: c ?? '#fff', ...st, textShadow: `0 8px 0 #170C2C, 0 0 34px ${c ?? 'rgba(255,255,255,0.4)'}`}}>{txt}</div>)}
  </div>
);
const Credits: React.FC = () => (
  <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
    <Img src={staticFile('sancho/images/portada.jpg')} style={{width: 176, height: 99, borderRadius: 12, border: '3px solid rgba(255,255,255,0.85)', boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}} />
    <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
      <div style={{fontWeight: 900, fontSize: 30, letterSpacing: 3, color: '#FF8A80'}}>{SONG.title} — {SONG.artist}</div>
      <div style={{fontWeight: 900, fontSize: 32, letterSpacing: 6}}>LO QUE FUIMOS</div>
      <div style={{fontWeight: 800, fontSize: 24}}>@terecordehoy</div>
    </div>
  </div>
);
const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,8,34,0.85) 0%, rgba(14,8,34,0) 32%, rgba(14,8,34,0) 66%, rgba(14,8,34,0.88) 100%)'}} />;

/** 1 — main: triangle (him in front, her looking at him, the partner on the other side). */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1.3;
  return (
    <AbsoluteFill>
      <Plane cam={C(560, 1150, 1.15)} blur={3}>
        <CityStreet t={t} dawn={0.62} />
      </Plane>
      <Plane cam={C(560, 1150, 1.15)}>
        <Partner x={860} y={STREET_Y - 120} s={0.85} t={t} seed={11} face={FACE.smile} gaze={{x: -0.4, y: 0}} rim={2} rimColor={DUSK.orange} lightSide={-1} />
        <Her x={640} y={STREET_Y - 120} s={0.85} t={t} seed={7} face={{...FACE.tender, smile: 0.2, browIn: 0.3}} gaze={{x: -0.85, y: 0}} pose={{handR: {x: 140, y: -290}}} rim={2} rimColor={DUSK.orange} lightSide={-1} />
      </Plane>
      <Plane cam={C(560, 1250, 1.6)}>
        <Him x={360} y={STREET_Y} t={t} seed={3} face={{...FACE.wistful, smile: 0.15, browIn: 0.3}} gaze={{x: 0.8, y: 0}} jacket={JACKET} rim={2.4} rimColor={DUSK.orange} lightSide={-1} />
      </Plane>
      <Shade />
      <Phrase lines={[['ME ENAMORÉ DE ALGUIEN', '#fff'], ['QUE YA TENÍA PAREJA', KEY.pareja]]} size={66} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 2 — love or shelter: face to face, a gap between their hands. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2;
  return (
    <AbsoluteFill>
      <Plane cam={C(545, 1330, 1.45)}>
        <CafeWarm t={t} warm={0.4} />
        <CafeChair x={CAFE2.himX} warm={0.4} />
        <CafeChair x={CAFE2.herX} warm={0.4} />
        <Her x={CAFE2.herX} y={CAFE2.feetY} t={t} seed={7} face={{...FACE.insecure, browIn: 0.5}} gaze={{x: -0.6, y: 0.7}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: -7, handL: {x: -170, y: -300}}} rim={2} rimColor="#B8A8E0" lightSide={-1} />
        <Him x={CAFE2.himX} y={CAFE2.feetY} t={t} seed={3} face={{...FACE.hope, smile: 0.3}} gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: CAFE2.seatH, tilt: 4, handR: {x: 250, y: -305}}} jacket={JACKET} rim={2} rimColor={LOVE.gold} lightSide={1} />
        <CafeTable2 t={t} warm={0.4} steam={0} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(255,190,110,0.2) 0%, rgba(255,190,110,0) 45%, rgba(110,100,220,0) 55%, rgba(110,100,220,0.28) 100%)'}} />
      <Shade />
      <Phrase lines={[['¿ERA SU AMOR', KEY.amor], ['O SU REFUGIO?', KEY.refugio]]} size={86} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 3 — an adventure turned love: he watches her walk with her partner. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 0.8;
  return (
    <AbsoluteFill>
      <Plane cam={C(600, 1200, 1.3)} blur={2}>
        <CityStreet t={t} dawn={0.4} />
      </Plane>
      <Plane cam={C(600, 1200, 1.3)}>
        <Her x={760} y={STREET_Y - 60} s={0.9} t={t} seed={7} face={FACE.smile} gaze={{x: 0.5, y: 0}} pose={{handR: {x: 110, y: -290}}} rim={2} rimColor={DUSK.pink} lightSide={-1} />
        <Partner x={960} y={STREET_Y - 60} s={0.94} t={t} seed={11} face={FACE.happy} gaze={{x: -0.5, y: 0}} pose={{handL: {x: -110, y: -290}}} rim={2} rimColor={DUSK.pink} lightSide={-1} />
        <Him x={330} y={STREET_Y + 60} s={1.1} t={t} seed={3} face={{...FACE.wistful, smile: 0.1, wet: 0.3}} gaze={{x: 0.85, y: 0}} jacket={JACKET} rim={2.2} rimColor={DUSK.pink} lightSide={-1} />
      </Plane>
      <Shade />
      <Phrase lines={[['LO QUE ERA UNA AVENTURA', '#fff'], ['TERMINÓ SIENDO AMOR', KEY.sentir]]} size={64} />
      <Credits />
    </AbsoluteFill>
  );
};
