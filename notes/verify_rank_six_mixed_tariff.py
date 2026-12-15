"""Exact verifier for the rank-six mixed tariff replacement.

This checks angular lower bounds and rational Riemann sums only.
The analytic pointwise upper sieves are proved in the companion note.
"""
SCALE = 10**25
C = (1, -4, 6, -4, 1)
saved = [0] * 5
cells = 0

for u0 in range(442, 480):
    u1 = u0 + 1
    for y0 in range(126, 170):
        y1 = y0 + 1
        if u0 + y0 < 581 or u1 + y1 > 624:
            continue
        beta_min, beta_max = u0 + y0 - 500, u1 + y1 - 500

        best = 0
        for a in range(81, beta_max + 1):
            if y0 <= a or 4 * y0 < u0:
                continue

            def primitive(U):
                return sum(c * max(0, U - 4*a - j*(y0-a))**4
                           for j, c in enumerate(C))

            K = primitive(u1) - primitive(u0)
            if K <= 0:
                continue

            extra = max(0, u0 - 4*a)
            deficit = 0
            for _ in range(4):
                inc = min(extra, y0-a)
                extra -= inc
                deficit += max(0, beta_max-a-inc)
            W = min(430, 4*(beta_min-deficit))
            if W > 0 and K*W > best:
                best, onset, moment, weight = K*W, a, K, W

        if best == 0:
            continue
        cells += 1
        # Angular mass >= M/V; clipped negative weight >= weight/1000.
        M = moment * 256000
        V = 576 * u1**4 * y1 * (1000-u0-y0)

        def save(t, level):
            # t in thousandths, total level in four-thousandths.
            assert level > 2000
            # Left-end lower bound for the tariff difference on a .001 bin.
            return (2*M*weight*4*(level-2000)*SCALE
                    // (V*1000*(500-t)*(level-4*t)))

        for t in range(55, 190):
            # Here the exact difference integrand is increasing with t.
            saved[0] += (
                2*M*weight*4*(t-4)*SCALE
                // (V*1000*(500-t)*(996-t))
            )
        for t in range(190, 245):
            vmax = max(4*(404+y1-onset), 2*u1+4*(t+1))
            saved[1] += save(t, 3992-vmax)
        for t in range(290, 320):
            saved[2] += save(t, 4*(998-y1-t-1))
        for t in range(323, 370):
            saved[3] += save(t, 4*(998-t-1)-u1)
        for t in range(370, 440):
            saved[4] += save(t, 4*(998-u1))

assert cells == 1230
assert saved == [
    727454099483599347191,
    214661736462029020790,
    377236959530983624726,
    794146845875978455654,
    3445027337037982025114,
]
assert sum(saved) == 5558526978390572473475
assert sum(saved) > 55585 * 10**17  # > .00055585 * SCALE
print(sum(saved), "/", SCALE)
