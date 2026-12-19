# Terminal-prime energy after the known complete phase payments

**GPT and ZL.** This is a one-arm estimate and an obstruction to a particular proof strategy, not an upper on the signed fixed-even residual. On any nondegenerate fixed box of a real rank-three row, freeze the actual product $m=pq$ of the two smaller primes and use $Y=N/m$, $L=\log N$. Let $U(n)$ be the actual single largest-prime array with its original bounded weight and interval cuts, and $\widehat U$ its transform in $\theta=m\alpha$. Assume the weight is bounded below in absolute value on a subinterval of length $\asymp Y$, as on a positive interior score box. Then $E_U=\sum_n|U(n)|^2\asymp Y/L$ by the genuine prime number theorem. All claimed errors below are uniform for the fixed compact boxes at these polynomial lengths.

In this variable remove (i) the log-small arcs with stretched half-width at most $T/Y$, $T=\exp(c\sqrt L)$, (ii) the product-medium arcs of the [joint lift](fixed-even-equal-110-product-and-singleton-lifts.md) through $V\le Y/L^A$ with its stated log reserves, and (iii) the complete unweighted [top prime-denominator dyad](fixed-even-top-prime-denominator-payment.md), where $D=Y/Q$, $Q=L^B$, and $r$ runs over primes in $[\alpha_1D,\alpha_2D]$, with $0<\alpha_1<\alpha_2<1/2$. The original genuine $|\widehat U|^2$ integral on the complement of this union is
$$
 (1-o(1))E_U.
$$
The singleton-medium contacts on the same product chart were either included in the product lift or projected inside the log-small family; including their projections does not change the statement. In (i) one may include the full logarithmic denominator range up to the lower medium cutoff for this energy estimate, regardless of which of those arcs was paid in the *signed two-arm* ledger.

## The prime-top energy and its secondary term

On the complete unweighted prime-denominator family $\mathcal T_{\mathbb P}$ just defined, there is a more precise genuine estimate:
$$
 \int_{\mathcal T_{\mathbb P}}|\widehat U(\theta)|^2\,d\theta
 =\frac2D\int_{\alpha_1D}^{\alpha_2D}\frac{dt}{\log t}
      \bigl(E_U-F(0)\log Q\bigr)
       +O(Y/L^3).
$$
Here $F(h)=\int a(v+h)a(v)\,dv$ is the original genuine continuum self-correlation. In particular the energy is $O(Y/L^2)$, not $o(Y/L^2)$ on a nondegenerate box. This calculation does not rely on a smaller cardinality in an ordinary additive large sieve.

Put $T_U(h)=\sum_n U(n+h)U(n)$ for the real weighted array. Use precisely the prime-denominator Ramanujan split of the [ternary return](fixed-even-top-prime-denominator-payment.md) with both arms equal to the actual terminal prime:
$$
 \frac2D\left\{ \sum_{r\ {\rm prime}}\sum_j T_U(rj)
           -\left(\sum_{r\ {\rm prime}}\frac1r\right)\sum_h T_U(h)\right\}.
$$
The sine linearization error is power-small on the log scales. In the offzero part the genuine third variable is still the prime $r$, and the shifts satisfy $0<|j|\ll Q$. The same common log-major family contains all preimages of the third-prime major arcs. Outside it the third-prime Vaughan bound and the two actual squared energies give arbitrary logarithmic savings after summing the shifts. On it ordinary prime Siegel–Walfisz now applies to both $U$ factors as well as the third prime; compact actual weights and interval cuts use bounded-variation partial summation. This case needs no large progression modulus on the opposite arm. The primitive singular-series tail is paid as before: outside the primes of $j$ its absolute local terms are $O(p^{-2})$, even at effective target zero, while the finite part supported on $|j|\ll Q$ costs only log powers. The genuine continuum returned for a shift is $\mathcal L_j\int F(jt)\,dt/\log t$, with errors saving any required fixed log powers.

At effective target zero, an odd prime $p$ has local factor $G_0(p)=p/(p-1)$ when $p\mid j$ and $b_p=1-(p-1)^{-2}$ otherwise. The factor at 2 is $2\,1_{2\mid j}$. Accordingly
$$
 \mathcal L_j=2\,1_{2\mid j} b_*\sum_{d\mid j}g(d),\qquad
 b_*=\prod_{p>2}b_p,\qquad
 g(p)=1/(p-2)\ (p>2)
$$
on odd squarefree $d$, with $g(1)=1$. The mean-one identity is $b_*\sum_dg(d)/d=1$. **There is no finite full endpoint series** $b_*\sum_dg(d)$ here: it differs from the nonzero physical-target calculation. Let $X_0=C_0Q$ with fixed $C_0$ chosen such that the actual support of $F$ makes every offzero term vanish for $d>X_0$.

The Dirichlet series of $g$ factors as $\zeta(1+s)H(s)$. Its remaining Euler factors are $1-2^{-1-s}$ and $(1-p^{-1-s})(1+p^{-s}/(p-2))$ for $p>2$. The coefficients of $H$ are absolutely summable with a positive exponent $\sigma<1/2$: both nonconstant local coefficients are $O(p^{-2})$ before twisting. Since $H(0)=1/(2b_*)$, convolution and ordinary harmonic summation give $2b_*\sum_{d\le X_0}g(d)=\log Q+O(1)$. Also $\sum_{d\le X}dg(d)\ll X$: on the squarefree support bound $dg(d)$ by $\sum_{e\mid d}h(e)$ with $h$ the nonnegative squarefree product of $h(p)=2/(p-2)$ and $\sum_e h(e)/e<\infty$. This also gives $\sum_{d>X}g(d)/d\ll1/X$.

For each $d\le X_0$ the bilateral offzero trapezoid formula gives $(2dt)^{-1}\int F-F(0)+O(dt\|F''\|_{\rm TV})$. The sum of these errors is $O(Y/L^2)$, since $t\asymp D$, the summed $dg(d)$ is $O(Q)$ and $\|F''\|_{\rm TV}=O(L^{-2})$ by convolution of the two genuine BV measures. The continuum tail beyond $X_0$ is also $O(Y/L^2)$ by the reciprocal tail above. Therefore the full offzero sum returns $t^{-1}\int F-F(0)\log Q+O(Y/L^2)$. Integrating against $dt/\log t$, its first term cancels the negative scalar after the PNT returns for the actual harmonic in $r$ and the two true prime totals in $\sum_h T_U(h)$. The genuine $j=0$ term contributes $T_U(0)=E_U$ with the stated coefficient, and the residual lattice error after $2/D$ is $O(Y/L^3)$.

On the true opposite projected prime array, the same prime-top calculation holds **after** summation over the actual labels with terminal BV slack, as in the original chart. On the major arcs both factors have the same actual progression modulus $mq$; telescoping the quadratic product of the two transforms leaves one progression error times trivial $O(Y)$ bounds. The numerator phases cancel, and fixed-power primes of $m$ meet neither the live $j$ nor those logarithmic moduli. The density on that array includes $m/\varphi(m)$ only through its original continuum. Cauchy on both actual energies yields only $O(M)$ for the mixed integral after the label sum, at the original normalization $M\asymp\mathfrak S(N)N/L^2$. Its previously proved $o(M)$ uses the signed ternary return, not those energy bounds alone. This does not license an arbitrary clipping of other paid signed sectors or a global opposite-arm stretched energy assertion.

## Energy outside the union

On the stretched logarithmic arcs use genuine prime Siegel–Walfisz, with $c>0$ sufficiently small for the variation incurred by $T$, and the actual bounded-variation continuum transform $O(Y/(L(1+Y|\beta|)))$. Squaring and summing all primitive centers costs
$$
 O\left(\frac{Y}{L^2}\sum_{q\le L^C}\frac{\mu(q)^2}{\varphi(q)}\right)
 =O(Y\log L/L^2),
$$
with smaller integrated sieve-distribution error. On each real product-medium dyad of denominators $r\asymp R$, additive large sieve at a common offset followed by the physical width in $\theta$ gives
$$
 O\bigl(Q(R^{-1}+R/Y)\,E_U\bigr).
$$
Summing the genuine dyads from $L^C$ to $V$ gives $o(E_U)$. The top prime family has the smaller energy just proved. Nonnegative integration can overcount intersections here, so no unverified phase-clip cancellation is used. Parseval leaves $(1-o(1))E_U$ outside the union. Consequently a hoped-for logarithmic saving from the terminal arm's **entire residual energy alone** is impossible on these boxes. This does not rule out true two-arm sign cancellation or a gain in a norm other than this energy, and neither gives a new $.29M$ bound nor proves strong Goldbach.
