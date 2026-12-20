import {LOOK_HER, LOOK_HIM, make} from '../../aquelnap/components/Cast';

/** The protagonist: cream hoodie, dark-green jacket (pass JACKET), headphones, backpack. A new face for the channel: brown messy hair. */
export const Kid = make({...LOOK_HIM, top: '#F3E5CD', topShade: '#D8C6A6', trim: '#6A5A44', hair: '#2A1A12', legs: '#252A36'}, 'hoodie');
export const JACKET = {k: 1, color: '#285E61', shade: '#1B4446'};
export const Pal = make({...LOOK_HER, top: '#F5A65B', topShade: '#D08540', trim: '#FFF0D8', hair: '#1A1210', hairStyle: 'pony', legs: '#2A3A5A'}, 'tee');
