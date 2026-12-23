"""Extra letter outlines for this film, kept apart so BAILE INoLVIDABLE stays untouched.
python3 glyphs.py bodoni.ttf anton.ttf — needs fonttools. Fonts are SIL OFL. Same scale as src/baile/tools/assets.py."""
import json, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
old = json.load(open('src/baile/data/glyphs.json'))
need = {'B': 'NORMALCHULATOCARVIAJAREXTRAORDINARIAFUERADELPLANETA', 'A': 'ALTURAPLANETAIGUALSOLITARIACHULAELOYYRANDY'}
out = {}
for f, path in zip('BA', sys.argv[1:3]):
    ft = TTFont(path); gs = ft.getGlyphSet(); cm = ft.getBestCmap(); k = 1000 / ft['head'].unitsPerEm; out[f] = {}
    for c in sorted(set(need[f]) - set(old[f]['g'])):
        p = SVGPathPen(gs, lambda v: f'{v:.0f}'); gs[cm[ord(c)]].draw(TransformPen(p, (k, 0, 0, -k, 0, 0)))
        out[f][c] = [round(gs[cm[ord(c)]].width * k), p.getCommands()]
    print(f, 'added', list(out[f]))
json.dump(out, open('src/planeta/data/glyphs.json', 'w'), separators=(',', ':'))
