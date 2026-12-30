"""Marco's three pictures of MATCH DAY, cut out of their magenta ground.

  python tools/ui/ways.py <folder of the pictures>

`icone_play.jpeg`, `icon_watch.jpeg` and `icone_simulate.jpeg` become `public/ways/<name>.webp`, square, nothing around them.
Their outline is black: what is left of the magenta on the edge says how much of the ground shows through.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parents[2] / 'public' / 'ways'
PICTURES, N = {'play': 'icone_play.jpeg', 'watch': 'icon_watch.jpeg', 'simulate': 'icone_simulate.jpeg'}, 256

OUT.mkdir(exist_ok=True)
for name, file in PICTURES.items():
    p = np.asarray(Image.open(SRC / file).convert('RGB')).astype(float)
    # A cloud of JPEG noise lives in the ground and in the black: both ends are cut flat.
    ground = np.clip((np.minimum(p[..., 0], p[..., 2]) - p[..., 1] - 24) / (215 - 24), 0, 1); a = 1 - ground
    rgb = np.clip((p - ground[..., None] * np.array([255, 0, 255])) / np.maximum(a, .02)[..., None], 0, 255); rgb[a < .05] = 0
    # The colour is weighed by what is there: no magenta comes back when the picture gets smaller.
    im = Image.fromarray(np.dstack([rgb * a[..., None], a * 255]).round().astype('uint8'), 'RGBa'); l, t, r, b = Image.fromarray(((a > .5) * 255).astype('uint8')).getbbox()
    side = max(r - l, b - t) + 16; cx, cy = (l + r) // 2, (t + b) // 2; im = im.crop((cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side)).resize((N, N), Image.LANCZOS).convert('RGBA')
    im.save(OUT / f'{name}.webp', quality=88, method=6); print(name, im.size, (OUT / f'{name}.webp').stat().st_size)
