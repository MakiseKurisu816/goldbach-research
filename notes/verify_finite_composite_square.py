from fractions import Fraction as F
from math import factorial as fac, prod, isqrt

S=10**23
def sinc_l(x): return 1-x*x/6+x**4/120-x**6/5040
assert sinc_l(F(22*6,7*10))>F(1,2)
assert F(11,4)**2/16<F(1,2) # e<11/4; two-step majorant ratio

def price(r,h):
    assert r in (4,6) and h>=9
    B=lambda k,i: prod(F(2*r*j,2*r*j+i*h) for j in range(1,k+1))
    I=2**(2*r+1)*(B(h,1)+F(r+1,3)*B(h-r-1,3))
    s=sinc_l(F(22*r,7*h))
    assert s>0
    x=(F(fac(r)*106,333*fac(h)))**2*F(2,fac(2*r-1))*(F(h*h,2*r*r)/s)**h*I
    return isqrt(S*S*x.numerator//x.denominator)+1


from math import comb
def b(j): return comb(j-1,(j-1)//2)
def ph(h):
    j=h-4
    c=128*(3*b(j)+F(240*b(j-2),j*j))
    if j>=9: return c/F(3*(j+1)**3)
    L=100
    w=F(1,3*41**3)
    for i in range(j*L,40*L):
        w+=max(F(1),F(4*L,i-4*L))*F(L**3,prod(i+t*L for t in range(1,5)))
    return c*w
hs=range(9,26,2)
p={h:ph(h) for h in hs}
d={h:F(3*price(4,h)+2*price(6,h),S) for h in range(9,32,2)}
def out(f):
    return int(f*10**12+1)
for h in hs: print(h,out(p[h]),out(d[h]))
axis=F(1,10**30)*sum(F(24*2**h*(h-1)**(h-1),fac(h-1)) for h in range(2,26))
other=axis+d[27]+d[29]+2*d[31]
# rank<=7 one mark, higher four marks, plus prime
assert 1+F(7,10)+F(7,10)**2/2>F(19,10)
assert (F(100,19)+1+F(7,10))/10<F(7,10)
assert 2560+6144*F(7,10)<7000
total=7000+8+sum(p.values())
assert total<12000
print('total*1e12, other*1e12, error*1e12',out(total),out(other),out(total*other))
for k in (7,9,11,13,15,17,19,21,23,25):
    pp=16*sum(d[h] for h in hs if h>k)
    bb=sum(p[h]*(d[h]+2*sum(d[l] for l in hs if l>h)) for h in hs if h>k)
    e=pp+bb+total*other
    print(k,out(pp),out(bb),out(e))
    assert e<F({7:120522,9:8553,11:1349,13:265,15:68,17:22,19:8,21:3,23:2,25:1}[k],10**6)

