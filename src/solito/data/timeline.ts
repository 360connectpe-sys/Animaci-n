/**
 * «Nunca te voy a dejar solito» — story sent by a follower, seen from his side.
 * Narration used whole (95.52 s, untouched speed) + 1.98 s of music = 97.5 s = 5850 frames at 60 fps.
 * words.json = [start, end] of every scripted word, aligned with tools/align.py. SUBS: | new card, / new line, *cyan word*.
 */
import WORDS from './words.json';
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION_FRAMES = 5850;
export const MIX = 'solito/audio/mezcla.wav';
export const VOICE = 'solito/audio/voz_sola.wav';
export const COVER = 'solito/images/portada.jpg';
export const w = (line: number, word: number) => WORDS[line][word][0];
export {WORDS};
export const P = {petrol: '#072A34', deep: '#041B22', turq: '#158C99', indigo: '#22234E', cyan: '#87F1EB', ivory: '#EFF7ED', peach: '#FFAF83', amber: '#F6C275', mustard: '#E3AC3C', pack: '#2F67B5', packD: '#1F4A8A'};
/** Scene starts. */
export const T = {bench: 0.74, hands: w(0, 10) - 0.05, wide: 6.12, close: 8.5, memory: 12.55, draw: 15.35, laugh: 17.45, walk: 18.95, shadows: 21.5, his: 24.55, hers: 26.6, yard: 28.2, split: 31.15, phone: 40.1, tuck: 48.75, room: 52.3, advice: 56.25, eyes: 62.0, hall: 66.35, far: 71.45, library: 78.4, paper: 83.3, end: 87.62};
export const SUBS = [
  '¿Alguna vez amaste/tanto a alguien|que terminaste/aconsejándole|que *volviera*/con la persona|que te estaba/*reemplazando?*',
  'Esta historia/nos la compartió|uno de nuestros/*seguidores.*',
  'Un *amor*/de colegio,|de esos que/te hacen imaginar|una *vida* entera/junto a alguien|sin saber siquiera/qué les espera mañana.',
  'Todo parecía/ir bien,|hasta que un/pequeño problema|comenzó a/*distanciarlos.*',
  'Y mientras él/intentaba recuperar|lo que tenían,|ella comenzaba/a sentir algo|por *alguien* más.',
  'A pesar de/haber terminado,|seguían hablando,|extrañándose|y manteniendo viva/la *esperanza* de volver.',
  'Pero poco a poco,|los “te amo”/comenzaron a desaparecer,|las conversaciones|se hicieron más cortas|y el cariño dejó/de sentirse *igual.*',
  'Él se daba/cuenta de todo,|pero prefería/guardar *silencio*|por miedo a perderla/definitivamente.',
  'Hasta que un día,|con el corazón/destrozado,|le aconsejó/que *volviera*|con aquel chico.',
  'Aunque en el fondo/esperaba|que ella le dijera|que quería quedarse/con *él.*',
  'Pero al día siguiente,|ellos *volvieron.*',
  'Y ahora le toca verla/todos los días|en los mismos pasillos/del colegio|donde alguna vez/fueron *felices,*|siendo feliz|con alguien más.',
  'Preguntándose|si alguna vez/fue *suficiente.*',
  'Y recordando/aquella *promesa*|que un día/ella le hizo…',
  '“Nunca te voy/a dejar solito”.',
  'Y tú,|¿alguna vez le deseaste/*felicidad* a alguien,|mientras por dentro/rogabas|que esa felicidad|fuera *contigo?*',
];
