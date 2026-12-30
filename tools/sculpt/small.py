"""The same paintings for a phone, 1024 by 512: a third of the download, a ninth of the memory. Run it after sculpting: python tools/sculpt/small.py <file> [<file> ...]
With no file it makes them all again, and those that were made some other way change."""
import glob, os, sys
from PIL import Image
HERE = os.path.join(os.path.dirname(__file__), '../../public/sculpt')
for f in [os.path.join(HERE, n + '.webp') for n in sys.argv[1:]] or sorted(glob.glob(os.path.join(HERE, '*.webp'))):
    if not f.endswith('.s.webp'): Image.open(f).convert('RGB').resize((1024, 512), Image.LANCZOS).save(f[:-5] + '.s.webp', 'WEBP', quality=88)
