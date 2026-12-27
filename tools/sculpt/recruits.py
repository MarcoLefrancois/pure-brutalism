"""The recruits on the pitch: a bare armour for each build and each club, and for each face of the bank its skin, cut out of the same painting. The game lays one on
the other and adds the number and the name (src/game/recruit.ts), so nobody has to be painted once for each club.

uv run --with pillow --with numpy --with opencv-python-headless python tools/sculpt/recruits.py <folder of the paintings> [contact sheet]
Whose body each build stands on is said here and in src/game/recruit.ts; the faces and their ages are those of tools/portraits/bank.py."""
from concurrent.futures import ThreadPoolExecutor
import os, subprocess, sys, tempfile, cv2, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(1, os.path.join(HERE, '..', 'portraits'))
import bank as K, older as O, guests as G, anvil as A
OUT = os.path.join(HERE, '..', '..', 'public', 'sculpt', 'bank'); BODY = {'heavy': 'forge_two', 'runner': 'neon_eight', 'woman': 'frost_eight'}
CLUB = {'boilermen': 'free', 'anvil': 'anvil', 'ironport': 'iron', 'vespera': 'night', 'valkyrion': 'frost', 'tarragona': 'forge'}
CELL = {'torso': (0,0,1536,832), 'leg': (1536,0,1024,928), 'arm': (2560,0,512,704), 'head': (0,960,1024,400), 'pad': (1024,960,1024,400), 'face': (2048,960,640,400), 'neck': (2688,960,384,256)}
# What is cut out of the painting, 2048 wide: face and neck, arm, what shows under the helmet, the collar. Then where it lies in the file. All even, for a phone has half of it.
CUT = [((1364, 640, 684, 268), (0, 0)), ((1706, 0, 342, 470), (684, 0)), ((110, 790, 136, 118), (0, 268)), ((130, 0, 262, 76), (136, 268))]; SHEET = (1026, 470)
MOST = 11e6
def sculpted(name, body, to, face=None):
    r = subprocess.run([sys.executable, os.path.join(HERE, 'sculpt.py'), f'recruit-{name}-{body}', sys.argv[1]], env={**os.environ, 'TO': to, **({'FACE': face} if face else {})}, capture_output=True, text=True, encoding='utf8')
    if not os.path.exists(to): sys.exit(f'{name}: {r.stdout[-300:]} {r.stderr[-900:]}')
    return cv2.imread(to)
def halves(im, name, quality):
    """The same picture for a computer and for a phone."""
    im = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGRA2RGBA if im.shape[2] == 4 else cv2.COLOR_BGR2RGB)); im.save(os.path.join(OUT, name + '.webp'), quality=quality, method=6)
    im.resize((im.width // 2, im.height // 2), Image.LANCZOS).save(os.path.join(OUT, name + '.s.webp'), quality=quality, method=6)
def small(atlas): return cv2.resize(atlas, (2048, 1024), interpolation=cv2.INTER_AREA)
def armour(atlas, club):
    c = G.CLUB[CLUB[club]]; a = atlas.copy(); (c['kit'] if 'kit' in c else A.kit(strip=c['strip'], dye=c['dye'], cloth=np.array(c['cloth'], np.float32)))(a, CELL); a = small(a); a[640:907, 1366:1792] = 0; return a
def warm(f): b, g, r = (f[..., i] for i in range(3)); return (r - b > .2 * np.maximum(r, 1)) & (g < .92 * r) & (r > 38)
def cut(atlas, bare):
    """The skin alone: what is blue belongs to the club, and shows through."""
    a, b = small(atlas).astype(np.float32), small(bare).astype(np.float32); m = (warm(a) | warm(b)).astype(np.uint8); m = cv2.dilate(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7))), np.ones((3, 3)))
    m[790:907, 110:246] = 1; m[cv2.dilate((b[..., 0] - b[..., 2] > 9).astype(np.uint8), np.ones((3, 3))) > 0] = 0; m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1); m[640:907, 1366:1792] = 1; m[640:, :1366][:, 1300:] = 0
    a = np.dstack([a * (m > .02)[..., None], m * 255]).clip(0, 255).astype(np.uint8); s = np.zeros((SHEET[1], SHEET[0], 4), np.uint8)
    for (x, y, w, h), (u, v) in CUT: s[v:v + h, u:u + w] = a[y:y + h, x:x + w]
    return s
def laid(base, s):
    """As the game does it, for the contact sheet."""
    o = base.astype(np.float32)
    for (x, y, w, h), (u, v) in CUT: p = s[v:v + h, u:u + w].astype(np.float32); q = p[..., 3:] / 255; o[y:y + h, x:x + w] = o[y:y + h, x:x + w] * (1 - q) + p[..., :3] * q
    return o.astype(np.uint8)
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(5) as pool:
        at = lambda n: os.path.join(tmp, n); bare = dict(zip(BODY, pool.map(lambda b: sculpted('bare', BODY[b], at(b + '.png')), BODY))); suits = {}
        def dress(q): b, c = q; suits[q] = armour(bare[b], c); halves(suits[q], f'{b}-{c}', 86)
        def paint(q):
            name, file, old = q; b = name.split('-')[0]; young = os.path.join(sys.argv[1], (file if old in (None, *O.SCARS) or not name.endswith('-old') else old) + '.jpg')
            if name.endswith('-old') and old in O.SCARS: im = O.aged(cv2.imdecode(np.fromfile(young, np.uint8), 1), b, old); young = at(name + '-face.png'); cv2.imencode('.png', im)[1].tofile(young)
            s = cut(sculpted(name, BODY[b], at(name + '.png'), young), bare[b]); halves(s, name, 84); return name, s
        list(pool.map(dress, [(b, c) for b in BODY for c in CLUB])); faces = dict(pool.map(paint, [(n + e, f, o) for n, f, o in K.BANK for e in ([''] if o is None else ['', '-old'])]))
    total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)); print(len(suits), 'armours', len(faces), 'faces', total, 'bytes')
    if len(sys.argv) > 2:
        names = sorted(faces, key=lambda n: (n.split('-')[0], int(n.split('-')[1]), n)); cells = []
        for i, n in enumerate(names):
            im = laid(suits[n.split('-')[0], list(CLUB)[i // 2 % 6]], faces[n]); f = cv2.resize(np.hstack([im[640:907, 1366:2048], np.zeros((267, 10, 3), np.uint8), im[0:267, 1706:]]), (516, 134)); cv2.putText(f, n, (4, 128), 0, .45, (0, 255, 255), 1); cells.append(f)
        cells += [np.zeros_like(cells[0])] * (-len(cells) % 4); cv2.imencode('.jpg', np.vstack([np.hstack(cells[i:i + 4]) for i in range(0, len(cells), 4)]))[1].tofile(sys.argv[2])
    if total > MOST: sys.exit('More than the match may weigh.')
