import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Defs, Layer} from '../../por-esos-ojos/core/camera';
import {Character, EXPR, HER, HIM, Pose, POSE_SIT, POSE_STAND, mixExpr} from '../../por-esos-ojos/characters/Character';
import {EnvDefs} from '../../por-esos-ojos/environments/Environments';
import {BaileDefs, Scene01Room, Scene02Street, Scene03Apartment, Scene04Salon, Scene05Balcony, Scene06Empty, Scene07Garden} from '../env/scenes';
import {BAILE_LOOKS} from '../core/palette';

const T = 3; // still time (seconds) for breathing / particles
const him = {...HIM, outfit: 'blouse' as const};
const memory = {...him, ...BAILE_LOOKS.himMemory};
const present = {...him, ...BAILE_LOOKS.himPresent};
const woman = {...HER, ...BAILE_LOOKS.her};

const Frame: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Camera cam={{x: 540, y: 960, zoom: 1}}>
      <Defs />
      <EnvDefs />
      <BaileDefs />
      {children}
    </Camera>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vignette)" />
    </svg>
  </AbsoluteFill>
);

const stand = (over: Partial<Pose> = {}): Pose => ({...POSE_STAND, ...over});
const sit = (over: Partial<Pose> = {}): Pose => ({...POSE_SIT, ...over});

/* 01 — gancho: he stands by the record player, needle in hand */
export const Still01: React.FC = () => (
  <Frame>
    <Scene01Room t={T} />
    <Layer depth={1}>
      <Character uid="b01" look={memory} x={330} y={1560} pose={stand({armF: [72, 58], armB: [-10, 6], headTilt: 6, headTurn: 0.5})} e={EXPR.nostalgic} />
    </Layer>
  </Frame>
);

/* 02 — el futuro imaginado: the couple walks, hands together */
export const Still02: React.FC = () => (
  <Frame>
    <Scene02Street t={T} />
    <Layer depth={1}>
      <Character uid="b02a" look={present} x={420} y={1620} pose={stand({legF: [18, 10], legB: [-16, 6], armF: [-18, 34], armB: [12, 20], headTurn: 0.3})} e={EXPR.happy} />
      <Character uid="b02b" look={woman} x={660} y={1620} facing={-1} pose={stand({legF: [-16, 8], legB: [14, 10], armF: [-20, 40], armB: [10, 18], headTurn: 0.3})} e={mixExpr(EXPR.happy, EXPR.inLove, 0.4)} />
    </Layer>
  </Frame>
);

/* 03 — la ausencia: he sits on the sofa with a photo in his hand */
export const Still03: React.FC = () => (
  <Frame>
    <Scene03Apartment t={T} />
    <Layer depth={1}>
      <Character uid="b03" look={present} x={330} y={1292} pose={sit({armF: [46, 90], armB: [24, 60], headTilt: 10, lean: 6, headTurn: -0.2})} e={mixExpr(EXPR.nostalgic, EXPR.sad, 0.4)} />
    </Layer>
  </Frame>
);

/* 04 — el baile: pose 1 (inicio), pareja en posición abierta */
const POSE_START = {
  he: stand({armF: [44, 74], armB: [16, 40], legF: [12, 8], legB: [-12, 8], headTurn: 0.4, headTilt: 4}),
  she: stand({armF: [-40, 72], armB: [-18, 40], legF: [-12, 8], legB: [12, 8], headTurn: 0.4, headTilt: -4}),
};
export const Still04: React.FC = () => (
  <Frame>
    <Scene04Salon t={T} />
    <Layer depth={1}>
      <Character uid="b04h" look={present} x={400} y={1700} pose={POSE_START.he} e={EXPR.happy} />
      <Character uid="b04w" look={woman} x={690} y={1700} facing={-1} pose={POSE_START.she} e={mixExpr(EXPR.happy, EXPR.inLove, 0.5)} />
    </Layer>
  </Frame>
);

/* 05 — conexión: both lean on the railing, her head toward his shoulder */
export const Still05: React.FC = () => (
  <Frame>
    <Scene05Balcony t={T} />
    <Layer depth={1}>
      <Character uid="b05h" look={present} x={380} y={1500} pose={stand({armF: [70, 40], armB: [-8, 6], lean: 4, headTurn: 0.2})} e={EXPR.neutral} />
      <Character uid="b05w" look={woman} x={690} y={1500} facing={-1} pose={stand({armF: [-30, 60], armB: [-8, 6], lean: -10, headTilt: -10, headTurn: 0.6})} e={mixExpr(EXPR.inLove, EXPR.happy, 0.3)} />
    </Layer>
  </Frame>
);

/* 06 — aceptar: the empty salon, he reaches a hand toward nothing */
export const Still06: React.FC = () => (
  <Frame>
    <Scene06Empty t={T} />
    <Layer depth={1}>
      <Character uid="b06" look={present} x={560} y={1700} pose={stand({armF: [22, 60], armB: [-8, 6], headTilt: 8, headTurn: 0.35})} e={mixExpr(EXPR.sad, EXPR.neutral, 0.4)} />
    </Layer>
  </Frame>
);

/* 07 — reflexión final: he sits on one chair, the other stays empty */
export const Still07: React.FC = () => (
  <Frame>
    <Scene07Garden t={T} />
    <Layer depth={1}>
      <Character uid="b07" look={present} x={720} y={1492} pose={sit({armF: [10, 50], armB: [10, 40], lean: 4, headTilt: -6, headTurn: 0.5})} e={EXPR.neutral} />
    </Layer>
  </Frame>
);

/* poses: 1 inicio, 2 giro (she turns under his arm), 3 cierre */
const POSE_TURN = {
  he: stand({armF: [62, 52], armB: [14, 30], legF: [28, 4], legB: [-20, 16], headTurn: 0.4}),
  she: stand({armF: [-86, 30], armB: [-30, 40], legF: [-30, 16], legB: [24, 6], headTurn: 0.85, headTilt: -10, lean: -8}),
};
const POSE_END = {
  he: stand({armF: [34, 92], armB: [-6, 10], legF: [4, 0], legB: [-4, 0], lean: 5, headTurn: 0.2}),
  she: stand({armF: [-34, 92], armB: [-12, 8], legF: [-4, 0], legB: [4, 0], lean: -5, headTurn: -0.2}),
};
const poseFrame = (p: {he: Pose; she: Pose}, e1 = EXPR.happy, e2 = EXPR.inLove) => (
  <Frame>
    <Scene04Salon t={T} />
    <Layer depth={1}>
      <Character uid="p-h" look={present} x={400} y={1700} pose={p.he} e={e1} />
      <Character uid="p-w" look={woman} x={690} y={1700} facing={-1} pose={p.she} e={e2} />
    </Layer>
  </Frame>
);
export const Pose01: React.FC = () => poseFrame(POSE_START);
export const Pose02: React.FC = () => poseFrame(POSE_TURN, EXPR.happy, mixExpr(EXPR.happy, EXPR.inLove, 0.6));
export const Pose03: React.FC = () => poseFrame(POSE_END, mixExpr(EXPR.neutral, EXPR.nostalgic, 0.3), EXPR.nostalgic);
export const _unused = {Still01, Still02};
