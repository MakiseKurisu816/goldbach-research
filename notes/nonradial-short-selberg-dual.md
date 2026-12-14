# Matching lower price for arbitrary sums of short real divisor squares


## Scope.

This is a bound on a majorization and pricing method, not on the actual
prime or composite pairing. Use the notation of the [nonradial short-square note](nonradial-short-selberg-square.md). Allow arbitrary finite-dimensional real vector coefficients
$`\ell(d)`$ (dimension and coefficients may depend on $`N`$) supported on
squarefree unit $`d\le D=N^{1/4}`$. A smaller cutoff may be padded with
zeros. Suppose

$$
\left\|\sum_{d\mid n}\ell(d)\right\|^2
       \ \ge\ P(n)+U_2(n)-o(1)                               \tag{1}
$$

uniformly on the unit prime and retained squarefree semiprime integers
$`N/L^4<n<N/2`$. This is pointwise majorization on that arm alone;
the opposite summand is *not* required to be prime or to belong
to a specified angular class. The majorants covering the larger target
$`P+U`$ also satisfy this hypothesis. Then their full principal price
satisfies

$$
\frac{L}{C_N}\sum_{d,e}
       \frac{\langle\ell(d),\ell(e)\rangle}{\varphi([d,e])}
        \ \ge\ 8.692373277285-o(1).                          \tag{2}
$$

No progression estimate at the critical level, and no bound on the
magnitudes of the coefficients, is needed for this lower price.
It applies also to one square of either sign on the singleton rows.
It need not apply if coefficients change inside the priced interval,
if the square only covers actual paired rows subject to an additional
opposite-arm condition, or if one subtracts a separate signed term.


## Vector dual.

Give $`r\le D`$ probability $`h(r)/H(D)`$ with the same $`h`$ as in the
nonradial note. For each squarefree unit $`r\le D`$ set

$$
Y(r)=\frac{H(D)\mu(r)}{h(r)}
                    \sum_{r\mid d}\frac{\ell(d)}{\varphi(d)},\qquad
 A_p(r)=1-\varphi(p)1_{p\mid r}.
$$

Inversion and diagonalization give
$`\mathbb E Y=\ell(1)`$,
$`\mathbb E(A_pY)=\ell(1)+\ell(p)`$, and the left side of (2) equals
$`(L/(C_NH(D)))\,\mathbb E\|Y\|^2=(8+o(1))\mathbb E\|Y\|^2`$.
For every unit prime $`N^\delta<p\le D`$ set $`s_p=\log_D p`$.
Then (1) implies

$$
\|\mathbb E Y\|\ge1-o(1),\qquad
 \|\mathbb E(A_pY)\|\ge u(s_p/4)-o(1)
$$

uniformly. Indeed for the latter choose a prime $`q`$ in
$`(N/(4p),N/(3p))`$ not dividing $`N`$, possible by the prime number
theorem uniformly since $`N/p\ge N^{3/4}`$; $`pq`$ has only $`1,p`$ as
divisors at most $`D`$. Now $`\log_{pq}p\ge s_p/4`$ and $`u`$ is increasing
up to $`1/2`$. A prime in $`(N/4,N/3)`$ works for the former assertion.
The uniform square-root error is at most the square root of the
uniform additive error.

Let $`w`$ be the certified nonnegative step function of the nonradial
note, $`z(s)=sw(s)`$, and $`\beta=1-\int_0^1s w(s)\,ds>0`$.
Choose unit vectors $`v_0,v_p`$ in the directions of
$`\mathbb E Y,\mathbb E(A_p Y)`$ respectively, arbitrary if zero.
Define

$$
Z(r)=\beta v_0+\sum_{\substack{N^\delta<p\le D\\p\nmid N}}
                 \frac{z(s_p)}{\varphi(p)}A_p(r)v_p .
$$

By the prime summation used in the nonradial note,

$$
\mathbb E\langle Y,Z\rangle\ \ge\
             \beta+\int_{4\delta}^1 w(s)u(s/4)\,ds-o(1).    \tag{3}
$$

For distinct unit primes in this range, with $`s=s_p,t=s_q`$,

$$
\mathbb E A_p=s+o(1),\quad
 \mathbb E(A_p A_q)=(s+t-1)_++o(1),\quad
 \mathbb E A_p^2/\varphi(p)=1-s+o(1) .
$$

The errors are uniform: use
$`\varphi(p)\Pr(p\mid r)=1-s+o(1)`$ and
$`\varphi(p)\varphi(q)\Pr(pq\mid r)=(1-s-t)_++o(1)`$,
by the uniform $`H`$ ratios and deletion of at most two large primes.
In particular the off-diagonal limiting kernel is nonnegative
*without centering*. Thus in the upper bound for
$`\mathbb E\|Z\|^2`$ we may replace all scalar products of the unit
vectors by one at total cost $`o(1)`$, since
$`\sum_p z(s_p)/\varphi(p)=O(1)`$.
The diagonal gives $`\int_{4\delta}^1s(1-s)w(s)^2\,ds`$ by the third
estimate. Extend the integrals down to zero in this upper bound,
all their integrands being nonnegative. It follows that

$$
\mathbb E\|Z\|^2\ \le\
 \beta^2+2\beta\int s w+\int s(1-s)w^2+
          \iint(s+t-1)_+ w(s)w(t)\,ds\,dt+o(1)
 =J(w)+o(1),
$$

using $`(s+t-1)_+=st-b(s,t)`$. Finally
$`\mathbb E\|Y\|^2\ge2\mathbb E\langle Y,Z\rangle-\mathbb E\|Z\|^2`$.
The price is therefore bounded below, up to $`o(1)`$, by

$$
16\left(\beta+\int_{4\delta}^1w(s)u(s/4)\,ds\right)-8J(w). \tag{4}
$$



## Directed replay.

The combined script [verify_nonradial_short_selberg_dual.py](verify_nonradial_short_selberg_dual.py) contains
the unchanged primal verifier and the extra lower-price calculation.
The step function satisfies $`0\le w\le2`$ and $`\beta>0`$ by the integer
checks. Since
$`u'(x)=12(1-2x)^3/\sqrt{1+2(1-2x)^2}`$ decreases on $`[0,1/4]`$,
the chord on each cell is a lower bound for $`u(s/4)`$.
Use the left and right endpoint square roots rounded down at
scale $`10^{18}`$ and the exact step heights, and subtract $`8\delta`$
to allow for the omitted initial interval. The script gives (4)
at least $`8.692373277285`$, proving (2).
Compared with the earlier certified upper $`8.692643672496`$, the
remaining gap of this pricing method is less than $`.000271`$.
This does not assert an analogous lower bound on the arithmetic
pairing that the squares majorize.

