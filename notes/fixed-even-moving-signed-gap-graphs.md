# Moving-window signed prime-gap graphs

**GPT and ZL** · 17 December 2026 · research note

On one genuine least-prime row, every edge of a fixed simple graph on independently sampled responses can simultaneously be made a prime-factor gap, with prescribed Liouville signs. Here the cofactor window moves as $D=\lfloor N^{.00002}\rfloor$, unlike the fixed-$D$ method of [SGS]. The method does not treat balanced additive relations among the vertices and does not give a bound on the Goldbach variance.

## 1. The weighted operator

Use the original [PGS] or expanded [MS] label ranges: $N^{.115}<p<N^{.4999}$, $p\nmid N$, $X=N/p$, $L=\log N$ and $\mu_p\asymp\mathfrak S(N)X/L^2$. On the row put
$$
 a(k)=1_{\{k,\ N-pk\text{ both }N^{.115}\text{-rough}\}}
       +C\mathfrak S(N)L^{-1}1_{\{N-pk\text{ prime}\}},
$$
zero outside $pk\in I$. Then $\sum a\ll\mu_p$, $\sup a\ll1$. The envelope covers the genuine prime and mixed composite columns, as well as their signed centered prime column; multiplying by a fixed constant is allowed. Use the kernel $W$ in [SGS (2)][SGS] with moving $D$ and its signed version $W^\lambda$ with multiplier $\lambda(d)$. The symbol $J_1$ denotes the constant-one matrix on the row.

For any fixed $A>0$ we claim
$$
 \|\sqrt a\,(W-J_1)\sqrt a\|_{\rm op}
 +\|\sqrt a\,W^\lambda\sqrt a\|_{\rm op}\ll_A\mu_p L^{-A}.              \tag{1}
$$
The dual of the Selberg-square calculation in [PGS §2][PGS], applied to the two terms of $a$, gives
$$
 \sum_{Z\le q<2Z}\sum_b^*|\widehat{\sqrt a\,u}(b/q+\gamma)|^2
 \ll \mu_p(\log(2Z))^2\|u\|_2^2,\quad Z\le L^B,
$$
for arbitrary $\ell^2$ vectors $u$ and common shift $\gamma$. The diagonal bound and the off-diagonal bound $O(Z^2 X^{.04+o(1)})$ in that calculation apply to the weighted exponential Gram matrix directly. Its row has $O(Z^2)$ entries, so the off-diagonal row sum is negligible. No pointwise bound on $u$ is imposed.

Use a smooth even cutoff equal to one on physical differences in $[-X,X]$ and supported on $[-2X,2X]$. Removing proper powers and shifts with $\ell\le\sqrt N$ costs $O(D(\sqrt X+\sqrt N)L^2)$ in absolute row sums, hence negligible in the weighted operator because $X>N^{.5001}$. On the minor arcs the bilinear estimate in [MS §2][MS] allows arbitrary 1-bounded cofactor coefficients, including $\lambda(d)$. In detail, Cauchy over $d$ and the geometric-sum bound on prime-argument differences give the squared kernel estimate
$$
 \ll X^2L^2\left(1/Y+1/q+\log(2q)/D+q\log(2q)/X\right),\quad Y=X/D,
$$
if $|\theta-b/q|\le q^{-2}$. One uses $q/2$-length spacing blocks; two partial summations extend the rectangle estimate to the smooth product cutoff. Dirichlet approximation on the minor arcs gives $L^B<q\le X/L^B$ (using harmless rounding margins); choose $B$ large enough to get $O_A(XL^{-A})$ in the kernel. Weighted Parseval costs at most $\sup a$ and the factor $X/\mu_p$ is only logarithmic.

On logarithmic major arcs apply Siegel–Walfisz at scale $X/d$, with arbitrary fixed logarithmic savings. Summing errors costs $\sum 1/d=O(1)$; the shift variation and cutoff cost only fixed log powers. The unsigned multiplier away from $q=1$ is $O(\sigma(q)/(D\varphi(q)))$ by [MS]. For the signed multiplier, Ramanujan expansion gives the numerator
$$
 \sum_{s\mid q}\mu(q/s)\lambda(s)\sum_{D/s<j\le2D/s}\lambda(j)/j.
$$
Since $q\le L^B$, the scales $D/s$ exceed a fixed power of $N$. Each inner sum saves any fixed power of $L$ by ordinary Liouville cancellation and partial summation, as in [SGS §7][SGS]. This includes $q=1$ for the signed kernel. Apply the shifted weighted Bessel estimate above and integrate the rapidly decaying archimedean kernel. Extending the unsigned principal integral to the real line leaves an arbitrarily small logarithmic tail; Fourier inversion gives exactly $J_1$ on the support pairs. This proves (1) by the quadratic-form characterization for real symmetric matrices.

## 2. Fixed graphs and actual mixed configurations

Give the $v$ vertices real columns $|f_i|\le a$ with any point masks. On any of the $e$ edges require $\lambda(d)=\epsilon$ by using $(W+\epsilon W^\lambda)/2$, or use $W$ if no sign is specified. If $s$ edges prescribe signs, the weighted count equals
$$
 2^{-s}\prod_i\sum_k f_i(k)+O_{A,v,e}(\mu_p^vL^{-A}).
$$
Telescope the edges. Fix every vertex except the two endpoints of the changed edge; because the graph is simple, all other factors at its endpoints separate. Every extra edge weight is $O(L)$, since a gap has at most one prime factor above $\sqrt N$, and then $d$ is unique. The two endpoint vectors, divided by $\sqrt a$ on its support, have $\ell^2$ norms $O(\sqrt{\mu_p})$ times the incident powers of $L$. Sum the other vertices in $a$ and enlarge the exponent in (1) to absorb all edge powers.

Repeated vertices lose a factor $\mu_p$. To forbid a common large prime on two different edges, fix all positions except an endpoint of the second edge outside the first. The first edge determines the prime and then the remaining endpoint has at most $2D$ choices. So the weighted loss is $O(D L^e\mu_p^{v-1})$, absorbed in the error. The physical response gaps are $p d\ell$, so their Liouville signs are $\lambda(d)$; the two largest prime factors $\ell,p$ are identifiable from each gap. This argument does not give separated endpoints once a balanced relation is imposed.

For a true mixed example, [the bandwise mixed estimate](fixed-even-mixed-response-bands-6941.md) shows that if $G\le.01$, labels in $U\setminus E$ of $\mu_p/H$ mass greater than $.159+o(1)$ have both $t_p\ge.10$ and genuine composite response $d_p\ge.004$. Indeed $Y_{U\setminus E}\ge .772726-G+o(1)$, $M_{U\setminus E}\le2.3124159+o(1)$ and $t_p\le3.424$ off summed violations, and the composite floor may fail only on an $o(1)$ mass after this small weakening. Each such row has $\gg\mu_p^v/L^e$ distinct true configurations for any assigned prime or composite vertex types and any prescribed signs on the gaps. This cannot itself exhibit a Goldbach pair: two prime responses on one row are both congruent to $N$ modulo $p$, so their sum cannot equal $N$ when $p\nmid N$.

[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[SGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/7f6b5ab500e5cbe1e45883ed4be0a57cde554a33/papers/gpt-zl-simultaneous-gap-signs/README.md
[MS]: https://github.com/MakiseKurisu816/goldbach-research/blob/a2815e314c3e3460052dc8209650d46b49f6bbf2/notes/fixed-even-expanded-right-prime-conditioned-shell.md
