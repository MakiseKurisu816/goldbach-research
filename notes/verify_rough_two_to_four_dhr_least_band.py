#!/usr/bin/env python3
"""Exact directed replay of a two-sided CRT/DHR rough subblock."""

from fractions import Fraction as Q

G = 10**16
A = Q(2, 15)
B = Q(".153")
BETA_UP = Q("4.267")
EPS = Q(".0001")


def ceil(p, q):
    return -(-p // q)


def loglo(a, b):
    """G-scaled lower bound for log(a/b) from a positive series."""
    p, q = a - b, a + b
    assert 0 <= 2 * p <= q
    y = 2 * G * p // q
    out = 0
    for j in range(32):
        out += y // (2 * j + 1)
        y = y * p * p // (q * q)
    return out


def rough_pair_floor(n):
    """Directed lower double integral in the two true mark angles."""
    d = 30000 * n
    b = 4590 * n
    start = 4000 * n
    stop = 29997 * n
    delta = 590
    assert Q(start, d) == A and Q(b, d) == B
    assert Q(stop, d) == 1 - EPS and start + n * delta == b
    y = BETA_UP - 1
    rho_up = 4 - 2 * Q(loglo(3267, 2000), G) - 8 / y + 4 / y**2
    assert rho_up < Q(".945")
    assert Q(stop - 2*b, b) > BETA_UP
    assert Q(stop - 2*start, b) - 1 < 4

    lower = 0
    for i in range(n):
        l = start + delta * i
        r = l + delta
        for j in range(n):
            u = start + delta * j
            v = u + delta
            # lo / b = s_min - 1; hi / d = b_as_exponent * s_max.
            lo = stop - r - v - b
            hi = stop - l - u
            aa, bb = 1000 * lo, 3267 * b
            q = loglo(aa, bb) + (aa - bb) * G // (3267 * lo)
            lower += 3200 * d*d * delta*delta * q // (189 * hi*hi * r*v)
    assert lower == 931419497616449
    return lower


def tail_upper(n):
    """Upper angular mass for X ∩ T_b and upper true single-mark price."""
    d = 30000 * n
    b = 4590 * n
    start = 4000 * n
    delta = 590
    k = 65536
    end = ceil((d - start) * k, b)
    assert A + 6*B > 1                 # rank seven is impossible in X ∩ T_b
    assert (Q(1, 2) - EPS*2 - A/2) / B < 3
    assert (Q(1, 2) - EPS*2 - B/2) / B > 1
    prior = [0]*k + [G]*(end + 1 - k)

    for rank in range(2, 6):
        values = [0]*(end + 1)
        for j in range(2*k, end):
            values[j + 1] = values[j] + ceil(prior[j + 1 - k], j - k)
        prior = values
        if rank == 4:
            rank4 = values
        elif rank == 5:
            rank5 = values

    mass = price = 0
    for i in range(n):
        l = start + delta * i
        r = l + delta
        j = ceil((d - l) * k, b)
        mass += ceil(delta*d*(rank4[j] + rank5[j]), l*(d-r))
        price += ceil(4*G*d*delta, l*(29988*n-r))
    assert mass == 73520084125956
    assert price == 6425583338625621
    return mass, price


def main():
    n = 512
    lower = rough_pair_floor(n)
    mass, price = tail_upper(n)
    joint_lower = Q(lower, G) - 2 * Q(mass, G) * Q(price, G)
    assert joint_lower > Q(".08369")
    print("rough-pair lower floor (scale 10^16):", lower)
    print("high-rank restricted mass upper (scale 10^16):", mass)
    print("single-mark price upper (scale 10^16):", price)
    print("rank-two-through-four subblock lower bound:", joint_lower)


if __name__ == "__main__":
    main()
