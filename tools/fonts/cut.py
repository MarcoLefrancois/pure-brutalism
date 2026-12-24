"""The three fonts of the game, from the files of Google Fonts to what the page loads.

  python tools/fonts/cut.py <folder of the four .ttf>      (needs fonttools and brotli)

- https://github.com/google/fonts/tree/main/ofl/archivo : `Archivo[wdth,wght].ttf`, saved as `Archivo.ttf`
- https://github.com/google/fonts/tree/main/ofl/barlow : `Barlow-SemiBold.ttf`, `Barlow-Bold.ttf`
- https://github.com/google/fonts/tree/main/ofl/inconsolata : `Inconsolata[wdth,wght].ttf`, saved as `Inconsolata.ttf`

All are under the SIL Open Font License 1.1: its text goes beside the fonts, in `public/fonts`.
The game was laid out with Impact, Bahnschrift and Consolas, which only Windows has and nobody may ship. These three take their
size and their line here, inside the file, so that a page and a canvas both get it and no style has to know.
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parents[2] / 'public' / 'fonts'
# English, the accents a name may carry, and the signs the pages use.
SIGNS = '–—‘’“”•…‹›→−▲▶▼◀'
WANTED = [*range(0x20, 0x7F), *range(0xA0, 0x180), *map(ord, SIGNS)]
# In thousandths of an em, on the baseline. A phone would draw some of these as emoji.
DRAWN = {'▲': [(150, 0), (495, 690), (840, 0)], '▼': [(150, 690), (840, 690), (495, 0)], '▶': [(150, 0), (150, 690), (840, 345)], '◀': [(840, 0), (150, 345), (840, 690)],
         '→': [(60, 310), (60, 410), (560, 410), (560, 560), (830, 360), (560, 160), (560, 310)]}


def loosen(font: TTFont) -> None:
    """Archivo pulls some capitals into the space beside them: UP HIS read as one word."""
    space = font.getBestCmap()[0x20]
    for lookup in font['GPOS'].table.LookupList.Lookup:
        for pairs in (getattr(t, 'ExtSubTable', t) for t in lookup.SubTable):
            if pairs.LookupType != 2: continue
            first = pairs.Coverage.glyphs
            if pairs.Format == 1:
                if space in first: del pairs.PairSet[first.index(space)]
                for one in pairs.PairSet: one.PairValueRecord = [r for r in one.PairValueRecord if r.SecondGlyph != space]
            else: pairs.ClassDef1.classDefs.pop(space, None); pairs.ClassDef2.classDefs.pop(space, None)
            if space in first: first.remove(space)


def cut(source: str, name: str, weight: int, size: float, line: tuple[float, float], axes: dict | None = None, space: float | None = None) -> None:
    font = TTFont(SRC / source); font = instantiateVariableFont(font, axes) if axes else font
    options = subset.Options(); options.hinting = False; options.notdef_outline = True; options.name_IDs = ['*']
    options.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'liga', 'lnum', 'tnum']; options.drop_tables += ['meta', 'STAT']
    cutter = subset.Subsetter(options); cutter.populate(unicodes=WANTED); cutter.subset(font)

    # The glyphs stay as they were drawn: a smaller em shows them larger.
    em = font['head'].unitsPerEm = round(font['head'].unitsPerEm / size)
    up, down = (round(v * em) for v in line); h, o = font['hhea'], font['OS/2']
    h.ascent, h.descent, h.lineGap = up, -down, 0
    o.sTypoAscender, o.sTypoDescender, o.sTypoLineGap, o.usWinAscent, o.usWinDescent = up, -down, 0, up, down
    if space: font['hmtx'].metrics[font.getBestCmap()[0x20]] = (round(space * em), 0); loosen(font)

    for sign, points in DRAWN.items():
        if ord(sign) in font.getBestCmap(): continue
        pen = TTGlyphPen(None); pen.moveTo(tuple(round(v * em / 1000) for v in points[0]))
        for p in points[1:]: pen.lineTo(tuple(round(v * em / 1000) for v in p))
        pen.closePath(); glyph = f'uni{ord(sign):04X}'; font.setGlyphOrder([*font.getGlyphOrder(), glyph])
        font['glyf'][glyph] = pen.glyph(); font['glyf'][glyph].recalcBounds(font['glyf']); font['hmtx'].metrics[glyph] = (round((max(x for x, _ in points) + min(x for x, _ in points)) * em / 1000), font['glyf'][glyph].xMin)
        for table in font['cmap'].tables:
            if table.isUnicode(): table.cmap[ord(sign)] = glyph

    # A changed font under its own name. The copyright and the licence stay inside.
    for i, text in {1: name, 2: 'Regular', 3: f'{name} {weight}', 4: name, 6: name.replace(' ', ''), 16: None, 17: None, 25: None}.items():
        font['name'].removeNames(nameID=i)
        if text: font['name'].setName(text, i, 3, 1, 0x409)
    missing = [chr(c) for c in range(0x20, 0x7F) if c not in font.getBestCmap()] + [s for s in SIGNS if ord(s) not in font.getBestCmap()]
    if missing: sys.exit(f'{name}: no glyph for {missing}')
    font.flavor = 'woff2'; file = OUT / f"{name.split()[1].lower()}-{weight}.woff2"; font.save(file); print(file.name, file.stat().st_size, 'bytes')


# The line puts the middle of the capitals where Impact had it; for Barlow, the baseline of Bahnschrift.
cut('Archivo.ttf', 'Pure Heavy', 900, 1.05, (0.975, 0.245), {'wdth': 62, 'wght': 900}, space=0.176)
cut('Barlow-SemiBold.ttf', 'Pure Plain', 600, 1.015, (0.794, 0.206))
cut('Barlow-Bold.ttf', 'Pure Plain', 700, 1.015, (0.794, 0.206))
# The black market. Capitals in the middle of the line.
cut('Inconsolata.ttf', 'Pure Terminal', 700, 1.05, (0.827, 0.173), {'wdth': 100, 'wght': 700})
