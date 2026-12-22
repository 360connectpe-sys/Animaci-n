/**
 * «444 (Remix)» — Entre el ego y la dependencia. Lyric-experience format, flat 2D.
 * To reuse with another song: run tools/analyze.py on it, replace SONG, the audio, the cover, CUTS and WORDS.
 */
import raw from './audio.json';

export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION = 45;
export const DURATION_FRAMES = DURATION * FPS;
export const MUSIC_END = 44.84;
export const SONG = {title: '444 (REMIX)', artists: 'YAN BLOCK · DE LA ROSE · HADES66 · ÑENGO FLOW', file: 'r444/audio/song.wav', cover: 'r444/images/portada.jpg'};
export const PAL = {red: '#D91E36', wine: '#680E26', night: '#090C18', violet: '#783DFF', magenta: '#F238A7', blue: '#278CFF', gold: '#FFC66D', cream: '#FFF3E8'};

type Raw = {fps: number; bpm: number; beats: number[]; bass: number[]; mid: number[]; high: number[]; level: number[]; pulse: number[]; bars: number[][]};
const A = raw as unknown as Raw;
export const BPM = A.bpm;
export const BEATS = A.beats;
const at = (a: number[], t: number) => (a[Math.min(a.length - 1, Math.max(0, Math.round(t * A.fps)))] ?? 0) / 99;
/** Real values of the song at time t, all 0..1. */
export const audio = (t: number) => ({bass: at(A.bass, t), mid: at(A.mid, t), high: at(A.high, t), level: at(A.level, t), pulse: at(A.pulse, t)});
export const bars = (t: number) => A.bars[Math.min(A.bars.length - 1, Math.max(0, Math.round(t * A.fps)))].map((v) => v / 99);
/** Index → time of a beat (89 bpm grid measured on the file). */
export const beat = (i: number) => BEATS[i];

/** Scene cuts, all of them on a beat. `mood` drives the clouds behind the player. */
export const CUTS = [
  {id: 'calle', from: 0, mood: PAL.red, note: 'Seguridad: camina, mira el teléfono, la foto de los dos'},
  {id: 'estilo', from: 5.53, mood: PAL.gold, note: 'Reloj, pulsera, espejos, manos, salen juntos'},
  {id: 'mirada', from: 10.25, mood: PAL.magenta, note: 'La ve en la avenida'},
  {id: 'arte', from: 12.94, mood: PAL.gold, note: 'Ella es una obra de arte'},
  {id: 'fiesta', from: 15.64, mood: PAL.magenta, note: 'Artistas y vida nocturna'},
  {id: 'puente', from: 17.66, mood: PAL.red, note: 'Montaje de complicidad'},
  {id: 'espera', from: 22.38, mood: PAL.blue, note: 'Cuando ella quiere: él espera, ella vive su vida'},
  {id: 'contraste', from: 26.43, mood: PAL.violet, note: 'Mismo café: recuerdo cálido / presente frío'},
  {id: 'darlo', from: 29.12, mood: PAL.wine, note: 'Flores, regalo, mesa para dos; la silla vacía'},
  {id: 'ojos', from: 34.52, mood: PAL.gold, note: 'Terraza: le basta una mirada'},
  {id: 'cambio', from: 39.23, mood: PAL.red, note: 'Llega ella y todo cambia de color'},
  {id: 'lejos', from: 41.26, mood: PAL.blue, note: 'Se aleja; recuerdos; el teléfono'},
  {id: 'cierre', from: 43.95, mood: PAL.red, note: 'La portada, que enlaza con el primer fotograma'},
] as const;
export type SceneId = (typeof CUTS)[number]['id'];
export const cutAt = (id: SceneId) => CUTS.find((c) => c.id === id)!.from;
export const cutEnd = (id: SceneId) => CUTS[CUTS.findIndex((c) => c.id === id) + 1]?.from ?? DURATION;

/**
 * Type on screen: short key words placed on the voice, not the full lyrics.
 * If you hold the rights to the lyrics, add your lines here ({at, to, text, c?, size?, y?}) and they animate the same way.
 */
export type Word = {at: number; to: number; text: string; c?: string; size?: number; y?: number; x?: number; rot?: number; style?: 'pop' | 'neon' | 'soft'};
export const WORDS: Word[] = [
  {at: 1.0, to: 2.45, text: '444', c: PAL.red, size: 190, y: 420, style: 'neon'},
  {at: 5.8, to: 6.95, text: 'SIEMPRE', c: PAL.gold, size: 104},
  {at: 10.3, to: 11.9, text: 'TÚ SABES', c: PAL.magenta, size: 104},
  {at: 14.0, to: 15.5, text: 'ARTE', c: PAL.red, size: 190, y: 440},
  {at: 15.8, to: 17.4, text: 'ARTISTAS', c: PAL.magenta, size: 112},
  {at: 25.0, to: 26.35, text: 'CUANDO TÚ QUIERES', c: PAL.blue, size: 74, style: 'soft'},
  {at: 26.6, to: 28.6, text: 'EL AMOR', c: PAL.red, size: 104, style: 'soft'},
  {at: 32.8, to: 34.4, text: 'TANTO', c: PAL.gold, size: 120, style: 'soft'},
  {at: 35.3, to: 37.2, text: 'QUE ME MIRES', c: PAL.gold, size: 92, style: 'soft', y: 1480},
  {at: 39.3, to: 41.0, text: 'ME TRANSFORMO', c: PAL.red, size: 86, y: 1500},
  {at: 41.1, to: 43.0, text: 'CERCA', c: PAL.blue, size: 120, style: 'soft', y: 1500},
];
