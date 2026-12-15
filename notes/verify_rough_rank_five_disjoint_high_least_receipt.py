"""Directed positive receipt above .1978. Python 3, standard library only."""
from fractions import Fraction as Q

a = Q(2, 15)
v0, v1 = Q(".1975"), Q(".2088")
t0, t1 = Q(".1978"), Q(".1992")
nv, nt = 128, 256
dv, dt = (v1-v0)/nv, (t1-t0)/nt
e = margin = Q(".00005")
theta = Q(7, 32)
scale = 10**20

total = 0
accepted = 0
for i in range(nv):
    l, r = v0+i*dv, v0+(i+1)*dv
    assert 1-r-4*a > 0 and 1-l-3*a-v0 > 0
    vol = (1-r-4*a)**3/6 - 2*(v1-v0)*(1-l-3*a-v0)**2
    assert vol > 0
    mass = 256*vol*dv/(24*r*(1-l)**4)
    lower = 0
    for j in range(nt):
        u, w = t0+j*dt, t0+(j+1)*dt
        D = min(1-r-w-e-margin, (2-theta+3*u+3*l-4*e-margin)/5)
        d_min, d_max = D-w, D-u
        if d_min <= 2*w:
            continue
        b_min = D-w-r+e
        assert l-e > 0 and b_min > 0
        assert r+D+w+e <= 1-margin
        assert theta+5*D-3*u-3*l+4*e <= 2-margin
        assert r+w-b_min < Q(1, 2)
        assert d_max/u < 4
        h = 1-2*w/d_min
        assert 0 < h < 1
        log_lo = 2*sum(h**q/q for q in (1, 3, 5, 7))
        lower += (scale*2*log_lo*dt/(w*d_max)).__floor__()
        accepted += 1
    total += (mass*lower).__floor__()

assert total == 37400901652286
assert Q(total, scale) > Q("3.74009e-7")
assert Q(2*total, scale) > Q("7.48018e-7")
print("accepted cells:", accepted)
print(f"T lower floor: {total}/{scale}")
print(f"joint saving lower floor: {2*total}/{scale}")
