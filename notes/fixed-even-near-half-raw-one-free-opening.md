# A one-free right opening across the square-root transition

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be a fixed even target. Use the genuine near-half marked left Möbius packet, complete reduced numerator fibers on a smooth $q\asymp Q=\sqrt X$ integer dyad, and common width $O(X^{-1})$, as in [the reciprocal right-opening proof](fixed-even-near-half-reciprocal-right-opening.md). On the right take a selected **raw** smooth opening $n=rx\asymp X$, $r\asymp R$, $x\asymp V$, $RV\asymp X$, with one genuinely free integer slot $x$, a deterministic divisor-size signed coefficient on the grouped native core $r$, and $R\le X^{.51}$. Here the core may contain the actual constrained Möbius labels of a Heath–Brown opening; it is not assumed prime or replaced by an unsigned density. Then this signed component is $o(H)$ with $H=\mathfrak S(N)X/\log^2 X$, for the actual small left unit tags or the original raw marked left. Large left tags, when present, use the already proved energy estimate on the actual right sequence. There is no separately imposed right unit mask in this assertion, and no arbitrary modulus clipping or literal prime condition on $x$.

The smooth scaled weight on individual frozen right labels can first be separated by compact logarithmic Fourier expansions; grouping them into $r$ then gives its actual signed, divisor-bounded coefficient. Only fixed logarithmic or arbitrarily small power losses are used. If $V>X^{.5001}$, the original right Poisson already gives rapid decay: $0<r<q$, so $ar/q$ is never integral at a reduced numerator, and the smooth $\beta$ weight is at the physical scale. We need treat $R\asymp X^\rho$ for $.4999\le\rho\le.51$, with the usual harmless constants at the endpoints.

## 1. Exact completion on the genuinely free slot

Use the same numerator lift and $q$-reciprocity as in the cited proof. After Poisson over the smooth original $q$-dyad, the kernel on the main modulus $M$ is a Kloosterman sum $S_M(j,H_0-sx)$, with $M=k$ or the squarefree reduced core from the raw left. For fixed short labels one has $s\equiv h r J^{-1}$, $H_0\equiv hN J^{-1}\bmod M$, with $(J,M)=1$, $J\le X^{O(\eta)}$ and $|h|,|j|\le X^{O(\eta)}$ for an arbitrarily small fixed cutoff exponent $\eta>0$. Simultaneous sign changes or small CRT units may be absorbed in these labels. The original $\mu(k)$ is outside the $x$-sum. Periodic CRT factors from small left tags may be made constant by fixing $r,x$ classes at tiny periods. In an $x=p_0 z+a_0$ progression, $p_0$ is a unit modulo $M$; then replace $s$ by $s p_0$. The constant shift in the Kloosterman second argument becomes, after $z$-completion, the separate factor $e_M(-a_0\bar p_0 u)$, independent of $r$. The scaled derivative losses here and in the smooth reciprocity factors are arbitrarily small powers.

Exactly,
$$
 \sum_{x\bmod M} e_M(ux)S_M(j,H_0-sx)
  =M\sum_{\substack{\xi\bmod M,\ (\xi,M)=1\\u\xi=s\bmod M}}
       e_M(j\xi+H_0\bar\xi).
$$
This is simple additive orthogonality in $x$. Thus the right Poisson prefactor $V/M$ leaves $V$, with short dual range $|u|\ll (1+M/V)X^{O(\eta)}$. The $q$-Poisson coefficient and its dual count cancel up to such tiny factors as in the preceding theorem. The outside physical width and left free factor contribute $O(W/X)$, with $W\asymp\sqrt X$ up to logs.

For $u=0$ a row requires $M\mid hr$ (small unit factors do not matter). There are $\ll R(h,M)/M$ such positive cores on each $r$-dyad; if this ratio is too small the dyad is empty. The remaining complete sum is $S_M(j,H_0)$. Weil and $\sum_{M\asymp Q}(M,hN)^{1/2}\ll Q X^\varepsilon$ give total $O(X^{3/4+\varepsilon+O(\eta)})$ after the width, since $RV\asymp X$. This proof includes $j=0$. It does not replace the fixed target phase by zero.

## 2. Nonzero dual: turn the core into the arbitrary coefficient of a bilinear inverse sum

Fix $u\ne0$ and $g=(u,M)=(hr,M)$, a divisor of $u$. Set $t=M/g$. Squarefreeness of $M$ gives $(t,g)=1$. The $g$-local factor of the complete sum is an actual Kloosterman sum of size at most $g$. At $t$ there is just one $\xi$, giving
$$
 e_t\!\big(j(hr/g)\overline{Ju}\big)\,
 e_t\!\big(hN (u/g)\overline{hr}\big).
$$
Here $(Ju,t)=1$ on the exact nonempty fiber. For a progressed right slot replace $hr$ by $h p_0 r$ in the variable and keep the same fixed numerator $hN(u/g)$; the harmless constant factor already described stays outside. In particular the numerator of the inverse phase is an integer depending on the fixed target $N$, not on the core variable or the modulus variable. Any remaining small periodic phases from the left lift are split by tiny congruence classes before taking the bound.

For the first displayed factor use reciprocity on the **small** denominator $J u$. It becomes a periodic phase in the class of $t\bmod |J u|$, multiplying the coefficient of $hr/g$ there, and the ordinary phase $e(jhr/(g J u t))$. Fix the $t$ class; sum the $t$-coefficient norms over its classes by Cauchy, costing $\ll X^{O(\eta)}\sqrt{|u|}$, not $|u|$. The physical smooth profiles apart from the displayed ordinary phase can be separated in $r,t$ with tiny power losses. Handle the displayed phase directly with [Bettin–Chandee, Theorem 1 and Remark 1](https://arxiv.org/pdf/1502.00769#page=2), rather than charging large high-order derivatives on small $u$.

To check parameters, their two variables have scales $M_1\asymp |h|R$ (or $|h|p_0R$) and $M_2\asymp Q/g$, with the first supported on the literal $r$-multiples. The numerator is the fixed $hN(u/g)$. Its ratio to $M_1M_2$ is $\ll X^{O(\eta)}(1+|u|/(Q/V))$. The ordinary phase is a constant times $M_1$-variable divided by $t$, so the derivative parameter of their Remark 1, divided by $M_1M_2$, is $\ll X^{O(\eta)}(1+(Q/V)/|u|)$. These bounds also permit the bounded residue-scale changes. The coefficient norms, with the true restrictions, are
$$
 \ll X^\varepsilon \sqrt{R/(g/(g,h))}\quad\hbox{and}\quad
 X^\varepsilon\sqrt{Q/g}.
$$
The $g$-local bound precisely cancels the $g$ in the norm product, except $\sqrt{(g,h)}\le\sqrt{|h|}$, a tiny loss. All unit restrictions on $hr,t$ follow from the actual complete equation. No unit assumption on $N\bmod t$ is needed in the bilinear theorem.

Let $U=\max(1,Q/V)$. The square-root residue and ordinary-phase factors together sum over all nonzero Poisson duals at cost
$$
 X^{O(\eta)}\sum_{1\le |u|\le U X^{O(\eta)}}\sqrt{|u|}\sqrt{1+U/|u|}
   \ll X^{O(\eta)}U^{3/2}.
$$
All divisor labels are tiny costs or fixed divisor bounds. The two Bettin–Chandee bracket terms, compared to $RQ$, save exponents $.075-.10\rho$ and $.0625$ for $\rho\ge.5$; for $\rho\le.5$ they save $.15\rho-.05$ and $.125\rho$. These follow by using $\sqrt{RQ}$ for the combined norms, $(RQ)^{7/20}(R+Q)^{1/4}$ and $(RQ)^{3/8}(R+Q)^{1/8}$ for the brackets. Smaller $g$ does not create a loss in either bracket. The trivial integrated normalization per dual is $(W/X)\,VRQ\asymp X$ since $W\asymp Q$ up to logs, with modulus Poisson already normalized. After $U^{3/2}$, the resulting exponents for $\rho\ge.5$ are
$$
             1.6\rho+.175,\qquad 1.5\rho+.1875
$$
before the arbitrarily small losses. At $\rho=.51$ the larger is .991; for $\rho$ just below .5 there is more room. No grouping of $r$ into two comparably large free factors has been assumed.

## 3. The raw-left principal case

For completeness, on the raw marked left $h=0$ occurs only when $q\mid k$, with at most logarithmically many such multiples on the actual $k$-dyad. The Möbius weight forces the relevant $q$ squarefree. The complete numerator is then $c_q(rx-N)$, not an undefined inverse at zero. Completing $x$ gives
$$
 q\sum_{\substack{a\bmod q,\ (a,q)=1\\ra=-u\bmod q}} e_q(-Na).
$$
At $u=0$, $q\mid r$, and the number of such cores and the ordinary gcd mean for $c_q(N)$ pay this term. At $u\ne0$, $g=(u,q)=(r,q)$, the $g$-local factor is $c_g(N)$ of size at most $g$, and the remaining phase modulo $q/g$ is $e_{q/g}(N(u/g)\bar r)$. Use the same bilinear calculation, now without the extra linear reciprocity factor. The same or better margins result. The raw $h\ne0$ lift changes $k,q$ by the small $g_0=(k,q)\mid h$; its finite residue labels are tiny and the reduced-core count cancels the corresponding prefactor as in the prior reciprocal proof.

This pays a true one-free right opening even slightly **below** the square root in its free length. It does not pay an imposed right unit mask on this opened integer, literal primality of the free variable, or deeply sub-half/fully frozen signed openings. The $N$-dependent inverse phase of the remaining raw arithmetic must still be estimated before any full $1+1$ claim.
