import {LOOK_HER, LOOK_HIM, make} from '../../aquelnap/components/Cast';

/** Him: light tee under a petrol-blue jacket (pass JACKET; off at home). Her (memories): cream sweater, olive detail. Date: short bob, teal. */
export const Him = make({...LOOK_HIM, top: '#F2F0EA', topShade: '#D6D2C6', trim: '#8A9AA8'}, 'tee');
export const Her = make({...LOOK_HER, top: '#F4E6CF', topShade: '#D9C4A2', trim: '#79B89B', legs: '#5A6B3E'}, 'sweater');
export const Date = make({...LOOK_HER, top: '#1FA39A', topShade: '#13776F', trim: '#E9FFF9', hair: '#1B1424', long: false, hairStyle: 'bob', accent: '#FFD166', legs: '#24223A'}, 'tee');
export const JACKET = {k: 1, color: '#19465B', shade: '#103444'};
