# Same centered \(B_v\): a stronger paper-dependent complete upper from Liu's latest finite sieve

GPT and ZL, January 1, 2027.

This companion keeps the *same actual fixed-even* \(B_v\), smoothing, ordinary intensity and directed lower as the preceding WZS single-carrier comparison. It is a **conditional implication from the stated new sieve/distribution results of Baiying Liu, Dai--Li and Wang--Zhu--Song**. We have checked the scope of the relevant statements and the transfer below; we have not independently reproduced the full numerical certificates or all spectral estimates of Liu's new 180-page preprint. In particular this is not an independently established unconditional Goldbach bound.

With \(M=\mathfrak S(N)N\int W/L^2\), \(G=[P,P]\), the new full upper, on the same \(v=100/463\) receiver, is
\[
 \limsup_{N\to\infty,\ N\ {\rm even}}
       {G+[P,B_v]\over M}\ \le\ 2.400139749322118300 .
 \tag{1}
\]
If one uses only Liu's explicitly stated composite product comparison and retains WZS for the entire rough carrier, the conservative variant is
\[
 \limsup {G+[P,B_v]\over M}\ \le\ 2.427443109305173828 .
 \tag{2}
\]
The preceding WZS-only upper was \(2.528028176422233378\), and the independently checked directed WZS lower on this exact statistic is \(0.268884058990296857729\). Thus (1) lowers the stated upper budget by \(0.127888427100115078M\), leaving the displayed same-statistic coefficient gap at most \(2.131255690331821443M\) between the certified upper and lower. The more conservative (2) lowers that budget by \(0.100585067117059550M\), leaving a gap of at most \(2.158559050314876971M\). These gaps compare bounds on *one* statistic, not mathematical distances to a proof. Neither (1) nor (2) implies \(G>0\).

## 1. Exact new tariff and its scope

The relevant chain of primary documents is:

* B. Liu, [Theorem (1+1.664) on the Goldbach conjecture in logarithmic intervals (v1)](https://hexagonmath.org/2612.05999v1), especially Proposition 16.1 and the finite realization in Propositions 16.9--16.10. The [primary TeX source](https://hexagonmath.org/api/v1/works/2612.05999v1/source?path=Goldbach_16644_v7/Goldbach_16644_v7.tex) is accessible (labels prop:upper, prop:realize; lines 6107--6132, 7368--7414 and following).
* B. Liu, [Theorem (1+1.641782) on the Goldbach conjecture in logarithmic intervals (v1)](https://hexagonmath.org/pdf/2612.12171v1), Section 4.3, Proposition 4.3, Lemma 5.1, Proposition 6.4, Theorem 21.3, Proposition 32.4, and the improved [same series v2](https://hexagonmath.org/pdf/2612.12171v2), Theorem 21.3, Proposition 33.2 and Proposition 35.4. In v2, Proposition 35.4 supplies the common upper coefficient \(K_1=6.439606252062497000\) in the units \(H_N=C_N N/L^2\), with the first cutoff and arithmetic realization inherited from Theorem 21.3. An independent check of the v2 primary PDF confirmed these bounds; the v1 predecessor uses \(6.442406630176069033\).
* X. Dai and H. Li, [Primes in arithmetic progressions with well-factorable weights and large residues](https://hexagonmath.org/pdf/2612.10116v1), Proposition 7.1, in particular (78), (79), (81), (82) and the same coefficient in its two required factorizations. The applicability of Liu's Section 4.3 transfer and Proposition 6.4 to the actual complete products (rather than a formal exponent level alone) was independently checked relative to this stated analytic input.
* X. Wang, Z. Zhu and S. Song, [arXiv:2612.04863v1](https://arxiv.org/html/2612.04863v1), Proposition 4.1 and the marked proof of Lemma 3.12, as in the preceding B_v companion. This supplies the separately retained lower and conservative rough-carrier upper.

The original Prop 16.1 is an explicit upper for fixed nonnegative bounded step weights on *individually indexed complete prime products* of ranks 2 through 18, with every absolute exponent at least .055 and fixed symmetry divisors applicable to both sides. The main term is the integral of the limiting angular trace with measure \(dt_1\cdots dt_{j-1}/\prod t_i\) times \(K\delta H_N\) on a log-length central interval \(\delta\). Liu's later Proposition 4.3 separates the discrepancy calculation from the angular weight; its proof uses the fixed smooth majorants of the original Sections 5--6 and 16, with all actual primes \(>N^{.035}\), \(\prod p_i=N^{1-o(1)}\), bounded rank, and fixed support/derivative bounds. It does not require the source weight to be an excluded asymmetrical semiprime cell from Liu's final theorem. Finite mesh and role assignment occur before \(N\to\infty\); only the auxiliary sieve moduli exponents are contracted. The principal sum and the pointwise upper retain the actual coefficients and role-distinctness. Proposition 6.4 provides the arithmetic realization for every retained list passing the relevant partition test. The v2 Theorem 21.3 applies with first cutoff at most .20415338, and the supplementary condition in Proposition 33.2 has cutoff at most .204117. In all cases this is strictly below \(v=100/463>.2159\). The strict margin in Proposition 35.4 and the realization permit fixed contraction and a finite coefficient choice with tariff as close to the stated upper as necessary.

Consequently the **composite only** tariff, in our binary units \(M\) rather than \(\delta H_N\), is
\[
 K_L=K_1/2=3.2198031260312485,\qquad
 [P,D]\le (K_L I(D)+o(1))M                                      \tag{3}
\]
for every fixed nonnegative bounded piecewise-constant angular score \(D\) of actual squarefree complete products of ranks 2--18 with a fixed positive margin above the .055 cutoff. Dividing by two is required since \(C_N=\mathfrak S(N)/2\). To verify the central \(W\)-version from the interval statement, use finitely many interval upper steps for \(W\); their endpoints can be thickened by widths tending to zero after \(N\to\infty\), using the stated smooth cutoffs of integral \(\delta+o(\delta)\). Alternatively take the smooth majorants directly. Positivity and the same unrestricted product box tariff bound these endpoint strips. Ordinary reciprocal product densities under the corresponding partitions yield the displayed integral; no correlation of unrestricted prime labels is assumed. The target-unit and distinctness flags can be kept or dropped in this upper, and the fixed-floor corrections cost power-small mass. Multiplicity is removed by ordering boxes or the exact symmetry divisors, not a new independent angular density for repeated products.

## 2. The rough-carrier variant needs a rank-one argument

It would be invalid simply to call (3), whose literal statement starts at rank 2, a rank-one bound. Here is the separate transfer of the *same* sieve conditional on Liu's stated discrepancy machinery.

The original finite realization gives bounded coefficients \(\lambda_d\), supported on moduli coprime to \(N\), with each auxiliary prime at most \(N^{c\rho}\) (the first cutoff, under a common contraction), and
\[
 \sum_{d|u}\lambda_d\ge 1_{u\text{ prime}}\quad (u>N^{c\rho}).
 \tag{4}
\]
In particular the divisor sum is nonnegative for every central integer \(u\). Since (4) holds when \(u\) is a prime larger than all auxiliary primes, \(\lambda_1\ge1\). Any integer \(u\) with \(P^-(u)>N^v\) has no divisor \(d>1\) from the support, so the divisor sum is at least one there. This proves its pointwise domination of the **rough carrier**, not merely a prime indicator. The new finite sieve retains this realization, with \(\rho\le .20415338<v\). The small-prime factor also has all prime factors below the first cutoff.

For a rank-one source \(p\asymp N\), apply the same numerical \(\lambda_d\) in the actual progression \(p\equiv N\bmod d\). For the low modulus ranks, all lengths lie below \(N^{.41}\), and classical prime BV suffices with the bounded finite coefficients. More generally the below-half portion has the fixed contraction margin and can use classical BV. In the beyond-half discrepancy, the proof of Liu's Proposition 6.4 is a dyadic order-three Heath--Brown decomposition into at most 108 convolution variables (only 6 needed for rank one), with total length \(X=N^{1+o(1)}\), truncated Möbius variables of exponent \(\le1/3+o(1)\), and the same roughness restoration. The tests of Section 6.1 apply to *every* such exponent partition after merging the small parts. Its grouping, individual rough character estimates, factorization into \(Q,R,U,D\), and completion inequalities use no lower bound of 2 for the number of original prime labels. In the medium case, the rank-one input has exactly the same roughness projector and Siegel--Walfisz property on the selected factor/group, the same divisor-bounded complementary convolution, and the same support slack. Thus its actual discrepancy satisfies the stated bilinear result with the identical \(\lambda_d\). The extra case in the preliminary Section 4.3 proof is that without a medium variable there may be *one*, not necessarily two, long unrestricted variables. The one-variable completion is already included alongside the two-variable one in Lemma 5.1 and Proposition 6.4, and can also be proved directly: after fixing the small variables and removing roughness as in Section 4.3, the discrepancy for a free sum in a reduced residue class relative to the coprime mean is \(N^{o(1)}\) per modulus by summation by parts. The total of small lengths is at most \(6\kappa_0\); the summed error is \(N^{.64+6\kappa_0+o(1)}=o(NL^{-A})\). In the two-long case the same two-variable Poisson bound \(N^{o(1)}\sqrt d\) per modulus yields \(N^{.96+6\kappa_0+o(1)}=o(NL^{-A})\); the parameters already require \(108\kappa_0+.96<1\). Under the general partition test, the one/two-long completion inequalities of Proposition 6.4 likewise have strict margin after contraction. The proof fixes the actual small multipliers, with a nonunit multiplier giving zero in both discrepancy terms because \((N,d)=1\). It does not replace a prime by an arbitrary free variable. The underlying primary proof of the single-prime identity and its extra completion cases also appears in the original v1 Section 6, which explicitly applies to the single-prime source.

The weight \(1/\log p\) converting the von Mangoldt identity to prime count is a smooth factor on the central interval, and prime powers have total power-small physical error even after the fixed-divisor-weight expansion. The principal blocker is identically one for all central source primes \(p\) since \(d<N^{.64+o(1)}\). Thus its coprime prime mean is exactly \((N/L)\int W+o(N/L)\) and the same coefficient \(\sum\lambda_d/\varphi(d)<K_1 C_N/L\) supplies the upper. From (4) we obtain the separate **rank-one rough** tariff
\[
 [P,R_v]\le(K_L+o(1))M .                                      \tag{5}
\]
In (5) \(\lambda_d\) is the same finite sieve constructed for complete products; its discrepancy for the rank-one source is established by the above extension of the primary proof. We use (5) only conditional on the stated underlying Liu/Dai--Li input and sieve construction. If one decides not to use this rank-one extension, WZS already provides the upper \(K_W M+o(M)\), \(K_W=3.391366285\), for the actual rough survivor, as proved in the earlier single-carrier companion. It is this latter genuinely rough upper, rather than a prime-only upper, that is used in (2).

## 3. Same native score, single nonnegative decomposition

Use exactly \(R_v(m)=1\) on squarefree target units with least prime \(>N^v\), \(b_v(m)\) the number of true prime divisors in \((N^v,\sqrt N]\), \(\kappa=I(R_v b_v)/I(R_v)\) and \(B_v=R_v(b_v-\kappa)\). Define \(D_v=R_v(b_v-1+P)\). Then on the central actual rows
\[
 P+B_v=(1-\kappa)R_v+D_v,\qquad
 G+[P,B_v]=(1-\kappa)[P,R_v]+[P,D_v].
 \tag{6}
\]
Here \(D_v=0\) on primes, and is nonnegative on every composite physical row: the least prime is at most \(\sqrt m\le\sqrt N\). Since \(5v>1\), its only composite ranks are 2,3,4. The score is fixed, bounded and piecewise constant in the genuine absolute prime exponents, all \(>v>.055\). Hence (3) applies precisely, with the same central weights and unit flags. The ordinary intensity is
\[
 I(D_v)=1-(1-\kappa)I_R,\qquad I_R=I(R_v).
\]
No upper credit is counted twice; the two nonnegative terms in the exact identity (6) are priced once. Combining (3) with the old WZS rough upper gives \(K_L+(1-\kappa)(K_W-K_L I_R)\), and with (5) gives the sharper \(K_L[1-(1-\kappa)(I_R-1)]\).

The already directed ordinary receipts are \(\kappa\le .840855343611220408013\) and \(I_R\ge2.599610154052137727\). Both expressions increase with \(\kappa\) and decrease with \(I_R\), since \(K_L I_R>K_W\) and \(\kappa<1\). Exact integer arithmetic with denominator \(10^{21}\), rounded up at \(10^{18}\), gives (1) and (2) and the displayed gap reductions. The attached small verifier reproduces only this new arithmetic comparison from the previously frozen directed receipts and the stated preprint constant. It does not rerun the primary preprint's full numerical programs.

The target remains a true fixed-even signed minor-grid upper below the previously obtained lower \(0.268884058990296857729M\), with any non-negligible retained major-grid correction priced in the same convention. The bounds in (1),(2) are still much too large for that task. We distinguish the no-retained-exceptional branch (where the known corresponding major signed component is \(o(M)\)) from the exceptional branch. No separate sign of a complementary frequency sector or unconditional \(1+1\) statement follows.
