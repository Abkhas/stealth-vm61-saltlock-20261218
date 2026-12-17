// Almanac: 15 piers, 360 crossings, medal grid, UNSEEN grade S route, warden roster.
import { PIERS, LEVELS, MEDALS, WARDENS, WATCH_KINDS, PIER_NAMES } from './config.js';
export function drawAlmanac(g){
  g.fillStyle = '#fdf6e3'; g.fillRect(0,0,1024,640);
  g.fillStyle = '#123a5c'; g.font = 'bold 34px system-ui'; g.fillText('SALTLOCK ALMANAC — 15 piers · 360 crossings · 1,080 medals', 36, 52);
  g.font = 'bold 19px system-ui'; g.fillStyle = '#b3541e';
  g.fillText('UNSEEN grade S route: fog corridor -> bank-or-carry -> gangway, no bell, full carry', 36, 86);
  PIER_NAMES.forEach((p,i)=>{ const x=36+(i%5)*196, y=120+Math.floor(i/5)*92;
    g.fillStyle = i%2?'#dceef7':'#fdeeda'; g.fillRect(x,y,182,78);
    g.fillStyle='#123a5c'; g.font='bold 18px system-ui'; g.fillText(`${i+1}. ${p}`, x+10, y+26);
    g.font='15px system-ui'; g.fillText('24 crossings · 72 medals', x+10, y+50);
    g.fillStyle='#e8a13a'; for(let m=0;m<6;m++){ g.beginPath(); g.arc(x+18+m*26,y+66,8,0,7); g.fill(); } });
  g.fillStyle='#123a5c'; g.font='bold 19px system-ui';
  g.fillText('12 lantern wardens · 14 watch kinds · 12 tricks · 18 cover kinds', 36, 428);
  g.font='16px system-ui';
  g.fillText(WARDENS.join('  ·  '), 36, 458);
  g.fillText(WATCH_KINDS.slice(0,7).join(' · '), 36, 488);
  g.fillText(WATCH_KINDS.slice(7).join(' · '), 36, 514);
  g.font='bold 18px system-ui'; g.fillStyle='#b3541e';
  g.fillText(`Bot-verified ${LEVELS}/${LEVELS} unseen · ${MEDALS.toLocaleString()} medals · press A to return to the deck`, 36, 566);
  g.fillStyle='#123a5c'; g.font='16px system-ui';
  g.fillText('Medals per crossing: UNSEEN · NO BELL · FULL CARRY $360', 36, 596);
}
