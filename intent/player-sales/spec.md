# Spec: selling my own men

- **S1.** One rule, in `src/core/purse.ts`: `bid` says who buys and for how much, or why nobody does. `sell` does it. The screen never works out a rule.
- **S2.** The Overall moved to `src/core`, because a price reads it. Same formula.
- **S3.** The buyer is the club that gains the most over a man of the same trade, among those that can pay. That man leaves the league. Never their keeper, their star, the man everybody wants, nor somebody I sold them. Four local men always stay.
- **S4.** Not for sale: the keeper, the star, a man who came this season, one in his last season, one whose career is over, one who is suspended, one a question is waiting about.
- **S5.** The first free boy of the same trade takes the place. He is worth nothing in the season he comes up.
- **S6.** He takes his energy, his injury, his scars, his points and his implants. The names in a handed-down implant go too, in a first one or a second one.
- **S7.** He wears another number over there: the first twelve take 38 to 49, whoever came later 150 and up. Nobody else ever wears those, so an old result still finds his name.
- **S8.** The sale is a line of the ledger (`buys`), with `out`, `number`, `to`, `gone`, `paid`, `top` and `kit`. `crew` replays it for both clubs.
- **S9.** At the end of the season the boy moves to `relief`, marked `sold`. The line stays, on day -1, for as long as the man plays over there.
- **S10.** A file is refused when the sale cannot have been. Older seasons open as before. A season with a sale does not open in an older version: say so in the release note.
- **S11.** He is shown in the colours of the club that bought him, on every screen (Marco, 2026-12-30; until then, his number stood for him). The ten men each club may sell on the first day are painted for the five others by `tools/portraits/sold.py`.
- **S13.** The man who leaves in a transfer brings the same price. One who came this season, signed, bought or a boy, brings nothing: signing a man at 900 to sell him on at 960 would pay.
- **S12.** The winter report has a section SOLD BY YOU: his club, his age, what the year changed, or his career when he stops.
