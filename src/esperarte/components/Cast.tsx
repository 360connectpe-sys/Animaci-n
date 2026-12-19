import {LOOK_HER, LOOK_HIM, make} from '../../aquelnap/components/Cast';

/** She (the protagonist): long hair, lavender top. He: curly dark hair, light tee under a dark-teal jacket (pass JACKET). */
export const She = make({...LOOK_HER, top: '#C7B6F2', topShade: '#A38FE0', trim: '#FFF0D8', legs: '#3A4A7A'}, 'tee');
export const SheGala = make({...LOOK_HER, top: '#E84E9D', topShade: '#B83A7C', trim: '#FFC76B', legs: '#2A2040'}, 'sweater');
export const He = make({...LOOK_HIM, top: '#EAEFF0', topShade: '#C8D0D4', trim: '#56707A', hair: '#15110E', hairStyle: 'curly', legs: '#1E262A'}, 'tee');
export const Mate = make({...LOOK_HIM, top: '#FFB070', topShade: '#D88A4E', trim: '#FFF0D8', hair: '#3A2418', hairStyle: 'cap', accent: '#387CFF', legs: '#2A2A3A'}, 'tee');
export const JACKET = {k: 1, color: '#204B63', shade: '#143444'};
