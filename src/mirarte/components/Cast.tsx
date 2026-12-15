import {Look} from '../../colapso/components/Stickman';
import {LOOK_HER, LOOK_HIM, make} from '../../aquelnap/components/Cast';

/**
 * Same two people all along (classic rig: round head, real torso, stick arms and legs).
 * Past: he wears a light tee, she a warm cream sweater. Present: he wears a white tee under a dark-blue
 * jacket (pass NOW_JACKET), she a lavender sweater. Faces, hair and proportions never change.
 */
const HIM_PAST: Look = {...LOOK_HIM, top: '#F3EFE6', topShade: '#D8D0C2', trim: '#8A8FA8'};
const HIM_NOW: Look = {...LOOK_HIM, top: '#F7F6FB', topShade: '#DAD7E6', trim: '#9AA0B8'};
const HER_NOW: Look = {...LOOK_HER, top: '#C9B6FF', topShade: '#A68FE6', trim: '#FFF6E8'};
export const HimPast = make(HIM_PAST, 'tee');
export const HimNow = make(HIM_NOW, 'tee');
export const HerPast = make(LOOK_HER, 'sweater');
export const HerNow = make(HER_NOW, 'sweater');
export const NOW_JACKET = {k: 1, color: '#1F3A72', shade: '#152955'};
