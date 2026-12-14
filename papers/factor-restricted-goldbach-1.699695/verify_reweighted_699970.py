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
