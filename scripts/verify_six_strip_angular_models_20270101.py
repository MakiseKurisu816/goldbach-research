# Six-strip companion exact angular-model certificate. NumPy integer arrays.

import numpy as np
def verify(D,a,b,t):
 assert D%10000==0
 a=a*D//1000;b=b*D//1000
 bands=[(l*D//10000,h*D//10000) for l,h in [(4560,4665),(4670,4749),(4865,4980),(5020,5135),(5251,5330),(5335,5440)]]
 def U(ul,uh,vl,vh,wl,wh):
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
 maxr=0;where=None;count=0
 for i in range(80*D//1000,D//3+1):
  js=np.arange(i,(D-i)//2+1,dtype=np.int64)
  is_=np.full(len(js),i,dtype=np.int64)
  zl=D-is_-js-2;zh=zl+2
  sums=U(is_,is_+1,js,js+1,zl,zh)+U(js,js+1,is_,is_+1,zl,zh)+U(zl,zh,is_,is_+1,js,js+1)
  v=(is_+1)*(js+1)*zh*sums
  ii=np.argmax(v);m=int(v[ii]);count+=len(js)
  if m>maxr:maxr=m;where=(i,int(js[ii]))
 assert maxr==66460687871886 and 150*maxr<D**4
 print('D',D,'a,b',a,b,'count',count,'maxnum',maxr,'where',where,'tmax',D**4/(12*maxr),'ratio at t',t*12*maxr/D**4)
verify(10000,129,396,12.5)


import numpy as np
def vol(D,a,b):
 a=a*D//1000;b=b*D//1000
 B0=[(4560,4665),(4670,4749),(4865,4980),(5020,5135),(5251,5330),(5335,5440)]
 # enlarge forbidden set to integer boundaries; D multiple 10000 preferred.
 B=[(l*D//10000,(h*D+9999)//10000) for l,h in B0]
 lo0=max(2*a,D-2*b);hi0=min(2*b,D-2*a)
 y=np.arange(lo0,hi0,dtype=np.int64)
 for l,h in B:y=y[(y+1<=l)|(y>=h)]
 total=0
 for i in y:
  j=y
  lo=np.maximum.reduce([D+2*a-i-j,D+i+1-j-2*b,D+j+1-i-2*b,2*a-D+i+j+2])
  hi=np.minimum.reduce([D+2*b-i-j-2,D+i-j-1-2*a,D+j-i-1-2*a,2*b-D+i+j])
  val=np.maximum(0,hi-lo)
  for l,h in B:val-=np.maximum(0,np.minimum(hi,h)-np.maximum(lo,l))
  assert np.all(val>=0)
  total+=int(np.sum(val))
 print(D,a,b,total, 'Vlower',total/(2*D**3),'factor',3*total/D**3)
 return total
assert vol(10000,129,396)==8525745104
assert vol(10000,129,402)==9199356864

from math import comb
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
for a,b in [(129,402)]:
 m=0
 for i in range(a,500):
  j=999-i
  z=2*int(i>=a and i+1<=b)*bern(3,j,a,b)+3*bern(2,i,a,b)*bern(2,j,a,b)
  m=max(m,(i+1)*(j+1)*z)
 assert m==44192709000 and 106*m*2<10*10**12 and 106*24<10*256
 print(a,b,'maxratio raw',m,'max t',min(10**12/(2*m),256/24))

from fractions import Fraction as Q
low=Q(25,2)*3*Q(8525745104,10000**3)
up=Q(106,10)*3*Q(9199356864,10000**3)
assert low==Q(3197154414,10**10) and up==Q(2925395482752,10**13)
print('prime mass lower model at most',1-low,float(1-low),'upper model at least',1+up,float(1+up))
