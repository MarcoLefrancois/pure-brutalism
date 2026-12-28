# Spec: new faces, and the age that marks them
From: ../../intent.md (Marco, accepted 2026-12-27). Status: accepted by Marco, 2026-12-27 (« I accept it »).
Rules applied: `AGENTS.md` (rules without display in `src/core`, English in the repository, the version in `CHANGELOG.md`).
Format: visual

## At a glance
- **Delivers**: 36 faces instead of 21, each of them young then marked by age, and never again the same one twice in a team.
- **Sacrifices**: 25 pictures to generate; about half of the 15 MB allowed; a recruit of the same name may have another face in another career.
- **Key decision**: the face is chosen when the recruit comes up, from who is in the team then, instead of being fixed by the name.
- **Status**: accepted by Marco on 2026-12-27 (« I accept it »).

```mermaid
flowchart LR
  G[25 pictures,<br/>all young] --> B[36 young faces]
  B --> S[Script: the same<br/>face, older]
  B --> C[Chosen on arrival:<br/>nobody in the team has it]
  C --> F[Card, locker room,<br/>market, next match]
  S --> A[From the age of 30]
  A --> F
```

| Deferred or risk | Owner |
| :---- | :---- |
| Pictures out of frame, where the script misses | Claude |
| A sale that brings a twin to the buyer | Marco |
| The room left for the match | Claude |

## Requirements
- **R2.1** The bank has 36 faces: 14 heavy men, 14 runners and 8 women who run. The 15 new ones come from Britain, Russia and the Nordic countries, 5 each: 2 heavies, 2 runners, 1 woman.
- **R2.2** Each face has two ages, recognisable as the same person. A recruit arrives with the young one.
- **R2.3** The face changes once, at the start of the season he is 30.
- **R2.4** The 10 faces that are veterans already get a young one; today's painting becomes their second age.
- **R2.5** Two recruits of one team never have the same face at the same time, even at two ages. A sale: concern 2.
- **R2.6** A recruit keeps his face all his career, age aside, also when I sell him.
- **R2.7** In the winter the two candidates have two different faces, and neither is in the team already. My choice changes the face of neither.
- **R2.8** About one recruit in two has a face of the country of his club or of its neighbours, as long as one is free.
- **R2.9** A son has the skin of his father and the build of his trade. He stays a man.
- **R2.10** A woman has the face of a woman, a man that of a man, by the list of part 1.
- **R2.11** A career already begun opens as before. Its recruits change face once, in this version, and the note of the version says so.
- **R2.12** Nothing is added to the save. The same career always gives the same faces, on every device.
- **R2.13** The added portraits weigh 8 MB at most.
- **R2.14** Players already painted, the invited clubs and the 8 and 16 bit versions do not change.
- **R2.15** The same face, at the same age, shows wherever the recruit does: card, locker room, market, arrivals of the winter and stories.

## Design
- **The choice on arrival**: the game reads the list of arrivals again, already in the save, in order. For each it takes a face nobody wears in the team, the one seen least recently in that club.
- **The second age**: a script marks the young painting before it takes the colours of the clubs.
- **The sale**: a recruit who comes up in mid-season moves from one list to the other in the winter. His face does not change; a test keeps it so.
- **The winter's choice**: taking one of two candidates swaps their order in the list. The face goes by the number of the candidate, never by the order.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **15 MB more at most**: menus and match together. | R2.13; about 7 MB are left for part 3 |
| **One change of face only**: recruits already in a career change in one single version, announced; a man stays a man, a woman stays a woman. | R2.10, R2.11: pictures, second age and choice come out together |
| **The names are fixed**: the list published in 0.6.66 does not change. | No name touched |
| **The sons stay men**: their 72 first names are those of men. | R2.9 |
| **Careers still open**: nothing new in the save. | R2.11, R2.12 |
| **The rules do not move**: the 200 reference matches stay identical. | A face is in no calculation; the matches are played again |
| **Players already painted keep their pictures**: they do not age in this work. | R2.14 |
| **The 8 and 16 bit versions do not change**. | R2.14 |
| **Nothing from an existing game**. | The folder of the paintings is an argument of the script |

## Open questions from the intent
- « Can the second age of a face be drawn from the first picture by a tool, or does it take a second picture, so up to 36 more? To settle with a trial on one face. » By a tool, for a young face: the 11 already painted were tried. The 10 veterans are the other way round (R2.4).
- « Does the face in a match fit in the 15 MB, and how long does a team take on the Pixel? To measure. » Deferred, because only part 3 adds bodies to paint. Concern 3 for the weight.
- « How often are there twins in real careers? To measure. » None in the first eleven seasons, then 63% of the teams.
- « At what age does the face change? » At 30 (R2.3).

## Areas of concern
- **1. Pictures out of frame.** Owner: Claude. A generated picture may move the face. *Proposed*: a first picture of each kind, checked with the script, before the others.
- **2. The sale.** Owner: Marco. I sell a recruit to a club where somebody has his face. Settled: he keeps it, and the twin is accepted over there until one of them leaves.
- **3. The weight.** Owner: Claude. The menus take about 7.7 MB of the 15. *Proposed*: part 3 measures one body first.
