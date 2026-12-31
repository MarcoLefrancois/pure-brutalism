import { CLUBS, DAYS, FOUNDED, foeOf, ours, table, yearOf, type Club, type Season } from '../core/season';
import { BETRAYAL, ECHO, FIX, SNUB, SON, UNDERDOG, duel, duelDay, sagaOf, stakes, tally, type Ended, type Plot, type Saga } from '../core/sagas';
import { courted, crew, everybody } from '../core/purse';
import { hypeOf } from '../core/air';
import { clamp } from '../core/story';
import { SCRUTINY } from '../core/underworld';
import { ageOf } from '../core/years';
import { about } from '../core/women';
import { painting } from './poster';
import { STATS, face, pictured } from './versus';

/** The words and the figures of the big stories. What they do is decided in core/sagas.ts. */
export const NAME: Record<Plot, string> = { son: 'THE CHOSEN SON', betrayal: 'THE BETRAYAL', underdog: 'UNDERDOG RUN', snub: 'THE SNUB', fix: 'COMMISSIONER INTERFERENCE' };
export const TITLE: Record<Plot, string> = { son: 'The Chosen Son', betrayal: 'The Betrayal', underdog: 'Underdog Run', snub: 'The Snub', fix: 'Commissioner Interference' };
/** How each one ends, well then badly, in a few words. */
const WENT: Record<Plot, readonly [string, string]> = { son: ['answered the city', 'never answered the city'], betrayal: ['beat the club that came', 'lost to the club that came'], underdog: ['proved them wrong', 'finished where they said'], snub: ['won the duel', 'lost the duel'], fix: ['won that evening', 'lost that evening'] };
const said = (c: Club) => { const w = CLUBS[c].short; return w[0] + w.slice(1).toLowerCase(); };
const NTH = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
const sign = (v: number) => `${v < 0 ? '−' : '+'}${Math.abs(v)}`, STAT = Object.fromEntries(STATS) as Record<string, string>;
/** One figure of a card: what it is, or what it was and what it becomes. */
export interface Num { name: string; from?: number | string; to: number | string }
/** `word`: the answer it stands for. `off`: the end that did not come. */
export interface Card { head: string; text: string; nums: Num[]; cost?: string; is?: 'well' | 'badly'; word?: 'yes' | 'no'; off?: boolean }
/** One page for the three moments: it begins, it turns, it ends. `steps`: a few words under each. `text`: beside the portrait. `lead`: the one sentence that matters. */
export interface Frame { moment: 0 | 1 | 2; title: string; line: string; pill: string; text: string; steps: [string, string, string]; lead: string; is?: 'won' | 'lost' | 'void'; cards: [Card, Card] }

/** `n`: whose story it is. `them`: the club on the other side. `on`: the day of the last match against it. */
const who = (s: Season) => { const g = sagaOf(s)!, n = g.name ?? ''; return { g, n, of: (text: string) => about(n, text), them: g.foe === undefined ? '' : said(g.foe), on: g.foe === undefined ? 0 : duelDay(s, g.foe) + 1 }; };
type Who = ReturnType<typeof who>;
const crowd = (v: number): Num => ({ name: 'Crowd Hype next season', to: sign(v) });
/** What an end is called once it came, and what it did. */
interface Fate { text: string; came: string; /** Said of the end that did not. */ missed: string; nums: Num[] }
/** What each end leaves, in the figures of today. */
const FATES: Record<Plot, (s: Season, w: Who, better: Num[]) => [Fate, Fate]> = {
  son: (_, { of }, better) => [{ text: of('He grows into it, for good.'), came: of('He grew into it, for good.'), missed: of('He would have grown into it, for good.'), nums: better },
    { text: of('He doubts, all next season.'), came: of('He doubts, all next season.'), missed: of('He would have doubted, all next season.'), nums: [{ name: 'Learns', from: '×1', to: '×½' }] }],
  betrayal: (_, { g, of }, better) => [
    g.said === 'yes' ? { text: '', came: 'A full house, all next season.', missed: 'The house would have been full next season.', nums: [crowd(ECHO)] } : g.said ? { text: '', came: of('He is one of us, for good.'), missed: of('He would have been one of us, for good.'), nums: better } : { text: 'It leaves one of these marks.', came: '', missed: 'It would have left one of these marks.', nums: [...better, crowd(ECHO)] },
    { text: 'The crowd does not forget it.', came: 'The crowd does not forget it.', missed: 'The crowd would not have forgotten it.', nums: [crowd(-ECHO)] }],
  underdog: () => [{ text: 'The city believes in you.', came: 'The city believes in you.', missed: 'The city would have believed in you.', nums: [crowd(ECHO)] }, { text: 'They were right about you.', came: 'They were right about you.', missed: 'They would have been right about you.', nums: [crowd(-ECHO)] }],
  snub: (_, { of }, better) => [{ text: of('He is what the vote denied, for good.'), came: of('He is what the vote denied, for good.'), missed: of('He would have been better, for good.'), nums: better },
    { text: of('He leaves us this winter.'), came: of('He leaves us this winter.'), missed: of('He would have left us this winter.'), nums: [{ name: of('Seasons he has left here'), to: 0 }] }],
  fix: () => [{ text: 'The city respects you.', came: 'The city respects you.', missed: 'The city would have respected you.', nums: [crowd(ECHO)] }, { text: 'The city saw everything.', came: 'The city saw everything.', missed: 'The city would have seen everything.', nums: [crowd(-ECHO)] }],
};
const fates = (s: Season): [Fate, Fate] => { const w = who(s); return FATES[w.g.plot](s, w, stakes(s).map((q) => ({ name: STAT[q.stat], from: q.from, to: q.to }))); };

/** How each one begins: the title, then the story. */
const OPENS: Record<Plot, (s: Season, w: Who) => [title: string, text: string]> = {
  son: (_, { n, of }) => [`THE CITY HAS CHOSEN ${n.toUpperCase()}`, of(`They paint his name on the bridges. Children wear his number. ${n} was born six streets from the arena, and this year the whole city plays through him.`)],
  betrayal: (_, { n, of, them }) => [`${them.toUpperCase()} WANT ${n.toUpperCase()}`, of(`Their people were seen at his door last night. ${n} says it was nothing. The money is already on their table, and everybody in the locker room knows it.`)],
  underdog: () => ['THEY HAVE YOU DEAD LAST', 'Six papers, one forecast: your club at the bottom. Somebody pinned them all in the locker room. Nobody has taken them down.'],
  snub: (_, { g, n, of, them }) => [`THE VOTE FORGOT ${n.toUpperCase()}`, of(`${g.rival} of ${them} went home with the Chrome Sphere. ${n} watched it from the last row. He has not said a word about it, and everybody has noticed.`)],
  fix: () => ['SOMEBODY UPSTAIRS IS WATCHING', 'Somebody from the league sits in the same seat every night, and never takes a note. They know what is in your file up there. They would like to be your friend.'],
};
/** How it begins. It warns of a turn, and says neither when nor what. */
export function begins(s: Season): Frame {
  const w = who(s), [title, text] = OPENS[w.g.plot](s, w), [well, badly] = fates(s);
  return { moment: 0, title, line: 'The story of your season.', pill: `SEASON ${yearOf(s)}`, text, steps: ['Today', 'One morning', 'On the floor'], lead: 'One morning this story will turn, and it will want an answer from you.',
    cards: [{ head: 'IF IT ENDS WELL', text: well.text, is: 'well', nums: well.nums }, { head: 'IF IT ENDS BADLY', text: badly.text, is: 'badly', nums: badly.nums }] };
}

/** The morning it turns: what is new, how long is left, what has to be done on the floor, and the two answers with their price. */
const TURNS: Record<Plot, (s: Season, w: Who) => Pick<Frame, 'title' | 'line' | 'text' | 'lead' | 'cards'> & { last: string }> = {
  son: (s, { n, of }) => {
    const p = crew(s, ours(s)).find((q) => q.name === n)!, left = DAYS - s.day, need = (count: number, matches: number): Num[] => [{ name: 'Goals or men on the crane', to: count }, { name: of('Matches left to him'), to: matches }];
    return { title: `${n.toUpperCase()} CANNOT SLEEP`, line: `${p.role}, ${ageOf(s, n)}. The whole city is on ${of('his')} back.`, text: of('He has not eaten since yesterday. “They shout my name in the street, and I look behind me.” The papers want him on the floor tonight. He will do what you say.'),
      last: `${left} matches left`, lead: of('Before your season ends, he must answer the city: goals, or men on the crane. A final counts.'),
      cards: [{ head: of('PROTECT HIM'), text: 'Fewer nights, a lower bar.', word: 'yes', nums: need(SON.need.yes, left - SON.rest), cost: of(`He misses ${SON.rest} matches, whoever you play.`) }, { head: of('LET HIM FACE THEM'), text: 'Every night, a higher bar.', word: 'no', nums: need(SON.need.no, left), cost: `Crowd Hype ${sign(SON.boo)} today.` }] };
  },
  betrayal: (s, { g, n, of, them, on }) => {
    const p = crew(s, ours(s)).find((q) => q.name === n)!, price = courted(s, p.number, g.foe!)?.price ?? 0;
    return { title: `${n.toUpperCase()} ASKS TO LEAVE`, line: `${p.role}, ${ageOf(s, n)}. ${them} are waiting for your call.`, text: of('He came in early and closed the door. “They want me, and I want to go. Sell me, or tell me why I should stay.” His bag is already packed.'), last: `Day ${on}: ${them}`, lead: `You meet ${them} for the last time on day ${on}. Whatever you answer, beat them.`,
      cards: [{ head: of('SELL HIM TO THEM'), text: 'The price of any other sale.', word: 'yes', nums: [{ name: 'Credits today', to: sign(price) }, { name: 'Crowd next season, if you win', to: sign(ECHO) }], cost: of('He plays that match for them.') }, { head: of('HOLD HIM HERE'), text: of('He stays, and he is angry.'), word: 'no', nums: stakes(s).map((q) => ({ name: `${STAT[q.stat]}, if you win`, from: q.from, to: q.to })), cost: `Team Chemistry ${sign(-BETRAYAL.bond)} until that match.` }] };
  },
  underdog: (s) => {
    const men = Object.values(s.men[ours(s)]), spent = Math.round(men.reduce((n, p) => n + p.energy, 0) / men.length), hype = hypeOf(s, ours(s)), left = DAYS - s.day, place = NTH[tableAt(s)];
    return { title: 'YOUR MEN ARE EMPTY', line: `You are ${place} today.`, text: 'They have run for a month on pride alone. The doctor wants them in bed. The city wants them on the floor, and it has started to sing.', last: `${left} matches left`, lead: `Finish ${NTH[UNDERDOG.place - 1]} or better, and the papers eat their forecast.`,
      cards: [{ head: 'LET THEM REST', text: 'Everybody gets their breath back.', word: 'yes', nums: [{ name: 'Energy of your twelve', from: spent, to: UNDERDOG.energy }], cost: `Crowd Hype ${sign(-UNDERDOG.crowd)} today.` }, { head: 'RIDE THE WAVE', text: 'The city sings, and you play on.', word: 'no', nums: [{ name: 'Crowd Hype today', from: hype, to: clamp(hype + UNDERDOG.crowd) }], cost: `Your twelve stay at ${spent} energy.` }] };
  },
  snub: (s, { g, n, of, them, on }) => {
    const p = crew(s, ours(s)).find((q) => q.name === n)!;
    return { title: `${n.toUpperCase()} WANTS ${g.rival!.toUpperCase()}`, line: `${p.role}, ${ageOf(s, n)}. ${of('He')} has circled day ${on}.`, text: of(`He put the vote on your desk, with one name underlined. “Give me every night until then, and I will show them who they forgot.”`), last: `Day ${on}: ${them}`, lead: of(`On day ${on} he meets ${g.rival} for the last time. He must leave with the better mark.`),
      cards: [{ head: of('PLAY FOR HIS REVENGE'), text: 'The nine is built around one name.', word: 'yes', nums: [{ name: of('Matches he must start'), to: on - s.day }], cost: of('You cannot rest him, even tired.') }, { head: of('TELL HIM TO WAIT'), text: 'You choose your nine as you like.', word: 'no', nums: [{ name: 'Team Chemistry', to: sign(-SNUB.bond) }], cost: 'Until that match is played.' }] };
  },
  fix: (s) => {
    const foe = said(foeOf(s)), seen = s.under?.scrutiny ?? 0;
    return { title: 'THE LEAGUE MAKES AN OFFER', line: `Tonight, against ${foe}.`, text: '“The league would like you to win tonight. Things can be arranged: a long trip for them, a warm house for you. Or the other way round. It is up to you.”', last: `Tonight: ${foe}`, lead: `Win tonight against ${foe}. The rules of the match do not change, whatever you answer.`,
      cards: [{ head: 'TAKE THE DEAL', text: 'The evening leans your way.', word: 'yes', nums: [{ name: 'Their energy tonight', to: sign(-FIX.energy) }, { name: 'Your crowd, and not theirs', to: sign(FIX.crowd) }], cost: `Scrutiny ${seen} › ${Math.min(SCRUTINY.most, seen + FIX.watch)}.` }, { head: 'REFUSE THE DEAL', text: 'The evening leans against you.', word: 'no', nums: [{ name: 'Your energy tonight', to: sign(-FIX.energy) }, { name: 'Your crowd, and not theirs', to: sign(-FIX.crowd) }], cost: `Scrutiny stays at ${seen}.` }] };
  },
};
const tableAt = (s: Season): number => table(s).findIndex((r) => r.club === ours(s));
/** The morning it turns. */
export function turns(s: Season): Frame { const w = who(s), { last, ...f } = TURNS[w.g.plot](s, w); return { moment: 1, pill: 'DECISION REQUIRED', steps: ['Day 1', 'Today', last], ...f }; }

/** What I answered, under the second moment. */
const SAID: Record<Plot, (w: Who) => [yes: string, no: string]> = { son: ({ of }) => [of('you protected him'), of('you let him face them')], betrayal: ({ of }) => [of('you sold him'), of('you held him here')], underdog: () => ['you let them rest', 'you rode the wave'], snub: ({ of }) => [of('you played for him'), of('you told him to wait')], fix: () => ['you took the deal', 'you refused'] };
/** The last page: the title and the story of each end, what was counted, and the sentence that matters. */
const CLOSES: Record<Plot, (s: Season, w: Who) => Record<'won' | 'lost', [title: string, text: string, lead: string]> & { count: string }> = {
  son: (s, { n, of }) => { const t = tally(s) ?? [0, 0], count = `${t[0]} of ${t[1]}`; return { count, won: [`${n.toUpperCase()} ANSWERED THE CITY`, of('He could not sleep, and he played. His name stays on the bridges.'), of('He did it on the floor, in front of everybody.')], lost: [`${n.toUpperCase()} NEVER ANSWERED`, of('They have painted over his name. Nobody shouts it in the street any more.'), `${t[0] ? `Only ${count}` : 'Not one goal, not one man on the crane'}, and the season is over.`] }; },
  betrayal: (_, { g, n, of, them }) => ({ count: them, won: [`${them.toUpperCase()} GO HOME WITH NOTHING`, g.said === 'yes' ? of(`${n} walked off in their colours, and did not look up.`) : of(`${n} shook your hand before he took his helmet off. The bag is unpacked.`), `You beat ${them} when it counted.`], lost: [`${them.toUpperCase()} HAD THE LAST WORD`, g.said === 'yes' ? of(`${n} wore their colours tonight. The city knows who sold him.`) : of('You held him for this match, and this match is lost.'), `You did not beat ${them} when it counted.`] }),
  underdog: (s) => { const place = NTH[tableAt(s)]; return { count: place, won: ['THE PAPERS WERE WRONG', 'Somebody took the six forecasts down, and framed them.', `You finish ${place}. Nobody had written that.`], lost: ['THE PAPERS WERE RIGHT', 'The six forecasts are still on the wall. Nobody looks at them.', `You finish ${place}. ${NTH[UNDERDOG.place - 1]} was the line.`] }; },
  snub: (s, { g, n, of }) => { const [his, theirs] = duel(s, g) ?? [], v = (m?: number) => m?.toFixed(1) ?? 'none'; return { count: `${v(his)} to ${v(theirs)}`, won: [`${n.toUpperCase()} HAD THE DUEL`, of('He picked up the ball at the end, and kept it. That will do for a trophy.'), `A mark of ${v(his)}, against ${v(theirs)} for ${g.rival}.`], lost: [`${g.rival!.toUpperCase()} HAD THE DUEL`, of('He emptied his locker the same evening. He will finish the season, and that is all.'), his === undefined ? of('He was not on the floor long enough to be marked.') : `A mark of ${v(his)}, against ${v(theirs)} for ${g.rival}.`] }; },
  fix: (s, { g }) => { const r = s.results.find((q) => q.day === g.day && q.clubs.includes(ours(s))), at = r?.clubs[0] === ours(s) ? 0 : 1, count = r ? `${r.score[at]}-${r.score[1 - at]}` : ''; return { count, won: ['YOU WON THAT EVENING', g.said === 'yes' ? 'The seat was empty at the end. They had seen enough.' : 'The seat was empty before the end. Nobody has sat in it since.', `${count}, and the city was there.`], lost: ['YOU LOST THAT EVENING', g.said === 'yes' ? 'Everything was arranged, and it was not enough.' : 'Somebody stayed in that seat to the end, and waved at you.', `${count}, and the city was there.`] }; },
};
/** How it ended. The end that came is lit, the other one is not. */
export function ends(s: Season): Frame {
  const w = who(s), { g, n, of } = w, is = g.end!, [well, badly] = fates(s), won = is === 'won', lost = is === 'lost', told = is === 'void' ? undefined : CLOSES[g.plot](s, w), [title, text, lead] = told ? told[won ? 'won' : 'lost'] : ['THE STORY STOPS HERE', g.plot === 'son' ? of(`The city waited for ${n}. It will find somebody else to wait for.`) : 'Something else came first, and nobody will know how it would have ended.', 'There is nobody left to finish it. It leaves nothing behind.'];
  return { moment: 2, is, title, line: 'The story of your season is over.', pill: `SEASON ${yearOf(s)}`, text, lead, steps: ['Day 1', g.said ? `Day ${g.day! + 1}: ${SAID[g.plot](w)[g.said === 'yes' ? 0 : 1]}` : 'It never did', `Day ${g.closed! + 1}${told ? `: ${told.count}` : ''}`],
    cards: [{ is: 'well', nums: well.nums, off: !won, head: won ? 'IT ENDS WELL' : 'IF IT HAD ENDED WELL', text: won ? well.came : well.missed }, { is: 'badly', nums: badly.nums, off: !lost, head: lost ? 'IT ENDS BADLY' : 'IF IT HAD ENDED BADLY', text: lost ? badly.came : badly.missed }] };
}
/** Where it stands, in a few words under the table. */
export function soFar(g: Saga, t?: [done: number, need: number], on?: number): string {
  if (g.end) { const v = g.end === 'void' ? 'cut short' : WENT[g.plot][g.end === 'won' ? 0 : 1]; return v[0].toUpperCase() + v.slice(1); } if (!g.said) return 'Waiting for its turn';
  return g.plot === 'son' && t ? `${Math.min(...t)} of ${t[1]} goals or men on the crane` : g.plot === 'underdog' && t ? `${NTH[t[0] - 1]} today, ${NTH[t[1] - 1]} or better wanted` : g.foe !== undefined && on !== undefined ? `${g.plot === 'snub' ? `the duel with ${g.rival}` : `beat ${said(g.foe)}`} on day ${on + 1}` : 'Win tonight';
}
/** One line on his card. */
export const recall = (g: Saga): string => `${TITLE[g.plot]}, ${FOUNDED + g.year}: ${WENT[g.plot][g.end === 'won' ? 0 : 1]}`;
/** One line of the honours. */
export const engraved = (e: Ended): string => `${TITLE[e.plot]}${e.name ? `, ${e.name}` : ''}: ${e.end === 'won' ? 'won' : 'lost'}`;

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
/** Whoever stands against us: the man the vote chose, or the logo of the club that came. */
function across(s: Season, g: Saga): HTMLElement[] {
  if (g.foe === undefined) return []; const box = el('div', '', 'saga-foe'), p = g.rival ? everybody(s, g.foe, ours(s)).find((q) => q.name === g.rival) : undefined; box.dataset.club = String(g.foe);
  if (p && pictured(p, g.foe)) { const img = document.createElement('img'); img.src = face(p.name!, g.foe, s); img.alt = ''; box.append(img); } else { const i = el('i'); i.setAttribute('aria-hidden', 'true'); box.append(i); } box.append(el('b', g.rival ?? CLUBS[g.foe].short)); return [box];
}
/** The desk of the league. Nobody sits at it: only what it has on me. */
function office(s: Season): HTMLElement { const box = el('div', '', 'saga-league'); box.append(el('b', 'THE LEAGUE'), el('span', 'Scrutiny'), el('strong', String(s.under?.scrutiny ?? 0))); return box; }
/** The page (sagas.css): him under the lamp, the three moments, the sentence that matters, and two cards of figures. `make`: the button of an answer, on the morning it turns. */
export function sagaPage(s: Season, f: Frame, make: (w: 'yes' | 'no') => HTMLElement): { root: HTMLElement; light(w: 'yes' | 'no'): void } {
  const me = ours(s), { g, n } = who(s), man = crew(s, me).find((p) => p.name === n) ?? everybody(s, me).find((p) => p.name === n), root = el('section', '', 'big-story'), lamp = el('div', '', 'saga-man'), talk = el('div', '', 'saga-talk'), steps = el('ol', '', 'saga-steps'), pair = el('div', '', 'saga-pair'), lead = el('p', f.lead, 'saga-lead');
  root.dataset.club = String(me); if (f.is) root.dataset.is = f.is; const logo = el('i', '', 'saga-logo'); logo.setAttribute('aria-hidden', 'true'); lamp.append(g.plot === 'fix' ? office(s) : man && pictured(man, me) ? painting(s, me, man) : logo, ...across(s, g));
  if (man) { const id = el('div', '', 'saga-id'); id.append(el('b', n), el('span', `${man.role}, ${ageOf(s, n)}`)); lamp.append(id); }
  ['It begins', 'It turns', 'It ends'].forEach((t, i) => { const li = el('li', t, i < f.moment ? 'past' : i === f.moment ? 'now' : ''); if (i === f.moment) li.setAttribute('aria-current', 'step'); li.append(el('small', f.steps[i])); steps.append(li); });
  const cards = f.cards.map((c) => {
    const b = c.word ? make(c.word) : el('section', '', `saga-card fate${c.off ? ' off' : ''}`), nums = el('span', '', 'saga-nums'); if (c.is) b.dataset.is = c.is;
    for (const q of c.nums) { const l = el('span', q.name), v = el('b', q.from === undefined ? '' : `${q.from} › `); v.append(el('i', String(q.to))); l.append(v); nums.append(l); }
    b.append(el('b', c.head, 'saga-head'), el('span', c.text, 'saga-says'), nums, ...(c.cost ? [el('span', c.cost, 'saga-cost')] : [])); return b;
  });
  talk.append(el('em', NAME[sagaOf(s)!.plot]), el('p', f.text), lead); pair.append(...cards); root.append(lamp, steps, talk, pair);
  return { root, light: (w) => cards.forEach((b, i) => b.setAttribute('aria-pressed', String(f.cards[i].word === w))) };
}
