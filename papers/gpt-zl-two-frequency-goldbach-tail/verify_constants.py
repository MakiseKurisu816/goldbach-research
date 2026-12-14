"""Two-frequency cubic supplement: exact inequalities; no distribution code.
Run with Python 3.9+ without optimization (-O disables assertions).
"""

from fractions import Fraction as F
from math import factorial as fac, comb, prod, isqrt
lo,hi=F(103993,33102),F(104348,33215)
def boundpi(q,n):
    return sum(F((-1)**i,q**(2*i+1)*(2*i+1)) for i in range(n))
assert lo < 16*boundpi(5,16)-4*boundpi(239,17)
assert hi > 16*boundpi(5,17)-4*boundpi(239,16)
def sqrt_up(x):
    D=10**12
    return F(isqrt(x.numerator*D*D//x.denominator)+1,D)
def sinlo(a):
    x=min(a,1-a)*lo
    return sum((-1)**r*x**(2*r+1)/fac(2*r+1) for r in range(10))
def beta(x,k):
    return F(fac(k-1),prod(x+i for i in range(k)))
def V(k,j):
    m=2*j+1
    a=F(m,k)
    c=hi/(a*sinlo(a/2))
    assert j==3 and 8<=k<=16 and k%2==0
    N=60
    w=sum(comb(n+j,j)*(beta(1+2*n/a,k)-beta((2*n+1)/a,k)) for n in range(N))
    w+=F(fac(k-1),fac(j))*(a/2)**k*(1+F(j,N))**j*F(1,(k-j-1)*(N-1)**(k-j-1))
    R=2**m*w/a
    D=a*R/sinlo((1-a)/2)
    # tan(pi*a/2) <= sin_hi(pi*a/2)/cos_lo(pi*a/2)
    x=hi*a/2
    D*=sum((-1)**r*x**(2*r+1)/fac(2*r+1) for r in range(11))
    t=sum((a*F(693,1000))**n/fac(n) for n in range(10))
    tail=t/2**m*(1/(m-a)+(1-a)/(2*(m+1-a)))
    P=1-k*tail*fac(m-1)*sinlo(a)/(hi*prod(h-a for h in range(1,m)))
    return F(fac(j),fac(k))/lo*sqrt_up(2*k*c**k*D*P/fac(2*j))
def tail(k,j):
    b=F(1274,1000*j); y=F(8,5)/b
    E=sum(y**n/fac(n) for n in range(31))+y**31/fac(31)/(1-y/32)
    return j/lo*(F(2**k,fac(k)*(k-j))/(1-F(4,(k+1)*(k+2)))+E*b**k/(j*(1-b*b)))
def total(j,end):
    return sum(V(k,j) for k in range(j+5,end,2))+tail(end,j)
def plus(*P):
    return [sum(v[i] for v in P if i<len(v)) for i in range(max(map(len,P)))]
def times(a,b):
    p=[F(0)]*(len(a)+len(b)-1)
    for i,u in enumerate(a):
        for j,v in enumerate(b): p[i+j]+=u*v
    return p
def powr(a,n):
    p=[1]
    for _ in range(n): p=times(p,a)
    return p
def sc(d,u):return [d*x for x in u]
def integ(v,offset):return sum(F(x,i+offset) for i,x in enumerate(v) if x)
def poly(a,k):
    c=a/4
    p=[c]
    for j in range(1,k+1):
        c=((2*j-1)*c-F(1,2**j))/(2*j)
        p=plus(p,sc(c,powr([1,0,-1],j)))
    return sc(2,[0]+p)

k=16
p=plus(poly(hi,k),[0,F(2,2**k)])
q=plus([hi],sc(-1,poly(lo,k)))
pl=poly(lo,k)
ql=plus([lo],sc(-1,p))
def mag(k,j,up=True):
    a,b,c=(p,q,lo) if up else (pl,ql,hi)
    return j*(integ(powr(a,k),-j)+integ(powr(b,k),j))/(c*fac(k))

# 2 * sum of the first four odd log-series terms at 1/3 is below log(2).
assert 2*sum(F(1,(2*i+1)*3**(2*i+1)) for i in range(4))>F(693,1000)
V=total(3,18)
A=mag(6,3)
B=mag(8,3,False)-mag(10,3)
C=mag(8,3)
v,a,b,c=F(765,100000),F(3922,100000),F(25,10000),F(269,100000)
assert V<v and A<a and B>b and C<c
print('Upper v tail, upper |u6|, lower u8+u10, upper u8 (display only)')
print(*(float(x) for x in (V,A,B,C)))
for T,lower,upper in [(F(555,1000),F(5981,1000),F(6151,1000)),
                      (F(1,2),F(59793,10000),F(61672,10000))]:
    left=6-(v+c)/T
    right=6+(2*a+v-b)/T
    assert lower<left<right<upper
    print("Level",T,":",left,right)
