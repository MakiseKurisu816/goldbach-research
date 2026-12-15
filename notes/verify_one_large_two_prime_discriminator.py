"""Exact Bernstein signs for the third null on two fixed rectangles."""
import ast
from collections import Counter
from fractions import Fraction as F
from itertools import combinations_with_replacement, product
from math import comb, factorial, prod
from pathlib import Path

D = 10_000                         # scale for the mesh-20 coordinates
tree = ast.parse(Path(__file__).with_name("verify_rank5_one_large_calibrated.py").read_text())
data, = [ast.literal_eval(a.value) for a in tree.body
         if isinstance(a, ast.Assign) and any(isinstance(t, ast.Name) and t.id == "DATA" for t in a.targets)]
cells = [a for h in range(3, 6) for a in combinations_with_replacement(range(8), h)
         if 0 < 20-sum(a) < h and a.count(7) <= 1]
assert len(cells) == len(data) == 230

def poly(x, y, singleton):
    u = (x, y, 20*D-x-y)
    total = 0
    for a, z in zip(cells, data):
        mass = 120*z // prod(factorial(n) for n in Counter(a).values())
        for tags in product(range(3), repeat=len(a)):
            ds = tuple(tags.count(j) for j in range(3))
            if 0 in ds or (singleton and ds[2] != 1):
                continue
            offsets = [w-D*sum(v for v, t in zip(a, tags) if t == j) for j, w in enumerate(u)]
            if any(not (0 <= v < d*D) for v, d in zip(offsets, ds)):
                continue
            term = prod((-1)**(d-1)*sum((-1)**i*comb(d, i)*(v-i*D)**(d-1)
                                       for i in range(v//D+1)) for v, d in zip(offsets, ds))
            total += mass*term*D**(5-len(a))
    return total

def bern2(a, b, c):
    return (2*a, 4*b-a-c, 2*c)

def bound(a, b, c, d, singleton):
    rows = [bern2(*(poly(x, y, singleton) for y in [c,(c+d)//2,d]))
            for x in [a,(a+b)//2,b]]
    top = max(v for j in range(3) for v in bern2(*(row[j] for row in rows)))
    return top, F(top,4*120*10**9*D**2), F(sum(v for j in range(3) for v in bern2(*(row[j] for row in rows))),9*4*120*10**9*D**2)

top_l, left, mean_l = bound(41900,42000,78200,78280,True)
top_r, right, mean_r = bound(55000,56000,78400,78600,False)
assert top_l == -569840266275200000
assert top_r == -3265306109715200000
norm = F(24442512173,24000000000)
assert mean_l/12500/norm == -F(27334370693543,28643568952734375000)
assert mean_r/500/norm == -F(8163265308941,61106280432500000)
# TV: each removed slice has scaled volume <= 20 eps. Use at most
# 5^5 block maps, 5 coordinates, cycle weights <= 4!, per input cell.
trim = len(data)*F(max(map(abs,data)),10**9)*5**5*5*factorial(4)*F(20,10**30)
assert trim < F(11,10**22)
kl = (left/12500+20*trim)/(norm+trim)
kr = (right/500+trim)/(norm+trim)
assert kl < -F('0.000000931')
assert kr < -F('0.00013346')
assert -(kl*kr) < -F('0.000000000124')
print(top_l, top_r, kl, kr)
