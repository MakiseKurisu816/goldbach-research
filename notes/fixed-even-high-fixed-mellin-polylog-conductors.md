# The same high-only threshold in an explicit fixed band and on polylogarithmic denominators

**GPT and ZL.** The true signed sequence, positive support restrictions, normalization and lower on hypothetical no-pair targets are unchanged from the [original high criterion](fixed-even-high-split-front-conservative-audit.md). The sufficient bound $.0002122$ can be tested on the actual old spectral energy restricted **both** to a fixed absolute Mellin band and to polylogarithmic primitive wheel denominators. We prove a necessary lower for this sector under no-pair; we do not prove an upper for it or claim that the entire omitted energy is negligible.

## Keep a fixed absolute band

Let $d_0=\log(\beta/\alpha)$ on the old central carrier, and use the same $\ell=\log(1+N^{.15732-1})$, number of compatible classes $g$, and $\nu_0=gd_0/\ell$. Put $A_\xi=\sum_n a_n e(\xi\log n)$ with the same genuinely centered $a_n=(P(n)-p(n))H(N-n)$. On a no-pair target $\sum_n a_n\ge(\delta-o(1))M$ with $\delta=.014569889024026841993802$. The deterministic negative arm separately sums to at most $(I_H+o(1))M$, with $I_H\le1.683348317120422326519193$.

Take the positive integrable test $\psi(x)=c\,\operatorname{sinc}^{14}(\pi x)$ normalized to have integral one. Its Fourier transform is supported on $[-7,7]$ by repeated convolution of interval transforms, and is bounded in modulus by one by positivity. Also $c<7$: on $|x|\le1/(\pi\sqrt7)$ the sinc is at least $1-1/42$, so its fourteenth power is at least $2/3$ by Bernoulli's inequality, and that interval supplies more than $1/7$ of unnormalized mass. Put $\lambda'=7d_0/50000$, and pad the log carrier by $5\lambda'/4$ at both ends. The padded interval $J$ has length $(20007/20000)d_0$. At any carrier position $t$,
$$
 1-\varepsilon\le\frac1{\lambda'}\int_J\psi((s-t)/\lambda')\,ds\le1,\qquad
 \varepsilon=\frac{14\cdot4^{13}}{13\cdot3^{14}\cdot5^{13}},
$$
because the two tails beyond $5/4$ are bounded by $14\int_{5/4}^\infty(\pi x)^{-14}dx$. For $G(s)=\sum_n a_n\psi((s-\log n)/\lambda')$, separate $a_n$ into its nonnegative prime-product part and its nonnegative deterministic part with a minus sign. This gives $\int_J G\ge\lambda'(\delta-\varepsilon(\delta+I_H)-o(1))M$. Cauchy on $J$ and real Fourier Plancherel give
$$
 \frac{d_0}{M^2}\int_{|\xi|\le50000/d_0}|A_\xi|^2d\xi
 \ \ge\ \frac{(\delta-\varepsilon(\delta+I_H))^2}{20007/20000}-o(1).
$$
Indeed the smoothed transform is $\lambda'\widehat\psi(\lambda'\xi)$ times the actual scalar transform up to sign, so no frequencies outside this explicit band are required. On the band the **original** factor $\operatorname{sinc}^2(\pi\ell\xi)$ tends to one uniformly. This argument does not replace the actual integer sequence or assert any upper on true pair correlations.

## Retain only the original wheel modes with primitive denominator at most $L^{12}$

Write $L=\log N$ and $z=L/(\log L)^2$. For a wheel prime $p$, write $s_p=1-g_p/p\le2/p$ as in the [wheel-mode calculation](fixed-even-high-small-wheel-modes-and-sparse-raw-lags.md). At each $\xi$ let $f(c)$ be the actual class sum on the compatible wheel classes. For an exact denominator $m\mid Q$, the compressed projector onto its local nonzero frequency pattern has the constant unit vector on the compatible classes as an eigenvector, of eigenvalue
$$
 \pi(m)=\prod_{p\mid m}s_p\prod_{p\mid Q/m}(1-s_p).
$$
Other components contribute nonnegative energy. Thus for any set $\mathcal D$ of denominators the original energy density on that set is at least $\bigl(\sum_{m\in\mathcal D}\pi(m)\bigr)|A_\xi|^2/g$. This is the unitary wheel Fourier convention; the factor $1/g$ is essential.

The eigenvalues $\pi$ are the probabilities for independent inclusion of wheel primes with probabilities $s_p$. Their random product $D_\pi$ satisfies
$$
 \mathbb E\exp((\log6)\log D_\pi/\log L)
 \le \exp\!\left(5\sum_{p\mid Q}s_p\frac{\log p}{\log L}\right)
 \le \exp(10+o(1)),
$$
using $e^{tu}-1\le(e^t-1)u$ for $0\le u\le1$ and the usual reciprocal prime log sum up to $z$. Markov therefore bounds $\pi(D_\pi>L^{12})$ by $e^{10+o(1)}/6^{12}<.000011$ eventually. One may still exclude the low-$\omega$ sector from the previous calculation: the same tensor law assigns it $o(1)$ mass. This uses a union bound in that one exact tensor law; no independence between the two sector restrictions is assumed.

Multiply the pointwise wheel inequality by the original nonnegative Mellin weight and integrate just over the fixed band. The resulting necessary normalized lower on no-pair is
$$
 (1-.000011)\frac{(\delta-\varepsilon(\delta+I_H))^2}{20007/20000}-o(1)
 \ \ge\ .000212204447089896589766-o(1).
$$
The decimal is rounded down with $\delta,I_H$ as stated. For replay, at scale $10^{24}$ the downward retained mass is 14569868006882189021454 ticks, its square after the padding divisor gives 212206781364491599174 ticks, and multiplication by 999989/1000000 gives 212204447089896589766 ticks. Since this exceeds $.0002122$, an actual uniform upper of that coefficient on only this fixed-frequency, at-most-$L^{12}$ many-prime-denominator sector of the **original** energy would exclude all sufficiently large no-pair targets. That upper and any effective finite bridge are still missing.


## The genuine quadratic remainder after imposing both projections

The [short-cell calculation](fixed-even-high-short-film-zero-and-single-prime.md) also applies to this restricted spectral energy. In the sliding-log-window representation first apply the orthogonal real-frequency cutoff and the orthogonal wheel-frequency mask. Both are contractions: the squared error in replacing $Z_c$ by $Z_0$ stays $o(M^2/\nu_0)$, and the genuine prime-product arm has full quadratic norm $O(M^2/\nu_0)$. Fourier transforming the sliding interval in its origin gives the original $\ell\operatorname{sinc}^2(\pi\ell\xi)$ factor, equally for the actual arm and the deterministic density. For each $\xi$, the reference Fourier value $D_0(\xi)$ of the deterministic density is constant on the compatible classes. Since the compressed wheel mask preserves and multiplies the constant vector by $\lambda_{\mathcal D}=\sum_{m\in\mathcal D}\pi(m)$, the zero-prime entry is given by $\lambda_{\mathcal D}g|D_0(\xi)|^2$ and the cross entry by $\lambda_{\mathcal D}\overline{D_0(\xi)}\sum_c f_X(c;\xi)$, with $f_X$ the genuine prime-product class sum. Integrate both with the original weight. The cross entry is a first moment of the actual prime-product arm with its bounded-frequency radial weight; it is not treated as a pair of independent primes.

Only the actual quadratic prime-product entry is still unestimated. This projected form also permits deletion of the true shared-factor contacts, even though a wheel-frequency projection no longer restricts each pair to the same residue. The number of selected numerators is $O(L^{24})$, and at fixed real bandwidth their overall physical kernel in the energy is bounded by $O(\ell L^{24}/Q)$. Over the full compact carrier, for each actual composite input $N-n$ there are at most three literal candidate common factors, each exceeding $N^{.15733}$ up to the inward reserve. The number of partners for such a factor is $O(N^{1-.15733+o(1)})$. Thus all shared-factor pairs combined cost $O(\ell L^{24} N^{2-.15733+o(1)}/Q)=o(M^2/\nu_0)$ using $\nu_0\ell/Q\le d_0$ and $M\gg N/L^2$. The diagonal is smaller still by the same direct bound. This does not transport the short-window angular-tube deletion to arbitrary pairs in the projected kernel.
