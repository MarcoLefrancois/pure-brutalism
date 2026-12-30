import { canLeave, cancel, closest, order } from '../core/coach';
import { ENERGY, replan, type Match, type Player } from '../core/match';
import type { Season } from '../core/season';
import type { Member } from '../core/squads';
import { shirtOf } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import { defaultTactics, type Tactics } from '../core/tactics';
import { rows, type Tally } from '../core/tally';
import { about } from '../core/women';
import type { Shown } from './card';
import { nearest, type Box } from './compass';
import { Stick, actionOf, type Action } from './menu';
import { NAMES, el } from './parts';
import { tradeDiff } from './trade';
import { face, pictured } from './versus';

const $ = (id: string) => document.getElementById(id)!;

export interface EnergyReadout { now: number; after: number; state: '' | 'tired' | 'low' }
/** Current energy and post-rest recovery preview for half time. */
export function energyReadout(energy: number, half: boolean): EnergyReadout {
  const now = Math.max(0, Math.min(ENERGY.full, Math.round(energy)));
  const after = half ? Math.min(ENERGY.full, now + ENERGY.rest) : now;
  const state: '' | 'tired' | 'low' = now < ENERGY.low ? 'low' : now < ENERGY.tires ? 'tired' : '';
  return { now, after, state };
}

const SUMMARY_ROWS: [source: string, label: string][] = [
  ['Possession', 'Possession'],
  ['Shots on target', 'Shots'],
  ['Hits', 'Hits'],
  ['Men put out', 'Men out'],
];
/** Four high-signal match numbers for the compact half-time / bench card. */
export function halfSummary(t: Tally): { name: string; of: [number, number]; percent?: boolean }[] {
  const all = rows(t);
  return SUMMARY_ROWS.map(([src, label]) => {
    const r = all.find((q) => q.name === src);
    return { name: label, of: r ? r.of : [0, 0], percent: r?.percent };
  });
}

/** The reserves who can still come on: the one already walking on for the injured is taken. */
export function ready(m: Match): Member[] { const hurt = m.players[m.hurt], gone = hurt?.team === 0 ? closest(m, hurt) : undefined; return m.bench[0].filter((q) => q !== gone); }
/** The one for this man: already asked for, or the closest of those who can come on. */
export const partner = (m: Match, p: Player): Member | undefined => closest({ ...m, bench: [ready(m), m.bench[1]] }, p);
/** Reserves nobody has asked for yet. They are also the only ones left for the injured. */
export const spare = (m: Match): number => ready(m).filter((q) => !m.swaps[0].some((s) => s.on === q.number)).length;
/** The most worn man on the floor, those already going off left out, and whether he should be rested: he is tired and somebody can come on. */
export function mostWorn(m: Match): { man: Player; rest: boolean } | undefined {
  const men = m.players.filter((p) => p.team === 0 && canLeave(m, p)), stay = men.filter((p) => !m.swaps[0].some((s) => s.out === p.id)), man = (stay.length ? stay : men).reduce<Player | undefined>((b, p) => (b && b.energy <= p.energy ? b : p), undefined);
  return man && { man, rest: stay.length > 0 && man.energy < ENERGY.tires && spare(m) > 0 };
}

const PLAN: [keyof Tactics, string, [string, string][]][] = [
  ['formation', 'Formation', [['compact-zone', 'Zone'], ['man-to-man', 'Man'], ['trap-counter', 'Trap']]],
  ['strategy', 'Strategy', [['balanced', 'Balanced'], ['tempo', 'Tempo'], ['pack-press', 'Press']]],
  ['trailing', 'If behind', [['hold-shape', 'Hold'], ['unleash-pack', 'Unleash'], ['direct-play', 'Direct']]],
];
const nameOf = (p: Player | Member) => p.name ?? `Number ${shirtOf(p)}`;
const headed = (title: string, note = '') => { const d = el('div', '', 'bn-head'); d.append(el('h3', title)); if (note) d.append(el('small', note)); return d; };

/** The bench (changes.css): my men by line, who goes off, then who comes on, the two of them in large. At half time, the plan and the numbers too. The match waits behind it. */
export class Changes {
  on = false; private m!: Match; private half = false; private tally?: Tally;
  /** The man going off, once he is chosen: the reserves are read then. */
  private off = -1; private at = 0;
  /** The man looked at on the floor, by his id, and the reserve looked at. */
  private last = -1; private sub?: Member; private since = 0; private shown: string[] = []; private readonly stick = new Stick();

  constructor(private readonly told: { /** The one being played, if any. */ season(): Season | undefined; tick(): void; press(): void; closed(): void; cards(list: Shown[], at: number): void; /** Is it the button of the bench, as chosen in CONTROLS? */ bench(code: string): boolean }) {}

  /** A match begins: the faces of my twelve are fetched now, so the first opening has no empty frame. */
  meet(m: Match): void {
    const club = PLAYABLE.findIndex((c) => c.club === m.squads[0].club), all = club < 0 ? [] : [...m.players.filter((p) => p.team === 0), ...m.bench[0]].filter((p) => pictured(p, club));
    for (const p of all) new Image().src = face(p.name!, club, this.told.season());
  }
  open(m: Match, half = false, tally?: Tally): void {
    if (this.on || !m.bench[0].length) return;
    this.on = true; this.m = m; this.half = half; this.tally = tally; this.off = -1; this.since = performance.now(); this.stick.arm(); this.shown = [];
    this.last = mostWorn(m)?.man.id ?? -1; $('change').hidden = false;
    this.at = half ? -1 : Math.max(0, this.men.findIndex((p) => p.id === this.last)); this.draw();
  }
  close(): void { if (!this.on) return; this.on = false; $('change').hidden = true; this.told.press(); this.told.closed(); }

  private get men(): Player[] { return this.m.players.filter((p) => p.team === 0 && canLeave(this.m, p)); }
  /** What the arrows reach: the men, the plan of half time and the bar, or the reserves and the way back. */
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>(this.off < 0 ? '#change-off button:not(:disabled), #change .bn-plan button, #change-cards, #change-done' : '#change-on button:not(:disabled), #change-back, #change-cards')]; }
  /** Those on the floor, then the reserves. The man looked at is the one the others are measured with. */
  private cards(): void {
    const { m } = this, men = this.men, squad = m.squads[0], club = PLAYABLE.findIndex((c) => c.club === squad.club), known = [...squad.members, ...(squad.bench ?? [])], season = this.told.season();
    this.told.press();
    this.told.cards([
      ...men.map((p) => ({ man: { ...known.find((q) => q.number === p.number), role: p.role, number: p.number, name: p.name, home: p.home, attr: p.bare ?? p.attr, implant: p.implant }, club, season, energy: p.energy, state: p.hurt ? 'Plays hurt' : '', where: 'On the floor', group: 'Nine' as const })),
      ...m.bench[0].map((q) => ({ man: q, club, season, energy: ENERGY.full, where: 'On the bench', group: 'Bench' as const })),
    ], Math.max(0, men.findIndex((p) => p.id === (this.off < 0 ? this.last : this.off))));
  }
  private go(i: number): void { if (i === this.at || i < 0) return; this.at = i; if (this.off >= 0) this.sub = ready(this.m)[i] ?? this.sub; else if (i < this.men.length) this.last = this.men[i].id; this.told.tick(); this.draw(); }
  /** Every button is drawn again when the mark moves. Tab moves it too, not a finger or the mouse: the button under them would be gone before the click. */
  private wire<T extends HTMLElement>(b: T, press: () => void): T {
    b.onclick = press; b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(this.items.indexOf(b)); }; b.onfocus = () => { if (b.matches(':focus-visible')) this.go(this.items.indexOf(b)); }; return b;
  }
  /** Who goes off. Pressed again, a man already going off stays. */
  private pick(p: Player): void {
    this.told.press(); this.last = p.id;
    if (this.m.swaps[0].some((s) => s.out === p.id)) { cancel(this.m, 0, p.id); this.off = -1; this.at = this.men.indexOf(p); this.draw(); return; }
    this.off = p.id; const l = ready(this.m), best = partner(this.m, p); this.at = Math.max(0, l.findIndex((q) => q === best)); this.sub = l[this.at]; this.draw();
  }
  private send(q: Member): void {
    if (this.off < 0) return;
    const ok = order(this.m, 0, { out: this.off, on: q.number }); this.told.press();
    if (!ok) return;
    this.off = -1; this.at = -1; this.draw();
  }
  private back(): void { this.at = Math.max(0, this.men.findIndex((p) => p.id === this.off)); this.off = -1; this.told.tick(); this.draw(); }

  private draw(): void {
    const { m, half } = this, box = $('change'), [mine, theirs] = m.squads.map((s) => PLAYABLE.findIndex((c) => c.club === s.club)), picking = this.off >= 0, worn = mostWorn(m), left = spare(m), swaps = m.swaps[0];
    const seen: Player | undefined = m.players[picking ? this.off : this.last], ask = swaps.find((s) => s.out === seen?.id), on = seen && (picking ? this.sub : partner(m, seen));
    const picture = (p: Player | Member) => { if (mine < 0 || !pictured(p, mine)) { const f = el('i', '', 'bn-none'); f.dataset.club = String(mine); return f; } const i = document.createElement('img'); i.src = face(p.name!, mine, this.told.season()); i.alt = ''; i.draggable = false; return i; };
    const words = (name: string, line: string) => { const t = el('span', '', 'bn-id'); t.append(el('b', name), el('small', line)); return t; }, framed = (p: Player | Member) => { const f = el('span', '', 'bn-pic'); f.append(picture(p)); return f; };

    const top = el('header', '', 'bn-top'), title = el('div', '', 'bn-title'), score = el('div', '', 'bn-score'), side = (k: 0 | 1) => { const d = el('span', '', 'bn-side'), c = el('i', '', 'bn-crest'); c.dataset.club = String([mine, theirs][k]); d.append(c, el('b', m.squads[k].short)); return d; };
    const h = el('h2', half ? 'Half time' : 'Bench'); h.id = 'change-title'; title.append(h, el('p', half ? `Whoever stays gets ${ENERGY.rest} energy back.` : 'The change comes at the next stoppage.'));
    score.append(side(0), el('strong', String(m.score[0])), el('u', '–'), el('strong', String(m.score[1])), side(1)); top.append(title, score);

    const floor = el('div', '', 'bn-men'), grid = el('div', '', 'bn-grid'), ask1 = headed(picking ? `${nameOf(seen!)} goes off` : 'Who goes off?'); grid.id = 'change-off'; ask1.setAttribute('aria-live', 'polite');
    for (const p of m.players.filter((q) => q.team === 0)) {
      const s = swaps.find((q) => q.out === p.id), sub = s && m.bench[0].find((q) => q.number === s.on), e = energyReadout(p.energy, half && !s), b = this.wire(document.createElement('button'), () => this.pick(p)), keeper = p.role === 'Goalkeeper';
      const line = p.out ? 'Carried off' : m.hurt === p.id ? 'Comes off hurt' : sub ? `${nameOf(sub)} comes on` : keeper ? 'The keeper stays' : p.hurt ? `${p.role}, hurt` : p.role;
      b.className = 'bn-man'; b.disabled = !canLeave(m, p); b.dataset.state = p.out ? 'gone' : sub ? 'asked' : ''; b.setAttribute('aria-pressed', String(p === seen)); b.setAttribute('aria-label', `${nameOf(p)}. ${line}. Energy ${e.now}${e.after > e.now ? `, ${e.after} after the rest` : ''}${sub ? '. Press to cancel the change' : ''}`);
      const f = framed(p); if (sub) b.append(el('em', 'Cancel', 'bn-tag bn-cancel')); else if (worn?.rest && worn.man === p) b.append(el('em', about(p.name, 'Rest him'), 'bn-tag')); b.append(f, words(nameOf(p), line));
      if (!p.out) { const n = el('span', '', 'bn-left'), bar = el('i', '', 'bn-nrg'); n.dataset.state = e.state; bar.style.setProperty('--now', `${e.now}%`); bar.style.setProperty('--after', `${e.after}%`); n.append(bar, el('strong', String(e.now))); b.append(n); }
      grid.append(b);
    }
    floor.append(ask1, grid);

    const change = el('div', '', 'bn-change'), duel = el('div', '', 'bn-duel'), deltas = el('div', '', 'bn-deltas'), row = el('div', '', 'bn-row'), now = [seen?.name ?? '', on?.name ?? '']; row.id = 'change-on'; row.dataset.n = String(m.bench[0].length);
    const large = (p: Player | Member, k: 0 | 1, energy: number, line: string) => { const d = el('div', '', `bn-one ${k ? 'on' : 'off'}`), pic = el('span', '', 'bn-big'), t = el('div', '', 'bn-who'), n = el('div', '', 'bn-e'); if (this.shown.length && this.shown[k] !== now[k]) pic.classList.add('bn-new'); pic.append(picture(p)); t.append(el('small', k ? 'On' : 'Off'), el('b', nameOf(p)), el('span', line)); n.dataset.state = energyReadout(energy, false).state || 'fresh'; n.append(el('strong', String(Math.round(energy))), el('small', 'energy')); d.append(pic, t, n); return d; };
    if (seen) duel.append(large(seen, 0, seen.energy, half && !ask ? `${seen.role}. ${energyReadout(seen.energy, true).after} if ${about(seen.name, 'he')} stays.` : seen.role));
    if (seen && on) {
      duel.append(el('i', '', 'bn-arrow'), large(on, 1, ENERGY.full, on.role));
      for (const d of tradeDiff(seen, on)) { const q = el('span', '', d.value > 0 ? 'up' : 'down'); q.append(el('b', `${d.value > 0 ? '+' : '−'}${Math.abs(d.value)}`), el('small', NAMES[d.key])); deltas.append(q); }
      if (!deltas.childElementCount) deltas.append(el('p', 'Same numbers, fresh legs.'));
    }
    this.shown = now;
    for (const q of m.bench[0]) {
      const s = swaps.find((o) => o.on === q.number), taken = !ready(m).includes(q), near = seen && q === partner(m, seen) && !s, b = this.wire(document.createElement('button'), () => this.send(q)); b.className = 'bn-res'; b.disabled = !picking || taken; b.setAttribute('aria-pressed', String(q === on));
      b.append(framed(q), words(nameOf(q), taken ? 'On for the injured' : s && s.out !== seen?.id ? `On for ${nameOf(m.players[s.out])}` : near ? `${q.role}, ${q.role === seen.role ? 'same role' : 'closest'}` : q.role)); row.append(b);
    }
    change.append(duel, deltas, headed(picking ? about(seen!.name, 'Who comes on for him?') : ask ? (half ? 'On for the second half' : 'Waits for the next stoppage') : 'Reserves', left ? `${left} left, for the injured too` : 'None left for the injured'), row);

    const plan = el('div', '', 'bn-plan'), stats = el('div', '', 'bn-stats');
    if (half) {
      const cur: Tactics = m.squads[0].tactics ?? defaultTactics(m.squads[0].style); plan.append(headed('Second half plan'));
      for (const [k, name, ways] of PLAN) { const r = el('div', '', 'bn-line'); r.append(el('span', name)); r.setAttribute('role', 'group'); r.setAttribute('aria-label', name);
        for (const [v, word] of ways) { const b = this.wire(document.createElement('button'), () => { if (!picking) this.at = this.items.indexOf(b); if (cur[k] !== v) replan(m, 0, { ...cur, [k]: v }); this.told.press(); this.draw(); }); b.textContent = word; b.setAttribute('aria-pressed', String(cur[k] === v)); r.append(b); } plan.append(r); }
      if (this.tally) { stats.append(el('h3', 'First half')); for (const r of halfSummary(this.tally)) { const [a, b] = r.of, d = el('div'), unit = r.percent ? '%' : ''; d.style.setProperty('--a', a + b ? `${(a / (a + b)) * 100}%` : '50%'); d.append(el('b', `${a}${unit}`), el('span', r.name), el('b', `${b}${unit}`), el('i')); stats.append(d); } }
    }

    const foot = el('footer', '', 'bn-foot'), button = (id: string, word: string, press: () => void) => { const b = this.wire(document.createElement('button'), press); b.id = id; b.textContent = word; foot.append(b); return b; };
    if (picking) button('change-back', 'Back', () => this.back()); button('change-cards', 'Player cards', () => this.cards());
    const done = button('change-done', half ? 'Second half' : 'Play on', () => this.close()); done.className = 'bn-go'; if (swaps.length) done.append(el('small', `${swaps.length} ${swaps.length > 1 ? 'changes' : 'change'}`));

    Object.assign(box.dataset, { club: String(mine), mode: half ? 'half' : 'bench', step: picking ? 'on' : 'off' }); box.replaceChildren(top, floor, change, ...(half ? [plan, stats] : []), foot);
    const l = this.items; if (this.at < 0 || this.at >= l.length) this.at = l.length - 1; l[this.at].classList.add('on'); l[this.at].focus({ preventScroll: true });
  }

  act(a: Action): void {
    const l = this.items, c = l[this.at];
    if (a === 'back') { if (this.off < 0) this.close(); else this.back(); return; }
    // A thumb still hammering the shot when the half ends must not wave the bench away.
    if (a === 'ok') { if (performance.now() - this.since > 450) c.click(); return; }
    const bar = (b: HTMLElement) => !!b.closest('.bn-foot'), flat = a === 'left' || a === 'right', from: Box = c.getBoundingClientRect(), all = l.filter((b) => b !== c && !(flat && bar(b) !== bar(c))), to = all[nearest(from, all.map((b) => b.getBoundingClientRect()), a)];
    if (!to) { if (a === 'left' && this.off >= 0 && !bar(c)) this.back(); return; }
    // Down to the bar is the way out, wherever one stands. Up from it, on the bench, is the man one was looking at.
    this.go(this.off >= 0 ? l.indexOf(to) : bar(to) && !bar(c) ? l.length - 1 : bar(c) && !flat && !this.half ? this.men.findIndex((p) => p.id === this.last) : l.indexOf(to));
  }
  key(e: KeyboardEvent): void {
    if (this.told.bench(e.code)) { if (!e.repeat) this.close(); return; }
    const a = actionOf(e), here = document.activeElement as HTMLElement | null;
    // Tab also reaches what is not being read: what has the focus is what is pressed.
    if (a === 'ok' && here && !this.items.includes(here) && here.matches('#change button')) here.click(); else if (a) this.act(a);
  }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
