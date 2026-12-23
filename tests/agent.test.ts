import { describe, expect, it } from 'vitest';
import { coached, DOWN, models, Purse, Stop, type Gateway, type Ledger } from '../src/agent/model';
import { Caption } from '../src/agent/replay';
import { act, brief, read, sheetOf, state } from '../src/agent/prompt';
import { EVEN, playMatch, Rerun, SAY, type Ask, type Side, type Turn } from '../src/agent/turns';
import { captain } from '../src/agent/scripts';
import { createMatch, type Match } from '../src/core/match';
import type { Act } from '../src/core/orders';
import press from '../sheets/press-high.md?raw';
import deep from '../sheets/sit-deep.md?raw';
import plain from '../sheets/default.md?raw';

const KEY = 'sk-very-secret-key', ADDRESS = 'https://gateway.invalid/v1', PRICE = { read: 1, write: 5 };
const paper = (text = ''): Ledger & { text: string } => ({ text, read() { return this.text; }, add(l) { this.text += `${l}\n`; } });
const GOOD = JSON.stringify({ say: 'All on the ball.', men: Object.fromEntries([2, 3, 4, 5, 6, 7, 8, 9].map((n) => [n, { ball: 'shoot 14; go 27 3 sprint', ours: 'go 15 0', theirs: 'tackle carrier; ball' }])), changes: [] });
const reply = (content: unknown, headers: Record<string, string> = {}, usage: unknown = { prompt_tokens: 2000, completion_tokens: 500 }) => new Response(JSON.stringify({ choices: [{ message: { content } }], usage }), { headers });
type Call = { url: string; init: RequestInit };
const gate = (answer: (n: number, init: RequestInit) => Promise<Response> | Response, more: Partial<Gateway> = {}) => { const calls: Call[] = []; const g: Gateway = { address: ADDRESS, key: KEY, model: 'fake', price: PRICE, purse: new Purse(paper()), fetch: (async (url: string, init: RequestInit) => { calls.push({ url, init }); return answer(calls.length, init); }) as typeof fetch, ...more }; return { g, calls }; };
const scene = (): Match => { const m = createMatch(5, EVEN); m.phase = 'play'; return m; };
const ME: Side = { kind: 'model', model: 'fake', sheet: plain.trim() }, play = (ask: Ask, every = 180, sides: [Side, Side] = [ME, { kind: 'naive' }], seed = 3) => playMatch({ seed, every, sides, build: 'test', at: 'now', ask });

describe('the state a model reads', () => {
  it('is the same match from both ends, always attacking to the right', () => {
    const m = scene(), one = state(m, 0); m.half = 2; m.players.forEach((p) => { p.x = -p.x; }); m.ball.x = -m.ball.x; expect(state(m, 0).replace('Second', 'First')).toBe(one);
    // The kickoff places of one side are those of the other turned around, so up and down trade places.
    const n = scene(), men = (t: string, who: string) => t.split(`${who} MEN\n`)[1].split('\n').slice(0, 9).map((l) => l.replace(/^\d+ /, '').replace(/, breath.*/, '').replace(/,-/, ',')).join(); expect(men(state(n, 1), 'YOUR')).toBe(men(state(n, 0), 'YOUR')); expect(men(state(n, 1), 'THEIR')).toBe(men(state(n, 0), 'THEIR'));
  });
  it('says what became of the last orders, and never what the opponent said', async () => {
    const m = scene(), t: Turn = { step: 0, team: 0, orders: { men: {} }, refused: ['7 ball: fly'] }; m.score = [12, 10]; expect(state(m, 0, t, [2, 10])).toContain('you +10, them +0. Refused: 7 ball: fly');
    const seen: string[] = [], { g } = gate((_, init) => { seen.push(String(init.body)); return reply(GOOD.replace('All on the ball.', `SECRET-${seen.length % 2}`)); }); g.purse = new Purse(paper(), 1e9);
    await play(coached(g, 180, 'x'), 180, [ME, ME]); expect(seen.length).toBeGreaterThan(60); expect(seen.some((s) => s.includes('SECRET'))).toBe(false);
  });
});

describe('the answer of a model', () => {
  it('every kind of act is read', () => {
    const m = scene(), of = (t: string) => act(t, m, 0, 5);
    expect(of('go -12 4.5 sprint')).toEqual({ do: 'go', x: -12, y: 4.5, sprint: true }); expect(of('go (3, -4)')).toEqual({ do: 'go', x: 3, y: -4 }); expect(of('mark 9')).toEqual({ do: 'mark', who: 9 }); expect(of('Tackle carrier')).toEqual({ do: 'tackle', who: 'carrier' }); expect(of('slide 4')).toEqual({ do: 'slide', who: 4 });
    expect(of('pass 8 free lob')).toEqual({ do: 'pass', to: 8, lob: true, free: true }); expect(of('shoot')).toEqual({ do: 'shoot' }); expect(of('shoot 13')).toEqual({ do: 'shoot', within: 13 }); expect(of('throw 18 -17 14')).toEqual({ do: 'throw', x: 18, y: -17, within: 14 }); expect(of('ball')).toEqual({ do: 'ball' }); expect(of('link')).toEqual({ do: 'link' });
  });
  it('an act that makes no sense is not one', () => { const m = scene(); for (const t of ['fly', '', 'go 5', 'go 99 0', 'go 1 NaN', 'go 1 2 3', 'mark 44', 'pass 5', 'pass 12', 'pass 8 hard', 'shoot -3', 'shoot goal', 'throw 18', 'tackle them', 'ball now']) expect(act(t, m, 0, 5), t).toBeUndefined(); });
  it('a wrong order is dropped alone', () => {
    const a = read('Here you go:\n```json\n{"say":"Go!","men":{"5":{"ball":"fly; shoot 13","dance":"go 1 1"},"44":{"ball":"shoot"},"6":"rest"},"changes":["8>10","nine"]}\n```', scene(), 0);
    expect(a.failed).toBeUndefined(); expect(a.orders).toEqual({ men: { 5: { ball: [{ do: 'shoot', within: 13 }] } }, changes: [{ out: 8, on: 10 }] }); expect(a.refused).toHaveLength(5); expect(a.say).toBe('Go!');
  });
  it('without one good order, it is unreadable', () => { for (const t of ['', 'I would press.', '{', '[]', '{"men":[]}', '{"men":{}}', '{"men":{"5":{"ball":"fly"}}}', '{"men":{"__proto__":{"ball":"shoot"}}}']) expect(read(t, scene(), 0).failed, t).toBe('unreadable'); });
  it('a sentence stays on one line and fits on the screen', () => { const a = read(JSON.stringify({ say: `a\nb ${'c'.repeat(200)}`, men: { 5: { ball: 'shoot' } } }), scene(), 0); expect(a.say).toHaveLength(SAY); expect(a.say).not.toContain('\n'); });
});

describe('the words a model writes', () => {
  it('say as much as the orders themselves: the scripted player, put into words, plays the very same match', async () => {
    const words = (a: Act) => a.do === 'go' ? `go ${a.x} ${a.y}${a.sprint ? ' sprint' : ''}` : a.do === 'mark' || a.do === 'tackle' || a.do === 'slide' ? `${a.do} ${a.who}` : a.do === 'pass' ? `pass ${a.to}${a.free ? ' free' : ''}${a.lob ? ' lob' : ''}` : a.do === 'shoot' ? `shoot ${a.within ?? ''}` : a.do;
    // Rounded alike on both sides, since a model writes round numbers.
    const plain = (m: Match, team: 0 | 1) => { const c = captain(m, team); for (const plan of Object.values(c.orders.men)) for (const l of [plan.ball, plan.ours, plan.theirs]) l?.forEach((a) => { if (a.do === 'go') { a.x = Math.round(a.x); a.y = Math.round(a.y); } }); return c; };
    const written = (m: Match, team: 0 | 1) => { const { orders, say } = plain(m, team); return JSON.stringify({ say, men: Object.fromEntries(Object.entries(orders.men).map(([n, p]) => [n, Object.fromEntries(Object.entries(p).map(([k, l]) => [k, (l as Act[]).map(words).join('; ')]))])), changes: orders.changes?.map((c) => `${c.out}>${c.on}`) }); };
    let refused = 0; const a = await play((m, t) => plain(m, t)), b = await play((m, t) => { const x = read(written(m, t), m, t); refused += x.refused?.length ?? 0; return x; }); expect(b.end).toEqual(a.end); expect(refused).toBe(0); expect(b.end.score[0]).toBeGreaterThan(b.end.score[1]);
  });
});

describe('the team sheet', () => {
  it('300 words at most, and never cut', () => { expect(sheetOf(` ${'word '.repeat(300)}`)).toHaveLength(1499); expect(() => sheetOf('word '.repeat(301))).toThrow('301 words'); expect(() => sheetOf('  ')).toThrow('0 words'); });
  it('the three of the trial fit, and reach the model and the match file', async () => {
    for (const s of [plain, press, deep]) { expect(s.length).toBeGreaterThan(200); expect(brief(180, sheetOf(s))).toContain(s.trim()); }
    const { g, calls } = gate(() => reply(GOOD)); g.purse = new Purse(paper(), 1e9); const f = await play(coached(g, 180, sheetOf(plain))); expect(JSON.parse(String(calls[0].init.body)).messages[0].content).toContain(plain.trim()); expect(f.sides[0].sheet).toBe(plain.trim());
  });
});

describe('a match with a fake model', () => {
  it('a turn at each restart and every 2 or 3 seconds of play, and the file gives the match back', async () => {
    for (const every of [120, 180]) {
      const { g, calls } = gate(() => reply(GOOD)); g.purse = new Purse(paper(), 1e9); const f = await play(coached(g, every, 'x'), every);
      expect(calls).toHaveLength(f.turns.length); expect(f.turns.length).toBeGreaterThan(10800 / every - 1); expect(f.turns.length).toBeLessThan((10800 / every) * 1.6);
      const r = new Rerun(JSON.parse(JSON.stringify(f))); let last = 0, was = r.g.m.gate; while (r.g.m.phase !== 'over') { const t = r.next(); if (t.length) { expect(r.g.m.gate - 1 - last === every || r.g.m.gate - 1 < last + every).toBe(true); last = r.g.m.gate - 1; } was = r.g.m.gate; } expect(was).toBeGreaterThan(0); expect(r.faithful).toBe(true);
    }
  });
  it('bad, silent and failing answers: the orders before go on, and each is counted', async () => {
    const { g } = gate((n) => (n % 4 === 0 ? reply('no idea') : n % 4 === 1 ? reply(GOOD) : n % 4 === 2 ? reply(null) : new Response('down', { status: 500 }))); g.purse = new Purse(paper(), 1e9);
    const f = await play(coached(g, 180, 'x')), kinds = f.turns.map((t) => t.failed ?? 'good'); expect(kinds.slice(0, 4)).toEqual(['good', 'unreadable', 'error', 'unreadable']); expect(f.turns.filter((t) => t.failed).every((t) => !t.orders)).toBe(true);
    const r = new Rerun(f); for (let i = 0; i <= f.turns[3].step; i++) r.next(); expect(r.g.orders[0]).toEqual(f.turns[0].orders);
    while (r.g.m.phase !== 'over') r.next(); expect(r.faithful).toBe(true);
  });
  it('a late answer is not waited for, asked once, and paid at the full price', async () => {
    const { g, calls } = gate(() => new Promise<Response>(() => {}), { patience: 30 }), a = await coached(g, 180, 'x')(scene(), 0, undefined); expect(a.failed).toBe('late'); expect(a.ms).toBeLessThan(2000); expect(calls).toHaveLength(1); expect(calls[0].init.signal!.aborted).toBe(true); expect(g.purse.spent).toBeCloseTo(a.cost!, 5); expect(a.cost).toBeGreaterThan(0.01);
  });
  it('a body that never ends is late too', async () => { const { g } = gate(() => new Response(new ReadableStream()), { patience: 30 }); expect((await coached(g, 180, 'x')(scene(), 0, undefined)).failed).toBe('late'); });
  it('the gateway is told not to try again by itself', async () => { const { g, calls } = gate(() => reply(GOOD)); await coached(g, 180, 'x')(scene(), 0, undefined); expect((calls[0].init.headers as Record<string, string>)['x-litellm-num-retries']).toBe('0'); });
});

describe('two models', () => {
  it('each side is asked for itself, with its own sheet, and the match plays again the same', async () => {
    const one = gate(() => reply(GOOD)), two = gate(() => reply(GOOD.replace('shoot 14', 'shoot 8'))); for (const { g } of [one, two]) g.purse = new Purse(paper(), 1e9);
    const a = coached(one.g, 180, 'SHEET-ONE'), b = coached(two.g, 180, 'SHEET-TWO'), f = await play((m, t, l) => (t ? b : a)(m, t, l), 180, [ME, { ...ME, model: 'other' }]);
    expect(one.calls.length).toBe(two.calls.length); expect(f.turns).toHaveLength(one.calls.length * 2); expect(one.calls.every((c) => !String(c.init.body).includes('SHEET-TWO'))).toBe(true); expect(two.calls.every((c) => !String(c.init.body).includes('SHEET-ONE'))).toBe(true);
    const r = new Rerun(JSON.parse(JSON.stringify(f))); while (r.g.m.phase !== 'over') r.next(); expect(r.faithful).toBe(true);
  });
  it('their sentences take turns on the screen, five seconds each at least', () => {
    const c = new Caption(), say = (team: 0 | 1, s: string): Turn => ({ step: 0, team, say: s }), shown: string[] = [];
    for (let at = 0; at < 30_000; at += 100) { if (at % 3000 === 0) c.hear([say(0, `cyan ${at}`), say(1, `red ${at}`)]); if (c.tick(at)) shown.push(`${at} ${c.now!.say!.split(' ')[0]}`); }
    expect(shown).toEqual(['0 cyan', '5000 red', '10000 cyan', '15000 red', '20000 cyan', '25000 red']);
  });
});

describe('the money', () => {
  const once = (g: Gateway) => coached(g, 180, 'x')(scene(), 0, undefined);
  it('with $9.99 spent, no call leaves', async () => { const { g, calls } = gate(() => reply(GOOD), { purse: new Purse(paper('9.99 before\n')) }); await expect(once(g)).rejects.toThrow(Stop); expect(calls).toHaveLength(0); expect(g.purse.spent).toBe(9.99); });
  it('a second run reads the total of the first', async () => { const p = paper(), a = gate(() => reply(GOOD), { purse: new Purse(p) }); await once(a.g); expect(new Purse(p).spent).toBeCloseTo(0.0045, 6); const b = gate(() => reply(GOOD), { purse: new Purse(p) }); await once(b.g); expect(new Purse(p).spent).toBeCloseTo(0.009, 6); });
  it('what a call can cost is set aside before it leaves', async () => { const p = paper(); let during = 0; await once(gate(() => { during = new Purse(p).spent; return reply(GOOD); }, { purse: new Purse(p) }).g); expect(during).toBeGreaterThan(0.01); expect(new Purse(p).spent).toBeLessThan(during); });
  it('two calls at once cannot pass the limit together', async () => { const { g, calls } = gate(() => reply(GOOD), { purse: new Purse(paper(), 0.02) }), ask = coached(g, 180, 'x'), m = scene(), r = await Promise.allSettled([ask(m, 0, undefined), ask(m, 1, undefined)]); expect(r.map((x) => x.status)).toEqual(['fulfilled', 'rejected']); expect(calls).toHaveLength(1); });
  it('the cost the gateway gives counts when it is higher, and the most when nobody says', async () => {
    const cost = async (r: () => Response) => (await once(gate(r).g)).cost!; expect(await cost(() => reply(GOOD, { 'x-litellm-response-cost': '0.02' }))).toBe(0.02); expect(await cost(() => reply(GOOD, { 'x-litellm-response-cost': '0.0001' }))).toBeCloseTo(0.0045, 6); expect(await cost(() => reply(GOOD, {}, null))).toBeGreaterThan(0.01); expect(await cost(() => reply(GOOD, { 'x-litellm-response-cost': 'free' }, {}))).toBeGreaterThan(0.01);
  });
  it('a total that cannot be read, or a price nobody knows, stops everything', async () => { for (const more of [{ purse: new Purse(paper('??\n')) }, { price: { read: NaN, write: 1 } }]) { const { g, calls } = gate(() => reply(GOOD), more); await expect(once(g)).rejects.toThrow(Stop); expect(calls).toHaveLength(0); } });
  it('a refused key stops the match for free; a line that stays down stops it too', async () => { const { g, calls } = gate(() => new Response('', { status: 401 })); await expect(once(g)).rejects.toThrow('HTTP 401'); expect(calls).toHaveLength(1); expect(g.purse.spent).toBeCloseTo(0, 9); const d = gate(() => Promise.reject(new Error('down'))); await expect(play(coached(d.g, 180, 'x'))).rejects.toThrow(Stop); expect(d.calls).toHaveLength(DOWN); });
});

describe('the key', () => {
  it('the list of models gives the prices it finds, and an error without the address', async () => {
    const { g } = gate(() => new Response('')), said = (list: unknown, info: Response) => ({ ...g, fetch: (async (url: string) => (url.endsWith('/models') ? new Response(JSON.stringify({ data: list })) : info)) as unknown as typeof fetch });
    expect(await models(said([{ id: 'b' }, { id: 'a' }], new Response(JSON.stringify({ data: [{ model_name: 'a', model_info: { input_cost_per_token: 1e-6, output_cost_per_token: 5e-6 } }] }))))).toEqual([{ name: 'a', price: { read: 1, write: 5 } }, { name: 'b' }]);
    expect(await models(said([{ id: 'a' }], new Response('', { status: 403 })))).toEqual([{ name: 'a' }]);
    await expect(models({ ...g, fetch: (() => Promise.reject(new Error(`${ADDRESS} ${KEY}`))) as typeof fetch })).rejects.toThrow('does not answer');
  });
  it('goes in the header, and into no message, total, file or error', async () => {
    const p = paper(), out: string[] = [], { g, calls } = gate((n) => { if (n === 1) return Promise.reject(new Error(`${ADDRESS} ${KEY}`)); if (n === 2) return new Response(`${ADDRESS} ${KEY}`, { status: 500 }); return reply(GOOD); }, { purse: new Purse(p, 1e9) });
    out.push(JSON.stringify(await play(coached(g, 180, 'x')))); const no = gate(() => new Response(KEY, { status: 403 })); await Promise.resolve(coached(no.g, 180, 'x')(scene(), 0, undefined)).catch((e: Error) => out.push(String(e), e.stack ?? ''));
    out.push(p.text, ...calls.map((c) => String(c.init.body))); expect((calls[0].init.headers as Record<string, string>).authorization).toBe(`Bearer ${KEY}`); for (const s of out) { expect(s).not.toContain(KEY); expect(s).not.toContain('gateway.invalid'); }
  });
});

it('ends change sides with equal men, whoever coaches', () => { const worth = (s: (typeof EVEN)[0]) => s.members.map((q) => [q.role, q.attr, q.home]); expect(worth(EVEN[0])).toEqual(worth(EVEN[1])); expect(EVEN.every((s) => !s.synergy)).toBe(true); });
