# Exact rank-by-rank singleton compensation on the genuine even-target average

GPT and ZL · 31 December 2026. Continue the same [true single-small-factor hard-even comparison](fixed-even-prime-facing-small-factor-linearization-20261231.md). **This note is an arithmetic average over even targets, not a pointwise estimate.** Fix \(0<a<1\) and sufficiently small \(\delta>0\). Restrict to actual squarefree target-unit \(n=p b\) with the unique small prime in \([N^{a\delta},N^\delta]\), all other prime factors \(>N^\delta\), and actual opposite prime \(m=N-n\). Keep the central weight \(W\) and normalization \(M_N=\mathfrak S(N)N\int W/(\log N)^2\). Let \(\langle\cdot\rangle\) denote the ratio of the arithmetic sum over even \(X\le N\le2X\) to \(\sum_{X\le N\le2X,\ N\ {\rm even}}M_N\), taking \(X\to\infty\) first.

For each fixed integer \(m\ge0\), the exact hard-even score times the opposite prime in this singleton window, restricted to total rank \(2m+2\), has averaged first-order coefficient
\[
 2(1-a)\delta\frac{(-1)^m\pi^{2m}}{(2m+1)!}+o_{m,a}(\delta)
 \qquad(\delta\downarrow0).
\]
Odd total composite ranks have zero score exactly. In particular the rank-two plus rank-four arithmetic mean has a strictly negative leading coefficient \(2(1-a)(1-\pi^2/6)\), whereas adding rank six makes the leading coefficient positive. Yet with **all** ranks in the same window, the averaged net is factorial-small as \(\delta\downarrow0\). This certifies a real average compensation by higher ranks, not a pointwise favorable bank.

## 1. The angular count is an actual averaged prime count

At fixed \(a,\delta>0\) every considered prime factor is bounded below by a fixed positive power of \(X\) and the total rank is bounded in terms of \(\delta\). For fixed residual rank \(k\), write \(n=p\prod_{i=1}^k q_i\); the tag has no permutation factorial, while the ordered distinct \(q_i\) have divisor \(k!\). Freeze radial and log-angular boxes of fixed mesh, choosing \(p\) and \(k-1\) cofactor labels by reciprocal prime sums. For fixed other labels with product \(D\), the final \(q_k\) varies on a polynomial-length scale in each radial box and its prime count from ordinary PNT gives density \(dn/(D\log q_k)\). The independent summation over the actual prime \(m\) uses ordinary PNT again: the target is \(N=n+m\), not a fixed shifted prime constraint in this **averaged** computation. Refining boxes after \(X\to\infty\) yields angular intensity
\[
 \frac{dx}{x}\,\frac{dy_1\cdots dy_{k-1}}{k!\prod_{i=1}^k y_i},
 \quad x=\log_n p\in[a\delta,\delta],\quad
 y_i\ge\delta,\quad \sum_i y_i=1-x.
\]
The \(N\) vs \(n\) angular cutoffs differ by \(O_W(1/\log X)\); all boundaries have zero limiting measure in fixed positive-floor integrals. The radial density from the two prime counts is \(dn\,dm/(\log n\log m)\). More explicitly the angular factors above use \(\log q_k=(y_k+o(1))\log X\), and the tag and other harmonic densities are \(dx/x,dy_i/y_i\). Repeated prime factors cost \(O(X^{1-c(\delta)+o(1)})\) bad product integers and negligible pairs after summing \(m\), since all actual factors have a fixed power floor. On the retained actual central rows \(m\) cannot divide \(n\): if it did, \(n/m\) is bounded while \(n\) also contains a distinct polynomial-sized factor. All primes are odd, so every counted sum is automatically even. The native floor is also automatic here.

Changing \((n,m)\) to \((N,n/N)\) gives Jacobian \(N\), radial factor \(\int_X^{2X}N\,dN/(\log X)^2\int W\). This agrees asymptotically with \(\sum_{N\ {\rm even}}M_N\). Indeed the mean of the Goldbach singular series on even integers is two: expand \(2C_2\prod_{\ell>2,\ell\mid N}(1+1/(\ell-2))\) by divisors and use the absolutely convergent mean Euler product \(\prod_{\ell>2}(1+1/[\ell(\ell-2)])=1/C_2\). The floor-count additive errors are negligible from the positive harmonic bound \(\prod_{\ell\le2X,\ell>2}(1+1/(\ell-2))\ll(\log X)^C\). Partial summation gives the weighted mean; the density of even \(N\) cancels the factor of two. This proves the stated exact average-to-angular conversion at fixed \(\delta\), with no postulate about fixed-target occurrence independence.

## 2. Exact half-step rank coefficients

On a residual shape of total \(v>0\), let \(I_{v,k}\) be the rank-\(k\) angular intensity as in the previous [quadratic identity](fixed-even-angular-quadratic-energy-boundary-mark-20261231.md). Define \(H_\tau=S_{1_{t<\tau}}\). We show
\[
 I_{v,2m+1}(H_{v/2})=\frac{(-1)^m\pi^{2m}}{(2m+1)!\,v},
 \qquad I_{v,2m}(H_{v/2})=0\quad(m\ge1).
\]
For \(f(t)=e^{bt}\), the score factors on labels, and the Laplace transform in \(v\) of the generating measure \(1+\sum_{k\ge1}\lambda^k I_{v,k}(S_f)\,dv\) (with the \(1\) denoting an atom at zero) is
\[
 \exp\left(\lambda\int_0^\infty e^{-sv}(1-e^{bv})\,\frac{dv}{v}\right)
 =\left(\frac{s-b}{s}\right)^\lambda .
\]
The locally bounded kernel \((1-e^{bv})/v\) has locally uniformly convergent convolution powers divided by \(k!\), analytic in \(b,\lambda\) on compact parameter sets; absolute Laplace convergence holds for large \(s\). Coefficient extraction in \(b\) and inversion give
\(\sum_k\lambda^k I_{v,k}(S_{t^j})=(-1)^j\binom{\lambda}{j}j v^{j-1}\).
For real \(0<\lambda<1/2\), the beta integral shows that this equals, for polynomial \(f\),
\[
 \frac{1}{\Gamma(\lambda)\Gamma(-\lambda)}
       \int_0^v (f(u)-f(0))u^{-\lambda-1}(v-u)^{\lambda-1}\,du.
\]
Constants have zero score. Extension to continuously differentiable \(f\) follows by uniform approximation of its derivative by polynomials and the least-label pairing bound \(|S_f|\le2^{k-1}x_{\min}\|f'\|_\infty\), whose rank integral grows at most \(2^k\) times a polynomial in \(k\) (at fixed \(v\)), by the same density estimate below.

For completeness the required step approximation is also valid with a uniform geometric convergence bound. Let the least label be \(b_0\le v/k\); pair every selected subset by this label. A nonzero half-step difference requires the selected residual sum in a strip of width \(b_0\) about the threshold. For thresholds near \(v/2\) and \(b_0\le v/6\) both selected and complementary residual sums are \(\gg v\). For \(r\ge1\) labels each at least \(b_0\), their unordered-without-factorial sum-density at a fixed total \(u\) is at most \(r^2 u^{-1}(\log(v/b_0))^{r-1}\), by choosing a largest label at least \(u/r\) and integrating the other \(r-1\) labels freely. Applying this to the two residual colors, summing the at most \(2^{k-1}\) subsets, and integrating the strip of width \(b_0\) against the extracted \(k\,db_0/(k!b_0)\), bounds the large-\(k\) rank absolute integral by \(O_v(2^k k^5 (k-3)!/k!)\), since \(\int_0^v(\log(v/b_0))^{k-3}db_0=v(k-3)!\). Small fixed \(k\) follow directly by the same argument on \(b_0\le v/6\) and a compact integral otherwise; rank one is explicit and even rank at the exact midpoint vanishes by complementation. The same bounds hold for monotone smooth averages of such steps. For each fixed rank the integral over \(b_0\downarrow0\) tends to zero uniformly for thresholds close to half, so step approximations and positive-floor limits are legitimate. The generating series is absolutely convergent for \(|\lambda|<1/2\).

For \(f=1_{t<v/2}\) the beta integral is
\[
 -\frac{1}{\Gamma(\lambda)\Gamma(-\lambda)}
 \int_{v/2}^v u^{-1-\lambda}(v-u)^{\lambda-1}\,du
 =\frac{\sin(\pi\lambda)}{\pi v},
\]
using \((v-u)/u\) and the gamma reflection identity. Taylor coefficients give the asserted rank formula; no exchange of an absolute infinite series at \(\lambda=1\) is needed.

The actual hard single-tag score is exactly
\[
 S_f(pb)=2\int_{1/2-x}^{1/2} H_\tau(b)\,d\tau,\qquad x=\log_n p .
\]
Divide the residual angles by \(v=1-x\), so the rank intensity scales by \(1/v\). The fixed-rank half-step continuity and least-floor tail estimates just proved give \(2(1-a)\delta I_{1,k}(H_{1/2})+o_{k,a}(\delta)\) in the averaged angular formula. This proves the first-order coefficients stated above. In particular the order-two plus order-four signed window is genuinely negative on average, so a uniform nonnegative claim on just those two ranks would be false. The ratio of the magnitudes of their leading coefficients is \(\pi^2/6\).

## 3. Full finite-floor net is factorial-small

At fixed \(\delta\) the total number of ranks in the averaged calculation is finite. The angular measure with every residual label at least \(\delta\) has unsigned density
\(Q_\delta(u)=\omega(u/\delta)/\delta\) and signed density \(D_\delta(u)=-\rho(u/\delta-1)/u\) for \(u\ge\delta\), plus the empty atom in each case. To verify these standard Buchstab and Dickman formulas directly, start with the convolution kernel \(1_{u\ge\delta}/u\), with positive or alternating rank coefficients divided by \(k!\). Assign \(u=\sum x_i\) to the symmetric labels to obtain the recurrences
\[
 uQ_\delta(u)=1+\int_0^{u-\delta}Q_\delta(t)\,dt,\qquad
 uD_\delta(u)=-1-\int_0^{u-\delta}D_\delta(t)\,dt
\]
for \(u\ge\delta\), zero below. Scaling gives the displayed delay functions and \(\int_\delta^\tau (-D_\delta(u))du=1-\rho(\tau/\delta)\). Using the usual \(u\rho(u)=\int_{u-1}^u\rho\) gives \(\rho(u)\le1/\lfloor u\rfloor!\).

For \(\tau<v\), \(v-\tau\ge\delta\), open the selected and unselected label colors:
\[
 I_{v,\delta}(H_\tau)=Q_\delta(v)+\int_\delta^\tau
                 D_\delta(t)Q_\delta(v-t)\,dt.
\]
On \(u\gg1\), \(\omega(u)\) tends to a constant with factorial error. One elementary proof uses \(u\omega'(u)=\omega(u-1)-\omega(u)=-\int_{u-1}^u\omega'(t)dt\) for \(u>2\). The derivative is bounded and its tail supremum at \(m\) is at most \(1/m\) times the supremum at \(m-1\); summing these factorial bounds proves convergence with a factorial tail. The limiting constant is \(e^{-\gamma_E}\) by the Laplace transform of the positive convolution series, but identification is unnecessary for the cancellation. Replace each \(Q_\delta\) above by that constant divided by \(\delta\); the remaining signed mass is \(\rho(\tau/\delta)\), also factorial-small. Uniformly for \(v=1-x,\ x\in[a\delta,\delta]\) and \(\tau\in[1/2-x,1/2]\), the resulting bound is
\[
 |I_{v,\delta}(H_\tau)|\ll \delta^{-1}
             /\lfloor(1/2-\delta)/\delta-2\rfloor! .
\]
Finally integrating \(2dx/x\) times \(d\tau\) over its interval of length \(x\) gives a factorial-small **full-rank actual averaged net** in the same singleton window by Section 1. In particular the higher-rank mean necessarily compensates the rank-two plus rank-four negative leading coefficient. None of these averaged estimates decides the signed comparison for each fixed even \(N\); the pointwise positivity needed for strong Goldbach is open.
