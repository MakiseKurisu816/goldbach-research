# A positive logarithmic-cutoff rough-pair transfer for the prescribed binary prime mass

GPT and ZL. 31 December 2026. This is a uniform upper on the **entire nonprime contamination** of one positive integer-pair count; the required lower on that count is open. It neither proves positivity nor changes a p5 ledger. We make no priority claim.

For prescribed even \(N\to\infty\), \(L=\log N\), let \(W\) be fixed smooth nonnegative, supported on \([a,1-a]\subset(0,1)\) and not identically zero. Use \([U,V]=\sum_{n+m=N}W(n/N)U(n)V(m)\), \(P\) genuine target-unit primes, \(G=[P,P]\), \(M=\mathfrak S(N)N L^{-2}\int W\) and the standard binary singular series \(\mathfrak S(N)=2C_2\prod_{r\mid N,r>2}(r-1)/(r-2)\), \(C_2=\prod_{r>2}(1-1/(r-1)^2)\) (Euler products here are over primes). Fix \(B>0\). Set \(z=\sqrt N/L^B\), \(T(n)=1_{(n,N)=1,\ {\rm squarefree},\ P^-(n)>z}\) on the central carrier. Then
\[
 0\le[T,T]-G\le (32B+o_{B,W}(1))(\log L/L)M. \tag{1}
\]
Big-oh and little-oh are as \(N\to\infty\) through even integers at fixed \(B,W\). In particular \([T,T]\ge(32B+\eta)M\log L/L\) for each sufficiently large even \(N\) with some fixed \(\eta>0\) would be sufficient to make \(G(N)>0\), but no such lower is established. This is a threshold on a possibly difficult positive count, not an achieved lower. Substitution of the heuristic \(M\) for \([T,T]\), an almost-all theorem, or distribution of single residues cannot settle that condition.

**Isolate the genuine contaminant.** For large \(N\), \(z^3>N\); all nonprime \(T\)-rows are products of precisely two distinct primes \(p\le q\) with \(z<p\le\sqrt N\). Denote their indicator by \(V=T-P\). The exact ordered expansion gives \([T,T]-G=[V,T]+[T,V]-[V,V]\); drop the last nonnegative term. We bound the first term, then reflect \(W\) for the second. Upper-enlarge the left source to the count of every actual \(z<p\le\sqrt N,\ q\) prime, with \(n=pq\) in the radial carrier, **without** prime ordering and without requiring \(q>z\), \(p\ne q\) or unit source (we will sieve only away from target primes). Every actual contaminating row occurs at least once. In this enlarged source every surviving \(q\) still satisfies \(a\sqrt N\le q\le N/z\). The bound does not identify this enlarged source with true semiprime mass; its oversampling does not affect the leading upper constant.

Let \(X_0=\sum_{z<p\le\sqrt N,\,q\ {\rm prime}}W(pq/N)\), where \(p\) is also prime. Uniform one-prime PNT and partial summation on \(q\) yield
\[
 X_0=(2+o(1))N L^{-1}\!\int W\sum_{z<p\le\sqrt N}\frac1p
 =(4B+o(1))N\,\log L\,L^{-2}\!\int W. \tag{2}
\]
Indeed \(\log(tN/p)=\tfrac12 L+O_B(\log L)+O_W(1)\) for \(t\) in the carrier, and the moving reciprocal prime band has sum \(\log((L/2)/(L/2-B\log L))+O_A(L^{-A})=(2B+o(1))\log L/L\), by classical log-saving PNT. Neither orientation contributes a factor of \(1/2\).

**Distribution of this two-prime product (strictly fixed subhalf only).** For every \(D_0<1/2\), all sufficiently large \(N\), and any fixed \(A,C>0\), the total maximal reduced-class discrepancies up to \(d\le N^{D_0}\), weighted by \(\tau(d)^C\), from the empirical principal \(X_0/\varphi(d)\) are \(O_{A,C,D_0,B,W}(NL^{-A})\). This is the same ordinary two-block product BV as [Sections 1--2 of the genuine product comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/c098cadd0ac8fc296d366b90de0b961ce8569e42/papers/gpt-zl-original-p5-048-full-smooth-giant-product-BV-rough-marked-width-0000001186-20261230/README.md), here simplified: both actual prime factors have sizes \(N^{1/2+o(1)}\), both exceed **every** such numerical \(d\), and the small conductor estimate is the prime Siegel–Walfisz theorem. For detail, partition the true prime intervals into log-fine rectangular cells on which \(W(pq/N)\) freezes. For a block \(P_0K\asymp N\), orthogonality (absolute values on residual characters) and the two multiplicative large sieves at primitive conductor \(R\) give, after division by \(N\), the normalized upper
\[
 L^{O(1)}(R^{-1}+P_0^{-1/2}+K^{-1/2}+R/\sqrt{P_0K}).
\]
This is arbitrary-log small for \(L^{A'}\le R\le N^{D_0}\) on increasing \(A'\); the inducing cofactor \(h\) costs \(\sum_{h\le N^{D_0}}1/\varphi(h)\ll L^{O(1)}\). At \(1<R<L^{A'}\) the prime sum is log-saving to arbitrary order on its real interval by Siegel–Walfisz, and the conductor/other sums cost only chosen log powers. Divisor-power weights may be clipped as in the cited product comparison: for a fixed \(d\), each raw progression is bounded trivially by \(O((N/d+1)\log^{O(1)}N)\), in fact every \(n\) has at most two ordered representations by two primes; the empirical principal obeys the same bound with \(N/\varphi(d)\). Apply Cauchy with the known divisor harmonic moments or split at a sufficiently large log power to absorb the tail. For the radial freezing errors, a nonnegative majorant and these same trivial bounds times the mesh width allow arbitrarily large log savings over all numerical strides; the number of cells costs only log powers on the prime distribution. The exact empirical principal has no \(p\mid d\) or \(q\mid d\) terms since both exceed \(N^{D_0}\). The cut \(z<p\le\sqrt N\) is merely a true endpoint in a prime interval. At no point does the argument distribute numerical moduli up to \(z\), or assume distribution above a fixed subhalf exponent.

**Positive upper sieve and normalization.** Fix \(0<\epsilon<1/8\) and \(y=N^{1/4-\epsilon}\). A surviving actual right-hand \(T\)-integer \(m=N-pq\) has no prime factors \(\ell\le y\) with \(\ell\nmid N\). Apply the ordinary one-dimensional Selberg upper sieve to those primes only, at weight support \(d\le y\). The required lcm of two supports is at most \(y^2=N^{1/2-2\epsilon}\), legitimately in the preceding product comparison. Every required modulus is coprime to the actual target, and the real product is tested at residue \(N\bmod d\). The admitted density is \(g(d)=1/\varphi(d)\) for squarefree \(d\) supported on non-target primes. Dirichlet's square upper or the Selberg normal equations give the upper \(X_0/J_N(y)+O_A(NL^{-A})\), with
\[
 J_N(y)=\sum_{d\le y,\ (d,N)=1}\mu^2(d)\prod_{\ell\mid d}(\ell-2)^{-1}.
\]
Throughout \(N\) is even; there is no factor at \(2\). The optimal Selberg coefficients have magnitude at most 1 (a divisor-power bound would already suffice). Summed lcm-error multiplicity costs only a fixed divisor power in the product comparison.

For uniformity in moving \(N\), write \(J_2\) for the unrestricted odd denominator. It satisfies \(J_2(y)\sim\log y/(2 C_2)\): its Euler-Dirichlet series factors as \(\zeta(1+s)H(s)\), \(H(0)=(1/2)\prod_{\ell>2}(1-1/\ell)(1+1/(\ell-2))=1/(2C_2)\), with absolutely convergent harmonic correction and first moment at zero. This follows directly by convolution and the ordinary harmonic sum. Removing a target prime \(\ell>2\) from a truncated positive sum costs a factor at most \(1+1/(\ell-2)\), since the supporting sum for multiples of \(\ell\) with the label removed has cutoff \(y/\ell\) rather than \(y\). Applying this for all actual target primes yields
\[
 J_N(y)\ \ge\ J_2(y)\!\prod_{\ell\mid N,\ \ell>2}\frac{\ell-2}{\ell-1}
 \ \ge (1-o(1))\,\frac{\log y}{\mathfrak S(N)}.
\]
Inserting (2) gives
\[
 \limsup_{N\to\infty,\,2\mid N}\frac{L[V,T]}{M\log L}
 \ \le \frac{4B}{1/4-\epsilon}.
\]
The bound for \([T,V]\) is identical with \(W(t)\) replaced by \(W(1-t)\), which has the same integral. Let \(\epsilon\downarrow0\) **after** taking the fixed-\(\epsilon\) limsup. This proves (1). There is no varying-\(\epsilon\) BV or moving half-root modulus input.

**What the estimate does not do.** The threshold is smaller by order \(\log\log N/\log N\) than the target scale \(M\), but obtaining this lower is not known to be easier in the required pointwise sense. The two-dimensional positive integer sieve on \(n(N-n)\) has at most root-free-integer level \(N^{1-o(1)}\) by elementary progression counts, so its classical lower-sieve parameter at \(z=\sqrt N/L^B\) tends to 2, within its zero lower-function range. Product distribution in the proof only upper-bounds a nonprime error; it does not supply the positive rough-pair lower, or a signed estimate on either earlier detector. No conclusion about a finite computational threshold or a percentage completion follows.