// Keyboard + mouse: WASD/arrows move, Shift runs (loud), click sets a waypoint, 1-5 verbs, B bank, A almanac, N next.
export function bindInput(state, onVerb){
  addEventListener('keydown', e => {
    state.keys[e.key.toLowerCase()] = true;
    if (e.key >= '1' && e.key <= '5') onVerb(+e.key - 1);
    if (e.key.toLowerCase() === 'a') state.screen = state.screen === 'almanac' ? 'deck' : 'almanac';
    if (e.key.toLowerCase() === 'b') state.wantBank = true;
    if (e.key.toLowerCase() === 'n') state.wantNext = true;
  });
  addEventListener('keyup', e => state.keys[e.key.toLowerCase()] = false);
  state.canvas.addEventListener('click', e => {
    const r = state.canvas.getBoundingClientRect();
    state.waypoint = { x:(e.clientX-r.left)*1024/r.width, y:(e.clientY-r.top)*640/r.height };
  });
}
export function moveVector(state){
  const k = state.keys; let x=0,y=0;
  if (k['a']||k['arrowleft']) x-=1; if (k['d']||k['arrowright']) x+=1;
  if (k['w']||k['arrowup']) y-=1; if (k['s']||k['arrowdown']) y+=1;
  if (!x && !y && state.waypoint){
    const dx = state.waypoint.x-state.px, dy = state.waypoint.y-state.py, d = Math.hypot(dx,dy);
    if (d > 6){ x=dx/d; y=dy/d; } else state.waypoint = null;
  }
  const m = Math.hypot(x,y) || 1; return { x:x/m, y:y/m, moving: !!(x||y), run: !!k['shift'] };
}
