"""Icons of the packaged game, cut from the portrait of Morozov on the title screen. Run from the root: python tools/icon/make.py (needs Pillow)."""
import os
from PIL import Image, ImageDraw

AMBER = (255, 174, 0, 255)
man = Image.open('public/heroes/anvil.webp').convert('RGBA')

def cut(x, y, side, size, back=AMBER):
    """A square of the portrait. It may reach above the picture: the background fills it."""
    square = Image.new('RGBA', (side, side), back)
    piece = man.crop((x, max(y, 0), x + side, y + side))
    square.alpha_composite(piece, (0, max(-y, 0)))
    return square.resize((size, size), Image.LANCZOS)

head = cut(338, -42, 804, 512)
head.save('desktop/icon.png')
head.save('desktop/icon.ico', sizes=[(n, n) for n in (16, 24, 32, 48, 64, 128, 256)])
# The home screen of a phone: Apple rounds the corners itself, Android may cut a circle and gets the wider view.
os.makedirs('public/icons', exist_ok=True)
for n in (180, 192, 512):
    head.convert('RGB').resize((n, n), Image.LANCZOS).save(f'public/icons/home-{n}.png', optimize=True)
cut(180, -272, 1120, 512).convert('RGB').save('public/icons/home-mask.png', optimize=True)
# Android cuts its own shape and only promises the middle two thirds.
cut(180, -272, 1120, 432, (0, 0, 0, 0)).save('android/app/src/main/res/mipmap-xxxhdpi/ic_man.webp', quality=90)

# The banner Google TV shows in its row of apps, in place of the icon: 320 x 180 (xhdpi), with the name readable on it.
banner = Image.new('RGBA', (1280, 720), AMBER)
whole = man.resize((1065, round(1065 * man.height / man.width)), Image.LANCZOS)
banner.alpha_composite(whole.crop((0, 0, 1280 - 483, 700)), (483, 20))
pen = ImageDraw.Draw(banner)
pen.polygon([(0, 0), (800, 0), (640, 720), (0, 720)], fill=AMBER)
pen.line([(800, -10), (640, 730)], fill=(0, 0, 0, 255), width=20)
name = Image.open('public/name.webp').convert('RGBA')
name = name.resize((600, round(600 * name.height / name.width)), Image.LANCZOS)
banner.alpha_composite(name, (36, (720 - name.height) // 2))
os.makedirs('android/app/src/main/res/drawable-xhdpi', exist_ok=True)
banner.convert('RGB').resize((320, 180), Image.LANCZOS).save('android/app/src/main/res/drawable-xhdpi/banner.png', optimize=True)
