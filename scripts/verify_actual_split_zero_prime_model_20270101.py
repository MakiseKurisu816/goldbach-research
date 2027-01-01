import numpy as np, math
S=10**9;TS=10**6
def ceil(a,b):return (a+b-1)//b
def fbound(s,a,b,D,idx,upper=True):
 # a,b integers milliangles, D multiple 1000
 ai=a*D//1000;bi=b*D//1000
 idx=int(idx)
 if s==1:return S if (idx+1>=ai and idx<=bi if upper else idx>=ai and idx+1<=bi) else 0
 if idx+1<s*ai or idx>s*bi:return 0
 n=2*idx+1;den=2*D
 num=sum((-1)**k*math.comb(s,k)*max(0,n-2*(s*ai+k*(bi-ai)))**(s-1) for k in range(s+1))
 div=math.factorial(s-1)*den**(s-1)
 # Lipschitz (b-a)^(s-2), dθ=1/(2D)
 lipnum=(b-a)**(s-2);lipden=1000**(s-2)*2*D
 valnum=num*lipden;delta=lipnum*div;vd=div*lipden
 return max(0,ceil(S*(valnum+delta),vd) if upper else S*(valnum-delta)//vd)
def evalratio(params,D,i,j):
 i=np.asarray(i,dtype=np.int64);j=np.asarray(j,dtype=np.int64);zl=D-i-j-2;zh=zl+2
 pu=ceil(S*(i+1),D);pv=ceil(S*(j+1),D);pw=ceil(S*zh,D);p=ceil(ceil(pu*pv,S)*pw,S)
 # exact integer upper F on x/y cells and z interval covering two cells
 un=np.unique(np.concatenate([i,j,zl,zl+1]));index=np.searchsorted(un,i);jnd=np.searchsorted(un,j);znd=np.searchsorted(un,zl);znd2=np.searchsorted(un,zl+1)
 total=np.zeros(len(i),dtype=np.int64)
 for k,a,b,t in params:
  FX={};FY={};FZ={}
  for s in range(1,k-1):
   tab=np.array([fbound(s,a,b,D,v)for v in un],dtype=np.int64)
   FX[s]=tab[index];FY[s]=tab[jnd];FZ[s]=np.maximum(tab[znd],tab[znd2])
  isum=np.zeros(len(i),dtype=np.int64)
  for s in range(1,k-1):
   for u in range(1,k-s):
    v=k-s-u
    if v>=1:isum+=ceil(ceil(ceil(FX[s]*FY[u],S)*FZ[v],S),s*u*v)
  part=ceil(isum*p,S);part=ceil(part*t,TS)*math.factorial(k);total+=part
 return total,p
def initial(D):
 arr=[]
 for i in range(80*D//1000,(D//3)+1):
  j=np.arange(i,(D-i)//2+1,dtype=np.int64)
  # no need z max because rank3 any positive
  arr.append(np.column_stack([np.full(len(j),i),j]))
 a=np.concatenate(arr);return a[:,0],a[:,1]
def check(params,start=1000,limit=10,threshold=S):
 D=start;i,j=initial(D)
 for it in range(limit):
  rr,p=evalratio(params,D,i,j);bad=rr>threshold
  print("check",D,len(i),int(rr.max()),int(bad.sum()),flush=True)
  if not bad.any():return True
  i,j=i[bad],j[bad]
  i=np.concatenate([2*i,2*i,2*i+1,2*i+1]);j=np.concatenate([2*j,2*j+1,2*j,2*j+1]);D*=2
  keep=(i<=j+1)&(j<=D-i-j);i,j=i[keep],j[keep]
 return False
def rank5_bound(params,du=10000):
 # exact directed grid bound all u in [2ar,1], use rational endpoint products
 tot=0
 for k,a,b,t in params:
  if k==5:tot+=ceil(S*t*120,TS*5**5)
  if k==6:
   best=ceil(S*360*(1000-10*a),1000*5**5)
   for r in range(1,5):
    c=2*a*r*du//1000
    for i in range(c,du):
     num=360*(i+1)**r*(du-i)**(5-r)*(i+1-c)*S
     den=du**6*r**r*(5-r)**(5-r)
     best=max(best,ceil(num,den))
   tot+=ceil(best*t,TS)
 return tot
def prime_debit(params):
 from fractions import Fraction
 ans=Fraction(0)
 for k,a,b,t in params:
  vol=sum((-1)**i*math.comb(k,i)*max(0,1000-k*a-i*(b-a))**(k-1)for i in range(k+1))
  ans+=Fraction(t*vol,TS*1000**(k-1))
 return ans
def hole_lower_fast(params,D=10000,batch=200000):
 acc=0;counts=0;bufi=[];bufj=[];bn=0
 def flush():
  nonlocal acc,counts,bn,bufi,bufj
  if not bn:return
  ii=np.concatenate(bufi);jj=np.concatenate(bufj);rr,p=evalratio(params,D,ii,jj);slack=np.maximum(0,S-rr);t=S*slack//(6*p);acc+=int(t.sum());counts+=len(ii);bufi=[];bufj=[];bn=0
 for i in range(812*D//10000,474*D//1000):
  j=np.arange(i+1,min((D-i)//2,474*D//1000)+1,dtype=np.int64);zlo=D-i-j-2;zhi=zlo+2
  ok=(j+1<=zlo)&(zlo>=812*D//10000)&(zhi<=474*D//1000)&(j+1<=474*D//1000)
  def no(a,b,c_hi):return (8000*c_hi<3219*D)|(((a+2*b>=D)|(32*(5*a+2*b)>=57*D))&((b+2*a>=D)|(32*(5*b+2*a)>=57*D)))
  ok&=no(j,zlo,i+1)&no(i,zlo,j+1)&no(i,j,zhi)
  jj=j[ok]
  if len(jj):bufi.append(np.full(len(jj),i,dtype=np.int64));bufj.append(jj);bn+=len(jj)
  if bn>=batch:flush();print("part",D,counts,12*acc/(S*D*D),flush=True)
 flush()
 from fractions import Fraction
 assert counts==797441 and acc==57785865270759
 v=Fraction(12*acc,S*D*D);print("hole",D,counts,acc,float(v),flush=True);return v

p=[[4,170,390,201596],[4,170,400,112127],[4,170,402,584071],[4,180,370,165262],[4,180,380,332924],[4,180,390,220715],[4,190,402,17648],[4,240,350,1836023],[5,120,402,6516261],[5,130,402,939891],[5,140,360,30611],[5,140,370,370916],[5,140,402,252116],[5,150,350,117739],[5,150,360,2015747],[6,82,400,57281],[6,82,402,5348405],[6,85,402,9529551],[6,87,402,6413800],[6,89,402,8035895]]
print('debit exact',prime_debit(p),'rank5',rank5_bound(p))
assert rank5_bound(p)<=S
assert check(p,limit=9)
v=hole_lower_fast(p,10000,batch=400000)
print('total exact',prime_debit(p)+v)
assert prime_debit(p)+v>1
from fractions import Fraction
assert prime_debit(p)+v==Fraction(50001588445340240813,50000000000000000000)