# True prime–semiprime cancellation on exactly marked rough rows

GPT and ZL · 2026-12-15 · Research note

Let $`P`$ be the prime indicator, $`Z`$ the indicator of squarefree semiprimes whose smaller angle relative to the number itself is at least $`1/(1+e)`$, and $`H_N=\mathfrak S(N)N/(2\log^2N)`$. Use the directed half-line bracket of the [bilateral paper](../papers/gpt-zl-bilateral-linear-correlation/paper.md#1-statement-and-orientation). In this note the two real marker exponents $`x=\log_N p,\ y=\log_N q`$ are in
$$
 .172<x<.200,\qquad .300<x+y<.315,\qquad .100<y<.143.
$$
Put $`M_{p,q}(n)=\mu^2(n)1_{pq\mid n}1_{\{P^-(n)>N^{.0219}\}}`$. Then, uniformly as the even target tends to infinity,
$$
          \sum_{p,q}\big|[Z-P,M_{p,q}]\big|
                 \ \le\ 6.33\cdot10^{-8}+o(1).
$$
The reversed statement holds separately. Thus for arbitrary coefficients of magnitude at most one per actual label pair, the bound after division by 12 is less than $`5.28\cdot10^{-9}+o(1)`$. This is a cancellation between true prime and true semiprime arms. It merges all the remaining cofactor ranks within each exact pair of labels; it does not apply with an additional rank cut on the marked rows.

## Common main terms and a bound on their gap

Apply the two directions of the linear sieve with sifting exponent $`a=.0219`$ and residual level exponent $`\ell=.184`$. Keeping both designated primes, the exposed modulus is $`pqd\le N^{.499}`$. The $`d`$ factors are all at most $`N^a`$ and the two marker intervals are disjoint, so this representation of the modulus is unique. The total absolute remainder cost is $`o(H_N)`$ by the prime BV and compact semiprime product BV used in [the independent compact transfer](localized-quadratic-semiprime-receipt-direct-criterion.md#remove-the-semiprime-payment-on-this-compact-source). It is important to sum absolute sieve remainder errors here before taking any difference in $`p,q`$. The squarefree restriction costs $`o(H_N)`$: any repeated prime on a sifted row is above $`N^a`$, and summing such square divisors costs $`O(N^{1-a})`$ with bounded marker multiplicity. For the large-$`N`$ limits, endpoints can be fixed inside the radial support and exhausted, as in the product transfer.

For fixed marker units, the two sequences have identical principal density: on either half-interval, the unconditioned counts of $`P`$ and $`Z`$ are each asymptotic to $`N/(2\log N)`$, the latter by $`\int_{1/(1+e)}^{1/2}dt/[t(1-t)]=1`$. A marker sharing a prime with $`N`$ has zero count, since the source primes on either arm, including both factors in $`Z`$, are larger than either marker. Excluding these primes from the harmonic marker sum only decreases its upper bound. The remaining unit sieve contributes the common dimension-one factor $`\mathfrak S(N)e^{-\gamma}/(a\log N)`$ with unit marker density $`1/\varphi(pq)`$; the usual distinction between $`1/p`$ and $`1/(p-1)`$ is a vanishing correction over the marker ranges. Thus the sum of absolute differences is bounded by
$$
  \frac{e^{-\gamma}}{a}\bigl(F(\ell/a)-f(\ell/a)\bigr)
      \int_{\mathrm{box}}\frac{dx\,dy}{xy}+o(1)
  =\frac2\ell\,\rho(\ell/a-1)
      \int_{\mathrm{box}}\frac{dx\,dy}{xy}+o(1).
$$
Here $`F,f`$ are the linear upper and lower sieve functions and $`\rho`$ is the Dickman function, equal to one on $`[0,1]`$. To check the equality, $`s(F-f)/(2e^\gamma)`$ is one on $`[1,2]`$. From the two linear-sieve differential equations its derivative beyond 2 is minus its value at $`s-1`$ divided by $`s-1`$. This is the same initial-value problem as $`\rho(s-1)`$. The marker integral is at most $`.028\cdot.015/(.172\cdot.100)`$. Each row contributes at most 12 marker pairs: if $`i,j`$ are the respective marker counts then $`.172i+.100j<1`$, and the maximum integer product $`ij`$ under this constraint is 12.

## Directed replay

On each mesh cell for $`t>1`$, integrate $`\rho(t-1)/t`$ in the differential equation. Its second derivative has absolute value at most 2 away from the integer endpoints: $`|\rho'|\le1`$, $`|\rho''|\le1`$ on the pieces, and $`t\ge1`$; for the part $`1<t<2`$ the numerator is the constant one. The trapezoid remainder is thus at most the cube of the cell width. This gives the following fully directed bound without upward Euler accumulation near the small final value.
~~~python
K,S=100000,10**18
jmax=K*(1840-219)//219
assert jmax==740182
lo=[S]*(K+1)
hi=[S]*(K+1)
err=S//K**3+1
for j in range(K+1,jmax+1):
    a,b=j-1,j
    d=2*a*b
    u=hi[j-K-1]*b+hi[j-K]*a
    l=lo[j-K-1]*b+lo[j-K]*a
    lo.append(max(0,lo[-1]-(u+d-1)//d-err))
    hi.append(hi[-1]-l//d+err)
assert hi[-1]==238278480220
from fractions import Fraction as F
cost=F(hi[-1],S)*2/F('.184')*F('.028')*F('.015')/(F('.172')*F('.100'))
assert cost<F('6.33e-8') and cost/12<F('5.28e-9')
~~~
Monotonicity of $`\rho`$ makes the floor mesh position safe. This controls an existing signed difference but does not imply a positive value for the prime-pair statistic. In particular a positive prime-or-semiprime mixed receipt restricted to ranks 4–6 cannot be added to this all-rank cancellation as an independent credit.
