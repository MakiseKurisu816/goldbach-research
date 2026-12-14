# Reusing the one square on the true fifth rank

This strengthens [QMP](quartic-middle-payment.md), not by adding a second square but by using its **same** cost on more of the genuine rows. The result is a supply of prime plus squarefree three- or four-prime products. It neither chooses between those two ranks nor proves that the product can be a prime.

## 1. Consequences on the fixed line

Use QMP notation, in particular $H=\mathfrak S(N)N/(2\log^2 N)$, $J_-=[N/(\log N)^8,N/2)$, and either fixed empty profile $R_X$ throughout. For all sufficiently large even $N$ we have
\[
 \boxed{\#\left\{m\in J_-:\ \mu^2(m)=1,\ 
 \omega(m)\in\{3,4\},\quad N^{.000075}<P^-m<N^{1/4},\quad
 N-m\ {\rm prime}\right\}>.10H.}                                    \tag{1}
\]
There is also a stronger bound on the original cubic subobservable:
\[
       2 C_{3,3}+4 C_{3,4}\ge .044-O_{\rm ls}(\eta^{.043}),\qquad
       C_{3,3}+C_{3,4}\ge .011-O_{\rm ls}(\eta^{.043}).                \tag{2}
\]
The proof does not rule out a prime factor of $m$ larger than $\sqrt m$. A positive mass of such rows is not by itself a positive signed contribution to $\mathbf p_X-\mathbf l_X$.

## 2. The retained square response

Keep the coefficients, the polynomial $b$, and $S$ of QMP §3 unchanged. Use ordinary monomial coefficients $b(x)=\sum_i B_i x^i$ in
\[
 F(y)=\sum_{i\ge1}\frac{B_i y^i}{i(i+1)},\qquad
 g(v)=1+F(1)-F(1-v).
\]
Here $g$ denotes just this polynomial. For $k=3,4,5$, $x_i=4t_i=4\log_m p_i$ and $v_I=\sum_{i\in I}x_i$ put
\[
 s_k(x)=\sum_{I\subseteq\{1,\ldots,k\}}(-1)^{|I|}\Lambda_I,
 \qquad
 \Lambda_I=
 \begin{cases}
 (1-v_I)\left(g(v_I)-\sum_{i\in I} b(x_i)\right),&v_I<1,\\
 0,&v_I\ge1 .
 \end{cases}                                                        \tag{3}
\]
The empty term is one. On the actual retained prime-reflected rows, $S(m)=s_k(x)+o_\eta(1)$ uniformly. In fact the divisor $d=\prod_{i\in I}p_i$ gives the QMP conditional formula with all primes of $I$ prescribed. In that calculation $h(d)/g_{\rm sieve}(d)=1+o_\eta(1)$ and dividing out $d$ leaves length exponent $(1-v_I)_++o(1)$ at the sieve scale. The residual marked mean times this length is
$\int_0^y b(v)(y-v)\,\mathrm dv/v=yF(y)$ at $y=(1-v_I)_+$. The extra exclusion of the finitely many prescribed primes costs $o_\eta(1)$ since all exceed $X$. The expression is continuous at $v_I=1$; the uniform conversion from $\log_D p_i$ to $x_i$ is valid also for $m$ near the lower end of $J_-$. The errors cost $o_\eta(1)$ in normalized counts by [CFP (2)](cubic-fourier-price.md).

Write $A_{4,k}$ for the angular restriction of $A_4$. Let
\[
    \mathcal W=H^{-1}[R_X 1_{\omega\in\{3,4\}} (A_4-S^2),P].
\]
By subtracting the **one** square on all the rows in QMP (2), keeping $A_4-S^2$ on ranks three and four, the positive part on ranks two and five, and dropping $-S^2$ on higher ranks, we obtain
\[
 \mathcal W\ge8-6.9823-1.0061-.00524
       + \Delta - O_{\rm ls}(\eta^{.043}),\qquad
 \Delta=d_5\left(\frac{2\min(A_{4,5},s_5^2)}{\ell(t_1)}\right).
                                                                    \tag{4}
\]
Indeed on rank two the square plus its defect cost exactly the budget (5) of QMP as an upper bound, including the prime row. On rank five the **new** nonnegative charge is $(A_{4,5}-s_5^2)_+$. Apply QMP (3) to this nonnegative charge, extend its integral to the full simplex, and only then write it as $A_{4,5}-\min(A_{4,5},s_5^2)$. This costs at most $1.0061-\Delta$ by QMP (7), not by subtracting one upper bound from another. All uses of fixed angular formulas have taken $N\to\infty$ first.

## 3. Two explicit pointwise certificates

Put $M=\max_i t_i$, $\Pi=\prod_i t_i$. The rational checks in §5 give
\[
 \begin{array}{ll}
  s_5\le .60 & (M\le3/8),\\
  s_5\ge-.40 & (M\ge1/2),\\
  A_{4,k}-s_k^2\le .32 & (k=3,4).
 \end{array}                                                        \tag{5}
\]
These are response inequalities at the limiting coordinates, not an independent distributional assumption.

For $M\le3/8$, $A_{4,5}\ge768\Pi$. In fact the density of the sum of independent centered uniforms of lengths $t_i$ at zero is at least 2 whenever $M\le1/2$. Moving length from a shorter interval to a longer one, keeping their sum fixed and the longer length at most $1/2$, only decreases central concentration. For two lengths $a\ge b>0$ with fixed sum the mass within $[-v,v]$ is $2v/a$ if $2v\le a-b$, $1-(a+b-2v)^2/(4ab)$ if $a-b<2v<a+b$, and one thereafter. These formulas prove the assertion for two intervals, and convolution with a symmetric unimodal law preserves the comparison by the layer-cake formula applied to the translated interval mass. Iterate to lengths $(1/2,1/2,0,0,0)$ and pass to the density at zero. For $M\ge1/2$ this density is exactly $1/M$ by convolution with the largest uniform. Use QMP (6) in both cases.

On the disjoint regions $E_+=\{M\le3/8\}$ and $E_-=\{1/2\le M\le2/3\}$ take respectively $c=640,-720$. We have on each region
\[
      \min(A_{4,5},s_5^2)\ \ge\ 2c\Pi s_5-c^2\Pi^2 .                \tag{6}
\]
For the square this follows by completing it. For the other term, $2c s_5\le768$ on the first region and $\le576$ on the second, by (5) and the indicated signs of $c$. Before using this possibly signed minorant replace $2/\ell(t_1)$ by the smaller constant $2/(153/256)$ on the nonnegative minimum. The two regions will give $\Delta>.038$.


## 4. Integrating the signed minorants

Use the uniform law on the un-ordered unit simplex of five coordinates, with expectation $\mathbb E$. The normalized angular integral in (6) has factor $1/(5!\,4!)=1/2880$ after canceling $\Pi$. For $E=E_+,E_-$ we need only $(\mathbb E[1_Es_5],\mathbb E[1_E\Pi])$.

For $j$ specified coordinates larger than $h\ge1/4$ put $u=1-jh$. They never occur in a contributing nonempty subset $I$. When measuring $E_+$, begin by **truncating** (3) after subset size two: this agrees there since any three coordinates sum to at least $1/4$. Use this same truncated function throughout inclusion-exclusion, including the unrestricted term. For $E_-$ one specified coordinate is at least $1/2$ and all four remaining subset sizes are retained. In every case used below $u\ge1/4$.

Define $J(h,j,n)=(s,d)$ as the two expectations including the indicator of those $j$ restrictions, with (3) truncated after subset size $n$. Then
\[
 \begin{split}
 s &=u^4+\sum_{a=1}^{\min(n,5-j)}
 \frac{(-1)^a24\binom{5-j}a}{4^a(a-1)!(4-a)!}
    \int_0^1 v^{a-1}(u-v/4)^{4-a}(1-v)
       \left(g(v)-a\sum_i \frac{B_i v^i}{\binom{i+a-1}i}\right)\mathrm dv,\\
 d &=\sum_{i=0}^j\frac{24\binom ji}{(9-i)!}h^i u^{9-i}.
 \end{split}                                                       \tag{7}
\]
Indeed translate the $j$ coordinates by $h$; the remaining simplex has total $u$. For $a=|I|$, integrate first at fixed $v=4\sum_{i\in I}t_i$ with the two simplex volume factors, including density $24$ and Jacobian $1/4$. Conditional on this sum, a marked $x_i$ has $r$th moment $v^r/\binom{r+a-1}r$; this includes $a=1$. The product expectation follows by expanding the $j$ shifted factors and using the elementary simplex integral of monomials. Thus the two desired pairs are
\[
 J_+=\sum_{j=0}^2(-1)^j\binom5j J(3/8,j,2),\qquad
 J_-=5(J(1/2,1,4)-J(2/3,1,4)).
\]
Here $J_\pm$ denote pairs in this display only, not the physical intervals. If $J_\pm=(s_\pm,d_\pm)$, the lower bound for $\Delta$ is
\[
 \frac{2}{(153/256)2880}
  \big(1280s_+-640^2d_+-1440s_- -720^2d_-\big)>.038 .
\]
This proves $\mathcal W\ge.04436-O_{\rm ls}(\eta^{.043})$ by (4), hence (2) by QMP (6).

To get (1), remove $P^-m\le N^{.000075}$ from the lower bound on $\mathcal W$ by charging at most $A_4$ there. At fixed $\eta$ the limiting angle is $t_1\le.000075$ up to a vanishing boundary layer. At ranks three and four, QMP (6) gives $A_{4,3}\le48\prod t_i$ and $A_{4,4}=192\prod t_i$. Under the uniform simplex law at rank $k$, $\Pr(\min t_i\le h)\le k(k-1)h$ by the union bound. Thus by CFP (2) the removed price is at most
\[
  4\left(\frac{48\cdot6}{3!\,2!}
        +\frac{192\cdot12}{4!\,3!}\right).000075=.012 .
\]
At rank four $P^-m\ge N^{1/4}$ is impossible. At rank three on this range $S=1$ exactly and $A_{4,3}\le1$: in the subset sum only the empty set and singletons can contribute since the smallest pair product exceeds $\sqrt m$. So this upper part can be discarded from the lower bound for free. The last assertion of (5) now gives a lower bound $(.04436-.012)/.32=.101125$ for the limiting count normalized by $H$. For all sufficiently small fixed $\eta$ the rows in (1) already meet the empty-profile constraint. Taking $\eta\downarrow0$ and retaining a strict margin proves (1).

## 5. Reproducible integer certificate

The code calculates (7) by polynomial integration. For (5) it boxes sorted $x_i$ in intervals $[z_i/m,(z_i+1)/m]$ with $m=2^n$. Endpoints at integer cuts may be treated by continuity. In the first case only subsets of size one or two can enter and the largest $x_i$ is at most $3/2$. In the second case the largest $x_i$ never enters; clip each remaining $x_i$ at one, which does not change the expression, and bound over the whole four-cube without a sum restriction. In the last cases bound $s_k$ from below and square its nonnegative part. For rank three the exact polynomial pieces are
$A_{4,3}=1+\sum_i[(x_i/2-1)_+^4-(1-x_i/2)_+^4]$, each summand increasing. For rank four use $A_{4,4}=(3/4)\prod_i x_i$.

The tables enclose $Qb,Qg$ by extrema of local Bernstein coefficients with integer outward rounding. For a subset of size $k$, $r=\sum_{i\in I}z_i<m$, bound $m(1-v_I)_+$ by $[b,a]=[(m-r-k)_+,m-r]$. On its active part the argument of $g$ is covered by cells indexed $r,\ldots,m-b-1$; if it can be inactive, $b=0$ already includes the zero contribution. Thus the integer $t$ in the recursion bounds $mQ\,s_k$ in the indicated direction. All cells not certified directly are bisected in every coordinate; sorted positions retain their multiplicities in the subset sum.


```python
from fractions import Fraction as F
from math import comb as C, factorial as fac
def plus(*P):
    return [sum(v[i] for v in P if i<len(v)) for i in range(max(map(len,P)))]
def times(a,b):
    p=[F(0)]*(len(a)+len(b)-1)
    for i,u in enumerate(a):
        for j,v in enumerate(b): p[i+j]+=u*v
    return p
def powr(a,n):
    p=[1]
    for _ in range(n): p=times(p,a)
    return p
def sc(d,u):return [d*x for x in u]
def integ(v,offset):return sum(F(x,i+offset) for i,x in enumerate(v) if x)
z=[1,-1]

c=[271,-53,1997,-2378,5223,-3277,4170,-200]
B=plus(*[sc(F(v*C(8,j),1000),[0]*j+powr(z,8-j)) for j,v in enumerate(c,1)])
G=[0]+[B[j]/(j*(j+1)) for j in range(1,len(B))]
T=sum(G)
g=plus([1+T],*[sc(-a,powr(z,j)) for j,a in enumerate(G)])

def J(h,j,n):
 u=1-h*j; s=u**4
 for a in range(1,min(n,5-j)+1):
    l=times(z,[g[i]-a*B[i]/C(i+a-1,i) for i in range(len(B))])
    s+=F((-1)**a*24*C(5-j,a),4**a*fac(a-1)*fac(4-a))*integ(times(l,powr([u,F(-1,4)],4-a)),a)
 d=sum(F(24*C(j,i),fac(9-i))*h**i*u**(9-i) for i in range(j+1))
 return s,d
def score(rows,t):
 return 2/F(153,256)/2880*sum(c*(2*t*s-t*t*d) for c,(s,d) in rows)
def pos(h,t):
 return score([((-1)**j*C(5,j),J(h,j,2)) for j in range(3)],t)
def neg(h,t):
 return score([(5,J(F(1,2),1,4)),(-5,J(h,1,4))],-t)
def bern(p,n=9):
 return [sum(F(C(j,i),C(n,i))*x for i,x in enumerate(p[:j+1])) for j in range(n+1)]
def split(c):
 a,b=[],[]
 while c:
    a.append(c[0]);b.append(c[-1])
    c=[(x+y)/2 for x,y in zip(c,c[1:])]
 return a,b[::-1]

from itertools import combinations,combinations_with_replacement
Q=10**7
def levels(p,n=10):
    x=[bern(p)]
    out=[]
    for i in range(n+1):
        out.append(([int(min(c)*Q)-1 for c in x],[int(max(c)*Q)+1 for c in x]))
        x=[c for w in x for c in split(w)]
    return out
BL=levels(B);GL=levels(g)

from math import prod
def test(z,n,kind):
    positive=kind==5
    m=1<<n
    if positive and (sum(z)>4*m or sum(z)+5<4*m or 2*z[-1]>=3*m):return
    if kind in (3,4):
        if sum(z)>4*m or sum(z)+kind<4*m:return
        if kind==3:
            A=16*m**4+sum(max(0,i+1-2*m)**4-max(0,2*m-i-1)**4 for i in z)
        else:A=12*prod(i+1 for i in z)
        if 25*A<=8*16*m**4:return
    B0,B1=BL[n];G0,G1=GL[n]
    t=m*Q
    for k in (range(1,3) if positive else range(1,5)):
        for I in combinations(z,k):
            r=sum(I)
            if r>=m:continue
            a=m-r; b=max(a-k,0)
            if bool(k%2) != positive:
                u=max(G1[r:m-b])-sum(B0[i] for i in I)
                t+=(-1)**k*(a if u>0 else b)*u
            else:
                u=min(G0[r:m-b])-sum(B1[i] for i in I)
                t+=(-1)**k*(b if u>0 else a)*u
    if kind in (3,4):
        if (25*A-128*m**4)*Q**2<=25*16*m*m*max(0,t)**2:return
    elif (5*t<=3*m*Q if positive else 5*t>=-2*m*Q):return
    assert n<10
    for i in range(1<<len(z)):
        y=tuple(2*q+((i>>j)&1) for j,q in enumerate(z))
        if list(y)==sorted(y):test(y,n+1,kind)
for k in (3,4):
    for z1 in combinations_with_replacement(range(4),k):test(z1,0,k)
for j in range(6):test((0,)*(5-j)+(1,)*j,0,5)
test((0,)*4,0,0)
v=pos(F(3,8),640)+neg(F(2,3),720)
assert v>F(38,1000)
```
