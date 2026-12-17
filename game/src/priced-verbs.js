// Five priced verbs as physical deck objects; each loss is printed on the verb.
import { VERBS } from './config.js';
export function useVerb(state, i){
  const v = VERBS[i]; if (!v || state.purse < v.price) return `Need $${v.price} for ${v.name}.`;
  state.purse -= v.price; state.spent += v.price;
  if (i===0) state.tripUntil = state.t + 3;                 // rope: nearest patrol pauses
  if (i===1) state.dimUntil = state.t + 4;                  // oil: cones shrink
  if (i===2) state.gullUntil = state.t + 3;                 // gulls turn heads
  if (i===3) state.fogBoostUntil = state.t + 4;             // horn: fog thickens
  if (i===4){ const w = state.level.wardens[0];             // fare punch: false trail moves belief
    w.belief = { x: 240, y: 170, age: 0 }; w.wary = Math.max(0, w.wary - 34); }
  return `${v.name} -$${v.price}: ${v.effect}.`;
}
