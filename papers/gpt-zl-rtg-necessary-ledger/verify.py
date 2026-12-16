"""Directed arithmetic for A necessary test on the two-prime complement.
GPT and ZL. Run with python3 verify.py (without -O); no external packages.
Verifies the new numerical inequalities, not the sieve or the imported inputs.
"""

Q = 10**18
H = 100000                          # Angle mesh denominator, not the count scale
a, b, W = 11500, 29100, 57090


def ceil(n, d):
    return -(-n // d)


def log_bound(n, d, high=False):
    # log(n/d) = 2 atanh((n-d)/(n+d)), scaled by Q
    x, y = n-d, n+d
    assert 0 <= 5*x <= 3*y and d > 0
    if high:
        r = ceil(Q*x, y)
        v = 1                       # tail beyond 97, rounded up
        for j in range(1, 98, 2):
            v += ceil(2*r, j)
            r = ceil(r*x*x, y*y)
    else:
        r = Q*x // y
        v = 0
        for j in range(1, 98, 2):
            v += 2*r // j
            r = r*x*x // (y*y)
    return v


# Lower unmarked sieve at level .5709
G = 8192
Clo = [0]
for i in range(G):
    Clo.append(Clo[-1] + log_bound(G+i, G) // (2*G+i))
h = W-4*a
u = sum(Clo[h*i//a] * a*G // (3*a*G+h*i) for i in range(G))
base = 2*H*(log_bound(W-a, a) + u*h//(G*a)) // W

# Upper marked sieve. The checks are the four placement bounds at grid ends.
M = 50000
Chi = [0]
for i in range(1, M+1):
    Chi.append(Chi[-1] + ceil(log_bound(M+i, M, True), 2*M+i))
marks = 0
for i in range(a, b):
    j = i+1
    d = min(49997+i//2, 89059-ceil(3*j, 2)) if i < 25430 else 49990
    if i < 25430:
        assert 2*d-i <= 99994 and 21875+2*d+3*j <= 199993
        assert 39*d+34*j <= 16*187174 and d-2*j >= 54
    k = max(0, ceil((d-i-3*a)*M, a))
    assert k <= M and d-j > a
    den = min(i*(d-i), j*(d-j))
    marks += ceil(2*197*H*(b-i)*(Q+Chi[k]), 200*b*den)
assert base-marks > 31667*Q//10000
print("unmarked lower; marks upper:", base, marks)

# Near-equal semiprimes and clipped four-factor correction
f2 = log_bound(51, 49, True)
M, A, B = 2000, 230, 582
g = [197*max(0, B-i) for i in range(M+1)]
f4 = cells = 0
for i in range(A, M//4+1):
    for j in range(i, (M-i)//3+1):
        start = 200*B-g[i+1]-g[j+1]
        for k in range(j, (M-i-j)//2+1):
            l = M-i-j-k
            w = start-g[k+1]-g[l]
            if w > 0:
                f4 += ceil(Q*w*M, 200*B*i*j*k*(l-3))
            cells += 1
assert cells == 8870041
assert f2 < 40006*Q//10**6 and f4 < 45725*Q//10**6
assert f2+f4 < 85732*Q//10**6
print("two-, four-factor upper:", f2, f4)

# Upper price at .555; true least-prime subtraction
M = 100000
c = sum(ceil(42*log_bound(23*M+42*i, 23*M, True), 46*M+42*i)
        for i in range(1, M+1))
Fa = ceil(400*(Q+c), 111)
sub = 0
for i in range(a, 13510):
    j = i+1
    sub += 4*H*log_bound(99960-3*j, 2*j) // ((99960-i)*j)
U = Fa-sub
print("upper; subtraction lower; difference upper:", Fa, sub, U)

# Left rank density, from below
v = H*H // 13510
f = [0]*H + [Q]*(v+1-H)
cb = 0
for rank in range(2, 5):
    z = [0]*(v+1)
    for i in range(2*H+1, v+1):
        z[i] = z[i-1]+f[i-H-1]//(i-H)
    cb += z[v]
    f = z
assert 0 < cb < U
print("left density lower:", cb)

# Inputs: upper cost C_A <= 2.31705 and lower L0,D from RQM, sections 1,4.
price = ceil(3604*85732*Q, 10**9)
S = 998*(31667*Q//10000-price)//1000
gap = 998*(31667*Q//10000-price-ceil(231705*(U-cb), 10**5))//1000
inside = 658784235103716305*1236574803797700583//Q
outside = gap+inside
print("S; full gap; inside; complement gap:", S, gap, inside, outside)
assert S == 2852006428256000000
assert gap > 36001*Q//100000 and outside > 117464*Q//100000
for tau in (74652, 76189):
    print("conditional gap, tau in 1e-5:", tau, outside-(28000+tau)*Q//100000)
