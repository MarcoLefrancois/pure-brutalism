"""Does a repainted view still lie on the picture the marks were drawn on? Moves and scales it to fit, measures what is left, and says yes or no.
python tools/sculpt/repaint_check.py <old picture> <new picture> <fitted copy.png> [<overlay.jpg>]    (numpy, opencv-python-headless)"""
import sys
import cv2
import numpy as np

NEAR, FAR = 8, 24  # pixels of the old picture: what the marks forgive, and what no longer lies on its plate
read = lambda p: cv2.imdecode(np.fromfile(p, np.uint8), cv2.IMREAD_COLOR)
def write(p, im): cv2.imencode('.' + p.rsplit('.', 1)[1], im)[1].tofile(p)

def shape(im):
    """The man without the plain background: whatever differs from the colour of the border, holes filled, the biggest piece only."""
    lab = cv2.cvtColor(cv2.GaussianBlur(im, (0, 0), 1.5), cv2.COLOR_BGR2LAB).astype(np.float32); h, w = lab.shape[:2]; e = h // 60
    rim = np.vstack([lab[:e].reshape(-1, 3), lab[:, :e].reshape(-1, 3), lab[:, -e:].reshape(-1, 3)]); far = np.linalg.norm(lab - np.median(rim, 0), axis=2) > 14
    line = max(cv2.findContours(far.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); return cv2.drawContours(np.zeros((h, w), np.uint8), [line], -1, 1, -1), line[:, 0].astype(np.float32)

def fit(old, line, size):
    """One scale and one shift, no turn and no stretch: those would be another drawing."""
    out = cv2.distanceTransform(1 - cv2.morphologyEx(old, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)), cv2.DIST_L2, 5); ys, xs = np.nonzero(old); a, b = line.min(0), line.max(0)
    s = (ys.max() - ys.min()) / (b[1] - a[1]); t = np.array([(xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2]) - s * (a + b) / 2; pts = line[::max(1, len(line) // 1500)]; mid = pts.mean(0)
    def cost(s, t): q = np.rint((pts - mid) * s + mid * s + t).astype(int); return np.minimum(out[np.clip(q[:, 1], 0, size[0] - 1), np.clip(q[:, 0], 0, size[1] - 1)], 40).mean()
    best = cost(s, t); step = np.array([.02, 16., 16.])
    while step[1] > .25:
        moved = False
        for i in range(3):
            for way in (-1, 1):
                d = np.zeros(3); d[i] = way * step[i]; s2 = s + d[0]; t2 = t + d[1:] - d[0] * mid; c = cost(s2, t2)
                if c < best: best, s, t, moved = c, s2, t2, True
        if not moved: step /= 2
    return s, t, out

def busy(im, m):
    """How much ink and scratches lie inside the man: the share of his pixels on a sharp edge."""
    g = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (0, 0), 1.2).astype(np.float32); e = np.hypot(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)); inside = cv2.erode(m, np.ones((25, 25), np.uint8)) > 0; return float((e[inside] > 60).mean())

if __name__ == '__main__':
    old, new = read(sys.argv[1]), read(sys.argv[2]); H, W = old.shape[:2]; m, _ = shape(old); _, line = shape(new); s, t, out = fit(m, line, (H, W))
    done = cv2.warpAffine(new, np.float32([[s, 0, t[0]], [0, s, t[1]]]), (W, H), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); m2, line2 = shape(done)
    off = out[line2[:, 1].astype(int), line2[:, 0].astype(int)]; both = (m & m2).sum() / (m | m2).sum(); p95 = np.percentile(off, 95); write(sys.argv[3], done)
    bad = [f'{name} ({np.percentile(o, 95):.0f} px)' for name, a, b in (('head', 0, .2), ('shoulders and chest', .2, .42), ('waist and hands', .42, .6), ('thighs and knees', .6, .78), ('shins and boots', .78, 1.01)) if len(o := off[(line2[:, 1] >= np.nonzero(m)[0].min() + a * np.ptp(np.nonzero(m)[0])) & (line2[:, 1] < np.nonzero(m)[0].min() + b * np.ptp(np.nonzero(m)[0]))]) and np.percentile(o, 95) > NEAR]
    print(('YES' if p95 <= NEAR else 'TO LOOK AT' if p95 <= FAR else 'NO') + f': outline within {p95:.0f} px for 95% of it, {both:.1%} shared; scaled by {s:.3f}, moved by {t[0]:.0f}, {t[1]:.0f}; ink inside {busy(old, m):.1%} -> {busy(done, m2):.1%}' + (f'; off at: {", ".join(bad)}' if bad else ''))
    if len(sys.argv) > 4:
        over = cv2.addWeighted(done, .55, np.full_like(done, 255), .45, 0); cv2.drawContours(over, cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], -1, (0, 0, 255), 4); write(sys.argv[4], over)
