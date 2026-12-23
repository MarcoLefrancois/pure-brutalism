import { carving } from './logo';

/** The title: a concrete wall under a coat of amber paint. Drawn once for the shape of the window, then left alone. */
export class Wall {
  private readonly canvas = document.getElementById('wall') as HTMLCanvasElement; private size = ''; private wait = 0;
  constructor() {
    document.getElementById('name')!.innerHTML = carving();
    addEventListener('resize', () => { clearTimeout(this.wait); this.wait = window.setTimeout(() => { if (document.body.dataset.screen === 'title') this.show(); }, 120); });
  }
  show(): void { const now = `${innerWidth}x${innerHeight}`; if (now !== this.size && innerWidth && innerHeight) { this.size = now; this.paint(innerWidth, innerHeight); } }

  private paint(w: number, h: number): void {
    const ratio = Math.min(devicePixelRatio || 1, 1.5), tall = w / h <= 1.2, k = tall ? 1 : h / 900, c = this.canvas; c.width = Math.round(w * ratio); c.height = Math.round(h * ratio);
    const x = c.getContext('2d', { willReadFrequently: true }); if (!x) return; x.scale(ratio, ratio);
    // Always the same wall: the marks come from a fixed seed.
    let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pw = tall ? w / 2 : w / 5, ph = tall ? h / 4 : h / 3;
    x.fillStyle = '#96928b'; x.fillRect(0, 0, w, h);
    for (let i = 0; i * pw < w - 1; i++) for (let j = 0; j * ph < h - 1; j++) { x.fillStyle = `rgba(${R() > 0.5 ? '255,250,240' : '20,18,16'},${0.03 + R() * 0.07})`; x.fillRect(i * pw, j * ph, pw, ph); }
    for (let n = 0; n < 240; n++) {
      const a = R() * w, b = R() * h, q = (40 + R() * 190) * k, g = x.createRadialGradient(a, b, 0, a, b, q), tone = R() > 0.55 ? '30,27,24' : '255,250,238';
      g.addColorStop(0, `rgba(${tone},.05)`); g.addColorStop(1, `rgba(${tone},0)`); x.fillStyle = g; x.fillRect(a - q, b - q, 2 * q, 2 * q);
    }
    // Water has run down from the joints.
    for (let n = 0; n < 70; n++) { const a = R() * w, l = 80 * k + R() * h * 0.6, b = Math.round(R() * 3) * ph, g = x.createLinearGradient(0, b, 0, b + l); g.addColorStop(0, 'rgba(35,30,26,.16)'); g.addColorStop(1, 'rgba(35,30,26,0)'); x.fillStyle = g; x.fillRect(a, b, (2 + R() * 13) * k, l); }
    x.drawImage(this.coat(w, h, tall, k, ratio, R), 0, 0, w, h);
    const grain = x.getImageData(0, 0, c.width, c.height), p = grain.data; for (let i = 0; i < p.length; i += 4) { const n = (R() - 0.5) * 22; p[i] += n; p[i + 1] += n; p[i + 2] += n; } x.putImageData(grain, 0, 0);
    // Joints, then the tie holes that nothing else covers, then the bubbles.
    x.fillStyle = 'rgba(15,13,12,.55)'; for (let i = 1; i * pw < w - 2; i++) x.fillRect(i * pw, 0, 2, h); for (let j = 1; j * ph < h - 2; j++) x.fillRect(0, j * ph, w, 2);
    if (!tall) for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) for (const [a, b] of [[0.14, 0.16], [0.86, 0.16], [0.14, 0.84], [0.86, 0.84]]) {
      const X = (i + a) * pw, Y = (j + b) * ph; if (Y > h * 0.06 && (X < w * 0.88 || Y > h * 0.4)) continue;
      x.beginPath(); x.arc(X, Y, 8 * k, 0, 7); x.fillStyle = '#24211f'; x.fill(); x.beginPath(); x.arc(X, Y + 1.5 * k, 8 * k, 0.3, 2.8); x.strokeStyle = 'rgba(255,250,240,.4)'; x.stroke();
    }
    x.fillStyle = 'rgba(28,25,23,.5)'; for (let n = 0; n < 500; n++) { x.beginPath(); x.arc(R() * w, R() * h, (0.6 + R() * 2.2) * k, 0, 7); x.fill(); }
  }
  /** Behind the man and under the menu, never over the name. Chipped and scratched down to the concrete. */
  private coat(w: number, h: number, tall: boolean, k: number, ratio: number, R: () => number): HTMLCanvasElement {
    const c = document.createElement('canvas'), y = c.getContext('2d')!; c.width = Math.round(w * ratio); c.height = Math.round(h * ratio); y.scale(ratio, ratio); y.fillStyle = 'rgba(255,170,0,.9)';
    const edge = tall ? [[0, 0.36], [1, 0.29], [1, 1], [0, 1]] : [[0, 0.53], [0.5, 0.47], [0.62, 0], [1, 0], [1, 1], [0, 1]]; y.beginPath(); edge.forEach(([a, b]) => y.lineTo(a * w, b * h)); y.fill(); y.globalCompositeOperation = 'destination-out';
    for (let n = 0; n < 900; n++) { const a = R() * w, b = R() * h, z = (R() < 0.08 ? 4 + R() * 9 : 0.6 + R() * 2.4) * k; y.fillStyle = `rgba(0,0,0,${0.4 + R() * 0.6})`; y.beginPath(); for (let t = 0; t < 7; t++) y.lineTo(a + Math.cos(t * 0.9) * z * (0.5 + R()), b + Math.sin(t * 0.9) * z * (0.5 + R())); y.fill(); }
    y.strokeStyle = 'rgba(0,0,0,.45)'; for (let n = 0; n < 46; n++) { const a = R() * w, b = R() * h, l = (30 + R() * 160) * k; y.lineWidth = (0.6 + R() * 1.6) * k; y.beginPath(); y.moveTo(a, b); y.lineTo(a + l, b - l * (0.2 + R() * 0.5)); y.stroke(); }
    return c;
  }
}
