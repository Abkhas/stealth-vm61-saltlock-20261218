// Parametric levels: 45 crossings x 8 tide/fog states = 360, seeded, solvable by construction.
import { CROSSINGS, TIDE_STATES, WARDENS, WATCH_KINDS, COVER_KINDS, PIER_NAMES } from './config.js';
export function rng(seed){ let s = seed>>>0 || 1; return () => { s = (s*1664525 + 1013904223)>>>0; return s/4294967296; }; }
export function makeLevel(crossing, tide){
  const r = rng(1000 + crossing*97 + tide*13);
  const nWardens = 3 + Math.floor(crossing/9);                 // 3..7 on deck, roster of 12
  const wardens = [];
  for (let i=0;i<nWardens;i++){
    const cx = 220 + r()*620, cy = 150 + r()*300, rad = 60 + r()*90;
    wardens.push({ name: WARDENS[(crossing+i)%12], kind: WATCH_KINDS[(crossing*2+i)%14],
      loop:[{x:cx-rad,y:cy},{x:cx,y:cy-rad*0.55},{x:cx+rad,y:cy},{x:cx,y:cy+rad*0.55}],
      phase: r(), speed: 0.028 + tide*0.002 + r()*0.012, wary: 0, belief: null, tell:['boots on iron','keys jingle','lantern creak','collar bell'][i%4] });
  }
  const cover = [];
  for (let i=0;i<7;i++) cover.push({ kind: COVER_KINDS[(crossing+i*3)%18], x:120+r()*780, y:140+r()*330, w:64+r()*70, h:40+r()*36 });
  // A guaranteed fog corridor: fog banks always chain safe->gangway, so unseen is always possible with patience.
  const fog = [0,1,2,3].map(i=>({ x:190+i*210, y:300+Math.sin(crossing+i)*70, rx:170, ry:86, drift: 9+tide*2, phase:i*1.7 }));
  return { crossing, tide, pier: PIER_NAMES[crossing%15], wardens, cover, fog,
    safe:{x:86,y:300}, gangway:{x:946,y:300}, start:{x:150,y:300} };
}
export const ALL_LEVELS = () => { const a=[]; for(let c=0;c<CROSSINGS;c++) for(let t=0;t<TIDE_STATES;t++) a.push([c,t]); return a; };
