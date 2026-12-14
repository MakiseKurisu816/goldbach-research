from fractions import Fraction as F
from math import factorial as fac, prod, isqrt

S=10**15
def sinc_l(x): return 1-x*x/6+x**4/120-x**6/5040
assert sinc_l(F(22*6,7*10))>F(1,2)
assert F(11,4)**2/16<F(1,2) # e<11/4; two-step majorant ratio

def price(r,h):
    assert (r in (4,6) and h>=9) or (r==8 and h>=13)
    B=lambda k,i: prod(F(2*r*j,2*r*j+i*h) for j in range(1,k+1))
    I=2**(2*r+1)*(B(h,1)+F(r+1,3)*B(h-r-1,3))
    s=sinc_l(F(22*r,7*h))
    assert s>0
    x=(F(fac(r)*106,333*fac(h)))**2*F(2,fac(2*r-1))*(F(h*h,2*r*r)/s)**h*I
    return isqrt(S*S*x.numerator//x.denominator)+1

for h0 in (9,11,13):
    u,v=[sum(price(r,h) for h in range(h0,31,2))+2*price(r,31) for r in (4,6)]
    C=8*(3*u+2*v)
    print(h0,u,v,C,S)
    assert C < {9:41000000000000,11:3100000000000,13:340000000000}[h0]

for h0 in (13,15,17,19):
    u,v=[sum(price(r,h) for h in range(h0,31,2))+2*price(r,31) for r in (6,8)]
    C=4*u+3*v
    print(h0,u,v,C,7000*C,28000*C,S)
    if h0==15: M15=C
    if h0==17: M17=C

axis=sum(F(24*2**h*(h-1)**(h-1),fac(h-1)) for h in range(2,10) if h!=8)
assert axis==F(112612960,21) and 8*axis/10**14 < F(43,10**8)
# int_x int_t <= (100/19+1+log(1.9))/10 < .7; log(1.9)<.7
assert 1+F(7,10)+F(7,10)**2/2>F(19,10)
assert (F(100,19)+1+F(7,10))/10<F(7,10)
assert 2560+6144*F(7,10)<7000
for h0,rank,rate,margin in [(9,15,7000,F('0.0897')),(11,15,28000,F('0.0065')),(9,17,7000,F('0.0906')),(11,17,28000,F('0.0103'))]:
    u,v=[sum(price(r,h) for h in range(h0,31,2))+2*price(r,31) for r in (4,6)]
    C=8*(3*u+2*v)
    baseline=F('0.13129874550244') if h0==9 else F('0.01348087069767')
    residual=baseline-F(C+rate*(M15 if rank==15 else M17),S)-F(43,10**8)-margin
    assert residual>0
    print('H K surplus',h0-2,rank-2,residual)

