import { DRILLS, type Keys, type Training } from '../core/training';

export type Device = 'keys' | 'pad' | 'touch';
const THUMBS: Keys = ['PASS', 'SHOOT', 'TACKLE', 'SLIDE', 'the lit button'];
const $ = (id: string) => document.getElementById(id)!;

/** The card of the training ground: what to do, and how far along. */
export class Lesson {
  private shown = '';
  /** `buttons`: pass, shoot, tackle, slide and Link-Up, as they are written on what the person holds. */
  draw(t: Training | undefined, device: Device, buttons: Keys = THUMBS): void {
    const n = t ? t.index : -1, need = t ? t.now.need : 0, key = t ? `${n}|${t.task}|${t.have}|${device}|${buttons.join()}|${t.done}` : ''; if (key === this.shown) return; this.shown = key;
    $('lesson').hidden = !t; document.body.classList.toggle('training', !!t); if (!t) return;
    $('lesson-name').textContent = t.free ? t.drill.name : `${n + 1} of ${DRILLS.length - 1} · ${t.drill.name}`; $('lesson-say').textContent = t.done ? 'Done.' : t.now.say(buttons);
    $('lesson').classList.toggle('done', t.done);
    $('lesson-have').replaceChildren(...Array.from({ length: Number.isFinite(need) ? need : 0 }, (_, i) => { const e = document.createElement('i'); e.classList.toggle('on', i < t.have || t.done); return e; })); $('lesson-have').setAttribute('aria-label', Number.isFinite(need) ? `${t.have} of ${need}` : '');
  }
}
