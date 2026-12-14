# A four-rank sufficient test for the original empty-label prime comparison

The conclusion is a **one-sided reduction**, not an upper bound for its remaining measured sum. Only the earlier maximal prime-prefix estimate is used for the signed average. The tail estimate is an unconditional upper sieve on the same reflected line, including a pointwise sign and an antichain argument.

## 1. Same cutoff and same empty profile

Let $N$ be even, $L=\log N$, $A\ge10^6$ fixed, $B=\sqrt N/L^A$, $J=[N/L^8,N-N/L^8]$ on integers, $J_-=J\cap(-\infty,N/2)$ and $J_+=J\cap(N/2,\infty)$. Put
\[
 [F,G]=\sum_{m\in J_-}F(m)G(N-m),\qquad
 H=\mathfrak S(N)N/(2L^2),\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
             \prod_{p\nmid N}(1-1/(p-1)^2).
\]
Take $N\to\infty$ first, then $\eta\downarrow0$; an $O_{\rm ls}$ bound is on the first limsup, uniformly for small fixed $\eta$. Use $Y=N^{\eta^{.9995}}$, $Z=N^{\eta^{.9988}}$. We may take **either** $X=Y$ (the empty complete profile of WP), **or** $X=Z$ (also the empty additional label on $(Y,Z]$), throughout, never mixing the two. Write $\xi=\log_N X$,
\[
 R_X(m)=\mu^2(m)1_{P^-m>X},\quad
 M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\qquad
 V_X=R_X(M_B-P-S_B),
\]
where $P$ indicates primes and $S_B$ products of two distinct primes both above $B$. Define the exact nonnegative payments
\[
    \mathbf p_X=[(-V_X)_+,P]/H,\qquad
    \mathbf l_X=[(V_X)_+,P]/H .
\]
These are the negative and positive left payments on that profile; $P$ on the right is always **actual primality**, never an almost-prime substitute. All left prime rows in this note lie above $X$.

For a squarefree $m$ with $k=\omega(m)$, list the primes in increasing order and write $t_i=\log_m p_i$. Set
\[
 A(m)=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^3,\qquad
 A_B(m)=\sum_{\substack{d\mid m\\d\le B}}\mu(d)(1-2\log_m d)_+^3 .
\]
Off squarefree rows use zero. The quantity still to estimate is
\[
              \mathcal C_X=
 \frac{[R_X\,1_{2\le\omega\le4}\,A,P]}{H}.                         \tag{1}
\]
It counts **only composites on the left** with nonnegative weights specified in §2. Replacing $A$ by $A_B$ here changes the value by $o_\eta(1)$.

We obtain
\[
 \boxed{\quad \mathbf p_X-\mathbf l_X
         \ \ge\ 6-\mathcal C_X-.727-O_{\rm ls}(\eta^{.043}),\qquad
 \mathbf p_X-\mathbf l_X=[P,P]/H+O_{\rm ls}(\eta^{.043}).\quad}      \tag{2}
\]
Here and below an inequality with a limsup error is interpreted on the difference of its sides, not by separating limsups of two signed payments. In particular a sufficient input is
\[
             \liminf_{\eta\downarrow0}\ \limsup_{N\to\infty,\ 2\mid N}
                             \mathcal C_X\le5.27.                   \tag{3}
\]
The weaker numerical target $5.27$ allows an extra margin; $5.136$ would also suffice. Neither bound is proved here. The conclusion would concern all sufficiently large even targets, not the remaining finite initial range.

**Prime-prefix input.** Apply the maximal prefix assertion (1) of [MPP](maximal-primitive-prefix.md) to the empty additional label and to primes on $J_+$. For $X=Z$ use the stated parameter; for $X=Y$ use $\eta'=\eta^{.9995/.9988}$ in MPP, so its upper roughness threshold is precisely $X$ and the original $B$ is unchanged. Thus, for $0\le u\le b=\log_N B$, with $\varrho$ Dickman's function,
\[
 \frac1H\left[R_X\sum_{d\mid m,\ d\le N^u}\mu(d),P\right]
       =\frac{e^{-\gamma_E}}{\xi}\varrho(u/\xi)+O_{\rm ls}(\eta^{.043})
\]
uniformly; $2(L/N)\sum_{J_+}P=1+o(1)$. At zero this bounds $[R_X,P]/H$ for fixed $\eta$. At $b$ the main term is rapid. Also $[S_B,P]/H=o_\eta(1)$: the smaller prime $p$ is in $(B,\sqrt N]$ of reciprocal mass $O_A(\log L/L)$, and the two-root upper of §3 applies with cofactor $p$. These facts prove the second part of (2).

Integrate the same prefix against $-\mathrm d(1-2u)^3$ on $[0,b]$, adding its value at $b$ times $(1-2b)^3$. The mass at $d=1$ is included. The main term tends, up to $O(\xi)$, to $6e^{-\gamma_E}\int_0^\infty\varrho(v)\,\mathrm dv=6$. Here one can use the standard Dickman transform $\int_0^\infty\varrho(v)e^{-sv}\mathrm dv=\exp(\gamma_E+\int_0^1(e^{-st}-1)\,dt/t)$, also giving a finite first moment. Changing $\log_N d$ to $\log_m d$ and restoring $B<d\le\sqrt m$ costs $o_\eta(1)$: the change per summand is $O_A(\log L/L)$, there are at most $2^{1/\xi}$ per rough row, and the rough row count was bounded at zero. Consequently
\[
                    [R_X A,P]/H=6+O_{\rm ls}(\eta^{.043}).           \tag{4}
\]
This is not a comparison of two separately selected signed subregions.

## 2. Pointwise signs and the antichain

Odd ranks give $A=1$ at rank one, $A=24t_1t_2t_3$ at rank three, and $A=0$ above three. Indeed, pairing complementary divisors turns the odd-rank sum into half the full alternating difference of the cubic. At rank two, $A=1-(1-2t_1)^3\ge0$.

For $k\ge4$, form the differences in the first three primes of $8(1/2-x)_+^3$ by three ordinary integrations, then take the fourth difference. With $r=k-4$, $D=\{5,\ldots,k\}$, $t(I)=\sum_{i\in I}t_i$ and $s=x_1+x_2+x_3$, this gives exactly
\[
 A=48\int_{\prod_{i=1}^3[0,t_i]}
       \sum_{I\subset D}(-1)^{|I|}
        1_{\{\,1/2-s-t_4<t(I)\le1/2-s\,\}}\,
                                   \mathrm dx_1\mathrm dx_2\mathrm dx_3. \tag{5}
\]
Endpoint conventions inside this integral do not affect it. In particular $A\ge0$ at rank four. At rank six it is **nonpositive**: the convolution of the four intervals $[0,t_i]$ is symmetric and nonincreasing away from its center (center the factors and integrate nested symmetric interval indicators). The four terms in (5) give two positive evaluations at distance $(t_5+t_6)/2$ from the center, minus two at distance $(t_6-t_5)/2$.

If $r\ge4$ is even, every hit family in (5) is an antichain: strict inclusion increases the sum by more than $t_4$. Its even-sized members are still an antichain. A uniformly random maximal chain meets these at most once, hence their number is at most $c_r=\max_{i\ {\rm even}}\binom ri=\binom r{2\lfloor r/4\rfloor}$. Discarding the odd terms therefore gives
\[
                      (A)_+\le48 c_r\,t_1t_2t_3.                   \tag{6}
\]
This upper is on the positive part of each real row. No expectation of the sign is assumed.

## 3. Arithmetic price for the true largest prime

For fixed $\eta$, $k$ is at most $1/\xi$. Fix the first $k-1$ primes of $m$, put $d=p_1\cdots p_{k-1}$, $T=N/(2d)$, and leave $q=p_k$ and $N-dq$ prime. Necessarily $(d,N)=1$ and $q\le T$ with $T\ge N^\xi$. Furthermore $q>N/(dL^8)$, so neither prime can be a sieving prime up to $z=\sqrt T/L^{10}$. Uniformly for the admissible $d$ the upper is
\[
              (8+o_\eta(1))\,\mathfrak S(N)T/(\log T)^2.            \tag{7}
\]
For detail, the number of forbidden residues modulo $p$ is $w_p=1$ at $p\mid Nd$, otherwise 2. The singular product
$S=\prod_p(1-w_p/p)/(1-1/p)^2$
equals $\mathfrak S(N)\prod_{p\mid d}(p-1)/(p-2)=(1+o_\eta(1))\mathfrak S(N)$. The ordinary Selberg quadratic upper uses
\[
 G(z)=\sum_{a\le z}\mu^2(a)\prod_{p\mid a}\frac{w_p}{p-w_p},
       \qquad
 \#\le T/G(z)+O(z^2\log^2(2z)).
\]
Indeed for squarefree arguments let $g(p)=w_p/p$ and $h(p)=g(p)/(1-g(p))$ multiplicatively. Take the coefficients supported on squarefree $a\le z$ given by
$\lambda_a=\mu(a)h(a)\sum_{b\le z/a,(a,b)=1}\mu^2(b)h(b)/(g(a)G(z))$.
They satisfy $\lambda_1=1$, $|\lambda_a|\le1$ by including all divisors of $a$ in the comparison with $G(z)$. The square main term is
$\sum_\ell h(\ell)^{-1}(\sum_{\ell\mid a}\lambda_a g(a))^2=1/G(z)$
over squarefree $\ell\le z$, since the inner sum equals $\mu(\ell)h(\ell)/G(z)$. The floors cost at most $(\sum_{a\le z}\tau(a))^2$.

To see uniformity, convolve $\tau(a)/a$ with the function of Euler polynomials
$(1+h(p)Z')(1-Z'/p)^2$, where $Z'$ is a formal variable. Its coefficients $c(b)$ have $\sum|c(b)|(1+\log b)\ll(\log L)^{O(1)}$: the nonconstant local coefficients are $O(p^{-2})$ away from $Nd$ and $O(1/p)$ otherwise, and $\sum_{p\mid Nd}(\log p)/p\ll\log L$ by splitting at $L^2$. The unweighted absolute product is polynomial in $\log L$ by the same split and Mertens. The signed sum is $1/S$. Therefore
$G(z)=(\log z)^2/(2S)+O(\log z\,(\log L)^{O(1)})$ by the elementary harmonic divisor sum; the error also covers the discarded $b>z$. As $S\ll\log L$, this proves (7).

Let $\Delta_k^\uparrow$ be $0<t_1<\cdots<t_k$, $\sum t_i=1$, volume element $\mathrm dt_1\cdots\mathrm dt_{k-1}$. Incorporating (6) and (7) gives, for fixed $k=4+r$, $r\ge4$ even,
\[
 \limsup_{N\to\infty}
 \frac{[R_X1_{\omega=k}(A)_+,P]}H
 \le 384c_r
   \int_{\Delta_k^\uparrow}
      \frac{\mathrm dt_1\cdots\mathrm dt_{k-1}}{t_4\cdots t_{k-1}t_k^2}.
                                                                    \tag{8}
\]
In fact first take $t_i=\nu p_i$ for $i<k$ and $t_k=1-\nu d$ with $\nu=\log_N$. The deviations from the true $\log_m p_i$ are $o(1)$ uniformly. The largest-prime condition gives $t_{k-1}\le t_k$ and $\log T=t_k L-\log2$. For fixed $\eta$ all coordinates are bounded away from zero. Prime reciprocal sums converge to $\mathrm dt_i/t_i$ by Mertens, with ordered slots and no factorial multiplicity. Thus the prime pair contributes $8/t_k^2$ relative to $\prod_{i<k}\mathrm dt_i/t_i$; the half in $T$ exactly cancels the half in H. Finally remove the lower faces $t_1\ge\xi$ by positivity. This estimate is uniform as a first limsup for each fixed $\eta$; we sum only finitely many ranks before taking that limsup.

## 4. Homogeneous integral and a rational certificate

Write $I_r$ for the integral in (8). Replace the simplex by $0<u_1<\cdots<u_k$ and integrate the same homogeneous integrand against $\exp(-\sum u_i)$. The radial factor is $\Gamma(2)=1$, because the integrand has degree $-(k-2)$. Integrating out the first three variables gives $(1-e^{-u_4})^3/6$. Set $x_i=1-e^{-u_i}$ for $i\ge4$, then relabel these increasingly by $i=1,\ldots,r+1$. We obtain
\[
 6I_r=\int_{0<x_1<\cdots<x_{r+1}<1}
 x_1^3\,\prod_{i=1}^r\frac{1}{-\log(1-x_i)}
             \ \frac{1}{(-\log(1-x_{r+1}))^2}\,\mathrm d\mathbf x .
\]
Use
\[
     \frac{x}{-\log(1-x)}=\int_0^1(1-x)^v\,\mathrm dv
       \le b(x)=1-\frac x2-\frac{x^2}{12}-\frac{x^3}{24}
                         -\frac{19x^4}{720}\le1 .
\]
The inequality holds since all Taylor coefficients after the constant are nonpositive for each $0\le v\le1$. Define $P_0(x)=x^3$ and $P_r(x)=\int_0^xP_{r-1}(y)b(y)\mathrm dy/y$. Thus the right side of (8) is bounded by
\[
                      64 c_r\int_0^1 P_r(x)b(x)^2\,\mathrm dx/x^2 .
\]
For even $4\le r\le26$ the sum is $<.72587$. The later terms cost at most
$32\sum_{r\ge28,\ 2\mid r}(2/3)^r<.00068$, since $P_r(x)\le x^3/3^r$ and $c_r\le2^r$. Here is a rational check, storing each $P_r$ after factoring out $x^3$:

```python
from fractions import Fraction as F
from math import comb
b = [F(1), -F(1,2), -F(1,12), -F(1,24), -F(19,720)]
def mul(a,b):
    out = [F(0)]*(len(a)+len(b)-1)
    for i,v in enumerate(a):
        for j,w in enumerate(b):
            out[i+j] += v*w
    return out
p, total = [F(1)], F(0)
for r in range(1,27):
    p = [v/(i+3) for i,v in enumerate(mul(p,b))]
    if r >= 4 and r%2 == 0:
        val = sum(v/(i+2) for i,v in enumerate(mul(p,mul(b,b))))
        total += 64*comb(r,2*(r//4))*val
assert total < F(72587,100000)
assert total + 32*F(2,3)**28/(1-F(4,9)) < F(727,1000)
```

Combining with the nonpositive sixth rank and the vanishing odd ranks in (4) proves (2). No additional measured cells, either left or right, have been added to this same payment.

## 5. Scale check, not an assumption

For orientation only, give rank k on the ordered simplex the reference density $\prod_{i<k}(\mathrm dt_i/t_i)/t_k$, not an established density of the prime-reflected line. Even without a rough cutoff the reference contribution to (1) is at most
\[
  (1+2\log2)+2+4\log(32/27)<5.066 .
\]
The first term is the integral of $(1-(1-2t)^3)/(t(1-t))$ on $[0,1/2]$, the next follows by the ordered rank-three volume. At rank four use $A\le48 t_1t_2t_3$ in (5). The radial factor is now $\Gamma(3)=2$, and the remaining integral is $4\int_0^\infty e^{-v}(1-e^{-v})^3\,\mathrm dv/v=4\log(32/27)$. This reference leaves room under (3). Conversely under an actual vanishing prime-pair count one needs $\mathcal C_X\ge5.273-O_{\rm ls}(\eta^{.043})$ by (2). Neither calculation proves (3) on the real prime-reflected rows.
