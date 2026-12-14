"""Exact rational/integer checks for the large-modulus cell bounds."""
from fractions import Fraction as R
from array import array
from math import ceil

K, T = 200_000, 10**15
H = K*8213//1000

def mass(up):
    v = array('q',[0])*K + array('q',[T])*(H-K+1)
    a = v[:]
    def one(w,r):
        return (w[r]+r-2)//(r-1) if up else w[r-1]//r
    for i in range(2*K+1,H+1):
        v[i] = v[i-1]+one(v,i-K)
    b = 0
    for j in [2,3,4]:
        z = array('q',[0])*(H+1)
        for i in range(j*K+1,H+1):
            z[i] = z[i-1]+one(a,i-K)
        a,b = z,b+z[H]
    return R(v[H]-T,T),R(b,T)

def log_pair(x):
    z=(x-1)/(x+1)
    assert 0<=z<1
    a=sum(2*z**j/j for j in range(1,70,2))
    return a,a+2*z**71/(71*(1-z*z))

dm,bm=mass(False)
dp,bp=mass(True)
cm,cp=log_pair(R(51,49))
x0,x1=bm-cp,bp-cm
t1=dp-bm+cp
assert x0>R('3.53808') and x1<R('3.53812') and t1<R('.07319')
s=R('.49')*R('8.213')
k=R(200,49)
assert k*log_pair(s-1)[0]>R('4.517')
assert k*(1+(s-3)**2/4)<R('5.153') and k<R('4.082')
l,u,k=R('4.517'),R('5.153'),R('4.082')
assert l-k*t1>R('4.218')>R('1.192')*x1
assert l-k*(1+t1)>R('.136')
assert l*x0-u*(1+t1)>R('10.44')
assert 1+ceil(k/R('.136'))==32
print("All directed checks passed.")

