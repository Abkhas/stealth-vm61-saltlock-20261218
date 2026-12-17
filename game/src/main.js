// THE SALTLOCK FERRY — game loop: drift with the fog, bank $180 safe or carry $360 past the lanterns.
import { makeLevel } from './levels.js';
import { fogAt, inFog, inCover } from './fog-drift.js';
import { wardenPose, seesPlayer } from './warden-ai.js';
import { stepWary } from './wary-detection.js';
import { settle } from './bank-or-carry.js';
import { useVerb } from './priced-verbs.js';
import { bindInput, moveVector } from './input.js';
import { drawDeck } from './render-deck.js';
import { drawAlmanac } from './almanac.js';

const canvas = document.getElementById('game'), g = canvas.getContext('2d');
const st = { canvas, keys:{}, screen:'deck', crossing:0, tide:0, t:0, px:330, py:310,
  purse:120, spent:0, bellUntil:-9, dimUntil:-9, tripUntil:-9, gullUntil:-9, fogBoostUntil:-9,
  cooling:0, peak:0, message:'WASD/click move · Shift runs loud · B banks $180 · reach EXIT to carry $360 · A almanac',
  level:null, run:false, waypoint:null, wantBank:false, wantNext:false, done:false };
function load(c,t){ st.crossing=c%45; st.tide=t%8; st.level=makeLevel(st.crossing,st.tide);
  st.px=330; st.py=310; st.t=0; st.peak=0; st.cooling=0; st.done=false;
  st.message=`${st.level.pier} crossing ${st.crossing+1}/45 · tide ${st.tide+1}/8 — fog hides you`; }
load(0,0);
bindInput(st, i => { st.message = useVerb(st,i); });
let last = performance.now();
function frame(now){
  const dt = Math.min(0.05,(now-last)/1000); last = now;
  if (st.screen==='almanac'){ drawAlmanac(g); requestAnimationFrame(frame); return; }
  if (!st.done){
    st.t += dt;
    const mv = moveVector(st); st.run = mv.run && mv.moving;
    const speed = st.run ? 235 : 128;   // blind rushing is negative-EV: noise + wary outrun every timer
    st.px = Math.max(24, Math.min(1000, st.px + mv.x*speed*dt));
    st.py = Math.max(64, Math.min(500, st.py + mv.y*speed*dt));
    const banks = fogAt(st.level, st.t);
    const hidden = inFog(banks, st.px, st.py) || inCover(st.level, st.px, st.py) || st.t < st.fogBoostUntil;
    let maxWary = 0;
    for (const w of st.level.wardens){
      const p = wardenPose(w, st.t);
      let seen = seesPlayer(p, st.px, st.py, st.t < st.bellUntil);
      if (st.run && Math.hypot(st.px-p.x, st.py-p.y) < 120) seen = Math.max(seen, 0.8);
      w.lastSeenX = st.px; w.lastSeenY = st.py;
      stepWary(w, seen, hidden, dt); maxWary = Math.max(maxWary, w.wary);
    }
    if (maxWary > st.peak) st.peak = maxWary;
    if (st.peak >= 70 && maxWary < st.peak - 18 && st.t >= st.bellUntil){
      st.bellUntil = st.t + 6; st.message = 'NEAR MISS — bell rings, cones wide 6s. Break line of sight in fog to cool WARY.';
    }
    st.cooling = (st.peak >= 55 && maxWary < st.peak - 6) ? maxWary : 0;
    if (maxWary >= 100){ const r = settle('carry', true); st.done = true;
      st.message = `${r.line} Press N for the next crossing.`; }
    if (st.wantBank){ st.wantBank=false;
      if (st.px < 190){ const r=settle('bank',false); st.purse+=r.paid; st.done=true;
        st.message=`${r.line} Press N for the next crossing.`; }
      else st.message='The purser safe is at the left — bank $180 there, or carry $360 to EXIT.'; }
    if (st.px > 905 && st.py > 240 && st.py < 370){ const r=settle('carry',false);
      st.purse += r.paid - st.spent; st.done=true;
      st.message=`${r.line} Medals: UNSEEN${st.peak<70?' ✓':''} · NO BELL${st.bellUntil<0?' ✓':''} · FULL CARRY ✓ — press N.`; }
  }
  if (st.wantNext){ st.wantNext=false; load(st.crossing + (st.tide===7?1:0), st.tide+1); }
  drawDeck(g, st);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
