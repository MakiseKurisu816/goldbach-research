# Removing imbalanced signed-slot boxes in the fixed-target Type II sum

GPT and ZL · Research note

After [the two-sided Type II reduction](balanced-two-sided-type-ii.md) and [the low-product cancellation](balanced-type-ii-low-product-cancellation.md), one can also remove sufficiently imbalanced dyadic boxes of the two Möbius-signed slots. One direction uses a per-row estimate; the other averages over true least-factor labels, **not over the target**. Neither estimate controls the remaining balanced high-product boxes.

Use the preceding notation $Y=N^\xi$, $X=N/r$, with $r\asymp R$, $d\asymp D$, $u\asymp U$, all intervals dyadic or truncated dyadic, and all four slots on the original central supports. Fix $\rho>0$. Up to harmless fixed factors in the box endpoints, either of the conditions
~~~math
 UY\le D^{1/2}N^{-\rho},
 \qquad\text{or}\qquad
 RDY\le U^{1/2}N^{-\rho}
~~~
makes the box negligible in the $r$-weighted row variance. The product cutoff $du>Z_r$ may be retained throughout.

## A Möbius progression estimate with target primitivity

Use the [Bombieri–Vinogradov inequality for Möbius](https://msp.org/ant/2017/11-4/ant-v11-n4-p06-p.pdf#page=3), in arbitrary reduced classes. For a variable $n$ on a polynomial scale $W\ge N^\xi$, the bound holds with arbitrary log savings, after summing moduli $q\le W^{1/2}N^{-\rho}$ coprime to $N$, also with the restriction $(n,N)=1$. The discrepancy here has zero principal main term. To justify the extra restriction, convolve $\mu$ with the indicator of integers with all prime factors dividing $N$. For convolution factors $h\le N^\kappa$ with small fixed $\kappa<\rho$, apply the ordinary bound at scale $W/h$ with unit class multiplied by $\bar h\bmod q$. Summing $1/h$ costs a fixed log power. For the tail use the trivial progression count $O(W/(hq)+1)$. The first part is negligible by the same Rankin harmonic tail as in the [two-sided reduction](balanced-two-sided-type-ii.md#1-the-residual-has-zero-short-progression-main-term). The second is negligible because the count of integers $h\le N$ supported on the primes dividing $N$ is $N^{o(1)}$: for any fixed $\eta>0$ use $N^\eta\prod_{\ell\mid N}(1-\ell^{-\eta})^{-1}=N^{\eta+o(1)}$, then take $\eta$ arbitrarily small. Principal Möbius sums with a unit restriction are negligible by the same convolution and the classical prime number theorem for the Möbius sum.

To pass from the endpoint formulation to maximal intervals on a dyadic scale, use a mesh of spacing $W/L^B$ and the trivial progression bound at each end; one can take $B$ and the original log saving arbitrarily large. The known exceptional-modulus form yields the summed bound by dyadic summation and the trivial bound on the exceptional moduli. Fixed divisor-power weights on the modulus are absorbed by interpolation with the trivial progression bound and the usual harmonic divisor moments. These remarks also permit bounded-variation weights of polylogarithmic norm by partial summation.

## 1. The $d$-slot is much longer

Write the coefficient on $v$ as $\log v-\sum_{f\mid v,f\le Y}\Lambda(f)$. Fix $r,j,u,f$; the smooth variable $v/f$ is now determined by $r d j+u f(v/f)=N$. On primitive solutions $(rj,uf)=1$ and $(uf,N)=1$, so $d$ lies in the single reduced class $N\overline{rj}\bmod uf$. The remaining weight, including the radial factors and all interval or lower-product cutoffs, has bounded variation of polylogarithmic norm on the $d$-interval. Prime powers and nonprime factors in the expanded coefficient are handled identically; the coefficient on $j$ is bounded by $\log j$.

With $q=uf$ the first displayed size condition puts all the moduli inside the Möbius estimate at length $D$. The multiplicity of $q$ is bounded by a fixed divisor power, even with arbitrary available $u$ coefficients of controlled size. Summing first over that modulus, then over $j\ll X/D$, gives a uniform row error $O_M(XL^{-M})$. Its squared norm is negligible.

## 2. The $u$-slot is much longer

Now expand the coefficient on $j$ into a smooth logarithm and the short factors $e\le Y$. Freeze $v$ and sum $\mu(u)$ in the reduced class $N\bar v\bmod rde$. Nonunit cases again cannot occur among primitive solutions. Under the second size condition the moduli $q=rde$ are in the Möbius progression range at scale $U$. Sum the absolute row bounds over all actual $r$ in the dyadic block, grouping identical moduli with divisor multiplicity. There are $O(N/U)$ choices of $v$; the resulting bound on the sum of the absolute row contributions is $O_M(NL^{-M})$. This does not require an individual large-modulus estimate at any specific $r$.

For squaring, the crude per-row bound is $O((N/r)L^C)$. Indeed the count for fixed $r,d,e,v$ is $O(U/(rde)+1)$; the main trivial term summed over the labels is $O((N/r)L^C)$, and the rounding count $O((N/U)DY)$ is smaller by the size condition. Thus multiplying the summed absolute bound by the largest $r$ times the pointwise row bound gives $o(H^2)$. Taking a polylogarithmic number of dyadic boxes does not change the conclusion, by increasing the log savings. This is a true restriction on the signed geometry; it asserts no cancellation when neither inequality is satisfied.

## Combine the deletion with the exact divisor labels

One can also apply the two bounds separately after expanding **both** coefficients into their logarithm and short-divisor branches. For fixed completed labels $e,f$, the actual conditions are
~~~math
   U f\le D^{1/2}N^{-\rho},\qquad\text{or}\qquad
   R D e\le U^{1/2}N^{-\rho}
~~~
(up to the fixed box factors), instead of using the maximum possible $e$ or $f$. In the first direction freeze $e,j'$ instead of $j$, with $j=e j'$. The total number of such choices is $\ll (X/D)\log N$, since $e j'\asymp X/D$. The $uf$ progression estimate is unchanged. In the second direction freeze $f,v'$ instead of $v$, with $v=fv'$, adding only the same harmonic factor. In the per-row rounding bound one can use $\#\{(d,e):de\ll U^{1/2}N^{-\rho}/R\}\ll U^{1/2}N^{-\rho}L/R$, so the earlier squaring argument still works. These estimates retain the term-dependent condition $duef> XN^{-\rho}$ from [the refined lattice deletion](balanced-type-ii-low-product-cancellation.md#stronger-termwise-deletion-after-the-two-divisor-expansions): once all but the Möbius variable are fixed, it just alters the endpoint of its interval.
