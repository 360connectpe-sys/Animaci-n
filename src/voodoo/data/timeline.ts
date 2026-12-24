/**
 * «VOODOO» — Jon Z x Baby Rasta. A player whose progress bar is a red thread sewn to the artwork.
 * WAV used whole: 38.2 s = 2292 frames at 60 fps, 120 bpm (bars of 2 s from 0.39 s). The voice changes on 18.39.
 * public/voodoo/data/letra.txt = lines supplied in the brief; words.json = start of every word (tools/words.py).
 */
import WD from './words.json';
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION = 38.2;
export const DURATION_FRAMES = 2292;
export const SONG = 'voodoo/audio/voodoo.wav';
export const COVER = 'voodoo/images/portada.jpg';
export const LETRA = 'voodoo/data/letra.txt';
export const LINE = WD.line;
export const WORDS = WD.t;
export const w = (cue: number, word: number) => WORDS[cue][word];
export const P = {night: '#111D36', deep: '#0A1226', smoke: '#A7B6C6', red: '#E02642', orange: '#FF823E', cyan: '#50D4EE', ivory: '#FFF3DE', mag: '#D93C93', blue: '#2F5BE0', wood: '#6B4238', wall: '#26406B', brass: '#E9B45C'};
export const WIN = {x: 162, y: 168, s: 756, r: 28};
export const BAR = {x0: 162, x1: 918, y: 1136};
/** Scene marks. */
export const T = {smoke1: 0.45, room: 1.5, mirror: 2.2, pull: 4.95, pop: 6.34, open: 6.55, split: 8.42, floor: 10.78, sofa: 13.12, vanity: 14.42, exit: 15.62, glass: 16.62, pupil: 17.5, drop: 18.38, lens: 21.5, hand: 22.39, hers: 26.39, bed: 30.39, hall: 31.75, finger: 33.0, under: 34.38, sew: 35.0, fold: 36.1, cover: 37.1};
/** 1 on every beat, fading. */
export const pulse = (t: number, k = 6) => Math.exp(-(((t - 0.39 + 10) % 0.5) * k));
export const beat = (t: number) => (t - 0.39) / 0.5;
