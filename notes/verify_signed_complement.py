"""Exact checks for signed-complement-proof.tex. Requires Python 3 and SymPy."""
from math import comb
from sympy import Poly, Rational as R, integrate, symbols

r, s, t = symbols("r s t")
x, y = r/4, (1-r+r*s)/4


def f(z):
    return (1-4*z)*(1-3*z+5*z**2)


def g(z):
    return 3*z**4-2*z**6


rank2 = (1-f(t))**2-1+g(1-2*t)
assert (rank2 - t**2*((1-7*t)**2 + t**2*(88-296*t+272*t**2))).expand() == 0
rank3 = Poly((1-f(x)-f(y))**2-1+g(1-2*x)+g(1-2*y)-g(1-2*x-2*y), r, s)
assert rank3.degree(r) <= 6 and rank3.degree(s) <= 6


def bernstein(u, v):
    return sum(c*R(comb(u,i)*comb(v,j), comb(6,i)*comb(6,j))
               for (i,j),c in rank3.terms() if i <= u and j <= v)


minima = [min(921600*bernstein(u,v) for v in range(7)) for u in range(7)]
assert minima == [0,86400,115440,113472,108112,86400,0]
for k in (1, 2, 3):
    b = 1-k+7*t-R(18,5)+12*(1-t)**2/(4-k)
    assert b.subs(t,1-7*R(4-k,24)) >= R(27,80)
assert R(27,80)-R(15,108) > R(198,1000)
assert 4*R(198,1000)*R(6,5) > R(3,4)


def uniform_sum(k):
    return sum((-1)**j*comb(5,j)*(1-R(2*j,5))**k for j in range(3))


psi = uniform_sum(4)/(24*R(2,5)**5)
abs_moment = 2*uniform_sum(6)/(720*R(2,5)**5)
assert (psi, abs_moment, 10*abs_moment-psi) == (R(575,384),R(1199,5760),R(673,1152))
assert (R(9,16)*(1-4*t)+integrate((s-t)*(34-120*s),(s,t,R(1,4)))-f(t)).expand() == 0
d0 = integrate(f(t).diff(t)**2,(t,0,R(1,4)))
assert d0 == R(431,96)
eta7, e7, e25 = R(5074,10**6), R(120522,10**6), R(466,10**9)
adverse = 2*d0+8*eta7+2*e25
mixed = 2*(2*d0*(d0+2*eta7)+e7+2*d0+8*eta7+e25)
assert adverse < R(9019760,10**6)
assert mixed < R(99088238,10**6)
print("Bernstein minima x 921600:", minima)
print("d0:", d0)
print("net debit cap:", adverse, "< 9.019760")
print("absolute mixed cap:", mixed, "< 99.088238")
