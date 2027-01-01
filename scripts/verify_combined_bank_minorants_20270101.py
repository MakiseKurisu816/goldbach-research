#!/usr/bin/env python3
"""Exact integer verifier for R25 combined-bank minorants. Requires numpy."""
import json, math
from pathlib import Path
from itertools import product
from fractions import Fraction
import numpy as np

def verify_pointwise(r):
    lo,hi=r["edges"][:-1],r["edges"][1:]; n=len(lo); scale=r["scale"]
    cap,target=r["cap"],r["target"]
    def count(word): return tuple(word.count(chr(65+i)) for i in range(n))
    def dot(a,b): return sum(x*y for x,y in zip(a,b))
    def mult(k,j): return math.prod(math.comb(x,y) if x>=y else 0 for x,y in zip(k,j))
    def supported(j):
        H=dot(j,hi)
        if H<=525:return True
        for split in product(*(range(v+1) for v in j)):
            a=dot(split,hi);b=H-a
            if 2*(a+2*b)<1999 and 875+20*a+8*b<7998 and 73*a+39*b<31992:return True
        return False
    plain=[(count(j),c) for j,c in r["plain"]]
    weighted=[(count(j),i,c) for j,i,c in r["weighted"]]
    full=[(count(j),K,c) for j,K,c,_ in r["full"]]
    assert all(supported(j) for j,c in plain)
    assert all(j[i] and supported(j) for j,i,c in weighted)
    for j,K,c in full:
        L,H=dot(j,lo),dot(j,hi)
        assert (492<=L<=H<=498) or (502<=L<=H<=508)
    def mob_range(k,giant):
        if giant or sum(k)%2==0:return -1,-1
        low=high=-1
        for j in product(*(range(v+1) for v in k)):
            co=tuple(v-u for u,v in zip(j,k))
            if j>co:continue
            Lj,Hj,Lc,Hc=dot(j,lo),dot(j,hi),dot(co,lo),dot(co,hi)
            m=mult(k,j); sign=(-1)**sum(j)
            if Hj<500 or Lc>=500:low+=m*sign;high+=m*sign
            elif Lj>=500 or Hc<500:low-=m*sign;high-=m*sign
            else:low-=m;high+=m
        return low,high
    counts=[0,0]; maxima=[None,None]
    def check(k,L,H,giant):
        K=sum(k)+int(giant)
        ml,mh=mob_range(k,giant)
        base=r["rankc"]*(2**(K-1)-1)+r["mobc"]*(mh if r["mobc"]>=0 else ml)
        base+=sum(c*mult(k,j) for j,c in plain)
        base+=sum(c*mult(k,j) for j,Kj,c in full if Kj==K)
        slopes=[0]*n
        for j,i,c in weighted:
            m=mult(k,j)
            if m:slopes[i]+=c*(m*j[i]//k[i])
        if r.get("direction")=="prime-upper":base-=scale
        elif giant:
            base+=(L-1000)*(scale//1000)
            slopes=[u+scale//1000 for u in slopes]
        rem=(1000-target if giant else 1000)-L
        caps=[t*(h-l) for t,l,h in zip(k,lo,hi)]
        for i in sorted(range(n),key=slopes.__getitem__,reverse=True):
            if giant and slopes[i]<=0:break
            w=min(rem,caps[i]);base+=w*slopes[i];rem-=w
            if not rem:break
        i=int(giant);counts[i]+=1
        maxima[i]=base if maxima[i] is None else max(maxima[i],base)
    def walk(k,L,H):
        if len(k)==n:
            if H>=1000:check(k,L,H,False)
            if 0<L<=1000-target:check(k,L,H,True)
            return
        i=len(k)
        for t in range((1000-L)//lo[i]+1):walk(k+(t,),L+t*lo[i],H+t*hi[i])
    walk((),0,0)
    assert max(maxima)<=0
    return counts,maxima

def ceil(a,b):return (a+b-1)//b
def logbounds(lo,hi,S):
    a,b=hi-lo,hi+lo;l=u=0
    for n in range(12):
        e=2*n+1;num=2*S*a**e;den=b**e*e
        l+=num//den;u+=ceil(num,den)
    u+=ceil(2*S*a**25*b*b,25*b**25*(b*b-a*a))
    return l,u

def selected_bounds(r):
    S=10**15;lo,hi=r["edges"][:-1],r["edges"][1:];n=len(lo)
    LU=[logbounds(a,b,S) for a,b in zip(lo,hi)]
    sl=su=ab=0
    def value(word,mark):
        cnt=[word.count(chr(65+i)) for i in range(n)]
        l=u=S;f=1
        if mark is not None:
            cnt[mark]-=1
            L,U=LU[mark];l=(hi[mark]-lo[mark])*S-lo[mark]*U
            u=(hi[mark]-lo[mark])*S-lo[mark]*L
        for i,t in enumerate(cnt):
            L,U=LU[i]
            for k in range(1,t+1):
                l=l*L//S;u=ceil(u*U,S);f*=k
        return l//f,ceil(u,f)
    for word,c,mark in [(j,c,None)for j,c in r["plain"]]+[(j,c,i)for j,i,c in r["weighted"]]:
        l,u=value(word,mark)
        sl+=c*(l if c>=0 else u);su+=c*(u if c>=0 else l);ab+=abs(c)*u
    return sl,su,ab,S*r["scale"]

def fullmoments(edges,fullwords):
 D=10000;S=10**9;l=800
 def arr(a,b):
  ix=np.arange(a,b,dtype=np.int64);return a,S//(ix+1),(S+ix-1)//ix
 def conv(A,B):
  a,lA,uA=A;b,lB,uB=B
  if a+b>D-l:return a+b,np.zeros(1,dtype=np.int64),np.zeros(1,dtype=np.int64)
  assert int(lA.max())*int(lB.sum())+S<2**63 and int(uA.max())*int(uB.sum())+S<2**63
  n=D-l-a-b+1
  return a+b,np.convolve(lA,lB)[:n]//S,(np.convolve(uA,uB)[:n]+S-1)//S
 rough=arr(l,D);powers={0:(0,np.array([S],dtype=np.int64),np.array([S],dtype=np.int64)),1:rough}
 for r in range(2,8):powers[r]=conv(powers[r-1],rough)
 result={}
 for j in fullwords:
  inds=[i for i,t in enumerate(j)for _ in range(t)];r=len(inds);A=arr(edges[inds[0]]*10,edges[inds[0]+1]*10)
  for i in inds[1:]:A=conv(A,arr(edges[i]*10,edges[i+1]*10))
  F=math.prod(math.factorial(t)for t in j)
  for K in range(r+1,r+1+(1000-sum(edges[i]*t for i,t in enumerate(j)))//80):
   if K-r-1 not in powers:continue
   B=A if K==r+1 else conv(A,powers[K-r-1])
   off,L,U=B;s=np.arange(off,off+len(L),dtype=np.int64);q=K-1
   v=0;w=0
   for i in range(len(L)):
    x=int(s[i])
    if x+q<=D-l:v+=int(L[i])*D//(D-x)
    if x<=D-l:
     d=max(l,D-x-q);w+=(int(U[i])*D+d-1)//d
   fac=F*math.factorial(K-r);v//=fac;w=(w+fac-1)//fac
   if w:result[j,K]=(v,w,S)
 return result


def buchstab():
    D=10000;S=10**12;lo=[];hi=[];pl=[0];pu=[0]
    for j in range(D,125000+1):
        if j<2*D:l=D*S//(j+1);u=ceil(D*S,j)
        else:
            q=j-2*D;l=(D*S+pl[q])//(j+1);u=ceil(D*S+pu[q+1],j)
        lo.append(l);hi.append(u);pl.append(pl[-1]+l);pu.append(pu[-1]+u)
    return min(lo[50370-D:]),max(hi[50370-D:]),hi[-1]

def verify(r):
    counts,maxima=verify_pointwise(r)
    sl,su,ab,scale=selected_bounds(r)
    assert (str(sl),str(su),str(ab),str(scale))==tuple(r["directed"][k]for k in ["sumlo","sumhi","absup","scale"])
    n=len(r["edges"])-1
    def count(j):return tuple(j.count(chr(65+i))for i in range(n))
    words=list({count(j)for j,K,c,fm in r["full"]})
    fm=fullmoments(r["edges"],words)
    fl=Fraction(0)
    for j,K,c,bnds in r["full"]:
        l,u,S=fm[count(j),K]
        assert [l,u,S]==bnds
        fl+=Fraction(c*(l if c>=0 else u),r["scale"]*S)
    wlo,whi,wlast=buchstab()
    assert wlo>=561425000000 and whi<=561489000000
    # prior independently certified R22 harmonic bounds on nonunit half-divisor features
    Ru=Fraction(21565511,10**6);Mu=Fraction(-7004604,10**6)
    assert Fraction(561489,10**6)*Fraction(3072617401478,10**12)/Fraction(8,100)<=Ru
    assert (Fraction(561457,10**6)*Fraction(-998236113264,10**12)+Fraction(32,10**6)*Fraction(3072617401478,10**12))/Fraction(8,100)<=Mu
    assert r["rankc"]<=0 and r["mobc"]<=0
    ans=(Fraction(561457,10**6)*Fraction(sl,scale)-Fraction(32,10**6)*Fraction(ab,scale))/Fraction(8,100)
    ans+=Fraction(r["rankc"],r["scale"])*Ru+Fraction(r["mobc"],r["scale"])*Mu+fl
    if r.get("direction")=="prime-upper":
        ans-=Fraction(wlast,10**12)/Fraction(8,100)
        assert -ans<Fraction(2505,1000)
        print("prime upper",float(-ans),"profile counts",counts,"maxima",maxima)
    else:
        _,logup=logbounds(80,81,10**15);ans-=Fraction(logup,10**15)
        assert ans>Fraction(1378,1000)
        print("middle lower",float(ans),"profile counts",counts,"maxima",maxima)
    return ans
if __name__=="__main__":
    here=Path(__file__).resolve().parent
    for name in ["combined_bank_middle_minorant_20270101.json","combined_bank_prime_upper_20270101.json"]:
        verify(json.loads((here/name).read_text()))
