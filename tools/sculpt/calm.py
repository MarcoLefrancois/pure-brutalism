"""The calm paintings of 2026-12-30: even colours, no painted light, the game does the rest. Three armours were painted again (numbers 1, 6 and 9), then a face for each man who borrows one.
The bodies made from them have files of their own (calm_...): the first ones are lent to other clubs, whose paintings still lie on them."""
import cv2, numpy as np, bench as B, retouch as R
BONE = np.array([220, 231, 236], np.uint8)
views = lambda n, back='back': dict(front=f'repaint/{n}-front.jpeg', back=f'repaint/{n}-{back}.jpeg', side=f'repaint/{n}-left.jpeg')
# The opening of the light helmet: a face, its lens and the strap of the lens. Then that of the cage.
OPEN = [(742,380),(800,368),(860,368),(912,380),(916,440),(906,470),(896,500),(880,522),(776,522),(760,500),(748,470),(738,440)]
CAGE = [(750,338),(908,338),(914,440),(896,515),(870,558),(788,558),(762,515),(744,440)]
def face(IM, pic, hole=OPEN, turned=False):
    """The face of a picture painted on the same outline. `turned`: the same man in a mirror, for the bench."""
    im = IM['front']; own = cv2.resize(pic, im.shape[1::-1], interpolation=cv2.INTER_AREA if pic.shape[1] > im.shape[1] else cv2.INTER_CUBIC); k = im.shape[1] / 1659
    if turned: own = cv2.warpAffine(own, np.float32([[-1, 0, 2 * 826 * k], [0, 1, 0]]), im.shape[1::-1], flags=cv2.INTER_CUBIC)
    a = np.zeros(im.shape[:2], np.float32); cv2.fillPoly(a, [(np.array(hole) * k).astype(np.int32)], 1); R.lay(im, own, cv2.GaussianBlur(a, (0, 0), 1.2 * k), 0, 0)
def lens(pic, was=(778, 420, 34), now=(790, 420), s=.84):
    """Painted at the very edge of the face, a lens would wrap round the cheek: a little smaller, it comes in towards the nose, over bare skin."""
    k = pic.shape[1] / 1659; x, y, r = was; h, w = pic.shape[:2]; skin = np.median(pic[int(455*k):int(475*k), int(770*k):int(785*k)].reshape(-1, 3), 0); own = cv2.warpAffine(pic, np.float32([[s, 0, (now[0] - x * s) * k], [0, s, (now[1] - y * s) * k]]), (w, h), flags=cv2.INTER_AREA)
    for (cx, cy), rad, what in (((x, y), r, np.broadcast_to(skin, pic.shape)), (now, r * s, own)): a = np.zeros((h, w), np.float32); cv2.circle(a, (int(cx * k), int(cy * k)), int(rad * k), 1, -1, cv2.LINE_AA); R.lay(pic, what, a, 0, 0)
def stencil(IM, n, heavy, x=790):
    """The old number is lifted off both plates, the new one is laid in clean paint. `x`: its middle on the chest."""
    ink = B.figure(n, worn=False)[1]; long = len(str(n)) > 1
    spots = dict(front=((770,610,892,858), (829, 745 if long else 752), 155 if long else 190), back=((762,566,894,832), (829,735), 144 if long else 174)) if heavy else dict(front=((718,666,850,860), (800 if long else x, 762), 138 if long else 166), back=((754,648,904,866), (829,757), 160 if long else 192))
    for v, ((x0, y0, x1, y1), (cx, cy), height) in spots.items():
        im = IM[v]; k = im.shape[1] / 1659; s = np.s_[int(y0*k):int(y1*k), int(x0*k):int(x1*k)]; hide = np.zeros(im.shape[:2], np.uint8); hide[s] = cv2.dilate(cv2.morphologyEx((im[s].min(2) > 160).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((25, 25))), np.ones((13, 13))) * 255
        im[:] = cv2.inpaint(im, hide, 9, cv2.INPAINT_TELEA); f = height * k / ink.shape[0]; a = cv2.resize(ink, None, fx=f, fy=f, interpolation=cv2.INTER_AREA); h, w = a.shape; R.lay(im, np.broadcast_to(BONE, (h, w, 3)), a, int(cx * k - w / 2), int(cy * k - h / 2))
def helmet(lum): return lum[..., None] * np.array([1.34, 1.22, .66], np.float32)  # the teal of his plates, for the men of the bench
