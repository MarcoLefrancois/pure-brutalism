import numpy as np
lerp = lambda pts: (lambda v: np.interp(v, [p[0] for p in pts], [p[1] for p in pts]))
SAME = [(0, 0), (2212, 2212)]
# Legs at the scale of the trunk, as every painting has them: they were squeezed by a seventh to fit the first skeleton. The game holds the same number (LEGS, src/game/sculpt.ts).
LEGS = 1.169; LIFT = .98 * (LEGS - 1)
