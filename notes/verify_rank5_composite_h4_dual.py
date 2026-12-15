"""Rational necessary-condition barrier for mesh-20 one-large H4 arrays.

The 31 simple equations come from ordinary marked H4. The extra 14
zero coordinates come from genuine four-mark composite-spectral H4
windows, as listed in the accompanying argument. The LP solver is
only needed to invent a candidate dual, never to validate one.
"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations_with_replacement, combinations, product
from functools import lru_cache
from math import prod, factorial, comb
from pathlib import Path
import sys

@lru_cache(None)
def blocks(h):
    return [tuple(tuple(i for i,v in enumerate(tags) if v==j) for j in range(r))
          for r in range(1,h+1) for tags in product(range(r),repeat=h) if len(set(tags))==r]

@lru_cache(None)
def W(d,g,u):
    return prod((-1)**(a-1)*sum((-1)**k*comb(a,k)*(b+t-k)**(a-1)
                for k in range(b+1)) for a,b,t in zip(d,g,u))

@lru_cache(None)
def points(r,s,d):
    if r==1:return [(F(0),)]
    if r==5:return []  # replaced by the exact product-maximizing point.
    pts={tuple(F(int(i in I)) for i in range(r)) for I in combinations(range(r),s)}
    pts.add((F(s,r),)*r)
    for a in product(range(d+1),repeat=r-1):
        rem=d*s-sum(a)
        if 0<=rem<=d:pts.add(tuple(F(v,d) for v in a+(rem,)))
    return sorted(pts)

def maxpt(b,s):
    u=[]
    for a,j in sorted(Counter(b).items()):
        u.extend([min(1,max(0,F(s,j)))]*j)
        s-=j
    return tuple(u)

def needed(M,amin,amax,grid):
    cells=[a for h in (3,4,5) for a in combinations_with_replacement(range(amin,amax+1),h)
           if 0<M-sum(a)<h and a.count(7)<=1]
    base_rows={}
    for j,a in enumerate(cells):
        mult=F(1,prod(factorial(i) for i in Counter(a).values()))
        for part in blocks(len(a)):
            d=tuple(map(len,part));b0=tuple(sum(a[i] for i in B) for B in part)
            for g in product(*(range(t) for t in d)):
                b=tuple(x+y for x,y in zip(b0,g));s=M-sum(b);r=len(b)
                if tuple(sorted(b))!=b or not ((r==1 and s==0) or 0<s<r):continue
                rr=base_rows.setdefault(b,{})
                row=rr.setdefault((d,g),{})
                row[j]=row.get(j,F(0))+mult
    out={}
    for b,dg in sorted(base_rows.items()):
        r=len(b);s=M-sum(b)
        pp=points(r,s,grid) if r!=5 else [maxpt(b,s),(F(s,r),)*r]
        for u in sorted(set(pp)):
            T=defaultdict(F)
            for (d,g),sub in dg.items():
                val=W(d,g,u)
                if val:
                    for j,c in sub.items():T[j]+=c*val
            pref=F(prod(v+w for v,w in zip(b,u)),M)
            out[b,u]={j:c*pref for j,c in T.items() if c and pref}
    # The prime center is stored in relative measure; f=1 on b=(M,).
    return cells,out.pop(((M,),(F(0),))),out


def eq_basis(E):
    """Rank-exact, complete-pivot Gaussian elimination."""
    rows=[]
    for q in E:
        if any(q.values()):
            h=max(map(abs,q.values()))
            rows.append({j:F(v)/h for j,v in q.items() if v})
    piv=[]
    for i in range(len(rows)):
        peak=max(((abs(v),h,j) for h in range(i,len(rows))
                  for j,v in rows[h].items()),default=(0,0,0))
        if peak[0]==0:break
        _,h,j=peak
        rows[i],rows[h]=rows[h],rows[i]
        p=rows[i][j]
        rows[i]={k:x/p for k,x in rows[i].items()}
        for h,R in enumerate(rows):
            if h==i:continue
            c=R.get(j,0)
            if c:
                U={k:R.get(k,0)-c*rows[i].get(k,0) for k in set(R)|set(rows[i])}
                rows[h]={k:x for k,x in U.items() if x}
        piv.append(j)
    return rows[:len(piv)],piv

Z9=((0,1,2,6,7),(0,2,2,6,7),(1,1,2,5,7),(1,1,2,6,7),(1,2,2,5,7),
    (1,2,2,6,7),(1,2,3,3,7),(2,2,2,5,7),(2,2,3,3,7))
Z5=((0,0,3,6,7),(0,1,3,5,7),(0,3,3,3,7),(0,1,3,6,7),(0,2,3,5,7))

def eqrows(cells):
    ix={a:i for i,a in enumerate(cells)}
    def unit(*a):
        a=tuple(sorted(a))
        return {ix[a]:F(1)} if a in ix else {}
    def combo(*terms):
        out=defaultdict(F)
        for c,d in terms:
            for k,x in d.items():out[k]+=c*x
        return {j:x for j,x in out.items() if x}
    E=[unit(*a) for a in cells if len(a)==5 and 4 in a and 7 in a and 5<=sum(a)-11<=7]
    assert len(E)==19
    E.extend(unit(i,j,4,7) for i,j in ((2,4),(3,4)))
    for i,j in ((0,6),(1,5),(3,3),(1,6),(2,5)):
        A=unit(i,j,4,7)
        B=combo((1,unit(i,j,0,3,7)),(1,unit(i,j,1,2,7)))
        C=combo((1,unit(i,j,1,3,7)),(F(1,2),unit(i,j,2,2,7)))
        E.extend((combo((1,A),(-1,B)),combo((1,A),(-1,C))))
    assert len(E)==31
    E.extend(unit(*a) for a in Z9+Z5)
    assert len(E)==45
    E,J=eq_basis(E); assert len(J)==len(E)==44
    return E

def verify(certificate,model=None):
    M=20
    if model is None:
        cells,P,O=needed(M,0,7,4);E=eqrows(cells)
    else:cells,P,O,E=model
    R=list(O.values())
    B={}
    # Every input coefficient occurs with positive diagonal coefficient
    # in its own raw output-rank cell; the other terms come only from
    # higher input ranks. This triangular recursion controls all real z.
    for j,a in sorted(enumerate(cells),key=lambda q:-len(q[1])):
        r=len(a);u=(F(M-sum(a),r),)*r
        d=O[a,u];c=d[j];assert c>0
        B[j]=(1+sum(abs(w)*B[k] for k,w in d.items() if j!=k))/c
    Z0=max(B.values())
    eps=F(1,10**30)
    g=len(cells)*5**5*5*factorial(4)*M**5*eps
    assert 0<g*Z0<1
    # Relative raw/trimmed error <=g*max|z|; hence the sampled raw
    # point prices are <=1+g*max|z|. Apply the recursion to that price.
    slack=1/(1-g*Z0)
    err={j:-P.get(j,0) for j in range(len(cells))}
    den=certificate["den"]; cost=F(0)
    for k,value in certificate["I"]:
        w=F(value,den);cost+=abs(w)
        for j,x in R[k].items():err[j]-=w*x
    for k,value in certificate["E"]:
        w=F(value,den)
        for j,x in E[k].items():err[j]-=w*x
    residual=slack*sum(abs(x)*B[j] for j,x in err.items())
    # Also pay the change of the prime atom.
    total=slack*cost+residual+g*Z0*slack
    assert total<F(".99763459")
    print("exact upper:",(10**8*total).__ceil__(),"/10^8")
    print("roundoff-residual correction < %.2g; crop-price slack < %.2g" %
          (float(residual+F(1,10**30)), float((slack-1)*(cost+1)+F(1,10**30))))
    return total

def find(output):
    import numpy as np,json
    from scipy.sparse import coo_matrix,vstack
    from scipy.optimize import linprog
    cells,P,O=needed(20,0,7,4);E=eqrows(cells)
    n=len(cells)
    def matrix(R):
        l=[(i,j,float(x)) for i,d in enumerate(R) for j,x in d.items() if x]
        i,j,x=zip(*l)
        return coo_matrix((x,(i,j)),shape=(len(R),n)).tocsr()
    S=matrix(list(O.values()));m=len(O)
    rr=linprog(np.array([float(P.get(j,0)) for j in range(n)]),
            A_ub=vstack((S,-S)),b_ub=np.ones(2*m),A_eq=matrix(E),
            b_eq=np.zeros(len(E)),bounds=(None,None),method="highs")
    assert rr.success
    den=10**16
    I=[(i,round(float(rr.ineqlin.marginals[i+m]-rr.ineqlin.marginals[i])*den)) for i in range(m)]
    A=[(i,round(float(-x)*den)) for i,x in enumerate(rr.eqlin.marginals)]
    cert=dict(den=den,I=[v for v in I if v[1]],E=[v for v in A if v[1]])
    verify(cert,(cells,P,O,E))
    Path(output).write_text(json.dumps(cert)+"\n")

if __name__=="__main__":
    import json,sys
    if sys.argv[1]=="make":find(sys.argv[2])
    else:verify(json.loads(Path(sys.argv[1]).read_text()))
