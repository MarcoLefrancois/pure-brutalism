import { LINE, TONES, afterFirst, doubtful, headline, kept, lineups, rival, settled, spoken, starOf, target, type Gauges, type Rival, type Story, type Tone } from '../core/story';
import { Stick, actionOf, type Action } from './menu';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text: string, cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
export const why = (r: Rival) => r.why === 'guilty' ? `He put ${r.over!.name} on the crane. He is not finished.` : r.why === 'heir' ? `${r.from!.name} put ${r.over!.name} on the crane. He takes it from here.` : r.why === 'avenger' ? `You put ${r.over!.name} on the crane. He wants a word.` : 'He heard you.';
const signed = (n: number, name: string) => (n ? `${name} ${n > 0 ? '+' : '−'}${Math.abs(n)}` : ''), shift = ([h, t]: readonly [number, number]) => [signed(h, 'Hype'), signed(t, 'Heat')].filter(Boolean).join(', ');

/** The page between two matches, and the one after the last. */
export class Tale {
  private at = 0; private since = 0; /** A first tap on a card only shows where it leads. */ private peek = false; private s!: Story; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void; changed(): void; speak(t: Tone): void; leave(): void }) {}

  show(s: Story): void { this.s = s; this.since = performance.now(); this.stick.arm(); this.at = s.second ? 0 : doubtful(s).length; this.draw(); $('tale').scrollTop = 0; }
  private get done(): boolean { return !!this.s.second; }
  private get men(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#tale-men button')]; }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#tale-men button, #tale-acts button')]; }

  private draw(): void {
    const { s } = this, first = s.first!, [a, b] = (s.second ?? first).score; $('tale').dataset.end = String(this.done); delete $('tale').dataset.kept; $('tale-men').replaceChildren();
    if (this.done) {
      const ok = kept(s), t = TONES[s.tone!]; $('tale').dataset.kept = String(ok); $('tale-title').textContent = ok ? 'PROMISE KEPT' : 'PROMISE BROKEN'; $('tale-ask').textContent = '';
      $('tale-news').replaceChildren(el('p', `${s.tone}: “${t.promise(starOf(s), target(s)?.name)}.” ${shift(ok ? t.kept : t.broken)}.`), el('blockquote', headline(s)));
      const go = el('button', 'BACK TO THE TITLE'); go.onclick = () => { if (this.ready) { this.told.press(); this.told.leave(); } }; $('tale-acts').replaceChildren(go);
    } else {
      const foe = rival(s), lines = first.hurt.map((h) => el('p', `${h.man.name}, ${h.man.role}, carried off by ${h.by.name}. ${h.grave ? 'Out of the next match' : h.team ? 'He rests' : 'A light one'}.`, h.team ? 'theirs' : 'ours'));
      $('tale-title').textContent = foe ? 'BLOOD FEUD' : 'NO BLOOD YET';
      $('tale-news').replaceChildren(el('p', `${a === b ? 'Drawn' : a > b ? 'Won' : 'Lost'} ${a}-${b}. Same club, next match.`), ...lines, el('p', foe ? `${foe.man.name}: ${why(foe)}` : 'Everybody walked off. Nobody has a score to settle, unless you ask for it.', 'foe'));
      const nine = lineups(s)[0];
      $('tale-men').replaceChildren(...doubtful(s).map((h) => {
        const n = h.man.number, plays = [...nine.members, ...nine.bench!].find((q) => q.number === n), asked = s.play.includes(n), c = el('button', ''); c.setAttribute('aria-pressed', String(asked));
        c.append(el('b', h.man.name), el('span', asked ? 'PLAYS HURT' : plays ? 'NO ONE LEFT TO REPLACE HIM' : 'RESTS'), el('small', asked || plays ? 'Starts at 60 energy, breaks sooner. Press to rest him.' : `${h.starter ? 'A reserve takes his place' : 'One man less on the bench'}. Press to play him hurt.`));
        c.onclick = () => { if (!this.ready) return; s.play = asked ? s.play.filter((q) => q !== n) : [...s.play, n]; this.told.press(); this.told.changed(); this.draw(); }; return c;
      }));
      $('tale-ask').textContent = 'WHAT DO YOU TELL THE PRESS?'; const star = starOf(s);
      $('tale-acts').replaceChildren(...(Object.keys(TONES) as Tone[]).map((t) => {
        const c = el('button', ''), k = TONES[t], r = rival(s, t), heat = spoken(s, t).heat; c.dataset.tone = t;
        c.append(el('b', t), el('q', k.quote(star, target(s)?.name)), el('span', `Now: ${shift(k.now)}`), el('span', `Promise: ${k.promise(star, target(s)?.name)}.`), el('small', `Kept: ${shift(k.kept)}. Broken: ${shift(k.broken)}.`), el('em', r ? `${r.man.name} comes ${heat > LINE ? 'again and again' : heat > 50 ? 'for you' : 'now and then'}.` : 'Nobody comes for you.'));
        c.onclick = () => { if (this.peek) { this.peek = false; this.go(this.items.indexOf(c)); return; } if (this.ready) { this.told.press(); this.told.speak(t); } }; return c;
      }));
    }
    this.items.forEach((c, i) => { c.onpointerdown = (e) => { this.peek = e.pointerType !== 'mouse' && this.at !== i && !!c.dataset.tone; }; c.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(i); }; c.onfocus = () => this.go(i); }); this.mark();
  }
  /** Two gauges. Lit: where things stand. Hollow: where the words under the cursor would take them. */
  private gauges(): void {
    const { s } = this, tone = this.items[this.at]?.dataset.tone as Tone | undefined, now: Gauges = this.done ? settled(s) : afterFirst(s), next = this.done || !tone ? now : spoken(s, tone);
    const bar = (name: string, v: number, w: number, over: string) => {
      const d = el('div', '', name === 'HEAT' ? 'heat' : ''), i = el('i', ''); i.style.setProperty('--now', `${Math.min(v, w)}%`); i.style.setProperty('--next', `${Math.max(v, w)}%`); i.dataset.down = String(w < v);
      d.append(el('b', name), el('strong', v === w ? String(v) : `${v} → ${w}`), i, el('span', over)); return d;
    };
    const hype = next.hype >= LINE, heat = next.heat > LINE;
    $('tale-gauges').replaceChildren(bar('CROWD HYPE', now.hype, next.hype, this.done ? '' : hype ? 'The crowd carries you: breath back faster, cheaper Link-Ups' : 'From 75, the crowd carries your men'), bar('HEAT', now.heat, next.heat, this.done ? '' : heat ? 'Bad blood: men break more easily, on both sides' : 'Above 75, men break more easily'));
  }
  private get ready(): boolean { return performance.now() - this.since > 450; }
  private mark(): void { this.items.forEach((c, i) => c.classList.toggle('on', i === this.at)); this.items[this.at]?.focus({ preventScroll: true }); this.items[this.at]?.scrollIntoView({ block: 'nearest' }); this.gauges(); }
  private go(i: number): void { if (i === this.at || i < 0 || i >= this.items.length) return; this.at = i; this.told.tick(); this.mark(); }
  act(a: Action): void {
    const n = this.items.length, m = this.men.length, up = this.at < m;
    if (a === 'back') { this.told.leave(); return; } if (a === 'ok') { this.items[this.at]?.click(); return; }
    // Two rows: the men above, the words below. Side to side stays in the row.
    if (a === 'up' || a === 'down') { if (m && !this.done) this.go(up ? m : 0); else this.go((this.at + (a === 'up' ? n - 1 : 1)) % n); return; }
    const from = up ? 0 : m, size = up ? m : n - m; this.go(from + ((this.at - from + (a === 'left' ? size - 1 : 1)) % size));
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
