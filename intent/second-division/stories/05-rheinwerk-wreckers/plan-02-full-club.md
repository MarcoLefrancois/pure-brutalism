# Plan: Rheinwerk Wreckers, the full club (from spec.md)
Status: accepted by Marco, 2026-12-31 (« Code l'habillage / J'accepte le plan ; tu codes jusqu'aux sons et à Weber, sans publier »)

His verdict on the play, the same day: « C'est amusant ». The swing of two seconds and Guillotine Watch at 15 % stay as they are (R5.16).
The branch `rheinwerk-pendulum` stays out of `main` until he has tried the app and said yes.

## Done
- **The Pendulum Hall** (R5.19): keys of graphite with brass joints, a pendulum that never stops, four seconds there and back, thrown to the end of its dial by a goal. On a swing at home, a light runs through the joints from their goal to the other one.
- **Eleven men** (R5.17): calm bodies in slate and brass, with painted portraits. The twelve men who may be recruited have portraits in these colours too.
- **Lukas Weber** (R5.17), 2027-01-01: number 9's calm armour under his own face (`slate_four_marks.py`), his portrait, his title picture, his line. No exception is left in the code or the tests. Marco prefers the older paint on the portraits (2027-01-01): the eleven stay as they are, and Weber's portrait and title picture are painted like theirs by `tools/portraits/weber.py`. His flat picture only gives his body.
- **Sounds** (R5.21): siren A and the pendulum with its knocks are in the game. Marco kept siren A on 2026-12-31 and siren B is gone. The same day he kept the pendulum, its knocks and the blow of the swing. Nothing is on trial any more.
- **The 8 and 16-bit games**: the nine starters. The plan had them after Weber; they share one armour and need no picture of him, so they were made first.

## Waiting
- **Marco**: the trial app; the release.
- At the release only: `NEWEST`, the changelog, the README.

## Proof
- `npm test`: 1,799 passed on 2026-12-31, the 200 reference matches untouched (R5.15).
- The thirteen arenas measured together: men 49 and 55, ball 32 and 27, 3.59 ms a picture, within the range of the twelve others.
- The siren is at 0.67 of its nearest neighbour; the two nearest already in the game are at 0.69 with the same measure.
