"""Number 3, Thackray, the Enforcer: the goalkeeper's armour, steel forearms, one studded shoulder, his left, and clenched teeth."""
from one_marks import *
import retouch as R, bench as B, cv2
STUDS = [('L', d, .075, .036, 'steel') for d in [(.05,.97,.1), (.45,.88,.1), (.75,.62,.1), (.2,.75,.6), (.6,.55,.58), (.2,.75,-.6), (.6,.55,-.58)]]
carve(P['face'], HEAVY, eyes=[(795,368),(871,368)], nose=(828,376,828,425,441,24,1.1), mouth=(831,486,37,'teeth'), chin=(829,533,8), guard=(829,553,32,10), bone=.7, deep=7)
def RETOUCH(IM, folder):
    B.gritted(IM, folder)
    pic = R.picture(folder, 'defenseman2.jpeg'); fig = R.figure(pic, 3); chest = pic[705:1010, 683:953]; im = IM['front']; k = im.shape[1] / 1659
    chest = cv2.resize(chest, None, fx=.86 * k, fy=.86 * k, interpolation=cv2.INTER_CUBIC); h, w = chest.shape[:2]; a = np.zeros((h, w), np.float32); cv2.rectangle(a, (int(w * .1), int(h * .13)), (int(w * .9), int(h * .88)), 1, -1)
    R.lay(im, chest, cv2.GaussianBlur(a, (0, 0), 7 * k), int(829 * k - w * .5), int(606 * k)); R.number(IM, 'back', (768, 572, 888, 826), fig, (829, 698), 218, 128)
    R.repaint(IM, (.98, 1, 1), R.FOREARMS); R.band(IM, 829, [(1098,380),(1210,380),(1262,560),(1290,730),(1150,730),(1120,560)], (.97, 1, 1.02), 10)
