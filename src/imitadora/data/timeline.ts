/**
 * «Imitadora» (Romeo Santos) — the player that comes alive. Flat 2D, no narration: the song tells it.
 * Beat measured on the file: bachata at 126 bpm, first count at 0.42 s. Every cut sits on B(n).
 */
import raw from './audio.json';
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION = 37;
export const DURATION_FRAMES = DURATION * FPS;
export const MUSIC_END = 36.94;
export const SONG = {title: 'IMITADORA', artist: 'ROMEO SANTOS', file: 'imitadora/audio/song.wav', cover: 'imitadora/images/portada.jpg'};
export const BEAT = 60 / 126;
export const B = (n: number) => 0.42 + n * BEAT;
/** Dance count (float) at time t. */
export const count = (t: number) => (t - 0.42) / BEAT;
type Raw = {fps: number; bass: number[]; mid: number[]; high: number[]; level: number[]; pulse: number[]; bars: number[][]};
const A = raw as unknown as Raw;
const at = (a: number[], t: number) => (a[Math.min(a.length - 1, Math.max(0, Math.round(t * A.fps)))] ?? 0) / 99;
export const audio = (t: number) => ({bass: at(A.bass, t), mid: at(A.mid, t), high: at(A.high, t), level: at(A.level, t), pulse: at(A.pulse, t)});
export const bars = (t: number) => A.bars[Math.min(A.bars.length - 1, Math.max(0, Math.round(t * A.fps)))].map((v) => v / 99);

export const PAL = {ivory: '#FFF6E6', red: '#D8203A', wine: '#5E1026', gold: '#F2BE6A', orange: '#F58A4B', coral: '#F2776A', pink: '#F7B2B8', petrol: '#1F4E68', lav: '#9C93D6', night: '#0E1535', violet: '#3B2A70', black: '#110C16'};
/** Scene starts. */
export const T = {baile: 0, busca: B(10), vitrina: B(18), lugares: B(26), banca: B(34), correr: B(42), amanece: B(50), golpe: B(55), ultimo: B(66)};
/** Key words on the voice (short on purpose: not the full lyrics). Add your authorised lines here in the same shape. */
export type Word = {at: number; to: number; text: string; c?: string; size?: number; y?: number; k?: 'soft' | 'big' | 'glass'};
export const WORDS: Word[] = [
  {at: 7.75, to: 9.0, text: '¿dónde está?', c: PAL.ivory, size: 104, y: 400},
  {at: 9.45, to: 11.2, text: 'imitadora', c: PAL.red, size: 142, y: 330, k: 'glass'},
  {at: 16.85, to: 18.5, text: 'la extraño', c: PAL.gold, size: 124, y: 420},
  {at: 19.1, to: 20.4, text: 'se perdió', c: PAL.ivory, size: 112, y: 420},
  {at: 24.35, to: 26.0, text: 'que vuelva', c: PAL.red, size: 124, y: 575},
  {at: 27.0, to: 28.0, text: 'no eres', c: PAL.red, size: 118, y: 360},
  {at: 28.2, to: 29.42, text: 'TÚ', c: PAL.red, size: 330, y: 330, k: 'big'},
];
export const PHRASE = ['Lo más triste es extrañar a alguien', 'que todavía tienes enfrente'];
