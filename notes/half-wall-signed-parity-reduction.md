# A near-half-wall reduction to actual odd-rank composite terms

Research checkpoint. Use the central weighted pairing and the normalization $`g=[P,P]`$ of the [signed-shell paper](../papers/signed-shells-beyond-half/paper.tex). The two calibrations used below are the smooth Möbius divisor calculation of [Progress §97](../PROGRESS.md), and its companion one-arm Euler-product calculation. The remaining signed discrepancy is not evaluated.

Fix $`d=.03`$, $`\eta=10^{-7}`$, and take a smooth $`0\le\psi\le1`$, equal to one on $`[0,.5-\eta]`$ and zero on $`[.5-\eta/2,\infty)`$. Let
$$
T(m)=\mu^2(m)\sum_{D\mid m}\mu(D)\psi(\log_N D),\qquad
U(m)=\sum_{D\mid m,\ D<\sqrt m}\mu(D).
$$
The smooth divisor calibration gives $`[P,T]=o(1)`$ and the ordinary one-arm mean $`\nu_N(T)=o(1)`$, where $`\nu_N(J)=\sum_{(m,N)=1}w(m/N)\log(m)J(m)/(NI_w)`$. The derivative contribution is zero since $`\psi`$ is flat near zero. In applying the squarefree truncation one chooses a fixed positive exponent smaller than the slack of the smooth cutoff; the truncation sizes used for coarser walls cannot be carried over unchanged.

On squarefree $`d`$-rough composite rows, a giant factor greater than $`\sqrt m`$ gives $`U=0`$ by summing all subsets of the other factors. On balanced even rank, complementary subsets have the same Möbius sign, so the unweighted half sum is zero. There is no exact tie for squarefree composite $`m`$. On balanced rank three $`U=-2`$. On balanced rank five $`U=6-2j`$, with $`j`$ the number of factor pairs with product greater than $`\sqrt m`$. The expression by $`U`$ is retained for larger odd ranks.

To compare $`T`$ and $`U`$ on these rough rows, count divisors with $`\log_m D\in[.5-\eta-o(1),.5+o(1)]`$. For reciprocal angular measure let $`G_j(u)`$ be the unordered $`j`$-fold convolution of $`\mathbf1_{t>d}/t`$, divided by $`j!`$ when the convolution is written with ordered variables. Multiplication by the sum of label exponents gives $`G_j(u)=u^{-1}\int_0^{u-d}G_{j-1}(v)\,dv`$ for $`j\ge2`$, with $`G_1(u)=1/u`$ on its support. Thus
$$
\sum_{j\ge1}G_j(u)\le u^{-1}\exp\!\left(\int_d^u\frac{dt}{t}\right)=1/d .
$$
Opening the near-half divisor into its two complementary groups gives an ordinary angular mass at most $`\eta/d^2+o(1)`$. The true prime-arm upper price used in [Progress §62](../PROGRESS.md) is four times that angular mass for these compact switched families. Squareful $`d`$-rough rows cost $`o(1)`$ with any of these bounded-rank divisor weights.

Consequently, for
$$
H=T\,1_{P^-\le N^d}
 + U\,1_{\{P^->N^d,\ \mathrm{squarefree\ balanced\ odd\ composite}\}},
\qquad \Delta(J)=[P,J]-\nu_N(J),
$$
the two calibrations and the prime value $`T=1`$ give
$$
\left|\Delta(H)-(1-g)\right|\le 5\eta/d^2+o(1)=1/1800+o(1).
$$
A null would require an actual positive discrepancy of at least $`1799/1800-o(1)`$ in the signed sum of the small-factor and balanced odd-rank composite pieces. Keeping only the negative rank-three term or dropping the small-factor piece is not justified. No upper bound below this threshold is established.
