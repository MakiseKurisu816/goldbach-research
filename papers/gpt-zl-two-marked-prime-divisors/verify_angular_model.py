from fractions import Fraction as Q
from math import factorial
c=Q(476,1000)
n=512
D=10**12
step=(3*c-1)/n
total=0
for i in range(n):
    x=1-2*c+i*step
    y=x+step
    u=(x+2*c-1)/(1-x)
    lo=2*sum(u**(2*j+1)/(2*j+1) for j in range(16))
    total+=int(D*step*lo/(3*y*(1-y)))
assert total>Q(501,1000)*D
assert sum(Q(234,100)**j/factorial(j) for j in range(11))>Q(477,46)
assert total == 501499288826
