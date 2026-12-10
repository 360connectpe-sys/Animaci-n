import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Plane} from '../../colapso/scenes/Stage';
import {FACE} from '../../colapso/components/ParamFace';
import {Her, Him} from '../../aquelnap/components/Cast';
import {Glow} from '../../aquelnap/env/World';
import {MONT} from '../../aquelnap/fonts';
import {GARDEN, NIGHT, WARM} from '../data/timeline';
import {AngelGarden, GARDEN_Y, STATUE} from '../env/Garden';
import {BedTop, DuvetTop, HisRoom, ROOM, TOP} from '../env/Rooms';

/**
 * TikTok covers 1080×1920. Title, characters and phrase stay inside the centre band (y 240–1680),
 * so the cover still reads when the profile grid crops it to 3:4.
 */
const stroke = {WebkitTextStroke: '11px #15112A', paintOrder: 'stroke fill'} as const;
const Titles: React.FC<{accent: string; phraseTop?: number; top?: number}> = ({accent, phraseTop = 1380, top = 250}) => (
  <>
    <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 150, lineHeight: 0.92, color: '#fff', ...stroke, textShadow: `0 10px 0 #15112A, 0 0 50px ${accent}`}}>
      A LAS
      <br />
      <span style={{color: accent}}>NOCHES</span>
    </div>
    <div style={{position: 'absolute', top: top + 300, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontSize: 42, letterSpacing: 16, color: '#fff', textShadow: '0 3px 12px rgba(10,4,40,0.95)'}}>JUNIOR H</div>
    <div style={{position: 'absolute', top: phraseTop, left: 50, right: 50, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 64, lineHeight: 1.12, color: '#fff', ...stroke, textShadow: '0 8px 0 #15112A, 0 0 30px rgba(255,67,141,0.6)'}}>
      ME CANSÉ DE ESPERARTE,
      <br />
      <span style={{color: '#FF5FA2'}}>PERO NO DE EXTRAÑARTE.</span>
    </div>
  </>
);
const SmallCover: React.FC<{top?: number; left?: number}> = ({top = 1600, left = 70}) => (
  <Img src={staticFile('alasnoches/images/portada.jpg')} style={{position: 'absolute', top, left, width: 120, height: 120, borderRadius: 14, border: '2px solid rgba(255,255,255,0.85)', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
);

/** A — angel garden: he sits on the stone steps, the marble angel behind, her memory glowing above. */
export const CoverA: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2;
  return (
    <AbsoluteFill>
      <Plane cam={C(STATUE.x, 900, 0.82)}>
        <AngelGarden t={t} grow={1} />
        <Glow x={STATUE.x} y={1500} r={380} c={NIGHT.violet} o={0.18} />
        <Him x={STATUE.x} y={GARDEN_Y} t={t} seed={3} face={{...FACE.wistful, bags: 0.4, wet: 0.6}} gaze={{x: 0, y: 0.35}} pose={{seat: 1, seatH: 186, tilt: 7, handL: {x: -70, y: -300}, handR: {x: 80, y: -300}}} rim={1.8} rimColor={GARDEN.halo} lightSide={1} shadow={false} />
      </Plane>
      <Plane cam={C(540, 960, 1)}>
        <g opacity={0.9}>
          <Glow x={870} y={1060} r={230} c={WARM.gold} o={0.6} />
          <Her x={870} y={1330} s={0.58} t={t} seed={7} face={FACE.tender} gaze={{x: -0.6, y: 0.3}} rim={2} rimColor={WARM.gold} lightSide={-1} shadow={false} />
        </g>
      </Plane>
      <Titles accent={GARDEN.leaf} phraseTop={1560} top={200} />
      <SmallCover top={1730} left={480} />
    </AbsoluteFill>
  );
};

/** B — the empty side of the bed: he lies awake, her warm memory beside him. */
export const CoverB: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1;
  return (
    <AbsoluteFill>
      <Plane cam={C(560, 1480, 1.18)}>
        <BedTop t={t} warm={0} />
        <Him x={TOP.leftX} y={TOP.feetY} t={t} seed={3} face={{...FACE.sad, bags: 0.6, wet: 1, tear: 0.7}} gaze={{x: 0.7, y: 0}} pose={{tilt: 6}} rim={1.2} rimColor={NIGHT.cyan} lightSide={1} shadow={false} />
        <g opacity={0.8}>
          <Glow x={TOP.rightX + 60} y={1400} r={300} c={WARM.gold} o={0.55} />
          <Her x={TOP.rightX + 70} y={TOP.feetY + 20} t={t} seed={7} face={FACE.tender} closeEyes={1} gaze={{x: -0.7, y: 0}} pose={{tilt: -10}} rim={2} rimColor={WARM.gold} lightSide={-1} shadow={false} />
        </g>
        <DuvetTop t={t} warm={0} her={0.8} />
      </Plane>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,6,40,0.75) 0%, rgba(10,6,40,0) 34%, rgba(10,6,40,0) 66%, rgba(10,6,40,0.7) 100%)'}} />
      <Titles accent={NIGHT.cyan} phraseTop={1430} top={230} />
      <SmallCover top={1650} left={480} />
    </AbsoluteFill>
  );
};

/** C — one last night: he stands in front of the lit doorway, her silhouette in the light. */
export const CoverC: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1;
  return (
    <AbsoluteFill>
      <Plane cam={C(ROOM.doorX - 120, 1200, 1.05)}>
        <HisRoom t={t} v={3} clock="3:33" lamp={0.2} monitor={0} door={1} doorLight={1} cal={6} />
        <g opacity={0.95}>
          <Her x={ROOM.doorX} y={ROOM.feetY} t={t} seed={7} face={FACE.tender} gaze={{x: -0.5, y: 0}} rim={2.4} rimColor={WARM.gold} lightSide={-1} shadow={false} />
        </g>
        <Him x={ROOM.doorX - 330} y={ROOM.feetY + 170} s={1.22} t={t} seed={3} back rim={2} rimColor={WARM.gold} lightSide={1} pose={{tilt: 4}} />
      </Plane>
      <Titles accent={WARM.gold} phraseTop={1420} top={230} />
      <SmallCover top={1650} left={480} />
    </AbsoluteFill>
  );
};
