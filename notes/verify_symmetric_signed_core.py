from math import isqrt
from fractions import Fraction as F
S=10**12
delta=F(1,10**30)
M=128
tot=0
for i in range(M):
    a,b=F(i,4*M),F(i+1,4*M)
    D=F(1,2)-a
    Y=1-b
    J=(1-4*b)/12
    c3=496*b**4-1440*b**3+1512*b**2-672*b+96
    for j in range(M):
        z=Y/6+F(j,M)*J
        Z=(1-a)/6+F(j+1,M)*(1-4*a)/12
        c5=32*(195*Y-81/Y)*z*z*(Y-2*z)
        c6=46080*z**3*(Y-3*z)
        u=min(z,Y/5)
        SS=b*b+4*u*u+(1-a-4*u)**2
        root=F(1+isqrt(S*S*SS.numerator//SS.denominator),S)
        c7=92160*u**4*(Y-4*u)/root if 5*z<=1-a else c3
        c=min(c3,c5,c6,c7)
        assert c>0 and 0<z<=Z<=D/2
        length=max(0,min(a/2-delta,z-b/2))
        term=4*length*c*J/(Z*(D-Z))
        tot+=int(S*term)
A=F(tot,4*M*M*S)
print(tot,A,float(A))

assert A>F(13519,10000)
assert F(27,20)*F(28,15)==F(252,100)
assert F(27,20)*(F(28,15)+1-F(5074,10**6))>F(386,100)
# Two marked primes on the actual selected member, before restricting its size
t=F(1,8)
assert 500*(t-t*t/2+t**3/3)<60
assert (720*32)**2 < 3*(27*500)**2
assert F(3*384*2,25)+F(2*46080,625)<240
# Lower bounds and upper angular omissions from the finite square replay.
for k,e,goal in [(7,F('0.005074'),F('1.047')),(9,F('0.000370'),F('1.329')),(25,F('0.000000000044'),F('1.3518'))]:
    assert A-60*e>goal
    print(k, 'symmetric subset net >', goal, 'margin', A-60*e-goal)

