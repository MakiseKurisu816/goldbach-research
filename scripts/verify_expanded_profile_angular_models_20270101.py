# Exact Round 26 expanded-profile angular models; NumPy for integer array grids.
# No floating inputs to certificates. Prints decimal approximations only.

import numpy as np,math
params=[[4,88,395,1124],[4,94,377,31],[4,94,395,546],[4,100,332,1330],[4,100,368,734],[4,100,377,462],[4,100,386,456],[4,106,350,1125],[4,106,359,969],[4,124,395,274],[4,130,395,71],[4,136,395,884],[4,142,395,2199],[4,148,395,554],[5,136,297,14048],[5,136,309,1842],[5,136,321,7886],[5,145,297,961]]
def verify(D):
 bands=[(973*D//2000,996*D//2000),(1004*D//2000,1027*D//2000)]
 P=[(k,a*D//1000,b*D//1000,t) for k,a,b,t in params]
 def U(ul,uh,vl,vh,wl,wh,a,b):
  valid=(vh>=a)&(vl<=b)&(wh>=a)&(wl<=b)
  for l,h in bands:valid&=~((ul>=l)&(uh<=h))
  lo=np.maximum(a,ul-b);hi=np.minimum(b,uh-a)
  starts=np.stack([np.maximum(lo,l-v) for l,h in bands for v in (vl,wl)])
  ends=np.stack([np.minimum(hi,h-v) for l,h in bands for v in (vh,wh)])
  order=np.argsort(starts,axis=0)
  starts=np.take_along_axis(starts,order,0);ends=np.take_along_axis(ends,order,0)
  cur=lo.copy();out=np.zeros(len(lo),dtype=np.int64)
  for l,h in zip(starts,ends):
   out+=np.maximum(0,h-np.maximum(cur,l));cur=np.maximum(cur,h)
  return valid*np.maximum(0,hi-lo-out)
 def V(lo,hi,a,b):
  one=((hi>=a)&(lo<=b)).astype(np.int64)
  two=np.maximum(0,np.minimum(np.minimum(hi-2*a,2*b-lo),b-a))
  three=np.maximum(0,np.maximum(0,hi-3*a)**2-3*np.maximum(0,lo-2*a-b)**2+3*np.maximum(0,hi-a-2*b)**2-np.maximum(0,lo-3*b)**2)
  return one,two,three
 mx=0;where=None;count=0
 for i in range(80*D//1000,D//3+1):
  js=np.arange(i,(D-i)//2+1,dtype=np.int64);ii=np.full(len(js),i,dtype=np.int64);zl=D-ii-js-2;zh=zl+2
  ss=np.zeros(len(js),dtype=np.int64)
  for k,a,b,t in P:
   if k==4:
    ss+=12*t*(U(ii,ii+1,js,js+1,zl,zh,a,b)+U(js,js+1,ii,ii+1,zl,zh,a,b)+U(zl,zh,ii,ii+1,js,js+1,a,b))
   else:
    x1,x2,x3=V(ii,ii+1,a,b);y1,y2,y3=V(js,js+1,a,b);z1,z2,z3=V(zl,zh,a,b)
    v=20*(x3*y1*z1+y3*x1*z1+z3*x1*y1)+30*(x2*y2*z1+x2*z2*y1+y2*z2*x1)
    valid=np.ones(len(js),dtype=bool)
    for l,h in bands:valid&=~(((ii>=l)&(ii+1<=h))|((js>=l)&(js+1<=h))|((zl>=l)&(zh<=h)))
    ss+=t*((v+D-1)//D)*valid
  v=ss*(ii+1)*(js+1)*zh
  # conservative no overflow: max(ss) ≤ 1e9, prod ≤ D**3/27*1.01
  assert int(np.max(ss))*int(np.max((ii+1)*(js+1)*zh))<2**63
  j=np.argmax(v);m=int(v[j]);count+=len(js)
  if m>mx:mx=m;where=(i,int(js[j]))
 print('D',D,'cells',count,'max',mx,'ratio',mx/(1000*D**4),'where',where,flush=True)
 print('rank5 ratio',sum(t for k,a,b,t in P if k==5)*120/(1000*5**5),flush=True)
 assert mx==253894225750308864 and mx<1000*D**4
 assert sum(t for k,a,b,t in P if k==5)*120<1000*5**5
 print('params',[(k,a*1000//D,b*1000//D,t)for k,a,b,t in P],flush=True)
verify(4000)


from fractions import Fraction as Q
from math import comb,factorial
params=[[4,88,395,1124],[4,94,377,31],[4,94,395,546],[4,100,332,1330],[4,100,368,734],[4,100,377,462],[4,100,386,456],[4,106,350,1125],[4,106,359,969],[4,124,395,274],[4,130,395,71],[4,136,395,884],[4,142,395,2199],[4,148,395,554],[5,136,297,14048],[5,136,309,1842],[5,136,321,7886],[5,145,297,961]]
bands=[(Q(467,1000),Q(4749,10000)),(Q(973,2000),Q(996,2000)),(Q(1004,2000),Q(1027,2000)),(Q(5251,10000),Q(533,1000))]
w=sum(h-l for l,h in bands);delta=Q(33,1000)
def F(k,x,a,b):
 return sum((-1)**j*comb(k,j)*max(Q(0),x-k*a-j*(b-a))**(k-1) for j in range(k+1))/factorial(k-1)
def integral(k,a,b):
 total=Q(0)
 for l,h in bands:
  cuts=sorted({l,h,*[c for s in (2,k-2) for j in range(s+1) for c in (s*a+j*(b-a),1-s*a-j*(b-a)) if l<c<h]})
  for x,y in zip(cuts,cuts[1:]):
   G=lambda x:F(2,x,a,b)*F(k-2,1-x,a,b)
   total+=(y-x)*(G(x)+4*G((x+y)/2)+G(y))/6
 return total
def star2(a,b,D=40000):
 ai=int(a*D);bi=int(b*D);E=[(int(l*D),int(h*D)) for l,h in bands]
 out=0
 def F2(x):return max(0,min(x-2*ai,2*bi-x))
 for i in range(ai,bi):
  ranges=[(max(l,ai+i+1),min(h,bi+i)) for l,h in E]
  for l,h in ranges:
   if h<=l:continue
   for ll,hh in ranges:
    if hh<=ll:continue
    out+=(h-l)*(hh-ll)*min(F2(D+i-h-hh),F2(D+i+1-l-ll))
 return Q(out,D**4)
Dtot=Q(0)
for k,a,b,t in params:
 a=Q(a,1000);b=Q(b,1000);t=Q(t,1000)
 V=F(k,Q(1),a,b);B=integral(k,a,b)
 if k==4:
  ilo=max(2*a+2*delta,1-2*b+2*delta);ihi=min(2*b-2*delta,1-2*a-2*delta)
  P=w*w*max(Q(0),ihi-ilo)/2;T=w**3/2
  low=V-3*B+3*P-T
 else:
  T3=(b-a)*w**3/2
  # disjoint edge impossible: last atom ≤1−2*min band<a.
  assert a>1-2*bands[0][0]
  S2=star2(a,b)
  S3=w**3*max(Q(0), min(b,(b+3*bands[-1][1]-1)/2)-max(a,(a+3*bands[0][0]-1)/2))
  low=V-10*B+30*S2-20*S3-10*T3
 D=t*factorial(k-1)*max(Q(0),low);Dtot+=D
 print(k,a,b,t,float(D), 'S2' if k==5 else '',float(S2) if k==5 else '')
assert Dtot==Q(101387388600242459,250000000000000000)
print('total debit (four strips)',Dtot,float(Dtot),'remaining',float(1-Dtot))


from fractions import Fraction as Q
from math import comb,factorial
a=Q(103,1000); b=Q(401,1000);t=Q(71,10)
bands=[(Q(467,1000),Q(4749,10000)),(Q(973,2000),Q(996,2000)),(Q(1004,2000),Q(1027,2000)),(Q(5251,10000),Q(533,1000))]
def F(k,x,a,b):
 return sum((-1)**j*comb(k,j)*max(Q(0),x-k*a-j*(b-a))**(k-1) for j in range(k+1))/factorial(k-1)
# For these bands F2(x),F2(1-x) are piecewise linear; split at a+b and reflection.
def integral_F2p(a,b):
 total=Q(0)
 for l,h in bands:
  cuts=sorted({l,h,*[c for c in (2*a,a+b,2*b,1-2*a,1-a-b,1-2*b) if l<c<h]})
  for x,y in zip(cuts,cuts[1:]):
   f0=F(2,x,a,b)*F(2,1-x,a,b);fm=F(2,(x+y)/2,a,b)*F(2,1-(x+y)/2,a,b);f1=F(2,y,a,b)*F(2,1-y,a,b)
   total+=(y-x)*(f0+4*fm+f1)/6
 return total
V=F(4,Q(1),a,b);B=integral_F2p(a,b);w=sum(h-l for l,h in bands);delta=Q(33,1000)
ilo=max(2*a+2*delta,1-2*b+2*delta);ihi=min(2*b-2*delta,1-2*a-2*delta)
P=w*w*(ihi-ilo)/2;T=w**3/2
D=6*t*(V-3*B+3*P-T)
print('V B P T',V,B,P,T)
print('prime debit',D,float(D),'remaining',float(1-D))
# also older k4 upper prime uplift with same exact improved volume
a=Q(12,100);b=Q(402,1000);t=Q(19,2)
V=F(4,Q(1),a,b);B=integral_F2p(a,b);ilo=max(2*a+2*delta,1-2*b+2*delta);ihi=min(2*b-2*delta,1-2*a-2*delta)
P=w*w*(ihi-ilo)/2;T=w**3/2
D=6*t*(V-3*B+3*P-T)
assert D==Q(108648909483,250000000000)
print('upper uplift',D,float(D),'prime',float(1+D))


# Independent upper-companion rank2 and rank4 proof (integer Bernstein maxima).
def bern(s,i,l,h):
 d=s-1;vv=[]
 for j in range(s):
  z=0
  for v in range(s+1):
   br=s*l+v*(h-l)
   if i+1<=br:continue
   z+=(-1)**v*comb(s,v)*max(0,i-br)**(d-j)*max(0,i+1-br)**j
  vv.append(z)
 return max(0,*vv)
m=0
for i in range(120,500):
 j=999-i
 z=2*int(i>=120 and i+1<=402)*bern(3,j,120,402)+3*bern(2,i,120,402)*bern(2,j,120,402)
 m=max(m,19*(i+1)*(j+1)*z)
assert m==980722575996 and m<10**12
assert 24*19<2*256
print("upper-companion rank2 max",m)

# Optional narrower two-strip model strength, with same positivity grid.

from fractions import Fraction as Q
from math import comb,factorial
params=[[4,88,395,1124],[4,94,377,31],[4,94,395,546],[4,100,332,1330],[4,100,368,734],[4,100,377,462],[4,100,386,456],[4,106,350,1125],[4,106,359,969],[4,124,395,274],[4,130,395,71],[4,136,395,884],[4,142,395,2199],[4,148,395,554],[5,136,297,14048],[5,136,309,1842],[5,136,321,7886],[5,145,297,961]]
bands=[(Q(973,2000),Q(996,2000)),(Q(1004,2000),Q(1027,2000))]
w=sum(h-l for l,h in bands);delta=Q(27,2000)
def F(k,x,a,b):
 return sum((-1)**j*comb(k,j)*max(Q(0),x-k*a-j*(b-a))**(k-1) for j in range(k+1))/factorial(k-1)
def integral(k,a,b):
 total=Q(0)
 for l,h in bands:
  cuts=sorted({l,h,*[c for s in (2,k-2) for j in range(s+1) for c in (s*a+j*(b-a),1-s*a-j*(b-a)) if l<c<h]})
  for x,y in zip(cuts,cuts[1:]):
   G=lambda x:F(2,x,a,b)*F(k-2,1-x,a,b)
   total+=(y-x)*(G(x)+4*G((x+y)/2)+G(y))/6
 return total
def star2(a,b,D=40000):
 ai=int(a*D);bi=int(b*D);E=[(int(l*D),int(h*D)) for l,h in bands]
 out=0
 def F2(x):return max(0,min(x-2*ai,2*bi-x))
 for i in range(ai,bi):
  ranges=[(max(l,ai+i+1),min(h,bi+i)) for l,h in E]
  for l,h in ranges:
   if h<=l:continue
   for ll,hh in ranges:
    if hh<=ll:continue
    out+=(h-l)*(hh-ll)*min(F2(D+i-h-hh),F2(D+i+1-l-ll))
 return Q(out,D**4)
Dtot=Q(0)
for k,a,b,t in params:
 a=Q(a,1000);b=Q(b,1000);t=Q(t,1000)
 V=F(k,Q(1),a,b);B=integral(k,a,b)
 if k==4:
  ilo=max(2*a+2*delta,1-2*b+2*delta);ihi=min(2*b-2*delta,1-2*a-2*delta)
  P=w*w*max(Q(0),ihi-ilo)/2;T=w**3/2
  low=V-3*B+3*P-T
 else:
  assert 2*a>1-3*bands[0][0]/2
  # disjoint edge impossible: last atom ≤1−2*min band<a.
  assert a>1-2*bands[0][0]
  S2=star2(a,b)
  S3=w**3*max(Q(0), min(b,(b+3*bands[-1][1]-1)/2)-max(a,(a+3*bands[0][0]-1)/2))
  low=V-10*B+30*S2-20*S3
 D=t*factorial(k-1)*max(Q(0),low);Dtot+=D
 print(k,a,b,t,float(D), 'S2' if k==5 else '',float(S2) if k==5 else '')
assert Dtot==Q(2513754607362037,4000000000000000)
print('total debit (two strips)',Dtot,float(Dtot),'remaining',float(1-Dtot))


from fractions import Fraction as Q
from math import comb,factorial
a=Q(103,1000); b=Q(401,1000);t=Q(71,10)
bands=[(Q(973,2000),Q(996,2000)),(Q(1004,2000),Q(1027,2000))]
def F(k,x,a,b):
 return sum((-1)**j*comb(k,j)*max(Q(0),x-k*a-j*(b-a))**(k-1) for j in range(k+1))/factorial(k-1)
# For these bands F2(x),F2(1-x) are piecewise linear; split at a+b and reflection.
def integral_F2p(a,b):
 total=Q(0)
 for l,h in bands:
  cuts=sorted({l,h,*[c for c in (2*a,a+b,2*b,1-2*a,1-a-b,1-2*b) if l<c<h]})
  for x,y in zip(cuts,cuts[1:]):
   f0=F(2,x,a,b)*F(2,1-x,a,b);fm=F(2,(x+y)/2,a,b)*F(2,1-(x+y)/2,a,b);f1=F(2,y,a,b)*F(2,1-y,a,b)
   total+=(y-x)*(f0+4*fm+f1)/6
 return total
V=F(4,Q(1),a,b);B=integral_F2p(a,b);w=sum(h-l for l,h in bands);delta=Q(27,2000)
ilo=max(2*a+2*delta,1-2*b+2*delta);ihi=min(2*b-2*delta,1-2*a-2*delta)
P=w*w*(ihi-ilo)/2;T=w**3/2
D=6*t*(V-3*B+3*P-T)
print('V B P T',V,B,P,T)
print('prime debit',D,float(D),'remaining',float(1-D))
# also older k4 upper prime uplift with same exact improved volume
a=Q(12,100);b=Q(402,1000);t=Q(19,2)
V=F(4,Q(1),a,b);B=integral_F2p(a,b);ilo=max(2*a+2*delta,1-2*b+2*delta);ihi=min(2*b-2*delta,1-2*a-2*delta)
P=w*w*(ihi-ilo)/2;T=w**3/2
D=6*t*(V-3*B+3*P-T)
assert D==Q(2314506489,4000000000)
print('upper uplift (two strips)',D,float(D),'prime',float(1+D))
