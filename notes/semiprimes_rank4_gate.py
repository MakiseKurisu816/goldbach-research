"""Exact upper prices for the low-rank profile-defect test. No optimizer."""
from math import factorial
from fractions import Fraction as F
def ln(a,b):
    x=F(a-b,a+b)
    y=2*sum(x**i/i for i in range(1,61,2))
    return int(S*y),1+int(S*(y+2*x**61/(61*(1-x*x))))
S=10**14
M=4000
A=9*M//20;B=M-A;W=17*M//40
price2=ln(M-W,W)[1]+ln(B,A)[1]
price3=0
for i in range(M//10,A):
   if i<W:
    price3+=2*M*ln(A,B-i-1)[1]//(3*i*(M-i))+1
   else:
    price3-=M*ln(A,B-i)[0]//(3*(i+1)*(M-i-1))

assert (price2,price3)==(50295156733510,47905298034043)

def cap(M):
 g, a, b = M//40,9*M//20,11*M//20
 scale=10**14
 total=0;n=0
 for i in range(17*M//40,a):
  T=M-i
  # B for guaranteed triple erasure in [lo,hi] with .0001 level
  lo=(2*T-M)+M//2500+1
  hi=((57*M//32-2*T)-M//2500-1)//3
  for j in range(g,T//3+1):
   if lo<=j<hi: continue
   end=(T-j)//2
   if j+1<=b-i-1:end=min(end,b-i-1)
   start=max(j,T-j-a-3)
   for k in range(start,end+1):
    if lo<=k<hi:continue
    if lo<=j+k<=hi-2: continue
    z=T-j-k-3
    if lo<=z<=hi-3:continue
    if lo<=T-j-2<=hi-2: continue
    if lo<=T-k-2<=hi-2: continue
    if z*1000>402*M:
     l=M-2*z+M//2500+1
     h=((57*M//32-2*(M-z))-M//2500-1)//3
     if l<=j<h or l<=k<h or l<=j+k<=h-2:continue
    n+=1
    total+=scale*M//(i*j*k*z)+1
 return n,total
n,price4=cap(1600)
assert (n,price4)==(46863,976873011187)
# Triple detection under the arithmetic second-moment constraint.
s=32
a=F(1,320000)
gap=2/(a*factorial(s))
assert (1/a+gap)*gap<F(1,10**24)
active=F(2*40**4,24*6*10**12)
assert active<F('1e-6')
cost=F(price2+price3+price4,S)+active
assert cost<F('.99178') and 2*(1-cost**2)>F('.0327')
print('costs, at scale 10^14:',price2,price3,price4)
print('K prime norm < .99178; model prime mass > .0327')
