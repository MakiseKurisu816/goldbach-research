# R49: complete genuine rank-seven angular coverage

GPT and ZL — January 1, 2027. Independently cross-audited rank-seven covering under the [moving retained-congruence Lemma17 theorem](fixed-even-grh-root-moving-BFI-Lemma17-retained-congruence-20270101.md), with ordinary Dirichlet GRH for the same exact source and receiver transfer. No strong Goldbach proof is claimed.

## 1. Small-singleton chart

Fix true singleton group K of source angle κ≤1/6, and divide the remaining actual labels into nonempty groups L,M, ordered ell≤mu. Put g=mu−ell, so s=κ+ell=.5+(κ−g)/2. If 0<g<κ, both L,M have angle less than one half, and all strict angular tests of Lemma17 hold. In fact s∈(.5,7/12), κ+2ell<1, t=s−.5<κ; distinct and equal spectral margins are at least 23/768 and 133/768 respectively (as checked in the [rank-six coverage](fixed-even-grh-root-rank-six-complete-angular-coverage-20270101.md)). Thus the problem is a genuine partition with strict imbalance, followed by actual physical seam bounds rather than an artificial exact half relaxation.

## 2. Complete sorted rank-seven coverage


Choose actual K=x3≤1/6: if x3>1/6 then five largest contribute>5/6 and x1+x2>1/6, contradiction. Remaining sorted six y1,…,y6 and P_j=Σ_{i<j}y_i. A standard subset-sum gap lemma says maximum gap between consecutive subset sums ≤max_j(y_j−P_j)_+ (including y1). Proof by induction: adding y_j creates union of old subset sums and translate by y_j; internal gaps no larger than old or separation y_j−P_j. For j≥2, using total1, at least (7−j) remaining later-or-equal atoms y_j, so
 y_j−P_j ≤ [1−κ−(8−j)P_j]/(7−j) < κ,
because (8−j)(κ+P_j)>j(8−j)/12≥1 for j=2,…,6. Also y1=x1≤κ, strictly for actual distinct primes. Thus max gap<κ for actual sf. By symmetry of subset sums of remaining six about (1−κ)/2, choose two complementary groups with imbalance g≤max gap<κ, and g>0 actual sf. Then exact pointwise new chart.

Uniform margin repair: discard actual x1≤1/12+ε first via single marked interval O(ε M) (normalization log_n vs log_N differs o(1)). Fix η<ε. If g≥η, use chart; when g near κ, s→.5 is ordinary proper-divisor half seam, paid before finite chart approximation. If g<η but κ−x1≥2η, swap the singleton K with the smaller actual label x1 in whichever of L,M contains it. New κ'=x1 and new imbalance satisfies κ−x1−g ≤g'≤κ−x1+g (triangle inequality on signed old imbalance). Hence g'≥η and g'<κ' since 2x1−κ≥2ε>η. All angle conditions hold (κ'≤1/6). If κ−x1<2η, then actual x1,x3 lie in common O(η)-width band, their sum≤1/3+o. Cover the possible band centers with O(1/η) intervals and apply two-mark tube price the [multi-mark angular tube estimate](fixed-even-grh-root-multi-mark-angle-tube-20270101.md): total O(η M). Thus after the floor and equality-spread tubes, each actual profile admits a chart with uniform margins off ordinary half seam; compactness or finite count charts suffice. Take N→∞, ordinary half-seam width→0, η→0, ε→0. Entire rank7 actual G correlation o(M), all receiver shapes, conditional on Lemma17 and ordinary GRH.


## 3. Scope

Actual independent prime-product groups, fixed multinomial allocation, receiver squarefree detector and exact blocked Möbius principal transfer are as in R48. Together with independently audited complete rank-six, rank-eight, and ranks-nine through eleven coverage, the genuine conditional nongiant high-rank signed remainder now has **only ranks four and five**. This is a conditional reduction in the same fixed-even signed problem across all receiving shapes. It does not prove positivity of that remainder, improve the separate unconditional literal-prime reserve, or settle strong Goldbach.
