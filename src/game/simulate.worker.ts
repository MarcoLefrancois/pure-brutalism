import { simulate, type Bout } from '../core/season';
/** A whole match away from the frame loop: the screen never waits for a score. */
onmessage = (e: MessageEvent<Bout>) => postMessage(simulate(e.data));
