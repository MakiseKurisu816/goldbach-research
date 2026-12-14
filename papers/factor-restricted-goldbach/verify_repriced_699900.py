"""Exact replay of a frozen-policy rational reweighting, plus a thin-strip transfer."""
import sys, io, hashlib, json, zipfile
from fractions import Fraction as F
from collections import Counter
from itertools import combinations, combinations_with_replacement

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
p=list(P.values())+[-F(45558926865371,10**14)]+[-F(x) for x in R["fees"]]
par=(0,0,0,1,1,2,2,3,4,5,6,7,8,9,10,11)
den=1108800
coef=[10829700,15460800,14679900,13440600,13035600,12201300,11367000,10813500,10217850,10032600,9979200,9740550,8591400,7757100,6922800,3609900,7219800,11850900,10963200,11070000,10182300,9401400,6668798,5781098,5000198,810000,6263798,5376098,405000,8591400,7703700,6922800,5683500,5278500,4444200,7757100,6869400,6088500,4849200,3609900,2775600,7203600,6315900,5535000,4295700,3890700,3056400,2222100,1668600,6607950,5720250,4939350,3700050,3295050,2460750,1626450,1072950,477300,6422700,5535000,4754100,3514800,3109800,2275500,1441200,887700,292050,106800,6369300,5481600,4700700,3461400,3056400,2222100,1387800,834300,238650,6130650,5242950,4462050,3222750,2817750,1983450,1149150,4981500,4093800,3312900,2073600,1668600,834300,4147200,3259500,2478600,1239300,3312900,2425200,3609900,8241000,7353300,6465600,7460100,6572400,5684700,5791500,5028700,4122900,6220800,5333100,4462800,4660200,4081800,3393900,3850200,3258600,2829600,405000,5815800,4928100,4192800,4308650,3802350,3287000,3343800,3174000,2383650,0,3208800,2904000,834300,4981500,4370250,3636600,3752450,3246150,2730800,3512550,1894500,405000,2859900,1084500,1566300,4147200,3524250,3080400,3133800,2689950,1376050,2424600,703200,1668600,3599100,3155250,2652600,2759400,1656450,256500,1371600,3202000,2617925,1461300,1568100,680400,180300,3078500,2204600,1037400,1197600,256500,0,3042900,1977675,984000,1090800,203100,2520750,1633050,745350,852150,1371600,483900,1012200,3161902,6112800,0,5518800,4595198,0,4444200,561600,537300]+[1668600]*4+[887700]*16
assert hashlib.sha256(",".join(map(str,coef)).encode()).hexdigest()=="1358cbefd23bcca1e747cb7eed7a097a224d08ee8cc2e9c702cd98fb1eca4655"
assert len(coef)==210 and min(coef)>=0
marks=coef[190:]; cnts=Counter()
for r,n in zip(P,coef[:190]):cnts[r[1:]]+=n*r[0]
assert all(a>=b>=0 for a,b in zip(marks,marks[1:]))
assert sum(coef[:190])+marks[0]<=708*den
budget=F(sum(coef[:190])+cnts[(2001,)]+20*marks[0],den)
assert cnts[(2001,)]<=18*den and budget<=F(7393,10)
orig=Counter()
for key,n0,_ in seed["weights"]:orig[tuple(key[1:])]+=n0*key[0]
def wt(b,cnts=cnts,den=den):
 t=[x for x in b if x<16]
 return 18*den-cnts[(2001,)]*int(0 in b)+sum(cnts[r] for d in range(1,5) for r in combinations(t,d))+sum(cnts[r] for r in combinations([100+par[x] for x in t],2))
assert max(wt(b) for n in (1,2) for b in combinations_with_replacement(range(25),n))==wt((24,24))==18*den
raw=18*F(seed["rough"])+sum(F(n,den)*v for n,v in zip(coef[:190],P.values()))
fee=F(marks[0],den)*F(45558926865371,10**14)+sum(F(n,den)*F(v) for n,v in zip(marks[1:],R["fees"]))
loc=j("advance-micro-local-price")["sums"]
mx=j(W+seed["external"][:-5])["max_used_rate_e9"]
cost=F(0); oldcost=F(0); positive=newpositive=newmass=0; floor=F(1536,233)
for line,(m,_) in zip(read(W+"extended/mass.txt").splitlines(),j(W+"extended/problem")["cells"],strict=True):
 n,*b,_,_=map(int,line.split());k=",".join(map(str,b));a=b.count(15)
 w=max(0,wt(b)); w0=max(0,wt(b,orig,seed["denominator"]))
 positive+=int(w>0)
 if w0==0:
  newpositive+=int(w>0);newmass+=w*m;cost+=w*K*m*10**5;continue
 d=max(D.get(k,0),D1.get(k,0));f=V.get(k,0)
 s=max(d+f if n==3 else max(d,f),S.get(k,0),T.get(k,0))
 h=sum(max(0,K-v*10**5)*x*10**7 for v,_,x in H.get(k,[]) if v)
 d=max(0,s-(6657834230000-K)*m*10**5,h)
 e=E.get(k,0);price=K*m*10**5
 if not a:
  cost+=w*(price-max(d,e));oldcost+=w0*(price-max(d,e));continue
 cap=F(K,10**12);sl=floor
 if k in loc:
  t=F(loc[k][0]);sl=max(sl,min(cap,4/t) if t else cap)
 v=max(int(J.get(k,0)),sum(L.get(k,[])))
 def options(w,marks):
  c=min(w,a*marks[0]);zsum=sum(min(w,a*q)*x for q,x in zip(marks[1:],R["sums"].get(k,[])))
  y=c*v+zsum
  opts=[w*d+10**12*(sl*c*v+floor*zsum),(w-c)*d+K*y]
  if e>d:
   opts.append((w-c)*e+K*y)
   if k in mx:opts.append(w*e+(K-1000*int(mx[k]))*y)
  return opts
 old=options(w0,seed["segment_penalty_numerators"])
 oldcost+=w0*price-max(old)
 cost+=w*price-options(w,marks)[old.index(max(old))]
assert F(oldcost,seed["denominator"]*Q)==F(seed["actual_positive_cost"])
newmass=F(newmass,den*10**15)
assert (positive,newpositive)==(15659,456)
cost=F(cost,den*Q)
K_old=F(666983267,10**8)
K_bad=F(6633776680679,10**12)
net=(raw-cost-fee-(K_old-F(K,10**12))*newmass)/18
def log_upper(a,b):
 z=(a-b)/(a+b)
 return sum(2*z**j/j for j in range(1,49,2))+2*z**49/(49*(1-z*z))
b0=F(7,10); b1=F(69997,100000); loss0=K_bad*log_upper(1,b0)
eta=F(21,10**6)+F(3,10**7)*budget/18
theta=F(5882,10000)
strip=4/theta*log_upper(b0,b1)
margin=net-eta-loss0-strip
print("budget",budget,"patterns",positive,newpositive,"new mass",newmass)
print("raw",float(raw),"frozen charge",float(cost),"marker fee",float(fee))
print("pre-log with premium",float(net),"margin",float(margin))
assert margin>F(6217,10**10)

# Directed newer singleton and pair prices at b=0.70.
from array import array
from functools import lru_cache
idx={k[1:]:(i,k[0]) for i,k in enumerate(P)}
t40=j('defect-ordered-k6633834718896/tables')
assert int(t40['unit'])==2**80
def ceildiv(a,b):return -(-a//b)
RR=1149*1600000;AL=RR*100//1149
edgeI=[AL]+[int(F(t)*RR) for t in '.105 .1195 .1345 .14275 .15175 .16675 .18375 25/128 .19825 .2015 .21975 .22975 .24125 .25575 .26275 .2945'.split()]
tiers=[F(x) for x in t40['floors']]
unit=10**15
def singles(J=1000000,mesh=6400000):
 A=array('q',[unit])*(5*J+1);B=array('q',[0])*(5*J+1)
 for k in range(2*J,5*J):
  B[k+1]=B[k]+ceildiv(A[k+1-J],k-J)
  if k>=3*J:A[k+1]=A[k]+ceildiv(B[k+1-J],k-J)
 tbl=[[v*unit//(1<<80) for v in row] for row in t40['H']]
 tierints=[(x.numerator,x.denominator) for x in tiers]
 def get(a,b):
  total=0
  for l in range(a,b,RR//mesh):
   r=min(l+RR//mesh,b)
   L=max(RR//2,min((RR+l)//2,(121*RR-192*r)//128,(105*RR-128*r)//128,(32*RR-34*r)//39,105*RR//64-4*r))
   lo=L-r;hi=L-l
   assert 2*AL<lo and hi<5*AL and 2*L<=RR+l
   i=ceildiv(200*(lo-AL),AL)-1;j0=200*(hi-AL)//AL
   k=5
   while k and (RR-r)*tierints[k][1]*10**7<hi*(tierints[k][0]*10**7+tierints[k][1]):k-=1
   gain=min(tbl[k][i:j0+1]);x=A[ceildiv(J*hi,AL)]-gain
   total+=ceildiv(2*x*RR*(r-l)*(l+r),lo*l*r)
  return F(total,unit)
 vec=[get(a,b) for a,b in zip(edgeI[8:16],edgeI[9:17])]
 m1,m2=R['endpoints'][3],R['endpoints'][-1]
 v1=get(edgeI[15],m1);v2=get(m1,m2)
 g1=sum(F(coef[i],den*18)*(-P[(-1,i)]-v) for i,v in enumerate(vec,8))
 g2=(fee-F(marks[0],den)*v1-F(marks[4],den)*v2)/18
 assert g1==F(66337597005269609,133056000000000000000) and g2==F(4017232797241,49280000000000000)
 return g1+g2
gainS=singles()

@lru_cache(maxsize=None)
def atanhfloor(z,n):
 assert 0<=z<1
 t,w=0,z
 for k in range(n):
  t+=(w.numerator*unit*2)//((2*k+1)*w.denominator)
  w*=z*z
 return t
def pairrow(i,j0,sub=1000):
 assert 8<=i<=14 and 0<=j0<i and sub%200==0
 low,top=edgeI[i:i+2]
 sm,bg=edgeI[j0:j0+2]
 total=0
 for tlo,thi,c,d in [(low,min(top,41*RR//192),RR//2,F(1,2)),(max(low,41*RR//192),min(top,RR//4),105*RR//128,F(2)),(max(low,RR//4),top,121*RR//128,F(5,2))]:
  if tlo>=thi:continue
  for t in [tlo,thi]:
   level=c+(1-d)*t
   assert 2*t<level and level<=min((RR+t)/F(2),(121*RR-192*t)/F(128),(105*RR-128*t)/F(128),(32*RR-34*t)/F(39)) and 2*(t+bg)<RR
  r0=max(F(2*AL),c-d*thi-bg)
  r1=c-d*tlo-sm
  if r1<=r0:continue
  assert r1<=4*AL
  ll=[(tlo,F(0)),((c-bg)/d,-1/d),(c/d,-2/d)]
  hh=[(thi,F(0)),((c-sm)/d,-1/d)]
  pts={r0,r1}
  for (x,m1),(y,m2) in combinations(ll+hh,2):
   if m1!=m2 and r0<(z:=(y-x)/(m1-m2))<r1:pts.add(z)
  pts.update(F(AL*k,sub) for k in range(int(r0*sub//AL)+1,int(r1*sub//AL)+1))
  def tr(r):
   return max(x+m*r for x,m in ll),min(x+m*r for x,m in hh)
  pts=sorted(pts)
  assert pts[-1]==r1
  def gs(r):return atanhfloor((r-2*AL)/r,23)
  for a,b in zip(pts,pts[1:]):
   al,ah=tr(a);bl,bh=tr(b)
   if ah+bh<=al+bl:continue
   assert ah>=al and bh>=bl
   ix=int((a+b)*100//AL)-200
   assert 200<=ix<600 and ix*AL<=200*(a-AL) and 200*(b-AL)<=(ix+1)*AL
   ratios=[]
   for re,tl,th in [(a,al,ah),(b,bl,bh)]:
    for tt in (tl,th):
     uu=c-d*tt-re
     assert tlo<=tt<=thi and sm<=uu<=bg and uu<=re
     ratios.append((RR-tt-uu)/re)
   f=min(ratios)
   assert f>=2
   tier=max(k for k,v in enumerate(tiers) if k==0 or f>=v+F(1,10**7))
   cred=t40['h'][tier][ix]*unit//(1<<80)
   A0=gs(a)+cred;A1=gs(b)+cred
   W0=ah-al;W1=bh-bl
   v0=2*W0*A0+W0*A1+W1*A0+2*W1*A1
   v1=W0*A0+W0*A1+W1*A0+3*W1*A1
   z=v1/(2*v0)
   r=a+(b-a)*z;l=al+(bl-al)*z;h=ah+(bh-ah)*z
   logs=atanhfloor((h-l)/(h+l),5)+atanhfloor(d*(h-l)/(2*(c-r)-d*(l+h)),5)
   total+=int(4*RR*(b-a)*v0*logs//(6*unit*r*(h-l)*(c-r)))
 return F(total,unit)
ans=F(0);output=[]
for i in range(8,15):
 for jj in range(i):
  k=idx.get((jj,i))
  if not k or k[1]!=1 or not coef[k[0]]:continue
  v=pairrow(i,jj);p0=P[(1,jj,i)]
  if v<=p0:continue
  g=(v-p0)*F(coef[k[0]],18*den)
  output.append((jj,i,int(v*unit)))
  ans+=g
assert len(output)==41 and ans==F(534370136133081,4928000000000000000)
assert ans+gainS==F(11451514904176687,16632000000000000000)
z=F(1,13999)
result=F(292074,10**9)+ans+gainS-F(40000,5881)*(2*z+2*z**3/(3*(1-z*z)))
assert result>F(88755,10**10)
print("additional",ans+gainS,"margin",result)
