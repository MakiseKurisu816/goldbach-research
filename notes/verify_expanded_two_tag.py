from fractions import Fraction as F
from math import isqrt, factorial as fac
delta=F(1,10**30)
M=512
S=10**12
Q=24*M*M*10**6
du=Q//(4*M)
total=0
h8=h9=F()
for i in range(M):
    a,b=i*du,(i+1)*du
    y,Y,D=Q-b,Q-a,Q//2-a
    for j in range(M):
        v=(Q-2*b)//6+j*b//(6*M)
        V=(Q-2*a)//6+(j+1)*a//(6*M)
        assert 0<v<=V<=D//2 and 6*v<=y
        length=min(a//2-Q//10**6,v-b//2)
        if length<=0: continue
        c3=(496*b**4-1440*b**3*Q+1512*b**2*Q**2-672*b*Q**3+96*Q**4)*S//Q**4
        c5=32*(195*y*y-81*Q*Q)*v*v*(y-2*v)*S//(y*Q**4)
        c6=46080*v**3*(y-3*v)*S//Q**4
        root=1+isqrt(b*b+4*v*v+(Y-4*v)**2)
        c7=92160*v**4*(y-4*v)*S//(root*Q**4)
        c=min(c3,c5,c6,c7)
        assert c>0
        total+=4*length*c*a*du//(6*Q*V*(D-V)*M)
    # Overcount upper: residual cut >= w, c <= 51Y^4.
    w=max(F(a,2*Q), F(Q-2*b,6*Q))
    for j in (6,7):
        rem=F(Y,Q)-j*w
        if rem<=0: continue
        mass=rem**(j-1)/(fac(j-1)*fac(j)*w**(j-1)*(F(y,Q)-(j-1)*w))
        charge=8*min(F(b,2*Q),max(0,F(Y,j*Q)-F(a,2*Q)))*51*F(Y,Q)**4*mass/(4*M)
        if j==6: h8+=charge
        else: h9+=charge
inc=F(total,S)
assert F(92160,6**4)**2<2*51**2
print('gross extra',total,S,'upper h8,h9',float(h8),float(h9))
print('extra after overcount',float(inc-h8-h9))
print('enlarged S2 lower',float(inc-h8-h9+F(88604597636432253,65536000000000000)))

assert total==400436796962
assert h8<F('0.000316953') and h9<F('0.000000059')
A=inc-h8-h9+F(88604597636432253,65536000000000000)
assert A>F('1.75211865')
for k,e,goal in [(7,F('.005074'),F('1.4476')),(9,F('.000370'),F('1.7299')),(25,F('.000000000044'),F('1.75211'))]:
    assert A-60*e>goal
    print(k,'net lower',float(A-60*e))
assert A-60*F('.000000000044')+F('.44045')>F('2.19256')

