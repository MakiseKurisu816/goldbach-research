"""Exact joint pair-shape certificate at b=.699780."""
from fractions import Fraction as F
from collections import Counter
from functools import lru_cache
from math import prod,comb,ceil,factorial
from itertools import combinations_with_replacement as cr
from pathlib import Path
import runpy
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
def active(b):
 W=wt(b);num=[pf(b,*k) for k in pes]
 m=sum(dd*nn for dd,nn in zip(ds[:2],num[:2]));d=sum(dd*nn for dd,nn in zip(ds[2:],num[2:]))
 h1=min(1,max(F(0),F(marked-W,m))) if m else F(0)
 h2=min(1,max(F(0),F(-W-max(0,m-marked),d))) if d else F(0)
 return [1-(h1 if j0<2 else h2) if nn else 0 for j0,nn in enumerate(num)]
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
def boxes(u,lo,hi,kmax=7):
 rows=[]
 for k in range(3,kmax+1):
  for c in remain(k,lo,hi):
   b=tuple(sorted(c+pes[u]));factor=active(b)[u]
   if factor>0:rows.append((c,factor))
 return rows

def minceil(x,y):return (x+y-1)//y
@lru_cache(None)
def spline(c,h=5000):
 k=len(c);n=2*k-1
 hh=1149*1600000
 assert hh%h==0 and all((e*hh).denominator==1 for e in edges)
 step=hh//h
 bs=[(int(edges[i]*hh),int(edges[i+1]*hh)) for i in c]
 aa=sum(x for x,y in bs);bb=sum(y for x,y in bs)
 lo=max(int(F('.574')*h),aa//step);hi=min(ceil(F('.651')*h),minceil(bb,step))
 if lo>=hi:return lo,[]
 den0=factorial(n)*prod(l*r for l,r in bs)*prod(factorial(m) for m in Counter(c).values())
 pp=[(0,1,[1])]
 for x,y in bs:
  pp=[(p+l,v*sgn,[r*a1-b1 for a1,b1 in zip(poly+[0],[0]+poly)]) for p,v,poly in pp for l,r,sgn in ((x,y,1),(y,x,-1))]
 bk={}
 for knot,sgn,P1 in pp:
  if knot>=hi*step:continue
  coeff=bk.setdefault(knot,[0]*(n+1))
  for i,z in enumerate(P1):
   d=i+k-1;val=sgn*z*(factorial(n)//factorial(d))
   for j0 in range(d+1):coeff[j0]+=val*comb(d,j0)*(-knot)**(d-j0)
 knots=sorted(bk)
 cuts=sorted(set([i*step for i in range(lo,hi+1)]+[x for x in knots if x>lo*step]))
 out=[0]*(hi-lo)
 coeff=[0]*(n+1);start=0
 for l,r in zip(cuts,cuts[1:]):
  while start<len(knots) and knots[start]<=l:
   coeff=[a1+b1 for a1,b1 in zip(coeff,bk[knots[start]])];start+=1
  v=coeff.copy()
  for j0 in range(n):
   for i in range(n-1,j0-1,-1):v[i]+=l*v[i+1]
  top=v[0]+sum(max(0,y)*(r-l)**i for i,y in enumerate(v[1:],1))
  ii=l//step-lo
  out[ii]=max(out[ii],minceil(top*hh*10**14,den0))
 return lo,out

def grid(u,h=5000):
 i,jj=pes[u];l=1-edges[i+1]-edges[jj+1];r=1-edges[i]-edges[jj]
 assert F('.574')<=l<r<=F('.651')<8*a
 lo=int(l*h);hi=ceil(r*h)
 led=[0]*(hi-lo)
 for c,f in boxes(u,l,r):
  offset,vol=spline(c,h)
  for i,v in enumerate(vol,offset-lo):
   if 0<=i<hi-lo:
    led[i]+=minceil(v*f.numerator,f.denominator)
 def upper(v,V):
  assert lo<=v*h<=V*h<=hi
  return F(max(led[int(v*h)-lo:ceil(V*h)-lo]),10**14)
 return upper
htabs=[grid(i) for i in range(7)]

def rcells(u,n,hi=None,scale=6,tab=htabs):
 i,jj=pes[u];price=tab[u]
 x0=edges[i];x1=edges[i+1] if hi is None else hi
 y0=edges[jj];y1=edges[jj+1]
 deltax=(x1-x0)/n;deltay=(y1-y0)/(n*scale)
 k1=F(ds[u],den)
 gain=nacts=runs=0
 for il in range(n):
  x=x0+il*deltax;X=x+deltax
  L=min((1+x)/2,F(121,128)-F(3,2)*X,F(105,128)-X,(32-34*X)/39)-F('.000005')
  last=0
  for jl in range(n*scale):
   y=y0+jl*deltay;Y=y+deltay;r=L-X-Y;R=L-x-y
   if r<=max(2*a,Y):break
   assert X+Y<F('.5') and 2*X<L and 2*L<1+x+y and R<3*a
   ii=ceil(200*r/a)-201;j0=int(200*R/a)-200
   assert 200<=ii<=j0<400
   hd=F(min(tt40['h'][0][ii:j0+1]),1<<80)
   p=(r-2*a)/r
   G=4*(2*(p+p**3/3)+hd)/R
   v=1-X-Y;V=1-x-y
   g=G-F('6.66983267')*price(v,V)
   if g>0:
    gain+=int(k1*g*deltax*deltay/(X*Y*18)*10**17)
    nacts+=1;runs+=1-last;last=1
   else:last=0
 print(pes[u],n,nacts,runs,gain)
 return gain,k1*runs
def rows7(mesh):
 rr=[rcells(i,n,F('.27')if i<2 else None) for i,n in enumerate(mesh)]
 return sum(z for z,q in rr),sum(q for z,q in rr)
g,f=rows7([100,30,60,60,45,30,20])
assert (g,f)==(92960829530992,F(574513,2464))
assert F('739.3')+F(2803511,110880)+f==F(5531509,5544)<1000
def lu(r):
 z=(r-1)/(r+1)
 return 2*(z+z**3/(3*(1-z*z)))
base=F('.000292074')+F(11451514904176687,16632000000000000000)+F(16698202431224093,71280000000000000000)-F(2803511,110880)*F('3e-7')/18
net=base+F(g,10**17)-f*F('3e-7')/18-4*lu(F('.7')/F('.69978'))/F('.5881')
assert net*10**16//1==21894702819
print("b=.699780, directed margin floor",net*10**16//1,"/10^16")

# A restricted upper limit on this family of positive direct tilts.
K=F('6.66983267')
J=5000;U=10**15
def ll(r):
 z=(r-1)/(r+1)
 assert 0<=z<1
 return 2*sum(z**i/i for i in (1,3,5,7,9,11))
Ap=[U]*(5*J+1);Am=[0]*(5*J+1)
best=[0]*(5*J+1)
for k in range(2*J,5*J):
 Am[k+1]=Am[k]+minceil(Ap[k+1-J],k-J)
 if k>=3*J:Ap[k+1]=Ap[k]+minceil(Am[k+1-J],k-J)
 hmax=max(F(row[k*200//J-200],1<<80) for row in tt40['h'])
 best[k+1]=max(best[k],ceil(4*(F(Am[k+1],U)+hmax)*J*U/(a*k)))
s7=[(i,j0,marked*((i==15)+(j0==15))-wt((j0,i,24))) for i in range(16) for j0 in range(i+1) if marked*((i==15)+(j0==15))>wt((j0,i,24))]
assert sorted(s7)==sorted((i,j0,d) for (i,j0),d in zip(pes,ds))
assert min(wt(tuple(sorted((i,j0,r,s,24)))) for i in range(16) for j0 in range(i+1) if edges[i]+edges[j0]<=F('.25')for r in range(3)for s in range(7,12))>=0
bonus=ll(edges[3]/a)*ll(edges[12]/edges[7])
slacks=[]
assert 1-2*a<F('.826') and 1-2*edges[16]>=F('.411')
for i in range(4110,8260):
 l=F(i,10000);h=l+F(1,10000)
 r=h-1+F(233,384)
 if r<=2*a:continue
 assert r<5*a
 fees=K/h*(1+ll(max(F(1),(l-edges[16])/edges[16]))+bonus*(l>=F('.75')))
 slacks.append((fees-F(best[ceil(r*J/a)],U),i))
assert min(slacks)[0]>F('.07019')

def mandate(u,h=1000,k=4):
 i,jj=pes[u];l=1-edges[i+1]-edges[jj+1];r=1-edges[i]-edges[jj]
 lo=int(l*h);hi=ceil(r*h)
 HH=1149*1600000;assert HH%h==0
 step=HH//h
 led=[0]*(hi-lo)
 for c in remain(k,l,r):
  b=tuple(sorted(c+pes[u]))
  if wt(b)<b.count(15)*marked:continue
  denom=factorial(k-1)*prod(factorial(m) for m in Counter(c).values())
  pp=[(0,1)]
  for t in c:
   pp=[(p+int(edges[t]*HH),s)for p,s in pp]+[(p+int(edges[t+1]*HH),-s)for p,s in pp]
  vals=[sum(s*max(0,jj*step-p)**(k-1) for p,s in pp)for jj in range(lo,hi+1)]
  assert min(vals)>=0
  for jj,(x,y) in enumerate(zip(vals,vals[1:])):
   led[jj]+=min(x,y)*(k*h)**k*U//(denom*HH**(k-1)*(jj+lo+1)**k)
 return lo,led
md6=[mandate(u)for u in range(7)]
def ceiling(u,n=300):
 i,j0=pes[u]
 t=edges[i];w=edges[j0]
 assert t+w+2*a>F(1,2)
 assert 2*t+w>(1+w)/2
 assert F(105,128)-t-w<F(1,2)
 HH=1149*1600000*n
 X,Y=int(t*HH),int(w*HH)
 dx,dy=int((edges[i+1]-t)*HH/n),int((edges[j0+1]-w)*HH/n)
 price=int(K*min(md6[u][1]))
 ag=0
 for x in range(X,X+dx*n,dx):
  top=min((HH-x)//2+1, minceil(121*HH-320*x,128), minceil(105*HH-256*x,128), minceil(32*HH-73*x,39))
  for y in range(Y,Y+dy*n,dy):
   r=top-y
   if r<=y or r*1149<=200*HH:break
   G=best[minceil(r*J*1149,100*HH)]
   ag+=minceil(max(0,G-price)*ds[u]*dx*dy,den*18*x*y)
 return ag
caps=[ceiling(u)for u in range(7)]
assert caps==[1152723377873,25151879297,49443738558,129758523724,61844389825,1149943939,0]
assert sum(caps)==1420071853216
assert F(sum(caps),U)+base-4*ll(F('.7')/F('.6997'))/F('.5881')<F('-.00028107139')
assert F(sum(caps),U)+base-4*ll(F('.7')/F('.699728'))/F('.5881')<F('-.00000889')
print("restricted ceiling",sum(caps),"/10^15")
