"""Number 2, Garrick, the Tank: the goalkeeper's armour and marks, with his own number, horns and leather forearms."""
from one_marks import *
import os, cv2

# Two big horns take the place of the small spikes on the sides of the helmet.
TUBES = [t for t in TUBES if t[0][0][0] not in (712, 946)] + [([(829 + s * 112, 250, 862), (829 + s * 166, 212, 858), (829 + s * 206, 128, 852)], [27, 17, .8]) for s in (-1, 1)]

# The 2 on his own illustration, in pixels of the patch cut out below.
TWO = [np.array(p) * .5336 for p in ([(239,119),(190,119),(150,134),(127,172),(127,238),(203,238),(203,205),(213,187),(239,180)], [(243,290),(140,390),(127,422),(127,467),(241,467),(241,404),(208,404),(243,368)],
       [(261,119),(320,119),(357,138),(372,178),(372,240),(355,277),(261,366),(261,273),(292,240),(295,203),(285,186),(261,180)], [(261,404),(375,404),(375,467),(261,467)])]

def RETOUCH(IM, folder):
    pic = cv2.imdecode(np.fromfile(os.path.join(folder, 'defenseman1.jpeg'), np.uint8), 1)[640:960, 740:1010]
    def lay(im, patch, alpha, x, y):
        h, w = patch.shape[:2]; a = alpha[..., None]; im[y:y + h, x:x + w] = (im[y:y + h, x:x + w] * (1 - a) + patch * a).astype(np.uint8)
    for v in ('front', 'back'):
        im = IM[v]; k = im.shape[1] / 1659; s = (.86 if v == 'front' else 1.12) * k; patch = cv2.resize(pic, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC); h, w = patch.shape[:2]; alpha = np.zeros((h, w), np.float32)
        if v == 'front':  # his whole painted chest, melted into the plate
            cv2.rectangle(alpha, (int(w * .1), int(h * .13)), (int(w * .9), int(h * .9)), 1, -1); lay(im, patch, cv2.GaussianBlur(alpha, (0, 0), 7 * k), int(829 * k - w * .496), int(606 * k))
        else:             # only the figure, once the 1 is lifted off
            hide = np.zeros(im.shape[:2], np.uint8); y0, y1, x0, x1 = (int(a * k) for a in (572, 826, 768, 888)); box = im[y0:y1, x0:x1].min(2) > 128; hide[y0:y1, x0:x1] = cv2.dilate(cv2.morphologyEx(box.astype(np.uint8) * 255, cv2.MORPH_CLOSE, np.ones((25, 25))), np.ones((9, 9)))
            im[:] = cv2.inpaint(im, hide, 9, cv2.INPAINT_TELEA)
            for p in TWO: cv2.fillPoly(alpha, [(p * s).astype(np.int32)], 1, cv2.LINE_AA)
            lay(im, patch, cv2.GaussianBlur(alpha, (0, 0), .8), int(829 * k - w * .496), int(700 * k - h * .488))
    # The teal guards of his forearms become leather.
    for v, (x0, x1, y0, y1) in dict(front=(1190, 1500, 880, 1320), back=(150, 470, 880, 1320), side=(530, 805, 630, 815)).items():
        k = IM[v].shape[1] / 1659; c = IM[v][int(y0 * k):int(y1 * k), int(x0 * k):int(x1 * k)]; f = c.astype(np.float32); lum = f @ np.array([.114, .587, .299], np.float32)
        a = np.clip((f[..., 0] - f[..., 2] - 12) / 22, 0, 1); a = cv2.GaussianBlur(a, (0, 0), 1)[..., None]; c[:] = np.clip(f * (1 - a) + lum[..., None] * np.array([.5, .7, .98]) * a, 0, 255).astype(np.uint8)
