import { DRILLS, type Keys, type Training } from '../core/training';

export type Device = 'keys' | 'pad' | 'touch';
const BUTTONS: Record<Device, Keys> = {
  keys: ['Space', 'J', 'Space', 'J', 'E'], pad: ['A', 'X', 'A', 'X', 'Y'], touch: ['PASS', 'SHOOT', 'TACKLE', 'SLIDE', 'the lit button'],
};
const $ = (id: string) => document.getElementById(id)!;

/** The card of the training ground: what to do, and how far along. */
export class Lesson {
  private shown = '';
  draw(t: Training | undefined, device: Device): void {
    const n = t ? t.index : -1, need = t ? t.now.need : 0, key = t ? `${n}|${t.task}|${t.have}|${device}|${t.done}` : ''; if (key === this.shown) return; this.shown = key;
    $('lesson').hidden = !t; document.body.classList.toggle('training', !!t); if (!t) return;
    $('lesson-name').textContent = t.free ? t.drill.name : `${n + 1} of ${DRILLS.length - 1} · ${t.drill.name}`; $('lesson-say').textContent = t.done ? 'Done.' : t.now.say(BUTTONS[device]);
    $('lesson').classList.toggle('done', t.done);
    $('lesson-have').replaceChildren(...Array.from({ length: Number.isFinite(need) ? need : 0 }, (_, i) => { const e = document.createElement('i'); e.classList.toggle('on', i < t.have || t.done); return e; })); $('lesson-have').setAttribute('aria-label', Number.isFinite(need) ? `${t.have} of ${need}` : '');
  }
}
