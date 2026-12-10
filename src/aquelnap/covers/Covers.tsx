import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {Her, Him} from '../components/Cast';
import {BED, Beach, Bedroom, Blanket, CityAbove, Glow, SAND_Y} from '../env/World';
import {COSMOS, MEMORY, PRESENT} from '../data/timeline';
import {MONT} from '../fonts';

/**
 * TikTok covers 1080×1920. Everything important sits inside the centre 1080×1440 band (y 240–1680)
 * so the cover still reads when TikTok crops it to 3:4 on the profile grid.
 */
const stroke = {WebkitTextStroke: '10px #15112A', paintOrder: 'stroke fill'} as const;
const Titles: React.FC<{accent: string; phraseTop?: number}> = ({accent, phraseTop = 1370}) => (
  <>
    <div style={{position: 'absolute', top: 290, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 150, lineHeight: 0.95, color: '#fff', ...stroke, textShadow: `0 10px 0 #15112A, 0 0 50px ${accent}`}}>
      AQUEL NAP
      <div style={{fontSize: 120, color: accent, letterSpacing: 18}}>ZZZZ</div>
    </div>
    <div style={{position: 'absolute', top: 590, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 40, letterSpacing: 14, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.9)'}}>RAUW ALEJANDRO</div>
    <div style={{position: 'absolute', top: phraseTop, left: 60, right: 60, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 74, lineHeight: 1.1, color: '#fff', ...stroke, textShadow: '0 8px 0 #15112A, 0 0 30px rgba(255,79,163,0.7)'}}>
      ENTRE MILLONES,
      <br />
      <span style={{color: PRESENT.neonPink}}>SIGUES SIENDO TÚ.</span>
    </div>
  </>
);
const SmallCover: React.FC<{top?: number; right?: number}> = ({top = 1580, right = 70}) => (
  <Img src={staticFile('aquelnap/images/portada.jpg')} style={{position: 'absolute', top, right, width: 120, height: 120, borderRadius: 14, border: '2px solid rgba(255,255,255,0.8)', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
);

/** A — cosmic: him below, looking up at a huge moon; she glows inside the nebula like a memory. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <Plane cam={C(540, 1150, 0.95)}>
        <CityAbove t={t} />
      </Plane>
      <Plane cam={C(540, 960, 1)}>
        <Glow x={540} y={760} r={520} c={COSMOS.fuchsia} o={0.35} />
        <Glow x={540} y={760} r={330} c={COSMOS.cyan} o={0.25} />
        <circle cx={540} cy={800} r={250} fill="#F6F2FF" opacity={0.95} />
        <circle cx={470} cy={740} r={40} fill="#E2DAF6" />
        <circle cx={620} cy={880} r={30} fill="#E2DAF6" />
        <g opacity={0.92}>
          <Glow x={540} y={830} r={240} c={MEMORY.gold} o={0.5} />
          <Her x={540} y={1150} s={0.62} t={t} seed={7} expression="tender" gaze={{x: 0, y: 0.4}} rim={2} rimColor={MEMORY.gold} shadow={false} />
        </g>
        <Glow x={540} y={1700} r={420} c={PRESENT.violet} o={0.45} />
        <Him x={540} y={2190} s={1.05} t={t} seed={3} expression="wistful" gaze={{x: 0, y: -0.9}} pose={{tilt: -3}} rim={1.6} rimColor={COSMOS.cyan} lightSide={1} shadow={false} />
      </Plane>
      <Titles accent={COSMOS.cyan} phraseTop={1210} />
      <SmallCover top={1530} right={70} />
    </AbsoluteFill>
  );
};

/** B — romantic: the two of them at the beach under a spectacular sunset. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <Plane cam={C(555, 1250, 1.25)}>
        <Beach t={t} />
        <Glow x={555} y={1100} r={300} c={MEMORY.gold} o={0.5} />
        <Him x={420} y={SAND_Y} t={t} seed={3} expression="tender" pose={{tilt: 12, headX: 6, handR: {x: 220, y: -430}}} rim={1.4} rimColor={MEMORY.sunset} lightSide={1} />
        <Her x={690} y={SAND_Y} t={t} seed={7} expression="tender" pose={{tilt: -12, headX: -6, handL: {x: -220, y: -430}}} rim={1.4} rimColor={MEMORY.gold} lightSide={-1} />
      </Plane>
      <Titles accent={MEMORY.gold} phraseTop={1440} />
      <SmallCover top={1640} right={70} />
    </AbsoluteFill>
  );
};

/** C — emotional: alone in his room at night, her memory glowing beside him. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <Plane cam={C(540, 1250, 1.2)}>
        <Bedroom t={t} />
        <Him x={400} y={BED.feetY} t={t} seed={3} expression="sad" gaze={{x: 0.85, y: 0}} pose={{seat: 1, seatH: 380, tilt: 4}} rim={1.4} rimColor={PRESENT.turquoise} lightSide={-1} shadow={false} />
        <Glow x={720} y={1300} r={300} c={MEMORY.gold} o={0.4} />
        <g>
          <Her x={720} y={BED.feetY} t={t} seed={7} expression="tender" gaze={{x: -0.8, y: 0}} pose={{seat: 1, seatH: 380, tilt: -6}} rim={2} rimColor={MEMORY.gold} lightSide={-1} shadow={false} />
        </g>
        <Blanket t={t} />
      </Plane>
      <Titles accent={PRESENT.neonPink} phraseTop={1460} />
      <SmallCover top={1640} right={70} />
    </AbsoluteFill>
  );
};
