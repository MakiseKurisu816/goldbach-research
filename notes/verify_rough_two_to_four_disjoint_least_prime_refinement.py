#!/usr/bin/env python3
"""Directed replay of the fixed-target lower comparison above 8.95354.

No data files, floating point, or numerical optimization are needed.
Previously certified lower bound and masses are identified in the note.
"""

from array import array
from fractions import Fraction as Q


G = 10**17
A = Q(2, 15)


def ceil(p, q):
    return -(-p // q)


def sieve_bounds(k, end):
    """Enclose F_*, f_* at every j/k by directed trapezoids."""
    flo = array("q", [G]) * (end + 1)
    fhi = flo[:]
    llo = array("q", [0]) * (end + 1)
    lhi = llo[:]
    pad = ceil(G, k**3)

    def step(value, integrand, j, upper):
        num = integrand[j - 1] * j + integrand[j] * (j - 1)
        den = 2 * j * (j - 1)
        return value + (ceil(num, den) + pad if upper else num // den - pad)

    for i in range(2 * k + 1, end + 1):
        j = i - k
        if i > 3 * k:
            flo[i] = step(flo[i - 1], llo, j, False)
            fhi[i] = step(fhi[i - 1], lhi, j, True)
        llo[i] = step(llo[i - 1], flo, j, False)
        lhi[i] = step(lhi[i - 1], fhi, j, True)
    return flo, fhi, llo, lhi


def price(bounds, k, b, s, t, d, upper, upper_sieve):
    """s,d have scale 8b; t has scale b. Return a G-scaled price."""
    j = ceil(s * k, 8 * t) if upper else s * k // (8 * t)
    table = bounds[2 * (not upper_sieve) + upper]
    num = 16 * b * table[j]
    return ceil(num, d) if upper else num // d


def same_source_cell(bounds, k, b, l, r, ql, qr, dl, dr):
    """Both differences use adverse endpoints, before integrating dt/t."""
    low = (
        price(bounds, k, b, qr, r, ql, False, True)
        - price(bounds, k, b, dl, l, dr, True, True)
    )
    high = (
        price(bounds, k, b, dr, r, dl, False, False)
        - price(bounds, k, b, ql, l, qr, True, False)
    )
    return low, high


def new_below_bands():
    k = 180000
    bounds = sieve_bounds(k, 9 * k)

    def segment(n, left, step, allow_clipping):
        b = 160000 * n
        lower = upper = 0

        def tag(t):
            d3 = 764744 * n - 11 * t
            d1 = 639744 * n - 4 * t
            return d3 if allow_clipping else max(d3, d1)

        for i in range(n):
            l = left * n + i * step
            r = l + step
            ql, qr = 8 * (88920 * n - l), 8 * (88920 * n - r)
            x, y = same_source_cell(bounds, k, b, l, r, ql, qr, tag(l), tag(r))
            if allow_clipping:
                # Here D_3(t) >= q_0 on the entire interval, so the
                # true differences are nonnegative.
                x, y = max(x, 0), max(y, 0)
            lower += x * step // (r if x >= 0 else l)
            upper += y * step // (r if y >= 0 else l)
        return lower, upper

    rows = (
        segment(262144, 9600, 8000, True),   # [.06, .11]
        segment(65536, 17600, 192, True),   # [.11, .1112]
        segment(65536, 17792, 112, False),  # [.1112, .1119], signed
    )
    assert rows == (
        (60629943619046, 59923116807212),
        (526247989326, 545837673101),
        (-108502219656, -116341454397),
    )
    lower, upper = map(sum, zip(*rows))
    assert (lower, upper) == (61047689388716, 60352613025916)
    return rows, lower, upper


def tier_interval(j):
    q = Q(555 + j, 1000)
    lo = (Q(7, 32) + 5 * q - 2 + Q(1, 5000)) / 3 + Q(1, 10000)
    hi = min(Q(11, 25), 1 - q - Q(3, 20000))
    return lo, hi


def angular_mass_lower(l, r):
    """One directed cell for canonical exponents at ranks 2, 3, 4."""
    if l >= r:
        return Q(0)
    d = r - l
    rank2 = d / (r * (1 - l))
    z = (l - 2 * A) / l
    assert z >= 0 and 2 * r - 1 <= A
    rank3 = rank2 * 2 * (z + z**3 / 3)
    x, y = max(A, (3 * r - 1) / 2), l / 2
    rank4 = (
        8 * d * (y - x) * (1 - 3 * r + x + y) / (r * r * (1 - l) * (1 - r))
        if x < y else Q(0)
    )
    return rank2 + rank3 + rank4


def new_nested_tiers():
    k = 131072
    bounds = sieve_bounds(k, 5 * k)
    n = 16384
    b = 480000 * n
    gains, masses = [], []
    for j in range(1, 11):
        start = 52992 + 960 * j   # b_j = 2 q_j - 1 + .0004
        step = 64000 - start     # 480000 a = 64000
        q = (266400 + 480 * j) * n
        lower = 0
        for i in range(n):
            l = start * n + step * i
            r = l + step
            ql, qr = 8 * (q - l), 8 * (q - r)
            dl, dr = 1919232 * n - 4 * l, 1919232 * n - 4 * r
            x = (
                price(bounds, k, b, qr, r, ql, False, True)
                - price(bounds, k, b, dl, l, dr, True, True)
            )
            lower += max(0, x) * step // r
        left, right = tier_interval(j)
        left1, right1 = tier_interval(j + 1)
        mass = angular_mass_lower(left, left1) + angular_mass_lower(right1, right)
        gains.append(lower)
        masses.append(mass.numerator * G // mass.denominator)
    assert gains == [
        498553207402488, 415429914536983, 338500698845679,
        268188811689088, 204935721994148, 149206069781248,
        101485511123427, 62282178204633, 32126045351854,
        11570328297861,
    ]
    assert masses == [
        1311500705698034, 1316594876855248, 1321456863194185,
        1444449067273268, 2116696191947179, 2121586505347592,
        2126291982173595, 2130816573738230, 2135164112672227,
        2139338316548144,
    ]
    total = sum(m * d // G for m, d in zip(masses, gains))
    assert total == 32276921295491
    return gains, masses, total


def main():
    rows, lower, upper = new_below_bands()
    gains, masses, tiers = new_nested_tiers()
    strict_old_bound = Q("8.951207808")
    lower_credit = Q(lower, G) * Q("2.300")
    upper_credit = Q(upper, G) * Q("1.016")
    tier_credit = Q(tiers, G)
    improvement = lower_credit + upper_credit + tier_credit
    result = strict_old_bound + improvement
    assert improvement == Q(234004861723868456, 10**20)
    assert result > Q("8.95354")
    print("signed subband pairs (scale 10^17):", rows)
    print("signed net pair (scale 10^17):", (lower, upper))
    print("tier gain floors (scale 10^17):", gains)
    print("tier mass floors (scale 10^17):", masses)
    print("tier payment (scale 10^17):", tiers)
    print("lower-side increase:", improvement)
    print("new strict lower bound:", result)


if __name__ == "__main__":
    main()
