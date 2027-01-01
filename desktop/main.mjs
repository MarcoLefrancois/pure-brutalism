// The published game in a window of its own, with no network. Nothing here touches the rules or the display.
import { app, BrowserWindow, Menu, net, protocol, session } from 'electron';
import { existsSync } from 'node:fs';
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
// Beside this file once packaged; the build of the repository while developing.
const ROOT = [join(here, 'game'), join(here, '..', 'dist')].find((d) => existsSync(join(d, 'index.html')));
const HOME = 'app://game/index.html';

// Seasons are kept under this address: changing it would lose them.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
// A gamepad button does not count as a gesture for the browser: without this the game starts silent.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// A laptop with two graphics chips gives a page the small one, whatever the page asks for (Windows, 2027-01-01). Decided before the window opens; with one chip it changes nothing.
app.commandLine.appendSwitch('force_high_performance_gpu');
Menu.setApplicationMenu(null);

/** Two windows would write over each other's season. */
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(start);
app.on('window-all-closed', () => app.quit());

function serve(request) {
  const { host, pathname } = new URL(request.url), file = resolve(ROOT, `.${decodeURIComponent(pathname)}`), inside = relative(ROOT, file);
  if (host !== 'game' || !inside || inside.startsWith('..') || isAbsolute(inside) || !existsSync(file)) return new Response('Not found', { status: 404 });
  return net.fetch(pathToFileURL(file).toString());
}

/** SAVE TO A FILE says "Sent to your downloads": it goes there with no window to answer, which a gamepad could not. */
function keep(_event, item) {
  const name = item.getFilename(), ext = extname(name), stem = name.slice(0, name.length - ext.length), dir = app.getPath('downloads');
  let to = join(dir, name); for (let n = 2; existsSync(to); n++) to = join(dir, `${stem} (${n})${ext}`);
  item.setSavePath(to);
}

function start() {
  if (!ROOT) { console.error('No game to show: run `npm run build` at the root of the repository first.'); app.exit(1); return; }
  protocol.handle('app', serve);
  session.defaultSession.on('will-download', keep);
  const win = new BrowserWindow({ width: 1280, height: 800, fullscreen: !process.argv.includes('--window'), backgroundColor: '#0c0e11', title: 'Pure Brutalism', icon: join(here, 'icon.png'), autoHideMenuBar: true });
  app.on('second-instance', () => { if (win.isMinimized()) win.restore(); win.focus(); });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://game/')) e.preventDefault(); });
  win.webContents.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && k.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
  void win.loadURL(HOME);
}
