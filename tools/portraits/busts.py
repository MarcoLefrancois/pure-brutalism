"""Portraits of the men nobody has painted, taken from their sculpted figures.

uv run --with pillow --with numpy python tools/portraits/busts.py <empty folder> [contact sheet]
then open sheet.html?a=busts&to=http://127.0.0.1:5299 on the dev server. It stops by itself after the last man."""
import os, re, sys, numpy as np
from http.server import BaseHTTPRequestHandler, HTTPServer
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'portraits'); SIZE = (400, 480); MEN = 15
class Take(BaseHTTPRequestHandler):
    def do_POST(self):
        name = re.fullmatch(r'/([a-z]+-(?:000000|ffffff))', self.path); body = self.rfile.read(int(self.headers['Content-Length'])); self.send_response(204 if name else 400); self.end_headers()
        if name: open(os.path.join(sys.argv[1], name[1] + '.png'), 'wb').write(body); self.server.got += 1
    def log_message(self, *_): pass
def bust(name):
    b, w = (np.asarray(Image.open(os.path.join(sys.argv[1], f'{name}-{k}.png')).convert('RGB'), np.float32) for k in ('000000', 'ffffff'))
    a = np.clip(1 - (w - b).mean(2) / 255, 0, 1); ys = np.where((a > .5).any(1))[0]; H, W = a.shape; h = H * .54; wide = h * SIZE[0] / SIZE[1]; top = ys[0] - h * .09
    # Straight on black, his colours are already multiplied by his alpha.
    im = np.dstack([b, a * 255]).clip(0, 255).astype(np.uint8); im = Image.fromarray(im, 'RGBA').crop((int(W / 2 - wide / 2), int(top), int(W / 2 + wide / 2), int(top + h))).resize(SIZE, Image.LANCZOS); f = np.asarray(im, np.float32)
    y, x = np.mgrid[0:SIZE[1], 0:SIZE[0]] / np.array(SIZE[::-1], np.float32)[:, None, None]; glow = np.clip(1 - 1.35 * np.hypot((x - .5) * 1.1, y - .36), 0, 1)[..., None] ** 1.3
    return Image.fromarray((f[..., :3] + (np.array([19, 21, 24]) + np.array([24, 66, 92]) * glow) * (1 - f[..., 3:] / 255)).clip(0, 255).astype(np.uint8))
if __name__ == '__main__':
    s = HTTPServer(('127.0.0.1', 5299), Take); s.got = 0; s.timeout = 120
    while s.got < MEN * 2:
        n = s.got; s.handle_request()
        if s.got == n: sys.exit(f'Only {s.got} pictures came.')
    names = sorted({f.split('-')[0] for f in os.listdir(sys.argv[1])}); done = [(n, bust(n)) for n in names]
    for n, p in done: p.save(os.path.join(OUT, n + '.webp'), quality=82, method=6)
    if len(sys.argv) > 2:
        sheet = Image.new('RGB', (410 * 5, 490 * 3)); [sheet.paste(p, (410 * (i % 5), 490 * (i // 5))) for i, (_, p) in enumerate(done)]; sheet.save(sys.argv[2], quality=88)
