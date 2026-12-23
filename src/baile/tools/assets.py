"""Glyph outlines (so type can break, fall, open like windows) and paper textures.
python3 assets.py bodoni.ttf anton.ttf   — needs fonttools, numpy, pillow. Fonts are SIL OFL."""
import json, sys
import numpy as np
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image, ImageFilter
out = {}
for key, f in (('B', sys.argv[1]), ('A', sys.argv[2])):
    t = TTFont(f); gs = t.getGlyphSet(); cm = t.getBestCmap(); k = 1000 / t['head'].unitsPerEm; cap = t['OS/2'].sCapHeight * k; g = {}
    for c in sorted(set('ABCDEFGHIJLMNOPQRSTUVZYoéÚ')):
        if ord(c) not in cm: continue
        p = SVGPathPen(gs, lambda v: f'{v:.0f}'); gs[cm[ord(c)]].draw(TransformPen(p, (k, 0, 0, -k, 0, 0))); g[c] = [round(gs[cm[ord(c)]].width * k), p.getCommands()]
    out[key] = dict(cap=round(cap), g=g)
json.dump(out, open('src/baile/data/glyphs.json', 'w'), separators=(',', ':'))
rng = np.random.default_rng(3)
def noise(w, h, r):
    n = Image.fromarray((rng.random((h, w)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)); a = np.asarray(n, float); return (a - a.mean()) / a.std()
w, h = 720, 1280
fib = np.zeros((h, w))
from PIL import ImageDraw
im = Image.new('L', (w, h), 0); d = ImageDraw.Draw(im)
for _ in range(420):
    x, y, a, l = rng.random() * w, rng.random() * h, rng.random() * 6.28, 8 + rng.random() * 34; b = a + rng.normal() * .6
    d.line([(x, y), (x + np.cos(a) * l / 2, y + np.sin(a) * l / 2), (x + np.cos(a) * l / 2 + np.cos(b) * l / 2, y + np.sin(a) * l / 2 + np.sin(b) * l / 2)], fill=int(60 + rng.random() * 90))
fib = np.asarray(im.filter(ImageFilter.GaussianBlur(.6)), float) / 255
p = 236 + 5 * noise(w, h, .7) + 5 * noise(w, h, 3) + 7 * noise(w, h, 40) - 34 * fib
Image.fromarray(np.clip(p, 0, 255).astype('uint8')).save('public/baile/images/paper.jpg', quality=88)
s = 255 * ((noise(w, h, .6) > 2.7) | (noise(w, h, 1.4) > 3.1)); 
im = Image.fromarray(s.astype('uint8')); d = ImageDraw.Draw(im)
for _ in range(26):
    x, y, l = rng.random() * w, rng.random() * h, 30 + rng.random() * 260; d.line([(x, y), (x + rng.normal() * 9, y + l)], fill=int(60 + rng.random() * 110))
Image.fromarray(np.asarray(im.filter(ImageFilter.GaussianBlur(.5)))).save('public/baile/images/scratches.png')
