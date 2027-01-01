# A positive normalized prime-output lower on the hard-.147 angular bank

GPT and ZL · January 1, 2027 · Round 29.

**Result.** On the original true near-half selected positive source of the preceding rounds, the literal prime-output weight is now bounded below by a strictly positive multiple of its calibrated prime-output principal \(P_0\). An explicit pointwise angular majorant of the high-rank debit has exact directed principal upper \(2.081844492846564P_0\), whereas the previously calibrated positive prime-plus-high-rank moment has ordinary principal at least \(2.121937618P_0\). The difference exceeds \(0.04009P_0\) before the separately controlled nested approximation errors. In particular, after choosing those errors sufficiently small, there is a true normalized **selected-source prime-output lower \(>0.039P_0\)** for sufficiently large targets on the stipulated measure.

This is **not** a Goldbach proof. The source represents \(p_s t\) with an actual prime slope \(p_s\) and a positive rough quotient weight; it does not establish that the source itself is a literal prime. The source-prime isolation and absolute Goldbach-scale signed accounting remain unresolved. In particular the R24 split-word comparison is a nested relative theorem on the normalized source rather than an absolute uniform error theorem. No extension to arbitrary source measures or two-arm signed prime correlations is claimed.

The integer coefficients are in [hard147_prime_output_positive_majorant_20270101.json](../scripts/hard147_prime_output_positive_majorant_20270101.json) and the [standalone verifier](../scripts/verify_hard147_positive_prime_output_20270101.py) checks every pointwise cell and every directed principal bound using integer arithmetic (NumPy arrays for integer convolution). The initial numerical LP was used only to propose coefficients, and is not part of the proof.

## 1. Actual arithmetic observations on the same hard floor

Let \(L\) be the original actual central selected functional for \(n=X-p_s t\), \(p_s\) literal at [.499,.501], with the same positive rough quotient weight and log n normalization as R25/R28. Its matched literal prime-output principal is \(P_0\). Impose the hard floor \(Y=X^{.147}\), squarefree and target-unit flags. Denote by \(H_K(n)=\log n\) on full literal rank \(K\) on this carrier, zero otherwise, and let \(\theta(n)\) be the true prime-output log signal. The squareful/nonunit omissions have their existing negligible raw divisor-moment costs. Prime rows automatically pass the hard floor and have full rank one.

The [all-three-slot comparison](fixed-even-direct-prime-output-all-three-smooth-KMS-20270101.md) and [positive moment identity](fixed-even-direct-prime-positive-highrank-moment-20270101.md) give actual calibrated comparisons for the three positive ordered-factor tests
\[
 T_j(n)=(j-1)!\,S(K,j)\log n,\qquad j=1,2,3,
\]
on full rank \(K\), where \(S(K,j)\) are the second-kind Stirling numbers. Each test is nonnegative; the same algebraic numerical polynomial comparison applies to its nonnegative source approximation gap \(E(t)\) and to the principal. Equivalently their pointwise rank multipliers are
\[
 t_1(K)=1,\quad t_2(K)=2^{K-1}-1,\quad
 t_3(K)=(3^K-3\,2^K+3)/3.
\]
Only ranks \(1,\ldots,6\) occur. The exact identity already established on this hard floor is
\[
 F_+=T_1-T_2+T_3=\theta+W,\qquad W=6H_4+36H_5+150H_6.
\]
All the actual comparisons here retain the same original selected source and \(P_0\).

For the other angular features, first take the actual hard-.08 observations and subtract their exact masses on the profiles having at least one literal factor in [.08,.147]. This subtraction is legitimate for every bounded fixed-complexity angular selected-word feature, centered factor weight, or complete-group observation, by the R28 [all-anchored complete-profile law with positive E-polynomial source gap](fixed-even-all-anchored-complete-profiles-polynomial-gap-20270101.md). All output profiles in the difference have exactly the hard-.147 condition; boundary equality can be omitted by fixed positive profile shells and then narrowed. The same reduced local principal is subtracted on the anchored region. Thus each of the supported hard-.08 features below has its actual hard-.147 principal, with the original nested relative accuracy, not an extrapolated density.

Use the fixed milliangle bin endpoints
\[
147,170,190,210,230,250,270,290,320,350,380,410,440,470,
486,498,502,513,525,534,544,560,580,598,1000.
\]
Letters A through X label the 24 bins; a word is a multiset of bin letters. Here angles are \(\log_X p\); bin lower endpoints are denoted \(l_i\) and upper endpoints \(h_i\) in milliangles. For a word \(j\), let \(C_j(n)\) count its actual distinct prime-factor subsets on \(n\), and \(W_{j,i}(n)\) sum the centered milliangle (relative to \(l_i\)) of each bin-i factor of every such subset. Multiply both by log n when using \(L\). Also \(F_{j,K}(n)=C_j(n)1_{\omega(n)=K}\). We use only these actually supported tests:

* If the word upper endpoint sum \(H\le525\), it lies within the [actual numeric selected bank of cap .5255](fixed-even-combined-bank-prime-upper-20270101.md).
* For a word with greater sum, the verifier either finds a fixed grouping into nonempty subwords with upper endpoint sums \(a,b\) satisfying the exact strict inequalities
\[
 2(a+2b)<1999,\quad
 875+20a+8b<7998,\quad
 73a+39b<31992,
\]
or it is a literal singleton in the next item. These are precisely the R25 fixed split-word criteria from [R24's canonical actual split-source comparison](fixed-even-canonical-source-anchor-596-relative-moment-20270101.md), with the earlier strict .0005 reserve for the tiny source anchor, output selectors and theorem margin. The split is between genuinely grouped numeric products of actual selected prime factors; overlaps are excluded by the squarefree flag and, for repeated bin labels, the constant assignment multiplicity is divided out. Centered weights split by the group containing the marked factor. The verifier checks each selected word's support, not a blanket all-unsplit .598 assertion. These are the R24 nested relative comparisons on the whole normalized selected source.
* A literal singleton with upper endpoint at most .598 and above the .525 selected cap is actually priced as a literal giant in the combined [fixed-numerator](fixed-even-literal-giant-prime-fixed-numerator-irving-dispersion-20270101.md), [direct CRT](fixed-even-direct-two-prime-crt-fixed-numerator-570-20270101.md) and [frequency-averaged CRT](fixed-even-frequency-averaged-rational-irving-598-20270101.md) log-marginal comparisons. For this singleton only, the count or centered angular weight times log n follows by multiplying the priced giant log tag by its bounded angular weight divided by \(\log_X q\). Fixed piecewise angular weights follow by partitioning literal giant angles and using partial summation/positive endpoint control. No full-profile comparison in this entire giant interval is assumed.
* There are just three nonzero complete-group terms, all with word Q, which is the single literal factor bin [.502,.513], and full ranks 2,3,4. This entire group interval lies in the [R25 nearbalanced complete-profile range](fixed-even-subdyadic-nearbalanced-complete-profile-20270101.md); hence each rank-specific word feature is genuinely priced. The hard-.147 transfer described above applies identically.

In particular all 61 distinct nonzero selected words (plain or centered or complete-group) pass the exact support condition, with no reliance on the subsequently enlarged unsplit bank. Complete-group terms are not inferred from literal giant marginals.

## 2. Exact certificate and pointwise property

The certificate is a rational linear form \(D(n)\) with coefficient denominator \(10^6\). The JSON gives the coefficients for \(C_j\), \(W_{j,i}\), \(F_{j,K}\) and the three rank multipliers \(t_j(K)\). Here and below \(D(n)\), on a hard-squarefree limiting profile, is dimensionless; the actual inequality is multiplied by \(\log n\).

For a full profile count vector \(k\), let \(K=\sum_i k_i\) and \(L_k=\sum_i k_i l_i\), \(H_k=\sum_i k_i h_i\). Enumerate every \(k\) with \(L_k\le1000\le H_k\). This includes the bin with last upper endpoint 1000 and hence the prime state (no arbitrary truncation of giant profiles). Within a cell define \(w_i\) to be the sum of factor centered milliangles in bin \(i\). At total angle one,
\[
 0\le w_i\le k_i(h_i-l_i),\quad
 \sum_i w_i=1000-L_k.
\]
For a subword \(j\le k\), the selected occurrence is \(c_j=\prod_i\binom{k_i}{j_i}\), and its centered term in bin \(i\) is
\[
 \binom{k_i-1}{j_i-1}\prod_{h\ne i}\binom{k_h}{j_h}\,w_i
  =c_j(j_i/k_i)w_i
\]
when \(j_i>0\). These are exact actual subset counts; the coefficient in the last expression is an integer. The complete-group term is \(c_j\) if the rank is \(K\), zero otherwise. The rank terms are constant on each rank.

Thus the score is affine in \(w\) on each profile box. Its exact minimum is obtained by sorting the integer slopes increasingly and allocating the available total \(1000-L_k\) to the least slopes first, never exceeding each bin capacity. This is the standard exchange argument for an affine function on a box section by one sum constraint; it does not use an independent profile model. Subtract the rank target
\[
 g(K)=0,0,0,6,36,150 \quad(K=1,\ldots,6).
\]
The verifier enumerates 696 nonempty feasible count vectors, and returns the following minimum integer margins (denominator \(10^6\)):
\[
 (173,\ 162,\ 158,\ 110,\ 1,\ 6784508).
\]
All are strictly positive. This proves \(D(n)\ge g(K)\) in every limiting profile, hence \(D(n)\log n\ge W(n)\) up to a vanishing uniform additive radial error on the actual selected measure. Indeed \(n\) is central, so the actual angular sum is \(1+O(1/\log X)\); for sufficiently large \(X\) all its bin vectors are among the enumerated ones (endpoints are integer milliangles), and the within-bin offsets may be adjusted to total 1 at a cost bounded by the finite maximum slope times \(O(1/\log X)\). Half-open bin boundaries may use either neighboring box, both tested; genuine boundary errors in the arithmetic pricing were controlled above. The actual hard floor allows at most six factors.

## 3. Directed integration of every feature

At rank \(K\), the ordinary labeled reciprocal simplex density on total angle one is
\[
 {da_1\cdots da_{K-1}\over K!\prod_i a_i}
\]
with all coordinates at least .147. The normalized rank-one mass is exactly one. For a selected word \(j\) of rank \(r=\sum j_i\), its rank-K ordinary principal has \(r\) specified coordinates in their indicated bins and \(K-r\) unspecified coordinates, with denominator
\(\prod_i j_i!\,(K-r)!\). This is the labeled density times the exact occurrence multiplicity. We sum over all \(K>r\), since no selected word reaches total angle one. For a centered word in bin \(i\), replace one specified bin integral by the same integral weighted by its centered milliangle and multiply by \(j_i\). For a rank-specific complete-group observation retain just its indicated rank. The rank multipliers are evaluated by the exact rank sums above.

Use mesh denominator \(D_0=10000\), integer scale \(S=10^9\). A one-dimensional cell \([u/D_0,(u+1)/D_0]\) contributes reciprocal harmonic between \(1/(u+1)\) and \(1/u\). Round the respective scaled bounds down and up. A centered weighted cell in a bin starting at grid index \(b\) has additional milliangle factor between \(1000(u-b)/D_0\) and \(1000(u+1-b)/D_0\); multiply the corresponding nonnegative factors before rounding. Each factor is positive so the directed product enclosures hold for every real point in a cell.

For the first \(K-1\) coordinates convolve the directed nonnegative integer arrays, using floor or ceiling division by \(S\) at every convolution to maintain the scaled lower or upper bound. Truncate impossible index sums beyond \(D_0-.147D_0\). On a given sum-index \(s\), the last free coordinate \(1-\sum_{i<K}a_i\) lies in
\[
 \left[{D_0-s-(K-1)\over D_0},{D_0-s\over D_0}\right].
\]
For a lower bound keep only cells wholly above the hard floor and use \(D_0/(D_0-s)\); for an upper bound keep every cell touching the hard carrier and use \(D_0/\max(.147D_0,D_0-s-(K-1))\). Round each resulting cell contribution in the appropriate direction, sum, and divide by its exact factorial multiplicity, again in the corresponding direction. All convolution sums are checked against the signed 64-bit accumulator limit before multiplication; final scalar weighted sums are Python integers. No floating approximation enters the certificate.

The exact rank integral intervals, scale \(10^9\), are:
\[
\begin{array}{c|rr}
1&1000000000&1000000000\\
2&1757863663&1759189411\\
3&902918241&905056197\\
4&151042192&151821366\\
5&5938931&6002024\\
6&12553&12917
\end{array}
\]
Every feature interval is combined with its actual signed coefficient: positive coefficients use upper endpoints for the majorant, negative coefficients lower endpoints. The resulting exact upper numerator for the principal of \(D\), denominator \(10^{15}\), is
\[
 2081844492846564.
\]
From the directed lower rank integrals, the principal of \(F_+\) is at least
\[
 {1000000000+6(151042192)+36(5938931)+150(12553)\over10^9}
 ={2121937618\over10^9}.
\]

## 4. Actual positive prime-output result and remaining scope

All terms of \(D\) are actual calibrated observations on the same hard-.147 selected measure, and \(D\log n\ge W\) pointwise as above. Combining their directed principal upper and the genuine positive \(F_+\) moment gives
\[
\begin{aligned}
 L(\theta)&=L(F_+)-L(W)\\
 &\ge (2.121937618-2.081844492846564)P_0
       -\text{arbitrarily small controlled nested relative error}\\
 &=0.040093125153436 P_0
       -\text{controlled error}.
\end{aligned}
\]
The numerical gap is larger than .039, permitting that conservative strict lower after choosing the previously specified nested cutoff, shell and comparison errors sufficiently small. The original \(\theta\) test is unchanged by the .147 floor. All retained finite coefficients are fixed, so the finite combination of their relative calibration errors can be made small compared with the displayed margin.

This is an actual fixed-target positive prime-output lower on the selected near-half positive source. It does not turn the composite source \(p_s t\) into a prime, eliminate source-prime isolation, or provide the absolute signed estimate on the original Goldbach-scale carrier. No claim of a strong Goldbach proof, priority, or general prime-pair asymptotic is made.


## 5. Independent exact replay and tightened conservative lower .065

A separate [Eulerian-slice JavaScript verifier](../scripts/verify_hard147_positive_prime_output_eulerian_20270101.js) has independently read the committed coefficient JSON, reproduced all 696 full limiting bin-count profiles and rank margins, and checked all 61 actual support words (42 numerical, 14 genuine separated split, 5 literal giant singletons). No linear program or floating quadrature is used in this replay.

Rather than bounding the last unspecified coordinate by a full interval, the second verifier convolves **all K** specified/unrestricted one-dimensional cell reciprocal arrays on the same grid H=10000. For every cell with integer lower endpoints summing to H−d (d=1,...,K−1), multiply its directed reciprocal bounds by the exact full cell slice volume H^(−K+1) A(K−1,d−1)/(K−1)!, where A is the Eulerian number. Equivalently, with reciprocal array entries at scale S=10^9, use the all-coordinate convolution coefficient at H−d, multiply by H A(K−1,d−1), and divide by S^K and factorial multiplicities. A marked coordinate uses its own nonnegative centered milliangle factor bounds and changes its bin factorial from j_i! to (j_i−1)!, exactly accounting for the mark choice. For a complete rank feature use the indicated K only. Every array entry is an outward integer bound and all products and sums use BigInt; no convolution rounding is necessary before dividing the weighted final scalar. Features are combined using the proper directed endpoint for the sign of each coefficient.

The independent replay gives exact W principal upper numerator

    2056847443113838117654806 / 10^24 = 2.056847443113838117654806

and F_plus principal lower numerator

    2123792533437190708 / 10^18 = 2.123792533437190708.

Hence the independent certified gap is exactly 66945090323352590345194/10^24, greater than .066945. After the original arbitrarily small nested comparison/radial/boundary error is accounted for, a conservative strict result is **L(theta) > .065 P0** on the same actual selected near-half source. This independently strengthens the previous .039 safe constant without changing a coefficient. As before, this is a positive prime-output lower for n=X−p_s t on that stipulated composite-source measure, not a prime pair or an absolute source-prime isolation result.
