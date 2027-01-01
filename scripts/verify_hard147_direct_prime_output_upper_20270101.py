
import numpy as np, json, math,time
from itertools import product
from collections import Counter
from math import comb,factorial
from pathlib import Path
C=json.loads(Path(__file__).with_name('hard147_direct_prime_output_upper_20270101.json').read_text())
edges=C["edges"];lo=edges[:-1];hi=edges[1:];n=len(lo);scale=C["coefficient_scale"]
def parse(w):return tuple(w.count(chr(65+i))for i in range(n))
p={parse(w):v for w,v in C["plain"]}
q={(parse(w),i):v for w,i,v in C["weighted"]}
f={(parse(w),K):v for w,K,v in C["full"]}
r=C["rank"]
words=set(p)|set(j for j,i in q)|set(j for j,K in f)
def support(k):
 H=sum(a*b for a,b in zip(k,hi))
 if H<=525:return 'numeric'
 if sum(k)==1 and H<=598:return 'literal'
 for j in product(*(range(v+1) for v in k)):
  a=sum(i*v for i,v in zip(hi,j));b=H-a
  if a and b and 2*(a+2*b)<1999 and 875+20*a+8*b<7998 and 73*a+39*b<31992:return [a,b]
 raise ValueError(k)
for k in sorted(words):support(k)
for (k,K) in f:
 L=sum(a*b for a,b in zip(k,lo));H=sum(a*b for a,b in zip(k,hi))
 ok=(L>=468 and H<=498) or (L>=502 and H<=532)
 if 534<=L and H<=544:
  for v in product(*(range(t+1)for t in k)):
   if sum(v) and sum(a*b for a,b in zip(v,lo))>=178 and sum(a*b for a,b in zip(v,hi))<=190:ok=True
 assert ok,(k,L,H)
def parts(Limit,i=0,prefix=()):
 if i==n:yield prefix
 else:
  for t in range(Limit//lo[i]+1):yield from parts(Limit-t*lo[i],i+1,prefix+(t,))
N=0;mx=-10**30;mins={}
for k in parts(1000):
 K=sum(k)
 if not K:continue
 L=sum(a*b for a,b in zip(k,lo));H=sum(a*b for a,b in zip(k,hi))
 if H<1000:continue
 base=r[0]+r[1]*(2**(K-1)-1)+r[2]*((3**K-3*2**K+3)//3)
 slopes=[0]*n
 for j in words:
  if not all(v<=w for v,w in zip(j,k)):continue
  m=math.prod(comb(v,u)for v,u in zip(k,j))
  base+=m*(p.get(j,0)+f.get((j,K),0))
  for i in range(n):
   if j[i]:slopes[i]+=m*j[i]//k[i]*q.get((j,i),0)
 rem=1000-L
 for i in sorted(range(n),key=lambda i:slopes[i]):
  t=min(rem,k[i]*(hi[i]-lo[i]));base+=t*slopes[i];rem-=t
 assert rem==0
 W=int(K==1)*scale
 margin=base-W
 mins[K]=min(mins.get(K,10**30),margin);N+=1
 assert margin>=0,(k,margin)
assert N==4312 and mins=={1:91,2:90,3:87,4:73,5:51,6:1} and len(words)==272
print("exact profiles",N,"rank minimal margins",mins,"support words",len(words),flush=True)
def cert(D=10000,S=10**9):
 floor=147*D//1000
 assert 1000*(D//1000)==D
 def arr(a,b,w=False):
  ix=np.arange(a,b,dtype=np.int64)
  if w:
   z=1000*(ix-a)
   low=S*z//(D*(ix+1));num=S*(z+1000);den=D*ix
   up=(num+den-1)//den
  else:low=S//(ix+1);up=(S+ix-1)//ix
  return (a,low,up)
 def cv(A,B):
  a,l,u=A;b,v,w=B
  if a+b>D-floor:return(a+b,np.zeros(1,dtype=np.int64),np.zeros(1,dtype=np.int64))
  assert int(l.max())*int(v.sum())+S<2**63
  assert int(u.max())*int(w.sum())+S<2**63
  cap=D-floor-a-b+1
  return(a+b,np.convolve(l,v)[:cap]//S,(np.convolve(u,w)[:cap]+S-1)//S)
 def total(B,K,fac):
  a,l,u=B;low=up=0
  for i in range(len(l)):
   x=a+i;q0=K-1
   if x+q0<=D-floor:low+=int(l[i])*D//(D-x)
   if x<=D-floor:
    den=max(floor,D-x-q0);up+=(int(u[i])*D+den-1)//den
  return low//fac,(up+fac-1)//fac
 rough=arr(floor,D);rp={0:(0,np.array([S],dtype=np.int64),np.array([S],dtype=np.int64)),1:rough}
 for k in range(2,6):rp[k]=cv(rp[k-1],rough)
 ranks={1:(S,S)}
 for K in range(2,7):ranks[K]=total(rp[K-1],K,factorial(K))
 print("rank intervals",ranks,flush=True)
 def mom(k,weight=-1,literalK=0):
  inds=[i for i,t in enumerate(k)for _ in range(t)]
  A=rp[0];marked=False
  for i in inds:
   w=(i==weight and not marked);marked|=w
   A=cv(A,arr(lo[i]*D//1000,hi[i]*D//1000,w))
  F=math.prod(factorial(t)for t in k);a=b=0
  for K in (range(len(inds)+1,7) if not literalK else [literalK]):
   rem=K-len(inds)-1
   if rem<0:continue
   B=cv(A,rp[rem]);l,u=total(B,K,F*factorial(rem+1));a+=l;b+=u
  if weight>=0:a*=k[weight];b*=k[weight]
  return a,b
 low=up=0;detail=[]
 def charge(c,l,u,name):
  nonlocal low,up
  low+=c*(l if c>=0 else u);up+=c*(u if c>=0 else l)
  detail.append((name,c,l,u))
 for k,c in p.items():charge(c,*mom(k),('plain',k))
 for (k,i),c in q.items():charge(c,*mom(k,i),('weighted',k,i))
 for (k,K),c in f.items():charge(c,*mom(k,-1,K),('full',k,K))
 for j,c in enumerate(r):
  ms=(lambda K:1)if j==0 else ((lambda K:2**(K-1)-1)if j==1 else(lambda K:(3**K-3*2**K+3)//3))
  a=sum(ms(K)*l for K,(l,u)in ranks.items());b=sum(ms(K)*u for K,(l,u)in ranks.items())
  charge(c,a,b,('rank',j))
 den=S*scale
 print("objective",low,up,den,low/den,up/den,flush=True)
 # exact positive lower from F_plus: weighted rank principal lower
 Fpl=S+sum({4:6,5:36,6:150}.get(K,0)*l for K,(l,u)in ranks.items())
 assert up==1716803104021200 and den==10**15
 assert up*1000<1717*den
 print("certified prime upper",up,"/",den,up/den,flush=True)
 
cert(20000)
