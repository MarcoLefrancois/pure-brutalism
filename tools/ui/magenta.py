"""Cut painted objects out of their magenta ground.

py tools/ui/magenta.py <deals|receipts> <folder of the .jpeg> : writes public/<set>/<name>.webp
deals: the five pictures of the TERMINAL. receipts: the ball of a goal, the coin, the handshake of a promise kept.

How much of a pixel is ground is min(red, blue) - green: steel, leather and amber never have
both more red and more blue than green. The ground is then taken out of the colour as well,
so that a glow, or the glass of the syringe, keeps no pink.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

SETS = {
    'deals': {'stims': 'stim', 'overclock': 'clock', 'false-papers': 'papers', 'bounty': 'bounty', 'leak': 'leak'},
    'receipts': {'goal-ball': 'ball', 'coin': 'coin', 'promise': 'promise'},
}
SIDE = 384
names, source, out = SETS[sys.argv[1]], Path(sys.argv[2]), Path(__file__).resolve().parents[2] / 'public' / sys.argv[1]
out.mkdir(exist_ok=True)
for name, kind in names.items():
    rgb = np.asarray(Image.open(source / f'{name}.jpeg').convert('RGB')).astype(float)
    ground = np.median(np.concatenate([rgb[:40].reshape(-1, 3), rgb[-40:].reshape(-1, 3)]), axis=0)
    excess = np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]
    part = np.clip((excess / (min(ground[0], ground[2]) - ground[1]) - 0.06) / 0.86, 0, 1)
    alpha = 1 - part
    colour = np.clip((rgb - part[..., None] * ground) / np.maximum(alpha, 0.05)[..., None], 0, 255)
    colour[..., 2] = np.minimum(colour[..., 2], colour[..., 1] + 12)
    # What is half ground and lit is a glow or the glass: it goes back to amber.
    lit = np.clip((part - 0.03) / 0.1, 0, 1) * np.clip((colour[..., 0] - colour[..., 1] - 20) / 60, 0, 1)
    colour[..., 1] += lit * np.maximum(colour[..., 0] * 0.62 - colour[..., 1], 0)
    colour[..., 2] -= lit * np.maximum(colour[..., 2] - colour[..., 0] * 0.25, 0)
    img = Image.fromarray(np.dstack([colour, alpha * 255]).round().astype('uint8'), 'RGBA')
    box = Image.fromarray((alpha > 0.2).astype('uint8') * 255).getbbox()
    w, h = box[2] - box[0], box[3] - box[1]
    side = max(w, h)
    square = Image.new('RGBA', (side, side))
    square.paste(img.crop(box), ((side - w) // 2, (side - h) // 2))
    square.resize((SIDE, SIDE), Image.LANCZOS).save(out / f'{kind}.webp', quality=86, method=6)
    print(kind, box, (out / f'{kind}.webp').stat().st_size)
