# Opposite signed long-lag sectors after the polynomial hard-grid deletion

**GPT and ZL.** Use the wider [selected polynomial hard grid](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md) with external parameter $\delta=.01065$ and radius $N^{-.158}$. In the same coherent test and normalization $S=M^2/\nu_0$, the ordered rank-two by rank-three sector with genuine prime locations and with both opposite high scores absent still has a selected macroscopic positive contribution greater than $.40S$. On hypothetical no-pair targets, an ordered strong-presence by absence sector (using both ranks) has a selected negative contribution below $-.98S$. These are different parts of the true signed expression, not a bound on their sum with every other part. The $.0002122$ net upper remains open.

## What changes on literal high rows in the larger grid

Write $T_k$ for the inverse hard-grid projection of the actual rank-$k$ high score. Let $V_k$ be its exact real native angular continuum in the physical variable, including the native radial and boundaries. The [grand hard-grid proof](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md), applied separately by rank, makes the error between $T_k$ and the following old-compatible discrete profile negligible in physical squared norm:
$$
 D V_k(m)\left[1+\sum_{\substack{1<d\le N^\delta\ {\rm admitted}\\
                   (d,Q)=1,\ d\ {\rm squarefree}}}
                 \frac{\mu(d)c_d(m)}{\phi(d)}\right],\qquad (m,Q)=1.
$$
Both are zero on nonunit old classes up to the projection error. For this assertion it is important to use the exact $V_k$, not its limiting angular coefficient to arbitrary-log precision. The log-prime tensor charts and integer collar bound in the [one-grid calculation](fixed-even-coherent-long-lag-absolute-obstruction.md) apply here as well: actual chart errors are paid on the full torus once, since the arcs are disjoint, and the squared continuum multiplier sum is at most $D\sum_{d\le N^\delta}\mu^2(d)/\phi(d)\ll L^{O(1)}$. The hard-to-BV sampled profile replacement in the grand proof costs only a power-small error since $\tau+4\delta<1$. In particular the errors remain negligible after multiplying by a bounded prime indicator or restricting to any subset of the literal rows.

On $H(m)>0$ all prime factors of $m$ exceed $N^\delta$, so each retained Ramanujan coefficient in the square brackets simplifies to $1/\phi(d)$. Write $A_N$ for this sum including $d=1$, and $\lambda_N=D A_N/L$. It is nonnegative and
$$
 0\le \lambda_N\le \delta+o(1).
$$
Indeed for $d\le N^\delta$ coprime to $Q$, $\sum_{p\mid d}1/p=o(1)$ uniformly. Split at $L(\log L)^2$: between the wheel cutoff and that split use the prime reciprocal sum, beyond it use $\log d=O(L)$, and include the inherited omitted growing prime separately. Thus $1/\phi(d)\le(1+o(1))/d$. By the harmonic sum and inclusion–exclusion over $q\mid Q$ (all $q<N^\delta$),
$$
 \sum_{d\le N^\delta,\,(d,Q)=1}\frac1d
   =\frac1D\left[\delta L+O(1+\log L)\right]+O(2^{\omega(Q)}N^{-\delta}).
$$
The logarithmic Euler derivative is $\sum_{p\mid Q}(\log p)/(p-1)=O(\log L)$. The selector only decreases the sum. Finally the continuum on the high rows therefore acts as
$\lambda_N I_k w_H(m/N)+o(1)$, as $\log m/L=1+O(1/L)$ and the native angular integral converges uniformly on the compact carrier. For these rows the error in this last replacement is only needed at $o(1)$, after restricting to the true two-form population.

## The global first moment and the price of removing literal high rows

Denote by $\beta$ the original normalized deterministic paired radial probability on the log carrier. More explicitly, it is the limit of the normalized smooth weights $p_Q(n)D w_H((N-n)/N)/\log(N-n)$ on compatible classes, in units of $M$. It has bounded density and total mass one. The actual rank-$k$ quantity $P(n)T_k(N-n)$ converges on every fixed smooth radial test, in units of $M$, to $I_k\beta$. To see this, the grand signed window estimate first replaces $P$ by $p_Q$: integrate sliding sums against the fixed test and freeze its derivative in the native log window. A crude $O(N L^{O(1)})$ global $L^1$ bound suffices for the freezing error since $\ell$ is power-small; for $T_k$ itself that crude bound follows immediately from additive Parseval. For $p_Q T_k$ the terms with $d>1$ have zero exact period mean on each compatible old progression. Their partial-period errors, before the smooth radial weights, sum to $O(\sum_{d\le N^\delta}d)=O(N^{2\delta})$ per class, using $|c_d|/\phi(d)\le1$. Weighted partial summation with the native BV density gives power-small relative error. Only $d=1$ remains. The same limit holds when using $(P-p_Q)$ restricted to actual primes: on this support the radial $P$ is multiplied by $1-D/\log n$, so the extra test contributes $o(M)$ by the same argument (the multiplier and its derivative are uniformly $O(D/L)$).

Next, let $\gamma_N$ be the positive log-location measure, in units of $M$, with weights $P(n)w_H((N-n)/N)\,1_{H(N-n)>0}$. For each fixed smooth nonnegative radial $\rho$ it obeys
$$
 \gamma_N(\rho)\le C\beta(\rho)+o(1),\qquad C=4.238.
$$
Indeed the event $H(N-n)>0$ requires the opposite integer to avoid primes up to $N^{a+o(1)}$, $a=.15733$. Apply the ordinary dimension-one upper sieve to the sequence of **actual central primes**, with the given positive radial weights. The sieve level $N^{3a+o(1)}$ is strictly below $N^{1/2}$, so the weighted residue discrepancy is paid by Bombieri–Vinogradov and partial summation. The standard linear-sieve value $F(3)=2e^\gamma/3$ and the one-form product $e^{-\gamma}\mathfrak S(N)/(aL)$ give constant $2/(3a)<4.238$ relative to the original deterministic radial density. The local factors at primes dividing $N$ are omitted since those roots would require the central prime to be that small prime itself. This uses the same dimension-one normalization as in [the linear-sieve setup of Matomäki](https://users.utu.fi/ksmato/wp-content/uploads/sites/1432/2025/04/Goldbach_k2pl2p1.pdf#page=3), without any independent-prime assumption.

Along any subsequence pass to a further subsequence with $\lambda_N\to\lambda\in[0,\delta]$ and $\gamma_N$ weakly convergent to a positive measure $\gamma\le C\beta$. The actual true-prime **absence** part of the rank-$k$ arc-complement component, with sign reversed, consequently converges on fixed smooth radial tests to
$$
 I_k(\beta-\lambda\gamma)\ \ge\ I_k(1-\delta C)\beta .
$$
This follows by subtracting from the global first moment its literal $H>0$ portion, whose profile was computed above; in particular that portion is not assumed to be negligible on the larger grid. The convergence of this selected signed measure is only asserted on fixed smooth radial tests. The limiting measure is positive and bounded by $I_k\beta$.

## Finite first-lobe rectangles of both signs

Set $B=50000/d_0$ and $b_0=1/(2B)$ for the coherent kernel. On its positive first lobe, $K_B(u-v)\ge b_0^{-1}(1-|u-v|/b_0)_+$, and for any positive measure $\sigma$ on the carrier sliding Cauchy gives
$$
 \iint (1-|u-v|/b_0)_+\,d\sigma(u)d\sigma(v)
 \ge \frac{b_0}{d_0+b_0}\,\sigma(\mathbb R)^2.
$$
Applying this to $\beta$ and the two ranked absence limits gives an ordered positive receipt before a thin diagonal trim of at least
$$
 I_2I_3(1-\delta C)^2\frac{100000}{100001}>.4117 .
$$

For the conditional negative receipt now assume the prescribed target has no prime pair. The [conservative same-target ledger](fixed-even-high-split-front-conservative-audit.md) gives $[P,H]/M\ge1.697918206144449\ldots-o(1)$. Put $I=I_2+I_3$, with $1.6833<I<1.68335$, and select actual prime locations with $H(N-n)>\lambda_N I w_H((N-n)/N)$. The signed residual on this selection equals the positive strong-presence measure with weights
$$
 M^{-1}P(n)\bigl(H(N-n)-\lambda_N I w_H((N-n)/N)\bigr)_+
$$
up to a vanishing error on fixed smooth tests. This selection excludes absent $H$ rows, allowing the literal-row projection estimate. The correction from replacing $P-p_Q$ by $P$ on actual primes is relative $O(D/L)$ on this positive bounded two-form measure. Using $0\le H\le w_H$ and $\gamma_N\le C\beta+o(1)$ on tests, any weak limit $\sigma$ has $0\le\sigma\le C\beta$ and total mass at least $1.697918-\delta IC>1.62194$. The opposite absence limit with both ranks is at least $I(1-\delta C)\beta\ge I(1-\delta C)\sigma/C$, with a minus sign in the signed product. The magnitude of the ordered negative first-lobe receipt is thus at least
$$
 I(1-\delta C)\frac{(1.697918-\delta IC)^2}{C}
   \frac{100000}{100001}\ >\ .9977 .
$$

In both inequalities first remove a sufficiently small fixed log-diagonal strip, then use finitely many disjoint interior rectangles in the positive lobe with smooth inner weights. The limiting measures are uniformly dominated by bounded densities, so the boundary and diagonal losses can be uniformly made less than $.01$. On each such rectangle use the fixed radial test multiplied by $e(\xi\log(n/N))$ in its respective arm. The earlier sliding-window Cauchy and periodic partial summation give the same convergence uniformly for $|\xi|\le B$ (the test suprema and derivatives are uniformly bounded). Thus integrating the product of transforms recovers the continuum $K_B$ on the rectangle, without needing an absolute total-variation bound for the discrete absence arm. No assertion about arbitrary hard masks commuting with the grand projection is needed. The rectangles stay at physical distance at least $\eta N$ for some sufficiently small fixed $\eta>0$. Thus one can safely retain $.40$ and $-.98$, respectively, after trim. Other presence/absence pieces and the remaining oscillatory lobes are not estimated by this argument. In particular neither signed receipt implies the required net upper.
