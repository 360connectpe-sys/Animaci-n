import React from 'react';
import {Composition, Still} from 'remotion';
import {Film} from './scenes/Film';
import {DURATION, FPS} from './core/timeline';
import {TestFrame} from './scenes/TestFrames';
import {CharacterSheet} from './scenes/CharacterSheet';

export const PorEsosOjosRoot: React.FC = () => (
  <>
    <Composition id="PorEsosOjos" component={Film} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="Personajes" component={CharacterSheet} width={1080} height={1920} />
    {[1, 2, 3, 4, 5].map((n) => (
      <Still key={n} id={`Prueba${n}`} component={TestFrame} width={1080} height={1920} defaultProps={{shot: n}} />
    ))}
  </>
);
