/** «Cuando no era cantante (Remix)» · 38.616 s → 2317 frames at 60 fps. Times measured on Cancion_Completa.wav. */
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const FRAMES = 2317;
export const SONG = 'valeria/audio/cancion.wav';
export const COVER = 'valeria/images/portada.jpg';
export const TITLE = 'CUANDO NO ERA CANTANTE (REMIX)';
export const CREDITS = 'Bogueto · Fuerza Regida · Anuel AA · Yung Beef';
export const P = {ink: '#0D1220', ivory: '#FFF3DC', cherry: '#C8264A', turq: '#1FB7B4', petrol: '#14606B', gold: '#FFC24A', yellow: '#FFD84D', sea: '#0E3E55', night: '#132444', plum: '#3A2150', red: '#FF2B2B'};
/** The only cut-away: first syllable of the first «como» → end of that «antes». 108 frames. */
export const CAMEO: [number, number] = [34.3, 36.1];
/** Key words on the voice (not the full lyrics). None may overlap CAMEO. */
export type Word = {at: number; to: number; pre?: string; key: string; c?: string; x: number; y: number};
export const WORDS: Word[] = [
  {at: 2.28, to: 3.3, pre: 'se', key: 'mira', c: P.yellow, x: 100, y: 1590},
  {at: 5.2, to: 6.4, pre: 'apagamos la', key: 'luz', c: P.yellow, x: 100, y: 1590},
  {at: 7.7, to: 8.9, pre: 'cuando estoy', key: 'adentro', c: P.gold, x: 100, y: 1590},
  {at: 11.42, to: 12.6, key: 'chula', c: P.cherry, x: 100, y: 330},
  {at: 13.2, to: 14.5, pre: 'cuando estás', key: 'sola', c: P.yellow, x: 100, y: 330},
  {at: 16.0, to: 17.4, pre: 'casa', key: 'sola', c: P.yellow, x: 100, y: 330},
  {at: 18.1, to: 19.5, pre: 'nada', key: 'extravagante', c: P.turq, x: 100, y: 330},
  {at: 21.1, to: 22.6, pre: 'chulo', key: 'elegante', c: P.gold, x: 100, y: 330},
  {at: 22.95, to: 24.2, pre: '¿y qué', key: 'tal?', c: P.turq, x: 100, y: 570},
  {at: 25.32, to: 27.0, pre: 'nos miramos de', key: 'nuevo', c: P.turq, x: 100, y: 330},
  {at: 29.0, to: 30.4, pre: 'ganas de', key: 'vernos', c: P.gold, x: 100, y: 570},
  {at: 31.2, to: 32.7, pre: 'darte esos', key: 'besotes', c: P.cherry, x: 100, y: 570},
  {at: 37.4, to: 38.7, pre: 'como', key: 'antes', c: P.gold, x: 100, y: 570},
];
