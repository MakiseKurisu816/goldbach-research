from fractions import Fraction as F
from math import ceil
n, S = 4096, 10**12
w = F(4,21*n)
B = 0
for i in range(n):
    l = F(1,7)+i*w
    r = l+w
    a = max(l,1-r-F(1,2))
    R = (1-l-a)/a
    t = (R-1)/(R+1)
    assert 0 <= t < 1
    u = 2*sum(t**(2*j+1)/(2*j+1) for j in range(8))
    u += 2*t**17/(17*(1-t*t))
    B += ceil(S*w*u/(l*(1-l)))
print(B)
assert B == 488328807888
assert B < 488329*S//10**6
