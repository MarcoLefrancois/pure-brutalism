// The icons of the game and the banner of the televisions, in the look of the crack (tools/names/draw.cjs): the wall split in two, a star in front.
// Ravok on the icons, stapled as the name is; Morozov beside the name on the banner.
// node tools/icon/draw.cjs (needs playwright: NPM_ROOT is where it is installed)
const fs = require('fs'), path = require('path'), { INK, AMBER, crack, torn, shape, scratch, some } = require('../names/draw.cjs');
const ROOT = path.join(__dirname, '../..'), SLATE = '#3a424d', GOLD = '#e09a10', RED = '#94302b', name = crack().replace(/^<svg[^>]*>|<\/svg>$/g, '');
const picture = (f) => `data:image/webp;base64,${fs.readFileSync(path.join(ROOT, 'public/heroes', f)).toString('base64')}`;
const page = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
/** Bare plate on the left of `line`, paint on its right, and the crack between them. */
const wall = (w, h, line, paint, thick, wear) => {
  const l = line.map((p) => p.join(',')).join(' '), stroke = (t, c) => `<polyline points="${l}" fill="none" stroke="${c}" stroke-width="${t}" stroke-miterlimit="6"/>`;
  const chips = Array.from({ length: wear }, () => shape(torn(some(0, w), some(0, h), some(3, 11), some(2, 7), 7), INK, 'opacity=".45"')).join(''), cuts = Array.from({ length: Math.floor(wear / 3) }, () => scratch(some(0, w), some(0, h), some(30, 90), some(-55, -25))).join('');
  return `<rect width="${w}" height="${h}" fill="${SLATE}"/><polygon points="${l} ${w},${h} ${w},0" fill="${paint}"/>${chips}${cuts}${stroke(thick, INK)}${stroke(thick * .28, AMBER)}`;
};
const shadow = (d) => `<defs><filter id="d" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="${d}" dy="${d}" stdDeviation="0" flood-color="${INK}"/></filter></defs>`;
/** Ravok in a square of 512: `side` of his picture from its point x, y. */
const ravok = (x, y, side) => `${shadow(12 * side / 512)}<g transform="scale(${512 / side}) translate(${-x} ${-y})"><image href="${picture('maniacs.webp')}" width="1125" height="1164" filter="url(#d)"/></g>`;
const back = wall(512, 512, [[206, -10], [112, 130], [160, 200], [66, 340], [112, 410], [46, 530]], RED, 46, 20);
// Android shows the middle two thirds, in a shape of its own: the wall and the star are two layers, the crack nearer the middle.
const deep = wall(512, 512, [[270, -10], [250, 60], [172, 170], [204, 220], [138, 320], [172, 372], [110, 530]], RED, 32, 26);
const SVG = {
  icon: page(512, 512, back + ravok(295, -40, 520)), mask: page(512, 512, back + ravok(190, -130, 730)), wall: page(512, 512, deep), man: page(512, 512, ravok(45, -275, 1020)),
  banner: page(1280, 720, `${shadow(18)}${wall(1280, 720, [[840, -10], [720, 170], [776, 260], [660, 470], [712, 560], [620, 730]], GOLD, 58, 34)}<image href="${picture('anvil.webp')}" x="540" y="14" width="${1479 * .74}" height="${1164 * .74}" filter="url(#d)"/><g transform="translate(30 202) scale(.55)">${name}</g>`),
};
/** A Windows icon: a small table, then the pictures as they are. */
const ico = (all) => {
  const head = Buffer.alloc(6 + 16 * all.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(all.length, 4); let at = head.length;
  all.forEach(([n, png], i) => { const o = 6 + 16 * i; head[o] = head[o + 1] = n % 256; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(png.length, o + 8); head.writeUInt32LE(at, o + 12); at += png.length; });
  return Buffer.concat([head, ...all.map((p) => p[1])]);
};
/** In the page. Halved step by step: a small icon made in one jump loses its lines. */
const shrink = async ([s, w, h, type]) => {
  const i = new Image(); i.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`; await i.decode(); let from = i, x = i.naturalWidth, y = i.naturalHeight;
  for (;;) { const c = document.createElement('canvas'); x = c.width = Math.max(w, Math.ceil(x / 2)); y = c.height = Math.max(h, Math.ceil(y / 2)); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(from, 0, 0, x, y); if (x === w && y === h) return c.toDataURL(type, .9); from = c; }
};
(async () => {
  const { chromium } = require(path.join(process.env.NPM_ROOT ?? '', 'playwright')), b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage(), res = 'android/app/src/main/res';
  const draw = async (svg, w, h = w, type = 'image/png') => Buffer.from((await p.evaluate(shrink, [svg, w, h, type])).split(',')[1], 'base64'), put = (f, data) => fs.writeFileSync(path.join(ROOT, f), data);
  for (const n of [180, 192, 512]) put(`public/icons/home-${n}.png`, await draw(SVG.icon, n));
  put('public/icons/home-mask.png', await draw(SVG.mask, 512)); put('desktop/icon.png', await draw(SVG.icon, 512));
  const all = []; for (const n of [16, 24, 32, 48, 64, 128, 256]) all.push([n, await draw(SVG.icon, n)]); put('desktop/icon.ico', ico(all));
  for (const [f, svg] of [['ic_man', SVG.man], ['ic_wall', SVG.wall]]) put(`${res}/mipmap-xxxhdpi/${f}.webp`, await draw(svg, 432, 432, 'image/webp'));
  put(`${res}/drawable-xhdpi/banner.png`, await draw(SVG.banner, 320, 180)); await b.close();
})();
