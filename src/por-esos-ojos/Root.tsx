import React from 'react';
import {Still} from 'remotion';
import {TestFrame} from './scenes/TestFrames';

export const PorEsosOjosRoot: React.FC = () => (
  <>
    {[1, 2, 3, 4, 5].map((n) => (
      <Still key={n} id={`Prueba${n}`} component={TestFrame} width={1080} height={1920} defaultProps={{shot: n}} />
    ))}
  </>
);
