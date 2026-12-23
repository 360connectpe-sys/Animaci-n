import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {StickProps} from '../../colapso/components/Stickman';
import {CinematicOverlay} from '../../colapso/components/CinematicOverlay';
import {C, Flat, Layer} from '../../r444/components/flat';
import {FACE, Fig, HeRaw, JACKET, Petals, SERIF, SheRaw} from '../components/cast';
import {PAL, SONG} from '../data/timeline';
import {ShopWindow} from '../env/Sets';

const raw = (p: object) => p as unknown as StickProps;
const T = 3.3;
/** He offers the rose, she is distant; the glass still keeps the embrace. Cold in front, warm in the reflection. */
export const Portada: React.FC = () => {
  const warm = {rim: 1.8, rimColor: '#FFD890', lightSide: 1, shadow: false, t: T, x: 0, y: 0};
  const refl = (
    <Layer p={0.95} o={1}>
      <g transform="translate(0 -300) scale(0.98)">
        <g transform="translate(-86 0)"><HeRaw {...raw({...warm, seed: 405, jacket: JACKET, turn: 0.5, closeEyes: 1, face: {...FACE.tender, happy: 0, smile: 0.6}, pose: {tilt: 8, headX: 6, handR: {x: 186, y: -400}}})} /></g>
        <g transform="translate(92 0)"><SheRaw {...raw({...warm, seed: 407, turn: -0.4, face: FACE.happy, wind: 0.6, pose: {tilt: -10, headX: -8, handL: {x: -188, y: -430}}})} /></g>
      </g>
      <rect x={-596} y={-1106} width={1192} height={952} fill="#FFC27A" opacity={0.03} />
    </Layer>
  );
  return (
    <AbsoluteFill style={{background: '#0B1130'}}>
      <Flat cam={C(0, -600, 1.1)} light={{dir: 1, color: '#9DB8FF', k: 1.3, tint: [0.8, 0.88, 1]}}>
        <ShopWindow t={T} cold={0.95} glass={refl} />
        <Fig who="he" x={-292} y={200} s={1.12} t={T} rose="R" roseRot={12} turn={0.62} gaze={{x: 0.85, y: 0}} face={{...FACE.wistful, smile: 0.05, browIn: 0.8, wet: 0.7, lid: 0.12}} pose={{handR: {x: 172, y: -430}, tilt: 3}} />
        <Fig who="she" x={296} y={200} s={1.12} t={T} turn={0.35} gaze={{x: 0.55, y: 0.25}} face={{...FACE.neutral, smile: -0.08, lid: 0.32, blush: 0.05}} pose={{handL: {x: -92, y: -272}, handR: {x: 92, y: -272}, tilt: 4}} wind={0.4} />
        <Petals t={T} n={20} />
      </Flat>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 48% 24% at 50% 40%, rgba(255,200,120,0.4), rgba(255,190,120,0) 100%)', mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,8,30,0.88) 0%, rgba(10,8,30,0.6) 22%, rgba(10,8,30,0) 36%, rgba(10,8,30,0) 66%, rgba(10,8,30,0.92) 86%)'}} />
      <CinematicOverlay frame={3} vignette={0.4} grain={0.05} />
      <div style={{position: 'absolute', top: 218, left: 0, right: 0, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, color: PAL.ivory, lineHeight: 1.02}}>
        <div style={{fontSize: 118, textShadow: '0 8px 40px #0A0820'}}>EXTRAÑO A</div>
        <div style={{fontSize: 132, color: PAL.red, WebkitTextStroke: '7px #FFF6E6', paintOrder: 'stroke fill', textShadow: '0 10px 44px #0A0820'}}>QUIEN ERAS</div>
      </div>
      <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, fontFamily: SERIF, color: PAL.ivory}}>
        <Img src={staticFile(SONG.cover)} style={{width: 168, height: 126, borderRadius: 12, border: `3px solid ${PAL.gold}`}} />
        <div><div style={{fontWeight: 900, fontSize: 40}}>IMITADORA — ROMEO SANTOS</div><div style={{fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: PAL.gold, marginTop: 6}}>@terecordehoy</div></div>
      </div>
    </AbsoluteFill>
  );
};
