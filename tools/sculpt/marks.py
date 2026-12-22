import numpy as np
lerp = lambda pts: (lambda v: np.interp(v, [p[0] for p in pts], [p[1] for p in pts]))
SAME = [(0, 0), (2212, 2212)]
