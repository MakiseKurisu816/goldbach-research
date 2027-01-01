# Far fixed-dyad rank-one giant comparison by contact cancellation and repeated-level Hecke extraction

GPT and ZL · January 1, 2027 · Round 27.

**Genuine signed support advance on a farther source.** The [Round 26 Hecke extraction](fixed-even-rank1-moving-target-hecke-extraction-dispersion-20270101.md) was proved near the half source scale. Extending only its displayed distinct-level exponent would not be valid: its earlier same-residual and own-frequency-contact estimates, and the repeated-first-residual Weil estimate, fail in the farther regime. We replace those three estimates below. The resulting strict example is
\[
 \boxed{.540\le \rho\le .542,\quad .085\le\alpha\le .087,\quad
            \omega_{\rm sel}=.00002.}
\]
Here \(p\asymp X^\rho\) is the actual source prime, \(m\asymp X^\alpha\) the actual literal prime residual, \(q\asymp X/m\) the actual output giant prime, and \(pt+qm=X\) with X the moving fixed even target. The source t has its genuine positive hard-rough cutoff; its numerical approximation has total selector level at most \(X^{\omega_{\rm sel}}\), as in Round 26. On these fixed source dyads we now genuinely price the entire rank-one giant comparison against its own ordinary reduced principal. The residual prime angle band lies above the hard .08 floor, so no hard-output-floor transfer is needed on this subfamily.

This is a rank-one signed comparison, not a broad marginal lower. It is not a comparison of every composite residual and does not prove the strong Goldbach conjecture.

## 1. Actual geometry, common-residual raw no-row, and selector reduction

Let \(P=X^\rho,\ M=X^\alpha,\ Q\asymp X/M\), and write \(L=\log X\) when needed for log factors. Work on the actual target-unit central boxes, for instance \(qm\in[.4X,.6X]\). The true source coefficient is \(\theta(p)R_\delta(t)u_s(t)\); the output q and m are both literal primes. In the supported rectangle \(p>\sqrt X,\ m<p,\ q>p\), and the actual free-parameter length \(Q/P\ge X^{.371+o(1)}\). Thus the positive source approximation-gap proof of [R24](fixed-even-rank-one-giant-variance-and-spectral-banks-20270101.md) and [R26](fixed-even-rank1-moving-target-hecke-extraction-dispersion-20270101.md) applies with this fixed-power margin: fix p,m, write \(q=q_0+pj,\ t=t_0-mj\), and use the true two-root upper sieve on q and rough t in the free interval to pay the nonnegative fundamental-lemma, Bonferroni and omitted-factor gaps. Choose the total numerical selector level \(X^{\omega_{\rm sel}}\) with the usual compatible nested hard floors and positive-cutoff parameters. All arithmetic powers below are then strict after the separately controllable positive approximation error. No independence or GRH is used.

After the source numerical labels, for each \(k\le X^{\omega_{\rm sel}}\) the centered high-source part is the genuine
\[
 B_k(v)=\sum_{p,m}\gamma_p\beta_m
 \left(1_{v\equiv X\overline m\pmod{pk}}-
            p^{-1}1_{v\equiv X\overline m\pmod k}\right).
\]
The selected p and m are the actual primes, with separated bounded/log-power radial/angle weights. The small k-principal is compared by ordinary small-modulus prime BV/SW; replacing \(1/p\) by \(1/(p-1)\) costs the same negligible unit correction as R24. The relevant long numeric variance scale is \(XM\). As in R26, use fine central product boxes and smooth q majorants, supported with \(qm<X\) uniformly for **each** of the residual-factor boxes in a variance term. This is possible since the original central support stays a fixed distance from the endpoints. Source t radial cuts are separated by log-fine p,m,q boxes: for boundary boxes the interval of free j has relative length \(O((\log X)^{-C})\); the crude positive progression bound and \(Q/P\) fixed-power margin pay these errors, with C chosen sufficiently large. We may retain identical q and m boxes in each squared norm before the triangle inequality over the finitely/logarithmically many decompositions, as in R26.

The common selector labels are \(k,k'\), \(\ell=[k,k']\le X^{2\omega_{\rm sel}}\), target units. For distinct \(p,p'\), the zero-frequency terms of the four centered products cancel exactly if the small-label congruences are compatible (if incompatible all four are absent). Nonzero terms involving one/both small-label centers have smooth Fourier scale \(P\ell/Q\), strictly small. We now replace the R24 equal-residual diagonal argument, which would lose \(P^2\sqrt M/(XM)\) on the far slope.

**Same actual m, distinct actual p,p'.** The two high-source congruences are incompatible as a physical row on the chosen numeric q window: \(p p'\mid X-qm\) would follow, but \(0<X-qm<X\) and \(pp'>X\). This is true also on the enlarged central q support; no assumption on q being prime is needed here. The high-high product is therefore identically zero, before any Fourier expansion or enlargement of the outer primes. Each remaining high-center product in the same-m bank has count \(\le O(Q/P+1)\), and an additional factor \(1/P\). Summing actual p,p' and m gives at most
\[
 O(M(Q+P)X^{o(1)})=O((X+PM)X^{o(1)}).
\]
The center-center bank has count \(O(Q+1)\) and a factor \(1/P^2\), so is no larger. This is an absolute triangle bound; it remains valid with signed selector weights and complex separated coefficients. It is important that the impossible high-high row was removed before a numeric Cauchy enlargement, rather than after the primes have become integers.

For the same actual p and distinct \(m,m'\), the two high congruences force \(m=m'\) modulo p (p is a target unit and \(m,m'<p\)), hence those high-high rows are absent. The cross/center products cost at most \(O((M^2 Q/P+M^2)X^{o(1)})\) on summing p,m,m'. For the same p and same m, the raw high-high count \(O(Q/P+1)\) gives \(O((X+PM)X^{o(1)})\) in total, and the center terms are smaller. These errors are power-small against \(XM\) after the negligible selector-label count. In particular no small-rank same-m inverse-energy hypothesis is being silently extended beyond its near-half valid range.

For the remaining actual distinct p,p' and m,m', color the residual primes into disjoint sets \(A,B\); the ordered distinct-pair sum is four times the average of its restriction \(m_1\in A,m_2\in B\), exactly as in R26. Work on each pair of disjoint color supports; no independent-prime distribution is assumed. The original CRT Poisson frequencies up to \(H X^\varepsilon\), \(H=P^2\ell/Q\), have phase
\[
 e_p(hX\overline{p'\ell m_1})
 e_{p'}(hX\overline{p\ell m_2})
 e_\ell(hq_\ell\overline{pp'}),\quad h\ne0 .
\]
Freeze the four residue classes modulo \(\ell\), costing at most \(\ell^4\). Reciprocity gives exactly the form used in R26,
\[
 e_{m_1\ell p'}(hX(m_1-m_2)\overline{m_2p})
 e(hX/(m_1 p p'\ell))
\]
times a frozen \(\ell\)-phase. The ordinary smooth weight (including this reciprocity correction) separates by Fourier/Mellin in the normalized outer variables \(p/P,p'/P\), at cost \(X^{O(\varepsilon)+o(1)}\) as in the audited R26 proof. In particular the remaining coefficient is independent of p,p', and may depend on \(h,m_1,m_2\). The geometric argument of the correction is bounded by \(X^{O(\varepsilon)}\) because \(XH/(M P^2\ell)\asymp1\). The long numeric variance is bounded by \(Q/(P^2\ell)\) times the resulting frequency sum before normalization. Equivalently we need the absolute summed norm
\[
 W=\sum_{p,p'\asymp P}^{\rm actual}
 \left|\sum_{h,m_1,m_2} b(h,m_1,m_2)
             e_{m_1\ell p'}(hX(m_1-m_2)\overline{m_2p})\right|
       =o(M^2P^2\ell)
\]
with a power saving, for each frozen/separated term. This is exactly the C.1 normalization in R26. We do not import its old same-residual or own-h contact deletion.

## 2. Own-frequency contacts: exact rational collision saving on the far slope

The old one-arm energy bound for \(m_1\mid h\) or \(m_2\mid h\) loses \(P^2/X\) on the far side and is not enough here. Instead suppose \(m_1\mid h\), put \(h=m_1 h_0\), and write
\[
 H_0=H/M\asymp P^2\ell/X.
\]
Upon the same frozen \(\ell\)-classes, the phase simplifies **exactly** to
\[
 e_{\ell p'}(h_0 X(m_1-m_2)\overline{m_2p})
 =
 e_{p'}(h_0 X(m_1-m_2)\overline{m_2 p\ell})\,
       \text{a frozen \(\ell\)-phase}.
\]
The separated coefficient after this substitution is still independent of the actual p,p'; the small-phase coefficients remain bounded by the permitted smoothing loss. We work with actual p' (a target-unit prime); only p may be enlarged inside a nonnegative square in the following orthogonality argument.

For each p', Cauchy in p and complete inverse-residue orthogonality modulo p' (each residue class occurs \(O(1)\) times for \(p\asymp P\)) reduces the square energy to collisions of
\[
 h_0(m_1-m_2)\overline{m_2}\pmod {p'}.
\]
Clearing denominators, the difference of two rational values has integer numerator
\[
 h_0(m_1-m_2)m'_2-h'_0(m'_1-m'_2)m_2
       =O(H_0 M^2 X^\varepsilon).
\]
On our strict range \(H_0 M^2 X^\varepsilon<P\), so a congruence modulo \(p'\asymp P\) forces equality of the rationals over the integers. Also \(H_0 X^\varepsilon<M\). Since m1,m2 are distinct literal primes on disjoint colors, \((h_0(m_1-m_2),m_2)=1\). The rational is nonzero with reduced denominator exactly m2. Equality therefore forces \(m_2=m'_2\), and then
\[
 h_0(m_1-m_2)=h'_0(m'_1-m_2).
\]
For each such nonzero integer, the number of pairs \(h_0,m_1\) is bounded by its divisor count times a harmless sign factor. The integer is polynomially bounded in X. Consequently the number of all collisions, and their absolute bounded-coefficient sum, is \(\ll H_0 M^2 X^{O(\varepsilon)+o(1)}\), not a trivial collision bound in the full h range.

The square sum over p for each p' is thus \(\ll P H_0 M^2 X^{O(\varepsilon)+o(1)}\); Cauchy and summation over actual p' give
\[
 W_{\rm contact}\ll P^2 M\sqrt{H_0}\,X^{O(\varepsilon)+o(1)},\qquad
 \frac{W_{\rm contact}}{M^2P^2\ell}
       \ll \frac{\sqrt{H_0}}{M\ell}X^{O(\varepsilon)+o(1)}.
\]
The exponent on the right is \(\rho-1/2-\alpha-b_\ell/2\), where \(b_\ell=\log_X\ell\). The other contact \(m_2\mid h\) is identical after swapping the original p,p' and m1,m2 arms before reciprocity. Both cannot occur simultaneously in this truncated frequency range since \(H_0 X^\varepsilon<M\). This pays the exact contact bank on the true prime-supported outer variables, without a claim about generic unstructured character coefficients.

## 3. Generic distinct-first-residual bank

After the preceding exact center, diagonal, and contact deletions, all hypotheses of the R26 distinct-first-residual calculation hold. We summarize its actual arithmetic return, to emphasize the unchanged hypotheses on these farther scales.

Cauchy on the pair of outer primes enlarges \((p,p')=(d,c)\) to numeric variables under smooth positive majorants **before expanding the square**, preserving the true inner residual prime supports. For \(m_1\ne m'_1\) the common level data are
\[
 r=m_2m'_2,\quad s=m_1m'_1\ell,\quad D=rs,\qquad
 n_0=h m'_1m'_2(m_1-m_2)-h'm_1m_2(m'_1-m'_2).
\]
The colors ensure \((r,s)=1\); all actual residuals and \(\ell\) are target units, so \((D,X)=1\). The own-h contact conditions just paid above imply \(n_0\ne0\), a unit at both distinct first residual primes. The frequency coefficient grouped at this level has support \(L_0\ll H M^3\), Euclidean norm \(\ll H\sqrt{1+H/M}X^{o(1)}\); the rational integer-fiber argument of R26 uses only the literal first residual primes and the just established contact exclusion. Numeric c or d sharing \(\ell\) is allowed exactly as in that proof.

Complete d by Poisson, with \(|j|\ll M^2\ell X^\varepsilon\). The geometric phase is \(S(Xn_0\bar r,j;sc)\) at the cusps \(\infty,1/s\) and level \(D\), with modulus \(\gamma=s\sqrt r\,c\) in the [primary Pascadi Lemma 3.2/Proposition 3.5](https://doi.org/10.1017/fmp.2026.10025) convention. The Poisson prefactor is \(P\sqrt r/\gamma\). The Bessel argument scale satisfies \(XL_0J/(s^2rP^2)\ll X^{O(\varepsilon)}\); the regular large-sieve factors are \(1+L_0/D\ll1+P^2/X\) and \(1+J/D\ll1+M^{-2}\). The exceptional weight absorption of R26 is valid whenever \(P/\sqrt{rX}\ll X^{-\eta}\), which holds here since \(\rho-1/2-\alpha<0\). The unramified Hecke extraction at infinity uses precisely \((D,X)=1\) and unconditional \(X^{7/64+o(1)}\) cost from the R26 identity; it leaves the full target in the Bessel argument. The continuous, holomorphic and Maass normalizations and smooth separations are unchanged.

Consequently the distinct-first-residual normalized W exponent, before the explicit selector/residue count, is still exactly the one audited in R26:
\[
 E_{\rm dist}=
 \frac{3\alpha}{2}+\frac{\rho}{2}-\frac12+\frac7{128}
 -\frac{b_\ell}{4}+
 \frac14\max(0,2\rho-1+b_\ell)+\frac14\max(0,2\rho-1).
\]
For \(\rho>1/2\) this simplifies to
\(3(\alpha+\rho)/2-1+7/128\). The zero j Ramanujan term has ratio \(O(P^{3/2}/X)\) as before. No previously invalid same-m or high-h contact estimate is needed in this step.

## 4. Repeated-first-residual spectral bank at the smaller level

The R26 elementary Weil bound for \(m_1=m'_1\) would obstruct larger \(\rho\) even though the generic spectral exponent is strict. We instead use the **same audited Hecke/Kuznetsov procedure at the smaller exact level** whenever \(m_2\ne m'_2\).

With \(m_1=m'_1\), set
\[
 r=m_2m'_2,\quad s=m_1\ell,\quad D=rs,\qquad
 n_{00}=h m'_2(m_1-m_2)-h' m_2(m_1-m'_2).
\]
On \(m_2\ne m'_2\) these are genuine levels with \((r,s)=1\), \((D,X)=1\), by the color and target-unit restrictions. The exact normalized combined phase in the enlarged numeric square is
\[
 e_{sc}\!\left(X n_{00}\overline{r d}\right),
 \qquad (rd,sc)=1.
\]
This follows by putting the two repeated-first denominators over the common denominator \(m_1\ell c=sc\), and combining the inverse m2,m2' into the numerator n00. Reduction modulo m2 gives \(n_{00}\equiv h m'_2m_1\bmod m_2\), nonzero by the own-frequency contact deletion in Section 2, hence \(n_{00}\ne0\). A unit condition at m1 is **not** assumed in this new bank.

For fixed r,s there are only divisor-many ordered prime factorizations (and \(\ell\) fixed). For \(A_0=m'_2(m_1-m_2)\), \(B_0=m_2(m_1-m'_2)\), equality of two values \(hA_0-h'B_0\) forces the difference in h divisible by m2, since \(m_2\mid B_0\), \(m_2\nmid A_0\). Thus the level coefficient norm is again
\[
 \|B_{r,s}\|_2\ll H\sqrt{1+H/M}\,X^{O(\varepsilon)+o(1)} ,
 \quad L_0\ll H M^2 X^\varepsilon.
\]
Its coefficient sequence is independent of the numeric c,d and of the next Poisson variable j, by the same separation before the square as in R26.

Complete d at modulus sc. In (7) of R26 we now have \(s\asymp M\ell\), \(r\asymp M^2\), \(D\asymp M^3\ell\), and \(|j|\ll M\ell X^\varepsilon\). The generalized cusp identity and prefactor \(P\sqrt r/\gamma\) are exactly the same (including when c shares s). The maximum Bessel argument satisfies
\[
 XL_0J/(s^2rP^2)\ll X^{O(\varepsilon)},\quad
 L_0/D\ll (P^2/X)X^\varepsilon,\quad J/D\ll M^{-2}X^\varepsilon .
\]
Exceptional small-argument absorption still follows from the ratio \(P/\sqrt{rX}\): the level and cusp-density data are the smaller D and \(D^{-1}\), respectively, so the self-cusp lower-modulus bound proportional to D in Pascadi is directly the correct one, not borrowed at the larger old level. The exact unramified Hecke recurrence on the infinity coefficient applies since \((D,X)=1\), with the same \(X^{7/64+o(1)}\) scalar loss and unchanged analytic argument. No assumption at a ramified output place is made.

Thus (10) of R26 bounds each nonzero-frequency, repeated-first level after the prefactor \(P\sqrt r\) by
\[
 P H M^{3/2}\sqrt\ell\,X^{7/64+O(\varepsilon)+o(1)}
             \sqrt{1+H/M}\sqrt{1+P^2/X}.
\]
There are only \(O(M^3)\) levels, giving the inner-square bank
\[
 T_{\rm rep,spec}\ll
 P H M^{9/2}\sqrt\ell\,X^{7/64+O(\varepsilon)+o(1)}
             \sqrt{1+H/M}\sqrt{1+P^2/X}.
\]
This saves a factor \(M^{3/2}\) relative to the R26 distinct-first \(M^6\) bound, and therefore \(M^{3/4}\) after the outer square root. This is the promised true extension of the difficult repeated-first geometry, not a claim that the old Weil exponent suddenly improves.

For j=0 the Ramanujan-sum bound is now
\[
 |S(Xn_{00}\bar r,0;sc)|\le (Xn_{00},sc)
                         \le m_1\ell\,(Xn_{00},c).
\]
The extra m1 factor was retained. Since \(n_{00}\ne0\), \(\sum_{c\asymp P}(Xn_{00},c)\ll P X^{o(1)}\) by divisor expansion of the actual nonzero integer. The Poisson prefactor \(P/(sc)\ll1/(M\ell)\) cancels the extra \(m_1\ell\); counting \(H^2M^3\) fixed tuples gives an inner bound \(O(H^2M^3P X^{o(1)})\). The outer \(P\) and square root yield relative \(W/(M^2P^2\ell)\ll P^{3/2}M^{1/2}/X\) with harmless losses, strictly small.

Finally if \(m_2=m'_2\) as well, \(n_{00}=m_2(m_1-m_2)(h-h')\). If \(h=h'\), raw exact-repeat tuples number only \(O(HM^2)\); their relative bound is \(P/\sqrt{XM\ell}\), as in R26. If \(h\ne h'\), elementary completion and Weil on the actual numeric modulus \(m_1\ell c\) give
\[
 O\big(\sqrt{M\ell P}\sqrt{(Xn_{00},m_1\ell c)}\,X^{o(1)}\big).
\]
As in R26 the m1-contact square-root gcd averages at cost \(O(H^2)\) over the frequency pairs: contact requires \(h\equiv h'\bmod m_1\), and \(H\gg\sqrt M\). For the other gcd \(\sum_{c\asymp P}\sqrt{(Xn_{00},c)}\ll P X^{o(1)}\) by the nonzero-integer divisor expansion. Now there are only \(H^2M^2\) residual/frequency tuples (not \(H^2M^3\)); hence the entire inner bound is \(O(H^2M^{5/2}P^{3/2}\ell X^{o(1)})\). Its relative W-ratio is \(O(M^{1/4}P^{7/4}\ell^{1/2}/X)X^{o(1)}\), power-small on the stated range. This pays both-equal residuals after the actual numeric outer enlargement, including permitted c and \(\ell\) contacts. It is distinct from the same-m **original variance** no-row argument of Section 1.

## 5. Strict geometric inequalities and actual return

Here are parameter conditions sufficient for the argument on a fixed compact subrectangle (all inequalities have fixed positive margins; the arbitrarily small smooth losses are omitted in the display). We require \(1/2<\rho<1\), \(0<\alpha<\rho\), and \(q\)'s scale \(Q/P=X^{1-\alpha-\rho}\gg X^\eta\) for some fixed \(\eta>0\). With \(0\le b_\ell\le2\omega_{\rm sel}\), sufficient conditions include
\[
 \begin{gathered}
 2\rho-1+b_\ell<\alpha,\qquad
 \rho+2\alpha+b_\ell<1,\qquad
 \rho+\alpha+b_\ell<1,\\
 \frac32(\rho+\alpha)-1+\frac7{128}+10\omega_{\rm sel}<0,\qquad
 \rho-\frac12-\frac{\alpha}{2}+10\omega_{\rm sel}<0,\\
 \frac74\rho+\frac{\alpha}{4}-1+\frac{b_\ell}{2}+10\omega_{\rm sel}<0,\qquad
 \frac32\rho+\frac{\alpha}{2}-1+10\omega_{\rm sel}<0,\\
 \rho-\frac12-\alpha-\frac{b_\ell}{2}+10\omega_{\rm sel}<0 .
 \end{gathered}
\]
The first two give the exact contact collision range; the third gives center decay and h<P. The other inequalities pay the generic spectral bank, exact repeated tuples, both-equal nonzero repeats, repeated-first j=0, and the contact ratio, respectively. They also imply the simpler distinct j=0 and exceptional absorption bounds. The raw center-contact estimates of Section 1 have a margin since \(\alpha>0,\rho<1\); their selector costs can be included by choosing \(\omega_{\rm sel}\) sufficiently small (as here). The proof is intended on rectangular strict-margin boxes, with the two powers \(\omega_{\rm sel}\) and smooth truncation chosen in the indicated nested order. We do not assert these as a necessary range for all conceivable analytic comparisons.

For the explicit box \(\rho\in[.540,.542]\), \(\alpha\in[.085,.087]\), \(\omega_{\rm sel}=.00002\), the margins can be checked without any numerical optimization:
* \(H_0\) exponent \(\le.08404<.085\); its cleared contact numerator exponent \(2\rho+2\alpha-1+b_\ell\le.25804<.540\); the high frequency exponent \(2\rho+\alpha-1+b_\ell\le.17104<.540\).
* The distinct-first exponent including selector/residue count is at most \(1.5(.542+.087)-1+7/128+.0002=-.0016125\). Even discarding the beneficial \(-b_\ell/4\) in its original form gives \(-.0016025\). The repeated-first spectral bank saves the additional \(3\alpha/4\).
* The exact-repeat exponent including selector count is at most \(.542-.5-.085/2+.0002=-.0003\).
* The both-equal nonzero Weil ratio exponent with losses is at most \(1.75(.542)+.25(.087)-1+.00002+.0002=-.02953\).
* Repeated-first j=0 exponent with losses is at most \(1.5(.542)+.5(.087)-1+.0002=-.1433\); the other j=0 bank is smaller.
* Contact ratio exponent with count is at most \(.542-.5-.085+.0002=-.0428\); exceptional absorption holds with the same fixed distance.

Choose every smooth separation and Fourier-tail power loss sufficiently small, for example relative to the .0003 exact-repeat margin. The \(\ell^4\) frozen residue count and \(X^{2\omega_{\rm sel}}\) possible label pairs have already been included by the conservative \(10\omega_{\rm sel}\) overhead exactly as in R26. Angular/radial boxes and color averages cost only the usual negligible log powers. Consequently the actual centered numeric variance is \(O(XM X^{-\eta})\) for some fixed \(\eta>0\), uniformly on these far source dyads, after opening the numerical selectors. The signed comparison on q prime then follows from
\[
 \left(\sum_{q\asymp Q}\theta(q)^2\right)^{1/2}
            \left(XM X^{-\eta}\right)^{1/2}
       \ll X^{1-\eta/2+o(1)}
\]
and the same small-modulus principal return and actual positive gap controls described in Section 1 and R26.

Let \(P_0\) be the common calibrated prime-output principal on this genuine selected source (with its own fixed dyad normalization; not a near-half numerical value transported to another measure). For actual rank-one residual prime angles in [.085,.087], define \(S_{\rm rank1}(n)\) to be \(\log q\) on \(n=q m\) with q,m literal primes and that residual interval, zero otherwise. Freezing the actual ordinary residual prime m and applying PNT to q gives univariate principal \((\log(87/85)+o(1))P_0\), with the same reduced local factors; all target-unit and selected small-prime contacts are handled as above. Therefore on the actual far source
\[
 L(S_{\rm rank1})=(\log(87/85)+o(1))P_0
                       +\text{arbitrarily small controlled nested approximation error}.
\]
The coefficient exceeds \(2/86=.0232558\ldots>.02325\) by the positive atanh series for the logarithm. Central radial shifts change the corresponding literal q angles [.913,.915] only by \(O(1/L)\). This band is genuinely removed from the **signed rank-one giant deficit**, not claimed only as an ordinary marginal, and not added independently to already priced mass. Both literal output primes exceed the .08 hard floor automatically. In the [original signed residual reduction](fixed-even-prime-slope-large-sieve-full-residual-sector-20270101.md), \(w_h(m)=\sum_{d\mid m}\mu(d)h(d)=1\) for a literal residual prime in this band above the small h support and native rough floor. Thus the same comparison also removes the original signed rank-one sub-contribution with its proper sign and **its own** principal; it is not a claim that the principal of this isolated subband vanishes.

For perspective this proof does not silently extend to source \(\rho=.548\): the exact repeated tuple demands \(\alpha>2\rho-1\) while the present distinct-first spectral bound demands \(\alpha+\rho<.630208\ldots\) before selector losses. Those two conditions are incompatible at .548. Nor do the rational contact and smaller-level fiber arguments automatically hold for arbitrary squarefree composite residuals. Those are real remaining arithmetic barriers. No general Goldbach proof is asserted.
