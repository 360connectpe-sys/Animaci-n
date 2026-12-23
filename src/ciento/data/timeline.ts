/**
 * «111» — Yan Block. A music player whose artwork is alive; at the first question the artwork opens to the whole screen.
 * WAV used whole: 37.5 s = 2250 frames at 60 fps. Lyrics come from public/ciento/data/letra.srt (supplied file, read at render time).
 * words.json = start of every word, aligned on the audio with tools/align.py. Edit either file to retime or correct the lyrics.
 */
import raw from './audio.json';
import WORDS from './words.json';
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION = 37.5;
export const DURATION_FRAMES = 2250;
export const SONG_FILE = 'ciento/audio/song.wav';
export const SRT_FILE = 'ciento/data/letra.srt';
export const COVER = 'ciento/images/portada.jpg';
export const BEAT = 60 / 128;
export const w = (cue: number, word: number) => WORDS[cue][word];
export {WORDS};
const A = raw as unknown as {fps: number; bass: number[]; mid: number[]; high: number[]; level: number[]};
const at = (a: number[], t: number) => (a[Math.min(a.length - 1, Math.max(0, Math.round(t * A.fps)))] ?? 0) / 99;
export const audio = (t: number) => ({bass: at(A.bass, t), mid: at(A.mid, t), high: at(A.high, t), level: at(A.level, t)});
export const P = {deep: '#07192E', night: '#0B2A4A', cyan: '#49CCFF', ivory: '#FFF3DA', amber: '#FFAF61', cover: '#0A95F0', ink: '#050D18', sky: '#BDEBFF'};
/** The artwork window and where it opens. */
export const WIN = {x: 160, y: 168, s: 760, r: 32};
export const OPEN = 6.2;
export const OPEN_D = 0.85;
/** Scene marks. */
export const T = {gone: 2.72, back: 3.36, open: OPEN, split: 7.94, join: w(4, 4), list: 10.54, table: 12.1, breeze: 15.42, ink: 17.3, memory: 19.3, present: 21.16, street: 24.49, puddle: 25.85, rise: 28.3, stop: 29.18, wipe: 34.12, face: 35.0};
/** Three dots, one story: same place and colour in the first and last seconds. */
export const DOTS = {x: 560, y: 300, gap: 58, r: 16};
