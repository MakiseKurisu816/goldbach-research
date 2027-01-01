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
