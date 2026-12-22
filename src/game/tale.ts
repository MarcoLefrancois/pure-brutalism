import { TONES, headline, kept, rival, type Rival, type Story, type Tone } from '../core/story';
import type { Squad } from '../core/squads';
import { Stick, actionOf, type Action } from './menu';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text: string, cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const WHY = (r: Rival) => r.why === 'guilty' ? `${r.man.name} put ${r.over!.name} on the crane. He is not finished.` : r.why === 'avenger' ? `You put ${r.over!.name} on the crane. ${r.man.name} wants a word.` : `${r.man.name} heard you.`;

/** The page between two matches, and the one after the last. */
export class Tale {
  private at = 0; private since = 0; private readonly stick = new Stick();
  constructor(private readonly foes: Squad, private readonly told: { tick(): void; press(): void; speak(t: Tone): void; leave(): void }) {}

  show(s: Story): void {
    const first = s.first!, done = s.second && s.tone, foe = rival(first, this.foes, s.tone); this.at = 0; this.since = performance.now(); this.stick.arm();
    const [a, b] = (done ? s.second! : first).score, line = $('tale-news'), acts = $('tale-acts'); $('tale').dataset.end = String(!!done);
    if (done) {
      const ok = kept(s.tone!, s.second!); $('tale').dataset.kept = String(ok);
      $('tale-title').textContent = ok ? 'PROMISE KEPT' : 'PROMISE BROKEN';
      line.replaceChildren(el('p', `${s.tone}: “${TONES[s.tone!].promise}.”`), el('blockquote', headline(s as Required<Story>, foe)));
      const go = el('button', 'BACK TO THE TITLE') as HTMLButtonElement; go.onclick = () => { this.told.press(); this.told.leave(); }; acts.replaceChildren(go); $('tale-ask').textContent = '';
    } else {
      delete $('tale').dataset.kept; $('tale-title').textContent = foe ? 'BLOOD FEUD' : 'NO BLOOD YET';
      line.replaceChildren(el('p', `${a === b ? 'Drawn' : a > b ? 'Won' : 'Lost'} ${a}-${b}. Same club, next match.`), ...first.hurt.map((h) => el('p', `${h.man.name}, ${h.man.role}, carried off. ${h.by.name} did it.`, h.team ? 'theirs' : 'ours')), el('p', foe ? WHY(foe) : 'Everybody walked off. Nobody has a score to settle, unless you ask for it.', 'foe'));
      $('tale-ask').textContent = 'WHAT DO YOU TELL THE PRESS?';
      acts.replaceChildren(...(Object.keys(TONES) as Tone[]).map((t) => {
        const c = document.createElement('button'), r = rival(first, this.foes, t); c.append(el('b', t), el('q', TONES[t].quote), el('span', `Promise: ${TONES[t].promise}.`), el('em', r ? `${r.man.name} comes for you.` : 'Nobody comes for you.'));
        c.onclick = () => { if (performance.now() - this.since < 450) return; this.told.press(); this.told.speak(t); }; return c;
      }));
    }
    this.items.forEach((c, i) => { c.onpointermove = () => this.go(i); c.onfocus = () => this.go(i); }); this.mark();
  }
  private get items(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#tale-acts button')]; }
  private mark(): void { this.items.forEach((c, i) => c.classList.toggle('on', i === this.at)); this.items[this.at]?.focus({ preventScroll: true }); }
  private go(i: number): void { if (i === this.at) return; this.at = i; this.told.tick(); this.mark(); }
  act(a: Action): void {
    const n = this.items.length;
    if (a === 'back') this.told.leave(); else if (a === 'ok') { if (performance.now() - this.since > 450) this.items[this.at].click(); }
    else this.go((this.at + (a === 'up' || a === 'left' ? n - 1 : 1)) % n);
  }
  key(e: KeyboardEvent): void { const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
