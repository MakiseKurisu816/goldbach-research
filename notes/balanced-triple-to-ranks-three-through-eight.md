# A positive pointwise reflected count from a balanced triple to ranks 3–8

For a fixed even target, this gives a strictly positive lower bound for a pair of **actual composite patterns**, using the linear sieve and the grouped distribution input of the [coupled rough covariance note](coupled-rough-covariance.md) (Iwaniec's lower and upper supports and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522)). It does not assert independence of the two summands. It does **not** isolate rank three on the second arm and does not give a positive prime-pair count.

Use the **full ordered** bracket with normalization $`H_N=C_NN/(\log N)^2`$ and the unit and central restrictions of the [finite-square note](finite-composite-self-correlation.md). Let $`B`$ be the balanced squarefree triple indicator. Let $`C`$ select squarefree balanced integers of ranks three through eight, all prime factors above $`N^{.0235}`$, with two prime marks of log-base-$`N`$ exponents
$$
              .193<x<.196,\qquad .500<s=x+y<.502 .
$$
Here balanced means that every factor is smaller than the square root of the integer; the limiting angular calculations are unchanged by using base $`N`$ on a fixed compact radial range. In this normalization, for every sufficiently large even $`N`$,
$$
                         [B,C]>.0000075 .
$$

## The true pair and the lower sieve weight

On the measured arm take its two actual distinct primes $`p,q`$ at exponents $`x,y`$. The residual factor of the measured integer has size at most $`N^{1-s}<N^{1/2}`$. On each compact interior box it lies strictly below the square root of the measured integer for large $`N`$, and $`p,q`$ do too. On the source arm mark a prime of exponent $`v`$ subject to
$$
 v-y\in(.0002,.0045)\quad\text{or}\quad v-y\in(.0895,.0939).
$$
Use compact boxes in the balanced source with this prime distinguished and the remaining two primes unordered. Exhaust the open regions and radial interval by compact interiors after taking the large-$`N`$ limit.

Set $`d=.094,\ a=d/4=.0235,\ b=.95d=.0893,\ \lambda=7-(1/2)/b`$. For the residual measured integer $`e`$, the following is a pointwise minorant of the desired residual set:
$$
 1_{P^-(e)>N^a}
 \left(1-\frac1\lambda
          \sum_{\substack{r\mid e,\ r\ {\rm prime}\\a<\nu r\le b}}
                       (1-\nu r/b)\right),\qquad \nu r=\log_N r .
$$
Apart from the negligible repeated-prime rows, seven or more residual factors give a subtraction sum at least $`7-(1/2)/b`$, because the sum of their angles is below one half and positive parts only increase the sum of the signed individual terms. Thus positive weight can occur only at residual rank at most six; residual rank is at least one on the compact radial support. Any permitted row receives weight at most one. Repeated prime powers and nonunit exceptions have the same power-saving costs as in the coupled note; here all repeated primes under consideration are larger than $`N^a`$.

For each triple of marks, sieve the residual at level $`N^d`$ through $`N^a`$. Since $`d/a=4`$, the lower linear-sieve price is $`2\log3/d`$ per angular mark in the coupled note’s normalization with denominator asymptotic to # A positive pointwise reflected count from a balanced triple to ranks 3–8

For a fixed even target, this gives a strictly positive lower bound for a pair of **actual composite patterns**, using the linear sieve and the grouped distribution input of the [coupled rough covariance note](coupled-rough-covariance.md) (Iwaniec's lower and upper supports and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522)). It does not assert independence of the two summands. It does **not** isolate rank three on the second arm and does not give a positive prime-pair count.

Use the **full ordered** bracket with normalization $`H_N=C_NN/(\log N)^2`$ and the unit and central restrictions of the [finite-square note](finite-composite-self-correlation.md). Let $`B`$ be the balanced squarefree triple indicator. Let $`C`$ select squarefree balanced integers of ranks three through eight, all prime factors above $`N^{.0235}`$, with two prime marks of log-base-$`N`$ exponents
$$
              .193<x<.196,\qquad .500<s=x+y<.502 .
$$
Here balanced means that every factor is smaller than the square root of the integer; the limiting angular calculations are unchanged by using base $`N`$ on a fixed compact radial range. In this normalization, for every sufficiently large even $`N`$,
$$
                         [B,C]>.0000075 .
$$

## The true pair and the lower sieve weight

On the measured arm take its two actual distinct primes $`p,q`$ at exponents $`x,y`$. The residual factor of the measured integer has size at most $`N^{1-s}<N^{1/2}`$. On each compact interior box it lies strictly below the square root of the measured integer for large $`N`$, and $`p,q`$ do too. On the source arm mark a prime of exponent $`v`$ subject to
$$
 v-y\in(.0002,.0045)\quad\text{or}\quad v-y\in(.0895,.0939).
$$
Use compact boxes in the balanced source with this prime distinguished and the remaining two primes unordered. Exhaust the open regions and radial interval by compact interiors after taking the large-$`N`$ limit.

Set $`d=.094,\ a=d/4=.0235,\ b=.95d=.0893,\ \lambda=7-(1/2)/b`$. For the residual measured integer $`e`$, the following is a pointwise minorant of the desired residual set:
$$
 1_{P^-(e)>N^a}
 \left(1-\frac1\lambda
          \sum_{\substack{r\mid e,\ r\ {\rm prime}\\a<\nu r\le b}}
                       (1-\nu r/b)\right),\qquad \nu r=\log_N r .
$$
Apart from the negligible repeated-prime rows, seven or more residual factors give a subtraction sum at least $`7-(1/2)/b`$, because the sum of their angles is below one half and positive parts only increase the sum of the signed individual terms. Thus positive weight can occur only at residual rank at most six; residual rank is at least one on the compact radial support. Any permitted row receives weight at most one. Repeated prime powers and nonunit exceptions have the same power-saving costs as in the coupled note; here all repeated primes under consideration are larger than $`N^a`$.

For each triple of marks, sieve the residual at level $`N^d`$ through $`N^a`$. Since $`d/a=4`$, the lower linear-sieve price is $`2\log3/d`$ \mathfrak S(N)N/L^2`$; the factor of two for the displayed bracket is applied once at the end. For a negative prime mark at angle $`\tau\in(a,b]`$, use an upper sieve at level $`N^{d-\tau}`$ through $`N^{(d-\tau)/3}`$; the latter cutoff is no greater than $`N^a`$. The upper price is $`2/(d-\tau)`$ per angular mark. The residual Mertens and marked-prime densities are exactly those of the [grouped sieve setup](coupled-rough-covariance.md#1-sieve-input). Summing the positive and negative prices therefore gives, per angular mark, more than $`5.26`$, since
$$
 \frac2d\left(\log3-\frac1\lambda
       \int_{1/4}^{.95}\frac{1-t/.95}{t(1-t)}\,dt\right)>5.26 .
$$
The integral is $`\log(3.8)-\log(15)/19`$. Neither the negative mark nor the residual roughness is subtracted a second time.

## Grouped distribution check

Take the true source prime $`v`$ as the Siegel–Walfisz slot, with the other two primes in the complementary product. In Lichtman's grouping order use capacities
$$
 (v-.0001,\ x,\ r_0),\qquad r_0=d-(v-.0001-y).
$$
The measured prime $`q`$ fits in group one and $`p`$ uses group two. The free capacities in groups one and three sum to $`d`$, and one of them is at least $`.0894`$ in the two marked $`v-y`$ intervals. Hence the additional prime $`\tau\le b`$ in a negative payment fits first. Fill the remaining two capacities by the same descending prefix-square greedy rule as in the coupled note, at level $`d`$ for the lower sieve or $`d-\tau`$ for the upper payment: failure of both capacities would make both remaining capacities less than the next slot, contrary to the prefix-square condition. Apply the argument on independent interior dyadic boxes, with the upper endpoint for fixed mark charges and shrinking slack where needed.

The two spectral walls are
$$
 2v+x+2r_0=2(s+d)-x+.0002\le .9992,\qquad
 \frac7{32}+v+(v-.0001)+5x+2r_0
       =\frac7{32}+2(s+d)+3x+.0001\le1.99885 .
$$
Also $`v+r_0-x=d+y+.0001-x<1/2`$, so the fourth wall follows in the same setup; the first group has the displayed strict gap below $`v`$. These are grouped levels, not an assertion of a distribution theorem for arbitrary moduli of the same size. The disjoint measured prime ranges ensure that the extra mark is distinct from $`p,q`$. For the mean, the coprime correction removing primes shared with the true source or $`N`$, and the sieve rearrangements in each independent box, have exactly the form in the coupled note. Radial integration gives the full ordered factor two over the half-line convention. All errors are taken with fixed boxes before exhausting the interiors.

## Verify the numerical lower bound without independence

For fixed $`v`$ the unordered pair of other source angles contributes
$$
 \int_{1/2-v}^{(1-v)/2}\frac{du}{v\,u(1-v-u)}
       =\frac{-\log(1-2v)}{v(1-v)}.
$$
This exceeds four in $`[.3042,.3135]`$ and six in $`[.3935,.4029]`$. For an actual source row at most two of its three primes can qualify for $`v`$ with a fixed measured pair: three low ones sum below one, whereas two low ones and a high one (or more high ones) sum above one. On the measured side any two candidate marked pairs intersect, since each has sum of angles greater than one half. Their bipartite incidence is a star, with at most three leaves by the lower bounds $`x>.193,\ y>.304`$. The marked count can therefore be divided by at most six. This yields the lower constant
$$
 \frac{2}{6}\frac{.003\cdot.002}{.196\cdot.309}
       (.0043\cdot4+.0044\cdot6)\cdot5.26>.0000075 .
$$
The product here comes from the prime-mark densities in the evaluated sieve main term, not from an assumption that actual factorizations of $`m`$ and $`N-m`$ are independent. The following rational checks enclose all logarithms in the constant.

~~~python
from fractions import Fraction as Q

def log_bounds(x):
    z = (x-1)/(x+1)
    v = 2*sum(z**j/j for j in range(1,120,2))
    return v, v+2*z**121/(121*(1-z*z))

J = log_bounds(Q(19,5))[1]-log_bounds(Q(15))[0]/19
lam = 7-Q(5000,893)
assert 2*(log_bounds(Q(3))[0]-J/lam)/Q('.094') > Q('5.26')
for a,b,c in [('.3042','.3135',4),('.3935','.4029',6)]:
    assert log_bounds(1/(1-2*Q(a)))[0] > c*Q(b)*(1-Q(b))
assert (Q(1,3)*Q('.003')*Q('.002')/(Q('.196')*Q('.309'))
        *(4*Q('.0043')+6*Q('.0044'))*Q('5.26')) > Q('.0000075')
~~~

In particular the available estimate does not bound the ranks four through eight away from this count. It cannot substitute for the missing balanced triple × balanced triple lower bound or for the direct prime-pair criterion.
