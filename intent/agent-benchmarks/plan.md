# Benchmarks: does the game reward what it claims to teach?

Asked by Marco on 2026-12-23: strengthen the benchmarks and validate what the game makes people practise, on a branch of its own.
Status: free and paid parts measured. Marco allowed $8 at most on 2026-12-23; $5.37 spent.

## What this can and cannot show
It shows whether the **game pays** for a skill: with the habit, a team scores more than without it. It does not show that **people learn** the skill, nor that they use it at work. That takes people, and the same small real task before and after a season.

## Method
- One habit removed at a time, everything else equal, on the same seeds. Ends alternate.
- Seeds 1001 and up: nobody looked at them while the scripts were being written.
- Margin (points scored minus conceded), with a 95 % interval. **Supported** when the whole interval is above zero, **contradicted** when it is below, **undecided** otherwise, and always undecided under 10 pairs.
- First, a check of the bench itself: the same coach on both sides must find no difference.
- Models play the scripted coach, not the game's AI: see the finding below.

## The seven lines of the slide

| In the game | At work | How it is tested | State on 2026-12-23 |
| :--- | :--- | :--- | :--- |
| Write a strategy | Give clear instructions | Clear sheet against a vague one, same ideas, same length | Supported with Gemini, undecided with Claude |
| Plan who replaces a tired man | Think of edge cases | Scripted coach with and without changes; sheet with and without foreseen cases | Changes: depends on the opponent. Foreseen cases: contradicted with Gemini, undecided with Claude |
| Choose a model | The right model for the task | Two models, same sheet, margin and dollars | Supported: 48 points apart |
| Replay the same seeds | Evaluate on equal terms | Noise left when the seeds are the same | **Not as told**: see results |
| Keep prepared plays | Write reusable skills | - | Not built, not measurable |
| Build a staff | Orchestrate agents | - | Not built, not measurable |
| Manage an envelope | Master the cost in tokens | Orders every 3 seconds against every 8 | More calls do buy points: there is a real trade-off |

## Free results
`npm run benchmark`, 200 seeds an arm. The tables are in `results-free.md`.

1. **A man without an order costs dearly.** Every second man without an order for the ball: 27 points fewer a match (22 to 31).
2. **Speaking less often costs as much.** Every 8 seconds instead of 3: 29 points fewer (23 to 35), for 27 calls instead of 65.
3. **Changing tired men is only worth it against a rough opponent.** Nothing against the game's AI (-2.5 to 0.7), where hardly anybody is worn out; 6 points (2 to 10) face to face.
4. **The same seeds do not make a comparison fairer.** A match replays identically, but as soon as one order differs the two matches part ways, and as much noise is left as with different seeds. What helps is several matches: with a real gap of 27 points, one match points the wrong way 19 % of the time, three matches 8 %.
5. **The game's AI is beaten by one blind line.** "Everybody at the carrier, shoot within 14 metres", never changed, wins 100 % of 200 matches by 113 points, where the coach who reads the match wins 56 %. Face to face, that same coach beats the blind line by 47 points (40 to 54).

## Paid results
72 matches against the scripted coach, 12 pairs a comparison. The tables are in `results-paid.md`.

1. **A clear sheet beats a vague one of the same length, with Gemini**: +87 points (55 to 117). With Claude, undecided: -10 (-34 to 12).
2. **Five more instructions for unforeseen cases hurt Gemini**: -57 points (-94 to -25). With Claude, undecided: +16 (-7 to 39). Looking at the matches afterwards, Gemini asks for more changes, has four times as many orders refused and shoots less; no single cause stands out.
3. **The model matters**: with the clear sheet, Gemini does 48 points better than Claude (18 to 78), for $0.083 a match against $0.062.
4. The two models do not answer the same sheet the same way: a sheet has to be tried with the model that will read it.

Two flaws found on the way. The first run was stopped after $0.54: answers were limited to 2000 tokens, and nearly a third of Claude's came close to it. The limit is now 4000 and no answer was cut; four finished Gemini matches, whose longest answer was 472 tokens, were kept. The count of empty lists took reserves and men carried off for men without orders; it now follows the men on the floor.

One sheet of each kind was tried: this says that these sheets differ, not that every clear sheet beats every vague one.

## What follows [proposed]
- The game's AI must be neither the practice opponent nor the stand-in of the league as it is: it would teach people to write one crude line.
- The trial compared "press high" and "sit deep" on 3 seeds against a script that is beaten 20 times out of 20. That says that the model follows its sheet, not which sheet is good.

## Paid part
`npm run benchmark -- --paid --model claude-haiku-5-5=<read>,<written> --model gemini-3.5-flash-lite=<read>,<written> --matches 12 --limit 8`

- 2 models x 3 sheets x 12 seeds = 72 matches. At the trial's prices ($0.06 and $0.09 a match): about $5.50. The program stops before it passes the limit.
- 12 pairs show a gap of about 27 points, not a small one. "Undecided" will mean "smaller than what 12 matches can see".
- The number of matches is fixed beforehand. It is not raised because a result is disappointing.
- The program refuses to spend without a limit, or with changes that are not committed. Matches already paid for are kept.
