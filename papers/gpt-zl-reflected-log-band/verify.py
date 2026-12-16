from math import gcd
from fractions import Fraction as F
def dot(a,x):
 return sum(i*j for i,j in zip(a,x))
def prim(x):
 g=gcd(*x)
 return tuple(i//g for i in x) if g else x
def rank(v):
 rows={}
 for x in v:
  for i,y in rows.items():
   if x[i]:x=prim(tuple(y[i]*a-x[i]*b for a,b in zip(x,y)))
  if any(x):
   rows[next(i for i,a in enumerate(x) if a)]=x
 return len(rows)
def start(k):
 V=[]
 for i in range(k):V.append(prim((16*(k-i),)*i+(125-16*i,)*(k-i)))
 E=[tuple(-1*(j==i)+1*(j==i+1) for j in range(k)) for i in range(k-1)]+[tuple(125*(i==0)-16 for i in range(k))]
 return V,E
def candidates(k):
 geometry={
  "TT": ((-1,2,0),(3,-5,0),(1,-2,1),(1,-1,-1),(2,-3,-1),(5,-6,-6)),
  "OS": ((-1,2,2),(0,1,-1),(1,2,-6),(2,-5,0)),
  "TS": ((-1,2,0),(3,-5,0),(3,-6,2),(1,-1,-1),(2,-2,-3),(7,-10,-4),(-1,0,4)),
  "TP": ((-16,32,-7),(3,-5,0),(3,-6,2),(1,-1,-1),(3,-2,-6),(7,-10,-4),(-1,0,4)),
  "BC": ((-48,100,0),)}
 TT={4:[("03",0),("12",1),("012",0),("012",1)],
     5:[("24",2),("013",0),("014",0),("014",1),("123",1),("0123",0),("0123",3)],
     6:[("135",3),("234",2),("0123",0),("0123",3)],
     7:[("0123",3)]}
 import itertools
 C=[("TT",h,x) for h,x in TT[k]+([("013",1)] if k==5 else [])]
 if k==4:C+= [("OS","3",1),("TS","12",1),("TP","12",1),("BC","3",3)]
 return [[prim(tuple(c+d*(str(i) in h)+e*(i==x) for i in range(k)))
   for c,d,e in geometry[name]] for name,h,x in C]
def cut(V,E,h):
 r=[dot(h,x) for x in V]
 if max(r)<=0:return V,E
 A=[x for x,y in zip(V,r) if y<=0]
 P=[x for x,y in zip(V,r) if y<0]
 Q=[x for x,y in zip(V,r) if y>0]
 ec={x:{g for g in E if dot(g,x)==0} for x in V}
 for x in P:
  for y in Q:
   shared=ec[x]&ec[y]
   if len(shared)>=k-2 and rank(shared)>=k-2:
    a,b=dot(h,y),dot(h,x)
    A.append(prim(tuple(a*i-b*j for i,j in zip(x,y))))
 return sorted(set(A)),E+[h]
def run(V,E,S,dep=0):
 global cnt
 if not V:return
 import itertools
 if rank(V)<={4:1,5:2,6:2,7:2}[k]:return
 if rank(V)<=k-2 and any(all(2*sum(x[j] for j in h)==sum(x) for x in V) for h in itertools.combinations(range(k),2)):
  print('balanced',k,rank(V)-1);return
 if rank(V)<=k-2 and k<=5 and all(100*x[-1]>34*sum(x) for x in V):
  print('long',k,rank(V)-1);return
 cnt+=1
 avail=[]
 pos=[]
 for t in S:
  bad=[]
  w=999
  for e in t:
   R=[dot(e,x) for x in V]
   if max(R)<=0:break
   w=min(w,sum(F(r,sum(x)) for r,x in zip(R,V))/(sum(map(abs,e))+1))
   if min(R)<=0:bad.append(e)
  else:
   if not bad:return
   avail.append(t)
   pos.append((len(bad),-w,len(avail)-1,bad))
 assert pos
 _,_,ix,B=min(pos)
 del avail[ix]
 for e in B:
  if not V:return
  v0,e0=cut(V,E,e)
  run(v0,e0,avail,dep+1)
  V,E=cut(V,E,tuple(-i for i in e))
for k in range(4,8):
 cnt=0
 V,E=start(k);S=candidates(k)
 run(V,E,S)
 print(k,cnt)