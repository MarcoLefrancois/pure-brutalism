import { CLUBS, DAYS, foeOf, ours, propose, type Season } from '../core/season';
import { PRICE, coming, crew, type Buy } from '../core/purse';
import { overall } from '../core/overall';
import { STRONG, shirtOf, type Member } from '../core/squads';
import { about } from '../core/women';
import { NAMES, money } from './parts';
import { painting, pose } from './poster';

/* The club I am about to meet signs the man I left alone (signing.css): him in large in his new colours, what he has more than the man he replaces, and who may be signed on the days to come. */
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
/** At most this many of the men to come have a card. The others are only counted. */
export const SHOWN = 4;
export interface Signing { /** Who came, and who made room for him. */ man: Member; out: Member; starts: boolean; /** His Overall, then the two numbers of his trade: theirs before, theirs now. */ gains: { name: string; was: number; now: number }[] }
/** The last man the club of the day signed. */
export function signing(s: Season): Signing {
  const c = foeOf(s), b = [...s.buys].reverse().find((q): q is Buy => q.club === c && q.deal === 'sign')!, man = crew(s, c).find((p) => p.number === b.number)!, out = crew({ ...s, buys: s.buys.filter((q) => q !== b) }, c).find((p) => p.number === b.out)!;
  return { man, out, starts: propose(s, c).includes(b.number), gains: [{ name: 'Overall', was: overall(out), now: overall(man) }, ...STRONG[man.role].map((k) => ({ name: NAMES[k], was: out.attr[k], now: man.attr[k] }))] };
}
export const news = (s: Season): [title: string, line: string] => { const c = CLUBS[foeOf(s)], { man } = signing(s); return [`${c.short} SIGN ${man.name!.toUpperCase()}`, `You passed on ${about(man.name, 'him')}. ${c.club} did not.`]; };
export function signingPage(s: Season): HTMLElement {
  const c = foeOf(s), have = s.purse[ours(s)], { man, out, starts, gains } = signing(s), next = coming(s), root = el('section', '', 'signing'), him = el('div', '', 'sg-man'), say = el('div', '', 'sg-say'), end = el('div', '', 'sg-end'), three = el('div', '', 'sg-gains'); root.dataset.club = String(c);
  him.append(painting(s, c, man), el('span', 'Signed', 'sg-stamp'));
  say.append(el('em', `No. ${shirtOf(man)}, ${man.role}, ${man.from}`), el('h3', about(man.name, starts ? 'He starts today.' : 'He waits on their bench.')), el('p', `${starts ? `Against you, in the place of ${out.name}` : `${man.name} may still come on against you`}. They paid ${money(PRICE.sign)} credits.`));
  for (const g of gains) {
    const d = el('div', '', 'sg-gain'), r = el('div'), bar = el('div', '', 'sg-bar'), by = g.now - g.was; bar.setAttribute('aria-hidden', 'true'); bar.style.setProperty('--was', String(Math.min(g.was, g.now))); bar.style.setProperty('--to', String(Math.max(g.was, g.now)));
    r.append(el('strong', String(g.now)), el('em', by ? `${by < 0 ? '−' : '+'}${Math.abs(by)}` : '=', by < 0 ? 'less' : '')); d.append(el('b', g.name), r, bar); three.append(d);
  }
  end.append(el('p', `Compared with ${out.name}`, 'sg-with'), three);
  if (next.length) {
    const box = el('div', '', 'sg-next'), head = el('div', '', 'sg-head'), row = el('div', '', 'sg-row'); head.append(el('b', `Who you can sign next${next.length > SHOWN ? ` (+${next.length - SHOWN})` : ''}`), el('small', `You have ${money(have)} credits`));
    for (const n of next.slice(0, SHOWN)) { const d = el('div', '', 'sg-card'), t = el('div'), i = pose(el('i'), n.man.name!, n.club ?? ours(s), s); i.setAttribute('aria-hidden', 'true'); d.dataset.club = String(n.club ?? ours(s)); t.append(el('small', n.day === DAYS ? 'Final' : `Day ${n.day + 1}`, 'when'), el('b', n.man.name), el('small', `${n.man.role} ${overall(n.man)}`)); d.append(i, t, el('b', money(n.price), have < n.price ? 'pay no' : 'pay')); row.append(d); }
    box.append(head, row); end.append(box);
  }
  root.append(him, say, end); return root;
}
