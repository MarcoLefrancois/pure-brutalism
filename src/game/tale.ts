import type { Season } from '../core/season';
import { shirtOf, CLUBS } from '../core/squads';
import { PRINTED } from '../core/underworld';
import { LINE, TONES, afterFirst, rival, spoken, starOf, target, type Gauges, type Rival, type Shift, type Story, type Tone } from '../core/story';
import { Stick, actionOf, type Action } from './menu';
import { nearest } from './compass';
import { face, pictured } from './versus';
import { about } from '../core/women';

const $ = (id: string) => document.getElementById(id)!;
const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

export const why = (r: Rival) => r.mark === 'ended' ? `Ended the career of ${r.over!.name}. Nobody here has forgotten.` : r.mark ? `Left ${about(r.man.name, 'his')} mark on ${r.over!.name}, for good.` : r.why === 'guilty' ? `Put ${r.over!.name} on the crane, and is not finished.` : r.why === 'heir' ? `${r.from!.name} put ${r.over!.name} on the crane. This one takes it from here.` : r.why === 'avenger' ? `You put ${r.over!.name} on the crane. This one wants a word.` : 'Heard every word.';

export interface ShiftToken { metric: 'HYPE' | 'HEAT'; delta: number; text: string }
/** Structured non-zero Hype / Heat deltas for immediate badges and outcome chips. */
export function shiftTokens([hype, heat]: Shift): ShiftToken[] {
  const out: ShiftToken[] = [];
  if (hype) out.push({ metric: 'HYPE', delta: hype, text: `HYPE ${hype > 0 ? '+' : '−'}${Math.abs(hype)}` });
  if (heat) out.push({ metric: 'HEAT', delta: heat, text: `HEAT ${heat > 0 ? '+' : '−'}${Math.abs(heat)}` });
  return out;
}
const shiftText = (s: Shift) => shiftTokens(s).map((q) => q.text).join(' · ') || 'NO CHANGE';

/** 0 = calm, 1 = occasional, 2 = active hunt, 3 = relentless Rivalry Night hunt. */
export function threatLevel(hasRival: boolean, heat: number): 0 | 1 | 2 | 3 {
  if (!hasRival) return 0;
  return heat > LINE ? 3 : heat > 50 ? 2 : 1;
}

/** What the button at the foot says: the answer it gives, or that there is none yet. */
export const saying = (t?: Tone): string => !t ? 'Pick an answer' : t === 'Deflect' ? 'Deflect' : `Be ${t.toLowerCase()}`;

/** The press, before a second match against the same club. A promise is not taken back: pick an answer, then say it. */
export class Tale {
  private at = 0; private since = 0; private picked?: Tone; private s!: Story; private season!: Season; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void; speak(t: Tone): void; leave(): void }) {
    $('tale-back').onclick = () => { if (this.ready) { this.told.press(); this.told.leave(); } };
    $('tale-say').onclick = () => { if (this.ready && this.picked) { this.told.press(); this.told.speak(this.picked); } };
    $('tale').addEventListener('keyup', (e) => { if (e.code === 'Space') e.preventDefault(); });
    for (const id of ['tale-back', 'tale-say']) { const b = $(id); b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(this.items.indexOf(b)); }; b.onfocus = () => this.go(this.items.indexOf(b)); }
  }

  show(s: Story, season: Season): void { this.s = s; this.season = season; this.since = performance.now(); this.stick.arm(); this.at = 0; this.picked = undefined; this.draw(); $('tale').scrollTop = 0; }
  private get cards(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#tale-acts button')]; }
  /** Everything the arrows reach: the answers, then the foot. */
  private get items(): HTMLElement[] { return [...this.cards, $('tale-back'), ...(this.picked ? [$('tale-say')] : [])]; }

  private draw(): void {
    const { s } = this, { first } = s, [a, b] = first.score, foe = rival(s), star = starOf(s), trap = s.trap;
    const foeClub = CLUBS.findIndex((c) => c.club === s.squads[1].club);
    const resultWord = a === b ? 'DRAWN' : a > b ? 'WON' : 'LOST';

    $('tale').dataset.trap = String(!!trap);
    $('tale').dataset.feud = String(!!foe);
    $('tale-title').textContent = foe ? 'BLOOD FEUD' : 'NO BLOOD YET';
    $('tale-sub').textContent = `${s.squads[1].club} again · ${s.away ? 'Away match' : 'Home match'}`;

    const pills: HTMLElement[] = [];
    const lastPill = el('span', `LAST MEETING · ${resultWord} ${a}–${b}`, 'pill');
    pills.push(lastPill);
    if (foe) pills.push(el('span', `RIVAL · #${shirtOf(foe.man)} ${foe.man.name.toUpperCase()}`, 'pill feud-pill'));
    if (trap) pills.push(el('span', 'PRESS TRAP', 'pill alarm'));
    $('tale-pills').replaceChildren(...pills);

    // Top-left steel plate: rival dossier (portrait or club crest + grudge reason + injury log).
    const newsBox = $('tale-news');
    const card = el('div', '', 'grudge-card');
    if (foeClub >= 0) card.dataset.club = String(foeClub);

    const media = el('div', '', 'grudge-media');
    const foeMember = foe ? [...s.squads[1].members, ...(s.squads[1].bench ?? [])].find((q) => q.number === foe.man.number) : undefined;
    if (foe && foeClub >= 0 && foeMember && pictured(foeMember, foeClub)) {
      const pic = el('i', '', 'grudge-face');
      pic.style.backgroundImage = `url("${face(foe.man.name, foeClub, this.season)}")`;
      media.append(pic, el('em', `#${shirtOf(foe.man)}`, 'num-tag'));
    } else {
      media.append(el('i', '', 'logo'));
    }

    const copy = el('div', '', 'grudge-copy');
    const whoRow = el('div', '', 'grudge-who');
    if (foe) {
      whoRow.append(el('b', foe.man.name), el('span', `${foe.man.role.toUpperCase()} · ${s.squads[1].short}`));
    } else {
      whoRow.append(el('b', s.squads[1].short), el('span', 'CLEAN FIRST MEETING'));
    }
    copy.append(whoRow, el('p', foe ? why(foe) : 'Everybody walked off. Nobody has a score to settle, unless you ask for it.', 'foe'));
    if (first.hurt.length) {
      const log = el('ul', '', 'hurt-list');
      for (const h of first.hurt) {
        const li = el('li', '', h.team ? 'theirs' : 'ours');
        li.append(el('strong', h.man.name), document.createTextNode(` (${h.man.role}) carried off by ${h.by.name}`));
        log.append(li);
      }
      copy.append(log);
    }
    card.append(media, copy);
    newsBox.replaceChildren(el('h3', foe ? 'THE GRUDGE' : 'LAST MEETING'), card);

    $('tale-ask').textContent = trap ? `“${trap.ask}”` : 'WHAT DO YOU TELL THE PRESS?';
    $('tale-hint').textContent = trap ? 'THE PRESS HAS SOMETHING ON YOU' : 'PICK AN ANSWER, THEN SAY IT';

    $('tale-acts').replaceChildren(...([...(trap ? ['Deflect'] : []), 'Respectful', 'Cocky', 'Aggressive'] as Tone[]).map((t) => {
      const c = el('button', ''), k = TONES[t], r = rival(s, t), heat = spoken(s, t).heat, lvl = threatLevel(!!r, heat);
      c.dataset.tone = t;

      const head = el('div', '', 'card-head');
      head.append(el('b', t), el('i', 'SELECTED', 'picked-tag'));
      const nowChips = el('div', '', 'now-chips');
      for (const tok of shiftTokens(k.now)) {
        const cls = tok.metric === 'HEAT' ? (tok.delta > 0 ? 'hot' : 'cool') : (tok.delta > 0 ? 'up' : 'dn');
        nowChips.append(el('span', tok.text, `chip ${cls}`));
      }
      head.append(nowChips);
      c.append(head, el('q', k.quote(star, target(s)?.name)));

      const body = el('div', '', 'card-body');
      if (t === 'Deflect') {
        body.append(el('span', trap!.fall ? `League Scrutiny −${trap!.fall} tonight.` : 'The league is not impressed any more.', 'promise'));
        body.append(el('small', trap!.print ? `They print their own version: Hype −${PRINTED}.` : trap!.row ? 'Once more after this, and they print their own version.' : 'No promise. It wears off if you say nothing again.', trap!.print ? 'lie' : 'note'));
      } else {
        const prom = el('div', '', 'promise');
        prom.append(el('span', 'PROMISE', 'k'), el('strong', `${k.promise(star, target(s)?.name)}.`));
        const out = el('div', '', 'outcomes');
        const ok = el('span', '', 'ok'); ok.append(el('b', 'KEPT'), document.createTextNode(` ${shiftText(k.kept)}`));
        const bad = el('span', '', 'bad'); bad.append(el('b', 'BROKEN'), document.createTextNode(` ${shiftText(k.broken)}`));
        out.append(ok, bad);
        body.append(prom, out);
        if (trap) body.append(el('small', `Lie risk: ${trap.odds}% they find out (Hype −${PRINTED}).`, 'lie'));
      }
      c.append(body);

      const foot = el('div', '', 'threat');
      foot.dataset.level = String(lvl);
      const pips = el('span', '', 'pips');
      for (let n = 1; n <= 3; n++) pips.append(el('i', '', n <= lvl ? 'on' : ''));
      const line = r ? `${r.man.name} comes ${heat > LINE ? 'again and again' : heat > 50 ? 'for you' : 'now and then'}.` : 'Nobody comes for you.';
      foot.append(pips, el('em', line));
      c.append(foot);

      c.onclick = () => { if (this.ready) { this.told.press(); this.pick(t); } };
      return c;
    }));

    this.cards.forEach((c, i) => {
      c.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(i); };
      c.onfocus = () => this.go(i);
    });
    this.offer(); this.mark();
  }

  private offer(): void { const b = $('tale-say') as HTMLButtonElement; b.textContent = saying(this.picked); b.disabled = !this.picked; this.cards.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.tone === this.picked))); }
  /** The answer is picked and nothing is said yet: the cursor goes to the button that says it. */
  private pick(t: Tone): void { this.picked = t; this.offer(); this.at = this.items.indexOf($('tale-say')); this.mark(); }

  /** Two gauges. Lit: where things stand. Hollow: where the words under the cursor, or the ones picked, would take them. */
  private gauges(): void {
    const { s } = this, tone = (this.items[this.at]?.dataset.tone as Tone | undefined) ?? this.picked, now: Gauges = afterFirst(s), next = tone ? spoken(s, tone) : now;
    const bar = (name: string, v: number, w: number, over: string) => {
      const isHeat = name === 'HEAT';
      const lit = isHeat ? w > LINE : w >= LINE;
      const d = el('div', '', `${isHeat ? 'heat' : 'hype'}${lit ? ' lit' : ''}`), i = el('i', '', 'gauge-bar mark');
      i.style.setProperty('--now', `${Math.min(v, w)}%`);
      i.style.setProperty('--next', `${Math.max(v, w)}%`);
      i.dataset.down = String(w < v);
      const val = el('strong', v === w ? String(v) : `${v} → ${w}`);
      if (w !== v) val.dataset.dir = w > v ? 'up' : 'down';
      const foot = el('div', '', 'g-foot');
      foot.append(el('span', over), el('u', String(LINE)));
      d.append(el('b', name), val, i, foot);
      return d;
    };
    const hype = next.hype >= LINE, heat = next.heat > LINE;
    $('tale-gauges').replaceChildren(
      bar('CROWD HYPE', now.hype, next.hype, s.away ? 'Your crowd, at your next home match' : hype ? 'The crowd carries you: breath back faster, easier Link-Ups' : 'From 75, the crowd carries your men'),
      bar('HEAT', now.heat, next.heat, heat ? 'Rivalry Night: men break more easily, on both sides' : 'Above 75, men break more easily'),
    );
  }

  private get ready(): boolean { return performance.now() - this.since > 450; }
  private mark(): void { [...this.cards, $('tale-back'), $('tale-say')].forEach((c) => c.classList.toggle('on', c === this.items[this.at])); this.items[this.at]?.focus({ preventScroll: true }); this.items[this.at]?.scrollIntoView({ block: 'nearest' }); this.gauges(); }
  private go(i: number): void { if (i === this.at || i < 0 || i >= this.items.length) return; this.at = i; this.told.tick(); this.mark(); }
  /** The nearest button that way. The answers may run on behind the foot: it always comes after the last of them. */
  private beside(l: HTMLElement[], a: 'up' | 'down' | 'left' | 'right'): number {
    const n = this.cards.length, box = (b: HTMLElement) => b.getBoundingClientRect(), from = box(l[this.at]), foot = this.at >= n;
    if (!foot || a === 'left' || a === 'right') { const k = l.map((_, i) => i).filter((i) => i !== this.at && i >= n === foot), i = nearest(from, k.map((q) => box(l[q])), a); if (i >= 0) return k[i]; }
    if (foot) return a === 'up' ? Math.max(0, this.cards.findIndex((c) => c.dataset.tone === this.picked)) : this.at;
    return a === 'down' ? l.length - 1 : this.at;
  }
  act(a: Action): void {
    const l = this.items;
    if (a === 'back') { this.told.leave(); return; }
    if (a === 'ok') { this.items[this.at]?.click(); return; }
    this.go(this.beside(l, a));
  }
  key(e: KeyboardEvent): void { /* Held since the card: it must not say it too. */ if (e.repeat && (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space')) { e.preventDefault(); return; } const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
