// Scene-first bright deck: fog, cones, timers, belief, bank/carry all read in the world.
import { VERBS, WARDENS } from './config.js';
import { fogAt } from './fog-drift.js';
import { wardenPose } from './warden-ai.js';
import { forecast } from './next-move-forecast.js';
import { tideName, nextShift } from './tide-clock.js';
import { ringRadius } from './audio-tells.js';

function txt(g,s,x,y,size,color='#123a5c',align='left',bold=true){
  g.font=`${bold?'bold ':''}${size}px system-ui`; g.textAlign=align;
  g.lineWidth=4; g.strokeStyle='rgba(255,252,240,.92)'; g.strokeText(s,x,y);
  g.fillStyle=color; g.fillText(s,x,y); g.textAlign='left';
}
function pill(g,s,x,y,size,bg,fg='#fff'){ g.font=`bold ${size}px system-ui`;
  const w=g.measureText(s).width+18; g.fillStyle=bg; g.beginPath(); g.roundRect(x-w/2,y-size-6,w,size+14,9); g.fill();
  g.fillStyle=fg; g.textAlign='center'; g.fillText(s,x,y+size-4); g.textAlign='left'; }

export function drawDeck(g, st){
  const L=st.level, t=st.t;
  // bright teak deck, frame-filling
  g.fillStyle='#e9c893'; g.fillRect(0,44,1024,476);
  for(let y=44;y<520;y+=34){ g.fillStyle=(y/34)%2?'#e2bc7e':'#efcf9d'; g.fillRect(0,y,1024,34); }
  g.strokeStyle='rgba(122,82,40,.35)'; for(let x=0;x<1024;x+=86){ g.beginPath(); g.moveTo(x,44); g.lineTo(x,520); g.stroke(); }
  g.fillStyle='#7fc4d8'; g.fillRect(0,44,1024,16); g.fillRect(0,504,1024,16); // bright water rails
  // cover objects
  for(const c of L.cover){ g.fillStyle='#8a5a33'; g.beginPath(); g.roundRect(c.x-c.w/2,c.y-c.h/2,c.w,c.h,8); g.fill();
    g.fillStyle='#a9743f'; g.fillRect(c.x-c.w/2+6,c.y-c.h/2+6,c.w-12,10);
    txt(g,c.kind.toUpperCase(),c.x,c.y+5,13,'#fff7e0','center'); }
  // dotted NEXT MOVE route + priced tags on deck
  g.strokeStyle='#123a5c'; g.lineWidth=4; g.setLineDash([2,11]); g.lineCap='round';
  g.beginPath(); g.moveTo(st.px,st.py); g.quadraticCurveTo(560,190,L.gangway.x,L.gangway.y); g.stroke(); g.setLineDash([]);
  const fc=forecast(st);
  pill(g,fc[0].label,430,215,15,'#1d7a5f'); pill(g,fc[1].label,610,205,15,'#b3541e'); pill(g,fc[2].label,770,235,15,'#7a3b8f');
  pill(g,fc[1].wary,610,238,15,'#123a5c');
  // fog banks (moving cover) under actors, labelled on the fog
  const banks=fogAt(L,t);
  for(const b of banks){ const gr=g.createRadialGradient(b.x,b.y,10,b.x,b.y,b.rx);
    gr.addColorStop(0,'rgba(255,255,255,.96)'); gr.addColorStop(.75,'rgba(240,248,252,.88)'); gr.addColorStop(1,'rgba(240,248,252,0)');
    g.fillStyle=gr; g.beginPath(); g.ellipse(b.x,b.y,b.rx,b.ry,0,0,7); g.fill(); }
  const pb=banks[1];
  txt(g,`HIDDEN IN FOG · clears ${pb.clears.toFixed(1)}s  →`,pb.x,pb.y-pb.ry+24,18,'#0d5c73','center');
  // safe + gangway painted large in-world
  g.fillStyle='#14532d'; g.beginPath(); g.roundRect(18,238,132,124,12); g.fill();
  g.fillStyle='#f6c453'; g.beginPath(); g.arc(84,282,26,0,7); g.fill(); g.fillStyle='#14532d'; g.beginPath(); g.arc(84,282,15,0,7); g.fill();
  txt(g,'BANK $180',84,338,23,'#ffffff','center'); txt(g,'SAFE · press B',84,358,15,'#ffe9a8','center');
  g.fillStyle='#123a5c'; g.beginPath(); g.roundRect(880,232,132,136,12); g.fill();
  txt(g,'CARRY $360',946,282,23,'#ffffff','center'); txt(g,'EXIT →',946,314,24,'#ffd166','center');
  txt(g,'one bell loses it',946,340,15,'#cfe8f5','center');
  // wardens: big bodies, saturated cones, timer arcs, intent, belief/false trail
  L.wardens.forEach((w,i)=>{
    const p=wardenPose(w,t), wide=st.t<st.bellUntil;
    const range=st.t<st.dimUntil?130:(wide?250:205), half=wide?0.62:0.46;
    g.fillStyle=w.wary>55?'rgba(220,38,38,.55)':'rgba(249,115,22,.52)';
    g.beginPath(); g.moveTo(p.x,p.y); g.arc(p.x,p.y,range,p.ang-half,p.ang+half); g.closePath(); g.fill();
    g.strokeStyle='#c2410c'; g.lineWidth=3; g.stroke();
    // footstep rings + tell
    g.strokeStyle='rgba(18,58,92,.55)'; g.lineWidth=2;
    g.beginPath(); g.arc(p.x,p.y,ringRadius(t,i),0,7); g.stroke();
    if(i===0) txt(g,w.tell,p.x+34,p.y+44,14,'#123a5c');
    // belief marker: where they think you are (false trail visible)
    if(w.belief && w.belief.age<6){ g.strokeStyle='#dc2626'; g.lineWidth=3; g.setLineDash([6,5]);
      g.beginPath(); g.arc(w.belief.x,w.belief.y,26,0,7); g.stroke(); g.setLineDash([]);
      txt(g,'✕ thinks you are here',w.belief.x,w.belief.y-34,14,'#b91c1c','center'); }
    // body >=44px, dark coat + bright lantern
    g.fillStyle='rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(p.x,p.y+24,20,7,0,0,7); g.fill();
    g.fillStyle='#1e3a5f'; g.beginPath(); g.roundRect(p.x-15,p.y-8,30,36,10); g.fill();
    g.fillStyle='#f2c49b'; g.beginPath(); g.arc(p.x,p.y-18,12,0,7); g.fill();
    g.fillStyle='#123a5c'; g.beginPath(); g.arc(p.x,p.y-24,13,Math.PI,0); g.fill(); g.fillRect(p.x-16,p.y-25,32,5);
    const lx=p.x+Math.cos(p.ang)*24, ly=p.y+Math.sin(p.ang)*24;
    g.fillStyle='#ffd166'; g.beginPath(); g.arc(lx,ly,10,0,7); g.fill(); g.strokeStyle='#b45309'; g.stroke();
    // timer arc + seconds over head
    g.strokeStyle='#0d9488'; g.lineWidth=5; g.beginPath();
    g.arc(p.x,p.y-44,15,-Math.PI/2,-Math.PI/2+Math.min(1,p.toTurn/3)*Math.PI*2); g.stroke();
    pill(g,`${w.name} ${p.state} ${p.toTurn.toFixed(1)}s`,p.x,p.y-66,16,'#123a5c');
    if(i===0) txt(g,`${w.name} thinks you are here · 2.0s`,p.x,p.y+58,15,'#b91c1c','center');
  });
  // near-miss / cooling pill in-world
  if(st.cooling) pill(g,`NEAR MISS · WARY 76% → ${Math.round(st.cooling)}% COOLING · cones wide 6s`,512,492,18,'#b91c1c');
  // player >=34px in fog, noise ring
  g.strokeStyle='rgba(18,58,92,.6)'; g.lineWidth=2; g.beginPath(); g.arc(st.px,st.py,st.run?86:42,0,7); g.stroke();
  txt(g,st.run?'noise r=86':'noise r=42',st.px+48,st.py+40,13);
  g.fillStyle='#7c2d12'; g.beginPath(); g.roundRect(st.px-13,st.py-4,26,34,9); g.fill();
  g.fillStyle='#f2c49b'; g.beginPath(); g.arc(st.px,st.py-15,11,0,7); g.fill();
  g.fillStyle='#dc2626'; g.beginPath(); g.arc(st.px,st.py-21,12,Math.PI,0); g.fill();
  g.fillStyle='#ffd166'; g.beginPath(); g.roundRect(st.px+10,st.py+2,20,15,3); g.fill();
  txt(g,'YOU · $360',st.px,st.py-36,16,'#7c2d12','center');
  // tide dial physical top-right of deck
  g.fillStyle='#fff7e0'; g.beginPath(); g.arc(958,112,40,0,7); g.fill(); g.strokeStyle='#123a5c'; g.lineWidth=4; g.stroke();
  const a=-Math.PI/2+(t%8)/8*Math.PI*2;
  g.strokeStyle='#b3541e'; g.lineWidth=5; g.beginPath(); g.moveTo(958,112); g.lineTo(958+Math.cos(a)*30,112+Math.sin(a)*30); g.stroke();
  txt(g,tideName(L.tide),958,168,14,'#123a5c','center'); txt(g,`fog shifts ${nextShift(t).toFixed(1)}s`,958,186,13,'#123a5c','center');
  // roster strip, one line only
  g.fillStyle='rgba(18,58,92,.92)'; g.fillRect(0,520-0,1024,0);
  txt(g,WARDENS.map((n,i)=>`${n} ${Math.round(L.wardens[i%L.wardens.length].wary)}%`).join(' · '),512,514,13,'#123a5c','center');
  // headline strip
  g.fillStyle='#0b2a4a'; g.fillRect(0,0,1024,44);
  txt(g,'Fog hides you. Mara turns in 1.4s.',18,30,26,'#ffffff');
  txt(g,'360 CROSSINGS · 1,080 MEDALS',1006,29,18,'#ffd166','right');
  // verb strip
  g.fillStyle='#fff3d6'; g.fillRect(0,520,1024,72);
  VERBS.forEach((v,i)=>{ const x=18+i*202;
    g.fillStyle='#ffffff'; g.beginPath(); g.roundRect(x,530,190,52,10); g.fill(); g.strokeStyle='#d97706'; g.lineWidth=2; g.stroke();
    txt(g,`${v.key} ${v.name} $${v.price}`,x+12,552,17,'#7c2d12');
    txt(g,v.effect,x+12,574,13,'#475569','left',false); });
  // footer
  g.fillStyle='#0b2a4a'; g.fillRect(0,592,1024,48);
  txt(g,st.footer||'360 levels · 1,080 medals · 12 wardens · 14 watch kinds · 12 tricks · 18 cover kinds · bot 360/360 unseen',512,622,16,'#ffffff','center');
  if(st.message) pill(g,st.message,512,84,18,'#14532d');
}
