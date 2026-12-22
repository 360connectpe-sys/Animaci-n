import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MONT} from '../../aquelnap/fonts';
import {KEY, SONG} from '../data/timeline';
import {Cam3, Stage} from '../components/space';
import {Actor, FACE, cityReflect, himReflect} from '../components/Actors';
import {Motes, SUNSET} from '../env/Sets';
import {CafeSet} from '../env/Interiors';
import {AveNight, nightLight} from '../scenes/PartA';

const T = 2.2;
const HY = -567;
const Title: React.FC<{rows: [string, string, number][]; top: number}> = ({rows, top}) => (
  <div style={{position: 'absolute', top, left: 40, right: 40, textAlign: 'center', fontFamily: MONT, fontWeight: 900}}>
    {rows.map(([s, c, z], i) => <div key={i} style={{fontSize: z, lineHeight: 1.06, color: c, WebkitTextStroke: '14px #0C0A22', paintOrder: 'stroke fill', textShadow: '0 9px 0 #0C0A22, 0 16px 44px rgba(4,2,26,0.85)'}}>{s}</div>)}
  </div>
);
const Credits: React.FC = () => (
  <div style={{position: 'absolute', top: 1560, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
    <Img src={staticFile('mejalo/images/portada.jpg')} style={{width: 132, height: 131, borderRadius: 14, border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 10px 30px rgba(0,0,30,0.6)'}} />
    <div style={{fontFamily: MONT, color: '#fff', textShadow: '0 3px 14px #06041E, 0 0 6px #06041E'}}>
      <div style={{fontWeight: 900, fontSize: 36, color: KEY.now}}>{SONG.title} — {SONG.artist}</div>
      <div style={{fontWeight: 900, fontSize: 40, letterSpacing: 6}}>LO QUE FUIMOS</div>
    </div>
  </div>
);
const Shade: React.FC<{a?: number; b?: number}> = ({a = 0.3, b = 0.88}) => <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(8,8,34,${a}) 0%, rgba(8,8,34,0) 26%, rgba(8,8,34,0) 66%, rgba(8,8,34,${b}) 88%)`}} />;

/** Her eyes at full vector detail, framed so they sit at screen height `y`. */
const HerEyes: React.FC<{y: number; d: number; smile?: number}> = ({y, d, smile = 0.4}) => {
  const s = 1500 / d;
  const cam: Cam3 = {x: 0, y: HY - (y - 960) / s, z: -d, f: 1500};
  return (
    <Stage cam={cam} focus={0} ap={12} light={{...SUNSET.light, dir: -1, k: 1.5}}>
      <AbsoluteFill style={{background: '#F0B27A'}} />
      <Actor who="she" x={0} z={0} t={1} sharp shadow={false} dilate={1} reflect={himReflect(1)} face={{...FACE.smile, smile}} />
    </Stage>
  );
};
const City: React.FC<{cam: Cam3; ap?: number; face?: React.ComponentProps<typeof Actor>['face']; focus?: number; gaze?: {x: number; y: number}}> = ({cam, ap = 10, face, focus = 0, gaze = {x: 0, y: -0.35}}) => (
  <Stage cam={cam} focus={focus} ap={ap} light={nightLight({k: 1.3})}>
    <AveNight t={T} base={-250} clear={300} treeFrom={300} skip={[0, 1, 2, 3]} actors={[[0, <Actor key="he" who="he" jacket="petrol" x={0} z={0} t={1} sharp mirror={0.25} gaze={gaze} reflect={cityReflect(1)} face={face ?? {...FACE.wistful, smile: 0.05, lid: 0.12, wet: 0.4}} />]]} />
  </Stage>
);

/** Main: among a million eyes. */
export const CoverA: React.FC = () => (
  <AbsoluteFill>
    <City cam={{x: 0, y: -705, z: -900, f: 1500}} />
    <AbsoluteFill style={{maskImage: 'radial-gradient(ellipse 660px 400px at 540px 400px, #000 40%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 660px 400px at 540px 400px, #000 40%, transparent 100%)'}}>
      <HerEyes y={440} d={222} />
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 820px 520px at 540px 410px, rgba(255,200,120,0) 40%, rgba(255,180,110,0.35) 72%, rgba(255,150,120,0) 100%)', mixBlendMode: 'screen'}} />
    <Shade a={0.15} />
    <Title top={690} rows={[['ENTRE MILLONES DE OJOS,', '#fff', 66], ['SIGO ELIGIENDO', KEY.love, 92], ['LOS TUYOS', KEY.love, 118]]} />
    <Credits />
  </AbsoluteFill>
);
/** Alternative 1: everybody out of focus, only her gaze stays sharp. */
export const CoverB: React.FC = () => (
  <AbsoluteFill>
    <City cam={{x: 0, y: -760, z: -1250, f: 1500}} ap={16} gaze={{x: 0.3, y: -0.4}} />
    <div style={{position: 'absolute', left: 190, top: 505, width: 700, height: 440, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 9px #FFE7B8, 0 0 90px 30px rgba(255,194,122,0.75)'}}>
      <div style={{position: 'absolute', left: -190, top: -505, width: 1080, height: 1920}}><HerEyes y={750} d={290} /></div>
    </div>
    <Shade a={0.6} />
    <Title top={262} rows={[['¿CÓMO ENAMORARME', '#fff', 74], ['DE OTROS OJOS?', KEY.now, 96]]} />
    <Credits />
  </AbsoluteFill>
);
/** Alternative 2: her golden look above, his blue night below. */
export const CoverC: React.FC = () => {
  const d = 196;
  const s = 1500 / d;
  return (
    <AbsoluteFill>
      <City cam={{x: 0, y: HY - (1290 - 960) / s, z: -d, f: 1500}} gaze={{x: 0, y: 0}} />
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 100% 0, 100% 860px, 0 1000px)'}}>
        <Stage cam={{x: 0, y: -520, z: -900, f: 1500}} light={SUNSET.light} ap={14}><CafeSet t={2} /></Stage>
        <HerEyes y={500} d={d} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 20% 12%, rgba(255,226,160,0.5), rgba(255,190,140,0) 60%)', mixBlendMode: 'screen'}} />
        <Motes2 />
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><path d="M 0 1000 L 1080 860" stroke="#FFE7B8" strokeWidth={9} /></svg>
      <Shade a={0.1} b={0.95} />
      <Title top={838} rows={[['HAY MIRADAS QUE', '#fff', 80], ['NUNCA SE OLVIDAN', KEY.love, 84]]} />
      <Credits />
    </AbsoluteFill>
  );
};
const Motes2: React.FC = () => <Stage cam={{x: 0, y: -500, z: -1500, f: 1500}} light={SUNSET.light} ap={8}><Motes t={3} c={['#FFF0D0', '#FFD18A']} n={26} /></Stage>;
