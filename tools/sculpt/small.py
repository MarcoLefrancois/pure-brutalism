"""The same paintings for a phone, 1024 by 512: a third of the download, a ninth of the memory. Run it after sculpting: python tools/sculpt/small.py"""
import glob, os
from PIL import Image
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), '../../public/sculpt/*.webp'))):
    if not f.endswith('.s.webp'): Image.open(f).convert('RGB').resize((1024, 512), Image.LANCZOS).save(f[:-5] + '.s.webp', 'WEBP', quality=88)
