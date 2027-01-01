"""Ironport, Vespera, Valkyrion (frost) and Tarragona (forge) wear the armour of men already sculpted, in their own paint: another man's body and face, his own number, name
and helmet. So do the boys who come up when a man is sold (21 to 25) or grows too old (26 and up), the men sold to us, and the men without a club, once in our colours and once in those of the club that may sign them instead. Who borrows from whom is written in src/game/sculpt.ts ("iron_two:anvil_twelve")."""
import cv2, importlib, numpy as np, retouch as R, bench as B, anvil as A
def paint(dye, pale, start=135):
    """A colour under the same light as the painting: pale where the painter put a highlight."""
    dye, pale = np.array(dye, np.float32), np.array(pale, np.float32)
    def coat(lum): c = lum[..., None] * dye; shine = np.clip((lum - start) / 110, 0, 1)[..., None]; return c * (1 - shine) + (c * .55 + lum[..., None] * pale) * shine
    return coat
CLUB = {'iron': dict(dye=paint((.24, .93, 1.42), (.36, .46, .52), 150), cloth=(.66, .8, .98), strip=True, mark=(.2, .7, 1.1)),
        'night': dict(dye=paint((2.0, .5, 1.12), (.62, .38, .52), 130), cloth=(1.16, .78, .98), strip=False, mark=(1.5, .4, .95)),
        'frost': dict(dye=paint((2.7, 2.62, 2.5), (1.1, 1.1, 1.08), 120), cloth=(.95, .62, .42), strip=False, mark=(1.4, .95, .4)),
        'forge': dict(dye=paint((.34, 1.16, .92), (.4, .56, .5), 145), cloth=(.6, .74, .8), strip=True, mark=(.15, .62, 1.6)),
        'neon': dict(dye=paint((1.16, .4, 1.82), (.62, .5, .62), 135), cloth=(1.0, .74, 1.08), strip=True, mark=(1.0, .34, 1.6)),
        'mint': dict(dye=paint((1.04, 1.34, .74), (.86, .96, .8), 125), cloth=(.92, .96, .86), strip=True, mark=(.8, 1.35, .42)),
        'coral': dict(dye=paint((.92, .98, 1.98), (.82, .86, 1.0), 122), cloth=(.92, .86, 1.06), strip=True, mark=(.5, .44, 1.45)),
        'sodium': dict(dye=paint((.36, 1.46, 1.54), (.5, .84, .9), 128), cloth=(.7, .92, .98), strip=True, mark=(.2, 1.1, 1.25)),
        'moss': dict(dye=paint((.66, .99, .95), (.78, .88, .86), 125), cloth=(.78, .86, .86), strip=False, mark=(.4, .95, .7), pads=paint((1.2, 1.36, 1.42), (.82, .9, .94), 125)),
        'free': dict(kit=A.kit(ours=True), mark=(1.3, 1.1, .4)), 'anvil': dict(kit=A.kit(), mark=(.3, .28, 1.25))}
def armour(club):
    """The last coat of a club. Its shoulder plates may have a paint of their own: from above they are most of a man, and Oakhaven's green was taken for Tarragona's."""
    c = CLUB[club]; cloth = np.array(c['cloth'], np.float32); kit = A.kit(strip=c['strip'], dye=c['dye'], cloth=cloth)
    if 'pads' not in c: return kit
    other = A.kit(strip=c['strip'], dye=c['pads'], cloth=cloth)
    def lay(atlas, cell):
        pads = atlas.copy(); kit(atlas, cell); other(pads, cell)
        for x, y, w, h in (cell[k] for k in ('pad', 'padL') if k in cell): atlas[y:y + h, x:x + w] = pads[y:y + h, x:x + w]
    return lay
NUMBER = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twentyone twentytwo twentythree twentyfour twentyfive twentysix twentyseven twentyeight twentynine thirty thirtyone thirtytwo thirtythree thirtyfour thirtyfive thirtysix thirtyseven'.split()
# Some are darker than the painting they borrow: three men without a club, by number, and a few of the boys, by file.
SKIN = {'sodium_three': (.74, .78, .84), 'sodium_four': (.84, .87, .91), 'sodium_six': (.78, .82, .87), 'sodium_eight': (.5, .55, .61), 'sodium_eleven': (.72, .76, .82), 'sodium_twelve': (.6, .65, .7), 'coral_two': (.55, .6, .66), 'coral_seven': (.5, .55, .61), 'coral_three': (.84, .87, .91), 'mint_two': (.72, .76, .82), 'mint_six': (.72, .76, .82), 'mint_nine': (.74, .78, .84), 'mint_one': (.84, .87, .91), 'mint_eleven': (.84, .87, .91), 'mint_twelve': (.84, .87, .91), 'free_twentynine': (.55, .6, .66), 'free_thirtytwo': (.44, .48, .54), 'iron_thirtyone': (.46, .5, .56), 'night_twentysix': (.44, .48, .54), 'night_thirty': (.55, .6, .66), 'night_thirtyfour': (.46, .5, .56), 'forge_thirtyfive': (.6, .65, .7), 14: (.42, .46, .52), 16: (.55, .6, .66), 19: (.46, .5, .56)}
def tan(im, tone):
    f = im.astype(np.float32); b, g, r = (f[..., i] for i in range(3)); top = np.maximum(r, 1); a = np.clip(((r - b) / top - .22) / .12, 0, 1) * np.clip((g / top - .4) / .1, 0, 1) * np.clip((.9 - g / top) / .06, 0, 1) * np.clip((r - 40) / 30, 0, 1)
    a = cv2.GaussianBlur(a, (0, 0), 1.2)[..., None]; return np.clip(f * (1 - a) + f * np.array(tone, np.float32) * a, 0, 255).astype(np.uint8)
FIGURE = {3: ('defenseman2.jpeg', 0), 4: ('LeftWingMidfield.jpeg', 5.7), 5: ('CenterMidfield.jpeg', 0), 6: ('LeftWingMidFiler.jpeg', 0), 7: ('RightWingMidFiler.jpeg', 8.3), 8: ('RightWingFoward.jpeg', 13)}
# Bodies painted with their own number on: a boy's goes over it.
KEEPS = {**{b: B.heavy for b in ('one', 'anvil_one', 'two', 'anvil_two', 'three')}, 'nine': B.light, 'anvil_nine': B.light}
def dress(name, folder, body):
    """Before the lender's marks are read: whatever number he stencils becomes this man's, and his red war paint takes the club's colour."""
    if name.startswith('maniac_'): import maniacs; return maniacs.dress(NUMBER.index(name.split('_')[1]))
    if name.startswith('slate_'): import slates; return slates.dress(NUMBER.index(name.split('_')[1]), body)
    club, n = CLUB[name.split('_')[0]], NUMBER.index(name.split('_')[1]); own, drawn, stain = R.figure, B.figure, A.stain
    fig = (lambda: own(R.picture(folder, FIGURE[n][0]), n, FIGURE[n][1])) if n in FIGURE else lambda: drawn(n)
    R.figure = lambda *_: fig(); B.figure = lambda *_: fig()
    A.stain = lambda IM, shapes, tint, *rest: stain(IM, shapes, club['mark'] if tint[2] > 2 * tint[0] else tint, *rest)
    more = {}
    tone = SKIN.get(name) or SKIN.get(n)
    if tone:
        seen, his = R.picture, getattr(importlib.import_module(body + '_marks'), 'RETOUCH', lambda *_: None); R.picture = lambda *a: tan(seen(*a), tone)
        def retouch(IM, folder):
            for v in IM: IM[v][:] = tan(IM[v], tone)
            his(IM, folder)
            # Number 9's figure was painted with him: nothing replaces it unless it is asked for.
            if body in ('nine', 'anvil_nine'): B.light(IM, n)
        more['RETOUCH'] = retouch
    if body in KEEPS and (n > 25 or name in ('neon_ten', 'sodium_twelve', 'moss_two', 'moss_eight')):
        after = more.get('RETOUCH') or getattr(importlib.import_module(body + '_marks'), 'RETOUCH', lambda *_: None)
        def renumber(IM, folder):
            after(IM, folder)
            if not (tone and body in ('nine', 'anvil_nine')): KEEPS[body](IM, n)
        more['RETOUCH'] = renumber
    if 'kit' in club: return dict(KIT=club['kit'], SIZE=(2048, 1024), **more)
    return dict(**more, KIT=armour(name.split('_')[0]), SIZE=(2048, 1024))
CLAMP = [(778,290),(784,283),(876,283),(882,290),(882,338),(858,338),(856,317),(803,317),(800,338),(778,338)]
def star(IM, folder):
    """The two stars were painted without a cage: the goalkeeper's clamps, which hold it to the helmet, come from his picture."""
    own, im = R.picture(folder, '1-front.jpg'), IM['front']; k = im.shape[1] / 1659; a = np.zeros(im.shape[:2], np.float32); cv2.fillPoly(a, [(np.array(CLAMP) * k).astype(np.int32)], 1, cv2.LINE_AA); R.lay(im, own, a, 0, 0)
def coat(club):
    """The club's paint, everywhere but on the face: a steel tooth and grey eyes are as blue as the armour was."""
    kit = armour(club)
    def lay(atlas, cell): x, y, w, h = cell['face']; face = atlas[y:y + h, x:x + w].copy(); kit(atlas, cell); atlas[y:y + h, x:x + w] = face
    return lay
# Where the skin of the upper arm is painted, on the picture of each body and on those of the bank: the women of the bank have thinner arms than the body they stand on.
UPPER = {'forge_two': ((1200, 1290, 760, 880),) * 2, 'neon_eight': ((1190, 1270, 830, 930),) * 2, 'frost_eight': ((1190, 1270, 830, 930), (1050, 1110, 810, 880))}
def skin(im, box):
    """The middle colour of the skin inside this box."""
    k = im.shape[1] / 1659; x0, x1, y0, y1 = (int(v * k) for v in box); q = im[y0:y1, x0:x1].reshape(-1, 3).astype(np.float32); m = (q[:, 2] - q[:, 0] > 25) & (q[:, 2] > 60)
    if m.mean() < .3: raise SystemExit(f'No skin in {box}: is the arm painted somewhere else?')
    return np.median(q[m], 0)
HERS = [(745,370),(907,370),(908,470),(893,530),(862,545),(795,545),(765,530),(746,470)]
def recruit(face, body):
    """A body with no number and no name, in the first colours: recruits.py paints it for each club. With a face of the bank, he has that skin too. The outline stays that of the
    body, whatever the picture: another one would move the solid by a hair. A man's picture was painted in that outline; a woman's is thinner, so only her face is taken."""
    marks = importlib.import_module(body + '_marks'); blank = B.figure(88); blank = blank[0], blank[1] * 0; R.name = lambda *_: None
    def retouch(IM, folder):
        own, stencil = skin(IM['front'], UPPER[body][0]), R.number; R.number = lambda *_: None; getattr(marks, 'RETOUCH', lambda *_: None)(IM, folder); R.number = stencil
        if face:
            pic = R.picture('', face); tone = tuple(np.clip(skin(pic, UPPER[body][1]) / own, .3, 1.8)); h, w = IM['front'].shape[:2]; k = pic.shape[1] / 1659; eyes = ((782,417),(870,415),(826,505))
            if body == 'frost_eight': IM['front'][:] = tan(IM['front'], tone); R.face(IM, pic, [(x * k, y * k) for x, y in eyes], to=eyes, hole=HERS)
            else: IM['front'][:] = cv2.resize(pic, (w, h), interpolation=cv2.INTER_CUBIC)
            for v in ('back', 'side'): IM[v][:] = tan(IM[v], tone)
        if body == 'forge_two': R.number(IM, 'front', (778, 650, 882, 854), blank, (829, 745), 155, 128); R.number(IM, 'back', (768, 572, 888, 826), blank, (829, 698), 180, 128)
        else: R.number(IM, 'front', (722, 672, 846, 855), blank, (800, 760), 138); R.number(IM, 'back', (758, 652, 900, 862), blank, (829, 757), 160)
    return dict(RETOUCH=retouch, KIT=lambda *_: None, SIZE=(3072, 1536))
