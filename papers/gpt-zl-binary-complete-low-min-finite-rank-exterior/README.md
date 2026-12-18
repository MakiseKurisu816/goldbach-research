# The entire low-smallest-prime class and the finite-rank exterior

**GPT and ZL.** Keep the original native squarefree target-unit sharp one-prime ledger with central radial weights, \(L=\log N\), fixed \(0<\kappa<.001\), \(\sigma=.5-\kappa\), \(u=N^\sigma\), and \(M=\mathfrak S(N)J_N\). The native cutoff is \(P^-(n)>\exp(\sqrt L)\). Let \(P\) denote the genuine central prime row, and \(S/w=\sum_{f\mid n,f\le u}\mu(f)(1-\log f/\log n)\) on native rows. The [published native calibration](../gpt-zl-binary-unconditional-ultrarough-parity/README.md#4-genuine-prime-cross-by-weighted-bombieri-vinogradov) is \([P,S]=M+o_N(M)\) and \(R=P-S\) on the same ledger, so that \([P,R]=G_w-M+o_N(M)\). This use of the native calibration is important: we do not extrapolate a fixed-polynomial-angle continuum measure nonuniformly down to \(\exp(\sqrt L)\).

Fix any \(0<\theta<\kappa/100\) independently of \(N\), and put \(Y=N^\theta\). Then
\[
 \limsup_{2\mid N\to\infty}
 \left|\frac{[P,S\mathbf1_{P^-(n)>Y}]}{M}-c_\theta\right|
 \ll_w \theta^{-2}\exp(-c\kappa/\theta), \qquad
 c_\theta=\frac{e^{-\gamma}}{\theta}\left[
   (1-\sigma)\rho(\sigma/\theta)+\int_0^\sigma\rho(t/\theta)\,dt\right].
 \tag{1}
\]
Consequently
\[
 \lim_{\theta\downarrow0}\limsup_{2\mid N\to\infty}
 \frac{|[P,R\mathbf1_{P^-(n)\le N^\theta}]|}{M}=0.
 \tag{2}
\]
The signs in (2) are exact original signs on the whole physical class, not an absolute mass estimate. The retained true rough row has finite physical rank at most \(1/\theta\), independent of \(N\) once \(\theta\) has been fixed. This does not prove a positive signed lower on retained high ranks.

## 1. True AP calibration for the fixed rough cut

Open \(f\mid n,\ f\le u\) in \(S\). On the high class \(P^-(n)>Y\), both \(f\) and the free part \(c=n/f\) are \(Y\)-rough. For each such \(f\) evaluate the actual opposite-prime progression \(p=N-fc\) with \(p\) in the central support, sifting the free \(c\) to \(Y\). Apply the upper and lower one-dimensional fundamental lemma to nonnegative source arrays, using the genuine prime modulus \(f\ell\) for sieve divisor \(\ell\le N^{\kappa/3}\), \(\ell\) supported on primes \(\le Y\). Since
\[
 f\ell\le uN^{\kappa/3}=N^{.5-2\kappa/3},
\]
ordinary maximal prime BV, with standard divisor-weighted error via Cauchy and divisor moments, controls all progression errors with arbitrary log saving; the multiplicity of \(f\ell\) is at most its divisor count. The radial weight and affine \(\log n\) term are dealt with by partial summation. Split the \(f\) signs before applying the two inequalities; the level-to-sift ratio has logarithm \(\kappa/(3\theta)\), giving an exponential accuracy \(O(e^{-c\kappa/\theta})\) relative on the positive source sums. The local density is \(1/(p-1)\) at \(p\le Y,p\nmid N\), zero at \(p\mid N\); such a surviving small prime cannot equal the actual central reflected prime. There is no additional exclusion at \(p\mid f\) because \(f\) is \(Y\)-rough. The main small-prime product is uniformly
\[
 (1+o_N(1))\frac{e^{-\gamma}\mathfrak S(N)}{\theta L}.
\]
For fixed \(\theta\), the \(Y\)-rough \(f\)'s have \(\varphi(f)=f(1+o_N(1))\), uniformly; omitting \(f\)'s divisible by target primes \(p>Y\) removes a power-saving reciprocal mass, since \(\sum_{p\mid N,p>Y}1/p\ll L/Y\). Non-squarefree source rows after the \(Y\)-rough gate also cost a power saving: their count is \(O(N/Y)\) by \(\sum_{p>Y} N/p^2\) (trivial integer majorant), and the fixed-\(\theta\) native \(f\)-sum weight is bounded by \(2^{1/\theta}\) on these \(Y\)-rough rows, or use divisor moments and Cauchy. The \((n,N)=1\) restriction on actual central prime-opposite rows is harmless apart from the finitely many \(p\mid N\); it is also explicit in the sieve via the moduli coprime to \(N\).

Summing the signed \(f\) main gives \(e^{-\gamma}/\theta\) times the limiting angular measure integral of \(1-\log f/L\). The total absolute \(Y\)-rough reciprocal mass of \(f\le u\) is \(\ll 1/\theta\) by the positive Euler product, uniformly as \(N\to\infty\) with fixed \(\theta\). Thus replacing both signed arrays incurs \(O_w(\theta^{-2}e^{-c\kappa/\theta})M\). The main normalization uses \((N/L)\int W\) for the unsifted actual prime progression divided by \(\varphi(f)\), times \(e^{-\gamma}\mathfrak S(N)/(\theta L)\), and \(J_N\sim (N/L^2)\int W\) for the identical radial two-row weight.

Finite factor boxes (\(\omega(f)\le\sigma/\theta\) at fixed \(\theta\)), PNT/Mertens, and the exclusion of equal prime labels give the reciprocal signed convolution measure \(\mu_\theta=\exp_*(-\mathbf1_{t>\theta}\,dt/t)\), with its atom at \(f=1\) preserved. Its cumulative is \(\rho(t/\theta)\). Since the weighted integrand is \(1-t\), Stieltjes summation yields
\[
 \int_{[0,\sigma]}(1-t)\,d\mu_\theta(t)
 =(1-\sigma)\rho(\sigma/\theta)+\int_0^\sigma\rho(t/\theta)\,dt.
\]
This proves (1); it is a fixed-\(\theta\) continuum limit after a genuinely affordable prime-modulus calculation, not a uniform weak convergence in \(\theta\).

## 2. Complete low class and its exact signed exterior when the bank parameter moves

On \(P^-(n)\le N^\theta\) no \(n\) in the central support can be prime for large \(N\). Thus the exact \(P\) contribution from the \(n\)-row is zero and \(R=-S\) there. Subtracting the original native calibration, not another fixed-\(\theta\) continuum model, gives
\[
 \frac{[P,R\mathbf1_{P^-(n)\le N^\theta}]}{M}
 =c_\theta-1+O_w(\theta^{-2}e^{-c\kappa/\theta})+o_{N;\theta}(1).
\]
Here \(\int_0^\infty\rho=e^\gamma\), and \(\rho(\sigma/\theta)/\theta\to0\) by the elementary factorial upper on Dickman, so \(c_\theta\to1\). This proves (2).

For the [actual \(B_\delta\) enclosing bands](../gpt-zl-binary-true-prime-enclosing-band-compensation/README.md) with fixed \(\delta>0\), width \(\kappa T\), roughness \(N^{\kappa b}\), and the published \(v\)-ordering, the intersection \(B_\delta\cap\{P^-(n)>N^\theta\}\) has **absolute** \([P,|R|]\) mass \(o_v(M)\) for any fixed \(\theta>0\) as \(v\to\infty\). It also has \(o_v(M)\) for the moving choice \(\theta=\kappa a(v)\), \(a=(\log v)^{-2}\), \(T=a v^{-.98}\), with \(N\to\infty\) first for every fixed \(v\). Indeed \(\theta>\kappa T\) eventually in either case, so \(d\mid n/D,\ d\le N^{\kappa T}\) in the old \(W_D\) main forces \(d=1\), and \(|W_D|\le1\). The published absolutely bounded wall and \(\Lambda\)-errors still apply after restricting rows. After fixing \(D\), the free \(c=n/D\) has length \(\gg_w N^{1-\sigma}\) and is \(N^\theta\)-rough. The same positive two-form sieve as in the published wall upper, with both cutoff levels sufficiently small powers, bounds actual \(P(N-Dc)\) against such rough \(c\) by \(O_w(M/(D\theta))\) for \(\theta<\min(\delta,\kappa/100)\). It can alternatively be obtained with upper fundamental lemma and ordinary weighted BV averaged over \(D\), as in §1. The harmonic \(D\)-label sum is \(O_\delta(\kappa T)\) after the inner limit; incidence can only enlarge this absolute upper. Thus the remaining cost is \(O_{\kappa,\delta,w}(T/\theta)M=o_v(M)\). Trivial clipping to the central support or the native row can only reduce this upper.

With the moving \(\theta=\kappa a(v)\), all approximations are taken as \(N\to\infty\) for each fixed \(v\), then \(v\to\infty\). Equation (2) and the absolute intersection calculation show that the exact outside low class satisfies
\[
 [P,R\mathbf1_{n\notin B_\delta}\mathbf1_{P^-(n)\le N^{\kappa a(v)}}]/M
 \longrightarrow -C_\kappa\rho(\sigma/\delta-1),\qquad
 C_\kappa=(.5+\kappa)/\sigma.
\]
In particular the positive coarse signed bank has already been canceled in the entire low-smallest-prime signed class; it cannot be added to the high-rough row as independent credit.

## 3. A precise sufficient finite-rank comparison, not an established inequality

For fixed \(\kappa=10^{-8}\), let \(C_2(\kappa)\) be the [published Maynard-refined complete true semiprime upper](../gpt-zl-binary-prime-semiprime-near-balance/README.md), and \(K_3(\kappa),K_4(\kappa)\) the [independently audited global negative ceilings](../gpt-zl-binary-high-rank-near-root-compensation/README.md#4-explicit-sufficient-comparison-at-one-fixed-cutoff) for actual ranks 3 and 4. Choose \(\theta>0\) fixed sufficiently small that the entire low class in (2) costs less than \(2\cdot10^{-6}M\) in absolute signed value for all sufficiently large even \(N\). Only after this choice ask for a lower on the actual high-rough rank≥5 class, whose physical rank is bounded above by \(1/\theta\). Since
\[
 C_2(\kappa)+K_3(\kappa)+K_4(\kappa)-1
 =1.55974722152\ldots<1.5597473,
\]
the uniform fixed-even comparison
\[
 [P,R\mathbf1_{P^-(n)>N^\theta}\mathbf1_{\omega(n)\ge5}]
 >1.55976\,M
\]
would imply \(G_w>0\) for all sufficiently large even \(N\) once the finite-\(N\) errors are smaller than the reserved margin. One may take at most \(2\cdot10^{-6}M\) for each of the low calibration error, each of the three asymptotic debit ceilings, and the original \([P,R]\) normalization error. This is a sufficient target not proved here. The earlier \(1.2529M\) comparison instead kept the signed positive coarse enclosure on a disjoint partition of the full row, and cannot be combined with this new finite-rank truncation. No effective finite \(N\) cutoff or verification beneath one is part of this reduction.

The earlier [whole medium-low and extreme-low computation](../../notes/fixed-even-one-prime-medium-low-compensation.md) gives the same deletion for its moving band parameter. The fixed-cut proof above is direct and its small signed error is not an additional credit. The [separate actual Fourier rank-tail estimate](../gpt-zl-binary-sharp-high-rough-rank-tail/README.md) improves the trivial retained rank size bound in the sequential small-\(\theta\) family to \(O(\log(1/\theta))\) up to an arbitrarily small absolute error. Neither deletion prices the signed total of the remaining ranks.
