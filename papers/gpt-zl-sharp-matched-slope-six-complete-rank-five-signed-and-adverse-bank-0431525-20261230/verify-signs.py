
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from math import lcm
from functools import lru_cache
pairs=list(combinations(range(5),2))
def solve(A,B):
  M=[[F(x) for x in a]+[F(b)] for a,b in zip(A,B)]
  for i in range(5):
    k=next((k for k in range(i,5) if M[k][i]),None)
    if k is None:return
    M[i],M[k]=M[k],M[i]
    x=M[i][i];M[i]=[c/x for c in M[i]]
    for j in range(5):
      if j!=i and M[j][i]:
        x=M[j][i];M[j]=[c-x*d for c,d in zip(M[j],M[i])]
  return tuple(a[-1] for a in M)
def verts(mask):
  C=[((-1,0,0,0,0),0),((0,0,0,0,2),1)]
  for i in range(4):C.append((tuple((t==i)-(t==i+1) for t in range(5)),0))
  for e,(i,j) in enumerate(pairs):
    k=-1 if mask>>e&1 else 1
    C.append((tuple(2*k*(t in (i,j)) for t in range(5)),k))
  vs=set()
  for u in combinations(range(len(C)),4):
    v=solve([(1,)*5]+[C[i][0] for i in u],[1]+[C[i][1] for i in u])
    if v is not None and all(sum(c*x for c,x in zip(a,v))<=b for a,b in C):vs.add(v)
  return sorted(vs)
def score(a,mask):
  t=sum(a); K=lambda x:-2*x*x*(t-2*x)**2
  R=-6*sum(map(K,a))
  for e,(i,j) in enumerate(pairs):
    if mask>>e&1:
      x,y,z=(a[l] for l in range(5) if l not in (i,j))
      R+=4*(K(x)+K(y)+K(z))-2*(K(x+y)+K(x+z)+K(y+z))+2*(K(x+y+z)+K(a[i])+K(a[j]))
  return R
expected={0:(5,120,[0,70,0]),512:(5,24,[5,65,0]),768:(5,24,[5,65,0]),832:(5,12,[46,24,0]),840:(5,24,[5,14,51]),896:(5,24,[51,19,0])}
for mask in (0,512,768,832,840,896):
  v=verts(mask); Q=lcm(*(x.denominator for w in v for x in w))
  v=[tuple(int(x*Q) for x in w) for w in v]
  @lru_cache(None)
  def ps(vs):
    if not vs:return 0
    return score(tuple(sum(v[j][i] for j in vs) for i in range(5)),mask)
  counts=[0,0,0]; neg=[]; m=10**40
  for p in combinations_with_replacement(range(len(v)),4):
    b=sum((-1)**(4-s)*ps(tuple(p[i] for i in ii)) for s in range(5) for ii in combinations(range(4),s))
    m=min(m,b);counts[(b>0)+2*(b<0)]+=1
    if b<0:neg.append((b,p))
  assert (len(v),Q,counts)==expected[mask], (mask,counts)
  print(mask,'vertices=',len(v),'sc',Q,'counts',counts,'min',m,'vertices',v,'neg',neg[:8],flush=True)
