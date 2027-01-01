import type { Match, Player } from '../core/match';
import { ENERGY, breathOf } from '../core/match';
import { PLAYABLE } from '../core/invited';
import type { Season } from '../core/season';
import { face, pictured } from './versus';

const $ = (id: string) => document.getElementById(id)!;
/** The side of a small face, in pixels of the canvas: enough for the largest frame, twice over. */
const SIDE = 180;
/** What the page says of a man: his energy as a whole number, never nought while he has some left, and how he stands. */
export function vitals(p: Pick<Player, 'energy' | 'stamina'>): { left: number; breath: number; state: '' | 'tired' | 'low'; says: string } {
  const e = Math.max(0, Math.min(ENERGY.full, p.energy)); return { left: e / ENERGY.full, breath: Math.max(0, Math.min(1, p.stamina / breathOf(p as Player))), state: e < ENERGY.low ? 'low' : e < ENERGY.tires ? 'tired' : '', says: String(Math.ceil(e)) };
}

/** The man I play, at the foot of the screen: his face, his energy in figures, his breath. It is drawn at every image of the match, so it only writes what changed, and the faces are cut small once, at the kick-off. */
export class Me {
  private readonly faces = new Map<string, HTMLCanvasElement>(); private seen: Record<string, string> = {}; private turn = 0;
  meet(m: Match, season: Season | undefined): void {
    const turn = ++this.turn; this.faces.clear(); this.seen = {};
    for (const team of [0, 1] as const) {
      const club = PLAYABLE.findIndex((c) => c.club === m.squads[team].club); if (club < 0) continue;
      for (const p of [...m.players.filter((q) => q.team === team), ...m.bench[team]]) {
        if (!pictured(p, club)) continue; const i = new Image(); i.src = face(p.name!, club, season);
        void i.decode().then(() => { if (turn !== this.turn) return; const c = document.createElement('canvas'); c.width = c.height = SIDE; const w = SIDE * 1.25, h = (w * i.naturalHeight) / i.naturalWidth; c.getContext('2d')!.drawImage(i, (SIDE - w) / 2, (SIDE - h) * 0.06, w, h); this.faces.set(`${team}${p.name}`, c); delete this.seen.face; }, () => {});
      }
    }
  }
  private set(what: string, to: string, write: () => void): void { if (this.seen[what] !== to) { this.seen[what] = to; write(); } }
  /** `name`: what he is called here. `worn`: the piece he picked up, in words. */
  draw(p: Player, name: string, worn: string): void {
    const v = vitals(p), box = $('me'), key = `${p.team}${p.name}`;
    this.set('energy', v.left.toFixed(3), () => { $('energy').style.transform = `scaleX(${v.left})`; }); this.set('stamina', v.breath.toFixed(2), () => { $('stamina').style.transform = `scaleX(${v.breath})`; });
    this.set('winded', String(!!p.winded), () => { box.dataset.winded = String(!!p.winded); });
    this.set('left', v.says, () => { $('left').textContent = v.says; }); this.set('state', v.state, () => { box.dataset.state = v.state; }); this.set('team', String(p.team), () => { box.dataset.team = String(p.team); });
    this.set('who', name, () => { $('who').textContent = name; }); this.set('worn', worn, () => { $('worn').textContent = worn; });
    this.set('face', key, () => { const c = this.faces.get(key); $('me-face').replaceChildren(...(c ? [c] : [])); });
  }
}
