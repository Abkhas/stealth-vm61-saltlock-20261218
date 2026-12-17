# THE SALTLOCK FERRY

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm61-saltlock-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm61-saltlock-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Fog hides you. Mara turns in 1.4s.**
You are the night fare-thief on a fog-bound salt ferry. Fog banks
drift across the bright deck on the tide clock — fog is moving
cover. Inside fog you are HIDDEN; outside, twelve named lantern
wardens patrol learnable loops, each head carrying a look-away /
turn timer arc and seconds, an intent sentence ("MARA thinks you
are here · 2.0s"), a belief marker showing where they think you
are, and footstep rings with a sound tell (boots on iron, keys
jingle, lantern creak, collar bell).

**The decision is the picture:** BANK $180 safe in the purser's
safe, or CARRY $360 past the lanterns to the gangway EXIT — one
bell loses the lot. WARY % rises in saturated cones and cools
when you break line of sight in fog (NEAR MISS · WARY 76% → 18%
COOLING, cones wide 6s, then recovery is still possible). The
NEXT MOVE forecast is drawn on the deck itself: a dotted route
with priced tags — WAIT IN FOG 2.1s $0, SLIP BEHIND MARA $20,
RING BELL DECOY $50, WARY 18% → 41%. Five priced verbs are
physical deck objects: ROPE $20 trips a patrol, OIL $35 shrinks
cones, GULL FEED $15 turns heads, FOG HORN $50 thickens fog,
FARE PUNCH $40 lays a false trail that visibly moves belief.
Blind rushing is negative-EV: running doubles your noise ring
and WARY outruns every timer. Patience routes win.

**Scale, honest and bot-verified:** 45 crossings × 8 tide/fog
states = **360 levels**, **1,080 medals** (UNSEEN / NO BELL /
FULL CARRY per level), 15 piers, 12 wardens, 14 watch kinds,
12 tricks, 18 cover kinds. `tools/verify-bot.py` rides the fog
corridor with patience through every level: **bot 360/360
unseen**.

Play: open `game/index.html`. WASD/arrows or click to move,
Shift runs (loud), 1–5 priced verbs, B banks $180 at the safe,
reach EXIT to carry $360, A opens the almanac (15 piers, medal
grid, UNSEEN grade S route, warden roster), N next crossing.

Structure: one clear job per file — `fog-drift`, `warden-ai`,
`wary-detection`, `bank-or-carry`, `tide-clock`, `priced-verbs`,
`next-move-forecast`, `almanac`, `levels`, `render-deck`,
`audio-tells`, `input`, `config`, `main`; `tools/verify-bot.py`
proves the scale, `tools/render-shots.py` renders the sheet.
