"""Exact replay of the new positive pair subrows at b=.699869, b=.699836, and with certified clipping.
Usage: python verify_clipped_subrows.py /path/to/sieve-170.zip
Keep the checkpoint-37 and preceding checkpoint-58 verifiers alongside.
"""
import runpy
from pathlib import Path
from collections import Counter
from itertools import combinations_with_replacement
from fractions import Fraction as F
from math import ceil

old=runpy.run_path(str(Path(__file__).with_name("verify_reweighted_699970.py")))
wt,den=old["wt"],old["den"]
tt40=old["j"]("defect-ordered-k6633834718896/tables")
edges=list(map(F,"100/1149 .105 .1195 .1345 .14275 .15175 .16675 .18375 25/128 .19825 .2015 .21975 .22975 .24125 .25575 .26275 .2945 .315 .33 .345 .36 .375 .39 .4 .41175 1".split()))
config=[(11,7,F(".53"),F(".4")),(13,4,F(".75"),F(".31"))]
def pf(b,i,jj):
    return b.count(i)*b.count(jj)
def inc(b):
    return sum(d1*pf(b,i,jj) for i,jj,d1,d0 in config)
assert max(F(wt(b),den)+inc(b) for n in (1,2) for b in combinations_with_replacement(range(25),n))==18
ts=set()
for i,jj,_,_ in config:
    for k in range(1,4):
        for c in combinations_with_replacement(range(25),k):
            b=tuple(sorted((i,jj)+c))
            if sum(edges[u] for u in b)<=1<=sum(edges[u+1] for u in b):
                ts.add(b)
ns=Counter()
for b in ts:
    if inc(b)*den+wt(b)<=0:
        continue
    assert len(b)==5 and sum(pf(b,i,jj) for i,jj,_,_ in config)==1
    i,jj,d1,d0=next(k for k in config if pf(b,k[0],k[1]))
    c=list(b)
    c.remove(i)
    c.remove(jj)
    assert c[:2] in [[0,0],[0,1]] and c[2]>1
    assert wt(b)<=0 and (c[1]==0 or wt(b)+den*d0<=0)
    ns[i,c[1]]+=1
assert Counter(map(len,ts))=={3:2,4:82,5:554}
assert ns=={(11,0):5,(11,1):5,(13,0):4,(13,1):5}
a=edges[0]
Kp=F("6.66983267")
M=1000
unit=10**14
def table():
    b=[[0]*(8*M+1) for j in range(8)]
    for i in range(M,8*M):
        b[1][i+1]=b[1][i]+(unit+i-1)//i
    for j in range(2,8):
        for i in range(j*M,8*M):
            b[j][i+1]=b[j][i]+(b[j-1][i+1-M]+i-1)//i
    return [sum(row[i] for row in b[3:8]) for i in range(8*M+1)]
tt=table()
mc0=F(".188")
mc1=F(".13")
def lu(r):
    z=(r-1)/(r+1)
    return 2*(z+z**3/(3*(1-z*z)))
assert lu(edges[1]/a)<mc0 and lu(edges[2]/edges[1])<mc1
assert min(F(t,1<<80) for t in tt40["h"][0][200:261])>F(".025")

def pcells(n=60,hd=F(".025")):
    gains=0
    act=Counter()
    plates=[]
    def part(i):
        l=edges[i]
        step=(edges[i+1]-l)/n
        for k in range(n):
            yield l+k*step,l+(k+1)*step
    for i,jj,d1,d0 in config:
        sub=0
        cc=Counter()
        for il,(x,X) in enumerate(part(i)):
            for jl,(y,Y) in enumerate(part(jj)):
                L=min((1+x)/2,F(121,128)-F(3,2)*X,F(105,128)-X,(32-34*X)/39)-F(".000005")
                r=L-X-Y
                R=L-x-y
                if r<=max(2*a,Y):
                    continue
                assert X+Y<F(".5") and 2*X<L and 2*L<1+x+y and R<F("2.30")*a
                G=4*(2*(r-2*a)/r+hd)/R
                v=1-X-Y
                V=1-x-y
                assert V<8*a
                j=ceil((V/a-1)*M)
                f=F(tt[j],unit)/v+mc0**2/(2*(v-2*edges[1]))
                g=mc0*mc1/(v-edges[1]-edges[2])
                z,best=max((0,0),((G-Kp*f)*d0,d0),((G-Kp*f)*d1-Kp*g*(d1-d0),d1))
                if z:
                    add=z*(X-x)*(Y-y)/(X*Y*18)
                    sub+=int(add*10**17)
                    act[i,best]+=1
                    cc[il,jl]=best
        gains+=sub
        plates.append(sum(val for (k,l),val in cc.items() if cc[k,l-1]!=val))
        print(i,sub,act,plates[-1])
    fees=sum(plates)*F("3e-7")/18
    return gains,fees

gg,ff=pcells(60)
assert gg==6498765132722 and ff==F("44.96")*F("3e-7")/18
base=F(".000292074")+F(11451514904176687,16632000000000000000)
credit=F(16698202431224093,71280000000000000000)
fee=F(2803511,110880)*F("3e-7")/18
marg=base+credit-fee+F(gg,10**17)-ff-4*lu(F(700000,699869))/F(".5881")
assert marg*10**16//1==56927302488
print("b=.699869, directed margin floor",marg*10**16//1,"/10^16")

ts15=set()
for k in range(1,4):
    for c in combinations_with_replacement(range(25),k):
        b=tuple(sorted((15,0)+c))
        if sum(edges[u] for u in b)<=1<=sum(edges[u+1] for u in b):
            ts15.add(b)
assert F(old["marks"][0],den)>F("1.5") and F(83090653,306400000)>F(".27")
for b in ts15:
    assert wt(b)+den*(inc(b)+F("1.5")*(pf(b,15,0)-1))<=0
assert Counter(map(len,ts15))=={3:1,4:52,5:464} and len(ts&ts15)==17
assert max(F(wt(b),den)+inc(b)+F("1.5")*pf(b,15,0)
           for n in (1,2) for b in combinations_with_replacement(range(25),n))==18

def f15cells(n=100,hd=F(".024"),clip=lambda v,V:F(0),refine=False):
    act=Counter()
    masks={}
    xx,Xx=F(".26275"),F(".27")
    yy,Yy=edges[:2]
    delta=F("1.5")
    assert min(F(t,1<<80) for t in tt40["h"][0][200:265])>hd
    gain3=0
    for il in range(n):
        x=xx+il*(Xx-xx)/n
        X=x+(Xx-xx)/n
        L=min((1+x)/2,F(121,128)-F(3,2)*X,F(105,128)-X,(32-34*X)/39)-F(".000005")
        for jl in range(n):
            y=yy+jl*(Yy-yy)/n
            Y=y+(Yy-yy)/n
            r=L-X-Y
            R=L-x-y
            if r<=max(2*a,Y): continue
            assert X+Y<F(".5") and 2*X<L and 2*L<1+x+y and R<F("2.32")*a
            if refine:
                hl=ceil(200*r/a)-201
                hh=int(200*R/a)-200
                assert 200<=hl<=hh<265
                hb=F(min(tt40["h"][0][hl:hh+1]),1<<80)
                p=(r-2*a)/r
                G=4*(2*(p+p**3/3)+hb)/R
            else:
                G=4*(2*(r-2*a)/r+hd)/R
            v=1-X-Y
            V=1-x-y
            assert V<8*a
            j=ceil((V/a-1)*M)
            f=F(tt[j],unit)/v-clip(v,V)
            assert f>0
            z=G-Kp*f
            if z>0:
                gain3+=int(delta*z*(X-x)*(Y-y)/(X*Y*18)*10**17)
                act[il]+=1
                masks[il,jl]=1
    runs=sum(1 for (k,l) in masks if not masks.get((k,l-1),0))
    assert sum(act.values()) in (5848,8225,8496)
    return gain3,runs

g3,nr=f15cells()
assert (g3,nr)==(32533545809050,100)
assert F("739.3")+F(2803511,110880)+F("44.96")+nr*F("1.5")<960
marg2=marg+F(g3,10**17)-nr*F("1.5")*F("3e-7")/18+4/F(".5881")*(lu(F(700000,699869))-lu(F(700000,699836)))
assert marg2*10**16//1==78154325585
print("b=.699836, directed margin floor",marg2*10**16//1,"/10^16")

from math import factorial,prod
bands=[tuple(map(int,l.split()[1:-2])) for l in old["read"]("weights/extended/mass.txt").splitlines()]

def clipt(h=5000,imported=bands,cmax=7):
    cf=Counter()
    D0=1149*1600000
    assert D0%h==0 and all((ep*D0).denominator==1 for ep in edges)
    step=D0//h
    low=5*h//8
    high=ceil(F(".651")*h)
    assert F(low,h)<=1-F(".27")-F(".105") and F(high,h)>=1-F(".26275")-a
    points=range(low,high+1)
    ledger=[0]*(high-low)
    assert len(set(imported))==len(imported)
    for b in imported:
        k=len(b)-2
        if not 4<=k<=cmax:
            continue
        num=pf(b,15,0)
        if not num:
            continue
        sig=max(0,min(10**6,10**6*(3*den-2*wt(b))//(3*den*num)))
        if not sig:
            continue
        c=list(b)
        c.remove(15)
        c.remove(0)
        assert c==sorted(c)
        blocks=[(int(edges[u]*D0),int(edges[u+1]*D0),m) for u,m in Counter(c).items()]
        bottom=sum(l*m for l,r,m in blocks)
        if bottom>=high*step or sum(r*m for l,r,m in blocks)<=low*step:
            continue
        cf[k]+=1
        mult=factorial(k-1)*prod(factorial(m) for l,r,m in blocks)
        pp=[(0,1)]
        for l,r,m in blocks:
            for _ in range(m):
                pp=[(p+l,v) for p,v in pp]+[(p+r,-v) for p,v in pp]
        vals=[sum(v*max(0,i*step-p)**(k-1) for p,v in pp) for i in points]
        for j0,(r,s) in enumerate(zip(vals,vals[1:])):
            assert r>=0 and s>=0
            if not min(r,s):
                continue
            left=(j0+1+low)*step-bottom
            assert left>0
            pn=pd=1
            for l,u,m in blocks:
                use=min(left,(u-l)*m)
                left-=use
                pn*=(l*m+use)**m
                pd*=m**m
            assert left==0
            ledger[j0]+=min(r,s)*sig*D0*pd*10**8//(pn*mult)
    assert cf=={4:393,5:367,6:62,7:4}
    assert (low,high,min(ledger),max(ledger))==(3125,3255,18095077285452,22056213209168)
    def save(v,V):
        assert low<=v*h and V*h<=high
        return F(min(ledger[int(v*h)-low:ceil(V*h)-low]),10**14)
    return save

save=clipt()
gclip,nclip=f15cells(100,clip=save)
assert (gclip,nclip)==(74685147633739,100)
def clipped_margin(b):
    return marg+F(gclip,10**17)-nclip*F("1.5")*F("3e-7")/18+4/F(".5881")*(lu(F(700000,699869))-lu(F(".70")/F(b)))
assert clipped_margin(".699795")*10**16//1==308490810498
for b in [".699800",".699795",".699792",".699791"]:
    print("b",b,"directed margin floor",clipped_margin(b)*10**16//1,"/10^16")

gref,nref=f15cells(100,clip=save,refine=True)
assert (gref,nref)==(79346973303198,100)
def final_margin(b):
    return marg+F(gref,10**17)-nref*F("1.5")*F("3e-7")/18+4/F(".5881")*(lu(F(700000,699869))-lu(F(".70")/F(b)))
assert final_margin(".699790")*10**16//1==288703296325
assert final_margin(".699788")*10**16//1==94314291645
for b in [".699790",".699788",".699787"]:
    print("refined b",b,"directed margin floor",final_margin(b)*10**16//1,"/10^16")
