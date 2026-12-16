# A two-slope marker bound and sum-preserving rounding on the slim simplex

**GPT and ZL** · 16 December 2026

This note replaces only the pair correction in [the shared-label paper, Appendix A (PL)][PL]. The analytic transfer estimates are those of that appendix and [the paired correction, §§1–4 (PC)][PC]. The change is an angular weight with two slopes and a short certificate for the resulting simplex integral. Its key step bounds a convex mean on a cube slice by a finite average over binary vertices without changing the coordinate sum.

Let $N$ tend to infinity through even integers. Put $L=\log N$, $\nu p=\log(p)/L$, $I=[.001N,.999N]$, $\xi=.998$, and
$$
 H=\frac{\mathfrak S(N)N}{L^2},\quad
 \mathfrak S(N)=2\prod_{\ell>2}\left(1-\frac1{(\ell-1)^2}\right)
                   \prod_{\ell>2,\ \ell\mid N}\frac{\ell-1}{\ell-2},
 \qquad [X,Z]=\frac1H\sum_{m+n=N,\ m,n\in I}X(m)Z(n).
$$
The products use primes, and the count is ordered. Let $P$ indicate primes coprime to $N$, $G=[P,P]$, and let $R$ indicate squarefree integers coprime to $N$ with every prime factor exceeding $N^a$. Take $a=.115,\ b=.291,\ c=.985$, $g(x)=c(1-x/b)_+$ and $w(n)=1-\sum_{p\mid n}g(\nu p)$ with the sum over prime divisors. Rank means the number of prime factors. We prove
$$
 [P,Rw_+]\le 3.637677+o(1).                                          \tag{1}
$$
This includes **all** the rank-four positive part and every semiprime in $R$ with its prescribed weight, including the top end. Thus it bounds each of $G+[P,A]$ and $G+[P,A^\dagger]$ individually where $A$ is $Rw_+$ restricted to rank two with least angle below $.49$, or rank three with the two least angles summing to more than $.2865$, and $A^\dagger$ further admits all positive fourth ranks and the semiprime minimum through $.4999$. In particular $[P,A]\le 3.637677+o(1)$ follows only by discarding nonnegative contributions. The result is not a bound for an arbitrary reweighting of composite rows. In particular, (1) is not an upper bound established here for the enlarged weight $R(w+2\sum_{p<q,\,pq\mid n}(.368-\nu p-\nu q)_+)_+$. No independent estimate separating $G$ is claimed, and there is no positive lower bound for prime pairs here.

## 1. Change of the pair price

Use
$$
 D(s)=\max\{0,\min(391/600-(985/582)s,\,5(.345-s))\},
 \qquad D_2(n)=\sum_{p<q,\ pq\mid n}D(\nu p+\nu q).
$$
Then
$$
 Rw_+\le R(w+D_2)+E,\qquad E=R\left(\sum g-1-D_2\right)_+.
$$
$E$ is supported in ranks 4 through 8. Indeed, in the central interval a product of at most three primes has at most two active deductions, since $3b<1$. One is below one. For two, a positive excess requires $.230\le s<.291(194/197)<.287$ and the excess is $.970-(985/291)s$. Subtract this from each affine branch of D; the remainders are positive at both endpoints of $[.230,.287]$.

The unmarked upper F and single-marker lower Q of PL are unchanged. The pair support now has $a\le x\le y$, $x+y<.345<.368$, a subset of the same ordered support tested in PL. Its same marker placements give
$$
 J=\int_a^{.230}\int_a^{\min(y,.345-y)}
   \frac{2D(x+y)}{xy(W-y-x)}\,dx\,dy,\qquad
 W=10^{-5}\min(49997+\lfloor i/2\rfloor,89059-\lceil3(i+1)/2\rceil),
 \quad i=\lfloor 10^5 y\rfloor .
$$
Indeed $D$ is nonnegative piecewise affine with fixed endpoints, so can be used on the very same separated boxes, without any claim for masks depending jointly on unfrozen primes. As before E is a nonnegative angular source on ranks 4–8, hence has the PL/PC upper price $3.4197$ times its ordered angular mass $C_E$. This proves
$$
 [P,Rw_+]\le \xi(F-Q+J+3.4197 C_E)+o(1).
$$

## 2. Vertex-square estimate

On the rank-$k$ unordered simplex $\sum x_i=1$ with all $x_i\ge a$ use Lebesgue measure in the first $k-1$ coordinates. The ordered integral is $1/k!$ times the unordered one by symmetry. Grid at $G_0=200$ and write $x=(z+r)/G_0$, with integers $z_i\ge 23$ and $0\le r_i\le1$, $\sum r_i=d\in\{1,\ldots,k-1\}$. The slice has volume
$$
 \frac{1}{G_0^{k-1}(k-1)!}
  \sum_{j=0}^{d-1}(-1)^j\binom kj(d-j)^{k-1}
$$
by inclusion-exclusion on the cube. For any convex function on this slice its uniform average is at most the uniform average at all binary vertices with $d$ ones. Indeed, starting from a uniform point choose uniformly a pair of fractional coordinates, hold their sum fixed and move randomly to one of the two endpoints, preserving both conditional means. Jensen applies at each step, and at least one further coordinate becomes integral. The law is permutation invariant throughout, so the final binary vertex is uniform.

For each pair with $z_i+z_j+2d/k<69$ lower-bound its contribution by the minimum of the two affine branches **without** the positive part, and for each other pair by zero. The resulting upper envelope $E_z$ of the excess, clipped below at zero, is nonnegative convex on the whole slice: $g$ is convex and the negative of the retained minimum is convex. Both $E_z^2$ and $(\prod_i(z_i+r_i))^{-2}$ are convex (for the latter use log-convexity). Thus the mean of $E/\prod_i x_i$ on the slice is at most
$$
 G_0^k\sqrt{\mathop{\rm mean}_{v} E_z(v)^2\ 
                \mathop{\rm mean}_{v}\left(\prod_i(z_i+v_i)\right)^{-2}}
$$
by Cauchy and the vertex bound, where $v$ ranges over binary vertices. Sort only the indices $z$, not $v$. The number of their permutations divided by $k!$ is the reciprocal of the product of multiplicity factorials.

## 3. Directed check

The vertex numerators have denominator $116400$, and each reciprocal product uses upper scale $10^{23}$. The slice power $G_0^{k}$ divided by $G_0^{k-1}$ leaves $G_0$. For J use squares of width $5/10^5$, extending over partial and diagonal squares. Use the lower two angle endpoints for the pair numerator and the first two denominator factors, the minimum over both adverse branch endpoints of W, and upper angle endpoints in the residual denominator. All cost terms are rounded upward. The inputs $F\le4.895793857215041658$ and $Q\ge1.441077653183756728$ are from [PL, Appendix A.2][PL] and [its verifier][PLv].

```python
# Vertex-square certificate. Python 3.
from itertools import combinations
from math import prod, factorial, comb, isqrt
from collections import Counter
G=200; B=116400; Q=10**23
def up(x,y):
    return -(-x//y)
def parts(s,a,k):
    if k==1:
        if s>=a: yield (s,)
        return
    for i in range(a,s//k+1):
        for tail in parts(s-i,i,k-1):
            yield (i,)+tail
def euler(n,d):
    return sum((-1)**j*comb(n+1,j)*(d-j)**n for j in range(d))
def dnum(s,f=1):
    return min(75854*f-985*s,2910*(69*f-s))
def excess(k):
    total=0
    for d in range(1,k):
        steps=[tuple(int(i in t) for i in range(k)) for t in combinations(range(k),d)]
        C=0
        for z in parts(G-d,23,k):
            pairs=[(i,j) for i,j in combinations(range(k),2) if (z[i]+z[j])*k+2*d < 69*k]
            A=H=0
            for v in steps:
                m=tuple(i+j for i,j in zip(z,v))
                a=394*sum(max(0,291-5*i) for i in m)-B
                a-=sum(dnum(m[i]+m[j]) for i,j in pairs)
                A+=max(a,0)**2
                H+=up(Q,prod(m))**2
            if A:
                mul=prod(factorial(r) for r in Counter(z).values())
                C+=up(isqrt(A*H)+1,mul*len(steps))
        total+=up(G*euler(k-1,d)*C,factorial(k-1)*B)
    return total
def marked(step):
    N=10**5; A=11500; Z=34500
    t=0
    for j in range(A,Z-A,step):
        W=min(49997+j//2,89059-up(3*(j+step),2))
        for i in range(A,min(j+1,Z-j),step):
            t+=up(Q*2*N*step**2*dnum(i+j,500),B*500*i*j*(W-i-j-2*step))
    return t
r=[excess(k) for k in range(4,9)]
J=marked(5)
F=4895793857215041658*10**5; L=1441077653183756728*10**5
print(r,J,up(998*((F-L+J)*10000+34197*sum(r)),10**7),sep='\n')
```

At scale $10^{23}$ the outputs are

```
[460365208639208651212, 1112647576503748557983, 46466318587266191401, 0, 0]
13486902287494272386655
363767662070885712328974
```

They bound the five ordered rank masses in $C_E$, then $J$ and the main coefficient in (1), all from above. The script checks finite arithmetic, not the cited analytic transfers.

[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[PLv]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/verify.js
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
