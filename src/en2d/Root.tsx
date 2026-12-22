import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Contact, Film} from './Film';
import {Frame} from './Frame';
import {SHOTS, TOTAL} from './data/timeline';
import {Sheet, SheetPres} from './scenes/Sheet';
import {Thumb} from './scenes/B';
const h = delayRender('fonts');
Promise.all([new FontFace('Montserrat', `url(${staticFile('en2d/fonts/montserrat-latin-wght-normal.woff2')})`, {weight: '100 900'}).load(), new FontFace('Anton', `url(${staticFile('en2d/fonts/anton-latin-400-normal.woff2')})`).load()]).then((f) => {f.forEach((x) => document.fonts.add(x)); continueRender(h);});
const c = {fps: 60, width: 1920, height: 1080};
const CastSheet = () => <Frame><Sheet /></Frame>;
const PresSheet = () => <Frame><SheetPres /></Frame>;
const ThumbC = () => <Frame><Thumb /></Frame>;
export const Root: React.FC = () => (<>
  <Composition id="EP01" component={Film} durationInFrames={TOTAL} {...c} />
  <Composition id="Contact" component={Contact} defaultProps={{at: 0.6}} durationInFrames={SHOTS.length} {...c} />
  <Composition id="Sheet" component={CastSheet} durationInFrames={1} {...c} />
  <Composition id="SheetPres" component={PresSheet} durationInFrames={1} {...c} />
  <Composition id="Thumb" component={ThumbC} durationInFrames={1} {...c} />
</>);
