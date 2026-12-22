import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MONT} from '../../aquelnap/fonts';
import {CinematicOverlay} from '../../colapso/components/CinematicOverlay';
import {PAL, SONG} from '../data/timeline';
import {C, FACE, Fig, Flat} from '../components/flat';
import {Terrace} from '../env/Sets';
import {COLD, Embers, WARM} from '../scenes/Scenes';

const T = 20.36;
/** The same picture painted twice, warm and cold, cut through his face. */
const Half: React.FC<{w: number}> = ({w}) => (
  <Flat cam={C(0, -430, 1.95)} soft={3} light={w ? {...WARM, k: 1.7, color: '#FF8A4E'} : {...COLD, dir: 1, k: 1.7, color: '#4E9BFF'}}>
    <Terrace t={T} w={w} />
    <Fig who="she" jacket x={-160} y={-50} s={0.8} t={T} shadow={0} turn={0.3} gaze={{x: 0.35, y: 0}} wind={-1} face={{...FACE.smile, smile: 0.35}} pose={{tilt: -5}} dilate={1} />
    <Fig who="he" jacket x={82} y={140} s={1.12} t={T} shadow={0} gaze={{x: -0.45, y: 0.05}} turn={-0.1} dilate={1} face={{...FACE.wistful, smile: 0.12, browIn: 0.75, lid: 0.12, wet: 0.6}} pose={{tilt: 3}} />
    <Embers t={T} c={w ? [PAL.gold, PAL.red] : [PAL.blue, '#9CC4FF']} n={34} k={0.9} />
  </Flat>
);
const Cover: React.FC<{sub?: boolean}> = ({sub}) => (
  <AbsoluteFill>
    <Half w={1} />
    <AbsoluteFill style={{clipPath: 'polygon(69% 0, 100% 0, 100% 100%, 49% 100%)'}}><Half w={0} /></AbsoluteFill>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><path d="M 745 0 L 529 1920" stroke="#FFF3E8" strokeWidth={26} opacity={0.25} style={{filter: 'blur(14px)'}} /><path d="M 745 0 L 529 1920" stroke="#FFF3E8" strokeWidth={6} /></svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,4,16,0.6) 0%, rgba(8,4,16,0) 30%, rgba(8,4,16,0) 55%, rgba(8,4,16,0.92) 84%)'}} />
    <CinematicOverlay frame={3} vignette={0.45} grain={0.05} />
    <div style={{position: 'absolute', top: sub ? 1130 : 1165, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, color: '#FFF6EE'}}>
      <div style={{fontSize: 300, lineHeight: 0.9, letterSpacing: 4, WebkitTextStroke: '20px #0A0614', paintOrder: 'stroke fill', textShadow: `0 0 60px ${PAL.red}, 0 12px 0 #0A0614`}}>444</div>
      <div style={{fontSize: 104, lineHeight: 1.05, letterSpacing: 22, marginLeft: 22, color: PAL.red, WebkitTextStroke: '14px #0A0614', paintOrder: 'stroke fill'}}>REMIX</div>
      {sub && <div style={{fontSize: 42, marginTop: 14, letterSpacing: 1, color: PAL.gold, WebkitTextStroke: '9px #0A0614', paintOrder: 'stroke fill'}}>ENTRE EL EGO Y LOS SENTIMIENTOS</div>}
    </div>
    <div style={{position: 'absolute', top: 1622, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: MONT, color: PAL.cream}}>
      <Img src={staticFile(SONG.cover)} style={{width: 116, height: 116, borderRadius: 14, border: '2px solid rgba(255,243,232,0.6)'}} />
      <div><div style={{fontWeight: 800, fontSize: 24}}>YAN BLOCK · DE LA ROSE</div><div style={{fontWeight: 800, fontSize: 24}}>HADES66 · ÑENGO FLOW</div><div style={{fontWeight: 900, fontSize: 30, letterSpacing: 5, marginTop: 8}}>LO QUE FUIMOS</div></div>
    </div>
  </AbsoluteFill>
);
export const CoverMain: React.FC = () => <Cover sub />;
export const CoverAlt: React.FC = () => <Cover />;
