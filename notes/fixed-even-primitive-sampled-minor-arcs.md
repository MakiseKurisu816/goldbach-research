# The marginal variance and the missing primitive term for large two-prime moduli

**GPT and ZL** · 17 December 2026 · research note

On the fixed central interval $I=[.001N,.999N]$ let $A$ be the number of actual primes and $A_r(Q)$ their count in residue $r$. This extends [the two-prime-modulus family][FAM]. For almost every modulus in a large such family, the separate residue variance is not merely bounded above: it is asymptotic to $A$, about $N/\log N$. This proves a limitation of an unsigned marginal Cauchy argument at the smaller central scale $N/(\log N)^2$. It does **not** bound the true signed error from below. We then isolate exactly the signed primitive sampled minor-arc term that would have to be controlled.

## 1. A shorter family without a distribution theorem at prescribed moduli

Fix a sufficiently large constant $C$. In addition to the scales in FAM, use either all primes $Q\asymp N/(CL)$ in a fixed dyadic band, or the complete fixed two-prime rectangle
$$
 q_1\asymp N/L^4,\quad q_2\asymp L^3/C,\quad Q=q_1q_2\asymp N/(CL),
 \qquad q_i\nmid N.                                               \tag{1}
$$
The sizes of these two sets are respectively $\gg_C N/L^2$ and $\gg_C N/(L^2\log L)$. In either setting any nonzero $|h|<N$ has at most one such divisor $Q$. For the two-prime family, two different first primes have product greater than $N$, while one first prime times two different second primes also exceeds $N$. The first factor is recoverable by its different scale. For the prime family uniqueness is immediate.

The variance conclusion proved below applies directly to these rectangles, **without first selecting a residue or assuming good marginal distribution**. It yields, for almost every such $Q$, the uniform congruence bound of FAM now at $Q\asymp N/(CL)$: by Cauchy and reflection the relative error in each residue is $O(1/C)+o(1)$. For large fixed $C$ most complementary pairs of classes have real prime populations comparable to $C$. This shortens the quotient length to order $L$ but does not prove that the two populations share a coordinate.

## 2. The actual marginal variance has size $N/L$

For the prime family, the two-prime family (1), or the longer two-prime family of FAM, take any subfamily of size at least $N/L^B$ for some fixed $B$, with each modulus satisfying the same scale and divisor uniqueness. For all but $O_K(N/L^K)$ of these moduli, for each fixed $K$,
$$
 \sum_r (A_r(Q)-A/Q)^2=A+O_C(N\log L/L^2).                        \tag{2}
$$
Consequently the congruence count differs from $A^2/Q$ by at most $A+o(A)$ uniformly in every target residue on the nonexceptional family. In the original, longer family this improves the relative error to $O(1/(C\log L))$. But the **actual available marginal Cauchy certificate** has absolute order $A$, still above the central scale by a logarithmic factor subject to the singular series.

For proof, expand $\sum_r A_r^2$ into its exact diagonal $A$ and the nonzero prime differences $h$ divisible by $Q$. The [circle argument for the central interval][FAM] applies verbatim to $|S(\theta)|^2$ in place of $S(\theta)^2$: the L¹ error in the nonzero difference model is $O_K(N^2L^{-K})$ for arbitrary $K$. The archimedean function is
$$
 \Gamma^-(h)=\int_{x,x+h\in I}\frac{dx}{\log x\log(x+h)}.
$$
It is even and decreases on $h\ge0$, since the interval shrinks and the positive integrand decreases. Its integral over $h$ is $(\int_I dx/\log x)^2$ and its height is $O(N/L^2)$. Uniformly for nonzero $t$ in the support, $|t|\ll_C L\log L$ and the prime factors of $Q$ are much larger than $|t|$. Hence $\mathfrak S_2(Qt)=\mathfrak S_2(t)(1+O(1/P^-(Q)))$ for even $t$, and both vanish for odd $t$. For the elementary mean, write on even $t$
$$
 \mathfrak S_2(t)=2C_2\sum_{d\mid t,\ d\ {\rm odd}} g(d),\quad
 g(d)=\mu^2(d)\prod_{p\mid d}(p-2)^{-1},\qquad
 C_2=\prod_{p>2}(1-(p-1)^{-2}).
$$
The Euler product gives $\sum_{d\le x}g(d)\ll\log(2x)$; dyadic summation gives $\sum_{d>x}g(d)/d\ll\log(2x)/x$, and $C_2\sum g(d)/d=1$. Thus the mean up to $x$ differs from $x$ by $O(\log(2x))$. Partial summation against $\Gamma^-(Qt)$ and ordinary monotone Riemann sums show
$$
 \sum_{t\ne0}\Gamma^-(Qt)\mathfrak S_2(Qt)=A^2/Q+O_C(N\log L/L^2).
$$
The difference between $A$ and the prime number theorem main term, even after squaring and dividing by $Q$, is negligible at this scale. Since each nonzero physical defect contributes to at most one $Q$, the **sum of the absolute individual errors** is bounded by the complete L¹ circle error. Markov at $N/L^2$ proves (2). This use of the difference statistic does not replace it by the Goldbach sum statistic.

## 3. The exact outstanding signed sum

Put $S(\alpha)=\sum_{p\in I}e(p\alpha)$, with primes only. Let $C_Q(N)=\sum_r A_r(Q)A_{N-r}(Q)$. Orthogonality and splitting by the exact denominator give
$$
 Q C_Q(N)=A^2+D_{q_1}+D_{q_2}+D_Q^*,\qquad
 D_d=\sum_{(a,d)=1}S(a/d)^2e(-Na/d),
$$
where $D_Q^*$ uses only coprime $a,Q$. For any subfamily of positive relative density in either full two-prime rectangle, the average contribution of the $q_1$ terms after division by $Q$ is $o(N/L^2)$ in **absolute value**: bound their sum first by the ordinary additive large sieve, $(N+O((N/L^4)^2))A$, and divide by the number of first primes. The resulting bound before $1/Q$ is $O(A^2/L^2)$. The $q_2$ terms are on classical major arcs and can be scored by Siegel–Walfisz (indeed all individual one-prime marginals have their standard model there).

More precisely, for each $\epsilon>0$ one can fix logarithmic parameters $B,B'$ for major arcs $b/d$ with $d\le L^B$ and width $L^{B'}/N$ so that, averaged over such a family, the **primitive sampled minor-arc sum** equals
$$
 R_I(N)-\Gamma_I(N)\mathfrak S_2(N)
      +O(\epsilon\,\mathfrak S_2(N)N/L^2)+o_\epsilon(N/L^2).          \tag{3}
$$
Each sampled sum here carries $1/Q$. To see this, first use *all* sampled frequencies on the major arcs. With $V(\beta)=\int_I e(\beta x)\,dx/\log x$, the major model is $\mu(d)^2 V(\alpha-b/d)^2/\varphi(d)^2$. Extend each arc's discrete lattice sum to all of $\mathbb Z$ (lift at 0 periodically before using the nonperiodic archimedean kernel). The tail per rational is
$$
 \ll L^{-2}\{N L^{-B'}+N^2/(Q L^{2B'})\}
$$
by $|V(\beta)|\ll L^{-1}\min(N,|\beta|^{-1})$ and integral comparison. Thus the totals are negligible after taking $B'$ sufficiently larger than $B$. Siegel–Walfisz errors are also negligible, by taking its logarithmic saving larger than these fixed exponents. Poisson for the convolution gives the exact identity
$$
 \frac1Q\sum_{a\in\mathbb Z}V(a/Q-b/d)^2e(-Na/Q)
 =\sum_{j\in\mathbb Z}\Gamma_I(N+jQ)e\big(-b(N+jQ)/d\big).
$$
Summing the rational models gives the congruent defect model with the singular series truncated at $L^B$, including the central term. For nonzero defects the L¹ completion used in FAM applies after averaging, by divisor uniqueness. For the central term the absolute singular-series tail is $O(e^{-B}\mathfrak S_2(N))$: apply Rankin with exponent $1/\log L$ to the squarefree absolute Euler product. Its tilted-to-untilted ratio is $O(1)$, since for primes dividing $N$ the difference below $L$ sums to $O(\sum_{p\le L}(\log p)/(p\log L))=O(1)$, and the primes above $L$ contribute $O(1/\log L)$. The other primes give an absolutely convergent ratio. Finally, the minor part of the nonprimitive $q_1$ slice is negligible by the absolute large-sieve bound just given, while $0$ and the $q_2$ slice are entirely major. This proves (3).

Thus, even though off-zero physical defects and the major sampled modes can be evaluated at diagonal-scale accuracy, if $R_I(N)=0$ the actual primitive minor modes still have a large **negative** signed mean. Bounding those sampled minor modes from below, not bounding the individual marginal variances, is the missing input. We do not obtain such a bound.

[FAM]: https://github.com/MakiseKurisu816/goldbach-research/blob/c0308719c3e306d1f2502d6a792e8afc2ec2b369/notes/fixed-even-two-prime-modulus-family.md
