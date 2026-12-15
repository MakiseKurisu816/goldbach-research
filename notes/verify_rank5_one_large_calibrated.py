"""Exact continuum verification for a rank-five null with at most one fine angle above .35."""
from fractions import Fraction as F
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, product
from math import comb, factorial, prod

M = 20
DATA = [
    -25409869, -636467448, -233614811, -28557736, -209458530, -179971465, 48604292,
    -434235485, -41665341, 7301581, -20004982, -151614944, 1602826, 4334656, -132457290,
    -172359702, 14690172, -480992249, 6355527, -38099347, -165071214, 29599757, -115041335,
    25956289, -79232785, -110825051, -27715088, 46334388, -28913421, -180750927, -214269222,
    -93682501, 40986100, -71862002, -38977791, 15449868, -55042677, -123307148, 86824169,
    84431732, -79519607, -92060947, 47180934, 37190024, 116467422, -136054270, -126362751,
    76003750, 28320264, 54075349, 8965328, 4056832, -5986086, -691665, 63620114, -94451004,
    -87839159, 61330201, -92592593, -49106671, 16681666, 1010892, -21495829, 21564456,
    -27731378, -25801953, -684994, -27828250, 20979462, -54956239, 31300762, -56827291,
    -51836740, 30142196, -92592593, 717865, -19173148, 17275187, -7198520, -5689965,
    -13652694, -25115576, 41367822, -12937364, -19671203, 7190413, 7921201, -34341590,
    -39110579, -19345238, -2912849, -17553403, -23339475, -55555556, 8964376, 3094951,
    -25918303, 5069914, 13068218, -21955293, -3123969, -42592593, 38651896, -41095462,
    -13537454, -5183135, 25912363, -47619048, -46296296, -1816953, -44444444, 30277854,
    10012519, -40964952, -44642857, -12893961, -26951058, -21104970, -21832274, -21251609,
    -31651535, 6567532, -35041117, -28557048, -11118500, -34722222, 28375704, 5351556,
    -35273369, 33057851, -31175882, -2150502, -34722222, 39965986, -26220564, 11008372,
    -50793651, -49382716, -11035096, -30851240, -8201803, -30864198, 13182349, -28049180,
    -13702700, -27995358, 6900431, -19120446, -24731389, -30864198, 34811511, 7999719,
    -3288866, -29761905, 26666667, -973305, -35714286, -34722222, 15340751, -16147501,
    -8298977, -15921604, -4673073, 6609386, -29154519, 6428422, 12986886, -31746032, -860894,
    14902448, 22449612, -16457886, -29761905, 25000000, 27777778, 24728870, 9751361, 24578971,
    -8640439, 25000000, -23500324, 10242518, -24239668, -24487297, -24691358, -9403060,
    -29296875, 37484382, -23148148, -15018904, 8324376, -8015927, -26455026, 22222222,
    -24691358, -30476190, -22755610, 21865889, -3354813, 15728211, -28571429, 22222222,
    18832657, 25600000, 20833333, -22539444, -25714286, 20576132, 20833333, -15342720,
    -26455026, 18720279, -24691358, 20482476, 20833333, -17133937, 22222222, 20433983,
    20833333, 17563768, -10367077, 22212967, -25609347, 19531250, -2080176, 10434769, 5416982,
    19531250, 20408163, 872472
]


def cells():
    for h in (3,4,5):
        for a in combinations_with_replacement(range(0,8), h):
            if 0 < M-sum(a) < h and a.count(7) <= 1:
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
assert len(xs)==len(DATA)==230
for a,z in zip(xs,DATA):
    mass=F(z,10**9*prod(factorial(n) for n in Counter(a).values()))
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
assert -prime == F(24442512173,24000000000)
assert max(bounds.values()) == F(10800001,10800000) < -prime

k0=sum(y/(12*prod(factorial(n) for n in Counter(b).values())) for (b,l),y in polys.items() if len(b)==3 and max(b)<=9)

print(k0/(-prime))


def rough_volume(b, a):
    s=F(M-sum(b))
    lows=[max(0, M*a-v) for v in b]
    if max(lows)>=1:return F(0)
    s-=sum(lows)
    caps=[1-x for x in lows]
    return sum((-1)**len(J)*max(F(0),s-sum(caps[i] for i in J))**4
            for k in range(6) for J in combinations(range(5),k))/factorial(4)

KX=sum(y*rough_volume(b,F(2,15))/prod(factorial(n) for n in Counter(b).values())
       for (b,l),y in polys.items() if len(b)==5 and l==0)/(-prime)
print('K(X), [S,S] interval',KX,
   float(F('10.2067459')-(1-KX)**2),float(F('10.2073279')-(1-KX)**2))

# Compactification: remove every fine input with some coordinate less
# than eps, and renormalize. The estimates are for the raw measures.
eps=F(1,10**30)
E=len(DATA)*F(max(map(abs,DATA)),10**9)*5**5*5*factorial(4)*M**5*eps
assert E<F(3,10**16)
assert max(bounds.values())+E < -prime-E
KB=k0/(-prime)
assert KB == -F(96792348315,195540097384)
# d(B)<1, from the compact balanced triple integral.
assert (abs(k0)+E)/(-prime-E)<F('.49500001')

@lru_cache(None)
def prod_on_slice(b):
    r=len(b);s=M-sum(b);ans=0
    for d in range(s):
      m=s-d
      for J in combinations(range(r),d):
        c=[v+int(i in J) for i,v in enumerate(b)]
        for h in range(r+1):
          val=F(m**(r-1+h),factorial(r-1+h))
          ans+=(-1)**d*val*sum(prod(c[i] for i in A) for A in combinations(range(r),r-h))
    return ans

T5raw=144*sum(y*prod_on_slice(b)/prod(factorial(n) for n in Counter(b).values())
       for (b,l),y in polys.items() if len(b)==5 and l==0)/M**5
KT5=T5raw/(-prime)
print('K(T5)',KT5, float(KT5))
absKT5=(abs(T5raw)+E/20)/(-prime-E)
print('XOR credit lower, compactified before floor loss',float(F(1,10)+F(28,225)-2*absKT5))
assert F(1,10)+F(28,225)-2*absKT5>F('.185745')

# Exact compatibility comparisons with directed angular reference bounds.
assert (-prime-E)>F("1.0184379")
assert 2*((F(314159,100000)**2/12-3*eps)**2-F(".49500001")**2)>F(".86284")
assert 2*F(28,15)*(F(1,60)+absKT5)<F(".0682")
# The reference angular mass d(X) is less than one; the normalized
# quantity differs from the untrimmed KX by less than 10^-14.
tol=F(1,10**14)
assert F("9.2146461")<F("10.2067459")-(1-KX+tol)**2
assert F("10.2073279")-(1-KX-tol)**2<F("9.2152283")
