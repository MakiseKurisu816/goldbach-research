#!/usr/bin/env python3
"""Directed rank-five source cells for genuine [X,R] upper replacement."""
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



def source(delta):
    L, a = 3000, 400
    mass=[0]*598
    pref=G*L*delta**4
    def pair(lo,hi):
        if hi>=1320:
            return 0
        return min(597,(12*lo+21368)//60,(59990-20*hi)//60)
    for x1 in range(a,L//5,delta):
        for x2 in range(x1+delta,(L-x1)//4+1,delta):
            for x3 in range(x2+delta,(L-x1-x2)//3+1,delta):
                fixed=x1+x2+x3
                q123=max(pair(x1+x2,x1+x2+2*delta),
                         pair(x1+x3,x1+x3+2*delta),
                         pair(x2+x3,x2+x3+2*delta))
                for x4 in range(x3+delta,(L-fixed-5*delta)//2+1,delta):
                    x5=L-fixed-x4
                    if x5-4*delta<x4+delta:
                        continue
                    j=max(q123,pair(x1+x4,x1+x4+2*delta),
                          pair(x2+x4,x2+x4+2*delta),pair(x3+x4,x3+x4+2*delta),
                          pair(x1+x5-3*delta,x1+x5),pair(x2+x5-3*delta,x2+x5),
                          pair(x3+x5-3*delta,x3+x5),pair(x4+x5-3*delta,x4+x5))
                    if j>=556:
                        mass[j]+=pref//((x1+delta)*(x2+delta)*(x3+delta)*(x4+delta)*x5)
    return mass

def main():
    k=160000
    lo,up,_,_=sieve_bounds(k,5*k)
    q0=Q(".55575")
    rebate=Q(".00559152613025916")
    i0=6669*k//1600
    old=2*Q(lo[i0],G)/q0-rebate
    old_upper=2*Q(up[i0],G)/q0-rebate
    mass=source(3)
    gain=Q(0)
    for j in range(556,598):
        h=2*Q(up[3*j*k//400],G)/Q(j,1000)
        diff=max(Q(0),old-h)
        gain+=diff*Q(mass[j],G)
    gain_floor=gain.numerator*G//gain.denominator
    assert sum(mass)==1393665242936126
    assert gain_floor==29189785141747
    certified=Q(gain_floor,G)
    upper=old_upper*Q(".0161011")-certified
    lower=Q("8.95354785661723868456")+certified
    assert upper<Q(".068411")
    assert lower>Q("8.95383975")
    print("mass floors by tier:",mass[556:])
    print("total mass and saved cost floors (scale 1e17):",sum(mass),gain_floor)
    print("actual [X,R] upper endpoint:",upper)
    print("actual [S,S]-g lower endpoint:",lower)

if __name__=="__main__":
    main()
