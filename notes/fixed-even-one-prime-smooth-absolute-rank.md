# Absolute localization with one genuine prime in the smooth Goldbach ledger

**GPT and ZL** · 18 December 2026 · Unconditional; an actual fixed-target size estimate, not the missing sign.

Let \(N\) be any sufficiently large even integer, \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), and \(M=\mathfrak S(N)J(N)\asymp_w H\). Use the true central weighted prime indicator \(P\), original native squarefree, target-unit, \(z=\exp(\sqrt L)\)-rough masks, and a fixed nonnegative Gevrey-2 probability density \(\phi\) compactly supported in any fixed strict sub-root interval inside \((.47,.5)\). Write \(\overline R=P-\int\phi(t)S_t\,dt\) for the exact mixed physical factor, with \(S_t\) the literal divisor cutoff at \(N^t\). The [existing mixed calibration](../papers/gpt-zl-binary-smooth-absolute-mass-and-rank-tail/README.md) gives, by averaging its actual prime cross,
\[
 [P,\overline R]=G_w(N)-M+O_A(N/L^A).
\]
For an interval extending above .49, the same **prime cross** proof works verbatim: a fixed strict gap below .5 still places the literal moduli below \(\sqrt N\) by a fixed power after the finite native masks; the harmonic change to \(N^{.06}\) and the single zero residue are unchanged. No estimate exactly at the square root is required. The brackets here are unnormalized physical sums on \(m+n=N\); \(m\) is a genuine prime on the support of \(P\), not a sieve-model replacement.

For all \(\lambda\ge2\) and \(0<b\le .001\), the two estimates
\[
 \begin{split}
 \sum_{m+n=N}P(m)\lambda^{\omega(n)}|\overline R(n)|
       &\ll H\exp(C\lambda\log(2\lambda)),\\
 \sum_{m+n=N;\ P^-(n)\le N^b}P(m)\lambda^{\omega(n)}|\overline R(n)|
       &\ll bH\exp(C\lambda\log(2\lambda))
 \end{split}
\]
hold uniformly, with fixed constants depending on the chosen profile and weight. Thus the absolute rank tail in this **one-prime** ledger is
\[
 H\exp\{-R\log R+R\log\log R+O(R)\},
\]
and the same tail with the simultaneous small-factor restriction is at most \(b\) times this bound. In particular a single genuine fixed-weight ledger can remove small factors and high ranks at any prescribed absolute cost \(\epsilon H\). No sign is proved on its finite-rank both-high complement. This is not a result for the sharp near-root shelf or a second credit against the two-arm ledger.

## 1. One actual divisor compression, not the two-arm compression

On composite native \(n\), the same smooth Fourier inversion as in the companion bounds \(|\overline R(n)|\) by a constant times
\[
 \int_{\mathbb R}\Psi(\xi)
       \prod_{p\mid n}\min(2,s\log p/L)\,d\xi,
 \qquad s=1+2\pi|\xi|,\qquad \Psi(\xi)\ll \exp(-c\sqrt{|\xi|}).
\]
On primes the mixed factor is zero. The gate is still exact; products below are upper bounds on genuine integer pairs with opposite prime. Fix \(\lambda\ge2\), put \(\delta=1/(1+\log(2\lambda))\), \(x=\min(.001,\delta/10,1/(4\lambda s))\), \(y=N^x\). For \(p\le y\) put \(g(p)=\lambda s\log p/L\le1/4\). On the larger factors write \(r=\omega(n_{>y})\). The product \(d\) of the \(j=\lfloor(1-\delta)r\rfloor\) smallest of these factors satisfies
\[
 \log d\le(j/r)\log n_{>y}\le(1-\delta)L.
\]
If \(r=0\) use \(d=1\). It follows that
\[
 (2\lambda)^r\le K_\lambda
 \sum_{\substack{d\mid n_{>y}\\d\le N^{1-\delta}}}
 K_\lambda^{\omega(d)},\qquad
 K_\lambda=(2\lambda)^{1/(1-\delta)}=2e\lambda .
\]
One only compresses the factors of \(n\), not those of \(n(N-n)\). Each \(d\) fixes a single actual progression \(n=dk\), \(d\) a unit at the target. This changes the exponent in the rank tail.

## 2. Sieve the opposite prime and randomize only the small-factor weight

Assume first \(y\ge2\). On the progression just specified, omit every small prime \(\ell\le y\) from the \(m=N-n\) form, which it never divides because \(m\) is a central true prime. Independently put \(\ell\) into the sieve for the \(n\) form with probability \(1-g(\ell)\). On each actual pair the probability that its \(n\) form survives is exactly \(\prod_{\ell\mid n,\ell\le y}g(\ell)\); no independence of actual integer factors has been assumed.

At each deterministic realization of these finite choices, the elementary two-linear-form Selberg upper sieve on the actual progression gives its length scale \(N/d\) times the product of retained local factors, with an absolute constant. It is uniform over all subsets: up to \(y^{1/C_0}\) the mean logarithm of the squarefree Selberg denominator divisor is \(O(\log y/C_0)\), so a fixed fraction of its product lies below the coefficient radius \(y\); filling in the remaining prime interval costs a fixed factor by Mertens. The true rounding cost \(O(y^3)\) is negligible at \(N/d\ge N^\delta\ge y^{10}\), since all local products are \(\gg(\log(2y))^{-2}\). At \(\ell\mid N\) the two roots coincide, so the local factor is \(1-1/\ell\) regardless of the random choice. At \(\ell\nmid N\) the expected factor is \(1-2/\ell+g(\ell)/\ell\). Thus the expected product is at most a constant times \(\mathfrak S(N)/\log^2(2y)\), since the correction exponent is \(O(\lambda s\sum_{\ell\le y}\log\ell/(\ell L))=O(1)\).

Summing the larger \(d\)'s costs at most
\[
 K_\lambda\prod_{y<\ell\le N}(1+K_\lambda/\ell)
 \le \exp\{C\lambda(1+\log(L/\log(2y)))\}.
\]
Here \(L/\log(2y)\ll\lambda s\), so the tilted arithmetic bound is \(H(C\lambda s)^{C\lambda}\). If \(y<2\), use the same integer progression count without the small sieve and the Euler product from 2. In this case \(\lambda s\gg L\) (if \(\delta/10<\log2/L\), then already \(\lambda\) is exponentially large in \(L\)). The larger progression count and the full Euler product cost at most the same \(H(C\lambda s)^{C\lambda}\).

For a nonempty small-factor event, first consider \(b\le x\) and \(y\ge2\). Overcount that event by one actual \(q\le N^b\) dividing \(n\). Retain \(g(q)\), remove \(q\) from the random sieve, and impose the true progression modulo \(dq\). The target-unit gate excludes \(q\mid N\); the removed local factor costs only a fixed constant. The new length is at least \(N^{\delta-x}\ge y^9\), still sufficient for the same sieve. The preceding upper bound therefore gains \(g(q)/q\), and summing \(q\) costs \(O(b\lambda s)\). If \(b>x\) with \(y\ge2\), then \(x\) is either \(1/(4\lambda s)\) or \(\delta/10\), so \(b\lambda s\gg1\); the unrestricted estimate suffices. Finally if \(y<2\) a nonempty event requires \(b\ge\log2/L\), and again \(b\lambda s\gg1\). This proves the tilted arithmetic bound with the extra factor \(b\lambda s\) before Fourier integration.

## 3. Integration, and the distinction from sharp positive shelves

The gamma integral after \(u=\sqrt{|\xi|}\) shows \(\int \Psi(\xi)(1+|\xi|)^k d\xi\le \exp(C(k+1)\log(2+k))\). Integrating with \(k=O(\lambda)\) gives both claimed moments. Use \(\lambda=R/\log R\) for large \(R\) and Markov's inequality; take \(\lambda=2\) for absolute deletion at small least factor. All parameters of the smooth profile are fixed before \(N\); no uniformity as that profile shrinks to a sharp cutoff is asserted.

This distinction is necessary. At one sharp cutoff the [actual switched prime shelves](../papers/gpt-zl-binary-true-prime-opposite-positive-net/README.md#4-arbitrarily-many-disjoint-scales-no-full-lower-bound) give an arbitrarily large positive total after finitely many disjoint scales are chosen. The unconditional \(G_w\ll_w M\) upper sieve then also forces arbitrarily large negative mass in that sharp one-prime representative. The above estimate bounds both masses in a single fixed smooth representative, so one cannot simply import the arbitrarily many sharp positive credits into it.

For profiles supported in the companion's original interval \((.47,.49)\), there is a genuine smooth signed obstruction. The [fixed-rank angular moments](fixed-even-smooth-low-rank-adverse-blocks.md) give \(\overline I_2<-.71334,\ \overline I_5<-.399,\ \overline I_6<-.067\). Open the even-target average as there but keep one arm a genuine prime (its harmonic angular factor is 1). On suitably compact true angular subsets of ranks 2,5,6, the signed one-prime subtotal has negative mean of magnitude \(>1.17M\), and the unrestricted negative part is at least as large on average. The same uniform absolute bound above and the elementary second singular-series mean give selected net \(<-1.17M\) on a positive proportion of actual even targets. On those targets its complement therefore has net \(>.17M+o(H)\) by the calibrated identity and the elementary \(G_w\ge0\). It does not give a uniform sign or identify a target where \(G_w=0\).

## 4. A positive complete beta band survives in one fixed smooth profile

This also connects the previously sharp positive-beta theorem to a truly finite-rank smooth reduction. Choose a fixed \(0<\kappa_0<.001\). Take fixed large \(v\) as in the [true-prime all-rank beta theorem](../papers/gpt-zl-binary-true-prime-full-beta-band/README.md), writing \(a_*,b_*,T_*\) for its parameters at \(\kappa_0\). On a short fixed \(\kappa\)-interval \([\kappa_0,\kappa_0+\Delta]\subset(0,.001]\), set
\[
 a_\kappa=\kappa_0a_*/\kappa,\qquad b_\kappa=\kappa_0b_*/\kappa,\qquad T_\kappa=\kappa_0T_*/\kappa.
\]
The products \(\kappa a_\kappa,\kappa b_\kappa,\kappa T_\kappa\) and \(a_\kappa/b_\kappa=v\) are fixed. The actual full beta band slides with \(\kappa\), but the common band of literal beta angles
\[
  \left[.5-\kappa_0-\kappa_0T_*,\ .5-\kappa_0-\Delta\right]
\]
is contained in every one. Give the true unweighted common union \(B_*\) the fixed requirement \(P^-(n)>N^{\kappa_0b_*}\). This set is independent of the mixed cutoff. Splitting off the deleted endpoint strips of each band changes its explicit signed affordable main by \(O_w(\Delta/(\kappa_0 b_*))\) in \(M\) units: the main density in its normalized beta-gap variable is bounded, since \(0\le\rho\le1\). The full absolute switch, cap and duplicate estimates apply to the trimmed subset without increasing their total errors. The proof of the all-rank theorem permits this rescaling: its density errors, signed Fourier norm and absolute cap costs in Sections 1–4 are bounded by the same expressions with \(a_\kappa,b_\kappa,T_\kappa\); their difference from \(a_*,b_*,T_*\) is a bounded rescaling on this fixed compact interval and the errors tend to zero uniformly at the level of their fixed-parameter angular limits. The main limit is \(C_\kappa=(.5+\kappa)/(.5-\kappa)\ge C_{\kappa_0}>1\).

Choose \(v\) and then \(\Delta\ll \kappa_0 b_*(C_{\kappa_0}-1)\) so these two losses are each below one quarter of \(C_{\kappa_0}-1\). This yields \(\liminf_N [P,R_\kappa 1_{B_*}]/M\ge 1+c_{\kappa_0}\) for each fixed \(\kappa\) in the interval. The passage to a fixed Gevrey probability profile supported there needs no pointwise uniform rate of convergence in the angular PNT: on the common positive-power rough rows the true prime-opposite absolute count weighted by \(\tau(n)\) is \(O_{\kappa_0,b_*}(M)\), uniformly in \(\kappa\), by divisor compression and the same actual two-form upper sieve. Fatou's lemma after adding this constant therefore gives the same lower bound for \([P,\overline R1_{B_*}]/M\) in the identical smooth representative. Here the smooth variable in the earlier sections is \(t=.5-\kappa\).

The absolute rank tail above then removes every sufficiently large rank from this very positive band and from its actual signed complement at any fixed small cost, retaining a uniform positive subtotal above one model. Thus the positive band and finite-rank reduction do coexist under one set of weights. They do not bound the remaining off-band net; in particular none of the separate sharp-cutoff compensations can be debited again after switching to this profile.