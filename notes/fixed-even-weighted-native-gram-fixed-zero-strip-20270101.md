# Weighted native cofactor Gram bound and a fixed zero packet at small polynomial conductors

GPT and ZL · January 1, 2027. Continue [the unconditional quasi-polylog sparse character reduction](fixed-even-native-subpower-bad-char-and-near-full-spectrum-20270101.md) for the original actual signed native signal, not the true-prime indicator. The remaining large-conductor signed parity is unknown.

## 1. Gram with the actual rough divisor weight

Use the third disjoint actual marked band \([N^\delta,N^{.05}]\), where \(0<\delta<.05\) is fixed and chosen small after the desired accuracy. In the preceding second-band construction take its variable lower angle \(1/\log\log L\) and fixed upper angle \(\delta/2\), eventually disjoint from the new band; the same proof with this upper cutoff works. The existing band flags are retained on the true cofactor. Removing marked-band-empty rows is paid on the genuine fixed-target signed pairing by the positive short-divisor rough comparison already used in that note. The new omission costs \(O((\delta/.05)N\mathfrak S(N))\) and may be made arbitrarily small. All coefficients refer to the original literal angular score.

At a new dyad \(P\le p<2P\) let \(X=2N/P\ge N^{.95}\), \(z=e^{\sqrt L}\). In the genuine smooth Fourier separation of the previous native note the arbitrary cofactor coefficient satisfies
\[
 |b_m|\le w_m:=\tau(m)1_{P^-(m)>z,\,(m,N)=1}.
\]
The auxiliary band flags can only decrease this bound. The nonnegative weight has \(\sum_{m\le X}w_m\ll X\). Indeed use the positive hyperbola \(\tau=1*1\), with both factors \(z\)-rough, sum the one of length at most \(\sqrt X\), and bound the other by \(O(X/(a\log z))\) by a positive upper sieve. Its rough reciprocal sum is \(O(\log X/\log z)\); since \(\log z=\sqrt L\), their product gives \(O(X)\).

Let \(\mathcal S\) be the remaining distinct target characters from the preceding two stages, cardinal at most \(\exp(O(\log L\log\log L))\). For \(\chi\ne\psi\) their product is nonprincipal modulo \(N\). We claim the true weighted Gram offdiagonal
\[
 \left|\sum_{m\le X}w_m\chi(m)\overline{\psi(m)}\right|
 \ll X e^{-c\sqrt L\log L}+XN^{-c'}
\]
for absolute positive small constants. Use the same Dirichlet hyperbola, splitting at \(\sqrt X\); the shorter variable only carries an absolute bounded coefficient, and the long variable length \(Y=X/a\ge\sqrt X\ge N^{.475}\). The square overlap also has that length. Approximate its \(z\)-rough indicator by upper/lower beta-sieve polynomials at level \(D=N^{.01}\), with parameter \(s=.01\sqrt L\). Their true absolute difference has weight at most \(Y e^{-c\sqrt L\log L}+O(D)\) by the ordinary fundamental lemma (all local densities \(1/p\)). This does not require cancellation of the roughness discrepancy. On each actual arithmetic progression \(d\mid m\) the nonprincipal character sum is bounded by the ordinary \(r=2\) Burgess estimate
\[
 \ll (Y/d)^{1/2}N^{3/16+o(1)}
\]
uniformly in the actual conductor dividing \(N\). Imprimitive inclusion-exclusion is absorbed into the \(N^{o(1)}\) power margin in this term, not into the separate exponential rough-sieve error; if a forced \(d\) is nonunit the term is zero. Summing \(d\le D\) costs at most \(D^{1/2}\), so power saving remains since \(Y\ge N^{.475}\). Summing over the short factor costs an ordinary reciprocal logarithm on the exponential error and retains a fixed power margin on the other. This proves the claim.

The Gram matrix has diagonal \(O(X)\) and the total offdiagonal row sum \(o(X)\) for the stated true sparse family. By Cauchy and duality in the weighted coefficient space,
\[
 \sum_{\chi\in\mathcal S}\left|\sum_{m\le X}b_m\chi(m)\right|^2
 \ll X\sum_{m:w_m>0}|b_m|^2/w_m\ll X^2 .
\]
Unlike an unweighted Gram bound followed by ordinary divisor moments this has **no log-power loss**. Zero values \(w_m=0\) have no coefficient.

## 2. Remove a growing zero strip for the small polynomial conductor family

Restrict attention to primitive inducing conductors \(f\le N^\kappa\), with fixed sufficiently small \(\kappa>0\) depending on the chosen fixed \(\delta\). Take the permissible explicit-formula height \(T\asymp N^\kappa\). The [Thorner–Zaman log-free density estimate](https://arxiv.org/abs/2208.11123), applied at common scale \(N^{O(\kappa)}\) to the primitive family, counts zeros with \(b=(1-\Re\rho)L\le t\) and \(|\Im\rho|\le T\) by \(O(e^{C\kappa t})\) for a fixed absolute \(C\), with no prefactor \(L^C\). Choose \(\kappa<\delta/(2C)\); only this small-polynomial range is claimed. For a given fixed precision \(\epsilon>0\), choose large **fixed** \(B,H\). For each nonprincipal inducing character having no zero with \(b\le B,|\Im\rho|\le H\), the dyadic explicit formula gives genuine prime prefix bound \(O(\epsilon P/\log P)\), uniformly on the new band for all sufficiently large \(N\). In detail, use \(\psi(t,\chi)-\psi(P,\chi)\), whose zero term is bounded by \(CP^{\Re\rho}\min(1,1/|\Im\rho|)\) including low heights by the integral form. On \(b>B\) the log-free density sum with the factor \(e^{-\delta b}\) is \(O(e^{-\delta B/2})\); on \(b\le B\) and \(|\Im\rho|>H\) use \(O(e^{C\kappa B}/H)\). The ordinary truncated explicit-formula error at \(T\asymp N^\kappa\) and removed prime powers/target contacts are negligible relative to \(P\); partial summation supplies \(1/\log P\) and the fixed weighted twist factor. The principal character is handled separately by ordinary native cancellation or the existing marked omissions, not by this nonprincipal bound.

Combine with the weighted Gram using Minkowski over the dyads and the uniformly bounded weighted Fourier \(L^1\) norm of the genuine native smooth kernels. Per dyad its norm before normalization is \(O(\epsilon P X/\log P)\), and
\(\sum_{P}1/\log P=O(\log(.05/\delta))\) over geometric dyads from \(N^\delta\) to \(N^{.05}\). Consequently the actual normalized good-character energy is
\[
 O_\delta(\epsilon^2 N^2/\varphi(N))
 =O_\delta(\epsilon^2 N\mathfrak S(N)).
\]
Thus at any prescribed fixed precision the genuine small polynomial conductor residual from the preceding quasi-polylog low-height packet can be reduced further to characters possessing a zero with \((1-\Re\rho)L\le B,\ |\Im\rho|\le H\), both bounds fixed independently of \(N\). The extra physical omission was \(O(\delta N\mathfrak S(N))\); take \(\delta\) first, then the small \(\kappa\), then desired small \(\epsilon\) and fixed \(B,H\). This order of choices is essential. The number of primitive zeros in this restricted packet is bounded in terms of the chosen constants, by the same log-free density.

For \(f>N^\kappa\), the density factor may grow faster than the prime damping \(e^{-\delta b}\); no fixed-packet reduction of all conductors is claimed. The remaining packet energy and the actual near-full parity imbalance remain the original open work.
