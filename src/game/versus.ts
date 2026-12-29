import type { Attributes, Member, Squad, Synergy } from '../core/squads';
import { MANIACS, NEWEST, PLAYABLE, wordOn } from '../core/invited';
import { known } from '../core/purse';
import { FIRST, lookOf } from '../core/faces';
import type { Season } from '../core/season';
import { ALL, type Club as Index } from '../core/season';
import { painted } from './crest';
import { HOUSES, type Club } from './houses';
import { layoutOf, NOTICE } from './layout';
import { actionOf, Stick, type Action } from './menu';

export type Pair = [mine: number, theirs: number];
/** One club further, stepping over the one across the floor: nobody plays against himself. */
export function turn(now: number, other: number, step: number): number { const n = PLAYABLE.length, to = (now + step + n) % n; return to === other ? (to + step + n) % n : to; }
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
};
/** How they play, whoever wears the shirt: `style` in squads.ts, in words. */
export const PLAYS: Record<string, string> = {
  BOILERMEN: 'An arrowhead, pointed at the other goal.', ANVIL: 'A pack. All eight move with the ball.', IRONPORT: 'Two blocks, four back and four up, nobody between.',
  VESPERA: 'One line across the floor, high up.', VALKYRION: 'Two wings along the walls, the middle left open.', TARRAGONA: 'A wall of five in front of their goal.',
  SHINKURO: 'High up, on the two lanes of the shutters.', AETHERIS: 'Two blades set on a slant, and the walls between them.', CINDERFALL: 'Straight down the middle, until they lose their temper.', DUSTHAVEN: 'Loose lines, and three of them on every loose ball.',
  OAKHAVEN: 'A slow wall, a step higher every thirty seconds.',
  MANIACS: 'A ring round the ball. Break it, and it closes again.',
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
/** His portrait in the colours of this club. The stars and the Boilermen are at the root, the others in a folder of their club, and the recruits of a long career share those of the bank: which one, and how old, only the season knows.
 *  Outside of a season, there is nobody but men who have a portrait of their own. */
export const face = (name: string, club: number, s: Season | undefined): string => {
  const f = s && lookOf(s, name);
  return f ? `./portraits/bank/${PLAYABLE[club].short.toLowerCase()}/${f}.webp` : `./portraits/${club && !(name in LINES) ? `${PLAYABLE[club].short.toLowerCase()}/` : ''}${name.toLowerCase()}.webp`;
};
/** Whether there is one: every man who can ever wear them has his. */
export const pictured = (p: Member, club: number): boolean => /* Of the Maniacs, only the star has been painted. */ (PLAYABLE[club] !== MANIACS || p.name! in LINES) && known(club as Index).some((q) => q.name === p.name);
/** Whether his portrait is a painting, and not a picture of his figure in the arena: everybody in the six clubs of a career, and the stars of the others. */
export const byHand = (name: string, club: number, s: Season | undefined): boolean => !!(s && lookOf(s, name)) || name in LINES || (club < ALL.length && name in FIRST) || (!club && [...PLAYABLE[0].members, ...PLAYABLE[0].bench!].some((p) => p.name === name));
export const starOf = (club: number) => PLAYABLE[club].members.find((p) => p.star)!;

const $ = (id: string) => document.getElementById(id)!;
export interface Asks { tick(): void; press(): void; /** Another club on one side. */ changed(p: Pair): void; /** Its name, after `step` levels up or down. */ level(step: number): string; go(watch: boolean): void; /** Two clubs in yellow and purple, to be named. */ blind(): void; /** Into the locker room of this match, and in a few words what was done there. */ dress(): void; room(): string; /** The two clubs as they will walk out. */ squads(watch: boolean): readonly Squad[]; log(): void; leave(): void }

/** Two clubs face to face, each behind its star. Every row answers to the arrows, a stick or a finger. */
export class Versus {
  watch = false; /** The door taken last, LOCKER or MATCH LOG: the cursor is there again on the way back. */ private door?: 'dress' | 'log-open'; private pair: Pair = [0, NEWEST]; private readonly stick = new Stick();
  constructor(private readonly on: Asks) {
    ([0, 1] as const).forEach((side) => { const s = $(`side-${side}`); s.querySelectorAll('button').forEach((b, i) => { b.onclick = () => { this.mark(s); this.other(side, i ? 1 : -1); }; }); s.onfocus = () => this.mark(s); });
    $('level').onclick = () => { this.mark($('level')); this.harder(1); }; $('kick').onclick = () => { on.press(); on.go(this.watch); }; $('random').onclick = () => this.shuffle(); $('blind').onclick = () => { on.press(); on.blind(); }; $('dress').onclick = () => { this.door = 'dress'; on.press(); on.dress(); }; $('log-open').onclick = () => { this.door = 'log-open'; on.press(); on.log(); }; $('back').onclick = () => { on.press(); on.leave(); };
    for (const id of ['level', 'dress', 'kick', 'random', 'blind', 'back', 'log-open']) { const b = $(id); b.onfocus = () => this.mark(b); b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.mark(b); }; }
    PLAYABLE.forEach((_, i) => { new Image().src = this.poster(i); }); // No blank frame at the first press.
  }
  /** The star of a club, or its logo until he has been painted. */
  private poster(club: number): string { const { name } = starOf(club); return name! in LINES ? face(name!, club, undefined) : painted(PLAYABLE[club].short as Club); }
  private get rows(): HTMLElement[] { return ['side-0', 'side-1', 'level', 'dress', 'kick', 'random', 'blind', 'back', 'log-open'].map($).filter((e) => !e.hidden); }
  private get at(): HTMLElement { return this.rows.find((e) => e.classList.contains('on')) ?? $('kick'); }
  show(pair: Pair, watch: boolean): void {
    this.pair = [...pair]; this.watch = watch; $('level').hidden = watch; $('random').hidden = $('blind').hidden = $('log-open').hidden = !watch; $('kick').textContent = watch ? 'WATCH' : 'KICK OFF'; $('you').textContent = watch ? '' : 'YOU'; this.stick.arm();
    $('level').querySelector('span')!.textContent = this.on.level(0); this.draw(); const door = $(this.door ?? 'kick'); this.door = undefined; $('lineup').scrollTop = 0; this.mark(door.hidden ? $('kick') : door);
  }
  private draw(): void {
    $('dress').hidden = this.watch;
    this.pair.forEach((club, side) => {
      const c = PLAYABLE[club], s = $(`side-${side}`), p = starOf(club), put = (q: string, t: string) => { s.querySelector(q)!.textContent = t; }, img = s.querySelector('img')!;
      s.dataset.club = String(club); s.setAttribute('aria-label', c.club); put('h2', c.short); put('.from', restOf(club)); put('.motto', mottoOf(club));
      put('h3', p.name!); put('.role', `${p.role}, number ${p.number}`); put('.line', LINES[p.name!] ?? wordOn(p.name!) ?? ''); s.querySelector('.plays')!.innerHTML = figure(club) + PLAYS[c.short]; put('.synergy b', c.synergy ?? ''); put('.synergy span', c.synergy ? STRENGTHS[c.synergy] : ''); img.src = this.poster(club); img.alt = p.name!; s.dataset.logo = String(!(p.name! in LINES));
    });
    const home = PLAYABLE[this.pair[0]].short, floor = NOTICE[layoutOf(home)]; $('hall').textContent = houseOf(home).hall; $('floor').textContent = floor; $('floor').hidden = !floor;
    $('dress').querySelector('span')!.textContent = this.on.room(); const squads = this.on.squads(this.watch), mean = (side: number, k: keyof Attributes) => { const l = squads[side].members; return Math.round(l.reduce((n, p) => n + p.attr[k], 0) / l.length); };
    $('stats').innerHTML = STATS.map(([k, name]) => { const [a, b] = [mean(0, k), mean(1, k)], w = (v: number) => `${Math.max(4, (v - 40) * 2)}%`; return `<div class="${a > b ? 'win-a' : a < b ? 'win-b' : ''}"><b>${a}</b><i><u style="width:${w(a)}"></u></i><span>${name}</span><i><u style="width:${w(b)}"></u></i><b>${b}</b></div>`; }).join('');
  }
  private other(side: 0 | 1, step: number): void {
    this.pair[side] = turn(this.pair[side], this.pair[1 - side], step); this.on.tick(); this.on.changed([...this.pair]); this.draw();
    this.arrive(side);
  }
  private shuffle(): void { this.pair = drawn(this.pair); this.on.press(); this.on.changed([...this.pair]); this.draw(); this.arrive(0); this.arrive(1); }
  private arrive(side: 0 | 1): void { const s = $(`side-${side}`); s.classList.remove('new'); void s.offsetWidth; s.classList.add('new'); }
  private harder(step: number): void { $('level').querySelector('span')!.textContent = this.on.level(step); this.on.tick(); }
  private mark(e: HTMLElement): void { if (e.classList.contains('on')) return; this.rows.forEach((o) => o.classList.toggle('on', o === e)); if (document.activeElement !== e) e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest' }); }
  act(a: Action): void {
    const l = this.rows, c = this.at, i = l.indexOf(c), side = c.id === 'side-0' ? 0 : c.id === 'side-1' ? 1 : -1, go = (e: HTMLElement) => { this.on.tick(); this.mark(e); };
    if (a === 'back') { this.on.press(); this.on.leave(); }
    else if (a === 'up' || a === 'down') go(l[(i + (a === 'up' ? l.length - 1 : 1)) % l.length]);
    else if (a === 'ok') { if (side >= 0) go(l[i + 1]); else c.click(); }
    else { const step = a === 'left' ? -1 : 1; if (side >= 0) this.other(side as 0 | 1, step); else if (c.id === 'level') this.harder(step); else if (this.watch && c.id === (step < 0 ? 'log-open' : 'back')) go($(step < 0 ? 'back' : 'log-open')); else go($(step < 0 ? 'side-0' : 'side-1')); }
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
