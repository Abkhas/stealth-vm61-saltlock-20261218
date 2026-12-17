// WARY rises in cones, cools when line of sight breaks in fog — recovery is the game.
export function stepWary(w, seen, hidden, dt){
  if (seen > 0 && !hidden) w.wary = Math.min(100, w.wary + seen*46*dt);
  else w.wary = Math.max(0, w.wary - (hidden ? 30 : 11)*dt);   // cools fast in fog: 76% -> 18% in ~2s
  if (seen > 0 && !hidden) w.belief = { x: w.lastSeenX, y: w.lastSeenY, age: 0 };
  if (w.belief) w.belief.age += dt;
  return w.wary;
}
export const nearMiss = (peak, now) => peak >= 70 && peak < 100 && now < peak - 18;
