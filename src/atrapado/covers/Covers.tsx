import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {MONT} from '../../aquelnap/fonts';
import {CityStreet, STREET_Y} from '../../fuerza/env/Club';
import {C, FACE, Plane} from '../../mirarte/scenes/common';
import {DAWN, DREAM, KEY, REAL, SONG} from '../data/timeline';
import {JACKET, Kid} from '../components/Cast';
import {BUS, Bus, DREAM_Y, DreamLand, DreamTree} from '../env/Worlds';

const st = {WebkitTextStroke: '11px #101B38', paintOrder: 'stroke fill'} as const;
const Phrase: React.FC<{lines: [string, string?][]; size?: number}> = ({lines, size = 74}) => (
  <div style={{position: 'absolute', top: 230, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1.08}}>
    {lines.map(([txt, c], i) => <div key={i} style={{color: c ?? '#fff', ...st, textShadow: `0 8px 0 #101B38, 0 0 34px ${c ?? 'rgba(255,255,255,0.4)'}`}}>{txt}</div>)}
  </div>
);
const Credits: React.FC = () => (
  <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
    <Img src={staticFile('atrapado/images/portada.png')} style={{width: 110, height: 110, borderRadius: 14, border: '3px solid #fff'}} />
    <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>
      <div style={{fontWeight: 900, fontSize: 28, letterSpacing: 2, color: DREAM.gold}}>{SONG.title} — {SONG.artist}</div>
      <div style={{fontWeight: 900, fontSize: 34, letterSpacing: 6}}>LO QUE FUIMOS</div>
      <div style={{fontWeight: 800, fontSize: 24}}>@terecordehoy</div>
    </div>
  </div>
);
const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,16,40,0.85) 0%, rgba(10,16,40,0) 32%, rgba(10,16,40,0) 68%, rgba(10,16,40,0.9) 100%)'}} />;
const HEAD = BUS.feetY - (BUS.seatH + 333);

/** 1 — bus window reflecting a calm landscape. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2;
  return (
    <AbsoluteFill style={{background: '#101B38'}}>
      <Plane cam={C(540, HEAD + 200, 1.7)}>
        <Bus t={t} />
        <Kid x={540} y={BUS.feetY} t={t} seed={5} face={{...FACE.tired, lid: 0.4, bags: 0.4}} headphones={1} gaze={{x: 0.7, y: -0.1}} pose={{seat: 1, seatH: BUS.seatH, tilt: 7}} jacket={JACKET} rim={2} rimColor={REAL.orange} lightSide={1} shadow={false} />
      </Plane>
      <div style={{position: 'absolute', left: 680, top: 1180, width: 360, height: 300, borderRadius: 30, overflow: 'hidden', opacity: 0.55, border: '4px solid rgba(255,255,255,0.4)'}}>
        <div style={{position: 'absolute', left: -340, top: -420, width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '540px 960px'}}>
          <Plane cam={C(540, 1100, 0.9)}><DreamLand t={t} /></Plane>
        </div>
      </div>
      <Shade />
      <Phrase lines={[['DEMASIADO JOVEN'], ['PARA ESTAR', KEY.young], ['TAN CANSADO', KEY.young]]} size={78} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 2 — city at night / nature at dawn split. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 3;
  return (
    <AbsoluteFill style={{background: '#101B38'}}>
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 58% 0, 42% 100%, 0 100%)'}}>
        <Plane cam={C(540, 1200, 1.0)}><CityStreet t={t} dawn={0} /></Plane>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(58% 0, 100% 0, 100% 100%, 42% 100%)'}}>
        <Plane cam={C(540, 1100, 0.9)}><DreamLand t={t} dawn={1} /></Plane>
      </AbsoluteFill>
      <Plane cam={C(540, STREET_Y - 400, 1.25)}>
        <Kid x={540} y={STREET_Y} t={t} seed={5} face={{...FACE.tender, smile: 0.15}} gaze={{x: 0.5, y: -0.3}} headphones={1} jacket={JACKET} rim={2.2} rimColor={DAWN.gold} lightSide={1} />
      </Plane>
      <Shade />
      <Phrase lines={[['SOLO QUIERO'], ['SENTIRME BIEN', DREAM.sky]]} size={84} />
      <Credits />
    </AbsoluteFill>
  );
};

/** 3 — under the tree by the lake at dawn. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 4;
  return (
    <AbsoluteFill style={{background: '#101B38'}}>
      <Plane cam={C(600, DREAM_Y - 420, 1.15)}>
        <DreamLand t={t} dawn={1} />
        <DreamTree x={640} y={DREAM_Y} t={t} />
        <Kid x={600} y={DREAM_Y} t={t} seed={5} face={{...FACE.tender, smile: 0.25}} gaze={{x: 0.5, y: -0.3}} pose={{seat: 1, seatH: 120, tilt: 3}} jacket={JACKET} rim={2} rimColor={DAWN.gold} lightSide={-1} />
      </Plane>
      <Shade />
      <Phrase lines={[['UNA VIDA'], ['DE LA QUE NO', DAWN.gold], ['NECESITE ESCAPAR', DAWN.gold]]} size={74} />
      <Credits />
    </AbsoluteFill>
  );
};
