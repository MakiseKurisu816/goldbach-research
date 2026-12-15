"""Integer-only directed verification of the fixed-line sieve and two-marker bounds."""
from array import array

T = 10**15
K = 200_000
H = K * 8213 // 1000
A = H * 111 // 200
M = H * 57 // 100
U = (H*5623+9999)//10000
assert A == 911643 and M == 936282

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
    return v[H]-T, b[H], f(400*u[A],111), f(200*j[M],57), f(20000*u[U],5623), b[5*K]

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

d0,b0,_,l,_,_ = calc(False)
d1,b1,u,_,upF,b5 = calc(True)
p,q = markers()
c=ceil(20000*T,5623)
def sem(a,b):
    x,y=b*(1000-a),a*(1000-b)
    return logbound(x-y,x+y,False)
sel=b0-b5+sem(238,308)+sem(350,395)
assert 0<upF<u and sel>0
j = l-c-(p-q)
f0,f1 = d0-b1,d1-b0
lo=l*b0-u*T-upF*f1
hi=u*b1-(u-upF)*sel-l*T+c*f1-j*f0
print('upper F, selected B lower:',upF,sel)
print("d-,d+,b-,b+,lower,upper,prime:",d0,d1,b0,b1,l,u,c)
print("uncorrected price, saving, joint multiplier:",p,q,j)
print("f-,f+,joint lower:", f0,f1,j*f0//T)
print("absolute:",lo//T,ceil(hi,T))
print("relative:",lo*T//(b1*b1),ceil(hi*T,b0*b0))
assert j*f0*10**8>1330728*T*T
assert 10**7*lo>116422984*T*T
assert 10**7*hi<120952790*T*T
assert lo*10**6>909347*b1*b1
assert hi*10**6<944738*b0*b0
