// The three inked names of the title screen: public/names/{crack,ball,slab}.webp, all in the box of public/name.webp (1160 x 538).
// The shape is neubrutalist: one thick black outline, a hard shadow, flat fills, no gradient, no blur.
// The matter is that of the game: heavy plate, bevelled, riveted, its paint chipped and rusted, drawn in ink as the armour of the stars is.
// node tools/names/draw.cjs (needs playwright: NPM_ROOT is where it is installed)
const fs = require('fs'), path = require('path');
const W = 1160, H = 538, INK = '#0b0d10', AMBER = '#ffb000', STEEL = '#b9c0c9';
// Letters are strokes of 30 on a height of 100: the outline and the shadow follow by themselves.
const G = { P: [74, 'M15,100V15H50L59,24V46L50,55H15'], U: [74, 'M15,0V76L24,85H50L59,76V0'], R: [74, 'M15,100V15H50L59,24V44L50,53H15M36,53L59,76V100'], E: [70, 'M70,15H15V85H70M15,50H62'], B: [74, 'M30,50H48L57,41V24L48,15H15V85H50L59,76V59L50,50'], T: [70, 'M0,15H70M35,15V100'], A: [74, 'M15,100V24L24,15H50L59,24V100M15,64H59'], L: [66, 'M15,0V85H66'], I: [30, 'M15,0V100'], S: [74, 'M70,15H24L15,24V41L24,50H50L59,59V76L50,85H4'], M: [106, 'M15,100V24L24,15H82L91,24V100M53,15V100'] };
const word = (t, x, y, w, sy = 1, gap = 7) => {
  const k = w / ([...t].reduce((a, c) => a + G[c][0], 0) + gap * (t.length - 1)), xs = []; let at = 0;
  const svg = [...t].map((c) => { xs.push(x + at * k); const p = `<path transform="translate(${(x + at * k).toFixed(1)} ${y}) scale(${k.toFixed(4)} ${(k * sy).toFixed(4)})" d="${G[c][1]}"/>`; at += G[c][0] + gap; return p; }).join('');
  return { svg, k, y, h: 100 * k * sy, at: (i) => xs[i] };
};
const letters = (ws, col) => `<g fill="none" stroke="${col}" stroke-width="30" stroke-miterlimit="3">${ws.map((w) => w.svg).join('')}</g>`;
const moved = (dx, dy, s) => `<g transform="translate(${dx.toFixed(1)} ${dy.toFixed(1)})">${s}</g>`;
// A square brush: the corners of the outline stay corners.
const outline = (ws, r, col = INK) => { const s = letters(ws, col); let o = ''; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.max(Math.abs(i), Math.abs(j)) === 2) o += moved(i * r / 2, j * r / 2, s); return o; };
const thrown = (n, draw) => { let o = ''; for (let i = n; i > 0; i--) o += moved(i, i, draw); return o; };
const cut = (id, ws) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${letters(ws, '#fff')}</mask>`;
const pts = (l) => l.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, some = (a, b) => a + rnd() * (b - a);
/** A torn patch: `n` corners around a point, flatter than wide or the other way. */
const torn = (x, y, w, h, n = 11) => Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n, q = some(.55, 1.1); return [x + Math.cos(t) * w * q, y + Math.sin(t) * h * q]; });
const shape = (l, f, more = '') => `<polygon points="${l.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${more}/>`;
/** Rust under the paint: a dark rim, the rust, its lighter heart, and what it lets run. */
const rust = (x, y, w, h, run = 0) => { const l = torn(x, y, w, h), at = (k) => l.map(([a, b]) => [x + (a - x) * k, y + (b - y) * k]); return (run ? [[-.46, .5, .2], [-.1, 1, .16], [.24, .62, .24]].map(([a, k, q]) => `<rect x="${(x + a * w).toFixed(1)}" y="${y}" width="${(q * w).toFixed(1)}" height="${(run * k + h).toFixed(1)}" fill="#8c431c" opacity=".6"/>`).join('') : '') + shape(l, '#2e1509') + shape(at(.8), '#8c431c') + shape(at(.46), '#c46a2c'); };
const scratch = (x, y, l, t) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${t.toFixed(1)})"><path d="M0,0L${(l * .4).toFixed(1)},-2.5L${l.toFixed(1)},0L${(l * .5).toFixed(1)},3Z" fill="${INK}"/><path d="M4,4.5L${(l * .8).toFixed(1)},3" stroke="#fff" stroke-width="1.8" opacity=".5"/></g>`;
const rivet = (x, y, q) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(q * 1.45).toFixed(1)}" fill="${INK}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${q.toFixed(1)}" fill="#7d8794"/><path d="M${(x - q * .7).toFixed(1)},${(y + q * .1).toFixed(1)}A${(q * .72).toFixed(1)},${(q * .72).toFixed(1)} 0 0 1 ${(x + q * .1).toFixed(1)},${(y - q * .7).toFixed(1)}" fill="none" stroke="#e8ecf0" stroke-width="${(q * .34).toFixed(1)}"/>`;
/** Where each letter is bolted down, on its own 100 high grid. */
const BOLTS = { P: [[15, 12], [15, 88]], U: [[15, 12], [59, 12]], R: [[15, 12], [15, 88], [59, 89]], E: [[15, 14], [58, 14], [58, 86]], B: [[15, 14], [15, 86]], T: [[11, 14], [59, 14], [35, 88]], A: [[15, 88], [59, 88]], L: [[15, 12], [55, 86]], I: [[15, 12], [15, 88]], S: [[59, 14], [14, 86]], M: [[15, 88], [91, 88]] };
const bolts = (t, w, sy, q, own = {}) => [...t].map((c, i) => (own[c] ?? BOLTS[c]).map(([a, b]) => rivet(w.at(i) + a * w.k, w.y + b * w.k * sy, q)).join('')).join('');
/** The face of the letters: lit edge above, dark edge below, two flat tones, then the wear. `m` cuts everything to the letters. */
const face = (ws, sy, { lit, main, low, dark }, spots, own) => {
  const [a, b] = ws, band = `M0,${a.y + a.h * .74}L${W},${a.y + a.h * .52}V${a.y + a.h + 6}H0ZM0,${b.y + b.h * .76}L${W},${b.y + b.h * .52}V${H}H0Z`;
  const wear = Array.from({ length: 46 }, () => shape(torn(some(0, W), some(a.y, b.y + b.h), some(3, 11), some(2, 7), 7), rnd() < .5 ? INK : dark)).join('') + Array.from({ length: 16 }, () => scratch(some(0, W), some(a.y, b.y + b.h), some(26, 78), some(-62, -28))).join('');
  return `<defs>${cut('m', ws)}<mask id="n" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${moved(-6, -7, letters(ws, '#fff'))}</mask><mask id="o" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${moved(5, 5, letters(ws, '#fff'))}</mask></defs>
  <g mask="url(#m)"><rect width="${W}" height="${H}" fill="${lit}"/><g mask="url(#o)"><rect width="${W}" height="${H}" fill="${dark}"/><g mask="url(#n)"><rect width="${W}" height="${H}" fill="${main}"/><path d="${band}" fill="${low}"/></g></g>${wear}${spots.map((q) => rust(...q)).join('')}</g>${bolts('PURE', a, sy, 11, own)}${bolts('BRUTALISM', b, 1, 6.5)}`;
};
const page = (b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${b}</svg>`;
const pair = (y, w, sy) => { const a = word('PURE', 16, y, w, sy), b = word('BRUTALISM', 16, y + a.h + 24, w); return [a, b]; };

/** Split in two and stapled back, as Ravok is. The crack goes between two letters: it never eats one. */
function crack() {
  const ws = pair(16, 1106, .85), [a, b] = ws, x = a.at(2) - 3.5 * a.k, z = b.at(5) - 3.5 * b.k, e = b.y + b.h;
  const line = [[x + 40, 0], [x - 12, a.h * .36], [x + 24, a.h * .5], [x - 20, a.h * .84], [x + 14, a.y + a.h + 6], [z - 14, b.y + b.h * .34], [z + 18, b.y + b.h * .5], [z - 20, e + 30]];
  const staple = (y, r) => `<g transform="translate(${x + 2} ${y}) rotate(${r})"><rect x="-60" y="-14" width="132" height="42" fill="${INK}"/><rect x="-66" y="-22" width="132" height="42" fill="${STEEL}" stroke="${INK}" stroke-width="11"/><rect x="-48" y="-8" width="15" height="15" fill="${INK}"/><rect x="33" y="-8" width="15" height="15" fill="${INK}"/></g>`;
  const d = line.map((p) => p.join(',')).join(' ');
  return page(`${thrown(20, outline(ws, 14))}${outline(ws, 14)}${face(ws, .85, { lit: '#fffaf0', main: '#c9ccd0', low: '#9aa1ab', dark: '#5d6571' }, [[30, 250, 54, 30], [150, 40, 34, 18, 60], [300, 292, 60, 26], [560, 288, 46, 30], [690, 30, 60, 18, 90], [860, 170, 26, 34, 50], [1090, 288, 60, 34], [1010, 34, 40, 16, 70], [40, 500, 44, 26], [330, 490, 44, 20], [560, 350, 26, 16, 60], [820, 500, 50, 20], [1080, 490, 46, 30], [950, 350, 30, 14, 50]], { R: [[59, 89], [48, 13]] })}
  <polyline points="${d}" fill="none" stroke="${INK}" stroke-width="30" stroke-miterlimit="6"/><polyline points="${d}" fill="none" stroke="${AMBER}" stroke-width="10" stroke-miterlimit="6"/>${staple(a.y + a.h * .27, -12)}${staple(a.y + a.h * .7, 9)}`);
}
/** The U is a goal, and the sphere drops into it. */
function ball() {
  const ws = pair(66, 1106, .7), [a, b] = ws, k = a.k, cx = a.at(1) + 37 * k, cy = a.y + 5, r = 60;
  const ring = `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
  return page(`<defs><clipPath id="c">${ring}</clipPath></defs>${thrown(20, outline(ws, 14))}${outline(ws, 14)}${face(ws, .7, { lit: '#ffdf8a', main: '#f2a409', low: '#cf7a08', dark: '#7a4208' }, [[34, 288, 60, 34], [210, 88, 40, 22, 70], [330, 286, 40, 26], [640, 90, 50, 18, 90], [600, 300, 56, 24], [770, 288, 34, 30], [900, 200, 24, 34, 50], [1090, 292, 66, 30], [1000, 84, 46, 16, 70], [30, 500, 44, 28], [300, 496, 48, 20], [560, 366, 30, 14, 60], [800, 506, 54, 22], [1088, 496, 46, 30], [700, 440, 20, 26, 40]], { U: [[15, 48], [59, 48]] })}
  <circle cx="${cx}" cy="${cy}" r="${r + 13}" fill="${INK}"/><g clip-path="url(#c)"><rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="${STEEL}"/><path d="M${cx - r},${cy + 10}L${cx - 22},${cy - 6}L${cx + 14},${cy + 14}L${cx + r},${cy - 4}V${cy + 24}L${cx + 10},${cy + 38}L${cx - 24},${cy + 20}L${cx - r},${cy + 34}Z" fill="${INK}"/><path d="M${cx - r},${cy + 34}L${cx - 24},${cy + 20}L${cx + 10},${cy + 38}L${cx + r},${cy + 24}V${cy + r}H${cx - r}Z" fill="#7d8794"/><rect x="${cx - 36}" y="${cy - 42}" width="34" height="18" fill="#fff" transform="rotate(-24 ${cx - 20} ${cy - 33})"/></g>`);
}
/** One slab of concrete, painted, a corner knocked off: a sign on a wall, crooked, where a button is straight. */
function slab() {
  const a = word('PURE', 96, 78, 540, .98, 9), b = word('BRUTALISM', 96, 78 + a.h + 26, 940), ws = [a, b], e = b.y + b.h;
  const O = [[40, 40], [610, 22], [664, 66], [958, 50], [988, 112], [1062, 84], [1106, 150], [1096, e - 26], [1060, e + 44], [420, e + 58], [386, e + 34], [58, e + 50], [28, e - 6]], bit = [[1022, 34], [1096, 20], [1118, 84], [1074, 56]];
  const plate = (l, f) => `<polygon points="${pts(l)}" fill="${f}" stroke="${INK}" stroke-width="14" stroke-miterlimit="4"/>`;
  return page(`<g transform="rotate(-2.4 580 269) translate(0 6)"><defs><clipPath id="s"><polygon points="${pts(O)}"/></clipPath></defs>${thrown(18, plate(O, INK))}${thrown(9, plate(bit, INK))}${plate(bit, '#cf7a08')}${plate(O, '#f2a409')}
  <g clip-path="url(#s)"><path d="M0,${e - 34}L${W},${e - 74}V${H}H0Z" fill="#cf7a08"/><path d="M48,50L608,32L662,76L954,60L984,122L1062,94" fill="none" stroke="#ffdf8a" stroke-width="7"/><g fill="${INK}">${[0, 1, 2, 3, 4].map((i) => `<path d="M${716 + i * 66},${a.y + 24}h34l-52,${a.h - 24}h-34z"/>`).join('')}</g><polygon points="${pts([[1112, 222], [1036, 262], [1064, 292], [1014, 340], [1086, 296], [1062, 268], [1112, 250]])}" fill="${INK}"/><polygon points="${pts([[28, 166], [76, 196], [58, 222], [84, 250], [36, 228], [50, 204], [28, 192]])}" fill="${INK}"/></g>
  <polygon points="${pts(O)}" fill="none" stroke="${INK}" stroke-width="14" stroke-miterlimit="4"/>${letters(ws, INK)}<g clip-path="url(#s)">${[[52, 60, 60, 26, 70], [30, 380, 40, 70], [240, e + 50, 90, 26], [600, e + 56, 70, 20], [1080, e - 6, 60, 70], [980, 70, 34, 30, 90], [640, 60, 40, 16, 60], [700, b.y + 14, 34, 12, 40], [330, a.y + 40, 16, 22, 40], [1090, 200, 26, 50, 60]].map((q) => rust(...q)).join('')}${Array.from({ length: 40 }, () => shape(torn(some(40, 1090), some(50, e + 40), some(3, 12), some(2, 8), 7), rnd() < .45 ? '#4d5560' : '#8a4a10')).join('')}${Array.from({ length: 14 }, () => scratch(some(60, 1040), some(60, e + 30), some(30, 90), some(-60, -25))).join('')}</g>${[[74, 78], [74, e + 12], [1034, e + 2], [1052, 140]].map(([x, y]) => rivet(x, y, 13)).join('')}</g>`);
}
module.exports = { INK, AMBER, crack, torn, shape, scratch, some }; // For tools/icon/draw.cjs.
if (require.main === module) (async () => {
  const { chromium } = require(path.join(process.env.NPM_ROOT ?? '', 'playwright')), out = path.join(__dirname, '../../public/names'), b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage(); fs.mkdirSync(out, { recursive: true });
  for (const [name, svg] of Object.entries({ crack: crack(), ball: ball(), slab: slab() })) {
    const url = await p.evaluate(async ([s, w, h]) => { const i = new Image(); i.src = `data:image/svg+xml;base64,${btoa(s)}`; await i.decode(); const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', .92); }, [svg, W, H]);
    fs.writeFileSync(path.join(out, `${name}.webp`), Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close();
})();
