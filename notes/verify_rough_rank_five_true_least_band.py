#!/usr/bin/env python3
"""Directed true least-prime lower on [X,R_a-R_z] and threshold."""
from fractions import Fraction as Q

G=10**15

def loglo(a,b):
    assert b<=a<=3*b
    end=a-b
    den=a+b
    z=2*G*end//den
    ans=0
    for j in range(24):
        ans+=z//(2*j+1)
        z=z*end*end//(den*den)
    return ans

n=32768
# t runs from 2000/15000=2/15 to 2967/15000=.1978.
scale=15000*n
def residual(t):
    # 40000*scale times min((1-t)/2, (57/32-5*t)/2)-.0002.
    return min(19992*scale-20000*t,35617*scale-100000*t)

cnt=0
for j in range(n):
    l=2000*n+967*j
    r=l+967
    dl,dr=residual(l),residual(r)
    assert dr>80000*r and dl<160000*l
    lg=loglo(dr-40000*r,40000*r)
    value=80000*scale*lg//dl
    cnt+=value*967//r
assert cnt==827117156277708
print(cnt)
lo=(Q(cnt,G)-Q(".347313"))*Q(".0161004")
assert lo>Q(".0077250388")
print(lo)
new=Q("9.513731502425773682")+Q(".00629193")-lo
assert new==Q(5945186495992525045073,625000000000000000000)
assert new<Q("9.512299")
print(new)
