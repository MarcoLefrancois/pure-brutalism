import type { Season } from '../core/season';
import type { Question } from './ask';

/** What the Android app puts in the page to be told (`GameActivity.java`). An app whose web view cannot does not have it. */
interface Told { postMessage(message: string): void }
/**
 * How the game closes itself, or nothing where a page may not: no button is shown there.
 * The Windows and Linux app closes with its window. A browser tab is not ours to close, and neither is the game on a home screen: Chrome refuses
 * as soon as the page has a history, which `way-back.ts` gives it at the first menu (tried on 2026-12-30). There the system has its own way out.
 */
export function wayOut(at: { protocol: string } = location, w: { close(): void; PhoneExit?: Told } = window as Window & { PhoneExit?: Told }): (() => void) | undefined {
  if (at.protocol === 'app:') return () => w.close();
  const phone = w.PhoneExit; return phone && (() => phone.postMessage('quit'));
}

/** Out of the game. Careers and settings are written as they change, so there is nothing to save here, except a career this device refused: once more, then the question. */
export function leaving(out: () => void, refused: () => Season | undefined, keep: (s: Season) => boolean, ask: (q: Question) => void): () => void {
  return () => { const s = refused(); if (!s || keep(s)) { out(); return; }
    ask({ head: 'Quit without saving?', text: 'This device did not keep your last days. In CAREER, CAREER FILE saves them to a file. If you quit now, they are lost.', go: 'QUIT GAME', lost: true, then: out }); };
}
