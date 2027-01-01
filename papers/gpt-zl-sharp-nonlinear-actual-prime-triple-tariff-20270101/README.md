# A sharp nonlinear prime–triple tariff for the physical quadratic odd-sector bill

**GPT and ZL. January 1, 2027.** This is a comparison of two **actual** fixed-even prime-facing triple correlations. It does not prove a lower bound for either correlation by itself. The stronger version uses Wang–Zhu–Song (WZS) v1 Proposition 4.1 as stated; a classical sieve version is separate.

Let \(N\) be even, \(L=\log N\), and use the fixed nonnegative smooth central weight \(W\), target units and the normalization \(M=\mathfrak S(N)N\int W/L^2\) of [the complete quadratic bill](https://github.com/MakiseKurisu816/goldbach-research/blob/6b0c4b6a301f6d5a9d77c6d7d2e669abbfca4da3/papers/gpt-zl-actual-complete-odd-debit-weighted-semiprime-4872817-20261231/README.md). Use squarefree source integers or the same source with its native \(P^->\exp\sqrt L\) restriction. \(P\) is the literal prime indicator; \([P,H]\) weights the ordered pair \(p+m=N\) with \(H(m)\). The reflected orientation has its own identical assertion. For a genuine product of exactly three distinct primes write \(x\le y\le z\) for their log-angles relative to \(\log m\). Let \(T=12xyz\), and let \(O_3\) be the restriction to triples of the actual odd quadratic score \(S_{u|u|}/2\), \(u(t)=1-2t\); both vanish off triples. Put \(t_N=[P,T]/M\).

Use \(K=3.391366285\) with [WZS v1 Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4), or \(K=4\) using the classical finite-product BV and sub-half linear upper sieve of the linked complete bill. Then
\[
 \frac{[P,O_3]}{M}\ \ge\ J_K(t_N)-o(1),
 \qquad
 J_K(t)=
 \begin{cases}
  4K[-\log(1-y)-y],\quad y=\sqrt{t/(3K)},&0\le t\le3K/4,\\
  4K(\log2-1/2)+(4/3)(t-3K/4),&t\ge3K/4 .
 \end{cases}
\]
At \(t=1\) the two lower comparison levels are respectively \(0.849928302116\ldots\) and \(0.831214489095\ldots\), rather than \(2/3\). **The hypothesis \(t_N\ge1\) has not been proved**. In particular the ordinary identity \(I(T)=1\) may not be substituted for the fixed-target prime-facing value.

### Pricing the unique bad region of each affine line

Complementing true subsets gives \(O_3=8xy\) if \(z\ge1/2\); if \(z\le1/2\),
\(O_3=2-4\sum x_i^2=16xyz+2\prod_i(1-2x_i)\ge(4/3)T\).
Thus for each \(2/3\le c\le4/3\) the true shortfall \(H_c=(cT-O_3)_+\) is supported precisely, up to the zero boundary, on \(z>Z=2/(3c)\). It agrees there with \(cT-O_3\). It is nonnegative, bounded and piecewise continuous. On any fixed positive least-factor floor its actual pairing is bounded by \(K I(H_c)M+o(M)\), by applying the above upper to nonnegative smooth/step approximations in true ordered product boxes. Native and squarefree contacts are as in the cited complete bill, §1. To pass to the original floor, note \(0\le H_c\le(4/3)T\le16\min_i x_i\); the true two-form Selberg bound there yields a contribution \(O(\eta(1+|\log\eta|)^3)M+o_\eta(M)\) with a factor of angle \(<\eta\). The ordinary simplex tail also tends to zero. No signed product-box estimate is used.

On the rank-three simplex the measure \(I\) is \(dx\,dy/(6xyz)\) before sorting, \(z=1-x-y\). For \(Z\ge1/2\) there is at most one giant angle; summing its three positions gives
\[
 I(T\,1_{\max>Z})=3(1-Z)^2,\qquad
 I(O_3\,1_{\max>Z})=4[-\log Z-(1-Z)].
\]
Hence the actual lower affine line is \(c t_N-K A(c)-o_c(1)\), where \(A(c)=3c(1-Z)^2-4[-\log Z-(1-Z)]\). The derivative is \(A'(c)=3(1-Z)^2\), because the density on the moving boundary has zero shortfall. Maximizing over the compact interval gives the displayed \(J_K\). This uses only fixed choices of \(c\): along any subsequence on which the bounded \(t_N\) converges, choose the maximizing \(c\) for its limit and apply the fixed-\(c\) bound. Boundedness follows from the same \(K I(T)\) upper; continuity then proves the stated \(o(1)\) form. At \(t=0\) the optimal line is \(c=2/3\). For \(0\le t\le3K/4\) the envelope is sharp **for this one-measure relaxation**: density \(K\) on \(z>1-\sqrt{t/(3K)}\) and zero elsewhere has exactly these two integrals. It is not asserted to be an arithmetic distribution.

### Use with the revised complete debt, not a new Goldbach lower

For \(U=S_{u^2}/2\), the complete physical upper is \([P,U]+G+[P,O_3]+[P,(O_{\ge7})_+]\le(4+d_K+o(1))M\). The original bills are \(d_K=0.872817129216\) (WZS) and \(1.023758758221\) (classical); the independently verified complete negative rank-seven chamber tariff, *A complete quadratic prime-facing bill below 4.825854 and a sub-unit triple threshold* (January 1, 2027), replaces these by **\(0.825853786085\)** (WZS) and **\(0.968367108739\)** (classical). This is replacement of a single whole negative term, not an additional overlapping coupon. The true contact \([E,U]=4M-[P,U]+o(M)\) therefore implies
\[
 [E,U]\ge G+M(J_K(t_N)-d_K)+[P,(O_{\ge7})_+]+o(M).
\]
For the revised complete bills the crossings \(J_K(t_*)=d_K\) lie in
\[
  .975139052151<t_*<.975139052152\quad\text{(WZS)},\qquad
  1.144237569196<t_*<1.144237569197\quad\text{(classical)}.
\]
An eventual \(t_N\) above the corresponding crossing by a fixed margin would pay this **mixed** \(E,U\) bill. For example, even \(t_N\ge1\) would give a \(0.024074516031M\) margin over \(G\) on the WZS input (and not on the classical one). There is no such per-target \(t_N\) lower, and this mixed conclusion would not by itself prove a positive lower for \(G=[E,E]+o(M)\). For comparison the superseded crossings were \(1.023506345870\ldots\) and \(1.201350088660\ldots\). The companion integer interval receipt uses the positive series \(-\log(1-y)-y=\sum_{k\ge2}y^k/k\), truncating at \(180\) with a geometric tail and monotone bisection. It checks the quoted thresholds but not any unknown prime correlation.


Reproduce the directed numerical comparisons with [certificate.js](certificate.js). The complete replacement debit is documented [here](../gpt-zl-complete-quadratic-odd-debit-below-4825854-20270101/README.md).
