"""Directed arithmetic in Signed composite shells on a fixed Goldbach line.

No external data or floating-point arithmetic. Run with Python 3.10+.
"""
from fractions import Fraction as F
from itertools import product
from math import prod


def logbounds(x):
    assert x > 1
    z = (x - 1) / (x + 1)
    lo = 2 * sum(z**j / j for j in range(1, 61, 2))
    return lo, lo + 2 * z**61 / (61 * (1 - z*z))


def mass(bands):
    logs = [logbounds(F(b, a)) for a, b in bands]
    return prod(lo for lo, _ in logs), prod(hi for _, hi in logs)


def main():
    if not __debug__:
        raise SystemExit("Run with assertions enabled.")
    first = ((100, 120), (200, 220))
    second = ((928, 930), (1908, 1910), (2169, 2171))
    assert sum(a for a, _ in second) == 5005
    assert sum(b for _, b in second) == 5011
    assert F(340, 10000) + F(".46") == F(".494")
    assert F(".494") + F(".5011") + F(".00005") < 1
    assert F(".494") * 2 < 1
    assert F(".0025") + F(3, 2)*F(".50116") < 1
    assert F(".46") / F(".22") == F(23, 11)
    assert F(".00005") / F(".00001") == 5
    assert F(".00004") / F(".00001") == 4
    assert F(".000009") < F(".00001") < F(".009") < F(".010")
    assert F(".2171") < F(".22")
    # Check groups at worst endpoints, exponents in units of 10^-5.
    for lo, hi, a, d, c1, c2 in [
        (50, 10000, 0, 28406, 98522, 197237),
        (10000, 19500, 9300, 19106, 98922, 197437),
        (19500, 29000, 19100, 9306, 98322, 197137),
        (29000, 33334, 28400, 6, 88390, 192171),
    ]:
        assert lo - a >= 50 and hi + d - 21690 < 17000
        assert 2*hi + 21710 + 2*d == c1 < 100000
        assert 21875 + hi + a + 5*21710 + 2*d == c2 < 200000
    print("Grouped distribution and mixed support: strict margins")
    counts = list(product(*(range(1, 10000 // a + 1) for a, _ in second)))
    allowed = [v for v in counts if sum(n*a for n, (a, _) in zip(v, second)) < 10000]
    assert max(map(prod, allowed)) == 8
    assert sorted(v for v in allowed if prod(v) == 8) == [(4, 1, 2), (4, 2, 1)]
    print("Maximum second-shell multiplicity: 8")
    h1, H1 = mass(first)
    h2, H2 = mass(second)
    c1 = F(22, 23)
    d1 = c1 * logbounds(F(12, 11))[0]
    l2, u2 = logbounds(F(2))
    c2lo = (F(11, 24) + l2) / 2
    c2hi = (F(11, 24) + u2) / 2
    d2 = F(2, 5)*logbounds(F(4))[0]
    assert H1*c1/F(".22") < 1 and H2*c2hi/F(".00001") < 1
    assert h1*d1/F(".22") > F(".00657") and h2*d2/F(".00001") > F(".000115")
    coeff = d1*c2lo + c1*d2 - c1*c2hi
    assert coeff > 0
    answer = h1*h2*coeff / (F(".22") * F(".00001"))
    assert answer > F("4.534e-7")
    assert answer/8 > F("5.66e-8")
    print("Lower floors in units of 10^-16:")
    print("  tagged pairs:", answer*10**16 // 1)
    print("  unweighted shell indicators:", answer*10**16 // 8)


if __name__ == "__main__":
    main()

