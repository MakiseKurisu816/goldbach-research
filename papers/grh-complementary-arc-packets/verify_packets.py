#!/usr/bin/env python3
"""Directed rational check for the additional super-root packets.

This verifies only the finite numerical choices in the main theorem of the
compensated-packets preprint. It does not check a zero theorem or run an
external program. It uses the Python 3 standard library.
"""
from fractions import Fraction as F
from itertools import accumulate

T = 10**12
lower = {}
for i in range(4, 261):
    x = F(1, 2*i+1)
    lower[i] = int(T*2*sum(x**k/k for k in range(1, 16, 2)))
    assert 2*T*x**17/(17*(1-x*x)) < 1
upper = {i: v+2 for i, v in lower.items()}
total = 0
for t in range(502, 559):
    pairs = [(i,j) for i in range(max(4,t-499),99)
             for j in range(100,260)
             if 2*i+j >= 2*t-779 and 3*(j+1)-i <= 1671-2*t]
    M = sum(lower[i]*lower[j] for i,j in pairs)
    U = sum(upper[i]*upper[j] for i,j in pairs)
    H = [0]*(t+1)
    r = max(i+j+2 for i,j in pairs)
    p = [[] for _ in range(261)]
    q = [[] for _ in range(261)]
    for i,j in pairs:
        H[i+j] += upper[i]*upper[j]
        p[i].append(j)
        q[j].append(i)
    prefix = [0] + list(accumulate(H))
    neither = sum(H[s]*prefix[t-s] for s in range(t))
    common_i = sum(upper[i]*upper[j]*sum(upper[k] for k in p[i]
                     if k<t-i-j) for i,j in pairs)
    common_j = sum(upper[i]*upper[j]*sum(upper[k] for k in q[j]
                     if k<t-i-j) for i,j in pairs)
    Y = U*T*T + neither + (common_i+common_j)*T
    h = M*1000*T*T//Y
    gain_units = (2000*h*M*T*T-h*h*Y)//(T**4)
    assert gain_units >= 0
    total += gain_units
    assert 47*(1999-2*t-2*r) > 200*(t-500)
assert total == 8849853
assert F(999,10**6)*F(total,10**6) > F(8841,10**6)
print("57 directed bin checks passed")
print(f"sum of directed gain floors: {total}/10^6")
print("additional energy decrement: > 0.008841 N W_2 log N")
