"""Conditional multiplicity certificate for b=.6997738, fixed price 4/.5881.

Run python3 verify_eligible_6997738.py /path/to/sieve-170.zip
with the unchanged verify_reweighted_699970.py beside this file.
No ordinary HB4 tail, varying-level merged row or extra strip credit.
All decision arithmetic is integer or rational; float only formats output.
"""
import sys, runpy
from fractions import Fraction as F
from collections import Counter
from functools import lru_cache
from math import prod,comb,ceil,factorial
from itertools import combinations_with_replacement as cr
from pathlib import Path
old=runpy.run_path(str(Path(__file__).with_name('verify_reweighted_699970.py')))
wt,den,marks=old['wt'],old['den'],old['marks']
tt40=old['j']('defect-ordered-k6633834718896/tables')
edges=list(map(F,'100/1149 .105 .1195 .1345 .14275 .15175 .16675 .18375 25/128 .19825 .2015 .21975 .22975 .24125 .25575 .26275 .2945 .315 .33 .345 .36 .375 .39 .4 .41175 1'.split()))
a=edges[0]
def pf(b,i,j):return b.count(i)*b.count(j)
pes=[(15,0),(15,1),(11,7),(13,4),(14,2),(10,9),(14,3)]
marked=marks[0]
ds=[marked*int(i==15)-wt((j0,i,24)) for i,j0 in pes]
assert ds==[1668600,780900,595650,834300,1644300,53400,405000]
assert max(wt(b)+sum(ds[k]*pf(b,*p) for k,p in enumerate(pes)) for n in (1,2) for b in cr(range(25),n))==18*den
# Fractions chargeable at f=1 in order 0,1,3,2,4,5,6.
# nomarks: no first-family increment can occur outside the band-15 prefix.
def active(b,nomarks=False):
 W=wt(b)
 m=[pf(b,*pr)*dd for pr,dd in zip(pes,ds)]
 p=[F(0)]*7
 v=max(1,b.count(15))
 w=max(v*W,W)-v*marked
 for i in (0,1):
  if m[i]:p[i]=min(F(1),max(F(0),F(w+m[i],m[i])))
  w+=m[i]
 w=W if nomarks else max(W,W-v*marked+m[0]+m[1])
 for i in (3,2,4,5,6):
  if m[i]:p[i]=min(F(1),max(F(0),F(w+m[i],m[i])))
  w+=m[i]
 return p
tr=set()
for i,j0 in pes:
 for n in range(1,4):
  for c in cr(range(25),n):
   b=tuple(sorted(c+(i,j0)))
   if sum(edges[k] for k in b)<=1<=sum(edges[k+1] for k in b):tr.add(b)
assert Counter(map(len,tr))=={3:7,4:302,5:2029}
assert all(sum(active(b))==0 for b in tr if len(b)<=4)
assert [sum(active(b)[k]>0 for b in tr) for k in range(7)]==[0,0,10,9,7,10,4]
@lru_cache(None)
def remain(k,lo,hi,start=0):
 if k==0:return [()] if lo<=0<=hi else []
 out=[]
 for i in range(start,len(edges)-1):
  if k*edges[i]>hi:break
  if edges[i+1]+k-1<lo:continue
  out.extend((i,)+s for s in remain(k-1,lo-edges[i+1],hi-edges[i],i))
 return out
@lru_cache(None)
def boxes(u,lo,hi,bw,kmax=7):
 rows=[]
 for k in range(3,kmax+1):
  for c in remain(k,lo,hi):
   b=tuple(sorted(c+pes[u]));factor=active(b)[u]-F(20-bw,20)
   if factor<=0:continue
   if u>=2 and c.count(15)==1:
    # Separate the unselected part of a unique residual band 15.
    phi=active(b,True)[u]-F(20-bw,20)
    if phi<factor:
     z=int(F('.27008')*HH);ld=int(edges[15]*HH);ud=int(edges[16]*HH)
     d=tuple(k1 for k1 in c if k1!=15)
     rows.append((d+((ld,z),),factor))
     if phi>0:rows.append((d+((z,ud),),phi))
     continue
   rows.append((c,factor))
 return rows

def minceil(x,y):return (x+y-1)//y
from math import lcm
def mul(A,B):
 z=[0]*(len(A)+len(B)-1)
 for i,x in enumerate(A):
  for j,y in enumerate(B):z[i+j]+=x*y
 return z
HH=1149*1600000
assert all((HH*x).denominator==1 for x in edges+[F('.27008')])
@lru_cache(None)
def tower(i,d):
 l,r=i if isinstance(i,tuple) else [int(HH*t) for t in edges[i:i+2]]
 assert (l+r)%2==0
 m=(l+r)//2
 nodes=[l,r]+[m]*(d-1)
 assert d in (1,3)
 p=[1]
 for v in nodes:p=mul(p,[v,-1])
 D=p[0];P=[-z for z in p[1:]]
 # d=3 gives the upper cubic. d=1 gives a nonnegative lower tangent.
 if d==1:D=m*m;P=[2*m,-1]
 def coef(a):
  return [factorial(j)*sum(v*comb(i,j)*a**(i-j) for i,v in enumerate(P) if i>=j) for j in range(d+1)]
 return D,[(l,coef(l)),(r,[-v for v in coef(r)])]
@lru_cache(None)
def germ(c,d):
 if not c:return (1,[(0,[1])])
 A,pp=germ(c[:-1],d);B,t=tower(c[-1],d)
 return A*B,[(u+v,mul(p,q)) for u,p in pp for v,q in t]

# One larger label, j+1 smaller labels in the full word. Of the j
# other small labels, r exceed the common cap and cannot be selected.
# The per-incidence suppression rises from sigma to sigma*(1+j)/(1+j-r).
def savings(u,lo,hi,bw,wall):
 t=pes[u][1];left=int(HH*edges[t]);right=int(HH*edges[t+1])
 assert left<wall<right
 for c,f in boxes(u,lo,hi,bw):
  j=c.count(t)
  if not j or pes[u][0] in c or f==F(bw,20):continue
  sigma=F(bw,20)-f
  for r in range(1,j+1):
   k=tuple(v for v in c if v!=t)+((left,wall),)*(j-r)+((wall,right),)*r
   h1=min(f,sigma*r/(1+j-r))
   yield k,h1

def plot(u,h,d,bw,wall=None):
 assert (wall is None)==(d==3)
 i,jj=pes[u]
 l=1-edges[i+1]-edges[jj+1]
 r=1-edges[i]-edges[jj]
 lo=int(l*h);hi=ceil(r*h)
 assert HH%h==0
 step=HH//h
 lines=[];D=1;n=0
 for c,f in (savings(u,l,r,bw,wall) if wall else boxes(u,l,r,bw)):
  k=len(c);n=max(n,k*(d+1)-1)
  A,pp=germ(c,d)
  df=A*prod(factorial(m) for m in Counter(c).values())*f.denominator
  D=lcm(D,df);lines.append((k,f.numerator,df,pp))
 D*=factorial(n)
 kn={}
 for k,b,df,pp in lines:
  base=D//df*b
  for knot,P in pp:
   if knot>=hi*step:continue
   row=kn.setdefault(knot,[0]*(n+1))
   for i,x in enumerate(P):
    j=i+k-1;row[j]+=x*(base//factorial(j))
 # v is global polynomial in the displacement relative to current knot.
 cuts=sorted(set(kn)|set(range(lo*step,(hi+1)*step,step)))
 v=[0]*(n+1);led=[10**50 if wall else 0]*(hi-lo)
 for x,y in zip(cuts,cuts[1:]):
  if x in kn:v=[a1+b1 for a1,b1 in zip(v,kn[x])]
  if x>=lo*step:
   top=v[0]+sum(max(0,b)*(y-x)**j for j,b in enumerate(v[1:],1))
   ii=x//step-lo
   if not wall:led[ii]=max(led[ii],minceil(top*HH*10**14,D))
   else:
    bottom=v[0]+sum(min(0,b)*(y-x)**j for j,b in enumerate(v[1:],1))
    led[ii]=min(led[ii],max(0,bottom*HH*10**14//D))
  for j in range(n):
   for i in range(n-1,j-1,-1):v[i]+=(y-x)*v[i+1]
 if wall:assert max(led)<10**50
 return [0]*lo+led
M=10**14
tiers=[F(v)+F('1e-7') for v in tt40['floors']]
def score(u,sub,h=10000):
 return {v:plot(u,h,3,v) for v in sub}
def calc(u,n,scale,tabs,h=10000,scale2=4000):
 i,j=pes[u]
 x0=edges[i];x1=F('.27008') if i==15 else edges[i+1]

 y0=edges[j];y1=edges[j+1]
 Q=lcm(HH,100000)*n*scale
 dx=int(Q*(x1-x0)/n);dy=int(Q*(y1-y0)/(n*scale))
 assert F(dx*n,Q)==x1-x0 and F(dy*n*scale,Q)==y1-y0
 alpha=int(Q*a)
 corr={};prev=None
 total=acts=units=0
 for ii in range(n):
  x=int(x0*Q)+ii*dx;X=x+dx
  L=min((Q+x)//2,(121*Q-192*X)//128,105*Q//128-X,(32*Q-34*X)//39)-Q//200000
  # All selected cells obey Y < min(L-X-2*alpha,(L-X)/2).
  q=min(2*(L-X-2*alpha),L-X)
  cut=minceil(q*scale2,2*Q)*HH//scale2
  if cut<int(HH*y1) and cut!=prev and cut>int(HH*y0):
   assert 2*Q*cut>=q*HH
   prev=cut
   corr={f:plot(u,h,1,f,cut) for f in tabs}
  benefits={0:0, **dict.fromkeys(tabs,0)};starts={f:f for f in benefits};sizes={f:0 for f in benefits}
  for jj in range(n*scale):
   y=int(y0*Q)+jj*dy;Y=y+dy;r=L-X-Y;R=L-x-y
   if r<=max(2*alpha,Y):break
   if corr:assert Y*HH < Q*prev
   assert 2*(X+Y)<Q and 2*X<L and 2*L<Q+x+y and R<3*alpha

   k=minceil(200*r,alpha)-201;kk=200*R//alpha-200
   assert 200<=k<=kk<400
   t=max(j for j,v in enumerate(tiers) if (Q-X-Y)*v.denominator>R*v.numerator)
   H=M*min(tt40['h'][t][k:kk+1])//(1<<80)

   assert 0<=H<=M//20
   def ramp(s):
    z=s-2*alpha;term=M*z//s;lo=0
    for j in range(1,10,2):
     lo+=2*term//j;term=term*z*z//(s*s)
    return 4*Q*(lo+H)//s
   G=ramp(r)
   extra=max(0,ramp(R)-G)
   a1=(Q-X-Y)*h//Q;a2=minceil((Q-x-y)*h,Q)
   gains={0:0}
   for f,tab in tabs.items():
    assert a1<a2<=len(tab)
    # Upper bound the new angular charge; not a physical lower count.
    price=max(tab[a1:a2])-(min(corr[f][a1:a2]) if corr else 0)
    assert price>=0
    delta=f*5000000*G-666983267*price
    d0=10**5*den*18
    gains[f]=(delta*ds[u]*dx*dy//(d0*(X*Y if delta>=0 else x*y))
               +f*2500000*extra*ds[u]*dx*dy//(d0*X*Y))
   # Nonincreasing coefficients in y; only the initial one is billed.
   current=None
   for f in reversed(gains):
    value=(benefits[f],-starts[f],sizes[f])
    if current is None or current<value:current=value
    benefits[f]=current[0]+gains[f];starts[f]=-current[1];sizes[f]=current[2]+int(f>0)
  val,fee,qty=max((v,-starts[f],sizes[f]) for f,v in benefits.items())
  total+=val;units-=fee;acts+=qty
 fee=F(units*ds[u],20*den)
 print(u,n,acts,units,total,round(float(fee),3),flush=True)
 return total,fee

mesh=[92,40,58,71,50,72,20]
prices=[[3,8,11,13,16,18,19,20],[6,8,14,20],[20],[5,8,9,15,20],[3,4,10,14,15,18,20],[20],[20]]
h=40000
out=[]
for u,n in enumerate(mesh):
 tabs=score(u,prices[u],h)
 out.append(calc(u,n,48,tabs,h))


g=sum(x for x,y in out)
f=sum(y for x,y in out)

print(g,f)
assert (g,f)==(98794975698734,F(1079803,4620))
assert F('739.3')+F(2803511,110880)+f<1000
assert old['net']-old['eta']-old['loss0']>F('.000292074')
def lu(r):
 z=(r-1)/(r+1)
 return 2*(z+z**3/(3*(1-z*z)))
base=F('.000292074')+F(11451514904176687,16632000000000000000)+F(16698202431224093,71280000000000000000)-F(2803511,110880)*F('3e-7')/18
amount=base+F(g,10**17)-f*F('3e-7')/18

for b,expected in [('.699774',22038830287),('.6997738',2599510359),('.6997737',-7120151689)]:
 floor=(amount-4*lu(F('.7')/F(b))/F('.5881'))*10**16//1
 assert floor==expected
 print('b='+b+', margin floor',floor,'/10^16')
