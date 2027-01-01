import { blast, buzz, cast, CAST_NAMES, floored, hall, hum, pendulum, rain, ROOMS, stomp, TAKES } from './foundry';
/** Casts everything away from the frame loop: the menu never waits for a sound. */
onmessage = (e: MessageEvent<number>) => {
  const send = (key: string, waves: Float32Array[]) => (postMessage as (m: unknown, t: Transferable[]) => void)({ key, waves }, waves.map((w) => w.buffer as ArrayBuffer));
  for (const r of Object.keys(ROOMS)) send(`hall ${r}`, hall(e.data, r)); for (const n of CAST_NAMES) for (let k = 0; k < (TAKES[n] ?? 1); k++) send(n + k, [cast(n, k, e.data)]); send('floor slab', [floored('slab', e.data)]); send('rain', [rain(e.data)]); send('hum', [hum(e.data)]); send('blast', [blast(e.data)]); send('buzz', [buzz(e.data)]); send('stomp', [stomp(e.data)]); send('pendulum', [pendulum(e.data)]);
};
