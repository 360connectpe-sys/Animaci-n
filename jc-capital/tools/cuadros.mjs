// node tools/cuadros.mjs carpeta escala 12 45 90 …  → cuadros sueltos para revisar
import {bundle} from '@remotion/bundler'; import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
const [d, s, ...f] = process.argv.slice(2); const serveUrl = await bundle({entryPoint: new URL('../src/index.ts', import.meta.url).pathname});
const b = await openBrowser('chrome'); const composition = await selectComposition({serveUrl, id: 'NavidadJCCapital', puppeteerInstance: b}); const er = new Set();
const uno = async () => {let n; while ((n = f.shift()) !== undefined) await renderStill({serveUrl, composition, frame: +n, scale: +s, imageFormat: 'jpeg', jpegQuality: 88, output: `${d}/${String(n).padStart(4, '0')}.jpeg`, puppeteerInstance: b, onBrowserLog: (l) => l.type === 'error' && er.add(l.text)});};
await Promise.all([uno(), uno(), uno(), uno()]); await b.close({silent: true}); console.log('errores:', er.size, [...er].slice(0, 5));
