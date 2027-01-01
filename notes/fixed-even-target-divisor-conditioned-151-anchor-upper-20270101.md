# Target-divisor-conditioned extension of the literal near-half anchor through .151

GPT and ZL · January 1, 2027 · Round 30

**Scope.** Keep the original selected near-half source, actual fixed even target \(X\), literal source prime \(p\asymp P=X^\rho\), \(.499\le\rho\le.501\), genuine positive quotient weight, tiny numerical selector cap \(X^{.00002}\), and central radial intervals. Suppose the target has one **numerical integer divisor**
$$
 A\mid X,\qquad X^{.596}\le A\le X^{.604}.
\tag{1}
$$
This is an additional *arithmetic restriction on the target*, not a conjectural spectral premise. It includes sufficiently large powers of two and, more generally, targets all of whose prime divisors are at most \(X^{.008}\): accumulate prime factors with multiplicity until the product first reaches \(X^{.596}\). It does not include every even target (e.g. a number twice a sufficiently large prime).

Under (1), the [R27 weighted Hecke numerical variance](fixed-even-rank1-mean-hecke-short-fourth-moment-dispersion-20270101.md) extends from literal short prime angle .147 to .151, with strict power slack. By the [R28 positive polynomial-gap transfer](fixed-even-all-anchored-complete-profiles-polynomial-gap-20270101.md), this prices full actual squarefree output profiles with a literal prime in [.147,.151], including no-giant profiles. In particular the R29 selected-source prime upper <1.326 improves to **<1.289 \(P_0\)** on this target subfamily; the whole original [.499,.501] source band has upper **<1.145 \(P_{0,\mathrm{full}}\)**, in the same nested interpretation as R29. There is no unconditional extension to arbitrary even targets, no selected-source prime isolation, and no strong Goldbach proof.

## 1. A target-divisor improved full-spectral fourth moment

Use the generic distinct-first and distinct-second bank of R27, with actual short prime scale (M=X^\alpha), (.147\le\alpha\le.151), genuine source scale (P), selector least common multiple (\ell\le X^{.00004}), and squarefree spectral level (D=rs\asymp M^4\ell), \((D,X)=1\). The new estimates apply only to this generic squarefree level bank. All these level variables and multiplicities are exactly the original R27 ones.

For a weight-zero newform of level (d\mid D) and trivial central character, use the normalized coefficient (A_f(n)=\rho_{f,\infty}(n)/\sqrt{\cosh(\pi t_f)}) in the (\sqrt y K_{it})-convention. Blomer–Milićević [Kloosterman sums in residue classes, eqs. (3.4), (3.5)](https://ems.press/content/serial-article-files/32008?nt=1) give \(|A_f(1)|^2=d^{-1}(d(1+|t_f|))^{o(1)}\) with two-sided arbitrary-small-power bounds and (A_f(n)=A_f(1)\lambda_f(n)) at unramified indices. The first-coefficient normalization conversion is the one checked in R27. Pascadi [Large sieve inequalities for exceptional Maass forms, Lemma 3.8](https://doi.org/10.1017/fmp.2026.10025) gives the fixed-index second moment, at infinity with cusp density (1/d):
$$
 \sum_{f\ {\rm new}\ d,\ |t_f|\le T} |A_f(c)|^2
 \ll_\epsilon (dcT)^\epsilon (T^2+\sqrt c/d)
$$
for (T\ge1), \((c,d)=1\), with all exceptional forms also included at (T=1). There is no upper restriction on the fixed index (c) in this lemma. Dividing by the lower first-coefficient bound, and including all oldspaces at level (D), yields
$$
 \sum_{f\ {\rm Maass}\ D,\ |t_f|\le T}|\lambda_f(c)|^2
 \ll (DXT)^{o(1)}(DT^2+\sqrt c)
\tag{2}
$$
uniformly for (c\le X^C), \((c,D)=1\), any fixed (C). Each oldspace is a simultaneous eigenbasis for unramified Hecke operators, with the representation eigenvalues of its underlying newform. Summing over (d\mid D) and old multiplicities costs at most divisor factors.

For **every** positive (c\le X^C) coprime to (D), the exact unramified product relation is
$$
 \lambda_f(c)^2=\sum_{e\mid c}\lambda_f(c^2/e^2).
$$
Cauchy over the divisor sum and (2), now at the actual indices (c^2/e^2), prove
$$
 \sum_{f,\ |t_f|\le T}|\lambda_f(c)|^4
 \ll (DXT)^{o(1)} (DT^2+c).
\tag{3}
$$
This estimate by itself is not better than R27's pointwise/second-moment interpolation at the full target (c=X), since (D\asymp X^{.6}<X).

Put (B=X/A). For **any** divisor (a\mid X), let (A_a=(a,A)), (B_a=a/A_a\mid B). These assertions follow prime by prime from the exponent definitions even when (A,B) share primes. Use the exact Hecke inversion
$$
 \lambda_f(a)=\sum_{e\mid(A_a,B_a)}\mu(e)\lambda_f(A_a/e)\lambda_f(B_a/e).
\tag{4}
$$
Every argument in (4) is coprime to the original full level (D), because (a\mid X). We need **no unitary factorization** of the target. Raise to the fourth power, apply the ordinary finite-place bound ( |\lambda_f(B_a/e)|\le\tau(B_a/e)(B_a/e)^\theta), (\theta=7/64), and use (3) on each (A_a/e\le A). The divisor Cauchy factors are subpower. Thus
$$
 \boxed{\displaystyle
 \sum_{f,\ |t_f|\le T}|\lambda_f(a)|^4
 \ll (DXT)^{o(1)}B^{4\theta}(DT^2+A),\qquad a\mid X. }
\tag{5}
$$
This is the new uniform target-divisor fourth moment. The normalization is unweighted in the full Maass spectrum, including oldspaces; the pointwise Hecke bound, the inversion and the density estimate are all applied at genuinely unramified indices. No averaging over targets is used.

## 2. Return to the actual R27 short numerical variance

Retain the actual opposite cusp (1/s), short Fourier sequence (w_j) with length (J\ll M^2\ell X^\varepsilon), and short coefficient ({\cal J}_f=\sum_j w_j A_{f,1/s}(\pm j)). R27 §3.2 gives the full oldspace-inclusive fourth moment
$$
 \sum_{f,\ |t_f|\le T}|{\cal J}_f|^4
 \ll (DXT)^{o(1)}\frac{J^2}{D}\left(T^2+\frac{J^2}{D}\right).
$$
This moment is unchanged here; its proof uses the exact oldform basis of BM (3.7)–(3.8), the Atkin–Lehner cusp unitary basis change, and the Hecke-square short polynomial with the full divisor multiplicities. Cauchy with (5), since (J^2/D\ll\ell X^{2\varepsilon}), improves the weighted short second moment to
$$
 \sum_{f,\ |t_f|\le T}|\lambda_f(a)|^2 |{\cal J}_f|^2
 \ll (DXT)^{o(1)} B^{2\theta}(1+A/D)^{1/2}
             \sqrt\ell\, J T^{2+o(1)}.
\tag{6}
$$
It replaces the factor (X^\theta) in R27 (12) with (B^{2\theta}(1+A/D)^{1/2}).

The same Hecke extraction from (A_f(Xn)) uses only divisors (a\mid X); (6) applies for each term including (n) sharing target primes. The same regular Bessel scale (Y\ll X^{O(\varepsilon)}), large-sieve norm of the other Fourier sequence (B_L), and exceptional-spectrum small-argument allocation as R27 §4 apply. In particular the exceptional short-index factor remains
$$
 \sqrt J\max(1,sP^2/(XJ))^\theta\ll X^{O(\varepsilon)}\sqrt s\,(1+P^2/X)^\theta,
$$
which is independent of the new target factor; no weighted exceptional fourth moment is required. The cusp transform for oldforms, fixed dyadic smooth separation and continuous/holomorphic estimates are precisely those in R27.

There are two further square roots from (6) to the normalized original frequency sum: one in spectral Cauchy, and one in the outer Cauchy of the arithmetic dispersion. Thus the factor (X^{\theta/4}) in R27 (17) is replaced by (B^{\theta/2}(1+A/D)^{1/8}). The resulting relative bound for the generic bank is
$$
 \frac{W_{\rm gen}}{M^2 P^2\ell}
 \ll M^{3/2}P^{1/2}\ell^{-1/8}X^{-1/2+O(\varepsilon)+o(1)}
 B^{\theta/2}(1+A/D)^{1/8}(1+P^2/X)^{1/4+\theta/2}.
\tag{7}
$$
This is the same genuine arithmetic numerator, reciprocal geometry and normalization as R27, not a conditional bound for a separate model.

Write (a_0=\log_X A\in[.596,.604]). Including the explicit selector/residue overhead (X^{.0002}), the exponent in (7) is at most
$$
 E=\frac32\alpha+\frac12\rho-\frac12
   +\frac\theta2(1-a_0)+\frac18\max(0,a_0-4\alpha)
   +.002(1/4+\theta/2)+.0002.
$$
We dropped the favorable factor (\ell^{-1/8}), and used (D\gg M^4\ell) up to fixed factors. For fixed (a_0) this is increasing in (\alpha), with slopes (1) and (3/2); it increases also in (\rho). At (\alpha=.151), the positive part vanishes for every (a_0\le .604). The worst remaining endpoint is (a_0=.596,\rho=.501), giving
$$
 E\le -.023+.02209375+.000609375+.0002
   =-.000096875<0.
$$
This gives fixed slack, to be retained in the small smoothing and arbitrary-power exponents. No extrapolation of the generic estimate beyond the verified angle interval is used.

The **other** R26/R27 banks retain their original bounds. To check the enlarged endpoint explicitly: the repeated-first elementary exponent \(3\alpha/4+7\rho/4-1+\tfrac12\log_X\ell\) is at most \(-.00998\) at .151/.501, before the .0002 selector budget; the repeated-second old pointwise-Hecke bound with its \(M^{-1/2}\) saving has exponent at most \(.151+.2505-.5+7/128+O(.002)\), strictly negative. The R24 same-residual numeric variance ratio is \(P^2/(X\sqrt M)\le X^{-.0715}\); the same-source raw coincidence ratio is \(1/M\), and their center terms have the same power slack. The fixed-h own-frequency contact argument gains \(X^{-.04}\) against the pre-contact ratio \(P^2\ell/X\le X^{.00204}\); the tiny selector-pair cost is negligible. The center-subtraction nonzero modes decay rapidly because \(P\ell/Q\le X^{-.34796}\). The generic fiber condition \(H/M^2\ll X^{-.14496}\) is preserved, and \(H\ll X^{.15304}\ll P\), so every nonzero original frequency is a unit at the outer prime. The \(j=0\) ratio \(P^{3/2}/X\le X^{-.2485}\) remains power-small. The R24 optional close-source-prime bank also retains its fixed \(M/\sqrt P\) power margin if separated. All evaluations use the original actual prime labels before numeric enlargement. No new mean claim at a nonsquarefree repeated level is needed.

We therefore obtain the same pre-final-Cauchy numeric variance (V\ll XM X^{-c}) for some fixed (c>0) throughout the added interval. The actual grouped long factor may be paired by Cauchy with divisor/log-bounded norm ((X/M)X^{o(1)}), exactly as in R27. For full output profiles, the R28 argument applies this signed numerical comparison to the nonnegative positive approximation gap (E(t)) itself on each anchored profile; the small-selector ordinary principal follows by freezing all but one other literal prime of the profile and ordinary maximal prime BV at the tiny selectors. Hence no giant prime or new unweighted positivity assumption on artificial rows is necessary. The literal anchor is counted once by the canonical or reciprocal-multiplicity rule. The target contact in the small principal is paid by counting (p\mid v) numeric multiples; (M<P) retains substantial slack. Central radial/order/marked boundaries are paid by upper-polynomial comparison and the actual harmonic shells. This proves the full-profile comparison on the original true positive selected source, at arbitrarily small controlled nested relative error, whenever it contains a literal output prime in the new band.

## 3. Explicit disjoint high-rank debit and actual selected-source upper

For this numerical consequence keep **exactly** the R29 hard-.147 carrier, same positive moment (F_+=\theta+W), and (W=6H_4+36H_5+150H_6). In the [R29 complete-group upper certificate](fixed-even-hard147-prime-upper-complete-group-coverage-1326-20270101.md), selected words (C) give (W\ge6C) pointwise. Its additional lower debit on already calibrated complete-profile union was the residual (W-6C) only, not the full profile weight. That certificate gave (W\ge 800925426082103497/10^{18} P_0) before controlled nested errors and (F_+\le 2125973931872601970/10^{18} P_0).

Add only sorted milliangle cells with smallest coordinate index in ({147,148,149,150}), digit sum (1000-d), (1\le d<K), and **exclude every cell** satisfying either of the exact R29 complete-profile eligibility tests. Such a new cell has one literal factor in [.147,.151] throughout and is now genuinely calibrated by (7); its residual (W-6C) can be added once. The R29 selected-word debit remains valid on the entire carrier. Endpoints of cell partitions have zero limiting harmonic measure. The [exact incremental verifier](../scripts/verify_divisor_conditioned_151_extra_upper_20270101.js) repeats the old eligibility tests identically and integrates the new residual only, using the directed reciprocal-simplex density, Eulerian slice volume, sorted-coordinate repeat factorials and downward rounding at (10^{18}):
$$
\begin{array}{c|r|r|r}
K&\text{candidate cells}&\text{excluded prior cells}&\text{additional lower numerator}\\
\hline
4&165668&109375&34437597004307319\\
5&1955489&1831182&3118905786639747\\
6&1175226&1174197&223278693497
\end{array}
$$
The pointwise residual margins on the new cells are (0,12,54), respectively. The exact additional numerator is (37556726069640563). Thus the new (W)-lower is (838482152151744060/10^{18} P_0), yielding the selected-source prime upper (1287491779720857910/10^{18} P_0) before the controlled nested errors. Reserve fixed slack and conclude
$$
 L(\theta)<1.289P_0.
$$
This adds no debit to any other later optimized certificate, which might already account for overlapping support. It is an exact incremental upper against the R29 certificate alone.

R29's independent fixed-margin lower-half compensation on source angle [.499,.5-\xi], with (\xi) chosen first and its calibrated ordinary harmonic submass tending to one half, remains valid on this target subfamily. Combining it with this uniform selected-source upper and taking the original nested choices gives whole-angle ([.499,.501]) upper (<1.145P_{0,\mathrm{full}}). The earlier R29 positive lower still holds where applicable; we make no stronger lower claim here.

**Conclusion.** This is an arithmetic improvement of a real fixed-target, literal-prime-anchor comparison and of the actual positive selected-source upper, but only for targets satisfying (1). The remaining unanchored high-rank terms, the unrestricted target cases, ordinary parity-sensitive source isolation and strong Goldbach remain unresolved. No priority claim.
