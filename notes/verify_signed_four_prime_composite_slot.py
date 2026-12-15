from fractions import Fraction as F
from itertools import combinations_with_replacement
from math import prod

L = list(map(F, (".103", ".107", ".194", ".198")))
R = list(map(F, (".103", ".107", ".1942", ".198")))
w = sigma = F("1e-5")
ecap = F("1e-6")
volume = (2*w)**4

s0, s1 = sum(L[:2])-2*w, sum(L[:2])+2*w
u0, v1 = R[2]-w, R[2]+L[3]+2*w
D1 = sum(L)+4*w+sigma+ecap
Delta = D1-F(".5")
theta = F(7,32)
beta = F(".116")+F(".25")-s0
assert u0-(L[2]+w+sigma+ecap) == F(".000169")
assert (
    v1+D1-1,
    2*v1+s1-1,
    2*(v1+s1)-F("1.5")+Delta,
    v1+4*s1+beta+Delta-F("1.5"),
) == tuple(map(F, ("-.005729","-.005540","-.193469","-.009629")))
assert theta*(1+3*s0)**2/(24*s0) < F(".116")  # decreasing for s<1/3
assert theta*(1-3*s0) < F(".081")
assert theta/2-F(".10298")-(F(".25")-s1) == F("-.033585")

cell = (2,2,3,3,7)
for box in (L,R):
    assert all(x+w < y-w for x,y in zip(box,box[1:]))
    c = 1-sum(box)
    lows = [x-w for x in box] + [c-4*w]
    highs = [x+w for x in box] + [c+4*w]
    assert all(k < 20*a < 20*b < k+1
               for k,a,b in zip(cell,lows,highs))
    assert lows[-1] > sigma

cells = [a for h in (3,4,5)
         for a in combinations_with_replacement(range(8),h)
         if 0 < 20-sum(a) < h and a.count(7) <= 1]
assert cells[189] == cell
# DATA[189] in verify_rank5_h4_wide_neutral.py is -518302560.
raw = 20**4*F(518302560,20000000000)
assert raw == F("4146.42048")
assert F(80816007071,80000000000)+F(8004,10**25) < F("1.011")
c = 1-sum(R)
lo = volume**2/(prod(x+w for x in L)*prod(x+w for x in R)*(c+4*w))
hi = volume**2/(prod(x-w for x in L)*prod(x-w for x in R)*(c-4*w))
assert F("3.5847e-31") < lo < hi < F("3.5897e-31")
defect = (raw*volume/F("1.011"))**2
assert defect > F("4.30e-31")
assert hi-defect < F("-7.1e-32")
