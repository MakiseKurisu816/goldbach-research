# Polynomial smooth rational packets for the actual quadratic parity partner

GPT and ZL · 1 January 2027. This extends [the genuine prime-facing missing parity partner](fixed-even-quadratic-parity-partner-major-arcs-20270101.md) from the subexponential denominators to a small fixed power of the target. It is an application of classical Gallagher–Montgomery–Vaughan estimates to the actual colored divisor statistic, not a new prime-distribution theorem.

Fix the positive roughness and tag floors \(\eta,\delta\) and one of the three genuine short-union selections \(B_i\) in [the paired quadratic bank](fixed-even-prime-facing-quadratic-short-long-pair-20270101.md). Let \(F(n)=W(n/N)\sum_{p\,\mathrm{marked}}\mu(b)Q_{B_i}(n,p)\), \(b=n/p\), and \(P(m)=1_{\mathbb P}(m)V(m/N)\) as there. Put \(L=\log N\), \(\epsilon=\min(\eta,\delta/2)\), \(M=\mathfrak S(N) N\int W/L^2\). All ranges are compact central radial ranges in \((0,1)\); take \(W\) nonzero. All factors in each labeled array are actual primes exceeding \(N^\epsilon\). The number of slots is bounded with fixed floors. Use the Fourier convention \(e(t)=\exp(2\pi it)\).

Let \(Q=\lfloor N^\kappa\rfloor\), \(1\le R\le Q\), and fix a smooth real even compactly supported function \(\xi\), \(0\le\xi\le1\), equal to one near zero. Define a smooth periodic major-packet multiplier
\[
 \mathcal W_{Q,R}(\alpha)=
 \sum_{q\le Q}\sum_{a\bmod q}^{*}\sum_{k\in\mathbb Z}
 \xi\bigl((N/R)(\alpha-a/q-k)\bigr).
\]
For sufficiently small fixed \(\kappa>0\), the supports are disjoint for large \(N\) since \(Q^2R/N=o(1)\); thus \(0\le\mathcal W_{Q,R}\le1\). The complement is the literal multiplier \(1-\mathcal W_{Q,R}\), not a sharp interval replacement.

**Proposition.** There is an absolute \(c>0\) and an upper bound \(\kappa_0(\epsilon)>0\) such that, for \(0<\kappa<\kappa_0\), the integral of \(\widehat F\widehat P e(-N\alpha)\mathcal W_{Q,R}\) differs from its principal/possible single exceptional-character continuum terms by
\[
 O_{\eta,\delta,W,V,\xi}\bigl(M \exp(-c\epsilon/\kappa)\bigr)+o_{\eta,\delta,\kappa}(M)
\]
uniformly for \(1\le R\le Q\). No assertion about the complement is included. In particular the denominator cutoff and the width can both be polynomial (\(R=Q\)).

## 1. Uniform short-interval estimate for all actual prime slots

Use Gallagher's theorem in the effective max-max form [Montgomery–Vaughan, Acta Arith. 27 (1975), Lemmas 4.1 and 4.3](https://matwbn.icm.edu.pl/ksiazki/aa/aa27/aa27126.pdf#page=3), also see [Gallagher 1970, Theorem 7](https://doi.org/10.1007/BF01403187). For \(e^{\sqrt{\log X}}\le Q\le X^{c_4}\) their estimate bounds the sum over primitive \(\chi\) of conductor at most \(Q\) of normalized prime discrepancies by \(O(e^{-c_3\log X/\log Q})\), where the interval normalization is \(h+X/Q\), and \(x,h\le X\). The discrepancy subtracts the discrete principal density 1 from the logarithmically weighted prime sum, or adds the discrete density \(t^{\sigma-1}\) for the possible exceptional primitive real \(\chi_*\) of conductor \(d\le Q\), whose unique real zero satisfies \(\sigma\ge1-c_1/\log Q\). All other primitive characters have zero main. The same exceptional choice works for every \(X\), since it is defined by \(Q\). The improvement factor \((1-\sigma)\log Q\) when exceptional is harmless here. This is an estimate directly for primes, not an assumption of a short-interval prime asymptotic separately for each residue.

Set \(H=N/R\) and split the physical integers into bins \([jH,(j+1)H)\). In a true colored array fix all labels except one with product \(D\) for the fixed labels. The varying prime is restricted by a bin prefix to an interval of length at most \(H/D\) at scale \(X\asymp N/D\), with \(X\gg N^\epsilon\) when the interval is nonempty. This holds also if some previously replaced labels are real integration variables. A bounded-variation angular or radial multiplier on the prime, with the other labels fixed, needs only finitely many intervals and a uniform variation bound: this holds for the piecewise linear ramp, smooth cuts and actual fixed polygonal selectors of all three banks. The prime floor, tag boundaries and interval endpoints are included in this restriction.

Choose \(\kappa<\epsilon c_4/4\), and also smaller than \(\epsilon/10\) and \(1/4\). Then \(X\ge N^{\epsilon/2}\) for large \(N\), and the hypotheses hold simultaneously across the arrays. Since \(R\le Q\), the per-interval error sum is \(O(X/R\,e^{-c\epsilon/\kappa})\). Remove the \(\log p\) weight by partial summation on \(p\ge N^\epsilon\); replacing the two discrete main densities by continuous prime measures incurs \(O_{\eta,\delta}(1/L)\) per interval for the two modes, by ordinary integral comparison. The resulting summed error is \(O_{\eta,\delta}(H/(DL)e^{-c\epsilon/\kappa})\). The rounding term is absorbable as \(H/D\gg N^{\epsilon-\kappa}\). All other prime slots have fixed-floor reciprocal harmonic budget \(O_\epsilon(1)\) each, whether already integrated against \(dt/\log t\) or still summed over primes. The exceptional prime density is minus \(t^{\sigma-1}\,dt/\log t\), no larger in absolute value than ordinary prime measure.

In detail, for a primitive character, telescope its product of prime counting measures across all slots to the product of the corresponding continuum main measures (zero if the character is neither principal nor exceptional). At the differing slot use the preceding discrepancy bound, and dominate all other slots by ordinary prime measure or actual prime counts. Sum the **absolute errors over primitive characters** before the remaining slot sums/integrals; all primitive values on actual labels have modulus at most one. The error norm is preserved under the other slot integration because the harmonic budgets are bounded. The multi-slot weights need not factor: fixing all other coordinates gives the bounded variation just used. For repeated labels and contacts with primes dividing \(N\), one may first remove the restrictions to distinct labels and target units in the expansion and restore them at the end. The changed integer support has \(O_{\epsilon}(N^{1-\epsilon+o(1)})\) elements/occurrences at bounded rank, by summing large-square multiples or the \(O(1/\epsilon)\) large prime factors of \(N\). Across at most \(O(Q^2)\) primitive characters this costs \(o(H/L)\). The diagonal continuous sets have zero measure. This restores the genuine arithmetic support in the original signal; it does not replace either arm by a model of unconditioned divisors.

Write \(dE_\chi^F\) for the primitive character-twisted atomic measure on the true \(F\) minus its continuum main measure. Define \(dE_\chi^P\) similarly. The above proves, at every physical bin-prefix endpoint \(u\),
\[
 \sum_\chi |E^F_\chi([jH,u])|+\sum_\chi |E^P_\chi([jH,u])|
 \ll_{\eta,\delta,W,V} (H/L)e^{-c\epsilon/\kappa}+o(H/L).
\]
With the actual rather than error measures, the right side is \(O_{\eta,\delta,W,V}(H/L)\). There are at most two nonzero continuum main measures in each arm and their absolute prefixes obey the latter bound. The exceptional sign on each product of prime slots is \((-1)^{1+\omega(b)}n^{\sigma-1}=-\mu(b)n^{\sigma-1}\), giving exactly the signed exceptional continuum for \(F\) identified in the preceding note.

## 2. Aggregate the rational numerators before paying errors

All physical products and opposite primes are units modulo \(q\le Q<N^\epsilon\). Thus their induced character transforms depend on the primitive character alone, not on \(q\). Use the exact expansion
\[
 e(an/q)=\varphi(q)^{-1}\sum_{\chi\bmod q}\tau_q(\bar\chi)\chi(a)\chi(n).
\]
For each fixed primitive pair \(\psi,\phi\), define \(C_{\psi,\phi}(N;Q)\) by summing \(\varphi(q)^{-2}\tau_q(\bar\chi)\tau_q(\bar\chi')\,c_{\chi\chi'}(-N)\) over \(q\le Q\) inducing them, with \(c_\theta(x)=\sum_{a\bmod q}^*\theta(a)e(ax/q)\). The uniform bound is
\(\sum_q|\varphi(q)^{-2}\tau_q(\bar\chi)\tau_q(\bar\chi')c_{\chi\chi'}(-N)|\ll\mathfrak S(N)\).
This is the classical arithmetic estimate in [Montgomery–Vaughan, Lemma 5.5](https://matwbn.icm.edu.pl/ksiazki/aa/aa27/aa27126.pdf#page=5), with the usual comparability of \(N/\varphi(N)\) and \(\mathfrak S(N)\) for even \(N\).

For a direct local verification, let \(q_0=\operatorname{lcm}(\operatorname{cond}\psi,\operatorname{cond}\phi)\). Nonzero induced Gauss sums force \(q=q_0m\) with \(m\) squarefree and coprime to \(q_0\); unequal positive local conductor exponents cannot occur, and if just one conductor has the prime it must have exponent one. At \(p^k\Vert q_0\), the two Gauss magnitudes multiply to at most \(p^k\). If \(p\mid N\), the numerator sum is at most \(\varphi(p^k)\), leaving at most \(p/(p-1)\). Otherwise the numerator sum is at most \(p^{k/2}\) (it is zero for nonprimitive product unless \(k=1\), when a principal product gives magnitude 1). The resulting \(p^{-k/2}(1-1/p)^{-2}\) is at most one for \(p\ge5\) or \(p=3,k\ge2\); \(p=3,k=1\) costs an absolute constant. Since \(N\) is even, \(p=2\) is in the first case. Each extra prime of \(m\) contributes \(|c_p(N)|/(p-1)^2\). Summing over all possible extra primes gives a convergent off-target Euler product and the needed on-target factors \(p/(p-1)\). These establish the bound independent of the conductors and of \(Q\). Crucially we have not bounded the entire rational-pair sum by its number of terms.

## 3. Double Stieltjes estimate with the common smooth width

As all primitive pairs use the same width, the exact integral over the rational packet is the sum over primitive pairs with the above coefficients, of the integral of their two twisted measures against
\[
 K(s,t)=H^{-1}\widehat\xi((N-s-t)/H).
\]
For a bin pair \(I_j,I_k\), the kernel and its first and mixed derivatives (scaled by \(H\) for each derivative) are \(O_{A,\xi}(H^{-1}(1+|j+k-R|)^{-A})\) for any fixed \(A\). Double Stieltjes integration by parts gives a corner term, two edge integrals and one double integral, involving only bin prefixes of each measure and these derivatives. Take the absolute primitive-pair sums **inside each integral**, so only the pointwise prefix estimates of Section 1 are needed, not uncontrolled sums of separate suprema. Using Section 2, any term with at least one error measure is therefore
\[
 \ll_{\eta,\delta,W,V,A,\xi}
 \mathfrak S(N)H^{-1}(1+|j+k-R|)^{-A}(H/L)^2 e^{-c\epsilon/\kappa}
 +o\bigl(\mathfrak S(N)H L^{-2}(1+|j+k-R|)^{-A}\bigr).
\]
For \(A>2\), summing over the \(O(R)\) central bins gives \(O(R)\) for the weighted pair sum, proving the proposition. All errors are uniform in the common width. This argument uses the reflected Fourier phase exactly.

## 4. Principal and exceptional terms; what remains

The principal-principal term still has bound
\[
 O_W(M\delta^2\eta^{-3}\rho(.49/\eta-1))
\]
because the signed untouched set \(T\) in the actual color expansion has angle at least .49. The bound for its continuum Fourier transform and the integrable Fourier decay of the opposite prime continuum are exactly those of Section 1 of the preceding parity note. Multiplying by the bounded \(\xi\) cannot enlarge this absolute bound. The arithmetic coefficients of all the two-mode terms remain those in Section 3 of that note, with the cutoff \(Q\) replacing \(Q'\) and the Fourier integration now multiplied by \(\xi(N\beta/R)\). The mixed terms are \(o(M)\) when the exceptional conductor occurs, because \(d\to\infty\) and their coefficient is \(o(\mathfrak S(N))\); the relevant fixed-floor continuum bounds are uniform. The exceptional-exceptional term is \(o(M)\) if \(d/(d,N)\to\infty\), but not otherwise in general. This is an unconditional decomposition *with* the possible exception retained, not an assumption of no Siegel zero.

At fixed \(\eta,\delta\) the constant in the error is independent of \(\kappa\) for sufficiently small \(\kappa\), so any prescribed small normalized accuracy can be reached by taking a sufficiently small positive power. It is not an \(o(M)\) estimate for every fixed power, and is not a statement about a moving roughness floor. This extends the actual prime-facing sign packet to polynomial denominators and common polynomial width; the complementary weighted minor arcs and possibly adverse exceptional term still require a genuine fixed-target estimate. No proof of strong Goldbach is claimed.
