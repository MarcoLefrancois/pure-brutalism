import { CLUBS } from '../core/squads';
import { DAYS, ours, over, yearOf, type Season } from '../core/season';

/** A season weighs a few tens of thousands of characters. Anything far above is not one, and is not even read. */
const MOST = 4_000_000;
export const fileName = (s: Season): string => `pure-brutalism-${CLUBS[ours(s)].short.toLowerCase().replace(/[^a-z]+/g, '-')}-${yearOf(s)}-${over(s) ? 'end' : s.day >= DAYS ? 'final' : `day-${s.day + 1}`}.json`;

/** Into the downloads of the browser. */
export function save(name: string, text: string): void {
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
/** Asks for a file and reads it. A browser only opens that window for a finger, a mouse or a key: false when it will not, which is the case of a gamepad. */
export function pick(then: (text: string) => void): boolean {
  if (navigator.userActivation && !navigator.userActivation.isActive) return false;
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
  i.onchange = () => { const f = i.files?.[0]; if (f) void (f.size > MOST ? Promise.resolve('') : f.text().catch(() => '')).then(then); };
  i.click(); return true;
}
