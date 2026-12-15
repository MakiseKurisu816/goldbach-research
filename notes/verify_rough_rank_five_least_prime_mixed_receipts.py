#!/usr/bin/env python3
"""Directed fixed-target comparison: true least-mark Richert, prime-tail saving.

This replay uses only integers and Python's standard library. The arithmetic
sieve inputs and the earlier comparison constants are specified in the note.
"""

from array import array
from fractions import Fraction as Q

G = 10**15


def ceil(p, q):
    return -(-p // q)


def loglo(a, b):
    """G-scaled lower bound for log(a/b), for 1 <= a/b <= 3."""
    p, q = a - b, a + b
    assert 0 <= 2 * p <= q
    y = 2 * G * p // q
    z = 0
    for j in range(32):
        z += y // (2 * j + 1)
        y = y * p * p // (q * q)
    return z


def richert():
    """Return the G-scaled lower bound for the true [S,X]/d(X) receipt."""
    n, m = 2048, 1024
    b = 3000 * n
    c = b * m
    total = 0
    priced_by_fallback = 0
    for i in range(n):
        l = 400 * n + 185 * i
        r = l + 185
        yl, yr = 1323 * n - 6 * l // 5, 1323 * n - 6 * r // 5
        sl, sr = yl - l, yr - r
        eta = 4 * yr - (b - r)
        ql, qr = 4998 * b - 5000 * l, 4998 * b - 5000 * r
        assert eta > 0 and qr > 20000 * r
        lower = 20000 * b * loglo(qr - 10000 * r, 10000 * r) // ql
        penalty = 0
        for j in range(m):
            ulo = min(l * m + j * sl, r * m + j * sr)
            uhi = max(l * m + (j + 1) * sl, r * m + (j + 1) * sr)
            d = min(5000 * (c + ulo) // c,
                    5000 * (57 * c - 96 * uhi) // (32 * c)) - 2
            if d <= 4999 or (d - 1) * c <= 10000 * (uhi + 2 * r * m):
                d = 4999
                priced_by_fallback += 1
            den = yr * ulo * (d * c - 10000 * (r * m + uhi)) * m
            assert den > 0
            penalty += ceil(G * 2 * sl * sl * (m - j) * 10000 * c, den)
        paid = lower - ceil(penalty * yr, eta)
        assert paid > 0
        total += paid * 185 // r
    assert priced_by_fallback == 565756
    assert total == 390793893087310
    return total


def prime_tail():
    """Return the G-scaled saving in the upper [P,X]/d(X) price."""
    n = 32768
    b = 10000 * n

    def q0(t):
        return 44460 * n - 8 * t

    def qtag(t):
        return min(39984 * n - 4 * t, 71234 * n - 20 * t)

    def lower_sieve_price(arg, t, den, upper):
        if arg <= 16 * t:
            return 0
        assert arg <= 32 * t
        z = loglo(arg - 8 * t, 8 * t)
        return ceil(16 * b * (z + 128), den) if upper else 16 * b * z // den

    total = 0
    for i in range(n):
        l = 1119 * n + 859 * i
        r = l + 859
        x = (
            lower_sieve_price(qtag(r), r, qtag(l), False)
            - lower_sieve_price(q0(l), l, q0(r), True)
        )
        total += max(0, x) * 859 // r
    assert total == 158323196853266
    return total


def old_l_upper():
    """Replay an upper bound on the l(q_0,a) input of the discarded debit."""
    k, scale = 160000, 10**17
    end = 6669 * k // 1600
    assert Q(end, k) == Q(6669, 1600)
    pad = ceil(scale, k**3)
    f_upper = array("q", [scale]) * (end + 1)
    l_upper = array("q", [0]) * (end + 1)

    def step(a, j):
        num = a[j - 1] * j + a[j] * (j - 1)
        return ceil(num, 2 * j * (j - 1)) + pad

    for i in range(2 * k + 1, end + 1):
        j = i - k
        if i > 3 * k:
            f_upper[i] = f_upper[i - 1] + step(l_upper, j)
        l_upper[i] = l_upper[i - 1] + step(f_upper, j)
    assert l_upper[end] == 115325682279119498
    assert 2 * Q(l_upper[end], scale) / Q(".55575") < Q("4.150272")


def main():
    mixed = richert()
    prime_saving = prime_tail()
    old_l_upper()
    # Directed angular bounds from rank-five-unweighted-benchmarks.md.
    x_lo, x_hi = Q(".0161004"), Q(".0161011")
    new_mixed = Q(mixed, G) * x_lo
    new_prime = Q(prime_saving, G) * x_lo
    old_mixed_hi = (Q("4.150272") - 2 / Q(".55575") - Q(".347313")) * x_hi
    assert new_mixed > Q(".00629193")
    assert new_prime > Q(".00254906")
    assert old_mixed_hi < Q(".00328815")

    # Only the [S,R] and [P,R] improvements in the published 9.51920
    # comparison survive this change of identity. None is from [X,R].
    s_save = Q("2.300") * (Q(".004988") + Q(60352613025916, 10**17))
    s_save += Q(30867058074309, 10**17)
    p_save = Q(".005176") + Q(61047689388716, 10**17)
    final = (Q("9.53824") - s_save - p_save
             + Q(".00328815") - Q(".00629193") - Q(".00254906"))
    assert final == Q("9.513731502425773682")
    assert final < Q("9.513732")

    print("least-mark mixed coefficient floor (scale 10^15):", mixed)
    print("prime-tail price saving floor (scale 10^15):", prime_saving)
    print("old lower-price upper bound: 4.150272")
    print("old mixed debit upper bound: .00328815")
    print("new mixed receipt lower bound: .00629193")
    print("new prime-tail saving lower bound: .00254906")
    print("new strict upper endpoint:", final)


if __name__ == "__main__":
    main()
