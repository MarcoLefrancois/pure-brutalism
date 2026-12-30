# Spec: the game says she to the women
From: ../../intent.md (Marco, accepted 2026-12-27). Status: accepted by Marco, 2026-12-27 (« I accept it »).
Rules applied: `AGENTS.md` (rules without display in `src/core`, English in the repository, the version in `CHANGELOG.md`).
Format: visual

## At a glance
- **Delivers**: every sentence about a named woman says she and her; a recruit nobody has met yet is no longer a boy.
- **Sacrifices**: general rules still say men; the voices heard in a match do not change.
- **Key decision**: one list says who is a woman, apart from the pictures, so that the next faces change nothing to it.
- **Status**: accepted by Marco on 2026-12-27 (« I accept it »).

```mermaid
flowchart LR
  L[Fixed list: 68 women] --> W[The right word:<br/>he or she]
  W --> C[Card, locker room,<br/>market, sale]
  W --> H[Stories, press,<br/>end of season]
  L --> V[Face of a woman<br/>in the menus]
  T[Automatic check] --> C
  T --> H
```

| Deferred or risk | Owner |
| :---- | :---- |
| A forgotten sentence still says he to a woman | Claude |
| The cries in a match stay those of a man | Marco |

## Requirements
- **R1.1** The game knows 68 women: the 67 recruits with the face of a woman in 0.6.72, and Freya Lindqvist. Nobody else changes.
- **R1.2** Every sentence about a named woman says she, her or herself, on every screen: card, locker room, bench, market, sale, deals, stories, press and summaries.
- **R1.3** When a sentence is about two people, each has their own word. Example: a woman trained by a veteran.
- **R1.4** A title given to a named woman agrees: Woman of the match, Best woman, The woman of the story. In the story of the mentor, THE BOY becomes THE YOUNG ONE and THE OLD MAN becomes THE VETERAN for a woman.
- **R1.5** A recruit nobody has met yet is a recruit and no longer a boy, for everybody.
- **R1.6** General words stay: Men put out, Local men, Men break more easily, the lessons of the training and the list of sounds.
- **R1.7** Texts about a man stay identical, word for word, except for R1.5.
- **R1.8** No changed text runs out of its button or its box, on a computer and on an upright phone.
- **R1.9** An automatic check fails when a text about a woman says he, his, him or himself.
- **R1.10** A career already begun opens as before and says she at once.

## Design
- **Who**: the list lives in the rules (`src/core`), because the press writes its questions there. It answers from the name, without a draw and without writing anything in the save.
- **The faces follow the list**: until 0.6.72 only the rank of the face said that a recruit was a woman. The list becomes the source, and a test compares the two.
- **The word**: `about(name, sentence)` gives the sentence back as it is for a man, and with she and her for a woman.
- **The fixed labels**: those without a name, such as His career is over, are given the player they speak of.
- **What is already saved**: a career keeps headlines, and none of them says he or his. Nothing to rewrite.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| **15 MB more at most**: menus and match together. | No picture added |
| **One change of face only**: recruits already in a career change in one single version, announced; a man stays a man, a woman stays a woman. | R1.1: no face changes here, and the fixed list protects what follows |
| **The names are fixed**: the list published in 0.6.66 does not change. | R1.1 |
| **The sons stay men**: their 72 first names are those of men. | R1.1: no son in the list |
| **Careers still open**: nothing new in the save. | R1.10 |
| **The rules do not move**: the 200 reference matches stay identical. | No calculation uses the list; the 200 matches are played again |
| **Players already painted keep their pictures**: they do not age in this work. | No picture touched |
| **The 8 and 16 bit versions do not change**. | Their files are not touched |
| **Nothing from an existing game**. | No text names it |

## Open questions from the intent
- « Can the second age of a face be drawn from the first picture by a tool, or does it take a second picture, so up to 36 more? To settle with a trial on one face. » Deferred, because the trial belongs to part 2, the faces.
- « Does the face in a match fit in the 15 MB, and how long does a team take on the Pixel? To measure. » Deferred, because only part 3, the match, adds bodies to paint.
- « How often are there twins in real careers? To measure. » Deferred, because part 2 shares the faces out again.
- « At what age does the face change? » Deferred, because the second age belongs to part 2.

## Areas of concern
- **1. A forgotten sentence.** Owner: Claude. 285 pieces of text with a masculine word were found in 32 files, many of them about nobody in particular. *Proposed*: the plan sorts all 285, and R1.9 guards what comes next.
- **2. Voices in a match.** Owner: Marco. The cry of an injury is the voice of a man. *Proposed*: to be taken up with part 3, when the women have their body in a match.

## Decisions
- Three parts, 2026-12-27.
- General words, 2026-12-27: keep men, change boy.
