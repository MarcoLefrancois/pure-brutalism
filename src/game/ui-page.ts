import './style.css'; import './steel.css'; import './clubs.css'; import './season.css'; import './career-home.css'; import './rooms.css'; import './foot.css'; import './ask.css';
import palette from './palette.css?raw';
import { PLAYABLE } from '../core/invited';
import { paintCrests } from './crest';

/** Every shared piece in every state, on one page: /ui.html, on the development server only. The colours are read from palette.css, so the page cannot fall behind it. */
const el = (tag: string, text = '', cls = ''): HTMLElement => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const page = document.getElementById('ui-page')!;
const block = (title: string, note: string, ...what: HTMLElement[]): void => { const s = el('section', '', 'piece-block'), row = el('div', '', 'piece-row'); row.append(...what); s.append(el('h2', title), el('p', note), row); page.append(s); };
const held = (label: string, ...what: HTMLElement[]): HTMLElement => { const f = el('figure', '', 'piece-held'); f.append(...what, el('figcaption', label)); return f; };

const css = getComputedStyle(document.documentElement);
for (const [, title, line] of palette.matchAll(/\/\* ([^\n]*?)\. \*\/\r?\n((?:\s+--[^\n]*\n)+)/g)) block(title!, '', ...[...line!.matchAll(/(--[\w-]+):/g)].map(([, k]) => { const c = el('i', '', 'swatch'); c.style.background = `var(${k})`; return held(`${k!.slice(2)} ${css.getPropertyValue(k!).trim()}`, c); }));

const STATE = { rest: 'at rest', on: 'under the cursor', held: 'under a finger', open: 'what it opens is open', off: 'cannot be used now' };
const button = (kind: string, text: string, state: keyof typeof STATE = 'rest'): HTMLElement => { const b = el('button', text, `${kind}${state === 'on' || state === 'held' ? ` ${state}` : ''}`) as HTMLButtonElement; b.disabled = state === 'off'; if (state === 'open') b.setAttribute('aria-expanded', 'true'); return held(STATE[state], b); };
block('Main action', '.btn-primary, one per screen, at the right end of the foot', button('btn-primary', 'Play'), button('btn-primary', 'Play', 'on'), button('btn-primary', 'Play', 'held'), button('btn-primary', 'Play', 'off'));
block('Other action', '.btn-secondary', button('btn-secondary', 'Locker'), button('btn-secondary', 'Locker', 'on'), button('btn-secondary', 'Locker', 'held'), button('btn-secondary', 'Messages', 'open'), button('btn-secondary', 'Locker', 'off'));
block('Destructive action', '.btn-danger, away from BACK', button('btn-danger', 'Quit'), button('btn-danger', 'Quit', 'on'), button('btn-danger', 'Quit', 'held'), button('btn-danger', 'Quit', 'off'));

const panel = el('div', '', 'panel-steel'); panel.append(el('h3', 'Next match'), el('p', 'Every block of a screen stands on this plate.'));
block('Panel', '.panel-steel, its title in a direct h3', panel);
const notice = (kind: string, status: string, head: string, says: string): HTMLElement => { const a = el('section', '', `alert ${kind}`), h = el('h4'); h.append(el('b', head), el('small', status)); a.append(h, el('p', says)); return a; };
const notices = el('div'), body = el('div'), match = el('div', '', 'match'), inbox = el('div', '', 'inbox'); notices.id = 'season'; body.id = 'season-body'; notices.append(body); body.append(match); match.append(inbox);
inbox.append(notice('ward', 'DAY 3', 'Injury report', 'Mercer misses two matches.'), notice('', 'DAY 3', 'Vespera spent 900', 'Two implants. Vance is out.'), notice('calm', 'DAY 2', 'Full squad fit', 'Everybody is fit to play.'));
block('Notice', '.alert: .ward for a man hurt or a threat, nothing for what to watch, .calm for good news', notices);
const bar = (now: number, state = '', more = ''): HTMLElement => { const i = el('i', '', `gauge-bar ${more}`); i.style.setProperty('--now', `${now}%`); if (state) i.dataset.state = state; return held(`${now}${state ? `, ${state}` : ''}${more ? `, ${more}` : ''}`, i); };
block('Gauge', '.gauge-bar; .mark draws the line at 75', bar(90), bar(55, 'tired'), bar(20, 'low'), bar(60, '', 'mark'), bar(82, '', 'mark'));

paintCrests(document.documentElement);
block('Club', 'The logo right before the name, always', ...PLAYABLE.map((c, i) => { const d = el('div', '', 'piece-club'); d.dataset.club = String(i); d.append(el('i'), el('b', c.short)); return d; }));
block('Lettering', 'The three families', held('--heavy: titles, names, numbers, buttons', el('b', 'PASSING OF THE STEEL', 'as-heavy')), held('--plain: sentences and labels', el('span', 'It fits a Tank, and nobody else.', 'as-plain')), held('--terminal: the terminal only', el('span', 'THE RAID', 'as-terminal')));
block('The six sizes', 'type.css. Pull the window: two thirds of a size follow it on a wide screen', ...['label: a tag, a unit', 'text: a sentence', 'button: what a button says', 'subtitle: a name', 'number: 2,526', 'title: The name of the screen'].map((s) => { const k = `--size-${s.split(':')[0]}`, b = el('b', s.split(': ')[1], s.startsWith('label') || s.startsWith('text') ? 'as-plain' : 'as-heavy'); b.style.fontSize = `var(${k})`; return held(k.slice(2), b); }));
