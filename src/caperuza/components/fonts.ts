import {continueRender, delayRender, staticFile} from 'remotion';

/** Playfair Display Italic (SIL OFL 1.1, public/caperuza/fonts) for the climax quotes. */
export const SERIF = "'Playfair Display', Georgia, 'FreeSerif', serif";
let loaded = false;
export const loadSerif = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const h = delayRender('Playfair Display');
  const f = new FontFace('Playfair Display', `url(${staticFile('caperuza/fonts/PlayfairDisplay-Italic-latin.woff2')}) format('woff2')`, {style: 'italic', weight: '400 900'});
  f.load()
    .then((ff) => {
      document.fonts.add(ff);
      continueRender(h);
    })
    .catch(() => continueRender(h));
};
