/**
 * «Fuera del planeta» — Eloy y Randy. Same workshop as BAILE INoLVIDABLE (type as objects, paper, ink, looping vinyl).
 * WAV used whole: 38.75 s = 2325 frames at 60 fps. Tempo measured on the file: 95 bpm, first kick at 0.1167 s.
 * b(n) = time of beat n. HIT = stressed syllable of each word on screen, checked with two recognisers.
 */
import raw from './audio.json';
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION = 38.75;
export const DURATION_FRAMES = 2325;
export const SONG_FILE = 'planeta/audio/song.wav';
export const COVER = 'planeta/images/portada.jpg';
export const BEAT = 60 / 95;
export const b = (n: number) => 0.1167 + n * BEAT;
export const cnt = (t: number) => (t - 0.1167) / BEAT;
type Raw = {fps: number; bass: number[]; mid: number[]; high: number[]; level: number[]; pulse: number[]; bars: number[][]};
const A = raw as unknown as Raw;
const at = (a: number[], t: number) => (a[Math.min(a.length - 1, Math.max(0, Math.round(t * A.fps)))] ?? 0) / 99;
export const audio = (t: number) => ({bass: at(A.bass, t), mid: at(A.mid, t), high: at(A.high, t), level: at(A.level, t), pulse: at(A.pulse, t)});
export const bars = (t: number) => A.bars[Math.min(A.bars.length - 1, Math.max(0, Math.round(t * A.fps)))].map((v) => v / 99);
export const P = {paper: '#FFF1D8', ink: '#100E1B', coral: '#FF405D', blue: '#3455FF', lime: '#DAFA58', teal: '#3FD6D0', plum: '#9A4A86', gold: '#FFC23D'};
export const HIT = {normal: 0.98, altura: 3.06, chula1: 4.28, chula2: 5.46, planeta1: 9.12, chula3: 11.84, chula4: 12.6, planeta2: 14.24, chula5: 17.46, planeta3: 19.32, monton: 22.02, otra: 22.92, igual: 23.16, alucinar: 28.18, tocar: 30.66, extra: 31.04, solitaria: 33.96, viajar: 37.18};
export const T = {paso: 0, chula: b(6), gravedad: b(17), multitud: b(26), orbitas: b(38), ritmo: b(47), viaje: b(57)};
