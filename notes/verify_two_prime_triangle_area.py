from fractions import Fraction as F
n, scale = 4096, 10**12
A, B, C, D, R = 22010, 24245, 50001, 28155, 100000
T, J = R*n, 0
for i in range(n):
    l = A*n+(B-A)*i
    r = l+B-A
    p = D*(R-C)*n*n
    q = (C*n-l)*((R-D)*n-l)
    u, v = p-q, p+q
    assert 0 < u < v
    J += scale*(B-A)*T*2*u*(3*v*v+u*u)//(3*r*(T-r)*v**3)
assert J == 9079669277
assert 1-2*(F(48836,100000)-F(J,scale)) > F(41439,10**6)
print(J)
