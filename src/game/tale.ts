import { PRINTED } from '../core/underworld';
import { LINE, TONES, afterFirst, rival, spoken, starOf, target, type Gauges, type Rival, type Story, type Tone } from '../core/story';
import { Stick, actionOf, type Action } from './menu';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text: string, cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
export const why = (r: Rival) => r.mark === 'ended' ? `Ended the career of ${r.over!.name}. Nobody here has forgotten.` : r.mark ? `Left his mark on ${r.over!.name}, for good.` : r.why === 'guilty' ? `Put ${r.over!.name} on the crane, and is not finished.` : r.why === 'heir' ? `${r.from!.name} put ${r.over!.name} on the crane. This one takes it from here.` : r.why === 'avenger' ? `You put ${r.over!.name} on the crane. This one wants a word.` : 'Heard every word.';
const signed = (n: number, name: string) => (n ? `${name} ${n > 0 ? '+' : '−'}${Math.abs(n)}` : ''), shift = ([h, t]: readonly [number, number]) => [signed(h, 'Hype'), signed(t, 'Heat')].filter(Boolean).join(', ');

/** The press, before a second match against the same club. */
export class Tale {
  private at = 0; private since = 0; /** A first tap on a card only shows where it leads. */ private peek = false; private s!: Story; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void; speak(t: Tone): void; leave(): void }) {}

  show(s: Story): void { this.s = s; this.since = performance.now(); this.stick.arm(); this.at = 0; this.draw(); $('tale').scrollTop = 0; }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#tale-acts button')]; }

  private draw(): void {
    const { s } = this, { first } = s, [a, b] = first.score, foe = rival(s), star = starOf(s);
    $('tale-title').textContent = foe ? 'BLOOD FEUD' : 'NO BLOOD YET';
    $('tale-news').replaceChildren(el('p', `${a === b ? 'Drawn' : a > b ? 'Won' : 'Lost'} ${a}-${b} last time. ${s.squads[1].club} again.`), ...first.hurt.map((h) => el('p', `${h.man.name}, ${h.man.role}, carried off by ${h.by.name}.`, h.team ? 'theirs' : 'ours')), el('p', foe ? `${foe.man.name}: ${why(foe)}` : 'Everybody walked off. Nobody has a score to settle, unless you ask for it.', 'foe'));
    const trap = s.trap; $('tale').dataset.trap = String(!!trap); $('tale-ask').textContent = trap ? `“${trap.ask}”` : 'WHAT DO YOU TELL THE PRESS?';
    $('tale-acts').replaceChildren(...([...(trap ? ['Deflect'] : []), 'Respectful', 'Cocky', 'Aggressive'] as Tone[]).map((t) => {
      const c = el('button', ''), k = TONES[t], r = rival(s, t), heat = spoken(s, t).heat; c.dataset.tone = t;
      c.append(el('b', t), el('q', k.quote(star, target(s)?.name)), el('span', `Now: ${shift(k.now)}`));
      if (t === 'Deflect') c.append(el('span', trap!.fall ? `League Scrutiny −${trap!.fall} tonight.` : 'The league is not impressed any more.'), el('small', trap!.print ? `They print their own version: Hype −${PRINTED}.` : trap!.row ? 'Once more after this, and they print their own version.' : 'No promise. It wears off if you say nothing again.', trap!.print ? 'lie' : ''));
      else { c.append(el('span', `Promise: ${k.promise(star, target(s)?.name)}.`), el('small', `Kept: ${shift(k.kept)}. Broken: ${shift(k.broken)}.`)); if (trap) c.append(el('small', `And a lie: ${trap.odds} times in 100 they find out. Hype −${PRINTED}.`, 'lie')); }
      c.append(el('em', r ? `${r.man.name} comes ${heat > LINE ? 'again and again' : heat > 50 ? 'for you' : 'now and then'}.` : 'Nobody comes for you.'));
      c.onclick = () => { if (this.peek) { this.peek = false; this.go(this.items.indexOf(c)); return; } if (this.ready) { this.told.press(); this.told.speak(t); } }; return c;
    }));
    this.items.forEach((c, i) => { c.onpointerdown = (e) => { this.peek = e.pointerType !== 'mouse' && this.at !== i && !!c.dataset.tone; }; c.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(i); }; c.onfocus = () => this.go(i); }); this.mark();
  }
  /** Two gauges. Lit: where things stand. Hollow: where the words under the cursor would take them. */
  private gauges(): void {
    const { s } = this, tone = this.items[this.at]?.dataset.tone as Tone | undefined, now: Gauges = afterFirst(s), next = tone ? spoken(s, tone) : now;
    const bar = (name: string, v: number, w: number, over: string) => {
      const d = el('div', '', `${name === 'HEAT' ? 'heat' : ''}${(name === 'HEAT' ? w > LINE : w >= LINE) ? ' lit' : ''}`.trim()), i = el('i', '', 'gauge-bar mark'); i.style.setProperty('--now', `${Math.min(v, w)}%`); i.style.setProperty('--next', `${Math.max(v, w)}%`); i.dataset.down = String(w < v);
      d.append(el('b', name), el('strong', v === w ? String(v) : `${v} → ${w}`), i, el('span', over)); return d;
    };
    const hype = next.hype >= LINE, heat = next.heat > LINE;
    $('tale-gauges').replaceChildren(bar('CROWD HYPE', now.hype, next.hype, s.away ? 'Your crowd, at your next home match' : hype ? 'The crowd carries you: breath back faster, easier Link-Ups' : 'From 75, the crowd carries your men'), bar('HEAT', now.heat, next.heat, heat ? 'Bad blood: men break more easily, on both sides' : 'Above 75, men break more easily'));
  }
  private get ready(): boolean { return performance.now() - this.since > 450; }
  private mark(): void { this.items.forEach((c, i) => c.classList.toggle('on', i === this.at)); this.items[this.at]?.focus({ preventScroll: true }); this.items[this.at]?.scrollIntoView({ block: 'nearest' }); this.gauges(); }
  private go(i: number): void { if (i === this.at || i < 0 || i >= this.items.length) return; this.at = i; this.told.tick(); this.mark(); }
  act(a: Action): void {
    const n = this.items.length;
    if (a === 'back') { this.told.leave(); return; } if (a === 'ok') { this.items[this.at]?.click(); return; }
    this.go((this.at + (a === 'up' || a === 'left' ? n - 1 : 1)) % n);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
