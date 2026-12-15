"""Exact continuum verification for a rank-five null through exposure 3/5."""
from fractions import Fraction as F
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, product
from math import comb, factorial, prod

M = 20
DATA = [76405,116727,68976,46782,53687,-62520,-41524,-52613,38884,5914,-14729,-48958,43904,22723,43413,26894,45443,-1500,-68934,-16494,22218,-11679,-74337,12193,54276,8793,17862,-11866,28742,37174,-33203,20100,-18276,53140,14542,6486,411,22992,6544,88513,79632,16668,25223,37947,75607,102263,62565,12563,90430,104216,120942,-11386,-5463,-24232,-11875,-7532,-8559,-7294,410,-7119,-23374,-4519,-5416,13004,-8752,19743,6769,-4458,-30327,-117,-5358,-3885,-6514,-8810,-24151,-3347,-28978,22998,-6025,-12024,-22284,-27778,-23015,-1393,9027,-16777,30042,-1432,12397,-8523,-21008,15803,17168,-18598,-500,9295,-10927,-26042,-28979,25000,-26042,-29155,25000,27211,-17909,30864,24599,24691,-1302,-29561,25000,27778,26667,24387,24579,26042,25000,-24947,24691,-11214,-24487,-18310,-30134,-9197,4909,3066,-25344,22222,5089,-20984,-8700,-8802,-30476,27684,13032,19382,-3316,-11504,3665,26667,25600,20833,-17669,-25714,20576,20833,-18219,-26455,-6680,-24691,20482,20833,-9013,7082,20434,19369,-19531,17156,22213,23423,19531,20285,14754,-590,19531,4747,-4937]

def cells():
    for h in (3,4,5):
        for a in combinations_with_replacement(range(1,8), h):
            if 0 < M-sum(a) < h:
                yield a

@lru_cache(None)
def blocks(h):
    out=[]
    for r in range(1,h+1):
        for tags in product(range(r), repeat=h):
            if len(set(tags))==r:
                out.append(tuple(tuple(i for i,v in enumerate(tags) if v==j)
                                 for j in range(r)))
    return out

def maxprod(b):
    # Largest product on the cell by equalizing tied floors.
    s=M-sum(b)
    ans=F(1)
    for v,n in sorted(Counter(b).items()):
        ans *= (v+min(1,max(0,F(s,n))))**n
        s -= n
    return ans

@lru_cache(None)
def coeff(ds,j,s):
    def value(u):
        return prod((-1)**(d-1)*sum((-1)**k*comb(d,k)*(F(i-k)+t)**(d-1)
                    for k in range(i+1)) for d,i,t in zip(ds,j,u))
    r=len(ds)
    if r==1:
        return [value((0,))]
    if r==2:
        a,b,c,d=(value((F(i,3),1-F(i,3))) for i in range(4))
        return [a,d,3*b-F(3,2)*c-F(5,6)*a+d/3,
                    3*c-F(3,2)*b-F(5,6)*d+a/3]
    vs=[tuple(int(i in S) for i in range(r))
        for S in combinations(range(r),s)]
    out=[value(v) for v in vs]
    if r==3:
        for v,w in combinations(vs,2):
            mid=tuple(F(x+y,2) for x,y in zip(v,w))
            out.append(2*value(mid)-(value(v)+value(w))/2)
    return out

polys=defaultdict(F)
xs=list(cells())
assert len(xs)==len(DATA)==167
for a,z in zip(xs,DATA):
    mass=F(z,10**6*prod(factorial(n) for n in Counter(a).values()))
    for part in blocks(len(a)):
        ds=tuple(map(len,part))
        base=tuple(sum(a[i] for i in B) for B in part)
        for j in product(*(range(d) for d in ds)):
            b=tuple(x+y for x,y in zip(base,j))
            if tuple(sorted(b)) != b:
                continue
            s=M-sum(b)
            if not ((len(b)==1 and s==0) or 0<s<len(b)):
                continue
            for l,t in enumerate(coeff(ds,j,s)):
                polys[b,l] += mass*t

prime=polys[(M,),0]
bounds={r:max(abs(y)*maxprod(b)/M for (b,l),y in polys.items()
              if len(b)==r) for r in range(2,6)}
print(prime,bounds)
assert prime == -F(24113083,24000000)
assert max(bounds.values()) < F(1001,1000)

k0=sum(y/(12*prod(factorial(n) for n in Counter(b).values())) for (b,l),y in polys.items() if len(b)==3 and max(b)<=9)
assert k0/(-prime)==-F(254635859,578713992)
print(k0/(-prime))

