/** «Vuelve» — Anuel AA. The WAV has 1,672,254 samples at 44.1 kHz = 37.9196 s → ceil(× 60) = 2276 frames. */
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const LEN = 1672254 / 44100;
export const FRAMES = Math.ceil(LEN * FPS);
export const SONG = 'vuelve/audio/vuelve.wav';
export const COVER = 'vuelve/images/portada.jpg';
export const P = {night: '#07132F', el: '#1456DA', turq: '#26D9DB', amber: '#FFB563', coral: '#FF786F', ink: '#FF304B', ivory: '#FFF6E3', lav: '#B39AE8', navy: '#1D3C8C', line: '#0E0E16'};
/** Scene starts (s), fitted to the voice. */
export const CUT = {window: 4.55, street: 5.0, desk: 9.24, write: 13.42, give: 14.62, deliver: 15.3, door: 16.1, sign: 16.98, dance: 17.78, alone: 20.86, pair: 22.45, shadow: 24.8, glass: 26.7, drawer: 29.55, table: 30.42, dry: 33.18, pen: 34.34, photo: 35.78, his: 36.26, face: 36.78};
/** Key words confirmed on the recording (not the full lyrics); uncertain bits are left out. */
export type Word = {at: number; to: number; key: string; c?: string; x: number; y: number};
export const WORDS: Word[] = [
  {at: 6.84, to: 7.6, key: 'casa', c: P.turq, x: 100, y: 470},
  {at: 10.42, to: 11.6, key: 'investigando', c: P.turq, x: 100, y: 330},
  {at: 14.88, to: 15.5, key: 'flores', c: P.coral, x: 100, y: 330},
  {at: 15.7, to: 16.6, key: 'carta', c: P.turq, x: 100, y: 330},
  {at: 18.68, to: 19.9, key: 'vuelve', c: P.coral, x: 100, y: 330},
  {at: 23.18, to: 24.5, key: 'verte', c: P.coral, x: 100, y: 330},
  {at: 32.22, to: 33.1, key: 'solución', c: P.turq, x: 100, y: 330},
];
