import React from 'react';
import {Still} from 'remotion';
import {TestFrame} from './scenes/TestFrames';
import {CharacterSheet} from './scenes/CharacterSheet';

export const PorEsosOjosRoot: React.FC = () => (
  <>
    <Still id="Personajes" component={CharacterSheet} width={1080} height={1920} />
    {[1, 2, 3, 4, 5].map((n) => (
      <Still key={n} id={`Prueba${n}`} component={TestFrame} width={1080} height={1920} defaultProps={{shot: n}} />
    ))}
  </>
);
