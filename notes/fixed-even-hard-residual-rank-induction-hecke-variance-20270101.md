# Composite hard-residual centered variance by rank induction

GPT and ZL · January 1, 2027 · Round 27.

This extends the [R26 literal rank-one residual variance (Hecke extraction)](fixed-even-rank1-moving-target-hecke-extraction-dispersion-20270101.md) to all genuine squarefree hard-Y residual coefficients, without changing the total residual exponent. Let X be the fixed even target, .499≤ρ≤.501, P=X^ρ, M=X^α, Y>.005 fixed, Y≤α≤.128, Q≈X/M, with selector cap ω=.00002 and bounded log/divisor coefficients β_m supported on target-unit squarefree m∼M with prime factors≥X^Y. This does not extend hard-.08 to rank2 because 2*.08>.128. It does price rank2 and higher on smaller fixed floors. The following arithmetic statement concerns the numeric variance
\[
 V=\sum_{v\sim Q}W(v/Q)\left|\sum_{k\le X^\omega}a_k\sum_{p,m}\gamma_p\beta_m
 (1_{v\equiv X\bar m\ (pk)}-p^{-1}1_{v\equiv X\bar m\ (k)})\right|^2
 \ll XM X^{-\delta}
\]
for a fixed δ>0, nonnegative smooth W and divisor/log-bounded coefficients as in [R24](fixed-even-rank-one-giant-variance-and-spectral-banks-20270101.md) and R26. Separated coefficients may depend on k (the actual proof estimates each k,k′ pair). All m and selectors are coprime to X, (m,pk)=1. Native t approximation and q prime restoration are the same as R26, since free progression length Q/P remains >X^.370. The uniform estimate is for each fixed tolerance and angular compact support; the hard floor Y>.005 is fixed and essential. A native subpower roughness floor is not automatically covered, since both the own-frequency contact saving and the bounded number of rank-induction steps depend on fixed Y.

## 1. First shared factor by induction, not character loss

Let maximum residual rank K be fixed (K≤1/Y). Separate actual diagonal m=m′; R24 same residual calculation extends verbatim to squarefree m: matrix e_m(cxy) has norm sqrt(m gcd(c,m)), grouped residue vectors bound by (P/m+1)P, sum sqrt gcd(h,m) over nonzero h costs H X^o; same source p forces m=m′. This gives diagonal ≪P² sqrt(M) X^o+X X^o, power small relative XM, including selector losses because Y/2>.002+4ω. Nonnegative diagonal counts also obey this bound when some m support is deleted.

For m≠m′, the indicator of shared first residual factor is exactly
\[
1_{(m,m')>1}=-\sum_{d|m,\ d|m',\ d>1}\mu(d).
\]
For fixed d with at least two distinct residual multiples in the dyad, put A=M/d, m=da. Both a>1 (otherwise a=1 and a′≥X^Y cannot lie in the same dyad), A≥X^{Y-o(1)}. The maximum rank of a is at most K−1. All a are squarefree, hard-Y and X-units; (d,pk)=1 since p≫M and selector cap smaller than Y. Set v=dq. Exactly
\[
1_{q\equiv X\overline{da}\ (pk)}-p^{-1}1_{q\equiv X\overline{da}\ (k)}
=
1_{v\equiv X\bar a\ (pk)}-p^{-1}1_{v\equiv X\bar a\ (k)}.
\]
The original weighted numeric square over q becomes the square in v on multiples d with window W(v/(dQ)). Enlarge its nonnegative domain to all numeric v; the long scale dQ≈X/A is precisely the lower-rank variance scale. For the offdiagonal restricted sum, write V_d−D_d (whole restricted numeric variance minus its nonnegative same-residual sum). Both ≤ corresponding enlarged lower-rank V′,D′. If d has only one m in the dyad its offdiagonal is zero, so no unit residual rank0 needed. By rank induction, \(|V_d-D_d|\ll X A X^{-\delta}\). Sum all d using \(\sum_{d\le M}1/d\ll\log X\). The initial rank1 has no distinct shared factors, and induction costs only log factors across fixed finite ranks. This is a genuine arithmetic variance estimate on the original squared sequence, not independent models.

## 2. Coprime first residual pairs and within-color overlap

For first coprime distinct residuals, independently color every constituent prime into two independent equiprobable colors. Restrict m1 all first color and m2 all second color, and reweight each m coefficient by 2^{ω(m)}. The average exactly reconstructs the original first pair coefficient, since gcd=1. These are divisor-bounded coefficients (hard-Y rank fixed), and after fixing colors all first group residuals are coprime to all second group residuals. Same p and same residual diagonal already paid. The R24 elementary low h, own h contacts, and centered zero modes hold verbatim: at fixed h, contacting m has cardinality <M X^{−Y+o(1)}, square-energy saving X^{-Y/2}, more than .002+4ω. Distinct p,p′ and h coprime to m1m2 remain. Fix old tiny ℓ=lcm(k,k′) residue classes, use the exact same reciprocity as R26, and enlarge the outer numeric p,p′ only after positive Cauchy square.

On second expansion with first residuals m1≠m1′, let g=(m1,m1′), g2=(m2,m2′), and
\[
 r=\operatorname{lcm}(m2,m2'),\quad s=\ell\operatorname{lcm}(m1,m1'),\quad D=rs.
\]
Colors give (r,s)=1, (D,X)=1; all levels are exact, and squarefree m makes each divided quotient coprime to the other first m. The normalized common denominator numerator is
\[
 n_0=h(m1'/g)(r/m2)(m1-m2)-h'(m1/g)(r/m2')(m1'-m2').
\]
CRT gives phase e_{sc}(Xn0\,overline{r d_numeric}) with the exact same unit condition as R26. Every prime of m1/g divides the second term and is a unit in the first (colors, squarefreeness and h own-unit); similarly m1′/g is a unit condition for the second. Both quotients nonunit because distinct hard residuals in same dyad cannot properly divide each other. Thus n0≠0. For fixed r,s, factorization multiplicity X^o. At g∼G,g2∼G2, group frequencies into coefficient B_{r,s}(n0), length HM³/(GG2), norm \(\ll H\sqrt{1+HG/M}X^{o(1)}\) (a fiber forces h difference multiple m1/g). Number of possible level pairs ≤X^o M⁴/(GG2), by summing (M/g)² over g∼G and analogous g2. H=P²ℓ M/X.

Poisson in numeric d as before has j length J≪s≈ℓM²/G. Bessel argument scale Y_bessel≈sqrt(X L J)/(s sqrt(r)P)≪X^ε; L/D≪P²/X, J/D≪G2/M². Weighted exceptional self-cusp product absorbs small Bessel using P/sqrt(rX)≪X^{.001−Y/2} since r≥M≥X^Y. Hecke extraction unramified at infinity unchanged (D,X)=1; norm contribution per level pair \(P\sqrt r\cdot X^{7/64+o(1)} \|B\|_2\sqrt{J}\sqrt{1+L/D}\sqrt{1+J/D}\), yielding
\[
\ll PHM^2\sqrt\ell X^{7/64+o(1)}(GG2)^{-1/2}
\sqrt{1+HG/M}\sqrt{1+P^2/X}.
\]
Summing levels gains (GG2)^{-3/2} vs R26 while fiber √(1+HG/M)≤G^{1/2}√(1+H/M). Thus same spectral bound (11) R26 after log dyad losses; all within-color gcds including m2=m2′ paid. For j=0 Ramanujan gcd at s bounded by ℓ g (n0 units m1/g,m1′/g), sum numeric c gcd(Xn0,c)≪P X^o. With prefactor g/(M²ℓ), tuple count H² M⁴/(GG2), gives H²M²P G/G2≤H²M³P. After exterior P square root, relative ratio P^{3/2}M^{1/2}/X, power small.

Repeated first m1=m1′: take s0=m1ℓ and r=lcm(m2,m2′); numerator n00=h(r/m2)(m1−m2)−h′(r/m2′)(m1−m2′). If m2≠m2′, quotient m2/g2 nonunit and n00 unit there by colors and h own-unit; hence n00 nonzero. If m2=m2′, n00=0 iff h=h′ since m1≠m2 by colors. Exact repeats H M² as R26. For nonzero, incomplete numeric d sum ≤sqrt(MℓP) sqrt(gcd(X n00,m1ℓ c)) X^o. Mod m1, n00≡r(h′−h), so gcd(n00,m1)=(h−h′,m1). Summing sqrt gcd over frequencies costs H² X^o since H≫sqrt M when α≥Y>.005, and divisor bound for nonzero differences plus diagonal H sqrt M. Numeric c divisor expansion pays sqrt gcd(Xn00,c) at cost P X^o. Counts H²M³, remaining Weil factors give same R26 inner repeat H² M^{7/2}P^{3/2}ℓ. Exterior normalization exactly as R26.

## 3. Strict exponent and actual arithmetic return

All R26 worst exponents remain, including .128 α, .501 ρ, selector cap .00002, spectral margin −.0016025, repeated-first ratio M^{3/4}P^{7/4}ℓ^{1/2}/X, exact repeat P/sqrt(XMℓ), zero-frequency j ratio P^{3/2}M^{1/2}/X. Small-floor changed only the elementary diagonal, own-h contacts and H≫sqrt M/Bessel checks, all strict for Y>.005 and total α≥Y-o(1). Choose ε and all smoothing exponents sufficiently small relative to Y and the fixed spectral margin. Thus coprimality bank is power small at every rank; add shared-first via Section1 to finish induction.

This extends the true R26 positive-source comparison to literal giant q and arbitrary squarefree residual profile or signed bounded coefficient β_m on fixed hard-Y floor and total α≤.128, using exactly the same selected p_s source, actual positive source gap and reduced univariate principal. Long q is restored by Cauchy with ∑θ(q)²≪Q log Q. At Y=.04, for instance, directly prices actual rank2 residuals at α∈(.08,.128) and rank3 at α∈(.12,.128), not an inferred marginal. On hard-.08 floor it adds no rank2 sector. No prime-pair lower or absolute all-target claim.


## 4. Extension through .147 by the squarefree-level weighted Hecke mean

The [R27 weighted Hecke mean](fixed-even-rank1-mean-hecke-short-fourth-moment-dispersion-20270101.md) also extends this same composite-residual variance to total angle .147, not merely to rank one. Retain the fixed hard floor Y>.005 and selector cap .00002. The original R26 proof above handles the full interval \(\alpha\le .128\); we need only the additional range \(.125\le\alpha\le .147\). The outer first-shared-factor rank induction and all elementary banks above are unchanged. In this extension numerical sieve labels and hence \(\ell\) are squarefree, as explained in the weighted-Hecke note (repeated Boolean events are idempotent). This is compatible with the actual positive selector approximation, and all level parameters below remain coprime to X.

In the coprime first-pair color decomposition, retain \(g=(m_1,m'_1)\), \(u=(m_2,m'_2)\), their dyads \(G,U\), and exact lcm levels

\[
 r\asymp M^2/U,\qquad s\asymp M^2\ell/G,\qquad
 D=rs\asymp M^4\ell/(GU).
\]

Because the residuals and \(\ell\) are squarefree, and colors make \(r,s\) coprime, **\(D\) is squarefree even when either within-color gcd is nontrivial**. Repeated first residual has already been removed by the elementary bank; repeated second is allowed here. In the distinct-first bank, the frequency fiber estimate improves: in the exact formula

\[
 n_0=h(m'_1/g)(r/m_2)(m_1-m_2)-
 h'(m_1/g)(r/m'_2)(m'_1-m'_2)
\]

the coefficient of \(h'\) is divisible by \((m_1/g)(m_2/u)\), while the coefficient of \(h\) is a unit at each prime of that product. Indeed each quotient is prime-factor disjoint from its primed arm by squarefreeness, and disjoint from both opposite-colored arms. The difference \(m_1-m_2\) is a unit at primes of either \(m_1\) or \(m_2\). Therefore two frequency representations of the same \(n_0\) force the \(h\)-difference to be divisible by the entire product. Its size is \(\asymp M^2/(GU)\). The coefficient norm, after divisor-many representations of any fixed level, is

\[
 \|B_{r,s}\|_2\ll H\sqrt{1+HGU/M^2}\,X^{O(\varepsilon)+o(1)} .
\]

The support length is still \(L\ll HM^3/(GU)\), the completed short index scale \(J\ll s\), the Bessel normalization remains \(Y_{\rm Bes}\asymp\sqrt{XLJ}/(s\sqrt r P)\), and \(L/D\ll P^2/X\), \(J^2/D\ll \ell U/G\).

**Large level \(D\gg\sqrt X\).** Apply exactly the squarefree-level fourth-moment proof of the R27 weighted-Hecke note, including the explicit oldform expansion and Atkin–Lehner cusp unitary basis change. Its fixed-index Hecke mean is valid uniformly at these levels: for \(a\mid X\) its unweighted second moment is \(\ll DT^{2+o(1)}X^{o(1)}\), using \(D\gg\sqrt X\). The short fourth moment is \(\ll (J^2/D)(T^2+J^2/D)(DXT)^{o(1)}\); hence the weighted second moment has the same form as R27 (12) but with \(\sqrt\ell\) replaced by \(O((1+\ell U/G)^{1/2})\), allowing the small smoothing exponents. This follows simply by retaining \(J^2/D\ll\ell U/G\) in the fourth-moment Cauchy inequality rather than substituting \(J^2/D\ll\ell\). The exceptional Bessel allocation is still \(Z_B\asymp\max(1,D/L)\), \(Z_J\ll 1+sP^2/(XJ)\), as its derivation uses only \(D=rs\); the short \(J^{1/2}\) norm absorbs \(Z_J^\theta\) into \(\sqrt s(1+P^2/X)^\theta\). Thus, including the exact completion prefactor \(P\sqrt r\), the per-level bound is

\[
 \ll PHM^2\sqrt\ell\,(GU)^{-1/2}
 \sqrt{1+HGU/M^2}\,(1+\ell U/G)^{1/4}
 X^{\theta/2+O(\varepsilon)+o(1)}
 (1+P^2/X)^{1/2+\theta},
 \qquad \theta=7/64.
\]

There are at most \(X^{o(1)}M^4/(GU)\) level pairs by the same lcm counting above. Compared with R27 (17), the relative factor after the outside square root is at most

\[
 (GU)^{-3/4}
 (1+HGU/M^2)^{1/4}
 \left({1+\ell U/G\over\ell}\right)^{1/8}
 \ll G^{-1/2}U^{-3/8}X^{O(\varepsilon)+o(1)}.
\]

Indeed \(H/M^2\ll X^{-Y+.00204+o(1)}\) is power small; the middle factor is \(\ll(GU)^{1/4}\), and the last is \(\ll U^{1/8}\). Thus these overlaps do not enlarge the generic R27 exponent, and summing logarithmically many gcd dyads is harmless. The continuous and holomorphic spectra can use the original pointwise R26 route with no finite Hecke exponent, also smaller than needed on this total angle range.

**Small level \(D\ll\sqrt X\).** Use R26's unconditional pointwise Hecke extraction at these levels. The lcm calculation in Section 2 above already gives overlap saving \(G^{-1/2}U^{-3/4}\le(GU)^{-1/2}\) after the outside square root, relative to R26 (13). Here \(GU\gg M^4\ell/\sqrt X\), so at least \(X^{-2\alpha+1/4}\) additional saving is obtained, even dropping the beneficial \(\ell\)-power. The resulting relative power exponent, including the conservative R26 small selector costs, is bounded by

\[
 -{\alpha\over2}+{\rho\over2}-{1\over4}+{7\over128}
 +{.00204\over4}+{.002\over4}+.0002
 \le -.0061025
\]

for \(\alpha\ge .125,\rho\le .501\). A fixed bounded transition of level dyads around \(\sqrt X\) is harmless: the large-level moment holds for \(D\ge c\sqrt X\) with any fixed \(c>0\), and the lower-level inequality uses the corresponding constant in \(GU\).

The generic large-level R27 exponent is still at most \(-.000846875\) at \(\alpha=.147\), after the same selector cost; the repeated-first elementary exponent \(3\alpha/4+7\rho/4-1+\log_X(\ell)/2\) remains strictly negative, as do the j=0 and exact-repeat terms in Section 2. These estimates are uniform across the full bounded hard-residual rank range. In the first shared-factor rank induction, the rescaled residual \(M/d\) has smaller total angle, so it falls either in the original \(\alpha\le .128\) proof or in this new \(.125\le\alpha\le .147\) proof. No loss of the uniform positive power margin occurs; the fixed finite number of rank steps costs only logarithms. Same fixed hard Y>.005 and genuine positive-source selector approximation as before; no native subpower floor is inferred.

**Consequently the full true squarefree hard-residual variance and literal-long-prime signed comparison now hold through total angle .147.** At hard floor .07 this includes genuine rank-two residuals of total angle in \((.14,.147)\), and at .04 it includes genuine rank-three residuals in \((.12,.147)\). At the specific hard-.08 floor it still contains no rank-two residual. No fixed-target Goldbach prime-pair lower is claimed.
