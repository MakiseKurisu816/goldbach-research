from fractions import Fraction as F
from itertools import combinations,product
from math import lcm, factorial,comb,gcd
from functools import lru_cache
from collections import Counter
import json
import time,sys,heapq
R=6
ALL=tuple(range(R))
ss=[tuple(i for i in ALL if m>>i&1) for m in range(64)]
one=(1,)*6
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,c):return tuple(x*c for x in a)
def ph(m):return tuple(1 if m>>i&1 else -1 for i in ALL)
def rank(vs):
    t=[]
    for row in vs:
        a=list(row)
        for j,b in t:
            if a[j]:
                c=a[j];v=b[j]
                a=[v*y-c*z for y,z in zip(a,b)]
                if a and isinstance(a[0],int):
                    g=0
                    for z in a:g=gcd(g,z)
                    if g>1:a=[z//g for z in a]
        for j,x in enumerate(a):
            if x:t.append((j,a));break
    return len(t)
ordering=[tuple(-int(i==j)+int(i==j+1) for i in ALL) for j in range(5)]
ordering.append((1,0,0,0,0,0))
walls=ordering+[(1,1,1,1,1,-1)]
maskList=[m for m in range(64) if len(ss[m])==2]+[m for m in range(32) if len(ss[m])==3]
walls.extend(ph(m) for m in maskList)
initial=tuple(tuple(F(int(j>=k),6-k) for j in ALL) for k in ALL)
@lru_cache(maxsize=None)
def actives(p,z):
    return frozenset(i for i in range(z) if dot(walls[i],p)==0)
@lru_cache(maxsize=None)
def edger(i):
    return rank([walls[j] for j in i])>=4
def cut(V,z):
    w=walls[z];pos=[];neg=[];zero=[]
    for p in V:
        k=dot(w,p)
        if k>0:pos.append((p,k))
        elif k<0:neg.append((p,k))
        else:zero.append(p)
    assert pos or neg
    if not pos:return (),tuple(p for p,k in neg)+tuple(zero)
    if not neg:return tuple(p for p,k in pos)+tuple(zero),()
    for p,a in pos:
      for q,b in neg:
        if edger(actives(p,z)&actives(q,z)):
            zero.append(tuple((a*y-b*x)/(a-b) for x,y in zip(p,q)))
    z0=tuple(set(zero))
    return tuple(p for p,k in pos)+z0,tuple(p for p,k in neg)+z0
@lru_cache(maxsize=None)
def getChambers():
    V,_=cut(initial,6)
    chambers=[(V,0)]
    for j in range(len(maskList)):
        nxt=[]
        for vv,g in chambers:
            p,m=cut(vv,j+7)
            if p:nxt.append((p,g|(1<<j)))
            if m:nxt.append((m,g))
        chambers=nxt
    return chambers
def shortSubsets(g):
    out=[m for m in range(64) if len(ss[m])<2]
    for j,m in enumerate(maskList):
        if g>>j&1:out.append(63^m)
        else:out.append(m)
    return tuple(((-1 if len(ss[m])&1 else 1),ss[m]) for m in out if len(ss[m])>=2)

def comp(n,k):
    if k==1:yield(n,);return
    for j in range(n+1):
        for x in comp(n-j,k-1):yield(j,)+x
co=tuple(comp(4,6))
blist=tuple(x for j in range(5) for x in comp(j,6))
blen=len(blist)
def bs(a):return tuple(product(*(range(x+1) for x in a)))
boperators=[]
bmap={b:k for k,b in enumerate(blist)}
for a in co:
    d=factorial(0)
    for c in a:d*=factorial(c)
    ll=[]
    for b in bs(a):
        if sum(b)<1:continue
        c=-1 if sum(b)&1 else 1
        for j,k in zip(a,b):c*=comb(j,k)
        ll.append((bmap[b],c))
    boperators.append((d,tuple(ll)))

def hp(v,forms):
    # k+Q = -8(T-2s)(T-4s)e2+(-144T+256s)e3+32e2^2-832e4.
    T=sum(v); ans=0
    for eps,A in forms:
        s=e2=e3=e4=0
        for i in A:
            a=v[i];e4+=a*e3;e3+=a*e2;e2+=a*s;s+=a
        ans+=eps*(-8*(T-2*s)*(T-4*s)*e2+(-144*T+256*s)*e3+32*e2*e2-832*e4)
    return ans
def det(A):
    B=[list(x) for x in A];sgn=1;prev=1
    for i in range(len(B)-1):
        if B[i][i]==0:
            for j in range(i+1,len(B)):
                if B[j][i]:
                    B[i],B[j]=B[j],B[i];sgn=-sgn;break
            else:return 0
        piv=B[i][i]
        for j in range(i+1,len(B)):
            for k in range(i+1,len(B)):
                z=(B[j][k]*piv-B[j][i]*B[i][k]);assert z%prev==0
                B[j][k]=z//prev
            B[j][i]=0
        prev=piv
    return sgn*B[-1][-1]
Fac=tuple(factorial(j) for j in range(48))
def cdiv(a,b):return (a+b-1)//b
SCALE=10**22
def boundJ(V,forms,sgn=1,js=6,degree=7,kmax=2,nmax=2):
    D=1
    for x in V:
        for a in x:D=lcm(D,a.denominator)
    B=tuple(tuple(a.numerator*(D//a.denominator) for a in x) for x in V)
    p=B[0];dvol=abs(det([sub(x,p)[:5] for x in B[1:]]));assert dvol
    good=[tuple(i for i in ALL if B[i][j]>0) for j in ALL]
    rr=sorted(ALL,key=lambda j:F(max(B[i][j] for i in good[j]),min(B[i][j] for i in good[j])),reverse=True)
    cap={}
    for j in rr[:js]:
        if len(good[j])>1 and max(B[i][j] for i in good[j])>min(B[i][j] for i in good[j]):
            cap[j]=kmax if len(cap)<nmax else 1
    up=0;pos=0;count0=Counter()
    pol={(0,)*6:1};denM=1
    for j in ALL:
        G=good[j];r=cap.get(j,0)
        if not r:
            denM*=min(B[i][j] for i in G)
            if len(G)<6:count0[G]+=1
        else:
            if len(G)<6:count0[G]+=1+r
            small=[]
            for c in comp(r,len(G)):
                bu=sum(x*B[i][j] for x,i in zip(c,G));mu=r*Fac[r]
                for x in c:mu//=Fac[x] # Exact (r times multinomial); intermediate factorial divisors.
                b=[0]*6
                for i,x in zip(G,c):b[i]=x
                q=gcd(bu,mu);small.append((tuple(b),mu//q,bu//q))
            dd=lcm(*(bu for _,_,bu in small))
            denM*=dd;new={}
            for a,v in pol.items():
                for b,mu,bu in small:
                    z=add(a,b);new[z]=new.get(z,0)+v*mu*(dd//bu)
            pol=new
    nz=sum(cap.values())
    chain=sorted(count0,key=len);elist=[]
    c=0
    for i,J in enumerate(chain):
        c+=count0[J]
        P=chain[i+1] if i+1<len(chain) else ALL
        elist.append((J,P,c))
    den0=D**3*denM*Fac[degree+5+nz]
    labs=[]
    for b in blist:
        if sum(b)<1: labs.append(0);continue
        y=tuple(sum(b[i]*B[i][j] for i in ALL) for j in ALL)
        labs.append(hp(y,forms))
    coef={}
    for a,(den,cl) in zip(co,boperators):
        num=sgn*sum(labs[i]*k for i,k in cl)
        assert num%den==0
        if num:coef[a]=num//den
    for h in range(4,degree):
        more={}
        for a,v in coef.items():
            for j in ALL:
                b=list(a);b[j]+=1;b=tuple(b);more[b]=more.get(b,0)+v
        coef={a:v for a,v in more.items() if v}
    for a,num in coef.items():
        if num<=0:continue
        for b,k in pol.items():
            aa=add(a,b)
            k0=num*k*dvol
            for v in aa:k0*=Fac[v]
            q0=den0
            for J,P,c in elist:
                w=sum(aa[i]+1 for i in J);wp=sum(aa[i]+1 for i in P)
                assert w>c,(V,a,b,J,w,c)
                k0*=Fac[wp-1]//Fac[wp-1-c];q0*=Fac[w-1]//Fac[w-1-c]
            up+=cdiv(k0*SCALE,q0)
        pos+=1
    return up,pos,dvol,D
@lru_cache(maxsize=None)
def beta_quadrature(a,b):
    n=a+b;c=F(a+1,n+2)
    w=F(a*b,n*(n+1))/(c*(1-c))
    w0=1-F(a,n)-(1-c)*w;w1=F(a,n)-c*w
    assert w0>0 and w1>0 and w>0 and w0+w+w1==1
    assert w*c*c+w1==F(a*(a+1),n*(n+1))
    assert w*c**3+w1==F(a*(a+1)*(a+2),n*(n+1)*(n+2))
    return ((F(0),w0),(c,w),(F(1),w1))
def sumStick(G,B,A):
    if len(G)==1:return ((B[G[0]],F(1)),)
    r=G[0];g=G[1:];q=beta_quadrature(A[r],sum(A[j] for j in g))
    all0=sumStick(g,B,A); out=Counter()
    for t,w in q:
        if t==1:
            out[B[r]]+=w;continue
        elif t==0:
            for v,u in all0:out[v]+=w*u
        else:
            for v,u in all0:out[add(mul(B[r],t),mul(v,1-t))]+=w*u
    return tuple(out.items())
def rq(V,forms,sgn=1,degree=8):
    D=1
    for x in V:
        for a in x:D=lcm(D,a.denominator)
    B=tuple(tuple(a.numerator*(D//a.denominator) for a in x) for x in V)
    p=B[0];dvol=abs(det([sub(x,p)[:5] for x in B[1:]]));assert dvol
    allS=tuple(tuple(i for i in ALL if B[i][j]>0) for j in ALL)
    chain=sorted(set(allS),key=len);assert chain[-1]==ALL and all(set(chain[j])<set(chain[j+1]) for j in range(len(chain)-1))
    Bs=[];Bi=[];Cs=[];old=();c=0
    for Q in chain:
        J=tuple(j for j in ALL if allS[j]==Q);c+=len(J)
        Cs.append(c);Bi.append(J);Bs.append(tuple(j for j in Q if j not in old));old=Q
    labs=[]
    for b in blist:
        if sum(b)<1: labs.append(0);continue
        y=tuple(sum(b[i]*B[i][j] for i in ALL) for j in ALL); labs.append(hp(y,forms))
    coe={}
    for a,(den,cl) in zip(co,boperators):
        num=sgn*sum(labs[i]*k for i,k in cl)
        assert num%den==0
        if num:coe[a]=num//den
    for h in range(4,degree):
        more={}
        for a,v in coe.items():
            for j in ALL:
                b=list(a);b[j]+=1;b=tuple(b);more[b]=more.get(b,0)+v
        coe={a:v for a,v in more.items() if v}
    up=0;pos=0;evals=0
    for nu,num in coe.items():
        if num<=0:continue
        A=tuple(a+1 for a in nu)
        BB=[sum(A[i] for i in Q) for Q in chain];norm=F(1,Fac[degree+5])
        for a in nu:norm*=Fac[a]
        nts=[]
        for j in range(len(Bs)-1):
            a=BB[j];b=BB[j+1]-a;h=Cs[j];assert a>h
            norm*=F(Fac[a+b-1]//Fac[a+b-1-h],Fac[a-1]//Fac[a-1-h])
            nts.append(beta_quadrature(a-h,b))
        qp=[sumStick(G,B,A) for G in Bs]
        def inv(l,x):
            den=1
            for j in Bi[l]:
                assert x[j]>0;den*=x[j]
            return 1/F(den)
        @lru_cache(maxsize=None)
        def stage(l,C):
            if l==len(Bs)-1:return inv(l,C)
            z=0
            for t,w in nts[l]:
                if t==1:
                    z+=w*stage(l+1,C)
                for N,W in qp[l+1] if t<1 else ():
                    x=N if t==0 else add(mul(C,t),mul(N,1-t))
                    z+=w*W*stage(l+1,x)
            return z*inv(l,C)
        value=sum(w*stage(0,b) for b,w in qp[0])
        evals+=stage.cache_info().misses
        stage.cache_clear()
        v=value*norm*F(num*dvol,D**3)
        up+=cdiv(v.numerator*SCALE,v.denominator);pos+=1
    return up,pos,dvol,D,evals

def signed6():
  def ar(q):
    s=sum((F((-1)**j,(2*j+1)*q**(2*j+1)) for j in range(80)),F(0))
    return s,s+F(1,161*q**161)
  al,au=ar(5);bl,bu=ar(239);pl=16*al-4*bu;pu=16*au-4*bl
  assert 3<pl<pu<4
  def r(p):return F(7,180)*p**4-F(499,324)*p*p+F(21787,1944)
  # derivative negative on [3,4]; round the ordinary endpoint first.
  tick=10**30
  il=r(pu);iu=r(pl)
  return F(il.numerator*tick//il.denominator,tick),F(-((-iu.numerator*tick)//iu.denominator),tick)
def receipt():
  chambers=getChambers(); assert len(chambers)==20
  vals=[]; vol=F(0); valp=valn=0
  for vv,g in sorted(chambers,key=lambda z:z[1]):
      V=tuple(sorted(set(vv))); assert len(V)==6
      for k,v in enumerate(V):
          assert sum(v)==1 and all(dot(w,v)>=0 for w in walls[:7])
          assert all((dot(walls[j+7],v)>=0 if g>>j&1 else dot(walls[j+7],v)<=0) for j in range(len(maskList)))
      fs=shortSubsets(g); cfg=(8,3,2) if g in (31744,29384704) else (6,1,0)
      if g in (31744,29384704):
          h,k,d,D,_=rq(V,fs,degree=10)
      else:
          h,k,d,D=boundJ(V,fs,degree=cfg[0],kmax=cfg[1],nmax=cfg[2])
      # Prove ordinary integrability of the hard negative by a spare simple upper.
      m,*_=boundJ(V,fs,sgn=-1,js=0,degree=4)
      vol+=F(d,Fac[5]*D**5)
      vals.append((g,str(h),k,str(m)));valp+=h;valn+=m
      print("chamber",g,str(h),k,flush=True)
  assert vol==F(13,1382400),(vol,"partition volume")
  assert 100*valp<14*SCALE
  sL,sU=signed6()
  kp=F(8062913893037779725918562085750,10**30)
  km=F(3470451949765296265504977164801,10**30)
  delta=F(1,10**13); L=30
  def seam(l):return delta*(F(64*196*16,4*Fac[3])*l**4+32*121*11*(1+l+F(l*l,2)+F(l**3,6)))
  D6=seam(L)
  J=F(valp,SCALE)
  lo=kp*sL-(kp-km)*J-kp*D6
  hi=km*sU+(kp-km)*J+kp*D6
  tick=10**30
  def df(x):return x.numerator*tick//x.denominator
  def uf(x):return -((-x.numerator*tick)//x.denominator)
  res={"chambers":len(chambers),"total_vertices":6*len(chambers),"positive_ticks_1e22":str(valp),"gross_negative_ticks_1e22":str(valn),"I_ticks":[str(df(sL)),str(uf(sU))],"seam_ordinary_up":str(uf(D6)),"seam_pair_up":str(uf(kp*D6)),"actual_bracket":[str(df(lo)),str(uf(hi))]}
  print(json.dumps(res,sort_keys=True),flush=True)
  expected=[[0,"1666324384525927562",196],[16384,"501461409030703095",33],[24576,"0",0],[28672,"0",0],[30720,"512308113592005920",1],[31744,"511392441002885999751",806],[16777216,"2616762395675531019",195],[16793600,"103173893770224780",8],[16801792,"0",0],[16805888,"0",0],[25165824,"4926895619236951512",217],[25182208,"6845792470985416369",78],[25190400,"1881430370213147729",6],[27262976,"5304656151173465749",198],[27279360,"7533319982631905068",62],[27525120,"7163632019746804455",189],[29360128,"4647791054557658829",258],[29376512,"20970398585343140088",239],[29384704,"462884829210258778659",1912],[29385216,"0",0]]
  assert [list(x[:3]) for x in vals]==expected
  assert res["positive_ticks_1e22"]=="1038951216663627660585"
  assert res["gross_negative_ticks_1e22"]=="32208751903198844242846"
  assert res["I_ticks"]==["-204973402618804243680852316031","-204973402618804243680852316030"]
  assert res["seam_ordinary_up"]=="698591075200000000000000000"
  assert res["seam_pair_up"]=="5632679685782280332950209596"
  assert res["actual_bracket"]==["-2135449967708600887353799616449","-228583272738238542123139329263"]
  assert hi<0
if __name__=='__main__':receipt()
