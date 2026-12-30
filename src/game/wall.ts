import type { Theme } from './home';

/** The title backdrop: the concrete-and-amber poster, riveted dark steel over a dim arena, or one of the three walls drawn in ink.
 * Drawn once for the shape of the window and theme, then left alone (zero GPU cost at idle). */
export class Wall {
  private readonly canvas = document.getElementById('wall') as HTMLCanvasElement;
  private key = '';
  private theme: Theme = 'poster';
  private accent = 0x00e5ff;
  private wait = 0;

  constructor() {
    addEventListener('resize', () => {
      clearTimeout(this.wait);
      this.wait = window.setTimeout(() => { if (document.body.dataset.screen === 'title') this.show(); }, 120);
    });
  }

  show(theme: Theme = this.theme, accent: number = this.accent): void {
    this.theme = theme;
    this.accent = accent;
    const now = `${innerWidth}x${innerHeight}|${theme}|${accent}`;
    if (now !== this.key && innerWidth && innerHeight) {
      this.key = now;
      if (theme === 'steel') this.paintSteel(innerWidth, innerHeight, accent);
      else if (theme === 'poster') this.paintPoster(innerWidth, innerHeight);
      else this.paintInk(innerWidth, innerHeight, theme, accent);
    }
  }

  /** Heavy plate in ink: flat fills and one thick black outline, then bolts, chipped paint and rust, as on the names. No light, no blur. The name stands on the left (above, on a tall screen), the star on the right. */
  private paintInk(w: number, h: number, theme: 'crack' | 'ball' | 'slab', accent: number): void {
    const ratio = Math.min(devicePixelRatio || 1, 1.5), tall = w / h <= 1.2, k = tall ? w / 620 : h / 900, c = this.canvas, ink = '#0b0d10', plate = '#3a424d', bare = '#9d9a93';
    c.width = Math.round(w * ratio); c.height = Math.round(h * ratio); const x = c.getContext('2d', { willReadFrequently: true }); if (!x) return; x.scale(ratio, ratio);
    let seed = 23; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, some = (a: number, b: number) => a + R() * (b - a);
    // The colour of the club as an old coat of paint: darker and duller than on his armour, so that he stands out.
    const rgb = [accent >> 16 & 255, accent >> 8 & 255, accent & 255], grey = (rgb[0] + rgb[1] + rgb[2]) / 3, coat = `rgb(${rgb.map((v) => Math.round((v * 0.72 + grey * 0.28) * 0.66)).join(',')})`;
    type P = [number, number];
    const fill = (colour: string, l: P[]) => { x.fillStyle = colour; x.beginPath(); for (const [a, b] of l) x.lineTo(a, b); x.fill(); }, line = (wide: number, colour: string, l: P[]) => { x.strokeStyle = colour; x.lineWidth = wide; x.beginPath(); for (const [a, b] of l) x.lineTo(a, b); x.stroke(); };
    const torn = (a: number, b: number, u: number, v: number, n = 11): P[] => Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n, q = some(0.55, 1.1); return [a + Math.cos(t) * u * q, b + Math.sin(t) * v * q]; });
    const rust = (a: number, b: number, u: number, v: number, run: number) => { const l = torn(a, b, u, v), at = (q: number): P[] => l.map(([m, n]) => [a + (m - a) * q, b + (n - b) * q]); x.fillStyle = 'rgba(112,52,22,.5)'; for (const [m, q, d] of [[-0.6, 0.5, 0.16], [-0.2, 1, 0.12], [0.2, 0.6, 0.2]]) x.fillRect(a + m * u, b, d * u, run * q); fill('#2e1509', l); fill('#7a3a19', at(0.82)); fill('#a85722', at(0.45)); };
    const bolt = (a: number, b: number, q = 9 * k) => { x.fillStyle = ink; x.beginPath(); x.arc(a, b, q * 1.45, 0, 7); x.fill(); x.fillStyle = '#6b7380'; x.beginPath(); x.arc(a, b, q, 0, 7); x.fill(); x.strokeStyle = '#cfd5dc'; x.lineWidth = q * 0.3; x.beginPath(); x.arc(a, b, q * 0.68, 3.2, 4.8); x.stroke(); };
    /** A seam between two plates, its bolts on both sides. */
    const seam = (a: P, b: P) => { line(7 * k, ink, [a, b]); const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / d, ny = -(b[0] - a[0]) / d; line(2 * k, 'rgba(255,255,255,.2)', [[a[0] - nx * 5 * k, a[1] - ny * 5 * k], [b[0] - nx * 5 * k, b[1] - ny * 5 * k]]); for (let q = 46 * k; q < d - 20 * k; q += 150 * k) for (const s of [-1, 1]) bolt(a[0] + (b[0] - a[0]) * q / d + nx * 24 * k * s, a[1] + (b[1] - a[1]) * q / d + ny * 24 * k * s, 6 * k); };
    /** Rust starts where water stays: `from` are the edges and the seams it runs from, as [left, right, height]. */
    const wear = (chips: number, spots: number, ...from: [number, number, number][]) => {
      for (let n = 0; n < chips; n++) fill(R() < 0.5 ? 'rgba(11,13,16,.55)' : 'rgba(150,155,162,.45)', torn(R() * w, R() * h, some(2, 13) * k, some(2, 8) * k, 7));
      for (let n = 0; n < chips / 5; n++) { const a = R() * w, b = R() * h, l = some(40, 150) * k; line(some(1.5, 4) * k, 'rgba(11,13,16,.6)', [[a, b], [a + l, b - l * some(0.3, 0.8)]]); }
      for (let n = 0; n < spots; n++) { const [a, b, y] = from[n % from.length]; rust(some(a, b), y + some(0, 5) * k, some(24, 84) * k, some(8, 17) * k, some(40, 170) * k); }
    };
    const hx = tall ? w / 2 : w * 0.75, hy = tall ? h * 0.36 : h * 0.46, mid = h * 0.47;
    if (theme === 'crack') { // The wall is split as the name is: bare plate on one side, the club's paint on the other.
      x.fillStyle = coat; x.fillRect(0, 0, w, h);
      const edge: P[] = tall ? [[0, h * 0.27], [w * 0.2, h * 0.24], [w * 0.3, h * 0.29], [w * 0.56, h * 0.22], [w * 0.68, h * 0.27], [w, h * 0.2]] : [[w * 0.6, 0], [w * 0.535, h * 0.2], [w * 0.565, h * 0.31], [w * 0.49, h * 0.55], [w * 0.52, h * 0.66], [w * 0.45, h]];
      if (!tall) seam([w * 0.84, 0], [w * 0.84, h]); fill(plate, [...edge, tall ? [w, 0] : [0, h], [0, 0]]); if (!tall) seam([0, mid], [w * 0.51, mid]);
      wear(150, tall ? 9 : 14, [0, w, 0], tall ? [0, w, 0] : [0, w * 0.5, mid]); line(46 * k, ink, edge); line(11 * k, '#f2a409', edge);
    } else if (theme === 'ball') { // The floor of the arena: worn concrete, its lines, and the circle the star stands in.
      x.fillStyle = bare; x.fillRect(0, 0, w, h); const r = (tall ? 250 : 400) * k; if (!tall) { seam([0, mid], [hx - r, mid]); seam([hx + r, mid], [w, mid]); }
      x.fillStyle = ink; x.beginPath(); x.arc(hx + 16 * k, hy + 16 * k, r + 8 * k, 0, 7); x.fill(); x.fillStyle = coat; x.beginPath(); x.arc(hx, hy, r, 0, 7); x.fill();
      wear(170, tall ? 8 : 14, [0, w, 0], tall ? [0, w, 0] : [0, hx - r, mid]); x.strokeStyle = ink; x.lineWidth = 42 * k; x.beginPath(); x.arc(hx, hy, r, 0, 7); x.stroke(); x.strokeStyle = '#7d8794'; x.lineWidth = 24 * k; x.beginPath(); x.arc(hx, hy, r, 0, 7); x.stroke();
      for (let t = 0; t < 6.28; t += 6.2832 / 24) bolt(hx + Math.cos(t) * r, hy + Math.sin(t) * r, 6 * k);
    } else { // Painted plates, and one of bare concrete hung in front, under a strip of danger.
      x.fillStyle = coat; x.fillRect(0, 0, w, h); const l = tall ? 0.05 * w : 0.55 * w, t = tall ? h * 0.2 : h * 0.09, r = tall ? 0.95 * w : 0.965 * w, deep = 54 * k;
      if (!tall) { seam([0, mid], [l, mid]); seam([w * 0.3, mid], [w * 0.3, h]); }
      x.fillStyle = ink; x.fillRect(l + 18 * k, t + 18 * k, r - l, h); x.fillStyle = bare; x.fillRect(l, t, r - l, h);
      x.save(); x.beginPath(); x.rect(l, t, r - l, deep); x.clip(); x.fillStyle = '#f2a409'; x.fillRect(l, t, r - l, deep); for (let a = l - 60 * k; a < r; a += 84 * k) fill(ink, [[a + 54 * k, t], [a + 94 * k, t], [a + 40 * k, t + deep], [a, t + deep]]); x.restore();
      wear(170, tall ? 9 : 15, [0, l, 0], [l + 60 * k, r - 60 * k, t + deep], tall ? [0, w, 0] : [0, l, mid]); line(14 * k, ink, [[l, t + deep], [r, t + deep]]); x.strokeStyle = ink; x.lineWidth = 14 * k; x.strokeRect(l, t, r - l, h); for (const a of [l + 30 * k, r - 30 * k]) bolt(a, t + deep + 32 * k);
    }
    const grain = x.getImageData(0, 0, c.width, c.height), p = grain.data; for (let i = 0; i < p.length; i += 4) { const n = (R() - 0.5) * 14; p[i] += n; p[i + 1] += n; p[i + 2] += n; } x.putImageData(grain, 0, 0);
  }

  private paintPoster(w: number, h: number): void {
    const ratio = Math.min(devicePixelRatio || 1, 1.5), tall = w / h <= 1.2, k = tall ? 1 : h / 900, c = this.canvas;
    c.width = Math.round(w * ratio); c.height = Math.round(h * ratio);
    const x = c.getContext('2d', { willReadFrequently: true }); if (!x) return; x.scale(ratio, ratio);
    let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    // Vertical concrete joints are kept clear of the left menu column so seams never cut through the menu words.
    const seams = tall ? [w * 0.5] : [w * 0.34, w * 0.57, w * 0.80];
    const ph = tall ? h / 4 : h / 3;
    x.fillStyle = '#96928b'; x.fillRect(0, 0, w, h);
    const cols = [0, ...seams, w];
    for (let i = 0; i < cols.length - 1; i++) for (let j = 0; j * ph < h - 1; j++) {
      x.fillStyle = `rgba(${R() > 0.5 ? '255,250,240' : '20,18,16'},${0.03 + R() * 0.06})`;
      x.fillRect(cols[i], j * ph, cols[i + 1] - cols[i], ph);
    }
    for (let n = 0; n < 220; n++) {
      const a = R() * w, b = R() * h, q = (40 + R() * 190) * k, g = x.createRadialGradient(a, b, 0, a, b, q), tone = R() > 0.55 ? '30,27,24' : '255,250,238';
      g.addColorStop(0, `rgba(${tone},.05)`); g.addColorStop(1, `rgba(${tone},0)`); x.fillStyle = g; x.fillRect(a - q, b - q, 2 * q, 2 * q);
    }
    for (let n = 0; n < 60; n++) {
      const a = R() * w, l = 80 * k + R() * h * 0.55, b = Math.round(R() * 3) * ph, g = x.createLinearGradient(0, b, 0, b + l);
      g.addColorStop(0, 'rgba(35,30,26,.15)'); g.addColorStop(1, 'rgba(35,30,26,0)'); x.fillStyle = g; x.fillRect(a, b, (2 + R() * 12) * k, l);
    }
    x.drawImage(this.coat(w, h, tall, k, ratio, R), 0, 0, w, h);
    const grain = x.getImageData(0, 0, c.width, c.height), p = grain.data;
    for (let i = 0; i < p.length; i += 4) { const n = (R() - 0.5) * 20; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
    x.putImageData(grain, 0, 0);
    // Clean horizontal and vertical concrete joints, plus tie holes in the upper margins only.
    x.fillStyle = 'rgba(15,13,12,.48)';
    for (const sx of seams) x.fillRect(sx, 0, 2, h);
    for (let j = 1; j * ph < h - 2; j++) x.fillRect(0, j * ph, w, 2);
    if (!tall) for (const [fx, fy] of [[0.03, 0.045], [0.31, 0.045], [0.38, 0.045], [0.54, 0.045], [0.84, 0.045], [0.96, 0.045], [0.96, 0.28]]) {
      const X = fx * w, Y = fy * h;
      x.beginPath(); x.arc(X, Y, 7 * k, 0, 7); x.fillStyle = '#24211f'; x.fill();
      x.beginPath(); x.arc(X, Y + 1.4 * k, 7 * k, 0.3, 2.8); x.strokeStyle = 'rgba(255,250,240,.38)'; x.stroke();
    }
    x.fillStyle = 'rgba(28,25,23,.42)';
    for (let n = 0; n < 420; n++) { x.beginPath(); x.arc(R() * w, R() * h, (0.6 + R() * 2) * k, 0, 7); x.fill(); }
  }

  /** Chipped amber paint covering the lower-left menu zone and right stage, never under the logo. */
  private coat(w: number, h: number, tall: boolean, k: number, ratio: number, R: () => number): HTMLCanvasElement {
    const c = document.createElement('canvas'), y = c.getContext('2d')!;
    c.width = Math.round(w * ratio); c.height = Math.round(h * ratio); y.scale(ratio, ratio);
    y.fillStyle = 'rgba(255,172,0,.92)';
    const edge = tall ? [[0, 0.36], [1, 0.29], [1, 1], [0, 1]] : [[0, 0.455], [0.47, 0.41], [0.61, 0], [1, 0], [1, 1], [0, 1]];
    y.beginPath(); edge.forEach(([a, b]) => y.lineTo(a * w, b * h)); y.fill();
    y.globalCompositeOperation = 'destination-out';
    for (let n = 0; n < 760; n++) {
      const a = R() * w, b = R() * h, z = (R() < 0.07 ? 3.5 + R() * 8 : 0.6 + R() * 2.2) * k;
      y.fillStyle = `rgba(0,0,0,${0.35 + R() * 0.55})`; y.beginPath();
      for (let t = 0; t < 7; t++) y.lineTo(a + Math.cos(t * 0.9) * z * (0.5 + R()), b + Math.sin(t * 0.9) * z * (0.5 + R()));
      y.fill();
    }
    y.strokeStyle = 'rgba(0,0,0,.4)';
    for (let n = 0; n < 40; n++) {
      const a = R() * w, b = R() * h, l = (30 + R() * 140) * k;
      y.lineWidth = (0.6 + R() * 1.4) * k; y.beginPath(); y.moveTo(a, b); y.lineTo(a + l, b - l * (0.2 + R() * 0.45)); y.stroke();
    }
    return c;
  }

  /** Dark Cyber-Brutalist steel bulkhead on the left, dim arena light shafts on the right. */
  private paintSteel(w: number, h: number, accent: number): void {
    const ratio = Math.min(devicePixelRatio || 1, 1.5), tall = w / h <= 1.2, k = tall ? 1 : h / 900, c = this.canvas;
    c.width = Math.round(w * ratio); c.height = Math.round(h * ratio);
    const x = c.getContext('2d', { willReadFrequently: true }); if (!x) return; x.scale(ratio, ratio);
    let seed = 19; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const ar = (accent >> 16) & 255, ag = (accent >> 8) & 255, ab = accent & 255;

    // 1. Deep stadium atmosphere behind the hero.
    const bg = x.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0a0c10'); bg.addColorStop(0.55, '#12161d'); bg.addColorStop(1, '#090b0f');
    x.fillStyle = bg; x.fillRect(0, 0, w, h);

    // Subtle stadium tier silhouettes and distant rafters (no bright clutter).
    const hx = tall ? w * 0.5 : w * 0.72, hy = tall ? h * 0.42 : h * 0.48;
    x.fillStyle = 'rgba(255,255,255,.024)';
    for (let r = 0; r < 4; r++) {
      const y0 = h * (0.12 + r * 0.09);
      x.fillRect(tall ? 0 : w * 0.35, y0, w, 2 * k);
    }
    // Overhead cold stadium light shafts illuminating the hero from above.
    const beams: [number, number, number, number][] = tall
      ? [[w * 0.18, 0, w * 0.45, h * 0.75], [w * 0.82, 0, w * 0.55, h * 0.75]]
      : [[w * 0.60, 0, w * 0.71, h * 0.85], [w * 0.93, 0, w * 0.77, h * 0.85]];
    for (const [sx, sy, tx, ty] of beams) {
      const g = x.createLinearGradient(sx, sy, tx, ty);
      g.addColorStop(0, 'rgba(215,232,250,.20)'); g.addColorStop(0.55, 'rgba(180,205,230,.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.beginPath();
      x.moveTo(sx - 18 * k, sy); x.lineTo(sx + 18 * k, sy);
      x.lineTo(tx + 170 * k, ty); x.lineTo(tx - 170 * k, ty); x.closePath(); x.fill();
      // Soft stadium lamp bloom at roof edge.
      const lamp = x.createRadialGradient(sx, sy + 6 * k, 2 * k, sx, sy + 6 * k, 34 * k);
      lamp.addColorStop(0, 'rgba(235,245,255,.55)'); lamp.addColorStop(0.45, 'rgba(210,230,250,.18)'); lamp.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = lamp; x.fillRect(sx - 36 * k, sy, 72 * k, 42 * k);
    }
    // Subtle club-tinted halo behind the hero so each club's star feels at home.
    const glow = x.createRadialGradient(hx, hy, 20 * k, hx, hy, Math.max(w, h) * 0.42);
    glow.addColorStop(0, `rgba(${ar},${ag},${ab},.16)`); glow.addColorStop(0.55, `rgba(${ar},${ag},${ab},.04)`); glow.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = glow; x.fillRect(0, 0, w, h);

    // 2. Riveted dark steel bulkhead on the left (or top band on upright phones).
    if (!tall) {
      const topX = w * 0.585, botX = w * 0.365;
      x.save();
      x.beginPath(); x.moveTo(0, 0); x.lineTo(topX, 0); x.lineTo(botX, h); x.lineTo(0, h); x.closePath(); x.clip();
      const plate = x.createLinearGradient(0, 0, topX, h);
      plate.addColorStop(0, '#2a3038'); plate.addColorStop(0.45, '#1d2228'); plate.addColorStop(1, '#14171c');
      x.fillStyle = plate; x.fillRect(0, 0, topX + 4, h);
      // Brushed metal streaks.
      for (let i = 0; i < 240; i++) {
        x.fillStyle = R() > 0.5 ? 'rgba(255,255,255,.018)' : 'rgba(0,0,0,.045)';
        x.fillRect(0, R() * h, topX, (1 + R() * 2) * k);
      }
      // Subtle weathered steel blotches.
      for (let n = 0; n < 90; n++) {
        const a = R() * topX, b = R() * h, q = (40 + R() * 140) * k;
        const g = x.createRadialGradient(a, b, 0, a, b, q);
        g.addColorStop(0, R() > 0.5 ? 'rgba(255,255,255,.028)' : 'rgba(0,0,0,.09)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = g; x.fillRect(a - q, b - q, 2 * q, 2 * q);
      }
      // Recessed panel seams (placed clear of the menu text).
      x.fillStyle = 'rgba(6,8,10,.65)';
      for (const sx of [w * 0.295, w * 0.445]) x.fillRect(sx, 0, 2, h);
      x.fillRect(0, h * 0.44, topX, 2);
      x.fillStyle = 'rgba(255,255,255,.05)';
      for (const sx of [w * 0.295, w * 0.445]) x.fillRect(sx + 2, 0, 1, h);
      x.fillRect(0, h * 0.44 + 2, topX, 1);
      // Subtle rivets along seams.
      const rivet = (rx: number, ry: number) => {
        x.beginPath(); x.arc(rx, ry, 4.2 * k, 0, 7); x.fillStyle = '#090b0e'; x.fill();
        x.beginPath(); x.arc(rx - 0.8 * k, ry - 0.8 * k, 2.4 * k, 0, 7); x.fillStyle = '#565f6d'; x.fill();
      };
      for (const ry of [h * 0.04, h * 0.41, h * 0.47, h * 0.88]) for (const rx of [w * 0.02, w * 0.28, w * 0.31, w * 0.43]) rivet(rx, ry);
      x.restore();

      // Heavy beveled diagonal steel girder separating steel wall from the arena.
      const bw = 34 * k;
      x.save();
      x.shadowColor = 'rgba(0,0,0,.75)'; x.shadowBlur = 26 * k; x.shadowOffsetX = 10 * k;
      x.beginPath(); x.moveTo(topX - bw * 0.5, 0); x.lineTo(topX + bw * 0.5, 0); x.lineTo(botX + bw * 0.5, h); x.lineTo(botX - bw * 0.5, h); x.closePath();
      const beam = x.createLinearGradient(topX - bw, 0, topX + bw, 0);
      beam.addColorStop(0, '#0d1014'); beam.addColorStop(0.3, '#3b434f'); beam.addColorStop(0.55, '#252b33'); beam.addColorStop(1, '#090b0e');
      x.fillStyle = beam; x.fill();
      x.restore();
      x.strokeStyle = 'rgba(130,145,165,.28)'; x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(topX - bw * 0.5, 0); x.lineTo(botX - bw * 0.5, h); x.stroke();
      x.strokeStyle = 'rgba(0,0,0,.85)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(topX + bw * 0.5, 0); x.lineTo(botX + bw * 0.5, h); x.stroke();
    }

    // Fine film/steel grain.
    const grain = x.getImageData(0, 0, c.width, c.height), p = grain.data;
    for (let i = 0; i < p.length; i += 4) { const n = (R() - 0.5) * 10; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
    x.putImageData(grain, 0, 0);
  }
}
