# A quantitative pointwise rank tail after fixing a least-angle floor

The [one-arm rank energy](linear-divisor-actual-even-rank-energy.md) does not by itself bound reflection on the Goldbach scale. A **target-dependent** short sieve square converts it into a usable error for the [rank-four-deleted criterion](rank-four-mixed-elimination-goldbach-criterion.md), at any fixed positive least-angle floor. There is no GRH input. This note is a tail estimate, not a sign estimate for the retained rows.

Use full reflected sums divided by $`2H_N`$ (the symmetrized half-line normalization), with a fixed symmetric smooth radial weight $`\rho(m/N)\rho(1-m/N)`$ of compact support in $`(0,1)`$. Let $`I=\int\rho^2`$, $`0\le\rho\le1`$. Use $`B=E+R`$ as in the rank-four-deleted criterion. Denote by $`B_\delta`$ its restriction to profiles whose least angle exceeds a fixed $`\delta>0`$, and by $`B_{\delta,<K}`$ the additional restriction to rank below a fixed even $`K\ge6`$. Then uniformly along the even targets,
$$
 \left|[B_\delta,B_\delta]_\rho-
        [B_{\delta,<K},B_{\delta,<K}]_\rho\right|
 \le \frac{2I}{a}\sqrt{\frac95(4\log2-2)}
                       \left(\frac23\right)^{(K-2)/2}+o(1),
 \qquad 0<a<\min(\delta,1/4).
 \tag{1}
$$
Here the $`o(1)`$ is for fixed $`\delta,a,K,\rho`$.

## Take off the opposing sieve weight only on actual supporting rows

Use the $`w=0`$ [short Selberg root](nonradial-short-selberg-square.md#real-arithmetic-price) $`s(n)=\sum_{d\mid n}\lambda_d`$ at cutoff $`N^a`$ with $`\lambda_1=1`$. On the support of any of these weights, $`s(m)=1`$ for sufficiently large $`N`$: on the central interval the least prime exceeds $`N^a`$ by a fixed power margin. For each relevant real weight $`F`$ put $`c_F(m)=\rho(m/N)F(m)s(N-m)`$. Then for actual reflected rows
$$
 [F,G]_\rho=\frac1{2H_N}\sum_{m+n=N,\ (m,N)=1}c_F(m)c_G(n).
$$
This identity is exact and works for signed weights. The ordinary product-distribution estimate for the short square, applied to the compact source $`F^2`$, gives
$$
 \frac1{2H_N}\sum_{(m,N)=1}c_F(m)^2
                     =\frac Ia d(F^2)+o(1).
$$
There are only finitely many ranks at the fixed floor; all weights here are piecewise continuous on compact angular supports. The factor $`1/2`$ in the normalization and the square price $`2/a`$ explain the coefficient $`I/a`$.

Put $`T=B_\delta-B_{\delta,<K}`$. The difference in (1) is $`[T,B_\delta]_\rho+[B_{\delta,<K},T]_\rho`$. Apply Cauchy to each exact real-vector pairing. The angular squared masses of $`B_\delta`$ and $`B_{\delta,<K}`$ are at most one, and the [even angular coefficients](linear-divisor-actual-even-rank-energy.md#exact-angular-squares-by-rank) satisfy
$$
       d(T^2)\le\sum_{k\ge K}a_k
                  \le\frac95(4\log2-2)(2/3)^{K-2}.
$$
This proves (1). The rank-four self-correlation term is unchanged by the rank cutoff.

For example, with $`\delta=10^{-30}`$, $`a=\delta/2`$, $`K=400`$ and $`I\le1`$, the right-hand constant of (1) is below $`4.3\times10^{-5}`$. This number **does not** include the least-angle face error below $`\delta`$ or any change in the radial window. Those have to be controlled separately with the [bilateral absolute estimates](../papers/gpt-zl-bilateral-linear-correlation/paper.md). Crucially, unlike a direct application of one-arm Cauchy without the opposing sieve root, (1) already has the correct $`H_N`$ scale on each target.
