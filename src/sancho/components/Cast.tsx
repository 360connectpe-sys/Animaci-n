import {Look, SKIN, SKIN_SHADE} from '../../colapso/components/Stickman';
import {LOOK_HER, LOOK_HIM, make} from '../../aquelnap/components/Cast';

/** Him: white tee + dark-blue jacket (pass JACKET). Her: soft pink top, long hair. The partner: curly auburn hair, olive hoodie, red cap. */
export const Him = make({...LOOK_HIM, top: '#F7F6FB', topShade: '#DAD7E6', trim: '#9AA0B8'}, 'tee');
export const Her = make({...LOOK_HER, top: '#F6C3D2', topShade: '#DDA0B4', trim: '#FFF6EE', legs: '#2A2A3E'}, 'sweater');
const PARTNER: Look = {skin: SKIN, skinShade: SKIN_SHADE, top: '#5E7A4A', topShade: '#465D36', trim: '#E8E4D0', hair: '#7A3A1E', hairStyle: 'curly', legs: '#3A3A4A', shoes: '#C9CFD8'};
export const Partner = make(PARTNER, 'hoodie');
export const JACKET = {k: 1, color: '#1F3A72', shade: '#152955'};
export const NIGHT_JACKET = {k: 1, color: '#1A1A24', shade: '#0E0E16'};
