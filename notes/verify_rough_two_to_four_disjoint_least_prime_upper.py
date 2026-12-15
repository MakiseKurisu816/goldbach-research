#!/usr/bin/env python3
"""Exact counterpart of the disjoint least-prime lower comparison."""
from fractions import Fraction as Q
from verify_rough_two_to_four_disjoint_least_prime_refinement import (
    G, new_below_bands, tier_interval, angular_mass_lower, sieve_bounds, price
)

def upper_tiers():
    k = 131072
    bounds = sieve_bounds(k, 5*k)
    n = 16384
    b = 480000*n
    values = []
    for j in range(1, 11):
        start = 52992 + 960*j
        step = 64000 - start
        q = (266400+480*j)*n
        saving = 0
        for i in range(n):
            l = start*n+step*i
            r = l+step
            ql, qr = 8*(q-l), 8*(q-r)
            dl, dr = 1919232*n-4*l, 1919232*n-4*r
            val = (price(bounds,k,b,dr,r,dl,False,False)
                   - price(bounds,k,b,ql,l,qr,True,False))
            saving += max(0,val)*step//r
        left,right = tier_interval(j)
        left1,right1 = tier_interval(j+1)
        mass = angular_mass_lower(left,left1)+angular_mass_lower(right1,right)
        values.append(saving*(mass.numerator*G//mass.denominator)//G)
    return values

def main():
    _, dl, dh = new_below_bands()
    old_extension = Q(".004988")*Q("2.300")+Q(".005176")*Q("1.016")
    low_extension = Q(dh,G)*Q("2.300")+Q(dl,G)*Q("1.016")
    tiers = upper_tiers()
    ceiling = Q("9.53824")-old_extension-low_extension-Q(sum(tiers),G)
    assert old_extension == Q(".016731216")
    assert low_extension == Q(12552216398658891,6250000000000000000)
    assert sum(tiers) == 30867058074309
    assert ceiling == Q(118989896984943393593,12500000000000000000)
    assert ceiling < Q("9.51920")
    print(old_extension, low_extension, tiers, sum(tiers), ceiling)
    print(float(ceiling))
if __name__ == "__main__":
    main()
