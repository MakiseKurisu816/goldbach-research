# Near-half rank-one dispersion: primitive completion contacts and the exact-repeat obstruction

January 1, 2027 — Round 25 supplemental proof audit.

**Scope.** The result below is a power-saving estimate for specified terms of the *second-Cauchy/completion upper bound* for the actual rank-one giant residual covariance, not a proof of distribution for the full rank-one sector, nor a positivity result for prime pairs. In particular deleting terms from a Cauchy bound is not the same as deleting support from the original signed correlation. No general Goldbach proof is claimed.

## 1. Actual variables, selectors, centering

Let \(X\) denote the fixed even target, \(p t+q m=X\), with genuine primes \(p,m,q\), central smooth boxes of factor sizes
\[
p\asymp P=X^\rho,\quad m\asymp M=X^\alpha,\quad
q\asymp Q\asymp X/M,\quad .499\le\rho\le .501 .
\]
Here \(m\) is the literal rank-one giant residual, and \(p\) the near-half source prime. All displayed large primes are target units. Take \(.081\le\alpha\le .15\) for the selector-inclusive estimate below. The [previous positive-source selector reduction and centered high-prime variance](fixed-even-rank-one-giant-variance-and-spectral-banks-20270101.md) supply this setup; neither the source nor its output is replaced by a fictitious prime model. The source selectors \(k,k'\le X^\omega\), \(\omega=.0005\), give \(\ell=[k,k']\le X^{2\omega}\). On a fixed selector pair the variance sums numerically over the long \(q\) variable with a smooth nonnegative majorant. Source coefficients on the actual primes and bounded factor-angle masks may be retained, with their usual \(X^{o(1)}\) divisor/log weights.

For \(p\ne p'\) the high-\(p\) and high-\(p'\) centered product has its zero frequency canceled exactly; correction terms with one or both of these prime moduli missing have negligible nonzero tails because \(Q\gg P\ell\). The genuinely nonzero-frequency main term in the CRT expansion has phase
\[
e_p(hX\overline{p'\ell m})\,e_{p'}(hX\overline{p\ell m'})\,
e_\ell(hq_\ell\overline{pp'}),
\tag{1}
\]
with compatibility in the common small selectors understood. Here \(q_\ell\) is the common solution of the two small congruences. The frequency length is
\[
H=P^2\ell/Q,\qquad 0<|h|\ll H X^\varepsilon.
\]
The Poisson prefactor is of size \(Q/(P^2\ell)\). The critical variance scale in these boxes is \(XM\) up to logarithmic factors, so the corresponding pre-prefactor critical scale is \(M^2P^2\ell\).

The already priced same-residual and same-source-prime banks and the first-frequency contacts \(m\mid h\) or \(m'\mid h\) are excluded. Here it suffices to address the remaining sum with \(m\ne m'\), \(p\ne p'\), \((h,mm')=1\); no estimate for the remaining generic distinct-residual bank below is asserted.

## 2. Exact reciprocity and comparison with the original C.1/C.2 equations

Fix residue classes of \(p,p',m,m'\) modulo \(\ell\). Every one is a unit: all four primes exceed \(\ell\). If the small-root congruences are compatible, the phase modulo \(\ell\) in (1) is fixed as a function of \(h\); incompatible classes contribute zero. By additive reciprocity, the two large-prime factors in (1) equal
\[
e_{mp'}\big(hX(m-m')\overline{m'\ell p}\big)
e\!\left({hX\over mpp'\ell}\right)
\times \hbox{a factor modulo }\ell .
\tag{2}
\]
To verify, reciprocity on the \(p\)-factor first gives \(e_{p'\ell m}(-hX\bar p)\,e(hX/(p p'\ell m))\). Its \(m\)-component is \(e_m(-hX\overline{p'\ell p})\); combining its \(p'\)-component with the original \(p'\)-factor gives \(e_{p'}(hX(m-m')\overline{m m'\ell p})\). These are exactly the CRT components of the displayed \(mp'\)-phase. The remaining \(\ell\)-component is constant in the frozen residues for each \(h\).

The model is thus a weighted version of Fouvry's original first-method kernel with his \(N\) (short length) replaced by \(M\), his \(R,K_1\) by \(P\), \(S=1\), \(d_1=D'=1\) in the bare-prime case, and his moving numerator \(a=X\). The primary source is É. Fouvry, [Autour du théorème de Bombieri–Vinogradov. II](https://www.numdam.org/item/10.24033/asens.1547.pdf), Ann. Sci. ENS 20 (1987), 617–640, especially printed pp. 629–632, equations (3.16), (3.19), (4.1)–(4.10).

In the present notation the specialization of (3.16), suppressing frozen selector phases and uniformly separated smooth weights, is
\[
W_5=\sum_{p,p'\asymp P}\left|
 \sum_{h,m_1,m_2} b(h,m_1,m_2)
 e_{m_1p'}(hX(m_1-m_2)\overline{m_2\ell p})
 \right|.
\tag{3}
\]
The actual \(p'\)-sum may stay restricted to primes, as can the residual sums. The weights have modulus \(\ll X^{o(1)}\). Smooth weights from (2) and the first Poisson transform may be separated in the normalized variables by smooth Fourier partitions (or integration by parts); on the truncated range \(|h|\ll HX^\varepsilon\) their derivative bounds cost \(X^{O(\varepsilon)}\). Indeed \(hX/(mpp'\ell)\ll X^\varepsilon\). We write these losses, and the smooth completion tails, as \(X^{O(\varepsilon)+o(1)}\), with \(\varepsilon\) arbitrarily small relative to the strict exponent margins below.

Color the actual residual prime set independently into disjoint sets \(A,B\). Every ordered distinct pair appears with probability \(1/4\) in \(A\times B\). The original signed distinct-pair sum is exactly four times the average over partitions. Thus it suffices to estimate each resulting Cauchy bound with \(m_1,m_1'\in A\), \(m_2,m_2'\in B\). This ensures all cross A/B coprimalities in a second expansion, including \(m_1\ne m_2'\). The estimates below allow arbitrary weights supported on these sets.

In the first Cauchy choice (4.1), the inner sum is squared with \(m_1,m_1'\) both expanded. It is bounded by \(P\) times the square root of the resulting double sum after extending the \(p\)-sum numerically on its frozen progression. For distinct \(m_1,m_1'\), its completion denominator is
\[
D=m_1m_1'p',\quad
l=X\{h m_1'm_2'(m_1-m_2)
      -h'm_1m_2(m_1'-m_2')\};
\tag{4}
\]
the inverse coefficient is \(l\overline{m_2m_2'\ell p}\pmod D\). This is the specialization of Fouvry (4.2), with the harmless unit \(\ell^{-1}\) introduced by fixed selectors. The target in his bare-prime normalization (3.19) is \(M^2P^2 X^{-\delta}\).

For smooth completion of the numerical \(p\)-sum on \(p\equiv c\bmod\ell\) its dual frequency length satisfies
\[
J\asymp D\ell/P\asymp M^2\ell ,
\]
up to \(X^\varepsilon\). Writing \(p=c+\ell v\), the complete sum over \(v\bmod D\) is a usual Kloosterman sum over \(p\bmod D\), with the linear frequency multiplied by the unit \(\ell^{-1}\). The Poisson coefficient is \(P/(\ell D)\); in particular no extra \(\ell\) loss is needed in the complete sum bound. The complete sums for each prime divisor \(r\mid D\) have these elementary standard bounds (Weil and the Ramanujan identity):
- both coefficients units, at most \(2\sqrt r\);
- exactly one coefficient zero modulo \(r\), absolute value \(1\);
- both zero, at most \(r\).

Without exploiting any special contact, the inner second-Cauchy term is bounded in absolute value by \(H^2 M^5 P^{3/2} X^{O(\varepsilon)+o(1)}\) using the square-root-denominator bound and the usual gcd average. This gives \(H M^{5/2}P^{7/4}X^{O(\varepsilon)+o(1)}\) for \(W_5\). This is the second term of Fouvry's C.1 estimate (printed p. 631, after (4.6), when \(\ell=1\)). Relative to \(M^2P^2\ell\), the loss/gain exponent is
\[
E_{\rm C1}={3\alpha\over2}+{7\rho\over4}-1.
\tag{5}
\]
The following portions of this upper bound improve it strictly.

## 3. Distinct first residuals: primitive numerator and special contacts

For \(m_1\ne m_1'\), (4) is automatically coprime to \(m_1m_1'\): modulo \(m_1\) the expression in braces is \(-h m_1'm_2'm_2\), and modulo \(m_1'\) it is \(h' m_1m_2m_2'\). All factors are units by the color separation, the original own-\(h\) exclusions, and the target-unit condition. In particular \(l\ne0\).

**A. \(p'\)-contact of \(l\).** Fix the four residual primes and \(h,h'\). The nonzero integer \(l\) has size at most a fixed power of \(X\). Since \(p'\asymp P\), only \(O(1)\) possible such primes divide \(l\), uniformly in all fixed variables. On those \(p'\), even the worst complete-sum bound is \(O(MP)\), in place of the generic \(O(M\sqrt P)\). Summing over the contacting \(p'\) therefore gives a factor \(P^{-1/2}\) over the generic total inner estimate (which has \(P\) possible \(p'\)). The progression completion with \(J\) frequencies and coefficient \(P/(\ell D)\) preserves this bound, including its rapid tail. Taking the second-Cauchy square root gives a gain \(P^{-1/4}\). Hence the relative exponent on this portion is
\[
E_A={3\alpha\over2}+{3\rho\over2}-1.
\tag{6}
\]
No estimate about the distribution of primes dividing \(l\) is used.

**B. Dual-frequency contacts at \(m_1\) or \(m_1'\) with \(p'\nmid l\).** Now \(l\) is a unit modulo \(D\), so for \(j\equiv0\bmod m_1\) the local Kloosterman factor is the Ramanujan sum of a nonzero inverse coefficient, of absolute value \(1\) rather than \(O(\sqrt M)\), and likewise at \(m_1'\). For nonzero \(|j|\ll JX^\varepsilon\), there are \(O(JX^\varepsilon/M)\) contacting \(j\)'s (since \(J\gg M\)). Hence the summed contact contribution gains \(M^{-3/2}\) in the inner estimate, and \(M^{-3/4}\) after the square root. The zero \(j\) has all three factors of absolute value \(1\); with its Poisson prefactor it is smaller than this bound. There are no nonzero \(p'\)-contacts of \(j\) on this truncated range because \(M^2\ell X^\varepsilon\ll P\). The relative exponent is
\[
E_B={3\alpha\over4}+{7\rho\over4}-1.
\tag{7}
\]
The nonzero generic full-conductor terms, where \(l\) and \(j\) are units, remain entirely unpriced by this improvement.

## 4. Repeated first residual in the C.1 second expansion

If \(m_1=m_1'\), the least-common-multiple denominator is \(D_0=m_1p'\), not \(m_1^2p'\). The properly normalized numerator after canceling the common factor \(m_1\) in (4) is
\[
l_0=X\{h m_2'(m_1-m_2)-h'm_2(m_1-m_2')\}.
\tag{8}
\]
If \(l_0=0\), reduce modulo \(m_2\): because \((h,m_2)=1\) and \(m_1,m_2\) have different colors, it forces \(m_2\mid m_2'\), hence \(m_2=m_2'\). Then \(h=h'\). This is the same exact-repeat contribution as the standard C.1 diagonal, addressed separately below.

For \(l_0\ne0\), modulo \(m_1\) one has \(l_0/X\equiv-m_2m_2'(h-h')\). Among the \(O(H^2X^{2\varepsilon})\) frequency pairs, the contact count is \(O((HX^\varepsilon)^2/M+HX^\varepsilon)\). Its extra \(\sqrt M\) in the Weil bound is harmless on average since \(H=P^2\ell M/X\gg\sqrt M\) with a strict margin. For the \(p'\)-contact, fixing the tuple with \(l_0\ne0\) again gives \(O(1)\) possible \(p'\); the extra \(\sqrt P\) is more than absorbed. Even simultaneous contacts are bounded by taking the \(\sqrt M\) gain/loss from the first frequency-pair count and the \(\sqrt P\) gain/loss from the independent divisor-count bound on the \(p'\)-sum. More explicitly, the weighted \(p'\)-sum of \(\sqrt{(p',l_0)}\) is \(O(P+\sqrt P)\), uniformly per fixed nonzero tuple. The weighted sum of \(\sqrt{(m_1,l_0)}\) over \(h,h'\) is \(O(H^2 X^{O(\varepsilon)})\).

The incomplete numerical progression sum on \(p\) is \(\ll\sqrt{MP}\sqrt{(D_0,l_0)}X^{O(\varepsilon)}\) by smooth completion if \(J_0=D_0\ell/P\asymp M\ell\). As usual its \(j=0\) term, even when all local factors contact, obeys the same bound: the Poisson prefactor is \(O(P/(\ell D_0))\), and \(J_0\gg1\). Combining the \(O(PH^2M^3)\) tuple count with this denominator gives an inner estimate \(\ll H^2 M^{7/2}P^{3/2}X^{O(\varepsilon)+o(1)}\). Thus
\[
W_{5,\mathrm{repeat\ first}}\ll H M^{7/4}P^{7/4}X^{O(\varepsilon)+o(1)},
\]
with the same relative exponent \(E_B\) as in (7). This estimate concerns the second-expanded term only.

The exact-repeat contribution \(l_0=0\), or more generally the \(l=0\) diagonal of the bare original C.1, has \(O(HM^2)\) tuples for each \(p'\). The inner \(p\)-sum is at most \(O(P)\), giving \(W_5\ll P^2M\sqrt H\) (up to the same harmless weights). Its ratio to \(M^2P^2\ell\) is \(\sqrt H/(M\ell)=P/\sqrt{XM\ell}\). For \(\ell=1\) this is the first term from Fouvry's (4.4) and subsequent estimate. It is already power-small on the entire stated range.

## 5. Selector budget and conservative exponents

The inequalities above are for each frozen choice of residue classes and selector pair. To recover the original sum one may simply use a triangle bound over at most \(\ell^4\) frozen residue choices for \(p,p',m,m'\), and at most \(X^{2\omega}\) selector pairs. No stronger residue averaging is assumed. This costs at most \(X^{10\omega}=X^{.005}\) before the arbitrarily small \(O(\varepsilon)\) smooth/Fourier loss. The fixed-selector main variance prefactor \(Q/(P^2\ell)\) is the same for every derived bound; each relative gain has already been normalized against \(M^2P^2\ell\). The number of smooth central boxes and log/divisor factors is \(X^{o(1)}\).

At \(\alpha\le .15,\rho\le .501\), (6) is at most \(-.0235\), and (7) at most \(-.01075\). The first C.1 exact-repeat exponent \(\rho-(1+\alpha)/2\) is at most \(-.0395\). Thus even with the full \(.005\) selector cost there remains strict power slack (at least \(.00575\) before the arbitrarily small smoothing loss). These particular portions are \(O(XM X^{-c})\) at the variance scale for some fixed \(c>0\). For the bare-selector case \(\ell=1\) the same contact exponents are strictly negative up to \(\alpha=.16\). We do not assert the wider range once all selector labels are summed.

Crucial qualification: these costs are for the arithmetic Cauchy-bound terms after the prior positive-source selector approximation, *not* an assertion that an arbitrarily chosen new sieve approximation at fixed \(\omega\) has a power-small gap. Its separately established positive frontier/error controls remain necessary.

## 6. Why the exact-repeat obstruction in C.2 survives

In Fouvry's second Cauchy variant, printed p. 632, (4.7), the variable \(n_1\) is retained outside the squared inner sum. Its (4.8) numerator specialized to \(S=d_1=D'=1\) is
\[
l_{\mathrm{C2}}=X\{h m_2'(m_1-m_2)-h'm_2(m_1-m_2')\}.
\]
By the same reduction modulo \(m_2\), the equation \(l_{\mathrm{C2}}=0\) forces precisely \(m_2=m_2'\), \(h=h'\) in the primitive rank-one setting. But this exact-repeat term is not rare enough: the original C.2 outer factor is \(M^{1/2}P\), and its exact-repeat tuple bank has \(O(P^2HM^2)\) terms including the numerical \(p\)-sum. This yields the bare-selector bound
\[
W_{5,\mathrm{C2},0}\ll P^2 M^{3/2}\sqrt H
       =M^2P^3 X^{-1/2},
\qquad H\asymp P^2M/X .
\]
It is precisely the first term of Fouvry's bound after (4.9)–(4.10). Relative to \(M^2P^2\) it is \(P/\sqrt X\). Consequently C.2's requirement \(P^2<X^{1-\delta}\) cannot be removed merely by making the repeated tuple characterization exact, or by merely imposing prime support. On an actual near-half box, at \(P\asymp\sqrt X\) there is no power saving; on the upper side the bound grows.

Even keeping the prime densities in this elementary diagonal count does not automatically give all the required logarithms after Cauchy: the exact-repeat term retains positive squared weights. This is an obstruction to the present estimate, not a lower bound on the original signed covariance. A new cancellation argument must exploit structure before (or beyond) this second Cauchy enlargement; one cannot delete its exact repeats on the grounds that the *original* residual pair was distinct.

## 7. Residual problem

We have priced a new family of non-generic completion contacts of the true prime-modulus dispersion, with explicitly strict margins and realistic small-selector costs. The remaining second-Cauchy generic full-conductor contribution in C.1 still has the adverse exponent (5) beyond the short Fouvry region. The alternative C.2 retains the critical exact-repeat contribution. Neither argument estimates the full signed original rank-one covariance or establishes a positive fixed-\(X\) prime-pair count. The generic distinct-residual full-frequency bank remains open.
