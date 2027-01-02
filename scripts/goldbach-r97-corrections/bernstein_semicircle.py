from fractions import Fraction as F
from math import comb, lcm
from collections import defaultdict
h=F(11,40); H=h*h; rho=H/(1-H); k=2*h/(1-H)**2
d=k*h-rho; alpha=F(951,10000); p0=F(549,2000)
assert (k,d)==(F(1408000,2187441),F(208241,2187441))
assert 0<alpha<d<F(1,2) and 0<k<1
assert (k*p0-d)+(k*p0-d)**2-(1-p0*p0)*alpha == F(37639738320285088831,191395925139240000000000)>0
# Exact sparse bivariate polynomial arithmetic.
def mon(i,j,c=1): return {(i,j):F(c)}
def add(A,B):
    C=defaultdict(F,A)
    for ij,c in B.items(): C[ij]+=c
    return dict(C)
def sc(A,c): return {ij:x*c for ij,x in A.items()}
def sub(A,B): return add(A,sc(B,-1))
def mul(A,B):
    C=defaultdict(F)
    for (i,j),c in A.items():
        for (u,v),d in B.items(): C[i+u,j+v]+=c*d
    return dict(C)
one=mon(0,0); p=mon(1,0,p0)
q0=sub(sc(p,k),mon(0,0,d))
z=mul(mon(0,1),mul(sub(one,p),sub(one,p)))
q=add(q0,sc(z,alpha))
P=add(sub(mul(p,p),mul(sub(sub(one,mul(p,p)),z),q)),mul(z,mul(q,q)))
assert max(i for i,j in P)==6 and max(j for i,j in P)==3
B=[[sum((P.get((a,b),F(0))*F(comb(i,a),comb(6,a))*F(comb(j,b),comb(3,b))
    for a in range(i+1) for b in range(j+1)),F(0)) for j in range(4)] for i in range(7)]
den=lcm(*(x.denominator for r in B for x in r))
B=[[int(den*x) for x in r] for r in B]
assert den==91870044066835200000000000000000000000000
expected = [
[8745886104595200000000000000000000000000,3195841949596524160000000000000000000000,3589012485188480000000000000000000000,890502091177152000000000000000000],
[6040487075040000000000000000000000000000,1728371767865302999360000000000000000000,-485905815821637410560000000000000000000,453118777450426783776000000000000000],
[3752649784384418304000000000000000000000,568618104121613614720000000000000000000,-781797877456464651419584000000000000000,138732365276329592403757488000000000000],
[1943529980596477424640000000000000000000,-238025920224142364078145752000000000000,-840946573698064025580505600000000000000,452051316516481426122651089544000000000],
[674283411644199874560000000000000000000,-640262398255130704415562335384000000000,-613185615411677099472076312984000000000,985702791670514088726007641836172000000],
[6065825495608166400000000000000000000,-580888637548084570896354156920000000000,-40349177725836347083447208440000000000,1794686347312667029056662061838542786000],
[32970118724812800000000000000000000,3202839826695474652395049240000000000,944701945290814725904109444120000000000,2945690340786235512283759537137142791243]]
assert B==expected
def split1(a):
    n=len(a)-1
    L=[a[0]<<n]; R=[a[-1]<<n]
    for j in range(1,n+1):
        a=[a[i]+a[i+1] for i in range(len(a)-1)]
        L.append(a[0]<<(n-j));R.append(a[-1]<<(n-j))
    return L,R[::-1]
def split(B,axis):
    if axis==0: B=[list(r) for r in zip(*B)]
    arr=[split1(r) for r in B]
    L=[a[0] for a in arr]; R=[a[1] for a in arr]
    if axis==0: L=[list(r) for r in zip(*L)];R=[list(r) for r in zip(*R)]
    return L,R
stack=[(B,0)]; leaves={}; splits=0
while stack:
    C,n=stack.pop()
    if all(v>=0 for r in C for v in r):
        leaves[n]=leaves.get(n,0)+1
        continue
    assert n<16
    splits+=1
    stack.extend((D,n+1) for D in split(C,n%2))
assert splits==94
assert leaves=={2:1,3:1,4:3,5:3,6:9,7:9,8:28,9:4,10:12,11:2,12:10,14:6,15:1,16:6}
assert sum(leaves.values())==95
K=F(36,7)
delta=alpha*(1+K)-k*k*K/(4*(1-rho))
assert delta>0 and k*k/(4*(1-rho))>alpha
def coef(m):
    K=F((m-2)**2,m-1); C=1+1/K
    return min(rho,4*alpha*rho*C/(k*k+4*alpha*rho*C))
assert coef(8)==rho and coef(9)>F(797554,10**7) and coef(10)>F(788326,10**7)
print('matrix independently generated, exact match; denominator',den)
print('subdivisions',splits,'leaves',sum(leaves.values()),'depth',max(leaves),'distribution',dict(sorted(leaves.items())))
print('rank-8 margin',delta,float(delta))
for m in [3,4,5,6,7,8,9,10]: print('m',m,'L=',coef(m),float(coef(m)))
