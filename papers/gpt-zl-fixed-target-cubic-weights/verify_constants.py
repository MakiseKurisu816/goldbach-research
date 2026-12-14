# Exact rational upper bounds; this verifies numerical constants only.
from fractions import Fraction as F
from math import factorial
lo, hi = F(333,106), F(355,113)
b = F(1274,3000)
v = F(8,5)/b
assert sum(v**i/factorial(i) for i in range(21)) + (
       v**21/factorial(21))/(1-v/22) < F(87,2)
assert 3/lo*(F(2**8, factorial(8)*5)/(1-F(4,90))
           + F(87,2)*b**8/(3*(1-b*b))) < F(1914,100000)
def power(a,k):
    c = [F(1)]
    for _ in range(k):
        h = [F(0)]*(len(c)+len(a)-1)
        for i,x in enumerate(c):
            for j,y in enumerate(a):
                h[i+j] += x*y
        c = h
    return c
# p(x) bounds 2 atan(x); q(x) bounds 2 atan(1/x).
p, q = [F(0)]*14, [hi]+[F(0)]*15
for j in range(8):
    t = F(2*(-1)**j, 2*j+1)
    if j < 7:
        p[2*j+1] = t
    q[2*j+1] = -t
for k, cap in [(6,F(1,25)),(8,F(273,100000))]:
    I = sum(t/(i-3) for i,t in enumerate(power(p,k)) if t)
    I += sum(t/(i+3) for i,t in enumerate(power(q,k)))
    assert 3/lo/factorial(k)*I < cap

T = F(555,1000)
low = 6-(F(1914,100000)+F(273,100000))/T
high = 6+2*(F(1,25)+F(1914,200000))/T
assert low > F(596059,100000)
assert high < F(6178631,1000000)
print("Directed endpoints:", low, high)
print("Decimal display:", float(low), float(high))
