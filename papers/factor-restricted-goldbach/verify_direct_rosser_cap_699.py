"""
Rational cap for repriced direct full-support Rosser weights; see checkpoint 44.
Usage: python verify_direct_rosser_cap_699.py /path/to/sieve-170.zip
Put verify_repriced_699900.py alongside this script. Requires NumPy and SciPy;
the optimizer proposes a dual and Fraction verifies it after rounding.
"""
import sys, io, hashlib, json, zipfile, contextlib, runpy
from pathlib import Path
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog

blob=open(sys.argv[1],"rb").read()
assert len(sys.argv)==2
assert hashlib.sha256(blob).hexdigest()=="e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25"
Z=zipfile.ZipFile(io.BytesIO(blob))
def read(s): return Z.read("work/below170/"+s).decode()
def j(s): return json.loads(read(s+".json"))
W="weights/"; seed=j(W+"advance-actual-seed")
P={tuple(k):F(v) for k,x,v in seed["weights"]}
for row in j(W+"proof-1700")["rows"]: P[(1,*row["marks"])]=F(row["after"])
for k,v in j("lower/high-singles").items(): P[(-1,int(k[1:]))]=F(v,10**16)
idx={k[1:]:(i,k[0]) for i,k in enumerate(P)}
assert len(P)==len(idx)==198
Q=10**32; K=6633834718896
def tab(s):
 d=j(s); z=int(d["denominator"]); assert Q%z==0
 return {k:int(n)*(Q//z) for k,n in d["sums"].items()}
D=tab(W+"rank3-extended-665783423")|tab(W+"rankhigher-665783423")
D1=tab("noweil-rank3-8000")|tab("noweil-rank4-macro")
V=tab("defect/fifth-outer-merged")|tab("defect/fifth-outer-higher")
S=tab("advance-fifth-complement-8000-joint-singleton")
T=tab("advance-triangle-16000-single")
E=tab(W+seed["external"][:-5])
H=j("advance-angle-hist-16000")["sums"]
L=j("advance-mass-all-0-16")["sums"]
J=j("advance-micro-all-J")["sums"]
R=j("advance-extra-mass-all-17-35")
with contextlib.redirect_stdout(sys.stderr):
 replay=runpy.run_path(str(Path(__file__).with_name("verify_repriced_699900.py")))
assert hashlib.sha256(repr(replay["output"]).encode()).hexdigest()=="0de27dba232f1c87ac47914deefb980409f10147b1642cd041e11c8859e154b8"
vec=[193476319736389,210790771570103,1125180218626708,580501016819534,642606536566514,782732586561613,373852756553856,1862307339516878]
for i,v in enumerate(vec,8):P[(-1,i)]=max(P[(-1,i)],-F(v,10**15))
for jj,i,v in replay["output"]:P[(1,jj,i)]=max(P[(1,jj,i)],F(v,10**15))
newfee=[455410520697307,27173296877412,27233678225944,27297276191395,27364160729288,27434420764778,27509890948229,27591217883851,27671971704002,27752781825150,27834151494090,27916040658954,27998099808901,28080165694783,28162182611268,28311384473266,28526581272601,28743218228118,28962094091844,29183641797032]
# Independently replay the directed endpoint integrals used for fee repricing.
def prefix_replay(J=1000000, mesh=6400000):
 from array import array
 RR,AL,edgeI,t40,tiers=(replay[k] for k in ("RR","AL","edgeI","t40","tiers"))
 divup=lambda a,b:-(-a//b)
 unit=10**15
 A=array("q",[unit])*(5*J+1); B=array("q",[0])*(5*J+1)
 for k in range(2*J,5*J):
  B[k+1]=B[k]+divup(A[k+1-J],k-J)
  if k>=3*J:A[k+1]=A[k]+divup(B[k+1-J],k-J)
 tbl=[[v*unit//(1<<80) for v in row] for row in t40["H"]]
 tierints=[(x.numerator,x.denominator) for x in tiers]
 def integral(a,b):
  total=0
  for l in range(a,b,RR//mesh):
   r=min(l+RR//mesh,b)
   L=max(RR//2,min((RR+l)//2,(121*RR-192*r)//128,(105*RR-128*r)//128,(32*RR-34*r)//39,105*RR//64-4*r))
   lo=L-r; hi=L-l
   assert 2*AL<lo and hi<5*AL and 2*L<=RR+l
   i=divup(200*(lo-AL),AL)-1; j0=200*(hi-AL)//AL
   k=5
   while k and (RR-r)*tierints[k][1]*10**7<hi*(tierints[k][0]*10**7+tierints[k][1]):k-=1
   gain=min(tbl[k][i:j0+1]);x=A[divup(J*hi,AL)]-gain
   total+=divup(2*x*RR*(r-l)*(l+r),lo*l*r)
  return F(total,unit)
 assert [integral(a,b)*unit for a,b in zip(edgeI[8:16],edgeI[9:17])]==vec
 pts=[edgeI[15]]+R["endpoints"]
 old=[F(45558926865371,10**14)]+list(map(F,R["fees"]))
 pref=[F(0)]
 for i in range(1,len(pts)):
  pref.append(min([pref[-1]+old[i-1]]+[pref[j]+integral(pts[j],pts[i]) for j in range(i)]))
 assert [(b-a)*unit for a,b in zip(pref,pref[1:])]==newfee
prefix_replay()
p=list(P.values())+[-F(v,10**15) for v in newfee]
edges=list(map(F,'100/1149 .105 .1195 .1345 .14275 .15175 .16675 .18375 25/128 .19825 .2015 .21975 .22975 .24125 .25575 .26275 .2945 .315 .33 .345 .36 .375 .39 .4 .41175 1'.split()))
def intervals(t):
 out=[]
 for m in (5,7,11,13,19):
  v=t/m;j=-(-(F(105,128)-t)//v)-1
  if j*v>=2*t-1:continue
  arr=[(i*v,1-t-(m-1-i-j)*v) for i in range(m-j)]
  out.append(arr+[(1-h,1-l) for l,h in arr])
 return out
def possible(bounds,M):
 lo=tuple(x for x,y in bounds);hi=tuple(y for x,y in bounds);a=sum(lo);b=sum(hi)
 if a>1 or b<1:return False
 B=tuple((max(x,1-b+y),min(y,1-a+x)) for x,y in bounds)
 if not M:return True
 for k,f in enumerate(M):
  cands=[(i,max(x,c),min(y,d)) for i,(x,y) in enumerate(B) for c,d in f if max(x,c)<=min(y,d)]
  if not cands:return False
  if any((x,y)==B[i] for i,x,y in cands):continue
  return any(possible(B[:i]+((x,y),)+B[i+1:],M[k+1:]) for i,x,y in cands)
 return True
ts=[F(4*10**12,K),F('.604'),F('.605'),F('.606'),F(233,384)]
levels=[(intervals(t),4/t-4/y) for t,y in zip(ts,ts[1:])]
def refund(b,m):
 x=tuple((edges[i],edges[i+1]) for i in b)
 y=sum((v for cond,v in levels if len(b)>3 or possible(x,cond)),F(0))*m*10**17
 return -(-y.numerator//y.denominator)
par=(0,0,0,1,1,2,2,3,4,5,6,7,8,9,10,11)
base=[]; marked=[]
for line,(m,_) in zip(read(W+"extended/mass.txt").splitlines(),j(W+"extended/problem")["cells"],strict=True):
 n,*b,_,_=map(int,line.split()); k=",".join(map(str,b)); a=b.count(15)
 c=Counter(); t=[x for x in b if x<16]
 for d in range(1,5): c.update(combinations(t,d))
 c.update(combinations([100+par[x] for x in t],2))
 c.update((x,) for x in b if 16<=x<24)
 if 0 in b: c[(2001,)]=-1
 A={idx[r][0]:idx[r][1]*h for r,h in c.items() if r in idx}
 d=max(D.get(k,0),D1.get(k,0)); f=V.get(k,0)
 s=max(d+f if n==3 else max(d,f),S.get(k,0),T.get(k,0))
 h=sum(max(0,K-v*10**5)*x*10**7 for v,_,x in H.get(k,[]) if v)
 u=K*m*10**5-max(0,s-(6657834230000-K)*m*10**5,h,E.get(k,0))
 u-=refund(b,m)
 B=[K*x for x in [max(int(J.get(k,0)),sum(L.get(k,[])))]+R["sums"].get(k,[0]*19)]
 assert u>0 and len(B)==20
 M=sum(B)
 if u>M: base.append((u-M,A))
 for i,x in enumerate(B,198):
  if not x: continue
  y=min(x,x*u//M); p[i]+=F(a*(x-y),Q)
  marked.append((y,A|{i:-a}))
rows=[(w,A) for w,A in base+marked if w>10**19]
data=[]; col=[]; off=[0]
for w,A in rows:
 for k in sorted(A): data.append(A[k]); col.append(k)
 off.append(len(col))
G=csr_matrix((data,col,off),shape=(len(rows),218))
r=linprog(-np.ones(len(rows)),A_ub=-G.T,b_ub=-np.array(list(map(float,p)))-1e-8,
 bounds=[(0,w/Q) for w,A in rows],method="highs-ds",
 options={"dual_feasibility_tolerance":1e-9,"primal_feasibility_tolerance":1e-9})
assert r.success
Z0=10**14; val=0; cnt=0; col=[0]*218
for (w,A),x in zip(rows,r.x,strict=True):
 y=max(0,min(round(float(x)*Z0),w*Z0//Q))
 assert 0<=y*Q<=w*Z0
 val+=y; cnt+=int(y>0)
 for k,n in A.items(): col[k]+=n*y
slack=min(F(n,Z0)-v for n,v in zip(col,p,strict=True))
cap=F(seed["rough"])-F(val,Z0)
i=idx[(23,)][0]
assert slack>=0 and cap<F(237494,10**5)
zz=F(301,1699)
goal=F(6633776680679,10**12)*sum(2*zz**k/k for k in range(1,21,2))
assert goal-cap>F(6462,10**7)
assert F(col[i],Z0)-p[i]>F(1,2)
print(cnt,val,slack,cap,F(col[i],Z0)-p[i],sep="\n")
