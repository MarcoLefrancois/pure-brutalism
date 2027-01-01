"""Portraits of the men nobody has painted, taken from their sculpted figures, in the colours of every club they may play for.

uv run --with pillow --with numpy --with opencv-python-headless python tools/portraits/busts.py <folder> [contact sheet or -] [clubs to write, the six when absent]
then open sheet.html?a=busts&club=<0 to 5>&to=http://127.0.0.1:5299 on the dev server, six times, in a tab 1100 by 1100. It stops by itself after the sixth club. A folder that already holds the pictures is used as it is.
For one club only, name it, and open the page twice: club=0, whose pictures dye the men without a club, then his own (Shinkuro is club=6, Aetheris club=7, Cinderfall club=8, Dusthaven club=9, Oakhaven club=10, Rheinwerk club=12).
Add &boys=1 to the address for the boys who come up when a man grows too old, in a folder of their own: nobody else is touched.
The Boilermen's portraits are in public/portraits, the others' in a folder of their club. A man with no paint of his own in a club is our portrait of him, dyed with the formulas of portraits.py."""
import json, os, re, sys, cv2, numpy as np
from http.server import BaseHTTPRequestHandler, HTTPServer
from PIL import Image
import portraits as P
OUT = os.path.join(P.PUBLIC, 'portraits'); SIZE = P.SIZE
# Their paint in portraits.py. Red is that of tools/sculpt/anvil.py: the only portrait of an Anvil painted by hand was red already.
PAINT = {'boilermen': 'boiler', 'anvil': 'anvil', 'ironport': 'iron', 'vespera': 'night', 'valkyrion': 'frost', 'tarragona': 'forge', 'shinkuro': 'neon', 'aetheris': 'mint', 'cinderfall': 'coral', 'dusthaven': 'sodium', 'oakhaven': 'moss', 'maniacs': 'maniac', 'rheinwerk': 'slate', 'ravok': 'amber'}
# The amber of the Maniacs, for a painting in blue. The paintings of Ravok and of a few of his men have their own colours already.
P.CLUB['maniac'] = ((.22, 1.02, 1.62), (.4, .72, .95), 132, (.62, .84, 1.0), P.CLUB['amber'][4])
P.CLUB['anvil'] = ((.42, .38, 1.36), (.40, .42, .52), 135, (.62, .78, 1.06), P.CLUB['anvil'][4])
STARS = {'weber', 'mercer', 'morozov', 'reid', 'vance', 'lindqvist', 'cruz', 'sato', 'takahashi', 'kowalski', 'miller', 'novak'}
# Without a club, then the man each of the five others may sell.
FREE = ['corrigan', 'adeyemi', 'steenkamp', 'quarles', 'moreau', 'takeda', 'holloway']; SOLD = {'gromov': 'anvil', 'lockhart': 'ironport', 'delacroix': 'vespera', 'dahl': 'valkyrion', 'olmos': 'tarragona'}
# Since 2026-12-28 these are painted (bank.py and close.py): this never writes over them.
PAINTED = {(c, n.lower()) for f in ('rivals', 'close', 'guests') for c, n, *_ in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f + '.json'), encoding='utf-8'))}
class Take(BaseHTTPRequestHandler):
    def do_POST(self):
        name = re.fullmatch(r'/([a-z]+-[a-z]+-(?:000000|ffffff)|done)', self.path); body = self.rfile.read(int(self.headers['Content-Length'])); self.send_response(204 if name else 400); self.end_headers()
        if name and name[1] == 'done': self.server.clubs += 1
        elif name: open(os.path.join(sys.argv[1], name[1] + '.png'), 'wb').write(body)
    def log_message(self, *_): pass
def shot(club, name):
    """Head and shoulders, his colours already multiplied by his alpha. BGR and alpha."""
    b, w = (np.asarray(Image.open(os.path.join(sys.argv[1], f'{club}-{name}-{k}.png')).convert('RGB'), np.float32) for k in ('000000', 'ffffff'))
    a = np.clip(1 - (w - b).mean(2) / 255, 0, 1); ys = np.where((a > .5).any(1))[0]; H, W = a.shape; h = H * .54; wide = h * SIZE[0] / SIZE[1]; top = ys[0] - h * .09
    im = np.dstack([b[..., ::-1], a * 255]).clip(0, 255).astype(np.uint8); im = Image.fromarray(im, 'RGBA').crop((int(W / 2 - wide / 2), int(top), int(W / 2 + wide / 2), int(top + h))).resize(SIZE, Image.LANCZOS); f = np.asarray(im, np.float32); return f[..., :3], f[..., 3:] / 255
def bust(club, name, own=True):
    f, a = shot(club if own else 'boilermen', name)
    if not own:
        yy, xx = np.mgrid[0:SIZE[1], 0:SIZE[0]]; far = abs(xx / SIZE[0] - .5); dyed = P.dress(f, PAINT[club], .5, .36, (yy > .38 * SIZE[1]) & (far > np.where(yy < .6 * SIZE[1], .19, .36)))
        if club == 'valkyrion' and name == 'adeyemi':  # War paint takes the colour of the club, and theirs is blue, not white.
            yy, xx = np.mgrid[0:SIZE[1], 0:SIZE[0]]; face = cv2.GaussianBlur((np.hypot((xx - .5 * SIZE[0]) / (.125 * SIZE[0]), (yy - .365 * SIZE[1]) / (.09 * SIZE[1])) < 1).astype(np.float32), (0, 0), 2)[..., None]; dyed = f * face + dyed * (1 - face)
        f = dyed
    y, x = np.mgrid[0:SIZE[1], 0:SIZE[0]] / np.array(SIZE[::-1], np.float32)[:, None, None]; glow = np.clip(1 - 1.35 * np.hypot((x - .5) * 1.1, y - .36), 0, 1)[..., None] ** 1.3
    return Image.fromarray((f + (np.array([24, 21, 19]) + np.array(P.CLUB[PAINT[club]][4]) * glow) * (1 - a)).clip(0, 255).astype(np.uint8)[..., ::-1])
if __name__ == '__main__':
    os.makedirs(sys.argv[1], exist_ok=True); ONLY = sys.argv[3:] or [c for c in PAINT if c not in ('shinkuro', 'aetheris', 'cinderfall', 'dusthaven', 'oakhaven', 'maniacs', 'rheinwerk', 'ravok')]
    if not os.listdir(sys.argv[1]):
        s = HTTPServer(('127.0.0.1', 5299), Take); s.clubs = 0; s.timeout = 120
        while s.clubs < (len({'boilermen', *ONLY})): s.handle_request()
    seen = sorted({tuple(f.split('-')[:2]) for f in os.listdir(sys.argv[1])}); young = not any(n in FREE for _, n in seen); done = [(c, n, bust(c, n)) for c, n in seen if c in ONLY and (young or (n not in STARS and c != 'boilermen'))]
    done += [(c, n, bust(c, n, False)) for c in ONLY if not young and c != 'boilermen' for n in FREE + list(SOLD) if (c, n) not in seen]; done = [q for q in done if (q[0], q[1]) not in PAINTED]; done.sort(key=lambda q: list(PAINT).index(q[0]))
    for c, n, p in done: to = OUT if c == 'boilermen' else os.path.join(OUT, c); os.makedirs(to, exist_ok=True); p.save(os.path.join(to, n + '.webp'), quality=82, method=6)
    print({c: sum(q[0] == c for q in done) for c in PAINT})
    if len(sys.argv) > 2 and sys.argv[2] != '-':
        k = 12; sheet = Image.new('RGB', (205 * k, 245 * -(-len(done) // k))); [sheet.paste(p.resize((200, 240)), (205 * (i % k), 245 * (i // k))) for i, (*_, p) in enumerate(done)]; sheet.save(sys.argv[2], quality=88)
