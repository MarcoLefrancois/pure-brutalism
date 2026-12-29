import { CLUBS, bout, foeOf, ours, side, states, type Club, type Season } from '../core/season';
import { PRICE, crew, everybody } from '../core/purse';
import { PLAYABLE } from '../core/invited';
import { WANTED, type Attributes, type Member } from '../core/squads';
import { crowned } from '../core/awards';
import { hunter } from '../core/underworld';
import { deeds } from '../core/years';
import { about } from '../core/women';
import { painting } from './poster';
import { PLAYS, STATS, STRENGTHS, face } from './versus';

/** SCOUT: their nine on the floor, each where he stands in the match, the one I look at in large, and four things to remember. */

const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const many = (n: number, one: string, more: string) => `${n} ${n === 1 ? one : more}`;
const list = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0] ?? '');
/** Below this, a man starts the match without having recovered. */
export const FRESH = 75;

/** Where each of the nine is drawn, in hundredths: how far from my goal, then across the floor. They are the posts of the match. A man whose face would cover another moves up or back, as little as he can: the wings are placed first, so that a wall or a line keeps its ends. */
export function spots(c: Club): [number, number][] {
  const posts = PLAYABLE[c].style!.posts!, xs = posts.map((p) => p[0]), low = Math.min(...xs), wide = Math.max(...xs) - low, half = Math.max(...posts.map((p) => Math.abs(p[1])));
  const l: [number, number][] = [[93, 50], ...posts.map(([x, y]): [number, number] => [76 - ((x - low) / wide) * 62, 50 + (y / half) * 36])], put = [l[0]], free = (x: number, y: number) => x >= 10 && x <= 78 && put.every((q) => Math.abs(q[0] - x) >= 14 || Math.abs(q[1] - y) >= 18);
  for (const p of l.slice(1).sort((a, b) => Math.abs(b[1] - 50) - Math.abs(a[1] - 50))) { const own = p[0]; p[0] = [own, ...put.flatMap((q) => [q[0] - 14.5, q[0] + 14.5])].filter((x) => free(x, p[1])).sort((a, b) => Math.abs(a - own) - Math.abs(b - own))[0] ?? own; put.push(p); }
  return l;
}

export interface Known { man: Member; goals: number; crane: number }
/** Their nine of the day, and what each has done since the season began. */
export function nineOf(s: Season): Known[] { const c = foeOf(s), did = deeds(s); return side(s, c).members.map((man) => ({ man, goals: did[man.name!]?.[1] ?? 0, crane: did[man.name!]?.[2] ?? 0 })); }
/** The one to watch: what he has done, then the star. */
export const threat = (l: Known[]): Known => [...l].sort((a, b) => b.goals + b.crane - a.goals - a.crane || Number(!!b.man.star) - Number(!!a.man.star))[0];

/** What is new about him, or worth knowing before he walks out. `now`: it happened this morning, or it is about this match. */
export function newsOf(s: Season, p: Member): { text: string; now: boolean }[] {
  const c = foeOf(s), me = ours(s), l: { text: string; now: boolean }[] = [], add = (text: string, now = false) => { l.push({ text, now }); }, at = (n: number) => everybody(s, me).find((q) => q.number === n)?.name;
  const own = s.buys.filter((b) => b.club === c && b.deal !== 'sale' && b.number === p.number), today = (deal: string) => own.some((b) => b.deal === deal && b.day === s.day), sale = s.buys.find((b) => b.deal === 'sale' && b.to === c && b.day >= 0 && at(b.out) === p.name), gone = WANTED[c - 1];
  if (p.implant) add(`${p.implant}${p.legacy ? `, from ${p.legacy[p.legacy.length - 1]}` : ''}${today('fit') ? ', new today' : ''}`, today('fit')); if (p.second) add(`${p.second}${today('second') ? ', new today' : ''}`, today('second'));
  if (today('sign')) add('Signed today', true); else if (own.some((b) => b.deal === 'sign' && b.day >= 0)) add('Signed this season');
  if (sale) add(sale.day === s.day ? 'Came from you today' : 'Came from you', sale.day === s.day); if (today('heal')) add('Healed today', true);
  if (gone && p.name === gone.boy.name && s.buys.some((b) => b.deal === 'transfer' && b.number === 20 + c)) add(`Took the place of ${gone.man.name}, now yours`);
  if (s.under?.bounty === p.name) { const mine = paid(s); add(mine ? `Bounty: ${mine} is after ${about(p.name, 'him')}` : 'Bounty', true); }
  if (crowned(s)?.name === p.name) add(hunted(s) ? 'Chrome Sphere: marked man' : 'Chrome Sphere', hunted(s));
  return l;
}
const hunted = (s: Season) => bout(s, 0).grudge?.on !== undefined;
/** Who of mine has been paid to carry him off. */
const paid = (s: Season) => { const me = ours(s); return hunter(side(s, me, s.nine).members)?.name; };

export interface Read { key: 'threat' | 'way' | 'force' | 'last'; head: string; who: string; text: string }
/** Four things to remember. Each is a fact of the season, never a guess. */
export function reads(s: Season, l = nineOf(s)): Read[] {
  const c = foeOf(s), me = ours(s), top = threat(l), tired = l.filter((q) => q.man.energy! < FRESH), hurt = l.filter((q) => q.man.hurt), mine = side(s, me, s.nine).members, names = (k: Known[]) => list(k.map((q) => q.man.name!));
  const did = [top.goals ? many(top.goals, 'goal', 'goals') : '', top.crane ? `${many(top.crane, 'man', 'men')} sent to the crane` : ''].filter(Boolean).join(', '), king = crowned(s)?.name, prey = king && hunted(s) && mine.some((p) => p.name === king) ? ` They are after ${king} and ${about(king, 'his')} Chrome Sphere.` : '';
  const mean = (k: Member[], q: keyof Attributes) => Math.round(k.slice(1).reduce((n, p) => n + p.attr[q], 0) / (k.length - 1)), gap = STATS.map(([q, name]) => ({ name, ours: mean(mine, q), theirs: mean(l.map((v) => v.man), q) })).sort((a, b) => b.ours - b.theirs - a.ours + a.theirs)[0];
  const weak = [tired.length ? `${tired.length > 1 ? 'have' : 'has'} not recovered: ${list([...new Set(tired.map((q) => String(q.man.energy)))])} energy.` : '', hurt.length ? `${tired.length ? `${names(hurt)} ` : ''}${hurt.length > 1 ? 'play' : 'plays'} hurt.` : ''].filter(Boolean).join(' ');
  const met = [...s.results].reverse().find((r) => r.clubs.includes(me) && r.clubs.includes(c)), i = met?.clubs.indexOf(me) as 0 | 1, st = states(s, c), in9 = new Set(l.map((q) => q.man.number)), away = crew(s, c).filter((p) => !in9.has(p.number) && st[p.number] !== 'fit').map((p) => p.name!);
  return [
    { key: 'threat', head: 'Watch out', who: `${top.man.name}.`, text: `${did ? `${did} this season.` : 'Their best man.'}${prey}` },
    { key: 'way', head: 'Way in', who: weak ? names(tired.length ? tired : hurt) : gap.ours > gap.theirs ? `${gap.name}:` : '', text: weak || (gap.ours > gap.theirs ? `your nine ${gap.ours}, theirs ${gap.theirs}.` : 'None on paper: they are rested, and better everywhere.') },
    { key: 'force', head: CLUBS[c].synergy!, who: '', text: STRENGTHS[CLUBS[c].synergy!] },
    { key: 'last', head: met ? 'Last time' : 'First meeting', who: met ? `You ${met.score[i]}, them ${met.score[1 - i as 0 | 1]}.` : '', text: `${away.length ? `Out today: ${list(away)}.` : 'Nobody is missing.'} ${PLAYS[CLUBS[c].short]}` },
  ];
}
/** What they paid this morning. */
export function spent(s: Season): number { const c = foeOf(s); return s.buys.filter((b) => b.day === s.day && (b.deal === 'sale' ? b.to === c : b.club === c)).reduce((n, b) => n + (b.deal === 'sale' ? b.paid : PRICE[b.deal]), 0); }

/** `look` puts one of the nine in large; `first`: the one to watch. */
export function scoutPage(s: Season, button: (text: string, go: () => void, cls?: string) => HTMLElement, chosen: () => void): { root: HTMLElement; first: number; look(n: number): number } {
  const c = foeOf(s), l = nineOf(s), top = threat(l), at = spots(c), root = el('section', '', 'scouting'), floor = el('div', '', 'floor'), man = el('aside', '', 'spied'), notes = el('div', '', 'reads'); root.dataset.club = String(c); let shown = 0;
  floor.append(el('span', 'Your goal', 'way'), el('i', '', 'net'));
  l.forEach(({ man: p }, i) => {
    const b = button('', chosen, 'post'), pic = el('i'); b.dataset.key = `f${p.number}`; pic.style.backgroundImage = `url("${face(p.name!, c, s)}")`; b.append(pic, el('b', p.name)); if (p === top.man) b.append(el('em', '!')); else if (p.star) b.append(el('em', '★'));
    b.dataset.low = String(p.energy! < FRESH); b.dataset.top = String(p === top.man); b.setAttribute('aria-label', `${p.name}, ${p.role}, energy ${p.energy}${p === top.man ? ', the one to watch' : ''}`); for (const [k, v] of [['--x', at[i][0]], ['--y', at[i][1]], ['--i', i], ['--n', p.energy!]] as const) b.style.setProperty(k, String(v)); floor.append(b);
  });
  for (const [i, r] of reads(s, l).entries()) { const e = el('section'), p = el('p'); e.dataset.is = r.key; e.style.setProperty('--i', String(i)); if (r.who) p.append(el('b', r.who), ' '); p.append(r.text); e.append(el('h3', r.head), p); notes.append(e); }
  const look = (n: number): number => {
    const q = l.find((v) => v.man.number === n) ?? top, p = q.man; if (shown === p.number) return shown; shown = p.number;
    const pic = el('div', '', 'pic'), says = el('div', '', 'says'), h = el('h3', p.name), bars = el('div', '', 'bars'), tags = el('div', '', 'tags'), best = [...STATS].sort((a, b) => p.attr[b[0]] - p.attr[a[0]]); pic.append(painting(s, c, p)); h.append(el('small', p.role));
    for (const [k, name] of [best[0], best[1], best[best.length - 1]]) { const row = el('div', '', k === best[best.length - 1][0] ? 'weak' : ''); row.style.setProperty('--n', String(p.attr[k])); row.append(el('span', name), el('i'), el('strong', String(p.attr[k]))); bars.append(row); }
    const tag = (text: string, cls = '') => tags.append(el('span', text, cls)); tag(`Energy ${p.energy}`, p.energy! < FRESH ? 'bad' : ''); if (p.hurt) tag('Plays hurt', 'bad'); if (q.goals) tag(many(q.goals, 'goal', 'goals')); if (q.crane) tag(`${many(q.crane, 'man', 'men')} sent to the crane`); for (const v of newsOf(s, p)) tag(v.text, v.now ? 'now' : 'has');
    says.append(h, bars, tags); man.replaceChildren(pic, says); floor.querySelectorAll<HTMLElement>('.post').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === `f${p.number}`))); return shown;
  };
  root.append(floor, man, notes); return { root, first: top.man.number, look };
}
