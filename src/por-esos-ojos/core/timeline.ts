/**
 * Definitive timeline from the real narration (public/por-esos-ojos/narracion-original.wav, 44.65 s).
 * Word timings: public/por-esos-ojos/narracion.words.json (Whisper, title corrected).
 * Times in seconds; frames = seconds * 60.
 */
export const FPS = 60;
export const DURATION = 44.65;

export const SCENES = [
  {id: 1, name: 'Introducción y gancho', start: 0.0, end: 5.6, text: '¿Sabes qué significa realmente Por Esos Ojos de Fuerza Regida?'},
  {id: 2, name: 'El origen humilde', start: 5.6, end: 8.6, text: 'Esta canción nos habla de un hombre que pasó de no tener nada,'},
  {id: 3, name: 'Dinero, lujos y poder', start: 8.6, end: 12.2, text: 'a tener dinero, lujos y poder.'},
  {id: 4, name: 'El vacío emocional', start: 12.2, end: 17.9, text: 'Pero a pesar de conseguirlo todo, sigue sintiendo un vacío.'},
  {id: 5, name: 'Los ojos de ella', start: 17.9, end: 26.4, text: 'Los ojos de aquella mujer representan su mayor debilidad. Ese sentimiento que ni el dinero ni el éxito pueden reemplazar.'},
  {id: 6, name: 'Más allá de la vida', start: 26.4, end: 33.0, text: 'Incluso desea protegerla después de la muerte, como si su amor fuera más allá de la propia vida.'},
  {id: 7, name: 'Tenerlo todo no es estar completo', start: 33.0, end: 40.5, text: 'Y quizás ahí está el verdadero significado de esta canción. Tenerlo todo no significa sentirse completo.'},
  {id: 8, name: 'Pregunta final', start: 40.5, end: 44.65, text: '¿Y tú? ¿Por quién estarías dispuesto a cambiarlo todo?'},
] as const;

/** Key words to highlight and to sync visual beats with (seconds from the start). */
export const BEATS = {
  nada: 8.42,
  dinero: 9.5,
  poder: 11.22,
  vacio: 16.26,
  ojos: 18.38,
  debilidad: 20.72,
  muerte: 29.06,
  vida: 31.98,
  completo: 39.54,
  cambiarlo: 43.52,
};
