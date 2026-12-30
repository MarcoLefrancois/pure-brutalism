"""The men a club may sell, in the colours of the five others: the ten of the first day who are neither its keeper nor its star.

uv run --with pillow --with numpy --with opencv-python-headless --with fonttools --with brotli python tools/portraits/sold.py <folder that holds heroes/ and players/> [stars, men, bank or close: one part only]
There is no list of its own: they are read from STARS, MEN, rivals.json and close.json, and whoever is already painted for a club there is left alone. They go to the folder of the club that buys.
Over there he wears another number (`shirt` in src/core/purse.ts), and it is on his chest; on the paintings of STARS, and on the two close ones of a tank, the number is part of the painting and stays."""
from concurrent.futures import ThreadPoolExecutor
import os, sys, cv2, numpy as np
import portraits as P, busts as B, bank as K, close as C, older as O
SIX = K.CLUBS; shirt = lambda number: 37 + number; folder = sys.argv[1]; parts = sys.argv[2:] or ['stars', 'men', 'bank', 'close']
PAINTED = {(q[0], q[1]) for q in K.RIVALS + C.CLOSE}
def buyers(club, name): return [c for c in SIX if c != club and (c, name) not in PAINTED]
def sold(rows): return [[c, name, number if look.endswith('tank') else shirt(number), look] for club, name, number, look in rows if club in SIX and 1 < number <= 12 for c in buyers(club, name)]
def read(file): return cv2.imdecode(np.fromfile(next(p for p in (P.found(folder, file + end) for end in ('.jpg', '.png')) if os.path.exists(p)), np.uint8), 1)
def save(image, club, name): image.save(os.path.join(P.PUBLIC, 'portraits', club, name.lower() + '.webp'), quality=82, method=6)
def stars():
    rows = [(q, c) for q in P.STARS if q[2] == 'boiler' and q[0] not in ('stannard', 'mercer') for c in buyers('boilermen', q[0].title())]
    with ThreadPoolExecutor(4) as pool: list(pool.map(lambda r: save(P.portrait(folder, *r[0][:2], B.PAINT[r[1]], *r[0][3:]), r[1], r[0][0]), rows))
    return len(rows)
def men():
    n = 0
    for name, number, file, body, scar in K.MEN:
        im = cv2.resize(read(file), (864, 1152), interpolation=cv2.INTER_AREA); im = O.aged(im, body, scar) if scar else im; a = P.cut(im, *K.BODY[body][:2], name); im = K.numbered(K.wiped(im, K.BODY[body][2]), K.BODY[body][2], str(shirt(int(number))))
        for c in buyers('boilermen', name.title()): save(K.bust(im, a, c, body), c, name); n += 1
    return n
def bank(): K.RIVALS = sold(K.RIVALS); K.rivals(read); return len(K.RIVALS)
def close(): C.CLOSE = sold(C.CLOSE); return C.closeups(folder, [])
if __name__ == '__main__': cv2.setNumThreads(1); [print(p, {'stars': stars, 'men': men, 'bank': bank, 'close': close}[p]()) for p in parts]
