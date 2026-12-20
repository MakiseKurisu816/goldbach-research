# The zero- and one-prime entries of the short genuine high square

**GPT and ZL.** Same actual high source $H$ (true ranks two and three with floor $.15733$), same original prime $P$, same prescribed even $N$ and same Page-safe wheel as in the [short sliding window](fixed-even-native-high-sliding-mellin-band.md). We extend the deterministic composite profile to this short window by applying fixed-modulus zero density at the **product scale**, without GRH. The zero-prime term is then a deterministic integral and the single-prime term a genuine weighted first moment; only the term with two true prime slots retains a shifted correlation. This does not estimate that term from above.

## The common-character product argument

Write $L=\log N$, $\ell=\log(1+N^{.15732-1})$, and first work with a smooth positive product chart of rank $k\in\{2,3\}$. The factor scales are $Y_i\ge N^{a_0}$, with any fixed $0<a_0<.15733$ and $Y_0=\prod_iY_i\asymp N$. For a multiplicative character modulo the wheel $Q$, the twisted log measure of the product is the product of the individual polynomials
$$
 S_i(t)=\sum_{p\ \mathrm{prime}}\frac{\chi(p)}{p^{1+it}}w_i(p/Y_i).
$$
Let $I_i(t)=\int w_i(x/Y_i)x^{-1-it}\,dx/\log x$. For the primitive inducing character, smooth explicit formula with the test $w_i(x/Y_i)/\log x$ gives, for any prescribed fixed decay exponent $A$,
$$
 |S_i(t)-1_{\chi=\chi_0} I_i(t)|
 \ll L^{O(1)}\left(Y_i^{-1/2}+\sum_{\rho}(1+|t-\gamma|)^{-A}Y_i^{-(1-\beta)}\right)
 \quad (|t|\le T).
$$
The sign of $t$ can be reversed everywhere by convention. To obtain the displayed expression, Mellin inversion against $-L'/L$ moves the contour past its pole and nontrivial zeros to real part $-1/2$; the smooth test kernel decays by integration by parts, uniformly for real part in the intervening fixed range. Removing prime powers, Euler factors at the wheel primes and trivial-zero terms costs at most the displayed $Y_i^{-1/2}$ times logarithms. The smooth chart weights may be chosen from a fixed dyadic partition, with uniform scaled derivatives.

The same zero family and the same $t$ occur in all factors. Include the term $Y_i^{-1/2}$ as an artificial atom with weight $1$ and $\beta=1/2$. Put $v_\rho=(1+|t-\gamma|)^{-A}$ on the real zeros and $V=\sum v_\rho\ll \log(Q(2+|t|))$ by the standard unit-height zero count. With $c_i=\log Y_i/\log Y_0$ and $\sum c_i=1$, concavity gives
$$
 \sum_\rho v_\rho Y_i^{-(1-\beta)}
 \le V^{1-c_i}\Big(\sum_\rho v_\rho Y_0^{-(1-\beta)}\Big)^{c_i}.
$$
Multiplying this inequality for all factors and applying Cauchy gives an upper for the **squared all-error product** by a power of $L$ times
$$
 Y_0^{-1}+\sum_{\rho\ {\rm ordinary}}v_\rho(t)Y_0^{-2(1-\beta)} .
$$
Here the sum is over the ordinary nontrivial zeros, not the artificial atom; zeros need not be real. Thus the powers combine at scale $Y_0\asymp N$, rather than demanding prime density separately down to the terminal factor scales.

Take $T=N^{1-.15732+.005}$. For the same $Q$ as in the [smooth-wheel proof](../papers/gpt-zl-binary-flat-main-smooth-wheel-improvement/README.md), $\log(QT)<(13/15-c)L$ with fixed slack. For $1/2<\beta\le .95$ use the smooth-$Q$ clause of [Chen–Gupta–Li, Theorem 1.2](https://arxiv.org/pdf/2507.08296#page=3), whose exponent is $30(1-\beta)/13+o(1)$; in this range the fixed slack absorbs the additive $o(1)$. For $\beta>.95$ use [Pintz, Corollary 1](https://arxiv.org/pdf/1804.05552#page=3) as in the parent proof, without an additive loss near one. The Page-safe wheel excludes the possible exceptional character; the same zero-free gap of order $(\log L)^2/L$ up to height $2T$ follows from the classical low-height region and the high-height [Vinogradov–Korobov region](https://arxiv.org/abs/2210.06457). Partial summation gives arbitrary log saving in the sum of $Y_0^{-2(1-\beta)}$ over these zeros. Zeros with $\beta\le1/2$ and the artificial term cost at most $QT\,N^{-1+o(1)}$, power-small here. Integrating the $v_\rho$ weights and using their rapidly decreasing tails for $|\gamma|>2T$ proves an arbitrary-log bound for the integrated squared all-error product on $|t|\le T$. The terms containing at least one $I_i$ occur only for the principal character. At $|t|\ge L^C$ the pole kernel decays rapidly; at $|t|\le L^C$ the zeta zero-free gap for ordinates at most $L^{2C}$ gives arbitrary-log saving on each factor error, and larger ordinates are paid by the smooth kernel.

For completeness, on dyads $R\ge T$ use the matrix of characters and frequency spacing rather than smoothing the physical window arbitrarily. For the finite product polynomial with coefficients $b_m/m$, the $b_m$ are bounded on $m\asymp N$ (fixed rank, prime labels), and $\sum_m |b_m/m|^2\ll N^{-1}$. Orthogonality and the spacing of $\log m$ in each residue give integrated squared norm over $|t|\le2R$ at most $O(QR/N+1)$: after a Gaussian time majorant, an absolute row sum for one residue is $O(R+N/Q)$ and the character sum multiplies by $\phi(Q)$. The continuous pole product has rapid decay. The log-interval Fourier multiplier has magnitude $O(\min(\lambda,|t|^{-1}))$ at width $\lambda\asymp\ell$, so the dyadic tail contributes $O(Q/(NT)+T^{-2})=o(\ell^2 L^{-A})$ for every fixed $A$. Combining both ranges gives an arbitrary-log mean-square discrepancy for the product log measure integrated on all translated log intervals of any fixed width comparable to $\ell$.

## Return to real reflected cells and their actual quadratic form

For a complete smooth chart at fixed log width $\lambda$, orthogonality over unit classes gives $1/\phi(Q)$ times the character discrepancy, hence $O_A(\ell^2L^{-A}/\phi(Q))$ in total integrated quadratic error. Relative to $g\ell^2/(\phi(Q)^2L^2)$ this is negligible because $\phi(Q)/g\ll \log z$ for the wheel. For the actual angular gates use finite positive inner and outer chart approximations before choosing the logarithmic accuracy. On a chart with each prime label at positive-power scale there are only polynomially many dyadic pieces in $L$, absorbed by the arbitrary-log estimate. Repeated prime products and nonunit contacts are either absent on the compatible carrier or have power-small raw support. The principal density is the true one: in log variables $s_i=\log p_i$, the continuum log measure is $\prod ds_i/s_i$; at fixed $u=\sum s_i$, setting $\theta_i=s_i/u$ gives $du/u$ times the angular simplex density $\prod\theta_i^{-1}$, with the actual rank score and ordering. Thus the total angular coefficient is $I_H$, not a substituted independent distribution on the physical pair rows. Angular approximations have deterministic error $o_{\mathrm{mesh}}(1)\ell/(\phi(Q)L)$ per class and are summed only over the $g$ compatible classes. Take $N$ before the mesh limit.

For real log-window start $s$, the actual reflection of $(e^s,e^{s+\ell}]$ has log start $v=\log(N-e^{s+\ell})$ and log width $\log((N-e^s)/(N-e^{s+\ell}))\asymp\ell$ on the fixed compact carrier, with $|dv/ds|\asymp1$. The map $c\mapsto N-c$ is a bijection onto the opposite selected classes. Sandwich the positive product log measure at the variable width by the nearest members of a fixed finite mesh of widths, of spacing $\zeta\ell$. The deterministic per-class mesh error is $O(\zeta\ell/(\phi(Q)L))$; integrate in $v$, sum these same $g$ classes, take $N$ and then $\zeta\to0$. The radial and deterministic prime weights vary by $O(\ell)$ relative to their uniform upper scale in a cell, and the one-arm rough upper bounds the error from freezing them. This converts the product log measure to the desired block sum of the weighted actual $H$. Explicitly, with the same $p(n)$ and original outer opposite radial $w_H$,
$$
 X_c(s)=\sum_{n\in(e^s,e^{s+\ell}],\ n\equiv c(Q)}P(n)H(N-n),\qquad
 Z_c(s)=\sum_{n\in(e^s,e^{s+\ell}],\ n\equiv c(Q)}p(n)H(N-n),
$$
and the deterministic comparison on each compatible class is
$$
 Z_0(s)=\frac{I_H}{\phi(Q)}\int_{e^s}^{e^{s+\ell}}
     \frac{p(x)w_H((N-x)/N)}{\log(N-x)}\,dx ,
$$
extended by zero outside the compact carrier and with the smooth weights as in the original test. Conversion multiplies the squared log-measure scale by $O((ND/L)^2)$; the average over grid starts has measure $ds/\ell$. Thus
$$
 \frac1\ell\int\sum_c|Z_c(s)-Z_0(s)|^2\,ds=o(M^2/\nu_0).
$$
This is a quadratic approximation in the integrated grid, not an asymptotic in every individual cell.

The genuine one-arm and two-form upper sieves give scale-correct quadratic bounds for $Z_c$ and $X_c$. Cauchy consequently replaces the zero-prime term by $\ell^{-1}g\int Z_0^2$, with negligible error at the same scale. It replaces the cross term by $\ell^{-1}\int\sum_c X_c(s) Z_0(s)\,ds$, again with negligible error. This is a literal weighted first moment: the weight of the actual position $n$ is $\ell^{-1}\int_{\log n-\ell}^{\log n}Z_0(s)\,ds$. No shifted independence of prime slots was used. The only quadratic remainder not so evaluated is $\ell^{-1}\int\sum_c X_c(s)^2\,ds$ with two genuine prime slots. Its diagonal has negligible cost. There is no numerical bound on its needed excess in this note, and no $1+1$ proof is claimed.
