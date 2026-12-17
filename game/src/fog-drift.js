// Fog is moving cover: banks drift on the tide clock; inside fog you are HIDDEN.
export function fogAt(level, t){
  return level.fog.map(f => ({ ...f, x: f.x + Math.sin(t*0.11 + f.phase)*f.drift*4,
    clears: Math.max(0.4, 2.6 - ((t*0.11 + f.phase) % 2.6)) }));
}
export function inFog(banks, x, y){
  return banks.some(b => ((x-b.x)/b.rx)**2 + ((y-b.y)/b.ry)**2 <= 1);
}
export function inCover(level, x, y){
  return level.cover.some(c => x>c.x-c.w/2 && x<c.x+c.w/2 && y>c.y-c.h/2 && y<c.y+c.h/2);
}
