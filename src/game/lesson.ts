import { DRILLS, type Keys, type Training } from '../core/training';

export type Device = 'keys' | 'pad' | 'touch';
const THUMBS: Keys = ['PASS', 'SHOOT', 'TACKLE', 'SLIDE', 'the lit button'];
const $ = (id: string) => document.getElementById(id)!;
/** A mark no sentence holds, on both sides of the name of a button. */
const EDGE = '\u0002';
/** The sentence of a drill in pieces: the buttons, which are drawn, and the words between them. */
export function pieces(say: (k: Keys) => string, keys: Keys): { text: string; key: boolean; /** The point or the comma that follows: it never starts a line. */ end?: string }[] {
  const l = say(keys.map((k) => (k.startsWith('the ') ? k : `${EDGE}${k}${EDGE}`)) as unknown as Keys).split(EDGE);
  return l.map((text, i) => { if (i % 2) { const end = /^[.,:;]+/.exec(l[i + 1] ?? '')?.[0]; return { text, key: true, ...(end && { end }) }; } return { text: i ? text.replace(/^[.,:;]+/, '') : text, key: false }; }).filter((q) => q.text);
}

/** The card of the training ground, where the score hangs in a match: what to do, and how far along. */
export class Lesson {
  private shown = '';
  /** `buttons`: pass, shoot, tackle, slide and Link-Up, as they are written on what the person holds. */
  draw(t: Training | undefined, device: Device, buttons: Keys = THUMBS): void {
    const n = t ? t.index : -1, need = t ? t.now.need : 0, key = t ? `${n}|${t.task}|${t.have}|${device}|${buttons.join()}|${t.done}` : ''; if (key === this.shown) return; this.shown = key;
    $('lesson').hidden = !t; document.body.classList.toggle('training', !!t); if (!t) return;
    $('lesson-no').textContent = t.free ? '' : String(n + 1); $('lesson-name').textContent = t.drill.name; $('lesson').setAttribute('aria-label', t.free ? t.drill.name : `Drill ${n + 1} of ${DRILLS.length - 1}, ${t.drill.name}`);
    $('lesson-say').replaceChildren(...(t.done ? ['Done.'] : pieces(t.now.say, buttons).map((q) => { if (!q.key) return q.text; const s = document.createElement('span'), k = document.createElement('kbd'); k.textContent = q.text; s.append(k, q.end ?? ''); return s; })));
    $('lesson').classList.toggle('done', t.done);
    $('lesson-have').replaceChildren(...Array.from({ length: Number.isFinite(need) ? need : 0 }, (_, i) => { const e = document.createElement('i'); e.classList.toggle('on', i < t.have || t.done); return e; })); $('lesson-have').setAttribute('aria-label', Number.isFinite(need) ? `${t.done ? need : t.have} of ${need}` : '');
    // What stands at the top of the screen for a thumb goes under the card, however many lines it takes.
    document.body.style.setProperty('--lesson', `${$('lesson').offsetHeight}px`);
  }
}
