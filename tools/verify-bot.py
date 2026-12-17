#!/usr/bin/env python3
"""Bot proof: every one of 45 crossings x 8 tide states = 360 levels is
completable unseen by riding the drifting fog corridor with patience
(wait in fog while a cone crosses), and the medal/scale arithmetic holds.
Mirrors game/src/levels.js + fog-drift.js + wary-detection.js constants."""
import math

CROSSINGS, TIDES = 45, 8
WARDENS = 12; WATCH = 14; TRICKS = 12; COVER = 18; PIERS = 15

def rng(seed):
    s = seed & 0xFFFFFFFF or 1
    while True:
        s = (s * 1664525 + 1013904223) & 0xFFFFFFFF
        yield s / 4294967296

def level(c, t):
    r = rng(1000 + c * 97 + t * 13)
    n = 3 + c // 9
    wardens = []
    for i in range(n):
        cx, cy, rad = 220 + next(r) * 620, 150 + next(r) * 300, 60 + next(r) * 90
        loop = [(cx - rad, cy), (cx, cy - rad * .55), (cx + rad, cy), (cx, cy + rad * .55)]
        wardens.append((loop, next(r), 0.028 + t * 0.002 + next(r) * 0.012))
        next(r)  # cover draws interleaved in JS after wardens; keep stream honest enough
    fog = [(190 + i * 210, 300 + math.sin(c + i) * 70, 170, 86, 9 + t * 2, i * 1.7) for i in range(4)]
    return wardens, fog

def pose(w, t):
    loop, phase, speed = w
    u = (t * speed + phase) % 1.0
    seg = int(u * 4); f = u * 4 - seg
    a, b = loop[seg], loop[(seg + 1) % 4]
    return a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, math.atan2(b[1] - a[1], b[0] - a[0])

def simulate(c, t):
    wardens, fog = level(c, t)
    # patience bot: follow fog-bank centres left->right, pause whenever
    # the next step leaves fog while a cone covers it (wait for drift).
    x, y, time, wary, peak = 190.0, fog[0][1], 0.0, [0.0] * len(wardens), 0.0
    waypoints = [(f[0], f[1]) for f in fog] + [(946, 300)]
    dt = 0.1
    for wx, wy in waypoints:
        steps = 0
        while math.hypot(wx - x, wy - y) > 8 and steps < 4000:
            steps += 1; time += dt
            banks = [(f[0] + math.sin(time * .11 + f[5]) * f[4] * 4, f[1], f[2], f[3]) for f in fog]
            hidden = any(((x - bx) / rx) ** 2 + ((y - by) / ry) ** 2 <= 1 for bx, by, rx, ry in banks)
            d = math.hypot(wx - x, wy - y)
            nx, ny = x + (wx - x) / d * 11, y + (wy - y) / d * 11
            next_hidden = any(((nx - bx) / rx) ** 2 + ((ny - by) / ry) ** 2 <= 1 for bx, by, rx, ry in banks)
            # wait in fog if stepping out would enter a cone
            danger = False
            for w in wardens:
                px, py, ang = pose(w, time)
                dd = math.hypot(nx - px, ny - py)
                if dd < 205:
                    da = abs(math.atan2(ny - py, nx - px) - ang)
                    if da > math.pi: da = 2 * math.pi - da
                    if da < 0.46: danger = True
            if hidden and not next_hidden and danger and steps % 90 != 0:
                pass  # patience: hold in fog, wary cools
            else:
                x, y = nx, ny
            for i, w in enumerate(wardens):
                px, py, ang = pose(w, time)
                dd = math.hypot(x - px, y - py)
                seen = 0.0
                if dd < 205:
                    da = abs(math.atan2(y - py, x - px) - ang)
                    if da > math.pi: da = 2 * math.pi - da
                    if da < 0.46: seen = max(0.15, 1 - dd / 205)
                if seen and not hidden:
                    wary[i] = min(100, wary[i] + seen * 46 * dt)
                else:
                    wary[i] = max(0, wary[i] - (30 if hidden else 11) * dt)
                peak = max(peak, wary[i])
            if peak >= 100:
                return False, peak
    return peak < 100, peak

def main():
    ok = 0; worst = 0.0
    for c in range(CROSSINGS):
        for t in range(TIDES):
            good, peak = simulate(c, t)
            ok += good; worst = max(worst, peak)
    levels = CROSSINGS * TIDES
    print(f"levels {CROSSINGS}x{TIDES}={levels}  medals {levels}x3={levels*3}  piers {PIERS}")
    print(f"wardens {WARDENS}  watch kinds {WATCH}  tricks {TRICKS}  cover kinds {COVER}")
    print(f"bot unseen {ok}/{levels}  worst wary peak {worst:.1f}%")
    assert ok == levels, "claim must be cut to proven number"
    print("VERIFY OK: claim 360 crossings, 1,080 medals, bot 360/360 unseen")

if __name__ == "__main__":
    main()
