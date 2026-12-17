// Learnable patrol loops with look-away / turn telegraph timers.
export function wardenPose(w, t){
  const n = w.loop.length, u = ((t*w.speed + w.phase) % 1 + 1) % 1;
  const seg = Math.floor(u*n), f = u*n - seg;
  const a = w.loop[seg], b = w.loop[(seg+1)%n];
  const x = a.x + (b.x-a.x)*f, y = a.y + (b.y-a.y)*f;
  const ang = Math.atan2(b.y-a.y, b.x-a.x);
  const segLen = 1/(w.speed*n);                       // seconds per leg
  const toTurn = segLen*(1-f);
  return { x, y, ang, toTurn, looksAway: toTurn, state: toTurn < 1.0 ? 'TURNS' : 'LOOKS AWAY' };
}
export function seesPlayer(pose, px, py, wide){
  const dx = px-pose.x, dy = py-pose.y, d = Math.hypot(dx,dy);
  const range = wide ? 250 : 205, half = wide ? 0.62 : 0.46;
  if (d > range) return 0;
  let da = Math.abs(Math.atan2(dy,dx) - pose.ang); if (da > Math.PI) da = 2*Math.PI-da;
  return da < half ? Math.max(0.15, 1 - d/range) : 0;
}
