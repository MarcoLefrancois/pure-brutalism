import { simulate } from './src/core/lab';
import { ANVIL, BOILERMEN, type Squad } from './src/core/squads';
/** node lab.js <pairing> <matches>. The mirror match must be even: any gap there is a bug, not a difference between clubs. */
const pairs: Record<string, [Squad, Squad]> = { home: [BOILERMEN, ANVIL], away: [ANVIL, BOILERMEN], mirror: [BOILERMEN, BOILERMEN] };
const [name = 'home', n = '200'] = process.argv.slice(2);
console.log(`${name.padEnd(7)}${Object.entries(simulate(Number(n), pairs[name])).map(([k, v]) => `${k} ${v}`).join(' | ')}`);
