/** The game on a home screen: its worker (worker.js), the button that keeps the whole game, and the way to a newer version. A page of the site has none of it. */
type Left = { all: number; left: [string, number][]; kept: boolean };
const mb = (n: number) => `${Math.max(1, Math.round(n / 1e6))} MB`;

/** Safari of an iPhone or an iPad knows this word, and no other browser does. */
export const apple = (n: object = navigator): boolean => 'standalone' in n;
/** Opened from a home screen. The Windows and Android apps carry every file already, and are not. */
export const installed = (n: object = navigator, address: { protocol: string } = location, alone = () => matchMedia('(display-mode: standalone)').matches): boolean =>
  /^https?:$/.test(address.protocol) && ((n as { standalone?: boolean }).standalone === true || alone());

export class Home {
  private reg?: ServiceWorkerRegistration; private leaving = false; private busy = false;
  constructor(private readonly door: HTMLElement, private readonly light: boolean) {}

  async start(): Promise<void> {
    const sw = navigator.serviceWorker; this.say('SAVE OFFLINE', 'Keeps the whole game on this device, to play with no network.'); if (!sw) { this.door.hidden = true; return; }
    sw.addEventListener('controllerchange', () => { if (this.leaving) location.reload(); });
    try {
      this.reg = await this.wake();
      // A version that came while the last one was played: nothing is open yet, it takes its place now.
      if (this.reg.waiting && sw.controller) { this.go(this.reg.waiting); return; }
      await this.ready(); if (!this.busy) await this.look();
    } catch { if (!this.busy) this.say('SAVE OFFLINE', 'Keeps the whole game on this device, to play with no network.'); }
  }
  private wake(): Promise<ServiceWorkerRegistration> { return navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }); }
  /** The worker first brings the title, which takes a moment on a slow network. One that failed is started again. */
  private async ready(): Promise<void> {
    if (!this.reg?.active) this.reg = await this.wake(); if (this.reg.active) return;
    const w = this.reg.installing ?? this.reg.waiting; if (!w) throw new Error('no worker');
    await new Promise<void>((ok, no) => { const see = () => { if (w.state === 'activated') ok(); else if (w.state === 'redundant') no(new Error('not whole')); }; w.addEventListener('statechange', see); see(); });
  }
  /** What is still missing, on the button. */
  private async look(): Promise<void> {
    const q = await this.ask<Left>({ do: 'left', light: this.light }), n = q.left.reduce((s, [, w]) => s + w, 0);
    if (!q.left.length) { this.say('OFFLINE READY', 'The whole game is on this device. It plays with no network.'); if (!q.kept) await this.ask({ do: 'keep', light: this.light }); }
    else this.say(`SAVE OFFLINE · ${mb(n)}`, 'Keeps the whole game on this device, to play with no network.');
  }
  /** Brings the missing files, a few at a time. Stopped halfway, it goes on from there. */
  async save(): Promise<void> {
    if (this.busy) return; this.busy = true;
    try {
      if (!this.reg?.active) { this.say('PREPARING', 'The title first, then the rest.'); await this.ready(); }
      const q = await this.ask<Left>({ do: 'left', light: this.light }), todo = [...q.left]; let done = q.all - todo.reduce((s, [, w]) => s + w, 0), missed = 0;
      if (todo.length) { void navigator.storage?.persist?.().catch(() => {}); const told = () => this.say(`SAVING · ${Math.floor((done / q.all) * 100)}%`, 'Leave the game open until it is done.'); told();
        await Promise.all(Array.from({ length: 6 }, async () => { for (let f = todo.shift(); f && missed < 6; f = todo.shift()) if (await this.ask<boolean>({ do: 'bring', file: f[0] })) { done += f[1]; told(); } else missed++; })); }
      await this.look(); if (missed) this.say('SAVE OFFLINE · RETRY', 'Some files did not come. What came is kept: press to go on.');
    } catch { this.say('SAVE OFFLINE · RETRY', 'Some files did not come. What came is kept: press to go on.'); }
    this.busy = false;
  }
  /** The newer version, whole, then the page again. Without one, only the page again. */
  async update(): Promise<void> {
    try {
      const reg = this.reg!; await reg.update(); const next = reg.installing;
      if (next) await new Promise<void>((ok) => { const see = () => { if (next.state !== 'installing') ok(); }; next.addEventListener('statechange', see); see(); });
      if (reg.waiting) { this.go(reg.waiting); return; }
    } catch { /* no network */ }
    location.reload();
  }
  private go(w: ServiceWorker): void { this.leaving = true; w.postMessage({ do: 'go' }); }
  private ask<T>(q: object): Promise<T> { return new Promise((ok, no) => { const w = this.reg?.active; if (!w) { no(new Error('no worker')); return; } const c = new MessageChannel(); c.port1.onmessage = (e) => ok(e.data as T); w.postMessage(q, [c.port2]); }); }
  private say(name: string, about: string): void { this.door.textContent = name; this.door.dataset.about = about; if (this.door.classList.contains('on')) document.getElementById('about')!.textContent = about; }
}
