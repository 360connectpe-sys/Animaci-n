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

/** World-space SVG stage with camera, vignette and an optional colour grade. */
export const Stage: React.FC<{cam: Cam; children: React.ReactNode; grade?: string; gradeAmt?: number; vignette?: number}> = ({cam, children, grade, gradeAmt = 0, vignette = 1}) => (
  <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    <Camera cam={cam}>
      <Defs />
      <defs>
        <filter id="cp-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
      </defs>
      {children}
    </Camera>
    {grade && gradeAmt > 0 && <AbsoluteFill style={{background: grade, opacity: gradeAmt, mixBlendMode: 'soft-light'}} />}
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: vignette}}>
      <rect width={1080} height={1920} fill="url(#vignette)" />
    </svg>
  </AbsoluteFill>
);
