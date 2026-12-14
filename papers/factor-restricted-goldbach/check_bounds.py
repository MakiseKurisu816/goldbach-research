#!/usr/bin/env python3
"""Scalar rational checks for GPT and ZL's research preprint.

Does not check the original analytic estimates or replace verify_999585.py.
"""
from fractions import Fraction as Q


def log_inverse_bounds(b: Q) -> tuple[Q, Q]:
    z = (1-b)/(1+b)
    lo = 2*sum((z**(2*j+1)/Q(2*j+1) for j in range(24)), Q(0))
    return lo, lo+2*z**49/(49*(1-z*z))


b0 = Q(".699998")
K = Q("6.633776680679")
R = Q(37266458018213287132414810713903145151123,
      15750000000000000000000000000000000000000)
ell, u = log_inverse_bounds(b0)
assert Q(".000003439258") < R-K*u < R-K*ell < Q(".000003439259")
E = Q(".000021")+Q(".0000003")*Q("739.3281823")/18
margin = Q(".000003439258")+Q(1, 25000)-E
b1 = Q(".6999972")
assert margin-8*(b0-b1)/b1 > Q(".0000009")
print("Asymptotic margin strictly exceeds 9e-7.")

b1 = Q(".69999792")
a0, a1 = (b/(1+b) for b in (b0, b1))
# For L >= 10^20, log L / L < 5e-19 (decreasing for L > e).
overhead = 4*a1*Q("5e-19")+8*Q("1e-20")
assert (a0-a1+overhead)/(a1*(1-4*Q("5e-19"))) < Q("6.73e-8")
assert 2/(Q(".497")*Q(".499")**2) < Q("16.162")
loss = Q("1e-12")+Q("16.3")*Q("6.73e-8")/Q(".588")**2
assert Q(".000003439258")-loss > Q("2.6e-7")
print("Same-threshold margin strictly exceeds 2.6e-7.")

a, b = Q(".9996"), Q(".99959955")
F = (1/b-1)/(1/a-1)
assert F < Q("1.001126") and Q(".998870632")*F < 1
print("Preliminary all-even ratio remains strictly below 1.")

lo69, hi69 = log_inverse_bounds(Q(".69"))
assert Q(".09543") < K*(lo69-u) < K*(hi69-ell) < Q(".09544")
print("The frozen-ledger extra angular cost at .69 lies in (.09543,.09544).")
