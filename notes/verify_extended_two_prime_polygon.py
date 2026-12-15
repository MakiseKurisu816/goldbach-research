from fractions import Fraction as F
n, S = 4096, 10**12
A, B, C, R = 22010, 24980, 50001, 100000
T, J = R*n, 0
for i in range(n):
    l = A*n+(B-A)*i
    r = l+B-A
    d = min(28155*n, 52400*n-r, 125950*n-4*r)
    p = d*(R-C)*n
    q = (C*n-l)*(T-l-d)
    u, v = p-q, p+q
    assert 0 < u < v
    J += S*(B-A)*T*2*u*(3*v*v+u*u)//(3*r*(T-r)*v**3)
assert J == 13604832590
assert 1-2*(F(48836,100000)-F(J,S)) > F(5048,10**5)
print(J)
