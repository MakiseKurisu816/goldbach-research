# Complete top arcs with polynomial-size prime factors

**GPT and ZL.** On the actual terminal-prime charts of the [prime top-denominator calculation](fixed-even-top-prime-denominator-payment.md), take all reduced numerators in the original complete top dyad, but keep only squarefree denominators with exactly a fixed number $k\ge2$ of literal prime factors, each at least $Y^\delta$ for fixed $\delta>0$. Fixed boxes in the factor exponents may also be imposed. Their full signed integral is $o(M)$, including unbalanced semiprime denominators whose larger factor exceeds $\sqrt Y$. The same holds after the previously paid absolute overlaps. This does not control top denominators with intermediate or small factors outside the stated scope.

## Exact proper-contact subtraction

Keep the same genuine arrays $U(n)$, $C(j)$ and $T(h)=\sum_{n-j=h}U(n)C(j)$, the same continuum $F$, and the original half-width $1/(rD)$ at reduced denominator $r$, with $D=Y/Q$ and $Q=L^B$. Let $\mathcal R$ denote the selected denominators between $\alpha_1D$ and $\alpha_2D$. The original sinc replacement, using the same absolute majorant on this subset, reduces the calculation to
$$
 \frac2D\sum_{r\in\mathcal R}\ \sum_{d\mid r}
 \mu(r/d)\frac d r\sum_{\ell\in\mathbb Z}T(d\ell).
$$
For every $d$, subtract the exact zero letter:
$$
 \sum_\ell T(d\ell)=\frac{1}{d}\sum_hT(h)+E_d,\qquad
 E_d=\frac1d\sum_{s\mid d,\ s>1}\ \sum_{b\bmod s}^{*}
          \widehat U(b/s)\widehat C(-b/s).
$$
Use this only on the **proper** divisors $d<r$. Their zero letters sum to $-r^{-1}\sum_hT(h)$ for each $r$, since $\sum_{d\mid r,d<r}\mu(r/d)=-1$. Thus there is no replacement of one side by prime densities in large progressions in this step.

For a given proper divisor $d$, the sum of $d/r$ over $r\in\mathcal R$ divisible by $d$ is $O(1)$, simply by counting multiples in the dyad. If $d\asymp X$, the sum of $1/d$ over its possible multiples of $s$ is $O(1/s)$. All the surviving reduced denominators $s$ satisfy
$$
 Y^\delta\le s\le \alpha_2D/Y^\delta
$$
because $s>1$ and both $s$ and $r/d$ contain literal prime factors of $r$. Thus, up to a logarithm for the dyads in $d$, the absolute error from proper contacts is bounded by summing over dyads $s\asymp S$ the quantities
$$
 \frac{O(1)}{DS}\sum_{s\asymp S}\sum_{b\bmod s}^{*}
         |\widehat U(b/s)\widehat C(-b/s)|
 \ \ll\ Q(Y/S+S).
$$
The last step uses Cauchy and the additive large sieve with reduced-fraction spacing $\gg S^{-2}$ and the trivial genuine energies $O(Y)$. This is power-small relative to $Y/L^2$, even after both logarithmic dyad sums. In particular, a proper prime divisor can be larger than the BV square-root scale: **the nonzero reduced letters are being bounded together, not estimated as individual AP asymptotics**.

The surviving exact expression, up to the paid errors, is
$$
 \frac{2}{D}\left\{\sum_{r\in\mathcal R}\sum_\ell T(r\ell)-
                 \left(\sum_{r\in\mathcal R}\frac1r\right)\sum_hT(h)\right\}.
$$

## Full contact, with the actual prime-product array

Put $R(t)=1_{t\in\mathcal R}$ on integer $t$. Separate $\ell=0$; for the other shifts $0<|\ell|\ll Q$, use the genuine ternary integral with $\widehat R(-\ell\theta)$. Here is the needed return for this different third array.

* **Off the inner log-major family:** Write $R$ as the product sum over the $k$ original primes. One may sum all orderings for a symmetric selector and divide by $k!$, or impose the literal order and chosen factor boxes. Repeated primes are negligible before imposing distinctness: their total tuple count is $O(D Y^{-\delta}L^{O_k(1)})$ by the sum of $p^{-2}$ and the bounded-rank divisor sums. Separate the product, order, and factor-box boundaries by partitioning each factor into relative intervals of length proportional to $L^{-J}$ times its scale, using fixedly many logarithmic dyads. Boundary cells cost $O(D L^{-J+O_k(1)})$: for a product boundary fix all but one factor and count the last in an interval of relative width $O_k(L^{-J})$; for an order boundary fix one of the two near-equal factors first and count the other in the same manner. The integer endpoint losses are power-small since every prime slot has polynomial length scale. After this separation group one factor versus the remaining $k-1$. On each rectangle the arrays have dyadic lengths $U_0,V_0$ both polynomial in $Y$, product $\asymp D$, and squared coefficient norms $\ll U_0 L^{O_k(1)}, V_0 L^{O_k(1)}$ by the bounded-rank divisor second moment. The elementary bilinear geometric-sum bound at a reduced approximation $b/q$ with error at most $q^{-2}$ is
$$
 D L^{O_k(1)}(U_0^{-1}+V_0^{-1}+q^{-1}+q/D)^{1/2}.
$$
It follows by Cauchy and summing $\min(U_0,\|\theta h\|^{-1})$ in blocks of length at most $q/2$. The number of rectangles is only a fixed log power after $J$ is fixed. Dirichlet approximation at scale $D/L^C$ outside the corresponding log-major family makes the bound $D L^{-K}$ for any prescribed $K$ by taking the log cutoffs in order. The common $\theta$ major family absorbs all preimages under $\ell\theta$ since $|\ell|\ll Q$.
* **On the common family:** Every actual prime factor of $R$ has polynomial length and is returned by prime Siegel–Walfisz at the log-powered modulus, with the log-powered partial summation losses. The same separated cells, or iterated maximal interval returns, keep the fixed support conditions. The product of uniform unit residues is uniform on units, so the third factor at a reduced $b/q$ is still $\mu(q/(q,|\ell|))/\varphi(q/(q,|\ell|))$. The other arms use the original prime returns and the same genuine aggregate BV at $mq$ for $C$. No distribution assumption at a modulus incorporating a polynomial-size factor of $r$ is needed.

Let $\rho_k(t)\,dt$ denote the continuum image of the product PNT measures $\prod_i dt_i/\log t_i$ on the chosen distinct ordered factor region, restricted to the dyad. Ties have continuum measure zero. Both the raw count and the prime-product reciprocal sum use this same density. Uniformly,
$$
 \int_{\alpha_1D}^{\alpha_2D}\rho_k(t)\,dt\ll_k D/L,
$$
by integrating one remaining true prime slot and the bounded reciprocal density integrals of the other polynomial slots. The full-contact return on each nonzero shift is $\mathcal L_\ell\int_{\alpha_1D}^{\alpha_2D}\rho_k(t)F(\ell t)\,dt$, with the same $\mathcal L_\ell$ and the same singular-series tail control as in the prime-denominator case. The continuum radial tail is bounded by the two original prime-profile decays and the mass bound on the third array; no additional decay of the product array is needed.

Applying the original bilateral lattice estimate at each $t\asymp D$ gives continuum term $t^{-1}\int F$ and endpoint $-\mathfrak S(N)F(0)$. The continuum term cancels the exact scalar subtraction after its PNT/BV returns using the same $\rho_k$. The zero shift gives $+T(0)$ with the same multiplier as the negative endpoint. Consequently the clean signed contribution is
$$
 \frac2D\int_{\alpha_1D}^{\alpha_2D}\rho_k(t)\,dt
       \left(T(0)-\mathfrak S(N)F(0)\right)
$$
plus $o(M)$ after the genuine chart sums: the inherited adjustable lattice error is now multiplied by $O_k(1/L)$ as well. The diagonal bound from the original two-form sieve proves $o(M)$ for this complete family. As a subset of the original unweighted complete top dyad it inherits the already proved absolute overlap payments. The argument does not apply to an arbitrary selection inside the product boxes, a numerator-dependent clipping, or large-rank denominators with no fixed lower exponent per actual factor.
