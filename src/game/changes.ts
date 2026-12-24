import { COACH, canLeave, cancel, closest, order } from '../core/coach';
import { ENERGY, type Match, type Player } from '../core/match';
import type { Attributes, Member } from '../core/squads';
import type { Shown } from './card';
import { Stick, actionOf, type Action } from './menu';
import { CLUBS } from '../core/squads';
import { face, pictured } from './versus';

const $ = (id: string) => document.getElementById(id)!;
const NAMES: Record<keyof Attributes, string> = { AGR: 'aggression', ATT: 'attack', DEF: 'defence', SPD: 'speed', THR: 'throwing', POW: 'power', STA: 'stamina', INT: 'intelligence' };
/** What the team wins and loses with the change, the two largest of each. */
function trade(off: Player, on: Member): string {
  const d = (Object.keys(NAMES) as (keyof Attributes)[]).map((k) => ({ k, v: on.attr[k] - off.attr[k] })).sort((a, b) => b.v - a.v), up = d.filter((q) => q.v > 0).slice(0, 2), down = d.filter((q) => q.v < 0).slice(-2).reverse();
  return up.length + down.length ? [...up, ...down].map((q) => `${q.v > 0 ? '+' : '−'}${Math.abs(q.v)} ${NAMES[q.k]}`).join(', ') : 'Same profile, fresh legs';
}

/** The bench: who goes off, then who comes on. The match waits behind it. */
export class Changes {
  on = false; private m!: Match; private off = -1; private at = 0; /** The last man looked at. */ private last = 0; private since = 0; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void; closed(): void; cards(list: Shown[], at: number): void }) { $('change-cards').onclick = () => this.cards(); $('change-cards').onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(this.items.indexOf($('change-cards'))); }; $('change-done').onclick = () => this.close(); $('change-done').onpointermove = () => { if (this.off < 0) this.go(this.items.length - 1); }; }

  open(m: Match, half = false): void {
    if (this.on || !m.bench[0].length) return;
    this.on = true; this.m = m; this.off = -1; this.since = performance.now(); this.stick.arm(); $('change').hidden = false; $('change-title').textContent = half ? 'HALF TIME' : 'BENCH';
    $('change-note').textContent = half ? `The nine get ${ENERGY.rest} energy back. A reserve comes on with ${ENERGY.full}, and stays on.` : `Changes are made at the next stoppage. A reserve comes on with ${ENERGY.full}, and stays on.`;
    const men = this.men; this.last = men.reduce((b, p, i) => (p.energy < men[b].energy ? i : b), 0); this.at = half ? men.length + 1 : this.last; this.draw();
  }
  close(): void { if (!this.on) return; this.on = false; $('change').hidden = true; this.told.press(); this.told.closed(); }

  private get men(): Player[] { return this.m.players.filter((p) => p.team === 0 && canLeave(this.m, p)); }
  /** The column being read: the men on the floor and the way out, or the reserves. */
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>(this.off < 0 ? '#change-off button, #change-cards, #change-done' : '#change-on button, #change-cards')]; }
  /** Those on the floor, then the reserves. The man going off is the one the others are measured with. */
  private cards(): void {
    const { m } = this, men = this.men, squad = m.squads[0], club = CLUBS.findIndex((c) => c.club === squad.club), known = [...squad.members, ...(squad.bench ?? [])], at = this.off < 0 ? this.last : men.findIndex((p) => p.id === this.off);
    this.told.press(); this.told.cards([...men.map((p) => ({ man: { ...known.find((q) => q.number === p.number), role: p.role, number: p.number, name: p.name, home: p.home, attr: p.bare ?? p.attr, implant: p.implant }, club, energy: p.energy, state: p.hurt ? 'Plays hurt' : '', where: 'On the floor', post: 'On the floor' })), ...m.bench[0].map((q) => ({ man: q, club, energy: ENERGY.full, where: 'On the bench', post: 'Bench' }))], Math.max(0, at));
  }
  private go(i: number): void { if (i === this.at || i < 0) return; this.at = i; if (this.off < 0 && i < this.men.length) this.last = i; this.told.tick(); this.draw(); }
  private pick(p: Player): void {
    this.told.press(); if (this.m.swaps[0].some((s) => s.out === p.id)) { cancel(this.m, 0, p.id); this.draw(); return; }
    this.off = p.id; const best = closest(this.m, p); this.at = Math.max(0, this.m.bench[0].findIndex((q) => q === best)); this.draw();
  }
  private send(q: Member): void {
    if (this.off < 0) return; const ok = order(this.m, 0, { out: this.off, on: q.number }); this.told.press(); if (!ok) return;
    this.off = -1; this.at = this.men.length + 1; this.draw();
  }
  private draw(): void {
    const { m } = this, men = this.men, seen = this.off >= 0 ? m.players[this.off] : men[this.at];
    const row = (label: string, note: string, act: () => void, over: () => void) => { const b = document.createElement('button'), n = document.createElement('b'), s = document.createElement('span'); n.textContent = label; s.textContent = note; b.append(n, s); b.onclick = act; b.onpointermove = (e) => { if (e.pointerType === 'mouse') over(); }; return b; };
    $('change-off').replaceChildren(...men.map((p, i) => {
      const s = m.swaps[0].find((q) => q.out === p.id), on = m.bench[0].find((q) => q.number === s?.on);
      const b = row(`${p.number} ${p.name ?? p.role}`, on ? `${on.number} ${on.name ?? on.role} on` : p.name ? p.role : '', () => { this.off = -1; this.at = this.last = i; this.pick(p); }, () => { if (this.off < 0) this.go(i); });
      const bar = document.createElement('i'); bar.style.setProperty('--left', String(p.energy / ENERGY.full)); bar.dataset.state = p.energy < ENERGY.low ? 'low' : p.energy < ENERGY.tires ? 'tired' : ''; bar.title = `Energy ${Math.round(p.energy)}`; b.append(bar);
      b.classList.toggle('asked', !!on); b.classList.toggle('picked', this.off === p.id); return b;
    }));
    $('change-on').replaceChildren(...m.bench[0].map((q, i) => {
      const s = m.swaps[0].find((o) => o.on === q.number), b = row(`${q.number} ${q.name ?? q.role}`, s ? `On for ${m.players[s.out].number}` : seen ? `${q.role}. ${trade(seen, q)}` : q.role, () => this.send(q), () => { if (this.off >= 0) this.go(i); });
      const c = CLUBS.findIndex((o) => o.club === m.squads[0].club); if (pictured(q, c)) { const f = document.createElement('i'); f.className = 'face'; f.style.backgroundImage = `url("${face(q.name!, c)}")`; b.prepend(f); b.classList.add('faced'); }
      b.classList.toggle('asked', !!s); (b as HTMLButtonElement).disabled = this.off < 0; return b;
    }));
    $('change').dataset.step = this.off < 0 ? 'off' : 'on'; $('change-ask').textContent = this.off < 0 ? 'Who goes off?' : `Who comes on for ${m.players[this.off].name ?? m.players[this.off].number}?`;
    const l = this.items; $('change-cards').classList.remove('on'); l.forEach((b, i) => b.classList.toggle('on', i === this.at)); $('change-done').classList.toggle('on', this.off < 0 && this.at === l.length - 1); l[this.at]?.focus({ preventScroll: true }); if (this.off >= 0) $('change-on').scrollIntoView({ block: 'nearest' }); l[this.at]?.scrollIntoView({ block: 'nearest' });
  }
  act(a: Action): void {
    const n = this.items.length;
    if (a === 'up' || a === 'down') this.go((this.at + (a === 'up' ? n - 1 : 1)) % n);
    else if (a === 'back' || (a === 'left' && this.off >= 0)) { if (this.off < 0) { this.close(); return; } this.at = Math.max(0, this.men.findIndex((p) => p.id === this.off)); this.off = -1; this.told.tick(); this.draw(); }
    // A thumb still hammering the shot when the half ends must not wave the bench away.
    else if (a === 'ok' && performance.now() - this.since > 450) this.items[this.at].click();
  }
  key(e: KeyboardEvent): void {
    if (e.code === 'KeyB') { if (!e.repeat) this.close(); return; }
    const a = actionOf(e); if (a) this.act(a);
  }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
/** Somebody is running on nothing and there is a man to replace him. */
export const calls = (m: Match) => m.bench[0].length > m.swaps[0].length && m.players.some((p) => p.team === 0 && canLeave(m, p) && p.energy < COACH.spent && !m.swaps[0].some((s) => s.out === p.id));
