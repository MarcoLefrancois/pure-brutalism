import { ours, type Season } from '../core/season';
import { shirtOf, CLUBS } from '../core/squads';
import { PRINTED } from '../core/underworld';
import { LINE, TONES, afterFirst, rival, spoken, starOf, target, type Rival, type Shift, type Story, type Tone } from '../core/story';
import { Stick, actionOf, type Action } from './menu';
import { nearest } from './compass';
import { face, pictured, starOf as posterOf } from './versus';
import { heroOf } from './home';
import { poster } from './poster';
import { about } from '../core/women';
import type { Short } from './colours';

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

/** Each big painting of the six clubs of a career: its width over its height, and the share of its width, from the left, that helmet and shoulders take. What is further right is a fist, low enough to pass under the television. */
export const FRAMES: Partial<Record<Short, readonly [ratio: number, clear: number]>> = {
  BOILERMEN: [1306 / 1164, 0.9], ANVIL: [1479 / 1164, 0.97], IRONPORT: [1224 / 1164, 0.97], VESPERA: [1619 / 1164, 0.95], VALKYRION: [1230 / 1164, 0.89], TARRAGONA: [1423 / 1164, 0.89],
};
/** The same for a portrait. */
const PORTRAIT = [400 / 480, 1] as const;
/** How far a line has to shrink to stay in the room: 0 as it is, 1 a size below, 2 a sentence. */
export const lengthOf = (line: string): 0 | 1 | 2 => (line.length > 72 ? 2 : line.length > 36 ? 1 : 0);
/** What the man on the television does about it. */
export const chase = (name: string | undefined, heat: number): string => (name ? `${name} comes ${heat > LINE ? 'again and again' : heat > 50 ? 'for you' : 'now and then'}.` : 'Nobody comes for you.');

/** 0 = calm, 1 = occasional, 2 = active hunt, 3 = relentless Rivalry Night hunt. */
export function threatLevel(hasRival: boolean, heat: number): 0 | 1 | 2 | 3 {
  if (!hasRival) return 0;
  return heat > LINE ? 3 : heat > 50 ? 2 : 1;
}

/** What the button at the foot says: the answer it gives, or that there is none yet. */
export const saying = (t?: Tone): string => !t ? 'Pick an answer' : t === 'Deflect' ? 'Deflect' : `Be ${t.toLowerCase()}`;

/** The press, before a second match against the same club. A promise is not taken back: pick an answer, then say it. */
export class Tale {
  /** -1: nothing under the cursor yet, the question is read first. */ private at = -1; private since = 0; private picked?: Tone; private lit?: Tone | ''; private s!: Story; private season!: Season; private readonly stick = new Stick();
  constructor(private readonly told: { tick(): void; press(): void; speak(t: Tone): void; leave(): void }) {
    $('tale-back').onclick = () => { if (this.ready) { this.told.press(); this.told.leave(); } };
    $('tale-say').onclick = () => { if (this.ready && this.picked) { this.told.press(); this.told.speak(this.picked); } };
    $('tale').addEventListener('keyup', (e) => { if (e.code === 'Space') e.preventDefault(); });
    new ResizeObserver(() => this.settle()).observe($('tale')); void document.fonts?.ready.then(() => this.settle());
    for (const id of ['tale-back', 'tale-say']) { const b = $(id); b.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(this.items.indexOf(b)); }; b.onfocus = () => this.go(this.items.indexOf(b)); }
  }

  show(s: Story, season: Season): void { this.s = s; this.season = season; this.since = performance.now(); this.stick.arm(); this.at = -1; this.picked = this.lit = undefined; this.draw(); $('tale').scrollTop = 0; }
  private get cards(): HTMLElement[] { return [...document.querySelectorAll<HTMLElement>('#tale-acts button')]; }
  /** Everything the arrows reach: the answers, then the foot. */
  private get items(): HTMLElement[] { return [...this.cards, $('tale-back'), ...(this.picked ? [$('tale-say')] : [])]; }

  private draw(): void {
    const { s } = this, [a, b] = s.first.score, foe = rival(s), star = starOf(s), trap = s.trap, box = $('tale');
    box.dataset.trap = String(!!trap); box.dataset.club = String(ours(this.season));
    $('tale-title').textContent = foe ? 'BLOOD FEUD' : 'NO BLOOD YET';
    $('tale-sub').textContent = `${s.squads[1].club} again · ${s.away ? 'Away match' : 'Home match'}`;
    $('tale-pills').replaceChildren(el('span', `LAST MEETING · ${a === b ? 'DRAWN' : a > b ? 'WON' : 'LOST'} ${a}–${b}`, 'pill'), ...(trap ? [el('span', 'PRESS TRAP', 'pill alarm')] : []));
    this.speaker();

    $('tale-acts').replaceChildren(...([...(trap ? ['Deflect'] : []), 'Respectful', 'Cocky', 'Aggressive'] as Tone[]).map((t) => {
      const c = el('button'), k = TONES[t], lvl = threatLevel(!!rival(s, t), spoken(s, t).heat), head = el('span', '', 'card-head'), pips = el('span', '', 'pips'), worth = el('span', '', 'worth');
      c.dataset.tone = t;
      pips.title = 'Threat'; for (let n = 1; n <= 3; n++) pips.append(el('i', '', n <= lvl ? 'on' : ''));
      head.append(el('b', t), pips);
      const cell = (name: string, l: string[], cls = '') => { const e = el('span', '', cls); e.append(el('small', name), ...(l.length ? l : ['NO CHANGE']).flatMap((x) => [el('span', x), ' '])); return e; }, of = (q: Shift) => shiftTokens(q).map((x) => x.text);
      worth.append(cell('NOW', of(k.now)), ...(t === 'Deflect' ? [cell('LEAGUE', trap!.fall ? [`SCRUTINY −${trap!.fall}`] : [], trap!.fall ? 'good' : ''), ...(trap!.print ? [cell('PRINTED', [`HYPE −${PRINTED}`], 'bad')] : [])] : [cell('KEPT', of(k.kept), 'good'), cell('BROKEN', of(k.broken), 'bad')]));
      c.append(head, worth);
      // The words are on the wall, not on the button: whoever cannot see the wall hears them here.
      c.setAttribute('aria-label', `${t}. “${k.quote(star, target(s)?.name)}” ${this.promise(t)} ${[...worth.children].map((x) => `${x.firstChild!.textContent}: ${[...x.children].slice(1).map((y) => y.textContent).join(', ')}`).join('. ')}. ${chase(rival(s, t)?.man.name, spoken(s, t).heat)}`);
      c.onclick = () => { if (this.ready) { this.told.press(); this.pick(t); } };
      return c;
    }));
    this.cards.forEach((c, i) => { c.onpointermove = (e) => { if (e.pointerType === 'mouse') this.go(i); }; c.onfocus = () => this.go(i); });
    this.offer(); this.mark(); this.settle();
  }

  /** The place of the longest answer is kept from the start, for the words and for the television: whatever is picked, the words change and the two men do not move. */
  private settle(): void {
    const box = $('tale'), talk = box.querySelector<HTMLElement>('.tale-talk')!, tv = $('tale-news'); if (!this.s || !box.clientWidth) return;
    const both = [talk, tv]; for (const e of both) e.style.minHeight = '';
    const most = both.map(() => 0);
    for (const t of [undefined, ...this.cards.map((c) => c.dataset.tone as Tone)]) { box.dataset.tone = t ?? ''; this.words(t); both.forEach((e, i) => { most[i] = Math.max(most[i], Math.ceil(e.getBoundingClientRect().height)); }); }
    both.forEach((e, i) => { e.style.minHeight = `${most[i]}px`; }); this.lit = undefined; this.scene();
  }

  /** The man on the poster of my club, if he plays. The star has a painting of that size, anybody else his portrait; with neither, the wall is enough. */
  private speaker(): void {
    const { s, season } = this, me = ours(season), p = poster(season, me, s.squads[0].members.map((q) => q.number)), hero = heroOf(me), cut = !!p && p.name === posterOf(me).name;
    if (!p) { $('tale-man').replaceChildren(); return; }
    const img = document.createElement('img'), [ratio, clear] = (cut && FRAMES[hero.short]) || PORTRAIT;
    img.src = cut ? hero.src : face(p.name!, me, season); img.alt = p.name!; img.dataset.cut = String(cut); img.style.setProperty('--ratio', String(ratio)); img.style.setProperty('--clear', String(clear));
    $('tale-man').replaceChildren(img);
  }

  private promise(t: Tone): string {
    const { s } = this, { trap } = s;
    return t !== 'Deflect' ? `${TONES[t].promise(starOf(s), target(s)?.name)}.` : trap!.print ? 'They print their own version.' : trap!.row ? 'Once more after this, and they print their own version.' : 'No promise. It wears off if you say nothing again.';
  }

  private offer(): void { const b = $('tale-say') as HTMLButtonElement; b.textContent = saying(this.picked); b.disabled = !this.picked; this.cards.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.tone === this.picked))); }
  /** The answer is picked and nothing is said yet: the cursor goes to the button that says it. */
  private pick(t: Tone): void { this.picked = t; this.offer(); this.at = this.items.indexOf($('tale-say')); this.mark(); }

  /** The room in the light of the words under the cursor, or of the ones picked: what is said, what it promises, the gauges, and the man who listens. */
  private scene(): void {
    const tone = (this.items[this.at]?.dataset.tone as Tone | undefined) ?? this.picked; if (this.lit === (tone ?? '')) return; this.lit = tone ?? '';
    const { s } = this, now = afterFirst(s), next = tone ? spoken(s, tone) : now, box = $('tale');
    box.dataset.tone = this.lit; box.dataset.threat = String(tone ? threatLevel(!!rival(s, tone), next.heat) : 0);
    this.words(tone);

    const bar = (name: string, cls: string, v: number, w: number, lit: boolean) => { const d = el('div', '', cls + (lit ? ' lit' : '')), i = el('i'); i.style.setProperty('--next', `${w}%`); d.append(el('b', name), el('strong', v === w ? String(v) : `${v} → ${w}`), i); return d; };
    const was = [...document.querySelectorAll<HTMLElement>('#tale-gauges i')].map((i) => i.style.getPropertyValue('--next'));
    $('tale-gauges').replaceChildren(bar('CROWD HYPE', 'hype', now.hype, next.hype, next.hype >= LINE), bar('HEAT', 'heat', now.heat, next.heat, next.heat > LINE));
    // From where the bar stood: it has to be seen moving.
    document.querySelectorAll<HTMLElement>('#tale-gauges i').forEach((i, n) => { const to = i.style.getPropertyValue('--next'); if (was[n] && was[n] !== to) { i.style.setProperty('--next', was[n]); void i.offsetWidth; i.style.setProperty('--next', to); } });
  }

  /** Everything that is read, on the wall and under the television, for one answer. */
  private words(tone?: Tone): void {
    const { s } = this, { trap } = s, next = tone ? spoken(s, tone) : afterFirst(s), foe = rival(s, tone), club = CLUBS.findIndex((c) => c.club === s.squads[1].club);
    const write = (id: string, text: string) => { $(id).textContent = text; $(id).dataset.long = String(lengthOf(text)); };
    write('tale-ask', trap ? `“${trap.ask}”` : 'What do you tell the press?');
    write('tale-said', tone ? `“${TONES[tone].quote(starOf(s), target(s)?.name)}”` : '');
    if (tone) $('tale-said').replaceChildren(...$('tale-said').textContent!.split(' ').flatMap((w, i) => { const e = el('span', w); e.style.setProperty('--n', String(i)); return [e, ' ']; }));
    $('tale-promise').textContent = tone ? this.promise(tone) : foe ? why(foe) : 'Everybody walked off. Nobody has a score to settle, unless you ask for it.';
    $('tale-more').textContent = trap && tone !== 'Deflect' ? `${tone ? 'A lie?' : 'Promise anything, and'} ${trap.odds}% they find out: Hype −${PRINTED}.` : '';

    const hype = next.hype >= LINE, heat = next.heat > LINE;
    $('tale-mood').textContent = heat ? 'Rivalry Night: men break more easily, on both sides.' : hype ? (s.away ? 'Your crowd carries you, at your next home match.' : 'The crowd carries you: breath back faster, easier Link-Ups.') : 'Past the 75 mark, the crowd carries your men, and heat breaks more of them.';

    const tv = $('tale-news'), screen = el('div', '', 'tv-screen'), name = el('div', '', 'tv-name'), pic = el('i'), man = foe && [...s.squads[1].members, ...(s.squads[1].bench ?? [])].find((q) => q.number === foe.man.number);
    tv.dataset.club = String(club);
    if (foe && man && pictured(man, club)) pic.style.backgroundImage = `url("${face(foe.man.name, club, this.season)}")`; else pic.className = 'logo';
    screen.append(pic, ...(foe ? [el('em', `#${shirtOf(foe.man)}`)] : []));
    name.append(el('b', foe ? foe.man.name : s.squads[1].short), el('span', foe ? foe.man.role : 'Clean first meeting'));
    // The same man stays on the screen.
    const kept = tv.querySelector('.tv-screen'), who = foe ? foe.man.name : ''; screen.dataset.who = who;
    tv.replaceChildren(kept instanceof HTMLElement && kept.dataset.who === who ? kept : screen, name, el('p', tone ? chase(foe?.man.name, next.heat) : foe ? 'Watching you.' : 'Nobody comes for you.'));
  }

  private get ready(): boolean { return performance.now() - this.since > 450; }
  private mark(): void { [...this.cards, $('tale-back'), $('tale-say')].forEach((c) => c.classList.toggle('on', c === this.items[this.at])); this.items[this.at]?.focus({ preventScroll: true }); this.items[this.at]?.scrollIntoView({ block: 'nearest' }); this.scene(); }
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
    if (this.at < 0) { this.go(0); return; }
    if (a === 'ok') { this.items[this.at]?.click(); return; }
    this.go(this.beside(l, a));
  }
  key(e: KeyboardEvent): void { /* Held since the card: it must not say it too. */ if (e.repeat && (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space')) { e.preventDefault(); return; } const a = actionOf(e); if (a) this.act(a); }
  pad(g: Gamepad | undefined, now: number): void { const a = this.stick.read(g, now); if (a) this.act(a); }
}
