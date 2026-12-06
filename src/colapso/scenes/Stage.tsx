import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Defs} from '../../por-esos-ojos/core/camera';
import {kf} from '../../por-esos-ojos/core/anim';

export type Cam = {x: number; y: number; zoom: number};
export const C = (x: number, y: number, zoom: number): Cam => ({x, y, zoom});
export const camKf = (t: number, keys: [number, Cam][]): Cam => ({
  x: kf(t, keys.map(([k, c]) => [k, c.x])),
  y: kf(t, keys.map(([k, c]) => [k, c.y])),
  zoom: kf(t, keys.map(([k, c]) => [k, c.zoom])),
});

/** One world-space camera plane. Several planes with the same cam make depth (blurred back plates). */
export const Plane: React.FC<{cam: Cam; blur?: number; children: React.ReactNode}> = ({cam, blur = 0, children}) => (
  <AbsoluteFill style={{filter: blur ? `blur(${blur}px)` : undefined}}>
    <Camera cam={cam}>
      <Defs />
      {children}
    </Camera>
  </AbsoluteFill>
);
