/** «Yogurcito (Remix)» · La foto que faltaba. One master timeline (34.70 s); the status version jumps from 12.80 to 29.00. */
export const FPS = 60;
export const W = 1080;
export const H = 1920;
export type Version = 'completa' | 'estado';
export const DUR: Record<Version, number> = {completa: 34.7, estado: 18.5};
export const FRAMES: Record<Version, number> = {completa: 2082, estado: 1110};
export const SONG: Record<Version, string> = {completa: 'yogurcito/audio/remix.wav', estado: 'yogurcito/audio/estado.wav'};
export const CUT = 12.8;
export const JOIN = 29;
/** Real time of the file → time on the master timeline. */
export const master = (v: Version, t: number) => (v === 'estado' && t >= CUT - 1e-4 ? t + JOIN - CUT : t);
export const TITLE = 'YOGURCITO REMIX';
export const CREDITS = 'Blessd · ROA · Yan Block';
export const P = {coal: '#101116', ivory: '#FFF4E4', silver: '#A3AEC2', red: '#FF335B', redD: '#8E1735', blue: '#264FAD', amber: '#FFBC6C'};
/** Short key words on the voice (not the full lyrics). `pre` reads in sans, `key` is the accent in serif. trace: ink print of the previous repetition. */
export type Word = {at: number; to: number; pre?: string; key: string; x: number; y: number; size?: number; move?: number; trace?: boolean};
export const WORDS: Word[] = [
  {at: 2.4, to: 3.72, pre: 'vas a', key: 'pensarme', x: 170, y: 1505},
  {at: 3.8, to: 5.6, pre: 'donde', key: 'sea', x: 170, y: 1505},
  {at: 5.68, to: 7.6, pre: 'donde', key: 'sea', x: 110, y: 1500, size: 150, trace: true},
  {at: 9.3, to: 10.55, pre: 'que', key: 'pregunten', x: 95, y: 370},
  {at: 11.2, to: 12.4, pre: 'con', key: 'usted', x: 120, y: 1500, size: 130},
  {at: 14.1, to: 15.6, key: 'esa', x: 110, y: 420, size: 210},
  {at: 17.3, to: 18.3, pre: 'que me la', key: 'sube', x: 95, y: 1510, size: 170, move: -200},
  {at: 20.7, to: 22.1, pre: 'una', key: 'aventura', x: 150, y: 470, size: 150},
  {at: 24.42, to: 25.5, pre: 'tan', key: 'chula', x: 120, y: 1500, size: 160},
  {at: 28.0, to: 28.7, key: 'fruta', x: 110, y: 430, size: 190},
  {at: 29.15, to: 29.98, pre: 'no me', key: 'conformo', x: 95, y: 360},
  {at: 30.5, to: 32.0, pre: 'por la', key: 'foto', x: 110, y: 1500, size: 170},
  {at: 32.5, to: 33.52, pre: 'mándame la', key: 'ubi', x: 110, y: 400, size: 170},
];
