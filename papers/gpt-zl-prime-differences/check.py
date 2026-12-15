"""Exact rational checks for several constants in Section 6.

This does not verify the analytic estimates or count actual prime pairs.
"""
from fractions import Fraction as F

a, b = F("1.95"), F("6.179")
raw_min = 2*a*b - (a+b)**2/3
assert a < F(2,3)*(a+b) < b
assert raw_min > F("2.0712")
assert 2*F("5.969") + 2*b < 25

lo, hi = F(".932"), F("1.143")
delta = hi-lo
assert 2*lo-2*delta > 0
assert 2*hi-2*delta > 0
assert 2*lo+2*b < 15
assert 2*(2*delta+b)-2*hi < 11
d0 = F(".2494")
assert F("5.969")-1/d0 > a
for name, value in [
    ("unconditional lower", raw_min),
    ("loss for raw lower", 2*F("5.969")+2*b),
    ("loss for centered lower", 2*lo+2*b),
    ("loss for centered upper", 2*(2*delta+b)-2*hi),
]:
    print(f"{name}: {float(value):.12f}")
