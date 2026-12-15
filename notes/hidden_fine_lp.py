"""Directed finite LP for partition-cycle hidden fine support."""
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
           if 0<M-sum(a)<h]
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

def verify_dual(M,amin,amax,grid,certificate):
    cells,P,O=needed(M,amin,amax,grid)
    rows=list(O.items())
    B={}
    # In the input's own cell the identity partition gives W contribution z_a.
    for j,a in sorted(enumerate(cells),key=lambda ja:-len(ja[1])):
        s=M-sum(a); u=(F(s,len(a)),)*len(a)
        d=O[a,u]; c=d[j];assert c>0
        B[j]=(1+sum(abs(x)*B[i] for i,x in d.items() if i!=j))/c
    if isinstance(certificate,str):
        import json
        rec=json.loads(Path(certificate).read_text())
    else:rec=certificate
    den=rec['den']; signs=rec['rows']
    err={j:-P.get(j,F(0)) for j in range(len(cells))}
    result=F(0)
    for k,m in signs:
        a=F(m,den)
        result+=abs(a)
        for j,v in rows[k][1].items():
            err[j]-=a*v
    residual=sum(abs(z)*B[j] for j,z in err.items())
    return result,residual,max(B.values())

def explore(M,amin,amax,grid,filename=None):
    from scipy.optimize import linprog
    from scipy.sparse import coo_matrix,vstack
    import numpy as np, json
    cells,P,O=needed(M,amin,amax,grid)
    entries=[(i,j,float(c)) for i,T in enumerate(O.values()) for j,c in T.items()]
    i,j,c=zip(*entries)
    A=coo_matrix((c,(i,j)),shape=(len(O),len(cells))).tocsr()
    f=np.array([float(P.get(j,0)) for j in range(len(cells))])
    res=linprog(f,A_ub=vstack((A,-A)),b_ub=np.ones(2*len(O)),bounds=(None,None),method='highs')
    print('numerical floor',M,amin,amax,grid,len(cells),len(O),res.success,res.fun,flush=True)
    if not res.success:return
    if res.fun< -1:return
    L=len(O); den=10**16
    a=[(i,round(float(res.ineqlin.marginals[i+L]-res.ineqlin.marginals[i]) * den)) for i in range(L)]
    cert={'den':den,'rows':[v for v in a if v[1]]}
    print('dual members',len(cert['rows']),flush=True)
    U,R,B=verify_dual(M,amin,amax,grid,cert)
    print('directed bound', float(U), '+',float(R), 'partial variable bound',float(B), 'exact rounded', (10**8*(U+R)).__ceil__(),'/10^8',flush=True)
    if filename:Path(filename).write_text(json.dumps(cert)+'\n')

if __name__=='__main__':
    mode,*rem=sys.argv[1:];M,amin,amax,grid=map(int,rem[:4])
    if mode=='dual':explore(M,amin,amax,grid,*rem[4:])
    else:
        assert mode=='replay'
        U,R,B=verify_dual(M,amin,amax,grid,rem[4])
        assert U+R < 1 and R>=0
        print('proven bound', (10**8*(U+R)).__ceil__(), '/10^8')
