from fractions import Fraction as F
from math import factorial as fac
a=F('.115'); xi=F('.998'); h=F(1,10**7); eta=6*h
p=F('3.4454821')
H=lambda j:(F(1,2)-j*a)**(j-1)/(fac(j)*fac(j-1)*a**j)
D=lambda j:2**(j-1)/h**j
C=p+(2*p+xi*(4*H(3)+6*H(4)))*eta/(2*(1-2*eta))
B2=4*xi*eta/(2*(F(1,4)-eta**2))
r=F(1,3); c=4*F('1.1')
Binf=c*D(6)/120*r**107*(113/(1-r)+r/(1-r)**2)
s=F('.9'); r=2/(3-s)
Bs=c*D(3)/10**32/(1-s)/(2-s)*r*(4-3*r)/(1-r)**2
Bf=c*D(1)/10**32*2**9*100*100*27
def up(t): return -(-t.numerator*10**12//t.denominator)
t=C+B2+Binf+Bs+Bf
print([up(x) for x in [C,B2,Binf,Bs,Bf,t]])
assert t<F('3.4454919')<F('3.25006209')+F('.19543')
