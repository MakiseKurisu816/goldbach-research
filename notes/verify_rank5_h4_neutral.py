"""Standalone rational replay of a rank-five H4-neutral comparison law.

No numerical libraries, optimization, downloads, or companion files.
All angular certificates are exact. Not an arithmetic counterexample.
"""
from fractions import Fraction as F
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, product
from math import comb, factorial, prod

M = 20
DEN = 20000000000
DATA = [
    -687426338, -9908836030, -5030858404, 508854004, -1267597254, -3594778676, -437874782,
    -7612433282, -6783913736, 464832954, -852556566, -2127248142, 687311129, -1259396422,
    -2668801132, -2949063160, -2701301028, -6111027982, 294437408, -1576842546, -2533029768,
    552517706, 0, -598345434, -930166356, -3521030722, -1015194168, -804297800, -3040961480,
    -3173114730, -5104144226, -786517778, 2926067250, -841296472, 1595524292, 1167476266,
    -983392472, 0, 4080061154, 3082021284, 325127388, -1017284700, 1777576072, 1554987296,
    2344833690, -174204022, 174851190, 3972899506, 1835780504, 1586922038, 255822376, 0,
    -374598224, 0, -555755124, -831440178, -1745633050, 256428390, -1851851852, -6349206350,
    253031628, -230650568, -445009750, 334043453, 0, 337683930, 0, -224653246, 0, 1064531828,
    -452082880, -878170948, -1111111112, -1904761904, -1851851852, -228971942, -338154710,
    349621102, 0, 295232616, -333962590, -443116924, 438548752, -57628098, 0, 98230794,
    128495320, 0, -859920692, -1190476190, -285857130, -840027326, -78900470, -1111111112,
    -191279682, 68614300, 0, 657286992, 772511340, -319709638, 821840790, -1058201058,
    484733082, -72245886, 0, 800000000, 833333334, -952380952, -925925926, -320424662,
    -888888888, 371307748, 285287674, 283253074, -892857142, 790123456, -833333334, -800000000,
    606397408, -621905998, -632217612, 353267676, 0, 89303034, -554454683, -694444444,
    497591533, -666666666, 0, -661157024, 149385872, 0, 27710, 357977238, 659179688, -50638748,
    -749794482, 371721096, 0, -255734650, -596203766, -617283950, 379439192, -595238096,
    -555555556, 0, 291587982, -32449124, -634920635, -617283950, 461247880, -533333334,
    -472070370, 0, -533333334, -33498604, 63892756, -694444444, -532738560, -666666666, 4309788,
    -579585704, 226202252, -379449516, 0, 500000000, 544217688, -634920634, 617283950,
    200000000, 372101500, -520833334, 92026910, 500000000, 555555556, -239765656, 487730528,
    491579426, -520833334, 215942280, -529100530, -493827160, 0, 489745944, -195300114,
    -590491442, -585937500, 749687630, -218628658, -413864148, -299030020, -462962962, 0,
    444444444, -191120052, -609523810, -592592592, 42938574, -237356320, -462962962, 19004808,
    -281311844, -496646148, -512000000, -122685294, -98931452, -514285714, 21252242, -87063966,
    -453514740, -278521046, 66377316, 493827160, -113618576, 90969268, -462962962, 444444444,
    82548396, 416666666, -390625000, -67112820, 444259336, -512186948, -314736520, 405709992,
    -330454926, -432000000, -351385936, 408163266, 390625000
]
AMGM_WITNESS = [[1, ['985715105150271659346659651/10000000000000000000000000000', '405257437097425601/500000000000000000', '2000000001/400000000', '56757948112420519/8000000000000000', '7094741609252583923/1000000000000000000']]]
def cells():
    for h in (3,4,5):
        for a in combinations_with_replacement(range(0,8), h):
            if 0 < M-sum(a) < h and a.count(7) <= 1:
                yield a

@lru_cache(None)
def blocks(h):
    out=[]
    for r in range(1,h+1):
        for tags in product(range(r), repeat=h):
            if len(set(tags))==r:
                out.append(tuple(tuple(i for i,v in enumerate(tags) if v==j)
                                 for j in range(r)))
    return out

def maxprod(b):
    # Largest product on the cell by equalizing tied floors.
    s=M-sum(b)
    ans=F(1)
    for v,n in sorted(Counter(b).items()):
        ans *= (v+min(1,max(0,F(s,n))))**n
        s -= n
    return ans

@lru_cache(None)
def coeff(ds,j,s):
    def value(u):
        return prod((-1)**(d-1)*sum((-1)**k*comb(d,k)*(F(i-k)+t)**(d-1)
                    for k in range(i+1)) for d,i,t in zip(ds,j,u))
    r=len(ds)
    if r==1:
        return [value((0,))]
    if r==2:
        a,b,c,d=(value((F(i,3),1-F(i,3))) for i in range(4))
        return [a,d,3*b-F(3,2)*c-F(5,6)*a+d/3,
                    3*c-F(3,2)*b-F(5,6)*d+a/3]
    vs=[tuple(int(i in S) for i in range(r))
        for S in combinations(range(r),s)]
    out=[value(v) for v in vs]
    if r==3:
        for v,w in combinations(vs,2):
            mid=tuple(F(x+y,2) for x,y in zip(v,w))
            out.append(2*value(mid)-(value(v)+value(w))/2)
    return out

polys=defaultdict(F)
xs=list(cells())
assert len(xs)==len(DATA)==230
for a,z in zip(xs,DATA):
    mass=F(z,DEN*prod(factorial(n) for n in Counter(a).values()))
    for part in blocks(len(a)):
        ds=tuple(map(len,part))
        base=tuple(sum(a[i] for i in B) for B in part)
        for j in product(*(range(d) for d in ds)):
            b=tuple(x+y for x,y in zip(base,j))
            if tuple(sorted(b)) != b:
                continue
            s=M-sum(b)
            if not ((len(b)==1 and s==0) or 0<s<len(b)):
                continue
            for l,t in enumerate(coeff(ds,j,s)):
                polys[b,l] += mass*t

prime=polys[(M,),0]
bounds={r:max(abs(y)*maxprod(b)/M for (b,l),y in polys.items()
              if len(b)==r) for r in range(2,6)}
@lru_cache(None)
def vs(r,s):
    return tuple(tuple(int(i in S) for i in range(r)) for S in combinations(range(r),s))

def polynomial(b,c):
    r=len(b);s=M-sum(b)
    if r==2:
        def W(u):
            x,y=u
            return c[0]*y**3+c[1]*x**3+3*c[2]*x*y*y+3*c[3]*x*x*y
        return W
    V=vs(r,s)
    if r==3:
        p=tuple(v.index(1) if s==1 else v.index(0) for v in V)
        def W(u):
            L=tuple(u[i] if s==1 else 1-u[i] for i in p)
            return sum(c[j]*x*x for j,x in enumerate(L))+2*sum(
                c[j+3]*L[v]*L[w] for j,(v,w) in enumerate(((0,1),(0,2),(1,2))))
        return W
    if r==4:
        q=F(s,4);w0=sum(c[:len(V)])/len(V)
        slope=[]
        for j in range(3):
            fix=tuple(k for k in range(3) if k!=j)[:s-1]
            x=tuple(int(k in fix or k==j) for k in range(4))
            y=tuple(int(k in fix or k==3) for k in range(4))
            slope.append(c[V.index(x)]-c[V.index(y)])
        def W(u):
            return w0+sum(a*(x-q) for a,x in zip(slope,u))
        return W
    return lambda u:c[0]

def product_max(b,k,n,t):
    # All bases b_i+k_i/n are separated by integral multiples of 1/n.
    # Fill the smallest tied bases together, as in the original mesh verifier.
    res=F(1)
    for v,h in sorted(Counter(a*n+x for a,x in zip(b,k)).items()):
        res*=F(v+max(0,min(1,F(t,h))),n)**h
        t-=h
    return res/M

def exact_amgm(b,W):
    # Five affine nonnegative factors on each sign region. With positive
    # reference a, product(y) <= product(a)*(sum(y_i/a_i)/5)^5.
    # The sum is affine, so its maximum in the full cell is at a vertex.
    v=vs(4,M-sum(b)); out=F(0); seen=set()
    for sign,vec in AMGM_WITNESS:
        a=tuple(map(F,vec))
        assert sign in (-1,1) and min(a)>0
        peak=max(sign*W(u)/a[0]+sum((x+y)/z for x,y,z in zip(b,u,a[1:])) for u in v)
        out=max(out,prod(a)*(peak/5)**5/M)
        seen.add(sign)
    assert all(not any(sign*W(u)>0 for u in v) for sign in {-1,1}-seen)
    return out

def adaptive(threshold,maxdepth=7):
    W0=defaultdict(dict)
    for (b,l),q in polys.items():
        if q:
            W0[b][l]=q
    tested=0;leafmax=F(0);deep=0; bad=[]
    for b,c0 in sorted(W0.items()):
        r=len(b);s=M-sum(b)
        c=[c0.get(j,F(0)) for j in range(6)]
        W=lru_cache(None)(polynomial(b,c))
        if b==(0,5,7,7):
            bound=exact_amgm(b,W)
            assert bound<threshold
            leafmax=max(leafmax,bound)
            continue
        def visit(k,n,t,depth):
            nonlocal tested,leafmax,deep
            tested+=1;deep=max(deep,depth)
            pm=product_max(b,k,n,t)
            if depth==0:
                core=tuple(c0.values())
                if r==5:assert len(set(core))==1
            elif r==2:
                a,b0,c1,d=(W((F(k[0]+F(j,3),n),F(k[1]+1-F(j,3),n))) for j in range(4))
                core=(a,d,3*b0-F(3,2)*c1-F(5,6)*a+d/3,
                         3*c1-F(3,2)*b0-F(5,6)*d+a/3)
            else:
                V=[tuple(F(a+x,n) for a,x in zip(k,v)) for v in vs(r,t)]
                Z=[W(v) for v in V]
                core=Z[:]
                if r==3:
                    for i,j in ((0,1),(0,2),(1,2)):
                        mid=tuple((x+y)/2 for x,y in zip(V[i],V[j]))
                        core.append(2*W(mid)-(Z[i]+Z[j])/2)
            cap=max(map(abs,core))*pm
            if cap<threshold:
                leafmax=max(leafmax,cap)
                return True
            if depth==maxdepth or r==5:
                eta=tuple(F(x+F(t,r),n) for x in k)
                bad.append((b,eta))
                return False
            for j in product(range(2),repeat=r):
                tt=2*t-sum(j)
                if 0<tt<r and not visit(tuple(2*x+y for x,y in zip(k,j)),2*n,tt,depth+1):
                    return False
            return True
        if not visit((0,)*r,1,s,0):
            return False,leafmax,deep,tested,bad
    return True,leafmax,deep,tested,bad


@lru_cache(None)
def coordval(d,z,g,t,alpha):
    """Angular-coordinate block pushforward, including fine trim."""
    if not 0<=g<d:return F(0)
    ans=F(0)
    for k in range(g+1):
        for h in range(k+1):
            q=g+t-k-(z-h)*alpha
            if q>0:ans+=(-1)**k*comb(z,h)*comb(d-z,k-h)*q**(d-1)
    return (-1)**(d-1)*ans

def marked(ts,singleton=False,alpha=F(20,10**30)):
    b=tuple(int(M*t) for t in ts);u=tuple(M*t-x for t,x in zip(ts,b));rc=len(ts)
    assert min(u)>3*alpha and max(u)<1
    out={}
    for j,a in enumerate(xs):
        c=F(0)
        if len(a)<rc:continue
        for B in blocks(len(a)):
            if len(B)!=rc or singleton and len(B[-1])!=1:continue
            v=[]
            for k,C in enumerate(B):
                d=len(C); g=b[k]-sum(a[i] for i in C)
                if not 0<=g<d:break
                z=sum(a[i]==0 for i in C)
                v.append(coordval(d,z,g,u[k],alpha))
            else:
                c+=prod(v)
        if c:out[j]=F(DATA[j],DEN)*c/prod(factorial(n) for n in Counter(a).values())
    return sum(out.values())

def left_trimmed():
    z0,t0=F('.20960'),F('.39110')
    out=[]
    for i,j in [(0,0),(1,0),(2,0),(0,1),(1,1),(0,2)]:
        z,t=z0+i*F('1e-5'),t0+j*F('1e-5')
        out.append(marked((z,t,1-z-t),True))
    return out

# Direct 31 rank-five/affine constraints, plus independent core checks.
ztable={a:F(z,DEN) for a,z in zip(xs,DATA)}
def z(*a):return ztable.get(tuple(sorted(a)),F(0))
hard=[a for a in xs if len(a)==5 and 4 in a and 7 in a and 5<=sum(a)-11<=7]
assert len(hard)==19 and all(z(*a)==0 for a in hard)
for i,j in ((2,4),(3,4),(0,7)):assert z(i,j,4,7)==0
for i,j in ((0,6),(1,5),(3,3),(1,6),(2,5)):
    A=z(i,j,4,7)
    B=z(i,j,0,3,7)+z(i,j,1,2,7)
    C=z(i,j,1,3,7)+z(i,j,2,2,7)/2
    assert A==B==C
assert left_trimmed()==[0]*6
for n in (6,7):
    for i in range(n//2+1):
        t=F('.2095'); u=(i+F('.90' if n==6 else '.40'))/20
        v=(n-i+F('.95' if n==6 else '.45'))/20
        for d1,d2,d3 in ((0,0,0),(F('1e-6'),0,0),(0,F('1e-6'),0),(0,0,F('1e-6'))):
            P,Q,R=u+d1,v+d2,t+d3
            assert marked((P,Q,R,1-P-Q-R),True)==0

eps=F(1,10**30)
E=len(DATA)*F(max(map(abs,DATA)),DEN)*5**5*5*factorial(4)*M**5*eps
TV=E/M**4
assert E<F('1.368e-16') and TV<F('8.547e-22')
A0=-prime
assert A0>F('1.01286431695')
result=adaptive(A0-E-TV-F('1e-6'))
assert result[0],result
bound=result[1]
assert bound<F('1.012863258')
assert bound+E<A0-TV

def rough_volume(b, a):
    s=F(M-sum(b))
    lows=[max(0, M*a-v) for v in b]
    if max(lows)>=1:return F(0)
    s-=sum(lows)
    caps=[1-x for x in lows]
    return sum((-1)**len(J)*max(F(0),s-sum(caps[i] for i in J))**4
            for k in range(6) for J in combinations(range(5),k))/factorial(4)

KX=sum(y*rough_volume(b,F(2,15))/prod(factorial(n) for n in Counter(b).values())
       for (b,l),y in polys.items() if len(b)==5 and l==0)/(-prime)
print('K(X), [S,S] interval',KX,
   float(F('10.2067459')-(1-KX)**2),float(F('10.2073279')-(1-KX)**2))

@lru_cache(None)
def prod_on_slice(b):
    r=len(b);s=M-sum(b);ans=0
    for d in range(s):
      m=s-d
      for J in combinations(range(r),d):
        c=[v+int(i in J) for i,v in enumerate(b)]
        for h in range(r+1):
          val=F(m**(r-1+h),factorial(r-1+h))
          ans+=(-1)**d*val*sum(prod(c[i] for i in A) for A in combinations(range(r),r-h))
    return ans

T5raw=144*sum(y*prod_on_slice(b)/prod(factorial(n) for n in Counter(b).values())
       for (b,l),y in polys.items() if len(b)==5 and l==0)/M**5
KT5=T5raw/(-prime)
print('K(T5)',KT5, float(KT5))
absKT5=(abs(T5raw)+TV/20)/(-prime-TV)
print('XOR credit lower, compactified before floor loss',float(F(1,10)+F(28,225)-2*absKT5))
Braw=sum(y/(12*prod(factorial(n) for n in Counter(b).values()))
        for (b,l),y in polys.items() if len(b)==3 and max(b)<=9)
KB=(abs(Braw)+TV)/(A0-TV)
assert KB<F('.49500002')
assert 2*((F(314159,100000)**2/12-3*eps)**2-KB**2)>F('.86284')
assert F(1,10)+F(28,225)-2*absKT5>F('.185745')
print('trimmed comparison inputs and receipts:')
print('  prime raw, continuum cap, trim raw-density error:',A0,bound,E)
print('  largest depth, checked subcells:',result[2:4])
print('  K(B), K(T5), K(X) before the crop:',Braw/A0,KT5,KX)
print('  signed XOR lower absolute price:',float(2*F(28,15)*(F(1,60)+absKT5)))
# Exact old-gate comparisons after the cropped reference floor is small.
assert F(1,10)+F(28,225)-2*absKT5>F('.22155')
assert 2*F(28,15)*(F(1,60)+absKT5)<F('.06762')
trim_tol=F(1,10**14)  # d(X)<1 and the reported density/atom errors.
assert F('9.2009273')<F('10.2067459')-(1-KX+trim_tol)**2
assert F('10.2073279')-(1-KX-trim_tol)**2<F('9.2015094')
