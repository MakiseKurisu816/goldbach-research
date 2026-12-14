"""Integer-only directed verification of the fixed-line sieve and two-marker bounds."""
from array import array

T = 10**15
K = 200_000
H = K * 8213 // 1000
M = H * 111 // 200
assert M == 911643

def ceil(a,b):
    return (a+b-1)//b

def blank(n):
    return array('q', [0])*(n+1)

def calc(up):
    f = ceil if up else int.__floordiv__
    v, b = blank(H), blank(H)
    u, j = blank(M), blank(M)
    v[K:] = array('q',[T])*(H-K+1)
    u[K:] = array('q',[T])*(M-K+1)
    a = v[:]
    for i in range(2*K+1,H+1):
        r = i-K
        ix,den = (r,r-1) if up else (r-1,r)
        v[i] = v[i-1]+f(v[ix],den)
        if i <= M:
            u[i] = u[i-1]+f(j[ix],den)
            j[i] = j[i-1]+f(u[ix],den)
    for rank in (2,3,4):
        out = blank(H)
        for i in range(rank*K+1,H+1):
            r = i-K
            ix,den = (r,r-1) if up else (r-1,r)
            out[i] = out[i-1]+f(a[ix],den)
            b[i] += out[i]
        a = out
    return v[H]-T, b[H], f(400*u[M],111), f(400*j[M],111)

def logbound(n,d,up):
    # 2 atanh(n/d); the omitted tail for n/d <= 1/2 is < 1/T.
    assert 0 <= 2*n <= d
    f = ceil if up else int.__floordiv__
    return int(up)+sum(f(2*T*n**j,j*d**j) for j in range(1,70,2))

def markers():
    m = 2048
    a,b,c,e = 10**7*m, 8213*4600*m, 8213*4999*m, 8213*5600*m
    h = (b-2*a)//m
    p = q = 0
    for s in range(2*a,b,h):
        z = logbound(s+h-2*a,s+h,True)
        p += ceil(2000*h*z*(b-s),600*s*(c-s))
    h = (8213*3400*m-2*a)//m
    for s in range(2*a,8213*3400*m,h):
        z = logbound(s-2*a,s,False)
        q += 2000*h*z*(b-s-h)*(e-c)//(600*(s+h)*(c-s)*(e-s))
    return p,q

d0,b0,_,l = calc(False)
d1,b1,u,_ = calc(True)
p,q = markers()
c = ceil(400*T,111)
j = l-c-(p-q)
f0,f1 = d0-b1,d1-b0
lo = l*b0-u*(T+d1-b0)
hi = u*b1-l*T+c*(d1-b1)-j*f0
print("d-,d+,b-,b+,lower,upper,prime:",d0,d1,b0,b1,l,u,c)
print("uncorrected price, saving, joint multiplier:",p,q,j)
print("f-,f+,joint lower:", f0,f1,j*f0//T)
print("absolute:",lo//T,ceil(hi,T))
print("relative:",lo*T//(b1*b1),ceil(hi*T,b0*b0))
assert j*f0 > 11_5314*T*T//10**7
assert 11_61784*T*T < 100000*lo
assert 100000*hi < 12_11389*T*T
assert 90743*b1*b1 < 100000*lo
assert 100000*hi < 94620*b0*b0

