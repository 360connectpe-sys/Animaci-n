/**
 * «BAILE INoLVIDABLE» (Bad Bunny) — the song as moving type, paper, ink and salsa. Flat 2D, 60 fps.
 * Sync: exactly 180 bpm on the file, first beat at 0.1167 s. S(n) = time of beat n; every cut and hit uses it.
 */
import raw from './audio.json';
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export const DURATION = 47.4;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
export const SONG_FILE = 'baile/audio/song.wav';
export const S = (n: number) => 0.1167 + n / 3;
export const cnt = (t: number) => (t - 0.1167) * 3;
type Raw = {fps: number; bass: number[]; mid: number[]; high: number[]; level: number[]; pulse: number[]; bars: number[][]};
const A = raw as unknown as Raw;
const at = (a: number[], t: number) => (a[Math.min(a.length - 1, Math.max(0, Math.round(t * A.fps)))] ?? 0) / 99;
/** bass → scale and vibration · mid (piano, voice) · high (trumpets, bell) → expansion · pulse (congas) → impacts */
export const audio = (t: number) => ({bass: at(A.bass, t), mid: at(A.mid, t), high: at(A.high, t), level: at(A.level, t), pulse: at(A.pulse, t)});
export const bars = (t: number) => A.bars[Math.min(A.bars.length - 1, Math.max(0, Math.round(t * A.fps)))].map((v) => v / 99);
export const P = {black: '#090909', ivory: '#F4EFE6', red: '#ED173D', blue: '#245BFF', yellow: '#FFC857', green: '#267D62', orange: '#FF7038', violet: '#7545CA'};
/** Scene starts, on the beat. */
export const T = {vinilo: 0, olvidar: S(8), querer: S(25), pista: S(34), intimidad: S(39), usted: S(54), calle: S(64), ausencia: S(72), ventanas: S(89), giros: S(98), otras: S(105), ninguna: S(112), luna: S(120), pienso: S(129), final: S(136)};
/** When the voice lands on each key word (measured). Only single words are shown, not the lyrics. */
export const HIT = {olvidar1: 4.8, borrar1: 7.72, querer1: 10.5, bailar1: 12.75, despertar: 17.5, usted1: 19.8, usted2: 21.0, bailar2: 21.8, olvidar2: 26.1, borrar2: 29.12, querer2: 31.9, bailar3: 34.5, novias: 36.0, ninguna: 38.55, sol: 41.2, luna: 42.7, pienso: 44.0};
