# Alternative lower near-half C.2 spectral variance and the equality-side obstruction

GPT and ZL · January 1, 2027 · Round 28.

This is an alternative actual fixed-target spectral variance proof on the **lower** near-half source branch only. It is not an enlargement of the net calibrated support: the earlier R19 fixed-margin large-sieve bound together with the now-established [all-anchored positive E-polynomial gap transfer](fixed-even-all-anchored-complete-profiles-polynomial-gap-20270101.md) already prices all hard complete composite profiles on such fixed-margin lower source slabs, as explained in §5. The point of this alternative is the transparent C.2 second-Cauchy generic arithmetic exponent and the exact-repeat obstruction at equality or above. In the same central source and true positive cutoff approximation as R26/R27, take a literal source prime \(p\asymp P=X^\rho\), \(.499\le\rho\le.4995\), literal marked short prime \(m\asymp M=X^\alpha\), \(.147\le\alpha\le.177\), and long numeric variable \(v\asymp Q=X/M\). All source/marker primes are target units, tiny numerical selector cap \(\omega=.00002\), squarefree labels \(k,k'\) with \(\ell=[k,k']\le X^{2\omega}\). The centered numeric variance has a power-saving bound \(V(B)\ll XM X^{-\delta}\) for \(\delta>0\) on this rectangle. Consequently this alternative supplies the numerical variance needed for actual literal-anchor or positive E-polynomial full-profile transfer, including anchored no-giant profiles under the stated actual positive approximation. The upper near-half branch is NOT covered by this argument.

## 1. Changed Cauchy ordering

Use the exact centered Poisson expansion, smooth factors, residue freeze, unit own-\(h\) deletion, original source/residual diagonals, and reciprocity of the R26 Hecke proof. These elementary banks remain strict for \(\alpha\ge.147\); no new primality assumption is used. The first-frequency cutoff is \(H=P^2\ell M/X\). The normalized frequency sum to bound is
\[
 W=\sum_{p,c\asymp P\ {\rm actual\ primes}}
 \left|\sum_{h,m_1,m_2}b(h,m_1,m_2)
 e_{m_1\ell c}(hX(m_1-m_2)\overline{m_2 p})\right|,
\]
on one frozen small-class/residue term, with \(b\) independent of the two exterior variables. The prefactor for recovering the original variance is \(Q/(P^2\ell)\); critical W scale is \(M^2P^2\ell\). Color the actual distinct residual-prime pairs as in R26/R27 into disjoint A,B supports. The first residual \(m_1\) belongs to A, and every second residual to B.

Instead of the first Cauchy on the pair of exterior source variables (Fouvry C.1), use the original **C.2** ordering: triangle in \(m_1\), then Cauchy on all \((p,c,m_1)\). Its exterior factor is \(P\sqrt M\) up to divisor-log losses. Enlarge \(p,c\) to numerical intervals only inside the nonnegative square, with smooth positive majorants. Frozen small phases stay as coefficients; this is exactly the safe numerical extension in R26. The square now retains the same \(m_1\) in both factors and expands \(h,m_2,h',m'_2\).

On \(m_2\ne m'_2\), let
\[
 r=m_2m'_2,\quad s=m_1\ell,\quad D=rs,\quad
 n_0=h m'_2(m_1-m_2)-h'm_2(m_1-m'_2).
\]
The exact normalized phase after second expansion is \(e_{sc}(Xn_0\overline{rp})\) with the ordinary inverse unit condition \((rp,sc)=1\). This is the same direct CRT from R26, requiring no inverse of \(\ell\) in the numerical outer variables. Colors and own-\(h\) exclusion imply \(n_0\) is a unit modulo \(m_2\): it reduces there to \(h m'_2 m_1\), a nonzero residue. Thus \(n_0\ne0\). Because the source marker, two opposite color primes and \(\ell\) are squarefree and distinct, \(D\) is squarefree and coprime to X.

There are \(O(M^3)\) possible levels \(r,s\), and each has divisor-many literal factorizations. The frequency coefficient \(B_{r,s}(n_0)\) has length \(L\ll H M^2X^\varepsilon\). Equality between two frequency representations forces the \(h\)-difference divisible by \(m_2\), and \(H/M=P^2\ell/X\le X^{-.00096}\). Taking \(\varepsilon\) smaller gives bounded fiber even in the truncated ranges, hence \(\|B_{r,s}\|_2\ll H X^{O(\varepsilon)+o(1)}\). Note this differs from C.1: its level has three rather than four large residual prime factors, while its exterior Cauchy factor is worse by \(\sqrt M\).

## 2. Generic spectral bank

Complete numerical p by Poisson. The same cusp identity of Pascadi Lemma 3.2 gives \(S(X n_0\bar r,j;sc)\) as the generalized Kloosterman sum at \(\infty,1/s\) for level \(D=rs\), generalized modulus \(s\sqrt r c\), with exact prefactor \(P\sqrt r/(s\sqrt r c)\). The unit requirement \((r,c)=1\) is built into the generalized moduli; no extra numeric c-residue condition survives. The completed \(j\)-scale is \(J\ll sX^\varepsilon\asymp M\ell X^\varepsilon\); for nonzero dyads the Bessel scale is
\[
 Y_{\rm Bes}\asymp{\sqrt{X L J}\over s\sqrt r P}\ll X^{O(\varepsilon)},
 \qquad L/D\ll P^2/X,\quad J^2/D\ll\ell/M.
\]
Keep all target X dependence in the Bessel argument. The identical compact variable Fourier/Mellin separation of R26 gives bounded separated spectral coefficient norms with only arbitrarily small power costs. The short sequence on j is bounded and independent of the spectral form.

Use the weighted Hecke mean of R27 on these squarefree levels. Unlike its C.1 application, here \(D\asymp M^3\ell\) need not exceed \(\sqrt X\), so retain the full fixed-index bound. For each divisor \(a\mid X\), unramified density plus the lower newform first coefficient gives
\[
 \sum_f|\lambda_f(a)|^2\ll (D+\sqrt X)T^{2+o(1)}X^{o(1)},\qquad
 \sum_f|\lambda_f(a)|^4\ll X^{2\theta+o(1)}(D+\sqrt X)T^{2+o(1)},
 \quad\theta=7/64.
\]
The oldspace multiplicities are divisor-bounded as in R27. Its short opposite-cusp fourth moment, including the BM squarefree oldforms and Atkin–Lehner basis change, is
\[
 \sum_f|{\cal J}_f|^4\ll {J^2\over D}(T^2+J^2/D)X^{o(1)}T^{o(1)}.
\]
Since \(J^2/D\ll\ell/M\ll1\) (up to arbitrarily small smooth losses), Cauchy gives weighted short second moment
\[
 \sum_f|\lambda_f(a){\cal J}_f|^2
 \ll X^{\theta+o(1)}J T^{2+o(1)}(1+\sqrt X/D)^{1/2}.
\]
Exact Hecke extraction at infinity \(A_f(Xn)=\sum_{d|X,n}\mu(d)\lambda_f(X/d)A_f(n/d)\), ordinary large sieve and Bessel decay now give the R27 spectral bound with the factor \((1+\sqrt X/D)^{1/4}\). The exceptional allocation is still \(Z_B\asymp\max(1,D/L), Z_J\ll1+sP^2/(XJ)\); as in R27 positivity of \(1/2-\theta\) permits replacing \(\sqrt J\max(1,Z_J)^\theta\) by \(O(\sqrt s(1+P^2/X)^\theta)\). Here \(P^2/X\ll1\), so all these factors are bounded. The holomorphic and continuous spectra have divisor-bounded Hecke coefficients and are smaller. Including \(P\sqrt r\asymp PM\), the per-level bound is
\[
 \ll P H M^{3/2}\sqrt\ell X^{\theta/2+O(\varepsilon)+o(1)}
              (1+\sqrt X/(M^3\ell))^{1/4}.
\]
Sum \(O(M^3)\) levels and use the exterior \(P\sqrt M\), giving normalized
\[
 {W_{\rm spec}\over M^2P^2\ell}
 \ll M^{5/4}P^{1/2}\ell^{-1/4}X^{-1/2+7/256+O(\varepsilon)+o(1)}
       (1+\sqrt X/(M^3\ell))^{1/8}.
\]
The power exponent after dropping beneficial \(\ell\) terms is
\[
 {5\alpha\over4}+{\rho\over2}-{1\over2}+{7\over256}+
 {1\over8}\max(0,.5-3\alpha).
\]
It is increasing in \(\alpha\) (slope \(7/8\) below \(1/6\), \(5/4\) above). At \(\alpha=.177,\rho=.4995\) it is \(-.00165625\). Frozen residue and selector cost \(X^{10\omega}=X^{.0002}\) leaves a strict margin.

## 3. Exact repeats, repeated second prime, and j=0

If \(m_2=m'_2\), use reduced level \(r=m_2,s=m_1\ell\) and \(n_{00}=(h-h')(m_1-m_2)\). Its exact zero occurs precisely when \(h=h'\), since colors make \(m_1\ne m_2\). For distinct second primes, the previous unit mod \(m_2\) excludes zero. Exact repeat tuple count, including the two numeric exterior variables, is \(O(P^2 HM^2)\). The exterior \(P\sqrt M\) gives
\[
 W_{\rm diag}\ll P^2 M^{3/2}\sqrt H,\qquad
 W_{\rm diag}/(M^2P^2\ell)\ll P/\sqrt{X\ell}.
\]
This is why the result applies only to a compact lower-half slab: at \(\rho\le .4995\) there is at least .0005 power margin, paying the .0002 selector cost. It is not power-small at \(\rho=.5\) by this method, and not claimed there.

Repeated second prime but \(h\ne h'\) has \(O(M^2)\) levels, coefficient support \(L\ll HM\), norm \(\ll H^{3/2}X^{o(1)}\) because each frequency difference repeats \(O(H)\) times. Here \(J\ll M\ell\), \(D\asymp M^2\ell\), \(L/D\ll P^2/X\), the exact Bessel scale still bounded, exceptional self-cusp comparison \(P/\sqrt{rX}\ll1\) as in R26. Use original pointwise Hecke extraction (not the mean). Multiplying \(P\sqrt r\asymp P\sqrt M\), then summing levels, gives inner \(\ll P H^{3/2}M^3\sqrt\ell X^{\theta+o(1)}\). Exterior \(P\sqrt M\) yields normalized ratio
\[
 \ll P M^{3/4} X^{-3/4+7/128+o(1)},
\]
strictly power-small throughout the stated rectangle.

For j=0 and nonzero normalized numerator, the Ramanujan sum at modulus \(sc\) is bounded by \(\ell (h-h',m_1)(Xn_0,c)\), since \(n_0\equiv-r(h-h')\bmod m_1\), r unit at \(m_1\). The same relation holds in the repeated second level. For fixed nonzero tuple, sum over numeric c by divisor estimate \(O(P X^{o(1)})\); and over h,h′, the gcd weight costs \(O((H^2+HM)X^{o(1)})\) by divisor expansion on nonzero differences and equal-frequency contribution. The Poisson prefactor is \(O(1/(M\ell))\); count at most \(M^3\) residual tuples. Thus inner j=0 bank \(\ll M^2P(H^2+HM)X^{o(1)}\). Exterior normalized ratio \(\ll P^{-1/2}M^{-1/2}\sqrt{H^2+HM}/\ell\), strictly small because \(H\ll M\), giving \(P^{1/2}M^{1/2}/\sqrt{X\ell}\). This also covers repeated second; exact zero already separated.

## 4. Actual interpretation

All powers are strict including true selector count, and arbitrarily small smoothing errors can be chosen inside the margins. Return to the actual numeric variance prefactor as R26/R27. Keep the long coefficient literal-prime \(\theta(v)\) or a genuine grouped product with fixed literal residual profile and bounded divisor coefficients, whose Euclidean square norm is \(\ll (X/M)X^{o(1)}\); the R27 anchor regrouping uses this exact pre-final Cauchy estimate. Source approximation gaps are still controlled on the original literal q rows as before (free progression length at least \(X^{.324+o(1)}\) for rank1, and appropriate prior margins for the grouped output), and tiny principal terms use the actual prime slots. Thus this gives a separate spectral proof of the actual signed comparison against its own reduced principal for literal markers through .177 on this compact lower source slab. The R28 E-polynomial transfer also allows anchored complete no-giant profiles by using the positive E weight on the original actual rows. In particular the same literal anchors appear in hard-.08 rank2 profiles with one residual in (.147,.177], but the earlier R19 large sieve already reaches these complete profiles on fixed-margin lower slabs; no new net support is asserted. No arbitrary native floor, all-source comparison or prime-pair lower is claimed.

More generally the same calculations apply for any fixed compact lower near-half source slab \(.499\le\rho\le .5-\eta\), if the positive selector cap is decreased to \(\omega<\eta/20\) and smooth losses chosen sufficiently small. The exact-repeat ratio then remains strictly small. This does not establish a power-saving on a moving source dyad tending to .5, nor a boundary shell error not already paid on the original selected measure.


## 5. Why the earlier fixed-margin large sieve is stronger on this lower branch

The R19 centered correlation bound in the original near-half source variables is
\[
 \ll X^{o(1)}\sqrt{X(1+M/P)(Q+P^2)}
\]
with \(MQ\asymp X\), before the small selector costs. It follows by the ordinary primitive character large sieve, and applies to the same arbitrary divisor-bounded numeric grouped long coefficient (not just literal prime q); literal prime slots are needed only for the small-modulus principal. When \(\rho\le .5-\eta\) for fixed \(\eta>0\), choose the least literal factor of any central hard-.08 composite output as the short anchor. Its size \(X^{.08}\le M\ll\sqrt X\) gives \(Q\ll X^{.92}\). If \(M\le P\), then \(P^2\le X^{1-2\eta}\), and otherwise \((M/P)P^2=MP\ll X^{1-\eta}\) while \((M/P)Q=X/P\). Thus the bound is power-small with selector caps chosen sufficiently tiny relative to fixed \(\eta\) (or the explicit caps where their margins fit). The new positive E-polynomial gap transfer applies to actual anchored complete profiles, including no-giant profiles, and supplies the same genuine reduced principal. This covers far more complete angular profiles than the .177 C.2 band on that slab.

Accordingly the spectral calculation above must not be counted as another support deletion or numerical correction to the original ledger. Its significance is that the generic C.2 bank itself has strict spectral margin through .177 even when the source angle approaches .5; only the exact-repeat term described in §3 ceases to be power-small. Characterizing its tuples precisely does not remove this positive contribution to the enlarged Cauchy square. Solving that barrier would require a new estimate for the actual signed original covariance or a different Cauchy ordering; no such estimate is asserted here.
