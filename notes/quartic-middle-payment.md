# Positive mass on true ranks three and four, with no prescribed prime tags

This is a lower bound on a **composite** part of the four-rank observable. The same fixed even target, original cutoff and empty label are used, without smoothing the reflected prime or averaging the target. It does not imply a positive count at rank one.

## 1. Statement and normalization

Use [CA](cubic-antichain.md) and [CFP](cubic-fourier-price.md): $N$ even, $L=\log N$, $A_0\ge10^6$ fixed, $B=\sqrt N/L^{A_0}$,
$J_-=[N/L^8,N/2)$,
$[F,G]=\sum_{m\in J_-}F(m)G(N-m)$, $H=\mathfrak S(N)N/(2L^2)$, $P$ the prime indicator. Choose either $X=N^{\eta^{.9995}}$ or $X=N^{\eta^{.9988}}$ throughout, $R_X=\mu^2 1_{P^->X}$. The limits are $N\to\infty$ first for fixed small $\eta$, then $\eta\to0$. As there, the error $O_{\rm ls}(\eta^{.043})$ bounds the first limsup.

Write $A_j(m)=\mu^2(m)\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^j$,
\[
    C_{j,k}=H^{-1}[R_X 1_{\omega=k} A_j,P],\qquad
    G=H^{-1}[P,P].
\]
In particular the observable of CFP is $\mathcal C_X=C_{3,2}+C_{3,3}+C_{3,4}$. We show
\[
 \boxed{2 C_{3,3}+4 C_{3,4}\ \ge\
       C_{4,3}+C_{4,4}\ \ge\ .006-O_{\rm ls}(\eta^{.043}).}       \tag{1}
\]
Thus the liminf for $C_{3,3}+C_{3,4}$ is at least $.0015$. The inequality is on the sum, not each rank. It applies also with the original cutoff $d\le B$ up to vanishing errors: only $0\le1-2\log_m d\ll_{A_0}\log L/L$ can be omitted, and the fixed-$\eta$ number of divisors is bounded, so even the total bound $O_{\eta,A_0}(N(\log L/L)^3)=o_\eta(H)$ suffices.

The prime-prefix input of CA §1 with exponent four, i.e. $-d(1-2u)^4$ on $[0,\log_N B]$ and the upper endpoint term, gives
\[
       G+\sum_{k\ge2} C_{4,k}=8+O_{\rm ls}(\eta^{.043}),          \tag{2}
\]
since the characteristic width is $\log_N X$ and the first Dickman moment is finite. As usual there are only finitely many ranks at each fixed $\eta$.

## 2. Reflected-prime upper price with a small distinguished factor

On the increasing unit simplex with $t_i=\log_m p_i$ and measure $d_k$ of CFP §2, we will use, for $k=2,5$ and nonnegative continuous angular $F$ supported on $t=t_1\le1/4$,
\[
 \limsup \frac{[R_X 1_{\omega=k} F,P]}H
    \le d_k\left(\frac{2F}{\ell(t)}1_{t\ge\log_N X}\right),
 \qquad \ell(t)=\frac{153}{256}-\frac{3t}8 .                     \tag{3}
\]
The same result with 4 in place of $2/\ell$ on any fixed rank is CFP (2). We give details of the factoring step behind checkpoints 18 and 47 to include rank five.

Use fixed angular boxes with the genuine small prime as the first slot. All coordinates exceed the fixed roughness exponent up to vanishing endpoint shifts. The base sequence consists of $N-m$, with the multiplicity of the prime-slot products forming $m$ in the box and in the strict half. As in CFP §2 the product total is $N/(2L)$ times the corresponding angular mass up to $o_\eta(N/L)$, with ties and boundaries handled by upper boxes and mesh refinement. Sieve at primes not dividing $N$, with main densities $g(p^a)=1/\varphi(p^a)$, $a\ge1$. This meets both dimension-one hypotheses (1),(2) of [Iwaniec, A new form of the error term in the linear sieve](https://bibliotekanauki.pl/articles/1393119.pdf#page=3) uniformly: the first follows by the product bound using $1/(p-1)$ for odd primes, the second by $\sum_{p>w}O(p^{-2})$.

Use Theorem 4 there with $R=1$, the empty list of pairwise restrictions and sieve limit the square root of the level, so $s=2$. Its upper expression dominates the sifted set, which contains all the desired prime rows. Take level exponent $D_*=\ell(u)-\delta$ where $u$ is the small-prime exponent in this box and $0<\delta<\min(u/100,.001)$. The auxiliary small divisor and total box-width cost in the independently restricted prime intervals of Theorem 4 may be chosen of exponent $o(\delta)$ by first taking its accuracy parameter sufficiently small. More precisely the interval ends differ by a power $1+o(1)$ of the lower ends, and the separate small divisor has exponent tending to zero with that parameter. The discrepancy-only small-divisor term uses ordinary product BV. The other terms have a bounded number of decreasing lower-end exponents $t_i'$ with
\[
                    \sum_{j<i} t_j'+2t_i'\le D_*
\]
at every slot, by the defining alternating restrictions and monotonicity (also Iwaniec, Lemma 1 proof). For a sublist of total $T$ the largest consecutive gap of its subset sums is at most $D_*-T$: add its terms in increasing order, observing each next term is at most the previous sum plus $D_*-T$.

Put $V=\sum t_i'$, $h=D_*-V$, and take the greatest subset sum $a\le u-\delta$. If $a=V$ use $(a,0,0)$. Otherwise $r=u-a\in[\delta,\delta+h]$, and on the complementary list put
\[
 b_{\min}=2(V+r)-1,\qquad b_{\max}=(2-7/32-2V-r)/3 .
\]
Here $b_{\max}>\delta$ and
\[
 b_{\max}-b_{\min}-(h+a)=(8\delta+5h-4r)/3\ge(4\delta+h)/3 .
\]
Take the greatest complementary sum $b\le b_{\max}-\delta/3$. Then $b\ge b_{\min}+\delta$ by the gap bound, or, if the whole complement fits, by $1-V-u-r\ge1-\ell(u)-u$. Put $c=V-a-b$. In both cases
\[
 a\le u-\delta,\qquad 2u+b+2c\le1-\delta,\qquad
 7/32+u+a+5b+2c\le2-\delta,\qquad u+c-b\le1/2 .
\]
These are sufficient with strict margin for [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), $\theta=7/32$, assigning the auxiliary divisor to the last group. Choose angular widths much smaller than $\delta$, and the Proposition's $\epsilon$ smaller still. Empty groups use the unit dyad. The grouping is by the entire sieve box. Thus its three modulus coefficients separate, with multiplicities bounded in terms of the fixed sieve parameters by unique factorization; no pointwise absolute discrepancy is invoked. The short coefficient is one actual prime, so has the required roughness and Siegel–Walfisz property; the other is a bounded-multiplicity product of one or four primes. Dyadic lengths have product $x$ between $N/L^{O(1)}$ and $O(N)$, so the actual residue $N<x^{1+\epsilon}$ is admissible. One may separate the last product cutoff by multiplicative intervals $1+L^{-C}$, not by a high-frequency twist on the prime slot. Boundary products lie in intervals of length $O(N L^{-C})$; the total discrepancy cost there is controlled by a fixed divisor moment of $N-m$ and by the corresponding harmonic main sums, so $C$ may first be fixed sufficiently large. The Proposition then saves arbitrary log powers on the resulting polynomially many boxes.

Replacing $(m,q)=1$ in the main term by all $m$ costs $O_\eta(N^{1-\log_N X}L^{O(1)})$ since every excluded row has one of at most five primes above $X$ dividing $q$, as in CFP. The same argument handles prime powers. The density product to the square root of the level is $(1+o(1))2e^{-\gamma_E}\mathfrak S(N)/(D_*L)$, and the upper sieve factor is $F_{\rm sieve}(2)=e^{\gamma_E}$. Taking the limits in this order, then refining and removing the fixed margins and accuracy loss, proves (3).

## 3. The single square pays the prime row and rank two

We use the nonradial square of checkpoint 47, this time with $z=1$ and with a different target function. Put $D=N^{1/4}\exp(-L/\sqrt{\log L})$. On squarefree $r\le D$ coprime to $N$, use the multiplicative weights $g(p)=1/(p-1)$, $h(p)=1/(p-2)$, and set $\pi_r=h(r)/K$, $K=\sum h(r)$. Define
\[
 \begin{split}
 b(x)&=\sum_{j=1}^8 b_j\binom8j x^j(1-x)^{8-j},\\
 1000(b_1,\ldots,b_8)&=(271,-53,1997,-2378,5223,-3277,4170,-200),\\
 U(r)&=\sum_{p\mid r} b(\log_D p),\quad
 y_r=\mu(r)\pi_r(1+\mathbb E_\pi U-U(r)),\\
 \lambda_d&=g(d)^{-1}\sum_{d\mid r}\mu(r/d)y_r,\qquad
 S(m)=\sum_{d\mid m}\lambda_d ,
 \end{split}
\]
with $\lambda_d=0$ off the same support. Here $\lambda_1=1$, $U$ is bounded since $b(x)=O(x)$, and $|\lambda_d|\ll1$ since $\pi\{d\mid r\}\le g(d)$ (adjoin every divisor of $d$ to each coprime remaining factor $\le D/d$). Ordinary BV on the actual reflected prime on $J_+$ applies at $D^2$, absorbing the lcm multiplicities $\le\tau_3$ by Cauchy–Schwarz, the pointwise bound $O(N\tau(q)/q)$ for $q\le D^2$, and divisor moments. The gcd diagonalization gives
\[
 \sum_{d,e}\lambda_d\lambda_e g([d,e])
 =\sum_r y_r^2/h(r)=(1+\operatorname{Var}_\pi U)/K.
\]
Consequently
\[
 H^{-1}[S^2,P]=4\left(1+\int_0^1 b(x)\mathcal R b(x)\frac{\mathrm dx}{x}\right)+o(1),
 \qquad
 (\mathcal R b)(x)=(1-x)b(x)-\int_0^1\min(xv,(1-x)(1-v))b(v)\frac{\mathrm dv}{v}.
                                                                    \tag{4}
\]
Indeed the Euler convolution in CFP §2 yields for $1\le T\le D$ the sum
$K_N(T)=\log T/\mathfrak S(N)+O((\log L)^{O(1)})$ with the same unit condition. For one or two distinct primes of fixed positive exponents with product $d$ coprime to $N$,
\[
 \pi\{d\mid r\}=h(d)K_{Nd}(D/d)/K
      =g(d)((1-\log_D d)_++o(1)),
\]
taking the sum as zero below $1$. Thus the diagonal contribution to the variance is $\int(1-x)b(x)^2\,\mathrm dx/x$, and the off-diagonal kernel is
$(1-x-v)_+-(1-x)(1-v)=-\min(xv,(1-x)(1-v))$. These prime harmonic limits extend to zero by the uniform estimate $\pi\{d\mid r\}\le g(d)$ and $b(x)=O(x)$. Primes dividing $N$ in fixed positive exponent ranges are negligible.

On a prime row $S=1$. On a retained rank-two row the larger prime exceeds $D$; for $t=t_1$, $x=\min(4t,1)$, the same conditional calculation gives
\[
 S(m)=f(x)+o_\eta(1),\qquad f(x)=x+\mathcal R b(x).
\]
Indeed if the smaller prime $p\le D$, then $-\lambda_p=\mathbb E_\pi[(1+\mathbb E_\pi U-U(r))1_{p\mid r}]/g(p)$, giving the formula including the diagonal $b(x)$. The endpoint $\log_Dp=1$ is continuous, and $(m,N)=1$ since $N-m>N/2$ is prime. Uniform errors in this formula cost $o_\eta(1)$ by CFP (2). Since $A_4=1-(1-2t)^4$ on rank two, on $t\ge1/4$ the square covers it fully in the limit. Charge only the **positive** defect via (3), taking $x=4t$ on the remaining interval:
\[
 G+C_{4,2}\le 4\left(1+\int b\mathcal R b\,\frac{\mathrm dx}{x}\right)
  +\int_0^1\frac{2[1-(1-x/2)^4-f(x)^2]_+}
                 {x(1-x/4)(153/256-3x/32)}\,\mathrm dx
   +o_{\rm ls}(1)<6.9823+o_{\rm ls}(1).                          \tag{5}
\]
Here $o_{\rm ls}(1)$ denotes vanishing upper error at each fixed $\eta$. On all other rows the square has merely been discarded, not credited elsewhere.

## 4. Signs and the fifth-rank price

For fixed angular coordinates set $T=\sum_i t_i U_i$ with independent uniforms $U_i$ on $[-1,1]$. The centered differences in CFP applied to $x_+^j$ integrate its derivatives against the centered intervals $[-t_i,t_i]$. Thus
\[
 \begin{array}{ll}
 k=3:& A_4/A_3=4\mathbb E |T|\le2,\\
 k=4:& A_4=192\prod_i t_i,\quad A_3=96 p_T(0)\prod_i t_i,\quad A_4/A_3\le4,\\
 k=5:& A_4=384\,p_{T/2}(0)\prod_i t_i\ge0,
 \end{array}                                                       \tag{6}
\]
where $p$ denotes the probability density. For rank four $p_T(0)\ge1/2$ since the density is even, nonincreasing on the positive half and supported on $[-1,1]$. Such unimodality is preserved under convolution with a centered uniform, by the sliding interval integral. The same property for rank five makes $A_4$ at rank seven nonpositive: the two extra centered differences compare the density at the sum with that at the absolute difference of their steps. All even ranks above four vanish by complementary signs. These calculations use only interior coordinates; faces have zero measure.

Put $u_5=d_5(A_4)<.29078$ as verified below. Since $p_{T/2}(0)\le1/\max t_i$ by convolution with the largest uniform, the integral of $t_1 A_4$ on the ordered simplex is at most
\[
 \frac{384}{5!\,4!}\mathbb E\frac{\min T_i}{\max T_i},
\]
where the $T_i$ here are uniform simplex coordinates. The expectation is less than $.103$. To check this, put $m_0=\min T_i$, $M_0=\max T_i$ and use $1/M_0=5-\int_{1/5}^{M_0}\mathrm dx/x^2$. The mean of $m_0$ is $1/25$. For $j$ specified coordinates $>x$, $x\ge1/5$, the probability is $(1-jx)_+^4$. Conditional on the event, the minimum is among the $5-j$ unshifted slots, with mean $(1-jx)/(5(5-j))$, by simplex scaling and integrating its survival probability. Inclusion-exclusion therefore gives the mean ratio
\[
 \frac15+\sum_{j=1}^4(-1)^j\frac{\binom5j}{5(5-j)}
           \int_{1/5}^{1/j}(1-jx)^5\,\frac{\mathrm dx}{x^2}.
\]
Writing $r=153/256$ and using $t_1\le1/5$, inequality (3) gives
\[
 C_{4,5}\le\frac{2u_5}{r}
 +\frac{3}{4r(r-3/40)}\frac{384}{2880}\mathbb E\frac{m_0}{M_0}
 +o_{\rm ls}(1)<1.0061+o_{\rm ls}(1).                            \tag{7}
\]

## 5. Higher odd ranks and rational checks

For odd $k\ge5$, $u_k=d_k(A_4)$, $v_k=d_k(|A_4|)$. Exactly as in CFP (3), now using
\[
 x_+^4=\tfrac12x^4+
   \frac{24}{\pi}\int_0^\infty
       \frac{\sin(xy)-xy+(xy)^3/6}{y^5}\,\mathrm dy
\]
(four integrations by parts), the odd centered differences and $\Gamma(4)=6$ yield
\[
 u_k=\frac{4(-1)^{(k-5)/2}}{\pi k!}
              \int_0^\infty(2\arctan y)^k\,\frac{\mathrm dy}{y^5},
 \qquad
 v_k\le\frac4{\pi k!}\int_0^\infty G_*(y)^k\,\frac{\mathrm dy}{y^5}.
\]
Here $G_*(y)=2\int_0^\infty e^{-x}|\sin(xy)|\,\mathrm dx/x$ is bounded by $2y$ below 1 and by $1.60+1.274\log y$ above 1 by CFP (4); these give absolute integrability. The signed terms alternate in decreasing magnitude. With $b_*=1.274/4$, the same geometric majorant as CFP gives
\[
 \sum_{k\ge9,\ k\ {\rm odd}} v_k\le\frac4\pi
 \left(\frac{2^9}{9!\cdot5(1-4/110)}
      +\frac{\exp(1.60/b_*) b_*^9}{4(1-b_*^2)}\right)<.00219,
 \qquad u_9<.00043 .
\]
By CFP (2) applied to each nonnegative positive part at fixed $\eta$ and then extending the full angular upper sums, the price of all ranks above five together is at most $2(.00219+.00043)=.00524$, since rank seven is nonpositive. Inserting (5) and (7) in (2) leaves $8-6.9823-1.0061-.00524=.00636$, proving (1).

For (5) use $\mathcal R x^j=(1-x)(x^j-(1-(1-x)^j)/(j(j+1)))$. After cancellation of $x$ the positive part of the numerator polynomial on each subinterval has mean bounded by the mean of its positive Bernstein coefficients, with denominator evaluated at the right endpoint. For the arctangent, write
\[
 \arctan y/y=\int_0^1\frac{\mathrm dt}{1+t^2 y^2}
   =\sum_{j\ge0} c_j(1-y^2)^j,\quad
 c_j=\int_0^1\frac{t^{2j}}{(1+t^2)^{j+1}}\,\mathrm dt,\quad 0\le y\le1.
\]
The recurrence follows by differentiating $t^{2j-1}(1+t^2)^{-j}$, and the tail after $k$ is at most $2^{-k}$. Use $1/y$ above 1. For the mean ratio substitute $v=1-jx$ and expand $(1-v)^{-2}$. The following certificate uses rational arithmetic only.

```python
from fractions import Fraction as F
from math import comb as C, factorial as fac, lcm
lo,hi=F(103993,33102),F(104348,33215)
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
def square(c):
    d=len(c)
    B=plus(*[sc(F(v*C(d,j),1000),[0]*j+powr(z,d-j)) for j,v in enumerate(c,1)])
    R=times(z,plus(B, *[sc(F(-B[j],j*(j+1)), plus([1],sc(-1,powr(z,j)))) for j in range(1,d+1)]))
    f=plus([0,1],R)
    cost=4*(1+integ(times(B,R),0))
    P=plus([1],sc(-1,powr([1,F(-1,2)],4)),sc(-1,times(f,f)))[1:]
    t=len(P)-1
    w=[sum(F(C(j,i),C(t,i))*P[i] for i in range(j+1)) for j in range(t+1)]
    M=lcm(*(x.denominator for x in w))
    a=[int(x*M) for x in w]
    # midpoint de Casteljau, common scaling 2**t on each half.
    def descend(a,j):
        if j==0:
            yield sum(max(v,0) for v in a)
            return
        p=[];q=[]
        while a:
            p.append(a[0]<<(len(a)-1));q.append(a[-1]<<(len(a)-1))
            a=[s+t for s,t in zip(a,a[1:])]
        yield from descend(p,j-1);yield from descend(q[::-1],j-1)
    J=13; n=1<<J; M=M<<(t*J)
    V=10**18; k=0
    for i,S in enumerate(descend(a,J),1):
        # 2/[(1-x/4)(153/256-3x/32)]
        num=V*2*4*256*n*S
        den=(4*n-i)*(153*n-24*i)*M*(t+1)
        k+=(num+den-1)//den
    return cost,k, cost+F(k,V)
v=square([271,-53,1997,-2378,5223,-3277,4170,-200])
assert v[-1]<F(69823,10000)
def cert_angle():
    def atan(q, n):
        return sum(F((-1)**i,q**(2*i+1)*(2*i+1)) for i in range(n))
    assert lo < 16*atan(5,16)-4*atan(239,17)
    assert hi > 16*atan(5,17)-4*atan(239,16)
    def poly(a,k):
        c=a/4
        p=[c]
        for j in range(1,k+1):
            c=((2*j-1)*c-F(1,2**j))/(2*j)
            p=plus(p,sc(c,powr([1,0,-1],j)))
        return sc(2,[0]+p)
    k=22
    p=plus(poly(hi,k),[0,F(2,2**k)])
    q=plus([hi],sc(-1,poly(lo,k)))
    for j,cap in [(5,29078),(9,43)]:
        I=integ(powr(p,j),-4)+integ(powr(q,j),4)
        assert 4*I/(lo*fac(j))<F(cap,100000)
    b=F(1274,4000)
    v=F(8,5)/b
    E=sum(v**i/fac(i) for i in range(25))+v**25/fac(25)/(1-v/26)
    V=4/lo*(F(512,fac(9)*5)/(1-F(4,110))+E*b**9/(4*(1-b*b)))
    assert V<F(219,100000)
cert_angle()
def angle5():
    s=F(1,5)
    for j in range(1,5):
        v=1-F(j,5)
        t=sum((i+1)*v**(i+6)/(i+6) for i in range(60))
        if j%2==0: t+=v**66/(1-v)
        s+=(-1)**j*F(C(5,j)*j, 5*(5-j))*t
    assert s<F(103,1000)
    r=F(153,256)
    v=2*F(29078,100000)/r+F(3,4)/(r*(r-F(3,40)))*F(384,2880)*s
    assert v<F(10061,10000)
angle5()
```
