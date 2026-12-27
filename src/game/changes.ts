import { COACH, canLeave, cancel, closest, order } from '../core/coach';
import { ENERGY, replan, type Match, type Player } from '../core/match';
import type { Season } from '../core/season';
import type { Attributes, Member } from '../core/squads';
import { shirtOf } from '../core/squads';
import { PLAYABLE } from '../core/invited';
import { defaultTactics, type BaseStrategy, type Formation, type Tactics, type TrailingPlan } from '../core/tactics';
import { rows, type Tally } from '../core/tally';
import type { Shown } from './card';
import { Stick, actionOf, type Action } from './menu';
import { face, pictured } from './versus';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

export interface Delta { key: keyof Attributes; value: number }
/** Two largest gains and two largest drops when `on` replaces `off`. */
export function tradeDiff(off: Pick<Player, 'attr'>, on: Pick<Member, 'attr'>): Delta[] {
  const keys: (keyof Attributes)[] = ['AGR', 'ATT', 'DEF', 'SPD', 'THR', 'POW', 'STA', 'INT'];
  const d = keys.map((key) => ({ key, value: on.attr[key] - off.attr[key] })).sort((a, b) => b.value - a.value);
  return [...d.filter((q) => q.value > 0).slice(0, 2), ...d.filter((q) => q.value < 0).slice(-2).reverse()];
}

export interface EnergyReadout { now: number; after: number; state: '' | 'tired' | 'low'; text: string }
/** Current energy and post-rest recovery preview for half time. */
export function energyReadout(energy: number, half: boolean): EnergyReadout {
  const now = Math.max(0, Math.min(ENERGY.full, Math.round(energy)));
  const after = half ? Math.min(ENERGY.full, now + ENERGY.rest) : now;
  const state: '' | 'tired' | 'low' = now < ENERGY.low ? 'low' : now < ENERGY.tires ? 'tired' : '';
  return { now, after, state, text: half && after > now ? `${now}→${after}` : String(now) };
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

/** The plan of half time: rows of three, between the men and the bar. */
export const PLAN = { rows: 3, wide: 3 };
/** Where the mark goes from `at` in a list of `men`, then the plan, then PLAYER CARDS and the way out. Up and down change row, left and right change choice. Undefined when the plan has nothing to say. */
export function planStep(at: number, men: number, a: Action): number | undefined {
  const k = at - men, all = PLAN.rows * PLAN.wide, col = k % PLAN.wide;
  if (k === -1 && a === 'down') return men;
  if (k === all && a === 'up') return men + all - PLAN.wide;
  if (k < 0 || k >= all) return undefined;
  if (a === 'left') return col ? at - 1 : at; if (a === 'right') return col < PLAN.wide - 1 ? at + 1 : at;
  if (a === 'up') return k < PLAN.wide ? men - 1 : at - PLAN.wide;
  if (a === 'down') return k >= all - PLAN.wide ? men + all : at + PLAN.wide;
  return undefined;
}

/** The bench: who goes off, then who comes on. The match waits behind it. */
export class Changes {
  on = false; private m!: Match; private half = false; private tally?: Tally; private off = -1; private at = 0;
  /** The last starter looked at (defaults to the most worn player on the floor). */
  private last = 0; private since = 0; private readonly stick = new Stick();

  constructor(private readonly told: { /** The one being played, if any. */ season(): Season | undefined; tick(): void; press(): void; closed(): void; cards(list: Shown[], at: number): void; /** Is it the button of the bench, as chosen in CONTROLS? */ bench(code: string): boolean }) {
    $('change-cards').onclick = () => this.cards();
    $('change-cards').onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(this.items.indexOf($('change-cards'))); };
    $('change-cards').onfocus = () => this.reach($('change-cards'));
    $('change-done').onclick = () => this.close();
    $('change-done').onfocus = () => this.reach($('change-done'));
    $('change-done').onpointermove = () => { if (this.off < 0) this.go(this.items.length - 1); };
  }

  open(m: Match, half = false, tally?: Tally): void {
    if (this.on || !m.bench[0].length) return;
    this.on = true; this.m = m; this.half = half; this.tally = tally; this.off = -1; this.since = performance.now(); this.stick.arm();
    const box = $('change'); box.hidden = false; box.dataset.mode = half ? 'half' : 'bench';
    $('change-title').textContent = half ? 'HALF TIME' : 'BENCH';
    $('change-note').textContent = half
      ? `+${ENERGY.rest} rest for those who stay. A reserve enters at ${ENERGY.full} and stays on.`
      : `Changes happen at the next stoppage. A reserve enters at ${ENERGY.full} and stays on.`;
    const men = this.men;
    this.last = men.reduce((b, p, i) => (p.energy < men[b].energy ? i : b), 0);
    this.at = half ? this.out : this.last;
    this.draw();
  }
  close(): void { if (!this.on) return; this.on = false; $('change').hidden = true; this.told.press(); this.told.closed(); }

  private get men(): Player[] { return this.m.players.filter((p) => p.team === 0 && canLeave(this.m, p)); }
  /** The place of the way out in `items`, whether they are drawn yet or not. */
  private get out(): number { return this.men.length + (this.half ? PLAN.rows * PLAN.wide : 0) + 1; }
  /** The column being read: the men on the floor, the plan of half time and the way out, or the reserves. */
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>(this.off < 0 ? '#change-off button, #change-tactics button, #change-cards, #change-done' : '#change-on button, #change-cards')]; }
  /** Those on the floor, then the reserves. The man going off is the one the others are measured with. */
  private cards(): void {
    const { m } = this, men = this.men, squad = m.squads[0], club = PLAYABLE.findIndex((c) => c.club === squad.club), known = [...squad.members, ...(squad.bench ?? [])], season = this.told.season(), at = this.off < 0 ? this.last : men.findIndex((p) => p.id === this.off);
    this.told.press();
    this.told.cards([
      ...men.map((p) => ({ man: { ...known.find((q) => q.number === p.number), role: p.role, number: p.number, name: p.name, home: p.home, attr: p.bare ?? p.attr, implant: p.implant }, club, season, energy: p.energy, state: p.hurt ? 'Plays hurt' : '', where: 'On the floor', post: 'On the floor' })),
      ...m.bench[0].map((q) => ({ man: q, club, season, energy: ENERGY.full, where: 'On the bench', post: 'Bench' })),
    ], Math.max(0, at));
  }
  private go(i: number): void { if (i === this.at || i < 0) return; this.at = i; if (this.off < 0 && i < this.men.length) this.last = i; this.told.tick(); this.draw(); }
  /** Tab moves the mark too. Not a finger or the mouse: the list is drawn again, and the button under them would be gone before the click. */
  private reach(b: HTMLElement): void { if (b.matches(':focus-visible')) this.go(this.items.indexOf(b)); }
  private pick(p: Player): void {
    this.told.press();
    if (this.m.swaps[0].some((s) => s.out === p.id)) { cancel(this.m, 0, p.id); this.draw(); return; }
    this.off = p.id;
    const best = closest(this.m, p);
    this.at = Math.max(0, this.m.bench[0].findIndex((q) => q === best));
    this.draw();
  }
  private send(q: Member): void {
    if (this.off < 0) return;
    const ok = order(this.m, 0, { out: this.off, on: q.number }); this.told.press();
    if (!ok) return;
    this.off = -1; this.at = this.out; this.draw();
  }

  private draw(): void {
    const { m, half } = this, men = this.men, club = PLAYABLE.findIndex((o) => o.club === m.squads[0].club);
    const seen = this.off >= 0 ? m.players[this.off] : (this.at < men.length ? men[this.at] : men[this.last]);
    const swaps = m.swaps[0].length, total = m.bench[0].length;

    $('change-score').replaceChildren(
      el('span', m.squads[0].short, 'a'),
      el('strong', String(m.score[0])),
      el('em', '–'),
      el('strong', String(m.score[1])),
      el('span', m.squads[1].short, 'b'),
    );
    const subs = $('change-subs');
    subs.textContent = `${swaps} / ${total} SUBS`;
    subs.dataset.used = swaps ? 'yes' : '';

    $('change-off').replaceChildren(...men.map((p, i) => {
      const s = m.swaps[0].find((q) => q.out === p.id), on = m.bench[0].find((q) => q.number === s?.on);
      const b = document.createElement('button');
      b.onclick = () => { this.off = -1; this.at = this.last = i; this.pick(p); };
      b.onpointermove = (e) => { if (e.pointerType === 'mouse' && this.off < 0) this.go(i); };
      b.onfocus = () => this.reach(b);

      const pic = el('i', '', 'mini-face');
      if (club >= 0 && pictured(p, club)) pic.style.backgroundImage = `url("${face(p.name!, club, this.told.season())}")`;
      else { pic.classList.add('fallback'); pic.textContent = String(shirtOf(p)); }

      const who = el('div', '', 'who');
      const name = el('b'); name.append(el('em', String(shirtOf(p)), 'num'), document.createTextNode(` ${p.name ?? p.role}`));
      const meta = el('span', '', 'sub');
      if (on) meta.append(el('em', `→ #${shirtOf(on)} ${on.name ?? on.role}`, 'swap-tag'));
      else {
        meta.append(document.createTextNode(p.role));
        if (p.hurt) meta.append(el('mark', 'HURT', 'hurt'));
      }
      who.append(name, meta);

      const e = energyReadout(p.energy, half);
      const nrg = el('div', '', 'nrg');
      const bar = el('i', '', 'bar');
      bar.style.setProperty('--left', String(e.now / ENERGY.full));
      bar.style.setProperty('--after', String(e.after / ENERGY.full));
      bar.dataset.state = e.state;
      bar.title = half && e.after > e.now ? `Energy ${e.now} → ${e.after} after rest` : `Energy ${e.now}`;
      const val = el('small', e.text, 'val');
      val.dataset.state = e.state;
      nrg.append(bar, val);

      b.append(pic, who, nrg);
      b.classList.toggle('asked', !!on);
      b.classList.toggle('picked', this.off === p.id);
      return b;
    }));

    $('change-on').replaceChildren(...m.bench[0].map((q, i) => {
      const s = m.swaps[0].find((o) => o.on === q.number);
      const b = document.createElement('button');
      b.onclick = () => this.send(q);
      b.onpointermove = (e) => { if (e.pointerType === 'mouse' && this.off >= 0) this.go(i); };
      b.onfocus = () => this.reach(b);

      if (club >= 0 && pictured(q, club)) {
        const f = el('i', '', 'face');
        f.style.backgroundImage = `url("${face(q.name!, club, this.told.season())}")`;
        b.append(f);
        b.classList.add('faced');
      }
      const info = el('div', '', 'info');
      const top = el('div', '', 'top');
      const name = el('b'); name.append(el('em', String(shirtOf(q)), 'num'), document.createTextNode(` ${q.name ?? q.role}`));
      top.append(name, el('em', q.role, 'role-tag'));
      info.append(top);

      if (s) {
        const outP = m.players[s.out];
        info.append(el('span', `ON FOR #${shirtOf(outP)} ${outP.name ?? outP.role}`, 'swap-tag'));
      } else if (seen) {
        const deltas = tradeDiff(seen, q), row = el('div', '', 'deltas');
        if (deltas.length) {
          for (const d of deltas) row.append(el('span', `${d.value > 0 ? '+' : '−'}${Math.abs(d.value)} ${d.key}`, d.value > 0 ? 'up' : 'dn'));
        } else row.append(el('span', 'Same profile · fresh 100', 'same'));
        info.append(row);
      }
      b.append(info);
      b.classList.toggle('asked', !!s);
      b.disabled = this.off < 0;
      return b;
    }));

    const statsBox = $('change-stats');
    if (this.tally) {
      statsBox.hidden = false;
      const list = el('div', '', 'stat-rows');
      for (const r of halfSummary(this.tally)) {
        const [a, b] = r.of, sum = a + b;
        const row = el('div', '', !sum ? 'none' : a > b ? 'more-a' : b > a ? 'more-b' : '');
        const show = (n: number) => (r.percent ? `${n}%` : String(n));
        const bar = el('i'); bar.style.setProperty('--a', String(sum ? a / sum : 0.5));
        row.append(el('b', show(a)), el('span', r.name), el('b', show(b)), bar);
        list.append(row);
      }
      statsBox.replaceChildren(el('h4', half ? '1ST HALF' : 'MATCH SO FAR'), list);
    } else statsBox.hidden = true;

    const tacBox = $('change-tactics');
    if (half) {
      tacBox.hidden = false;
      const cur: Tactics = m.squads[0].tactics ?? defaultTactics(m.squads[0].style);
      const set = (patch: Partial<Tactics>, b: HTMLElement) => { if (this.off < 0) this.at = this.items.indexOf(b); if (Object.entries(patch).some(([k, v]) => cur[k as keyof Tactics] !== v)) replan(m, 0, { ...cur, ...patch }); this.told.press(); this.draw(); };
      const row = <T extends string>(lbl: string, opts: [T, string][], active: T, pick: (v: T, b: HTMLElement) => void) => {
        const d = el('div', '', 'ht-row'), g = el('div', '', 'ht-btns');
        d.append(el('span', lbl), g);
        for (const [v, name] of opts) {
          const b = el('button', name, 'ht-btn') as HTMLButtonElement;
          b.type = 'button'; b.setAttribute('aria-pressed', String(active === v));
          b.onclick = () => pick(v, b);
          b.onpointermove = (e) => { if (e.pointerType === 'mouse' && this.off < 0) this.go(this.items.indexOf(b)); };
          b.onfocus = () => this.reach(b);
          g.append(b);
        }
        return d;
      };
      tacBox.replaceChildren(
        el('h4', '2ND HALF PLAN'),
        row<Formation>('Formation', [['compact-zone', 'Zone'], ['man-to-man', 'Man'], ['trap-counter', 'Trap']], cur.formation, (formation, b) => set({ formation }, b)),
        row<BaseStrategy>('Strategy', [['balanced', 'Balanced'], ['tempo', 'Tempo'], ['pack-press', 'Press']], cur.strategy, (strategy, b) => set({ strategy }, b)),
        row<TrailingPlan>('Trailing', [['hold-shape', 'Hold'], ['unleash-pack', 'Unleash'], ['direct-play', 'Direct']], cur.trailing, (trailing, b) => set({ trailing }, b)),
      );
    } else { tacBox.hidden = true; tacBox.replaceChildren(); }

    const picking = this.off >= 0, offP = picking ? m.players[this.off] : undefined;
    $('change').dataset.step = picking ? 'on' : 'off';
    $('change-ask').textContent = picking ? `OFF · #${shirtOf(offP!)} ${offP!.name ?? offP!.role}` : 'WHO GOES OFF?';
    $('change-off-meta').textContent = half ? `+${ENERGY.rest} REST` : 'ENERGY';
    $('change-bench-title').textContent = picking ? 'PICK REPLACEMENT' : 'RESERVES';
    $('change-on-meta').textContent = seen ? `VS #${shirtOf(seen)} ${(seen.name ?? seen.role).toUpperCase()}` : `${ENERGY.full} ENERGY`;

    const doneLabel = half ? '2ND HALF' : 'PLAY ON';
    $('change-done').textContent = swaps ? `${doneLabel} · ${swaps} ${swaps > 1 ? 'SUBS' : 'SUB'}` : doneLabel;

    const l = this.items;
    $('change-cards').classList.remove('on');
    l.forEach((b, i) => b.classList.toggle('on', i === this.at));
    $('change-done').classList.toggle('on', !picking && this.at === l.length - 1);
    l[this.at]?.focus({ preventScroll: true });
    if (picking) $('change-on').scrollIntoView({ block: 'nearest' });
    l[this.at]?.scrollIntoView({ block: 'nearest' });
  }

  act(a: Action): void {
    const n = this.items.length, on = this.half && this.off < 0 ? planStep(this.at, this.men.length, a) : undefined;
    if (on !== undefined) { this.go(on); return; }
    if (a === 'up' || a === 'down') this.go((this.at + (a === 'up' ? n - 1 : 1)) % n);
    else if (a === 'right' && this.off < 0 && this.at < this.men.length) this.items[this.at].click();
    else if (a === 'back' || (a === 'left' && this.off >= 0)) {
      if (this.off < 0) { this.close(); return; }
      this.at = Math.max(0, this.men.findIndex((p) => p.id === this.off));
      this.off = -1; this.told.tick(); this.draw();
    }
    // A thumb still hammering the shot when the half ends must not wave the bench away.
    else if (a === 'ok' && performance.now() - this.since > 450) this.items[this.at].click();
  }
  key(e: KeyboardEvent): void {
    if (this.told.bench(e.code)) { if (!e.repeat) this.close(); return; }
    const a = actionOf(e), here = document.activeElement as HTMLElement | null;
    // Tab also reaches the column that is not being read: what has the focus is what is pressed.
    if (a === 'ok' && here && !this.items.includes(here) && here.matches('#change button')) here.click(); else if (a) this.act(a);
  }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}

/** Somebody is running on nothing and there is a man to replace him. */
export const calls = (m: Match) => m.bench[0].length > m.swaps[0].length && m.players.some((p) => p.team === 0 && canLeave(m, p) && p.energy < COACH.spent && !m.swaps[0].some((s) => s.out === p.id));
