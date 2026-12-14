"""Exact post-verification of a dual cap on Guo et al.'s fixed-price relaxation."""
import sys, io, hashlib, json, zipfile
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog

blob=open(sys.argv[1],"rb").read()
reduced=(len(sys.argv)==3 and sys.argv[2]=="--relax-to-6.52")
assert len(sys.argv)==2 or reduced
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
p=list(P.values())+[-F(45558926865371,10**14)]+[-F(x) for x in R["fees"]]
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
 if reduced:
  assert u>=6520000000000*m*10**5
  u=6520000000000*m*10**5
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
assert slack>=0 and cap<F(2414947 if reduced else 2366845,10**6)
assert F(col[i],Z0)-p[i]>F(1,2)
print(cnt,val,slack,cap,F(col[i],Z0)-p[i],sep="\n")
