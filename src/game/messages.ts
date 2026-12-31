import { CLUBS, MISS, calendar, foeOf, leaders, ours, side, states, table, today, type Club, type Result, type Season } from '../core/season';
import { PRICE, crew, everybody, isOpen, numbered } from '../core/purse';
import type { Member } from '../core/squads';
import { airOf } from '../core/air';
import { LINE } from '../core/story';
import { goalOf, met, sad, SAD } from '../core/goals';
import { resting } from '../core/sagas';
import { heroOf } from '../core/sequels';
import { sequelEnd } from './sequels';
import { harvest, ready } from '../core/growth';
import { lastSeen } from '../core/rival-plan';
import { awaited } from '../core/scars';
import { LAW, banned, believed, heel } from '../core/underworld';
import { checks, wares } from './choices';
import { ending } from './stories';
import { painting } from './poster';
import { wish } from './roster';
import { face } from './versus';

/** MESSAGES: what waits this morning and what has moved since the last match, one in large and the others beside it, over the ten days of the season. Everything is worked out from the season as it is: nothing is kept. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const list = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0] ?? '');
const some = (l: string[], most = 3) => (l.length > most ? `${l.slice(0, most).join(', ')} and ${l.length - most} more` : list(l));
const up = (t: string) => t.charAt(0).toUpperCase() + t.slice(1), said = (c: Club) => up(CLUBS[c].short.toLowerCase()), many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
const RANKS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'], PLACE = { knee: 'a bad knee', shoulder: 'a bad shoulder', ribs: 'bad ribs' };

export const PARTS = ['To do', 'Tonight', 'Our club', 'The league'] as const;
/** The page that settles it. */
export type To = 'terminal' | 'market' | 'locker' | 'scout' | 'tactics' | 'table';
export const GO: Record<To, string> = { terminal: 'TERMINAL', market: 'MARKET', locker: 'LOCKER', scout: 'SCOUT', tactics: 'GAME PLAN', table: 'TABLE' };
/** More than this is a list nobody reads. */
export const MOST = 6;
/** What stays when there are more, the first of them first: what asks for a gesture, then what weighs the most. */
const RANK = ['terminal', 'heal', 'sale', 'scar', 'hurt', 'goal', 'tale', 'believed', 'sad', 'rivalry', 'gate', 'down', 'star', 'risen', 'grudge', 'points', 'mood', 'run', 'back', 'ended', 'idol', 'upset', 'top', 'marked', 'word', 'enemy', 'spent'] as const;
export type Kind = (typeof RANK)[number];
/** The league gives one piece of news a morning, the strongest. */
const NEWS: Kind[] = ['ended', 'idol', 'upset', 'top', 'marked'];
export interface Shown { club: Club; man: Member; price?: number }
/** `men`: whom it is about, the first of them in large when he is alone. `club`: whose crest stands there when there is nobody. */
export interface Message { kind: Kind; part: 0 | 1 | 2 | 3; head: string; text: string; club: Club; men: Shown[]; to?: To }

/** Everything there is to say this morning, before anything is left out. For a morning with a match of mine. */
export function everything(s: Season): Message[] {
  const me = ours(s), foe = foeOf(s), last = s.day - 1, year = s.year ?? 0, l: Message[] = [], st = states(s, me), all = crew(s, me), nine = side(s, me, s.nine).members, evening = s.results.filter((r) => r.day === last), own = evening.find((r) => r.clubs.includes(me)), was: Season = { ...s, results: s.results.filter((r) => r.day < last) };
  const add = (kind: Kind, part: Message['part'], head: string, text: string, men: Shown[] = [], to?: To, club: Club = men[0]?.club ?? me) => { l.push({ kind, part, head, text, men, club, ...(to && { to }) }); };
  const show = (club: Club, m: Member | undefined): Shown[] => (m ? [{ club, man: numbered(s, club, m) }] : []), by = (club: Club, n: number) => show(club, everybody(s, club).find((p) => p.number === n)), called = (club: Club, name: string) => show(club, everybody(s, club).find((p) => p.name === name)), of = (r: Result) => r.clubs.indexOf(me) as 0 | 1;
  const played = s.results.filter((r) => r.clubs.includes(me)).sort((a, b) => a.day - b.day), told = new Set<string>();

  // TO DO: each of these waits for a gesture.
  if (s.under?.fresh) add('terminal', 0, 'The terminal', 'One message. Nobody signed it.', [], 'terminal');
  if (isOpen(s)) { const w = wares(s); add('sale', 0, 'Transfers open', w.length ? `${many(w.length, 'player', 'players')} for sale before this match.` : 'You can buy and sell before this match.', w.map((q) => ({ club: q.club ?? me, man: q.man, price: q.price })), 'market', me); }
  const waits = checks(s, me, nine.map((p) => p.number)), heal = waits.flatMap((q) => (q.kind === 'heal' && !q.no ? [q.man] : [])), blows = own ? own.hurt.filter((h) => own.clubs[h.team] === me && all.some((p) => p.number === h.man.number)) : [];
  heal.forEach((p) => told.add(p.name!));
  if (heal.length) { const p = heal[0], blow = blows.find((h) => h.man.number === p.number); add('heal', 0, heal.length > 1 ? `${heal.length} players can be healed` : `${p.name} can be healed`, `${heal.length > 1 ? `${list(heal.map((q) => q.name!))}. ` : blow ? `Hurt by ${blow.by.name} yesterday. ` : ''}${PRICE.heal} credits ${heal.length > 1 ? 'each' : 'at the clinic'}, and back tonight.`, heal.flatMap((q) => show(me, q)), 'locker'); }
  const worn = nine.filter((p) => (st[p.number] === 'light' || st[p.number] === 'forced') && !banned(s, me, p.name) && !resting(s, me, p.name));
  if (worn.length) add('hurt', 0, worn.length > 1 ? `${worn.length} play hurt` : `${worn[0].name} plays hurt`, `${worn.length > 1 ? `${list(worn.map((p) => p.name!))}. ` : ''}Twice the risk of a scar.`, worn.flatMap((p) => show(me, p)), 'locker');
  const due = waits.find((q) => q.kind === 'points');
  if (due?.kind === 'points') { const got = harvest(s), who = all.map((p) => ({ p, n: ready(s, p, got) })).filter((q) => q.n > 0).sort((a, b) => b.n - a.n).map((q) => q.p); add('points', 0, `${many(due.points, 'point', 'points')} to place`, `${some(who.map((p) => p.name!))} can get better.`, show(me, who[0]), 'locker'); }

  // TONIGHT: the club I am about to meet.
  const theirs = side(s, foe).members, star = crew(s, foe).find((p) => p.star), air = airOf(s, today(s).find((q) => q.includes(me))!), out = (p: Member) => !theirs.some((q) => q.number === p.number);
  if (air.heat > LINE) add('rivalry', 1, 'Rivalry Night', `Heat ${air.heat} between you and ${said(foe)}. Blows hurt more, on both sides.`, show(foe, star), 'scout', foe);
  const blow = played.filter((r) => r.clubs.includes(foe)).reverse().flatMap((r) => r.hurt.filter((h) => r.clubs[h.team] === me && theirs.some((p) => p.number === h.by.number))).sort((a, b) => Number(b.grave) - Number(a.grave))[0];
  if (blow) add('grudge', 1, `${blow.by.name} hurt ${blow.man.name}`, `The last time you met. ${blow.by.name} starts tonight.`, by(foe, blow.by.number), 'scout', foe);
  if (star && states(s, foe)[star.number] !== 'fit') add('star', 1, `${star.name} ${out(star) ? 'is out' : 'plays hurt'}`, `${said(foe)} ${out(star) ? 'play without their best player tonight.' : 'send out their best player all the same.'}`, show(foe, star), 'scout');
  const { mood } = lastSeen(s, foe); if (mood) add('mood', 1, `${said(foe)} may ${mood === 'trouble' ? 'press' : 'stop pressing'}`, mood === 'trouble' ? 'Two defeats in a row. Tempo beats a press.' : 'Pressing failed them twice.', [], 'tactics', foe);
  const bought = s.buys.flatMap((b) => (b.club === foe && b.day === s.day && b.deal !== 'sale' ? [b] : []));
  if (bought.length) { const name = (n: number) => everybody(s, foe).find((p) => p.number === n)?.name ?? `number ${n}`; add('spent', 1, `${said(foe)} spent ${bought.reduce((n, b) => n + PRICE[b.deal], 0).toLocaleString('en-US')}`, `${up(list(bought.map((b) => ({ heal: `${name(b.number)} healed`, fit: `an implant for ${name(b.number)}`, second: `a second implant for ${name(b.number)}`, sign: `${name(b.number)} signed`, transfer: `${name(b.number)} signed` })[b.deal])))}.`, by(foe, bought[bought.length - 1].number), 'scout', foe); }

  // OUR CLUB: what the last match and the league have done to it.
  const scars = (s.scars ?? []).filter((q) => q.year === year && q.day === last);
  for (const q of scars.filter((v) => v.club === me)) { told.add(q.name); add('scar', 2, `${q.name} ${q.ended ? 'will not play again' : 'is marked for good'}`, q.ended ? `${q.by} of ${said(q.foe)} ended it.` : `${up(PLACE[q.place])}, by ${q.by} of ${said(q.foe)}.`, called(me, q.name), 'locker'); }
  const down = blows.filter((h) => !told.has(h.man.name) && !worn.some((p) => p.number === h.man.number) && st[h.man.number] !== 'fit').sort((a, b) => Number(b.grave) - Number(a.grave));
  if (down.length) { const h = down[0]; add('down', 2, down.length > 1 ? `${down.length} players down` : `${h.man.name} is down`, down.length > 1 ? `${list(down.map((q) => q.man.name))}, hurt yesterday.` : `Hurt by ${h.by.name} yesterday. ${many(s.men[me][h.man.number].miss, 'match', 'matches')} to miss.`, down.flatMap((q) => by(me, q.man.number)), 'locker'); }
  const risen = nine.filter((p) => awaited(s, me, p.name!)); if (risen.length) add('risen', 2, 'Back with a scar', `${list(risen.map((p) => p.name!))}. The crowd will remember it.`, risen.flatMap((p) => show(me, p)), 'locker');
  const back = all.filter((p) => !risen.includes(p) && st[p.number] === 'fit' && home(s, me, p, played)); if (back.length) add('back', 2, back.length > 1 ? `${back.length} players are back` : `${back[0].name} is back`, `${back.length > 1 ? `${list(back.map((p) => p.name!))}. ` : ''}Fit to play tonight.`, back.flatMap((p) => show(me, p)), 'locker');
  for (const t of (s.tales ?? []).filter((q) => q.end && q.closed === last && q.year === year)) { const e = ending(t); add('tale', 2, `${e.title[0]}${e.title.slice(1).toLowerCase()}`, e.text, called(me, t.plot === 'heir' && t.said === 'yes' ? t.other! : t.name)); }
  for (const t of (s.sequels ?? []).filter((q) => (q.end === 'won' || q.end === 'lost') && q.closed === last && q.year === year)) { const e = sequelEnd(t); add('tale', 2, `${e.title[0]}${e.title.slice(1).toLowerCase()}`, e.text, called(me, heroOf(t))); }
  const goal = goalOf(s, me); if (goal && s.day && met(s, me, goal) && !met(was, me, goal)) add('goal', 2, 'Goal reached', `${wish(goal)}: done. The club pays in the winter.`, [], 'table');
  const signs = played.map((r) => Math.sign(r.score[of(r)] - r.score[1 - of(r)])).reverse(), stop = signs.findIndex((v) => v !== signs[0]), run = stop < 0 ? signs.length : stop; if (signs[0] && run === 3) add('run', 2, `Three ${signs[0] > 0 ? 'wins' : 'defeats'} in a row`, signs[0] > 0 ? 'Nobody has stopped you since.' : 'The crowd has noticed.', [], 'table');
  // Before the fourth match the table says little.
  const at = (q: Season) => table(q).findIndex((r) => r.club === me), now = at(s), top = now < 2; if (s.day > 3 && at(was) < 2 !== top) add('gate', 2, `You are ${top ? 'in' : 'out of'} the top two`, top ? 'The final is yours if it stays that way.' : `You are ${RANKS[now]}. Two clubs play the final.`, [], 'table');
  if (own?.said && own.said.tone !== 'Deflect') add('word', 2, `You ${own.said.kept ? 'kept' : 'broke'} your word`, own.said.promise ? `“${own.said.promise.replace(/\.$/, '')}”` : '');
  if (believed(s)) add('believed', 2, 'The league believed you', `Scrutiny ${LAW.calm}.`); if (heel(s, s.day)) add('enemy', 2, 'Everybody’s enemy', `Until the winter, a Rivalry Night brings ${LAW.night} more credits.`);
  if (!s.day && sad(s, me)) add('sad', 2, 'The papers: empty seats', `${s.aims!.missed[me]} goals missed in a row. The crowd stays home: Crowd Hype starts at ${SAD.hype}.`, [], 'table');

  // THE LEAGUE.
  for (const q of scars.filter((v) => v.club !== me)) add(q.ended ? 'ended' : 'marked', 3, `${q.name} ${q.ended ? 'will not play again' : 'is marked for good'}`, `${said(q.club)}. ${q.by} of ${said(q.foe)} did it.`, called(q.club, q.name), 'table', q.club);
  for (const r of evening) for (const h of r.hurt) { const c = r.clubs[h.team], p = c === me || c === foe ? undefined : crew(s, c).find((q) => q.star && q.number === h.man.number); if (p && states(s, c)[p.number] !== 'fit') add('idol', 3, `${p.name} is down`, `${said(c)} may have to play without their best player.`, show(c, p), 'table'); }
  if (s.day > 3) {
    const rows = table(was).map((r) => r.club); for (const r of evening) { if (r.clubs.includes(me) || r.score[0] === r.score[1]) continue; const w = r.score[0] > r.score[1] ? 0 : 1, [won, lost] = [r.clubs[w], r.clubs[1 - w]], [a, b] = [rows.indexOf(won), rows.indexOf(lost)]; if (a - b >= 3) add('upset', 3, `${said(won)} beat ${said(lost)}`, `${r.score[w]}–${r.score[1 - w]}. They were ${RANKS[a]}, against the ${RANKS[b]}.`, [], 'table', won); }
    const [best] = leaders(s).scorers, [old] = leaders(was).scorers; if (best && old && best.man.name !== old.man.name) add('top', 3, `${best.man.name} leads the scorers`, `${best.count} goals, for ${said(best.club)}.`, by(best.club, best.man.number), 'table', best.club);
  }
  return l;
}
/** This is the first match he can play since he was hurt: he has missed what he had to, one match less when the clinic had him. */
function home(s: Season, me: Club, p: Member, played: Result[]): boolean {
  const i = played.map((r) => r.hurt.some((h) => r.clubs[h.team] === me && h.man.number === p.number)).lastIndexOf(true); if (i < 0 || i === played.length - 1) return false;
  const blow = played[i].hurt.find((h) => played[i].clubs[h.team] === me && h.man.number === p.number)!, cured = s.buys.some((b) => b.club === me && b.deal === 'heal' && b.number === p.number && b.day > played[i].day), since = played.slice(i + 1);
  return since.length === (blow.grave ? MISS.grave : MISS.light) - Number(cured) && !since.some((r) => r.marks && p.number in r.marks[r.clubs.indexOf(me) as 0 | 1]);
}
/** What the page shows: six at most, one of them about the league, in the order of the headings. */
export function messagesOf(s: Season): Message[] {
  const l = everything(s), rank = (m: Message) => RANK.indexOf(m.kind), news = l.filter((m) => m.part === 3).sort((a, b) => NEWS.indexOf(a.kind) - NEWS.indexOf(b.kind))[0];
  const kept = new Set(l.filter((m) => m.part !== 3 || m === news).sort((a, b) => rank(a) - rank(b)).slice(0, MOST)); return l.filter((m) => kept.has(m));
}

/** The moment that turned a match, and whose it was. */
export function momentOf(s: Season, r: Result): { man?: Shown; club: Club; head: string; text: string } {
  const me = ours(s), t = r.turn, foe = r.clubs[1 - r.clubs.indexOf(me)]; if (!t) return { club: foe, head: 'Nobody ever led', text: '' };
  const club = r.clubs[t.from], p = t.by === undefined ? undefined : everybody(s, club).find((q) => q.number === t.by), clock = `${Math.floor(t.left / 60)}:${String(t.left % 60).padStart(2, '0')}`;
  return { ...(p && { man: { club, man: numbered(s, club, p) } }), club, head: t.how === 'goal' ? (p ? `${p.name} scores` : 'A loose ball goes in') : t.how === 'injury' ? `${p?.name ?? 'A tackle'} puts a man on the crane` : `${said(club)} score off a pylon`, text: `${clock} left in ${['the first half', 'the second half', 'overtime'][t.half - 1]}: ${t.team < 0 ? 'all level' : `${said(r.clubs[t.team as 0 | 1])} in front for good`}.` };
}

/** `look` puts one message (`m0`) or one day (`d0`) in large, and says where it is settled. `first`: what the page opens on. */
export function messagesPage(s: Season, button: (text: string, go: () => void, cls?: string) => HTMLElement, press: (key: string) => void, l = messagesOf(s)): { root: HTMLElement; first: string; look(key: string): { key: string; to?: To } } {
  const me = ours(s), root = el('section', '', 'mail'), stage = el('article', '', 'ml-stage'), days = el('div', '', 'ml-days'), cards = el('div', '', 'ml-list'), dates = calendar(s), year = s.year ?? 0; root.dataset.calm = String(!l.length); stage.setAttribute('aria-live', 'polite');
  const pic = (q: Shown) => `url("${face(q.man.name!, q.club, s)}")`, crest = (c: Club, cls = '') => { const i = el('i', '', `ml-crest ${cls}`.trim()); i.dataset.club = String(c); return i; };
  const ofDay = (day: number) => s.results.find((r) => r.day === day && r.clubs.includes(me)), scarsOn = (day: number) => (s.scars ?? []).filter((q) => q.club === me && q.year === year && q.day === day), keys = new Set<string>();
  dates.forEach(({ day, foe, home: at, score }) => {
    if (!score) { const d = el('div', '', 'ml-day later'); d.append(crest(foe), el('small', `Day ${day + 1}`)); days.append(d); return; }
    const key = `d${day}`, b = button('', () => press(key), 'ml-day'), how = score[0] > score[1] ? 'win' : score[0] < score[1] ? 'loss' : 'draw', hurt = scarsOn(day); keys.add(key); b.dataset.key = key; b.dataset.is = how; b.setAttribute('aria-label', `Day ${day + 1}, ${how}, ${score[0]} to ${score[1]} ${at ? 'against' : 'at'} ${said(foe)}${hurt.length ? `, ${list(hurt.map((q) => q.name))} marked for good` : ''}`);
    b.append(crest(foe), el('b', `${score[0]}–${score[1]}`)); if (hurt.length) b.append(el('u')); days.append(b);
  });
  l.forEach((m, i) => {
    if (m.part !== l[i - 1]?.part) { const h = el('h3', PARTS[m.part]); h.dataset.part = String(m.part); cards.append(h); }
    const key = `m${i}`, b = button('', () => press(key), 'ml-card'), art = m.men.length ? el('i') : m.kind === 'terminal' ? el('i', '>_', 'ml-crt') : crest(m.club), says = el('span'); keys.add(key); if (m.men.length) art.style.backgroundImage = pic(m.men[0]);
    b.dataset.key = key; b.dataset.part = String(m.part); says.append(el('em', PARTS[m.part]), el('b', m.head)); b.append(art, says); b.setAttribute('aria-label', `${PARTS[m.part]}: ${m.head}. ${m.text}`); cards.append(b);
  });
  let shown = '';
  const play = (club: Club, man: Shown | undefined, words: HTMLElement, cls = '') => { stage.className = `ml-stage ${cls}`.trim(); stage.dataset.club = String(club); stage.replaceChildren(crest(club, 'ml-back'), man ? painting(s, man.club, man.man) : crest(club, 'ml-big'), words); };
  const look = (key: string): { key: string; to?: To } => {
    const to = keys.has(key) ? key : l.length ? 'm0' : s.day ? `d${s.day - 1}` : '', m = to.startsWith('m') ? l[Number(to.slice(1))] : undefined, answer = { key: to, ...(m?.to && { to: m.to }) }; if (shown && shown === to) return answer; shown = to || 'none';
    const words = el('div', '', 'ml-words'); delete stage.dataset.part;
    if (m) {
      stage.dataset.part = String(m.part); words.append(el('em', PARTS[m.part]), el('h3', m.kind === 'terminal' ? '1 message' : m.head), el('p', m.kind === 'terminal' ? 'Nobody signed it.' : m.text));
      if (m.kind === 'terminal') { stage.className = 'ml-stage ml-red'; stage.replaceChildren(words); }
      else if (m.men.length > 1) {
        const row = el('div', '', 'ml-row'); row.dataset.n = String(Math.min(m.men.length, 6)); m.men.slice(0, 6).forEach((q, i) => { const w = el('div', '', 'ml-man'), at = el('div'); w.dataset.club = String(q.club); w.style.backgroundImage = pic(q); w.style.setProperty('--i', String(i)); at.append(el('b', q.man.name)); if (q.price) at.append(el('span', q.man.role), el('strong', q.price.toLocaleString('en-US'))); w.append(at); row.append(w); });
        stage.className = 'ml-stage ml-many'; stage.replaceChildren(words, row);
      } else play(m.club, m.men[0], words);
    } else if (to) {
      const d = dates[Number(to.slice(1))], r = ofDay(d.day)!, k = momentOf(s, r), [a, b] = d.score!, score = el('div', '', 'ml-score'), how = a > b ? 'win' : a < b ? 'loss' : 'draw', tag = el('u', how); tag.dataset.is = how; score.append(`${a}`, el('span', '–'), `${b}`, tag);
      words.append(el('small', `Day ${d.day + 1}, ${d.home ? 'at home against' : 'away to'} ${said(d.foe)}`), score, el('h3', k.head)); if (k.text) words.append(el('p', k.text));
      const scars = scarsOn(d.day); if (scars.length) words.append(el('p', `${list(scars.map((q) => q.name))} ${scars.some((q) => q.ended) ? 'never came back from it' : `${scars.length > 1 ? 'were' : 'was'} marked for good`}.`, 'ml-scar'));
      play(k.club, k.man, words);
    } else { const c = foeOf(s); words.append(el('small', 'Nothing waits for you'), el('h3', `${said(c)} tonight`), el('p', dates[s.day]?.home ? 'At home.' : 'Away.')); play(c, undefined, words); }
    root.querySelectorAll<HTMLElement>('[data-key]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === to))); return answer;
  };
  root.append(stage, days, cards); return { root, first: l.length ? 'm0' : s.day ? `d${s.day - 1}` : '', look };
}
