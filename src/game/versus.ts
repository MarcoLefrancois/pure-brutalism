import type { Attributes, Member, Squad, Synergy } from '../core/squads';
import { NEWEST, PLAYABLE, RHEINWERK } from '../core/invited';
import { known } from '../core/purse';
import { FIRST, lookOf } from '../core/faces';
import { KIN, boys } from '../core/relief';
import type { Season } from '../core/season';
import { ALL, type Club as Index } from '../core/season';
import { inRow } from './compass';
import { heroOf } from './home';
import { HOUSES, type Club } from './houses';
import { layoutOf, NOTICE } from './layout';
import { actionOf, Stick, type Action } from './menu';

export type Pair = [mine: number, theirs: number];
/** Two different clubs that exist, or the match everybody starts with. */
export const honestPair = (v: unknown): Pair => (Array.isArray(v) && v.length === 2 && v.every((c) => Number.isInteger(c) && c >= 0 && c < PLAYABLE.length) && v[0] !== v[1] ? [v[0], v[1]] : [0, NEWEST]);
/** Who is on offer when the page opens from the menu: the newest club across the floor, always. WATCH starts with the Boilermen, KICK OFF with the club played last. */
export const opening = (mine: number, watch: boolean): Pair => (watch ? [0, NEWEST] : [mine, mine === NEWEST ? 0 : NEWEST]);

/** Two clubs out of the hat, never the two that have just met, whichever side they were on. `among`: the first so many clubs, for a hat without the guests. */
export function drawn(now: Pair, roll: () => number = Math.random, among = PLAYABLE.length): Pair {
  const hat = PLAYABLE.slice(0, among), all = hat.flatMap((_, a) => hat.map((_, b): Pair => [a, b])).filter(([a, b]) => a !== b && !(now.includes(a) && now.includes(b)));
  return all[Math.floor(roll() * all.length)];
}

/** What the star is known for, one short line each. The portrait is public/portraits/<name>.webp. */
export const LINES: Record<string, string> = {
  Mercer: 'Learned to shoot between the pipes.', Morozov: 'Doors open for him, or they come off.', Reid: 'Nothing gets into the yard after dark.',
  Vance: 'The smile is the only warning.', Lindqvist: 'Gone before the ice cracks.', Cruz: 'Hit him. He has been waiting for it.', Sato: 'The door closes behind him.', Takahashi: 'Sees the arena twice: once in the steel.', Kowalski: 'Drop him, and nobody goes home early.', Miller: 'First season. Nobody told him they were losing.', Novak: 'Still breathing through his nose.', Ravok: 'Falls first. Finishes last.',
};
export const STRENGTHS: Record<Synergy, string> = {
  'Pack Mentality': 'When they trail, they run longer, hit harder and take more.', 'Heavy Impact': 'Every tackle wears you down faster, and breaks more of you.',
  'Iron Grip': 'When their keeper holds a shot, they catch and throw further.', Overdrive: 'A stolen ball, and the whole team speeds up.',
  'Glass Cannon': 'After half time, level or behind, they run and shoot harder.', 'Bunker Down': 'With the ball in their half, tackles cost them less.',
  'Phantom Step': 'Through a shutter, they speed up. Just before it closes, far more.',
  'Perfect Geometry': 'The first wall their throw meets sends it back faster.',
  'Nothing to Lose': 'Behind, with twenty seconds left, their keeper comes to score too.',
  Reboot: 'Whatever puts them on the floor, they are up twice as fast.',
  Meltdown: 'Drop eight of them, and they all come for you, ball or not.',
  Outlast: 'All match long, hits and running cost them less.',
  'Guillotine Watch': 'In their own half, they pick off more passes, and throw faster along the floor.',
};
/** How they play, whoever wears the shirt: `style` in squads.ts, in words. */
export const PLAYS: Record<string, string> = {
  BOILERMEN: 'An arrowhead, pointed at the other goal.', ANVIL: 'A pack. All eight move with the ball.', IRONPORT: 'Two blocks, four back and four up, nobody between.',
  VESPERA: 'One line across the floor, high up.', VALKYRION: 'Two wings along the walls, the middle left open.', TARRAGONA: 'A wall of five in front of their goal.',
  SHINKURO: 'High up, on the two lanes of the shutters.', AETHERIS: 'Two blades set on a slant, and the walls between them.', CINDERFALL: 'Straight down the middle, until they lose their temper.', DUSTHAVEN: 'Loose lines, and three of them on every loose ball.',
  OAKHAVEN: 'A slow wall, a step higher every thirty seconds.',
  MANIACS: 'A ring round the ball. Break it, and it closes again.',
  RHEINWERK: 'They wait at home. A stolen ball, and all of them swing up the floor.',
};
/** The same, drawn: eight dots, attacking to the right. */
export const figure = (club: number): string => `<svg class="figure" viewBox="-30 -17 60 34" aria-hidden="true"><path d="M0-17V17M-30-3.5h3v7h-3M30-3.5h-3v7h3"/>${PLAYABLE[club].style!.posts!.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</svg>`;
export const STATS: [keyof Attributes, string][] = [['AGR', 'Aggression'], ['ATT', 'Attack'], ['DEF', 'Defence'], ['SPD', 'Speed'], ['THR', 'Throwing'], ['POW', 'Power'], ['STA', 'Stamina'], ['INT', 'Intelligence']];
/** The full name without the short one: New Sheffield for the Boilermen, Nightshift for Vespera. */
export const restOf = (club: number) => PLAYABLE[club].club.replace(new RegExp(`\\b${PLAYABLE[club].short}\\b`, 'i'), '').trim();
/** What is written on its wall. */
export const mottoOf = (club: number): string => houseOf(PLAYABLE[club].short).caps[1];
/** The arena of a club. */
export const houseOf = (short: string) => HOUSES[short as Club];
/** The men of the first day a club may sell, all but its keeper and its star: painted in the colours of the six (tools/portraits/sold.py). */
const SOLD: ReadonlySet<string> = new Set(ALL.flatMap((c) => [...PLAYABLE[c].members, ...PLAYABLE[c].bench!].filter((p) => !p.star && p.role !== 'Goalkeeper').map((p) => p.name!)));
/** The boys, by the club that raised them, and the first of them, who have one portrait each, in its colours. A career begun before the bank may still sell one of those: he keeps his old armour over there. */
const RAISED: ReadonlySet<string> = new Set(ALL.flatMap((c) => boys(c).map((p) => p.name!))), HOUSE: ReadonlyMap<string, Index> = new Map(ALL.flatMap((c) => boys(c).filter((p) => p.number < KIN).map((p) => [p.name!, c] as const)));
/** His portrait in the colours of this club. The stars and the Boilermen are at the root, the others in a folder of their club, and the recruits of a long career share those of the bank: which one, and how old, only the season knows.
 *  Outside of a season, there is nobody but men who have a portrait of their own. */
export const face = (name: string, club: number, s: Season | undefined): string => {
  const f = s && lookOf(s, name), at = f ? club : HOUSE.get(name) ?? club;
  return f ? `./portraits/bank/${PLAYABLE[club].short.toLowerCase()}/${f}.webp` : `./portraits/${at && !(name in LINES) ? `${PLAYABLE[at].short.toLowerCase()}/` : ''}${name.toLowerCase()}.webp`;
};
/** Whether there is one: every man who can ever wear them has his. */
export const pictured = (p: Member, club: number): boolean => /* His picture is not here yet. */ !(PLAYABLE[club] === RHEINWERK && p.star) && known(club as Index).some((q) => q.name === p.name) || (club < ALL.length && (SOLD.has(p.name!) || RAISED.has(p.name!)));
/** Whether his portrait is a painting, and not a picture of his figure in the arena: everybody in the six clubs of a career, and the twelve of each of the others. */
export const byHand = (name: string, club: number, s: Season | undefined): boolean => !!(s && lookOf(s, name)) || name in LINES || (club < ALL.length && (name in FIRST || SOLD.has(name))) || [...PLAYABLE[club].members, ...PLAYABLE[club].bench!].some((p) => p.name === name);
export const starOf = (club: number) => PLAYABLE[club].members.find((p) => p.star)!;

const $ = (id: string) => document.getElementById(id)!;
export interface Asks { tick(): void; press(): void; /** Another club on one side. */ changed(p: Pair): void; /** The names of the levels. */ levels: readonly string[]; level(): number; grade(i: number): void; go(watch: boolean): void; /** Two clubs in yellow and purple, to be named. */ blind(): void; /** Into the locker room of this match, and in a few words what was done there. */ dress(): void; room(): string; /** The two clubs as they will walk out. */ squads(watch: boolean): readonly Squad[]; log(): void; leave(): void }
/** A crest pressed for one side. The club across the floor changes places: nobody plays against himself. */
export const picked = (now: Pair, side: 0 | 1, club: number): Pair => (now[1 - side] === club ? [now[1], now[0]] : side ? [now[0], club] : [club, now[1]]);

/** Two stars shoulder to shoulder, the eight numbers between them, and the twelve crests under the thumb. My club first, then theirs. */
export class Versus {
  watch = false; /** The door taken last, LOCKER or MATCH LOG: the cursor is there again on the way back. */ private door?: 'dress' | 'log-open'; private pair: Pair = [0, NEWEST]; /** Whose club the crests change, until the other star is pressed: a second thought must not land on the other side. */ private side: 0 | 1 = 0; private ready = false; private readonly stick = new Stick();
  constructor(private readonly on: Asks) {
    const make = (cls = '', text = '') => { const b = document.createElement('button'); b.className = cls; b.textContent = text; return b; };
    $('clubs').append(...PLAYABLE.map((c, i) => { const b = make(), k = document.createElement('i'); k.className = 'kk-crest'; b.dataset.club = String(i); b.setAttribute('aria-label', c.short); b.append(k, document.createElement('small')); b.onclick = () => this.choose(i); return b; }));
    $('level').append(...on.levels.map((name, i) => { const b = make('', name); b.onclick = () => { on.grade(i); on.tick(); this.grades(); }; return b; }));
    ([0, 1] as const).forEach((side) => { $(`side-${side}`).onclick = () => { on.tick(); this.side = side; this.draw(); }; });
    $('kick').onclick = () => { on.press(); on.go(this.watch); }; $('random').onclick = () => { this.pair = drawn(this.pair); on.press(); on.changed([...this.pair]); this.draw(); this.arrive(0); this.arrive(1); }; $('blind').onclick = () => { on.press(); on.blind(); }; $('back').onclick = () => { on.press(); on.leave(); };
    for (const [id, go] of [['dress', on.dress], ['log-open', on.log]] as const) $(id).onclick = () => { this.door = id; on.press(); go(); };
    for (const b of document.querySelectorAll<HTMLElement>('#lineup button')) { b.onfocus = () => this.mark(b); /* A mouse on its way to the crests crosses the two stars: it must not seem to choose one. */ if (!b.classList.contains('kk-side')) b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b); }; }
  }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#lineup button')].filter((b) => b.getClientRects().length); }
  show(pair: Pair, watch: boolean): void {
    if (!this.ready) { this.ready = true; PLAYABLE.forEach((_, i) => { new Image().src = heroOf(i).src; }); } // No blank wall at the first press.
    this.pair = [...pair]; this.watch = watch; $('lineup').dataset.mode = watch ? 'watch' : 'kick'; $('lineup-title').textContent = watch ? 'Watch' : 'Kick off'; $('kick').textContent = watch ? 'Watch' : 'Kick off'; $('random').hidden = $('blind').hidden = $('log-open').hidden = !watch; $('dress').hidden = $('level').parentElement!.hidden = watch;
    const door = this.door; this.door = undefined; if (!door) this.side = 0; this.stick.arm(); this.grades(); this.draw(); this.mark($(door && !$(door).hidden ? door : 'kick'));
  }
  private grades(): void { [...$('level').children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === this.on.level()))); }
  private draw(): void {
    const { pair, watch } = this, who = watch ? ['Home', 'Away'] : ['Yours', 'Theirs'];
    pair.forEach((club, k) => {
      const c = PLAYABLE[club], s = $(`side-${k}`), h = heroOf(club), img = s.querySelector('img')!; s.dataset.club = String(club); s.classList.toggle('picking', k === this.side); s.setAttribute('aria-pressed', String(k === this.side)); s.setAttribute('aria-label', `${who[k]}: ${c.club}`);
      s.querySelector('em')!.textContent = who[k]; s.querySelector('b')!.textContent = c.short; s.querySelector('small')!.textContent = `${c.synergy}. ${STRENGTHS[c.synergy!]}`; if (!img.src.endsWith(h.src.slice(1))) { img.src = h.src; img.alt = h.alt; }
    });
    const home = PLAYABLE[pair[0]].short, floor = NOTICE[layoutOf(home)]; $('hall').textContent = houseOf(home).hall; $('floor').textContent = floor; $('floor').hidden = !floor;
    $('dress').querySelector('small')!.textContent = this.on.room(); $('pick').textContent = watch ? (this.side ? 'Pick the away club' : 'Pick the home club') : this.side ? 'Pick theirs' : 'Pick yours';
    [...$('clubs').children].forEach((b, i) => { const at = pair.indexOf(i); b.classList.toggle('now', at === this.side); b.classList.toggle('taken', at === 1 - this.side); b.setAttribute('aria-pressed', String(at === this.side)); b.querySelector('small')!.textContent = at === 1 - this.side ? who[at] : ''; });
    const squads = this.on.squads(watch), mean = (side: number, k: keyof Attributes) => { const l = squads[side].members; return Math.round(l.reduce((n, p) => n + p.attr[k], 0) / l.length); }, w = (v: number) => `${Math.max(4, (v - 40) * 2)}%`;
    $('stats').innerHTML = STATS.map(([k, name]) => { const [a, b] = [mean(0, k), mean(1, k)]; return `<div class="${a > b ? 'a' : a < b ? 'b' : ''}" style="--a:${w(a)};--b:${w(b)}"><b>${a}</b><span>${name}</span><b>${b}</b><i></i></div>`; }).join('');
    $('ways').innerHTML = pair.map((club) => `<p>${figure(club)}<span>${PLAYS[PLAYABLE[club].short]}</span></p>`).join('');
  }
  private choose(club: number): void {
    const { side } = this, was = this.pair; this.on.tick(); if (was[side] !== club) { this.pair = picked(was, side, club); this.on.changed([...this.pair]); }
    this.draw(); ([0, 1] as const).forEach((k) => { if (was[k] !== this.pair[k]) this.arrive(k); });
  }
  private arrive(side: 0 | 1): void { const s = $(`side-${side}`); s.classList.remove('new'); void s.offsetWidth; s.classList.add('new'); }
  private mark(e: HTMLElement): void { if (e.classList.contains('on')) return; document.querySelectorAll('#lineup button').forEach((o) => o.classList.toggle('on', o === e)); if (document.activeElement !== e) e.focus({ preventScroll: true }); }
  act(a: Action): void {
    const l = this.items, c = l.find((b) => b.classList.contains('on')) ?? $('kick'); if (a === 'back') { this.on.press(); this.on.leave(); return; } if (a === 'ok') { c.click(); return; }
    const all = l.filter((b) => b !== c), to = all[inRow(c.getBoundingClientRect(), all.map((b) => b.getBoundingClientRect()), a)]; if (to) { this.on.tick(); this.mark(to); }
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
