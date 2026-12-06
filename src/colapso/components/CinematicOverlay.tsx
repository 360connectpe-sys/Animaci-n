import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/** Vignette, light film grain and a warm→cold grade (cold 0..1). Flash for the match-cut. */
export const CinematicOverlay: React.FC<{frame: number; cold?: number; warm?: number; vignette?: number; grain?: number; flash?: number; black?: number}> = ({frame, cold = 0, warm = 0, vignette = 0.75, grain = 0.07, flash = 0, black = 0}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {warm > 0 && <AbsoluteFill style={{background: '#FF9F5A', opacity: 0.22 * warm, mixBlendMode: 'soft-light'}} />}
    {cold > 0 && <AbsoluteFill style={{background: '#2B4C9B', opacity: 0.35 * cold, mixBlendMode: 'soft-light'}} />}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 62% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)', opacity: vignette}} />
    <Img src={staticFile('neo2/grain.png')} style={{position: 'absolute', left: -((frame * 37) % 200), top: -((frame * 53) % 200), width: 1280, height: 2120, opacity: grain, mixBlendMode: 'overlay'}} />
    {flash > 0 && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #F4F8FF 0%, rgba(220,232,255,0.6) 45%, rgba(200,220,255,0) 80%)', opacity: flash}} />}
    {black > 0 && <AbsoluteFill style={{background: '#000', opacity: black}} />}
  </AbsoluteFill>
);
