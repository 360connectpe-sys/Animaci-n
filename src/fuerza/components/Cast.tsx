import React from 'react';
import {Look, Pose, SKIN, SKIN_SHADE} from '../../colapso/components/Stickman';
import {Her, Him, LOOK_HIM, make, walkPose} from '../../aquelnap/components/Cast';

/**
 * Cast for «EXCESOS». Same classic rig as every Lo que fuimos video: big round head, capsule torso,
 * stick arms and legs. The protagonist and the ex are the channel's usual pair; everybody else gets
 * their own hair style, colours and dance rhythm.
 */
export {Him};
export {walkPose};
/** The ex (memory of scene 3): the channel's usual girl. */
export const Ex = Her;

const base = {skin: SKIN, skinShade: SKIN_SHADE, shoes: '#F7F5FB'};
/** Terrace: interested, relaxed, short bob with a hair clip. */
export const LOOK_CRUSH: Look = {...base, top: '#1FA39A', topShade: '#13776F', trim: '#E9FFF9', hair: '#1B1424', hairStyle: 'bob', accent: '#FFD166', legs: '#24223A'};
/** Imagined person (scene 9): auburn ponytail, terracotta jacket — clearly not the ex. */
export const LOOK_DREAM: Look = {...base, top: '#D9663F', topShade: '#B04A2A', trim: '#FFE9D6', hair: '#8E3B22', hairStyle: 'pony', legs: '#3C4F7A'};
export const Crush = make(LOOK_CRUSH, 'tee');
export const Dream = make(LOOK_DREAM, 'sweater');

/** The protagonist's friends: four distinct people. */
export const FRIEND_LOOKS: Look[] = [
  {...base, top: '#E2343F', topShade: '#B0222C', trim: '#FFE1E3', hair: '#1A1210', hairStyle: 'curly', legs: '#22223A'}, // Leo — curly, red tee
  {...base, top: '#F2C230', topShade: '#C99A16', trim: '#FFF6D6', hair: '#2A1C16', hairStyle: 'bun', legs: '#283A66'}, // Dani — bun, yellow
  {...base, top: '#3B6BFF', topShade: '#2A4FC0', trim: '#E6EEFF', hair: '#151018', hairStyle: 'cap', accent: '#111018', legs: '#1C1C28'}, // Toño — cap, blue
  {...base, top: '#9B5CFF', topShade: '#7440D0', trim: '#F1E6FF', hair: '#D9A35A', long: true, legs: '#1E1E30'}, // Vale — long blonde, violet
];
const FRIENDS = FRIEND_LOOKS.map((l, i) => make(l, i === 0 ? 'tee' : i === 1 ? 'sweater' : i === 2 ? 'hoodie' : 'tee'));
type P = React.ComponentProps<typeof Crush>;
export const Friend: React.FC<P & {i: number}> = ({i, ...p}) => {
  const F = FRIENDS[i % FRIENDS.length];
  return <F {...p} />;
};

/** Club crowd: hair styles × tops × hair colours, no two neighbours alike. */
const TOPS = [['#FF2FB4', '#C01C86'], ['#21E4FF', '#12A6BD'], ['#8A2BFF', '#6418C8'], ['#FFC94A', '#CF9A24'], ['#2E6BFF', '#1E4AC0'], ['#FF6A3D', '#CC4A22'], ['#2B2A44', '#1B1A2E'], ['#E8E6F4', '#BDB9D2']];
const HAIRS = ['#151018', '#3E2418', '#8E3B22', '#D9A35A', '#2A1C16', '#5A2A6A'];
const STYLES: Partial<Look>[] = [{}, {long: true}, {hairStyle: 'bob'}, {hairStyle: 'curly'}, {hairStyle: 'cap', accent: '#FF2FB4'}, {hairStyle: 'bun'}, {beanie: '#2B2A44'}, {hairStyle: 'pony'}, {hairStyle: 'cap', accent: '#21E4FF'}];
const CROWD_LOOKS: Look[] = Array.from({length: 18}).map((_, i) => {
  const [top, topShade] = TOPS[(i * 3) % TOPS.length];
  return {...base, top, topShade, trim: '#FFFFFF', hair: HAIRS[(i * 5) % HAIRS.length], legs: ['#1C1C2C', '#283A66', '#2A2030'][i % 3], ...STYLES[i % STYLES.length]};
});
const CROWD = CROWD_LOOKS.map((l, i) => make(l, (['tee', 'sweater', 'hoodie'] as const)[i % 3]));
export const Dancer: React.FC<P & {i: number}> = ({i, ...p}) => {
  const D = CROWD[i % CROWD.length];
  return <D {...p} />;
};

/** A dance pose: each dancer has their own tempo, arm style and bounce. */
export const dancePose = (t: number, i: number, energy = 1): Pose => {
  const bpm = 1.55 + ((i * 7) % 5) * 0.06; // beats per second ≈ 93–112 bpm
  const ph = t * bpm * Math.PI * 2 + i * 1.7;
  const b = Math.abs(Math.sin(ph / 2));
  const style = i % 4;
  const up = style === 0 ? 1 : style === 1 ? 0.6 + 0.4 * Math.sin(ph / 4) : style === 2 ? 0.2 : 0.45;
  const sw = Math.sin(ph / 2) * 40 * energy;
  const hy = -300 - 300 * up * energy;
  return {
    bob: b * 22 * energy,
    tilt: Math.sin(ph / 2) * 7 * energy,
    lean: Math.sin(ph / 4) * 4 * energy,
    handL: {x: -120 - 30 * up + sw, y: hy + Math.sin(ph) * 30 * energy},
    handR: {x: 120 + 30 * up + sw, y: hy + Math.cos(ph) * 30 * energy},
  };
};
export const LOOK_ME = LOOK_HIM;
