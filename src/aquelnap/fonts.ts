import {continueRender, delayRender, staticFile} from 'remotion';

/** Montserrat ExtraBold/Black (SIL OFL 1.1, public/aquelnap/fonts). */
export const MONT = "'Montserrat', 'Inter', 'Arial Black', sans-serif";
let loaded = false;
export const loadMont = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const h = delayRender('Montserrat');
  const f = new FontFace('Montserrat', `url(${staticFile('aquelnap/fonts/Montserrat-latin.woff2')}) format('woff2')`, {weight: '100 900'});
  f.load()
    .then((ff) => {
      document.fonts.add(ff);
      continueRender(h);
    })
    .catch(() => continueRender(h));
};
loadMont();
