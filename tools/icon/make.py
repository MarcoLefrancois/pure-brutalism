"""Icons of the packaged game, cut from the title picture. Run from the root: python tools/icon/make.py (needs Pillow)."""
from PIL import Image

AMBER = (255, 174, 0, 255)
man = Image.open('public/title.webp').convert('RGBA')

def cut(x, y, side, size, back=AMBER):
    """A square of the title picture. It may reach above the picture: the background fills it."""
    square = Image.new('RGBA', (side, side), back)
    piece = man.crop((x, max(y, 0), x + side, y + side))
    square.alpha_composite(piece, (0, max(-y, 0)))
    return square.resize((size, size), Image.LANCZOS)

head = cut(620, -30, 804, 512)
head.save('desktop/icon.png')
head.save('desktop/icon.ico', sizes=[(n, n) for n in (16, 24, 32, 48, 64, 128, 256)])
# Android cuts its own shape and only promises the middle two thirds.
cut(462, -260, 1120, 432, (0, 0, 0, 0)).save('android/app/src/main/res/mipmap-xxxhdpi/ic_man.webp', quality=90)
