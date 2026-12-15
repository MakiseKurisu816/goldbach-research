# A signed four-prime comparison with a composite spectral slot

GPT and ZL

**Result.** A genuine signed count on the fixed line $`m+n=N`$ has limiting value between $`3.5847\cdot10^{-31}`$ and $`3.5897\cdot10^{-31}`$. The published [wide rank-five comparison law](rank-five-h4-wide-neutral-supplement.md) gives a negative limiting value, below $`-7.1\cdot10^{-32}`$, for the same test. The new dispersion step uses a product of two genuine prime marks as the spectral slot. This excludes that particular comparison law. It does not prove a positive prime-pair count.

## 1. The signed count

Use the directed half-line $`m\in J_-`$, $`n=N-m\in J_+`$, and $`H=\mathfrak S(N)N/(2\log^2N)`$ from the [two-mark preprint](../papers/gpt-zl-two-marked-prime-divisors/paper.md) (T). All exponents on integers below are $`\nu(u)=\log_Nu`$. First let even $`N`$ tend to infinity with $`\xi>0`$ fixed, then let $`\xi`$ decrease to zero.

Let $`\mathcal B_L,\mathcal B_R`$ be the open boxes of coordinate half-width $`w=10^{-5}`$ about
~~~math
 (.103,.107,.194,.198),\qquad
 (.103,.107,.1942,.198),
~~~
respectively. On the left, mark four genuine prime divisors $`p_1,\ldots,p_4`$ in $`\mathcal B_L`$, counting assignments, on the squarefree $`N^\xi`$-rough support. Put $`c=m/\prod_i p_i`$. Weight each assignment by
~~~math
 M_\Phi(c)=\sum_{d\mid c}\mu(d)\Phi(\nu d),
~~~
where $`\Phi`$ is smooth on the nonnegative half-line, supported in $`[0,10^{-5}]`$, with $`\Phi(0)=1,\ \Phi'(0)=-1`$. For instance take $`(1-u)\psi(u/10^{-5})`$ with a fixed smooth cutoff $`\psi`$ equal to one near zero. Call this left weight $`Z_\xi`$. On the right, let $`Y`$ require the four true marks in $`\mathcal B_R`$ and require the remaining factor to be prime. This is a genuine rank-five weight; the fifth angle tends to a value in $`(.39776,.39784)`$.

Write the normalized signed count as $`A_{\xi,N}=H^{-1}\sum_{m\in J_-}Z_\xi(m)Y(N-m)`$. We show
~~~math
 \lim_{\xi\downarrow0}\limsup_{\substack{N\to\infty\\2\mid N}}
 \left|A_{\xi,N}-\mu_L\mu_R\right|=0,
 \qquad
 \mu_L=\int_{\mathcal B_L}\prod_{i=1}^4\frac{dx_i}{x_i},\quad
 \mu_R=\int_{\mathcal B_R}\frac{1}{1-\sum_i x_i}
                   \prod_{i=1}^4\frac{dx_i}{x_i}.                  \tag{1}
~~~

## 2. Dispersion with the composite slot

Use T §4 to open the roughness of the left cofactor by the signed band divisor $`e`$, choosing $`\xi`$ small enough that $`\nu e<10^{-6}`$. In the weight $`M_\Phi`$, retain the restriction that $`d`$ is $`N^\xi`$-rough, which is automatic before opening the sieve. Take the separated modulus groups
~~~math
 q=p_3ed,\qquad r=p_4,\qquad t=p_1p_2.
~~~
These descriptions are unique on the supports: $`e`$ and $`d`$ lie on opposite sides of the roughness cutoff, both are smaller than the marked primes, and the prime windows are pairwise disjoint. On the right the short variable is the genuine third prime, which satisfies Siegel–Walfisz, including the exclusion of the primes of an auxiliary integer of polynomial size. The long variable is the product of the other four genuine primes and has a fixed divisor bound. No Heath–Brown expansion of the right source is used.

In the notation of [H4+](hecke-exceptional-interpolation.md) and T §2, write $`q\sim Q,r\sim R,t\sim S`$, $`U_0=UR`$, $`v=\log_N U_0`$, $`s=\log_N S`$, and $`D=\log_N(QRS)=.5+\Delta`$. The short angle $`u`$ lies above $`\log_NQ`$ by at least $`.000169`$, before the arbitrarily small dyadic losses. One has
~~~math
 .20998<s<.21002,\qquad v<.39222,\qquad D<.602051.
~~~
Dyadic decompositions introduce only logarithmically many pieces. The majorant on the total product and the dyadic support can be chosen as in T §4. In particular the changes to the exponent bounds are $`o(1)`$ at fixed $`\xi`$.

Apply [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11), with the auxiliary divisor group equal to one. It requires the residual modulus group $`rt`$ to be rough, not prime. The first frequency cutoff is below one because $`QRS/V`$ is smaller than one by a power. For the second error the H4+ reduction gives
~~~math
 F\asymp U/Q,\qquad H_2\asymp QR^2 S^2(\log N)^5/V.
~~~
Keep the congruence modulo the difference variable $`f`$ in the first Cauchy factor, exactly as in H4+ §2. Inside the subsequent nonnegative square the merged outer scales are $`C=U_0S`$ and $`U_0`$, and the target for the square is $`U_0^2S^3`$. The exterior Cauchy loss is unchanged. The following checks are needed when the two copies $`p,p'\sim S`$ of the spectral slot are composite.

* **Diagonal.** If $`hp'=h'p`$, count through the common product $`w_0\ll H_2S`$. Each $`w_0`$ has at most $`\tau(w_0)^2`$ factorizations, so this contributes $`\ll N^{o(1)}U_0^2S^2FH_2`$. This is the bound of H4 (4), without requiring $`p=p'`$.
* **Zero Poisson mode.** For $`\Delta_0=hp'-h'p\ne0`$, the Ramanujan sum is at $`Af\Delta_0`$, where $`A`$ is the internal multiplier in the dispersion reduction. Summing its absolute value over $`c_0\sim C`$ costs at most $`O(C\tau(|Af\Delta_0|))`$: expand $`\sum_{j\mid(c_0,Af\Delta_0)}j`$ and count multiples of each $`j\le 2C`$. The completion factor is $`U_0/c_0\asymp1/S`$. Summing the remaining $`p,p',f,h,h'`$ gives $`\ll N^{o(1)}U_0S^2FH_2^2`$. This estimate includes pairs with a shared prime.
* **Nonzero difference coefficient.** Set $`z=pp'`$, $`g=(p,p')`$, and retain $`n=|f(hp'-h'p)|\asymp D'`$. For fixed $`z,n`$, choose the factorization $`pp'=z`$ and $`f\mid n`$. For each such choice the linear equation for $`h,h'`$ has $`O(1+H_2g/S)`$ solutions: the step in one coordinate is $`p/g\asymp S/g`$. There are divisor-boundedly many choices of $`p,p',f`$. For a fixed $`g`$, the total number of tuples in a dyad $`f\asymp P`$ is $`\ll N^{o(1)}H_2SD'/g^2`$. Indeed, set $`w_0=hp'/g`$ and $`y=(hp'-h'p)/g`$. There are $`O(H_2S/g)`$ choices of $`w_0`$ and $`O(D'/(Pg))`$ choices of nonzero $`y`$ per $`f`$; factoring $`w_0,w_0-y`$ costs divisor powers. An empty frequency interval contributes nothing. Multiplying the count for each $`g`$ by the fixed-index multiplicity and summing over $`g`$ yields
  ~~~math
    \sum_z\|b_{\cdot,z}\|_2^2
    \ll N^{o(1)}H_2SD'\sum_{g\le O(S)}
                     \frac{1+H_2g/S}{g^2}
    \ll N^{o(1)}H_2SD'.
  ~~~
  For multiple $`g`$ or $`p,p'`$ descriptions at a level, use Cauchy with the divisor-bounded number of descriptions. This is H4 (6), since $`H_2SD'=S^2H_2^2F\rho_D`$ and $`\rho_D=D'/(FH_2S)`$. It includes the large-gcd and equal-slot cases.

The level $`z\asymp S^2`$ need not be squarefree. The infinity-to-zero Kuznetsov formula uses Fricke, which is available at all these levels. The condition $`(A,z)=1`$ is inherited before enlarging the square. Thus the single coefficient H4 (7) and the unramified inverse Hecke identity H4 (9) apply, including at nonsquarefree levels; the latter does not need $`(n,z)=1`$. Both dual lengths satisfy $`M\ll N^\epsilon S`$, $`D'\ll FH_2S\ll S^2`$, preserving the ordinary second-leg sieve.

For the common short Fourier leg use H4+ §§3–4. The unit part of the first squared norm is H4 (8). On its nonunit list the count is $`O(N^{o(1)}M N^{-.10298})`$, since every prime dividing $`z`$ exceeds $`N^{.10298}`$; a dyad shorter than the first possible nonunit is empty. The ordinary spectral sieve and the pointwise bound for the unramified multiplier cost at most $`N^{-.10298+o(1)}A^\vartheta M T^2`$ at each level, $`\vartheta=7/32`$. Relative to the bound from H4+, its exponent loss is at most
~~~math
 \vartheta/2-.10298-(.25-s)\le-.033585
~~~
before arbitrarily small losses. This separation is only used in the regular squared estimate. The exceptional estimate keeps the **full common interval** for the $`m`$-leg at fixed Mellin parameters. Remove the Hecke multiplier by its pointwise bound and then enlarge the nonnegative sum to all levels $`z\asymp S^2`$. [Lichtman (9.15)](https://arxiv.org/pdf/2309.08522#page=39) applies by partial summation to this common interval, with exceptional parameter $`P=S^3`$ and $`MP/(S^2+M)^2\ll N^\epsilon`$. No spectral bound for arbitrary $`m`$-weights is substituted. A possible index $`m=1`$ is handled before enlargement by the relation $`c_\infty(1)=\lambda(2)c_\infty(2)-c_\infty(4)`$ on odd levels, as in H4+.

The exceptional interpolation gives the squared exponent
~~~math
 \beta=.116+.25-s,
~~~
since $`\vartheta(1+3s)^2/(24s)<.116`$ on the displayed interval and the smaller-multiplier branch $`\vartheta(1-3s)`$ is below $`.081`$. The H4+ transforms, ordinary-height summation and reconstruction therefore give nonzero contribution $`\ll N^{\beta/2+O(\epsilon)+o(1)}U_0S^{7/2}H_2\sqrt F`$. The upper bounds on the needed exponents, before infinitesimal losses, are
~~~math
\begin{array}{ll}
 E_1,\ H_2/S                &: v+D-1\le-.005729,\\
 FH_2/S                      &: 2v+s-1\le-.005540,\\
 FH_2^2/(U_0 S)              &: 2(v+s)-1.5+\Delta\le-.193469,\\
 \text{twice nonzero relative exponent}
                             &: v+4s+\beta+\Delta-1.5\le-.009629.
\end{array}
~~~
All have slack, including the $`U/Q`$ margin. This proves arbitrary logarithmic saving in the required discrepancy on each box, with the original internal multiplier supremum. It reapplies the proofs of H4+ and T §2, not their theorem statements beyond the stated ranges.

## 3. Genuine main term and the Dickman mask

On the actual line omit left marks sharing a prime with $`N`$, and squareful rows, at a power cost by divisor moments. The right arm is genuinely rough. The signed $`d`$-sum on any actual discarded row is bounded in absolute value by $`\|\Phi\|_\infty\tau(c)`$, so the designated-hit error proof of T §4 applies with a larger **fixed** divisor-moment exponent. No bound exponential in $`1/\xi`$ is used to pay these errors. All primes of the right source have size greater than $`N^{.10298}`$, so neither $`e`$ nor $`d`$ shares a prime with it. In the principal term remove any shared large mark at power cost: a fixed shared mark $`p`$ costs $`1/\varphi(p)`$ on the left and $`N^{1+o(1)}/p`$ right multiples; $`\sum_{p>N^{.10298}}p^{-2}\ll N^{-.10298}`$. The other reciprocal sums cost at most fixed logarithm powers.

Sum $`e`$ with its sign first. T §4 (6) gives the principal factor $`\mathfrak S(N)e^{-\gamma}/(\xi\log N)`$ with rapid relative error as $`\xi\downarrow0`$. The right principal count is $`(1+o(1))N\mu_R/(2\log N)`$: fix the four marked primes and apply the PNT to the fifth prime in the resulting interval of polynomial length, then sum the four reciprocal prime variables. For the left $`d`$-sum, replace $`1/\varphi(d)`$ by $`1/d`$ at fixed $`\xi`$ with power error, and take the PNT limit on its rough squarefree prime factors. The primes of $`N`$ omitted from this $`d`$-sum have total reciprocal size $`O(\log N/N^\xi)`$. The signed angular measure for $`d`$ is
~~~math
 S_\xi=\delta_0+\sum_{j\ge1}\frac{(-1)^j}{j!}
             \left(1_{u\ge\xi}\frac{du}{u}\right)^{*j}.
~~~
On the support of $`\Phi`$ this is a finite series; its total variation there is at most $`\max(1,10^{-5}/\xi)`$, so it preserves the rapid error. For $`t>\xi`$ its cumulative function $`K_\xi(t)=S_\xi([0,t])`$ obeys $`tK_\xi'(t)=-K_\xi(t-\xi)`$, by multiplying each convolution by the sum of its coordinates and distinguishing one. For $`0\le t\le\xi`$, $`K_\xi(t)=1`$. Thus $`K_\xi(t)=\rho(t/\xi)`$, the Dickman function. Its positivity follows from $`v\rho(v)=\int_{v-1}^v\rho`$ for $`v>1`$, and its integral is $`e^\gamma`$, for example by taking $`s\downarrow0`$ in the Laplace transform $`s^{-1}\exp(-\int_s^\infty e^{-u}\,du/u)`$. Integration by parts and dominated convergence give
~~~math
 \frac{e^{-\gamma}}{\xi}\int\Phi\,dS_\xi
   =-e^{-\gamma}\int_0^\infty\Phi'(\xi v)\rho(v)\,dv
   \longrightarrow 1.
~~~
This proves (1), uniformly in the fixed-target sense stated there.

## 4. Opposite signs

In the wide comparison law, four selected labels and a positive unobserved remainder require at least five output blocks. The signed perturbation uses at most five fine leaves. Hence there are **exactly five singleton blocks**; no merging enters either model projection. The five output floors throughout both boxes are $`(2,2,3,3,7)`$. The residual fifth leaf lies beyond the support of $`\Phi`$, so its mask is exactly $`1`$, and the fine crop does not touch either box. In a chart with ordered disjoint mark intervals the labelled factorial cancels. The raw density on both boxes is therefore
~~~math
 20^4\frac{-518302560}{20000000000}=-4146.42048.
~~~
The absolute raw prime atom after the crop is below $`1.011`$. With $`V_{\mathcal B}=(2\cdot10^{-5})^4`$, it follows that the positive product $`K(Z_\xi)K(Y)`$ exceeds $`(4146.42048V_{\mathcal B}/1.011)^2>4.30\cdot10^{-31}`$. The reference product has limit $`\mu_L\mu_R<3.5897\cdot10^{-31}`$, by taking the product of the box endpoint bounds. Thus the model formula $`d_\xi\otimes d_\xi-K\otimes K`$ gives a strictly negative limit, while (1) gives a strictly positive limit uniformly along even targets. The count is signed and supported on composite slots. Neither conclusion establishes $`g>0`$.

The four marked primes and the nontrivial cofactor force at least five prime factors on the left; the right has exactly five. The left also contains marked angles below the current rough cutoff $`2/15`$. This test is not a contribution to the present $`[S,S]`$ lower comparison.

### Exact numerical replay

The [standalone replay](verify_signed_four_prime_composite_slot.py) uses exact rational arithmetic.

```python
from fractions import Fraction as F
from itertools import combinations_with_replacement
from math import prod

L = list(map(F, (".103", ".107", ".194", ".198")))
R = list(map(F, (".103", ".107", ".1942", ".198")))
w = sigma = F("1e-5")
ecap = F("1e-6")
volume = (2*w)**4

s0, s1 = sum(L[:2])-2*w, sum(L[:2])+2*w
u0, v1 = R[2]-w, R[2]+L[3]+2*w
D1 = sum(L)+4*w+sigma+ecap
Delta = D1-F(".5")
theta = F(7,32)
beta = F(".116")+F(".25")-s0
assert u0-(L[2]+w+sigma+ecap) == F(".000169")
assert (
    v1+D1-1,
    2*v1+s1-1,
    2*(v1+s1)-F("1.5")+Delta,
    v1+4*s1+beta+Delta-F("1.5"),
) == tuple(map(F, ("-.005729","-.005540","-.193469","-.009629")))
assert theta*(1+3*s0)**2/(24*s0) < F(".116")  # decreasing for s<1/3
assert theta*(1-3*s0) < F(".081")
assert theta/2-F(".10298")-(F(".25")-s1) == F("-.033585")

cell = (2,2,3,3,7)
for box in (L,R):
    assert all(x+w < y-w for x,y in zip(box,box[1:]))
    c = 1-sum(box)
    lows = [x-w for x in box] + [c-4*w]
    highs = [x+w for x in box] + [c+4*w]
    assert all(k < 20*a < 20*b < k+1
               for k,a,b in zip(cell,lows,highs))
    assert lows[-1] > sigma

cells = [a for h in (3,4,5)
         for a in combinations_with_replacement(range(8),h)
         if 0 < 20-sum(a) < h and a.count(7) <= 1]
assert cells[189] == cell
# DATA[189] in verify_rank5_h4_wide_neutral.py is -518302560.
raw = 20**4*F(518302560,20000000000)
assert raw == F("4146.42048")
assert F(80816007071,80000000000)+F(8004,10**25) < F("1.011")
c = 1-sum(R)
lo = volume**2/(prod(x+w for x in L)*prod(x+w for x in R)*(c+4*w))
hi = volume**2/(prod(x-w for x in L)*prod(x-w for x in R)*(c-4*w))
assert F("3.5847e-31") < lo < hi < F("3.5897e-31")
defect = (raw*volume/F("1.011"))**2
assert defect > F("4.30e-31")
assert hi-defect < F("-7.1e-32")
```
