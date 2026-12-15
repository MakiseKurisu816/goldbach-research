"""Exact K(X) for the two existing rank-five tables."""
from fractions import Fraction as Q
from pathlib import Path
from math import factorial, prod
from collections import Counter
from itertools import combinations

def volume(b, a, M):
    s = Q(M-sum(b))
    lows = [max(Q(0), M*a-bi) for bi in b]
    if max(lows) >= 1:
        return Q(0)
    s -= sum(lows)
    if s <= 0:
        return Q(0)
    caps = [1-u for u in lows]
    return sum((-1)**len(J)*max(Q(0), s-sum(caps[i] for i in J))**4
               for k in range(6) for J in combinations(range(5), k))/factorial(4)

prefix = Path(__file__).resolve().parent
for filename, k_expected, clo, chi in [
    ("verify_rank5_three_fifths.py", Q(48166763, 7812638892),
     Q("9.21903"), Q("9.21963")),
    ("verify_rank5_tenth.py", Q(-61958179879, 46789167928824),
     Q("9.20409"), Q("9.20468")),
]:
    ns = {}
    path = prefix/filename
    if not path.exists() and filename == "verify_rank5_three_fifths.py":
        path = prefix/"verify-rank-five-three-fifths.py"
    exec(path.read_text(), ns)
    M, poly, prime = (ns[key] for key in ("M", "polys", "prime"))
    k = sum(y*volume(b,Q(2,15),M)/prod(factorial(n) for n in Counter(b).values())
            for (b,l),y in poly.items() if len(b)==5 and l==0)/(-prime)
    assert k == k_expected
    defect = (1-k)**2
    lo, hi = Q("10.2067459")-defect, Q("10.2073279")-defect
    assert clo < lo < hi < chi
    print(M, k, float(lo), float(hi))
    b0,b1 = map(Q,("3.194836","3.194855"))
    x0,x1 = map(Q,(".0161004",".0161011"))
    sx = (b0*x0-(1-k)*k,b1*x1-(1-k)*k)
    px = (x0+k,x1+k)
    xx = (x0*x0-k*k,x1*x1-k*k)
    targets = ((".04530",".04532",".02226",".02228",".00022",".00023") if M==20 else
               (".05275",".05278",".01477",".01479",".00025",".00027"))
    for (a,b),(l,r) in zip((sx,px,xx),zip(targets[::2],targets[1::2])):
        assert Q(l)<a<=b<Q(r)
    C,normal = ((Q(1001,1000),Q(24113083,24000000)) if M==20 else
                (Q("1.000002"),Q(8022834007,8000000000)))
    rho=1-(C/normal)**2
    assert rho>Q(".00567")
