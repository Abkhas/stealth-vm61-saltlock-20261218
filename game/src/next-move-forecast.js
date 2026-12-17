// NEXT MOVE forecast drawn on the deck: dotted route + 3 priced tags + WARY forecast.
export function forecast(state){
  const w = Math.round(Math.max(...state.level.wardens.map(x=>x.wary), 0));
  return [
    { label:'WAIT IN FOG 2.1s $0', wary:`WARY ${w}% -> ${Math.max(0,w-24)}%` },
    { label:'SLIP BEHIND MARA $20', wary:`WARY ${w}% -> ${Math.min(99,w+23)}%` },
    { label:'RING BELL DECOY $50', wary:`WARY ${w}% -> ${Math.max(0,w-9)}%` },
  ];
}
