# Rare-split-prime scale under an adverse odd exceptional character

Round 8, January 1, 2027. Conditional obstruction and scale reduction, not a proof of strong Goldbach.

Let \(N\) be even, \(L=\log N\), and suppose a primitive real odd character \(\chi\) of conductor \(f\mid N\), \(f\le \exp(C\sqrt L)\), has a real exceptional zero \(\beta\), with \(b=(1-\beta)L=o(1)\). Work on a fixed central compact interval with nonnegative smooth weight \(W(p/N)\); write \(M=\mathfrak S(N)N\int W/L^2\). The following estimates hold along this conditional sequence, with constants depending on fixed parameters. The scale \(b\) must not be replaced by a positive absolute constant.

## 1. Rare prime distribution

Put \(R(m)=\Lambda(m)(1+\chi(m))/2\). For \(Q=N^{1/2-\varepsilon}\), restrict the moduli to \((q,N)=1\). Orthogonality gives the principal contribution \((y-y^\beta/\beta)/(2\varphi(q))\) in a reduced class. The remaining contribution has an exponential mean bound:
\[
 \sum_{\substack{q\le Q\\(q,N)=1}}
 \max_{a\in(\mathbb Z/q)^\times}\max_{y\le N}
 \left|\sum_{m\le y,\ m\equiv a(q)}R(m)
 -{y-y^\beta/\beta\over 2\varphi(q)}\right|
 \ll N e^{-c\sqrt L}.
\]
Here and below \(c>0\) may shrink. To see why the twist is covered, sort characters by primitive conductor \(r\) and use \((r,f)=1\). For nonprincipal primitive \(\psi\), \(\chi\psi\) is primitive of conductor \(fr\), and the map is injective. Small \(r\le R_0=e^{a\sqrt L}\) are treated by the classical zero-free region with the exceptional character removed, at conductor bound \(e^{(C+a)\sqrt L}\): neither \(\psi\) nor \(\chi\psi\) is the excluded character. Choose \(a\) sufficiently small relative to the resulting zero-free constant to absorb the sum over small conductors. For large \(r\), the weighted primitive-character first-moment estimate (Drappeau–Fiorilli, Lemma 2.1) at cutoff \(fR_0\), upper bound \(fQ\), and the factor \(\varphi(f)\) from \(1/\varphi(r)=\varphi(f)/\varphi(fr)\), yields
\[
 L^{O(1)}(N/R_0+ f^2Q\sqrt N+ fN^{5/6}).
\]
The induced-character contact errors and summation over multiples are logarithmic losses (and \(O(QL^{O(1)})\)); \(fQ<\sqrt N\) eventually. The untwisted part uses the same ordinary estimate. Thus the exponential error follows. Prime powers can be discarded, partial summation inserts \(W/\log p\), and fixed divisor-power weights on the mean error are admissible by Cauchy–Schwarz against the trivial bound and standard divisor moments. Siegel's lower bound for \(1-\beta\), with arbitrary fixed exponent, implies that this exponential remainder is \(o(bN L^{-A})\) for every fixed \(A\) along \(f\le e^{C\sqrt L}\).

The main density on the central interval is
\[
 {1-(Nu)^{\beta-1}\over 2\log(Nu)}=(1+o(1)){b\over2L}.
\]
The cancellation between the principal and exceptional terms therefore occurs *before* application of the sieve.

Reference: S. Drappeau and D. Fiorilli, [The first moment of primes in arithmetic progressions: beyond the Siegel–Walfisz range](https://doi.org/10.1112/tlm3.12030), Lemma 2.1 (weighted first-moment estimate). The above is a twisted application; it is not a quotation of their theorem.

## 2. Sieve at the true rare scale

Apply the dimension-one upper and lower linear sieve to the nonnegative split-prime sequence \(1_{p\text{ prime},\,\chi(p)=1}W(p/N)\), testing divisibility of \(N-p\) by primes not dividing \(N\). Divisibility by a prime dividing \(N\) contributes no central primes except the prime itself, which is negligible. The local density is \(1/(p-1)\) at \(p\nmid N\); the singular product is \(\asymp\mathfrak S(N)/\log z\). For fixed \(\alpha<1/4\), select a sieve level \(D=N^{1/2-\varepsilon}\) with \(s=\log D/\log z>2\), where \(z=N^\alpha\). The averaged rare-prime remainder from Section 1 is \(o(bM)\). Hence the central count of split primes with \(N-p\) free of primes below \(N^\alpha\) is \(\asymp_\alpha b M\).

For any central actual prime pair both primes are prime to \(f\); because \(f\mid N\) and \(\chi(-1)=-1\), exactly one has character \(+1\). Consequently the full central Goldbach representation count satisfies
\[
 0\le G_W(N)\ll_W b M.
\]
The constant can be taken at any one fixed \(\alpha<1/4\). This is an upper bound, not a positive lower bound. In particular, a uniform absolute positive fraction of the ordinary singular-series scale on all even \(N\) would exclude the stipulated adverse exceptional-zero sequence. A positivity proof on the exceptional branch must allow the smaller scale \(bM\).

## 3. Structural restriction of a scalar signed detector

On \(\chi(n)=-1\), consider a differentiable odd function \(g\) normalized by \(g(1)=1\), and the detector
\[
 D_g(n)=\frac12\sum_{d\mid n}\chi(d)\,g(1-2\log_n d).
\]
For three inert factors of angular sizes \(a,b,c>0\), \(a+b+c=1\), this equals \(1-g(1-2a)-g(1-2b)-g(1-2c)\). If the detector is required to be nonpositive for every such triple, let \(c=h\to0\), \(a=(1-h+y)/2\), \(b=(1-h-y)/2\) for fixed \(|y|<1\). Oddness and differentiability force \(g'(y)\ge g'(1)\). For an inert-small/split-large semiprime with inert angle \(t<1/2\), the detector is \(1-g(1-2t)\), so it is at least \(2t\,g'(1)\). Thus when the endpoint slope is positive, a scalar smooth detector cannot make all inert triples nonpositive while uniformly removing the semiprime penalty. This restriction is algebraic, not a sign theorem for the actual prime correlation.

## Status

The small-factor support-rarity result in the companion Round 8 note and the finite generalized-zero packet reduction remain the unconditional reductions. The conditional estimate here clarifies the adverse branch's natural scale. Neither a lower bound for \(G_W(N)\) on that branch nor a positive general fixed-floor joint even-rank correlation is established.


## 4. Actual higher-even-rank deletion at fixed positive floor

The following extra conditional consequence needs only \(b\to0\), not superpolynomial smallness. Fix \(0<\eta<1/4\). On squarefree target units let \(p\) be a central reflected true split prime and \(n=N-p\) be \(N^\eta\)-rough with even rank at least four. Then
\[
 \sum_{\substack{p+n=N,\ p\ {\rm prime},\ \chi(p)=1\\
                 P^-(n)>N^\eta,\ \mu(n)=1,\ \omega(n)\ge4}}
 W(p/N)|E(n)|=o_\eta(bM),
\]
where the little-oh is along the conditional sequence.

Indeed \(\chi(n)=-1\) and the rank is even, so there is an odd positive number of split prime factors of \(n\). Fix \(0<\varepsilon<\eta/4\). Consider occurrences of split factors \(q\in[N^\eta,N^{.5-\varepsilon}]\). For each actual \(q\), use rare split primes \(p\equiv N\bmod q\) and an upper linear sieve on \((N-p)/q\) at floor \(N^\zeta\) where \(\zeta=\min(\eta/2,\varepsilon/8)\), with level \(D'=N^{\varepsilon/2}\). Every retained physical quotient passes this sieve. Combined moduli \(qd\le N^{.5-\varepsilon/2}\) lie in the rare-prime BV range of Section 1; multiplicities of writing a combined modulus are bounded by its divisor function, so the weighted remainder is exponentially small and hence \(o(b^2M)\). The true principal upper per fixed tag is \(O_{\eta,\varepsilon}(bM/(q-1))\), with the usual target local product, by the dimension-one sieve. The exceptional prime distribution on every fixed positive-power interval yields reciprocal split-prime mass \(O_\eta(b)\) in the indicated tag range. Summing gives \(O_{\eta,\varepsilon}(b^2 M)\) occurrences. Rank is bounded by \(1/\eta+O(1)\); the hard score is bounded there by a fixed \(\eta\)-dependent constant, so this part is \(o_{\eta,\varepsilon}(bM)\).

On every remaining row there is a split factor \(q>N^{.5-\varepsilon}\); there cannot be two such factors in a rank at least four with all other angles \(\ge\eta+o(1)\). Put \(t=\log_n q\ge.5-\varepsilon+O(1/L)\). If \(t\ge.5\), the hard score vanishes: every subset excluding \(q\) lies in its affine region and the full affine difference over the remaining factors is zero; every subset including \(q\) scores zero. If \(.5-\varepsilon+O(1/L)\le t<.5\), compare those two groups with the same affine/zero kernels; their pointwise discrepancies are at most \(2(\varepsilon+O_W(1/L))\). Thus the actual score has absolute value at most \(2^{1+\omega(n)}(\varepsilon+O_W(1/L))\). The entire rare split-prime/rough-arm population is \(O_\eta(bM)\) by Section 2, so this part costs \(O_\eta((\varepsilon+o(1))bM)\). First let \(N\to\infty\), then \(\varepsilon\downarrow0\).

This leaves, at fixed positive roughness, the actual inert-small/split-large rank-two contamination and the prime contribution. A separate stronger but more restrictive relative proxy calibration is given in [the extreme exceptional-branch note](fixed-even-adverse-exceptional-relative-proxy-semiprime-20270101.md). Neither establishes a positive fixed-target prime-pair lower.
