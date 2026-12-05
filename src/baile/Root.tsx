import React from 'react';
import {Composition, Still} from 'remotion';
import {BaileFilm, BAILE_DURATION_FRAMES} from './scenes/Film';
import {Still01, Still02, Still03, Still04, Still05, Still06, Still07, Pose01, Pose02, Pose03} from './scenes/Stills';

export const BaileRoot: React.FC = () => (
  <>
    <Composition id="BaileInolvidable" component={BaileFilm} durationInFrames={BAILE_DURATION_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="Baile01-Gancho" component={Still01} width={1080} height={1920} />
    <Still id="Baile02-FuturoImaginado" component={Still02} width={1080} height={1920} />
    <Still id="Baile03-Ausencia" component={Still03} width={1080} height={1920} />
    <Still id="Baile04-Salsa" component={Still04} width={1080} height={1920} />
    <Still id="Baile05-Conexion" component={Still05} width={1080} height={1920} />
    <Still id="Baile06-Aceptar" component={Still06} width={1080} height={1920} />
    <Still id="Baile07-Reflexion" component={Still07} width={1080} height={1920} />
    <Still id="Pose1-Inicio" component={Pose01} width={1080} height={1920} />
    <Still id="Pose2-Giro" component={Pose02} width={1080} height={1920} />
    <Still id="Pose3-Cierre" component={Pose03} width={1080} height={1920} />
  </>
);
