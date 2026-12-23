import type { Match } from '../core/match';
import { brief, read, state } from './prompt';
import type { Answer, Ask, Turn } from './turns';

/** Dollars for the whole trial, all runs together. */
export const LIMIT = 10;
/** Milliseconds a model has to answer, once. */
export const PATIENCE = 30_000;
/** Calls that fail one after the other before the match is given up: the line is down, and each may still be billed. */
export const DOWN = 5;
/** Dollars per million tokens. */
export interface Price { read: number; write: number }

/** Lines written one after the other, never changed: what has been set aside, then what was given back. */
export interface Ledger { read(): string; add(line: string): void }
/** The trial stops: nothing more may be spent, or the gateway will not have us. Not a turn gone wrong. */
export class Stop extends Error {}

/**
 * What the trial has spent. The most a call can cost is written down before it leaves and corrected after,
 * so a run that dies in the middle has already paid for it.
 */
export class Purse {
  constructor(private readonly ledger: Ledger, readonly limit = LIMIT) {}
  get spent(): number {
    return this.ledger.read().split('\n').filter((l) => l.trim()).reduce((sum, l) => { const v = Number(l.split(' ')[0]); if (!Number.isFinite(v)) throw new Stop('Spending total: a line cannot be read, so nothing more is spent'); return sum + v; }, 0);
  }
  /** Sets the most a call can cost aside, or stops the trial. */
  hold(most: number, what: string): void {
    if (!(most > 0) || !Number.isFinite(most)) throw new Stop('Spending: the price of this call is unknown');
    const spent = this.spent; if (spent + most > this.limit) throw new Stop(`Spending: $${spent.toFixed(4)} spent, and this call could pass $${this.limit}`);
    this.ledger.add(`${most.toFixed(6)} held ${what}`);
  }
  /** The real cost is known. */
  settle(most: number, cost: number, what: string): void { this.ledger.add(`${(cost - Number(most.toFixed(6))).toFixed(6)} settled ${what}`); }
}

export interface Gateway {
  /** The address up to /v1, and the key: from the environment, and written nowhere. */
  address: string; key: string; model: string; price: Price; purse: Purse;
  /** Most tokens an answer may take, thinking included. */
  room?: number; patience?: number; fetch?: typeof fetch;
}

/** On the high side: English and numbers come to three or four bytes a token. */
const tokens = (text: string) => Math.ceil(new TextEncoder().encode(text).length / 2) + 50;
const whole = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0);

/** One call, one attempt. Whatever goes wrong comes back as an answer without orders; only money and a refusal stop the match. */
async function call(g: Gateway, system: string, user: string): Promise<{ text?: string } & Pick<Answer, 'failed' | 'tokens' | 'cost' | 'billed' | 'ms'>> {
  const room = g.room ?? 2000, cost = (i: number, o: number) => (i * g.price.read + o * g.price.write) / 1e6, most = cost(tokens(system + user), room);
  g.purse.hold(most, g.model);
  const from = performance.now(), stop = new AbortController(), ms = () => Math.round(performance.now() - from); let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<'late'>((done) => { timer = setTimeout(() => { done('late'); stop.abort(); }, g.patience ?? PATIENCE); });
  const ask = async () => {
    const res = await (g.fetch ?? fetch)(`${g.address.replace(/\/+$/, '')}/chat/completions`, { method: 'POST', redirect: 'error', signal: stop.signal, // The gateway tries again by itself unless told not to, and would bill each time.
      headers: { 'content-type': 'application/json', authorization: `Bearer ${g.key}`, 'x-litellm-num-retries': '0' }, body: JSON.stringify({ model: g.model, max_tokens: room, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }) });
    return { status: res.status, ok: res.ok, paid: res.headers.get('x-litellm-response-cost'), body: res.ok ? ((await res.json()) as { choices?: { message?: { content?: unknown } }[]; usage?: { prompt_tokens?: unknown; completion_tokens?: unknown } }) : undefined };
  };
  try {
    const got = await Promise.race([ask(), late]);
    // The gateway may still bill what we did not wait for: the whole amount stays set aside.
    if (got === 'late') return { failed: 'late', cost: most, ms: ms() };
    if (!got.ok) {
      const turnedAway = got.status >= 400 && got.status < 500; if (turnedAway) g.purse.settle(most, 0, g.model);
      if (turnedAway && got.status !== 408 && got.status !== 429) throw new Stop(`The gateway refuses the call (HTTP ${got.status}): key, model name or budget`);
      return { failed: 'error', cost: turnedAway ? 0 : most, ms: ms() };
    }
    const i = whole(got.body?.usage?.prompt_tokens), o = whole(got.body?.usage?.completion_tokens), told = got.paid ? Number(got.paid) : NaN;
    // The gateway knows best; then the tokens; without either, the most it could be. The higher one when both are there.
    const real = i || o ? Math.max(cost(i, o), told > 0 ? told : 0) : told > 0 ? told : most;
    g.purse.settle(most, real, g.model);
    const text = got.body?.choices?.[0]?.message?.content;
    return { ...(typeof text === 'string' ? { text } : {}), tokens: [i, o], cost: real, ...(Number.isFinite(told) ? { billed: told } : {}), ms: ms() };
  } catch (e) {
    // The message of a failed call may name the address: it goes nowhere.
    if (e instanceof Stop) throw e; return { failed: 'error', cost: most, ms: ms() };
  } finally { clearTimeout(timer); }
}

/** The models the key may use, with their price in dollars per million tokens when the gateway gives it. Free. */
export async function models(g: Pick<Gateway, 'address' | 'key' | 'fetch'>): Promise<{ name: string; price?: Price }[]> {
  const get = async (path: string): Promise<Record<string, unknown>[]> => {
    try {
      const res = await (g.fetch ?? fetch)(`${g.address.replace(/\/+$/, '')}${path}`, { redirect: 'error', signal: AbortSignal.timeout(PATIENCE), headers: { authorization: `Bearer ${g.key}` } });
      if (!res.ok) throw new Stop(`The gateway refuses the list of models (HTTP ${res.status})`);
      const { data } = (await res.json()) as { data?: unknown }; return Array.isArray(data) ? data : [];
    } catch (e) { if (e instanceof Stop) throw e; throw new Stop('The gateway does not answer: address, network or VPN'); }
  };
  const names = [...new Set((await get('/models')).map((d) => String(d.id)))].sort(), info = await get('/model/info').catch(() => []);
  return names.map((name) => {
    const i = info.find((d) => d.model_name === name)?.model_info as { input_cost_per_token?: unknown; output_cost_per_token?: unknown } | undefined, read = whole(i?.input_cost_per_token) * 1e6, write = whole(i?.output_cost_per_token) * 1e6;
    return { name, ...(read && write ? { price: { read, write } } : {}) };
  });
}

/** A model as the coach of a team, for one match. It gets the state of the turn and nothing it said before. */
export function coached(g: Gateway, every: number, sheet: string): Ask {
  const system = brief(every, sheet), before: ([number, number] | undefined)[] = []; let down = 0;
  return async (m: Match, team: 0 | 1, last: Turn | undefined): Promise<Answer> => {
    const user = state(m, team, last, before[team]); before[team] = [m.score[team], m.score[team ? 0 : 1]];
    const { text, ...how } = await call(g, system, user);
    down = how.failed === 'error' ? down + 1 : 0; if (down >= DOWN) throw new Stop(`The gateway failed ${DOWN} times in a row`);
    return how.failed ? how : { ...(text === undefined ? { failed: 'unreadable' as const } : read(text, m, team)), ...how };
  };
}
