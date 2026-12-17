// THE SALTLOCK FERRY — shared constants: scale, wardens, kinds, verbs.
export const W = 1024, H = 640;
export const CROSSINGS = 45, TIDE_STATES = 8;           // 45 x 8 = 360 levels
export const LEVELS = CROSSINGS * TIDE_STATES;          // 360
export const MEDALS = LEVELS * 3;                       // 1,080 unseen/no-bell/full-carry
export const PIERS = 15;
export const BANK = 180, CARRY = 360;
export const WARDENS = ['MARA','TOMAS','INES','PIOTR','SABLE','OTTO','RUE','CASIMIR','LOTTIE','BRAM','YARA','NOEL'];
export const WATCH_KINDS = ['lantern swing','ferry dog','bell rope','deck mirror','gull flock','tide gauge','fare punch','oil lamp','rope winch','salt sacks','signal flag','purser ledger','fog horn','gangway chain']; // 14
export const TRICKS = ['rope coil','oil slick','gull feed','fog horn','fare punch','salt spill','lantern dim','bell decoy','crate shift','awning drop','coal dust','ticket flutter']; // 12
export const COVER_KINDS = ['fog bank','crate stack','lifeboat','funnel shadow','awning','coal pile','salt sacks','ticket booth','rope coil pile','oil drums','gangway screen','purser cabin','mast shadow','bench row','cargo net','stairwell','vent steam','tarpaulin']; // 18
export const VERBS = [
  { key:'1', name:'ROPE', price:20, effect:'trip one patrol' },
  { key:'2', name:'OIL', price:35, effect:'lantern slips, cone shrinks' },
  { key:'3', name:'GULL FEED', price:15, effect:'gulls turn two heads' },
  { key:'4', name:'FOG HORN', price:50, effect:'fog thickens 4s' },
  { key:'5', name:'FARE PUNCH', price:40, effect:'false trail, belief moves' },
];
export const TIDES = ['dawn fog','morning drift','noon clear','afternoon haze','dusk fog','moon clear','night fog','salt storm'];
export const PIER_NAMES = ['Saltlock','Gullstairs','Tidegate','Brineford','Lantern Row','Coal Wharf','Mistral','Purser Point','Bellhaven','Ferry Steps','Saltmarsh','Iron Pier','Fogmarket','Gangway End','Last Crossing'];
