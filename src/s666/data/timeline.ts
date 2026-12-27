/** «666» · El velorio de mis alas. 32.40 s, 1944 frames. Times measured on the supplied WAV (130 bpm, first beat 0.26 s). */
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const FRAMES = 1944;
export const SONG = 's666/audio/666.wav';
export const COVER = 's666/images/portada.png';
export const CREDITS = 'PANDA BLACK  ·  YAN BLOCK  ·  CRIS MJ';
export const BEAT = 60 / 130;
export const bt = (t: number) => (t - 0.263) / BEAT;
export const pulse = (t: number) => (t < 0.263 ? 0 : Math.exp(-(bt(t) % 1) * 4));
export const P = {ink: '#091728', turq: '#20D2CF', ivory: '#FFF0D3', red: '#D31942', redD: '#8A0F30', blue: '#355BFF', coral: '#FF795F', mand: '#FF9C42', fuch: '#F33186', viol: '#522F94', gold: '#FFC84A'};
/** Two thank-yous, two reveals. */
export const G1 = 16.4;
export const G2 = 17.34;
export const D1 = 30.24;
export const D2 = 31.16;
/** Key words on the voice (not the full lyrics). k: accent colour. font: sans to read, hand / serif only for the thank-yous and the close. */
export type Word = {at: number; to: number; pre?: string; key: string; post?: string; c?: string; x: number; y: number; font?: 'hand' | 'serif'; size?: number};
export const WORDS: Word[] = [
  {at: 1.34, to: 2.66, pre: 'por', key: 'WhatsApp', c: P.gold, x: 100, y: 330},
  {at: 3.08, to: 4.3, pre: '¿qué te', key: 'pasa?', c: P.turq, x: 100, y: 330},
  {at: 4.7, to: 5.62, pre: 'yo sé lo que', key: 'pasa', c: P.turq, x: 100, y: 330},
  {at: 8.7, to: 9.8, pre: 'en mi', key: 'casa', c: P.coral, x: 100, y: 400},
  {at: 10.3, to: 11.36, pre: 'no te', key: 'reemplaza', c: P.coral, x: 100, y: 330},
  {at: G1, to: 17.3, key: 'gracias', c: P.gold, x: 110, y: 400, font: 'hand', size: 190},
  {at: G2, to: 18.5, key: 'Gracias.', c: '#FFFFFF', x: 262, y: 500, font: 'serif', size: 150},
  {at: 19.4, to: 20.6, pre: 'el amor es', key: 'falacia', c: P.fuch, x: 100, y: 300},
  {at: 21.34, to: 22.06, pre: 'primera', key: 'vista', c: P.mand, x: 100, y: 300},
  {at: 22.12, to: 23.0, key: 'fantasía', c: P.mand, x: 100, y: 300},
  {at: 23.6, to: 24.62, pre: 'con', key: 'alas', c: P.gold, x: 100, y: 330},
  {at: 25.36, to: 26.24, pre: 'Cupido me', key: 'dijo', c: P.gold, x: 440, y: 330},
  {at: 28.9, to: 29.8, pre: 'las', key: 'alas', c: P.turq, x: 100, y: 1480},
  {at: 29.98, to: 30.86, pre: 'un', key: 'diablo', c: P.red, x: 100, y: 1480, font: 'serif', size: 150},
];
