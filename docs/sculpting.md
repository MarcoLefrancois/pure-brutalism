# Sculpting a player

From pictures of a man to the man on the pitch. The tools are in `tools/sculpt`; the results are in `public/sculpt`.

The pictures themselves are not in this repository. Below, `<pictures>` is the folder that holds them.

## How it works

`sculpt.py` measures widths on the front picture and depths on the side one, has [Sculta](https://github.com/wrong-nebula/sculta) build the solids, raises the plates, melts the pictures together round each part, and ties everything to the skeleton of the game.

It does not recognise anything in a picture. A **marks file** (`<file>_marks.py`) tells it where each part, seam and plate lies, in pixels of a 1659 × 2212 view. Two things follow:

- A new painting of the same man works with the same marks only if nothing moved.
- Most men need no marks of their own: they borrow an armour, and bring a number and a face.

Each run writes these files:

| File | What it is |
| :--- | :--- |
| `public/sculpt/<file>.bin` | The body: shape, bones, thickness of the contour |
| `public/sculpt/<file>.webp` | The painting, laid flat |
| `tools/sculpt/<file>.sculta` | The recipe of the solids, kept to compare two runs |

`small.py` then makes `<file>.s.webp`, the painting for a phone.

A man who plays for a club he was never painted for needs nothing: in the league, he wears the bare armour of that club, as a recruit does, with a face of the bank (`spareLook` in `src/core/faces.ts`).

## Which case is yours

| You want | You need | Start from |
| :--- | :--- | :--- |
| A calm face on number 9's or number 1's armour | One front picture | `calm_four_marks.py` (light), `calm_three_marks.py` (heavy) |
| To paint an armour again | Front, back and left side | `calm_heavy.py`, `calm_six_marks.py` |
| Another club's paint on a body already here | A face, and the colours of the club | `guests.py` |
| A new shape | Front, back and left side, then all the marks | `nine_marks.py` |

The light armour is number 9's: 4, 5, 7, 8, 10 and 11 wear it. The heavy one is number 1's: 2, 3 and 12. Number 6 has her own.

## 1. The picture

The picture is an edit of an existing one, never a new drawing. Give the generator two images: the one to repaint, and a man already done, for the style only. The request has to say:

- **Nothing moves.** Same size, framing, outline and pose, every part in its place. Name the parts one by one.
- **Even colours.** No painted light or shadow: the game lights him. Three worn marks at most.
- **Outlines.** One clean black line round the man, thin dark lines where two parts meet, no hatching.
- **Colours by their code.** Steel is a cold neutral grey, `#7C8285`, "with no brown or beige in it". It still comes back brown now and then.
- **Plain light background**, nothing else in the picture, at the highest resolution there is.

For three views, make the front first and attach it to the two others.

## 2. Check that it still fits

```powershell
uv run --no-project --with numpy --with opencv-python-headless python tools/sculpt/repaint_check.py <old picture> <new picture> fitted.png overlay.jpg
```

- `YES`: 95 % of the outline is within 8 pixels. Go on.
- `TO LOOK AT`: within 24 pixels. Open `overlay.jpg`: the red line is the old outline.
- `NO`: ask for the picture again. Moving the marks costs more.

The check only knows the outline. Look for yourself at the eyes, the mouth, the cage, the number and the colour of the steel. If only the face will be used, brown steel does not matter.

## 3. The marks

A man who borrows number 9's calm armour takes four lines:

```python
"""Number 4, Boothroyd: the calm armour of number 9, a lens in place of his right eye."""
from calm_runner import *
features(eyes=[(880,415)], lens=(790,420,27), nose=(836,421,836,463,480,26,1), mouth=(836,506,33,"teeth"), chin=(832,533,7), bone=.7)
def RETOUCH(IM, folder): dress(IM, folder, 4, lens=True)
```

`features` says where the face is raised. `dress` lays the number and the face of `repaint/4-front.jpeg` on the armour. The arguments of `features` are explained in `faces.py`, under `carve`.

What a marks file may hold besides the parts (`P`) and the pictures (`FILES`):

| Name | What it does |
| :--- | :--- |
| `CLEAN(view, im, folder)` | Repairs one picture as it is read |
| `RETOUCH(IM, folder)` | Lays the number, the face, a colour, once all are read |
| `HEAL` | Outlines to erase, filled from around them |
| `SOFT` | How far each part's facets are rounded. A calm painting needs it |
| `INK` | How thick the black contour is on a part, 1 being the usual |
| `SEAMS` | How wide two pictures melt into each other, by part |
| `MEND` | Lines up a belt or a hem that is not at the same height on two pictures: `{part: (most rows, reach)}` |
| `BARS` | The bars of a cage, lifted off the face and made solid |
| `STUDS`, `TUBES` | Spikes and fins on a shoulder; a braid, bars |
| `PLATES` | Plates that are solids of their own, and open hands. Number 9 only, so far |
| `KIT`, `SIZE` | The colours of a club over the finished painting; a smaller one |

## 4. Sculpt

From the root of the repository, about 35 seconds a man. Three at a time is fine.

```powershell
uv run --no-project --with numpy --with pillow --with opencv-python-headless --with scipy --with shapely python tools/sculpt/sculpt.py calm_four <pictures>
uv run --no-project --with pillow python tools/sculpt/small.py calm_four
```

It needs [uv](https://docs.astral.sh/uv/), Node, and `npm install` done once. Open the `.webp` first: most faults show there, before the game is even started.

## 5. Put him in the game

In `src/game/sculpt.ts`, `SCULPTED` gives each man his file:

- `Boothroyd: 'calm_four'`: his own body and his own painting.
- `Lockhart: 'iron_seven:four'`: his own painting, on the body of `four`. No second body is written, and the sculptor stops if the two are not the same.

Names carry meaning:

- **The first word is the club** (`COLOURS`, same file). A word it does not know counts as the Boilermen.
- **`calm_` turns on the soft light** and keeps the neon edge off the skin (`isCalm`).
- **A name that ends in `ten`, `eleven` or `twelve`** is a man of the bench, fetched after the others.

## 6. Look at him, then test

With `npm run dev`:

- `/pilot.html?poses=proud&squad=Boothroyd,Mercer`: Boilermen side by side. Add `&old` for their first paintings, `&turn=170` for their backs, `&poses=run` to see them move.
- `/?demo`: a match that plays itself.

Look from the front, at 35° and from behind, standing and running. A seam often shows only when a leg folds.

Then `npm run check`. `tests/shoulders.test.ts` counts the bodies of `public/sculpt`: a new `.bin` changes its numbers, and so does a copy left there to compare.

## What went wrong before

| What you see | Why | What to do |
| :--- | :--- | :--- |
| Another club changes too | Its men stand on the body you wrote over | Give the new man a new file name. Never write over a `.bin` that others borrow |
| A black stripe down a leg or an arm | The seam falls on the painted outline | Move the seam a few pixels inside the line. See the end of `calm_six_marks.py` |
| A seam you wrote changes nothing | It is only read if its first row has a value | Give a value to every row, not `None` |
| A lens runs round the cheek | It is painted at the very edge of the face | `lens=True` in `dress`: smaller, and nearer the nose |
| A blurred belt or sleeve | The two pictures show it at different heights | `MEND` |
| Brown steel | The generator warmed it up | Take only the face, or cool it in `CLEAN` |
| Hard facets on a calm man | The old scratches used to hide them | `SOFT`, and a file name that `isCalm` knows |
| Two pictures of different sizes | One view was made at another resolution | Nothing to do: `retouch.borrow` brings them to one size |

## Not tried yet

The calm paint has been done for the Boilermen, the Cyber Maniacs and Rheinwerk (`tools/sculpt/slates.py`: the calm bodies of the Boilermen, dyed slate, their cream bands turned to brass). The other clubs lay their colours over the old paintings (`KIT`), with a pale touch where the painter put a highlight. A calm painting has no highlight, so their `KIT` may need other numbers: try one man before a whole club.
