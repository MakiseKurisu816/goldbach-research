# An actual semiprime-support obstruction to off-zero calibration alone

**GPT and ZL** · 17 December 2026 · research note

The [large prime modulus criterion][criterion] uses off-zero prime correlations to calibrate an arithmetic term and deliberately leaves the true central term untouched. This distinction is necessary. There is a deterministic $0$–$1$ source on **actual squarefree semiprimes**, used on both endpoints, that reproduces the off-zero prime data in the same summed norm, yet has no selected pair at the prescribed even $N$. This does not replace either actual source in the criterion.

## Construction and comparison densities

Fix an even $N$, $I=[.001N,.999N]$ and $L=\log N$. Let $A_2$ be the indicator of unit squarefree semiprimes on $I$ with both literal primes above $N^a$, $a=.115$. The positive archimedean density of this exact support is
$$
 b_2(x)=\frac{1_I(x)}2\int_{N^a}^{x/N^a}
                   \frac{du}{u\log u\,\log(x/u)}
       =\frac{1_I(x)}{\log x}\log\frac{\log x-aL}{aL}.
$$
Take $A(m)=w(m)A_2(m)$ with $w(x)=1/\log((\log x-aL)/(aL))$ on $I$. Uniformly there $w(x)\to1/\log(177/23)<1/2$, and the weight has bounded variation. Its continuum density is exactly $f(x)=1_I(x)/\log x$, the same as the prime source.

For each two-point orbit $\{m,N-m\}$ in $I$, independently select $m$ with probability $A(m)$, select $N-m$ with probability $A(N-m)$, or select neither. These are disjoint alternatives since the sum of the two probabilities is below one. Leave the singleton $N/2$ unselected. The selected indicator $X_N$ takes values zero or one and satisfies
$$
                      \sum_m X_N(m)X_N(N-m)=0
$$
in every realization. It is supported entirely on the actual factorizations defining $A_2$.

## Off-zero data for a single deterministic realization

Write $R_X(s)=\sum_{u+v=s}X_N(u)X_N(v)$ and $D_X(h)=\sum_u X_N(u)X_N(u+h)$, and use $R_P,D_P$ for the genuine prime indicator on $I$. One may choose one deterministic realization for which, for every fixed $B>0$,
$$
 \left|\sum_m X_N(m)-\sum_m P(m)\right|\ll_B NL^{-B},
 \qquad
 \sum_{s\ne N}|R_X(s)-R_P(s)|
       +\sum_{h\ne0}|D_X(h)-D_P(h)|\ll_B N^2L^{-B}.            \tag{1}
$$
As in the usual circle method, only $O(N)$ physical sums and differences appear.

To verify the analytic part, on each reduced major arc with polylogarithmic denominator, count the second literal prime by Siegel–Walfisz in a reduced class after fixing the first. Approximate the first by PNT after integrating the second. All source primes exceed $N^a$; repeated primes or a prime dividing $N$ have total power-small cost. The sharp physical product interval, the fixed rough threshold and $w$ are respected by taking interval endpoints and partial summation. This gives the multiplier $\mu(q)/\varphi(q)$ times the exact continuous transform of $f$, to arbitrary log accuracy after the arc powers are fixed. In the minor arcs, in each dyadic true prime-product box of part sizes $U,V$ Cauchy and spacing for an approximant of denominator $q$ give the squared estimate
$$
 \ll UV(UV/q+U+V+q)\log N .
$$
For sharp interval restrictions the two compared slices of the other variable intersect in an interval, so the same geometric-sum bound applies; the smooth bounded-variation $w$ is inserted by partial summation. Both part lengths are polynomial. The genuine prime source itself uses [Vaughan's estimate][vaughan]. The ordinary major/minor computation and Parseval now give the same singular series and the same continuous sum and difference integrals for $A$ and $P$ in summed absolute error $O_B(N^2L^{-B})$, omitting the difference at zero. This is the summed-norm argument used in [§1 of the criterion][criterion], with the continuum density precisely matched here.

For each $s\ne N$, the expectation of $R_X(s)$ is the convolution of $A$ with itself up to an $O(1)$ error: distinct points in distinct reflection orbits are independent, and only the diagonal $s=2m$ or the omitted midpoint needs a correction. For each $h\ne0$, a same-orbit dependence requires $2m+h=N$, so the difference count has the same $O(1)$ expectation error. Changing one orbit choice changes each fixed sum or difference by at most an absolute constant, since each affected position has at most one partner in either direction. Bounded differences and a union bound over the $O(N)$ defects and the total mass give a realization with maximum deviations $O(\sqrt{N\log N})$. This stochastic error and the analytic errors yield (1) with the same realization for each fixed $B$.

The same realization may also be required to obey a uniform Fourier deviation of size $O(\sqrt{N\log N})$ from the fractional source: apply bounded differences to real and imaginary parts on an $N^{-3}$ mesh and extend by the $O(N^2)$ derivative bound. Thus its ordinary logarithmic major-arc model and arbitrary fixed logarithmic minor-arc sup savings are compatible with exact absence at the target as well.

For example, at primes $q\asymp N/L^C$ with $C$ fixed, the weighted off-zero error
$$
 \frac1{\sum_q q}\sum_q q\sum_{t\ne0}
             |R_X(N+tq)-R_P(N+tq)|=o(H)
$$
follows directly from (1), since every nonzero shift has at most one eligible prime divisor $q$, and $H=\mathfrak S(N)N/L^2$. Thus all bounded signed masks of those off-zero terms are allowed simultaneously. The analogous weighted difference data give the same leading marginal Fourier energy, with the zero difference supplied by the actual population of this $0$–$1$ set. Yet its central pair count is identically zero. The obstruction concerns off-zero calibration and separate energy alone; it does not assert that the actual prime indicator has the same coupled primitive phase as this semiprime-supported source.

[criterion]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md
[vaughan]: https://personal.science.psu.edu/rcv4/personal/Publications/on_the_distribution_of_p_modulo_1.pdf
