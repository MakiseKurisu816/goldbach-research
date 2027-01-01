from fractions import Fraction as F
from math import comb
import itertools, random
S=10000; H=S//2; D=6912
def p(x,n): return max(0,x)**n
def diff(C,k,g,v,n): return p(C-k*g,n)-p(C-k*v,n)
def formula(E,g,v):
 M=0
 for r in range(1,4):
  k=3-r; h=k+1; b=comb(3,r)
  for t in itertools.product(E,repeat=r):
   C=H-sum(x for x,_ in t); e=1
   for _,w in t: e*=w
   A=720*(v-g)*p(C,4) if not k else (144//k)*diff(C,k,g,v,5)
   B=(144//h)*diff(C,h,g,v,5)
   J=4*(180//(h*h))*C*diff(C,h,g,v,4)-4*(144//(h*h))*diff(C,h,g,v,5)
   M-=b*e*(A-B-J)
 return M
def int_power(C,k,n,l,u,m=0):
 if k==0: return p(C,n)*F(u**(m+1)-l**(m+1),m+1)
 u=min(F(u),F(C,k)); l=F(l)
 if u<=l: return F(0)
 return sum(F(comb(n,i)*C**(n-i)*(-k)**i,i+m+1)*(u**(i+m+1)-l**(i+m+1)) for i in range(n+1))
def exact(E,g,v):
 I=M=F(0)
 for r in range(1,4):
  k=3-r; b=comb(3,r)
  for t in itertools.product(E,repeat=r):
   C=H-sum(x for x,_ in t); e=1
   for _,w in t: e*=w
   I-=b*e*(int_power(C,k,3,g,v)-int_power(C,k+1,3,g,v))/36
   M-=b*e*((int_power(C,k,4,g,v)-int_power(C,k+1,4,g,v))/144-int_power(C,k+1,3,g,v,m=1)/36)
 return I*D,M*15*D
random.seed(5)
for k in range(250):
 g=random.randrange(1000,1100); v=random.randrange(g+1,1113)
 ep=sorted(random.sample(range(v,2499),2*random.randrange(1,5)))
 E=list(zip(ep,[-1,1]*(len(ep)//2)))
 z=formula(E,g,v); I,M=exact(E,g,v)
 assert z==M,(z,M,E,g,v)
 assert 0<=z<=15*v*I,(z,I)
print('250 exact rational polynomial synthetic tests passed; weighted moment scale 15D')
for E,g,v in [([(1200,-1),(1500,1)],1000,1050), ([(1111,-1),(1300,1),(1700,-1),(2000,1)],1030,1050)]:
 I,M=exact(E,g,v); print(str(I),str(M), 'mean δ',float(M/(15*I)) if I else None)
