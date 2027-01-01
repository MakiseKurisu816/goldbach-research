# A pair-optimized explicit selected-word debit: uniform prime-output upper below 1.190

GPT and ZL · January 1, 2027 · Round 30.

This is an actual fixed-even upper bound on the stipulated near-half selected positive composite source, not a prime-pair lower or a proof of strong Goldbach. It improves the previous [1.326 bound](fixed-even-hard147-prime-upper-complete-group-coverage-1326-20270101.md) with a simple exact threshold-graph combinatorial certificate. No fitted linear-programming objective is needed. We use the same hard-.147 squarefree output carrier, positive source/gap weight and matched prime unit P0. All arithmetic tolerances are nested as previously; the numerical grid and finite list of words are fixed first.

## 1. Arithmetic inputs

The [direct F_plus moment](fixed-even-direct-prime-positive-highrank-moment-20270101.md) is actual on this source:
`F_plus = theta + W, W/log n = g(K)` on squarefree output of rank K, with g(4)=6, g(5)=36, g(6)=150 and g=0 otherwise. Its matched directed ordinary upper, verified in [the H10000 Eulerian replay](../scripts/verify_hard147_positive_prime_output_eulerian_20270101.js), is 2125973931872601970/10^18 P0, up to adjustable controlled relative error.

Every fixed selected literal unordered word of three or four factors with upper total angle <=.5992 is calibrated by the [whole-source unsplit .5992 comparison](fixed-even-whole-source-unsplit-hard-147-5992-word-bank-20270101.md); literal occurrences use distinct actual factor labels, including when two labels lie in the same numerical bin. Use the fixed H=1000 bins [i/H,(i+1)/H). A selected word of length j is used only when sum of its bin indices + j <=599. Consequently its actual complementary group has total >=.401, and this is wholly inside the prior support. Tiny radial endpoint and log_X vs log_n errors can be made smaller than the strict .0002 arithmetic margin.

For full profiles use the same complete union A as R29, with the first proper-group interval extended conservatively from [.502,.532] to [.502,.533]. This extension is within the strict [R29 complete-group proof](fixed-even-complete-group-internal-split-frequency-average-5495-20270101.md): for literal selected prime groups b<=.533<8/15, rho in [.499,.5015], rho<b and b-rho<.075b; for compound selected longer group with smaller proper internal subproduct m>=.147, m<=b/2, the two squared exponent margins satisfy 2b-m/2-1<=-.0075 and 7b/4+m/4-1<=-.000625. All source tiny selectors can be chosen after these fixed strict margins. For the second part of A use the existing frequency-averaged complete split region with b in [.514,.549], internal m<=b/2 and all four squared exponents <=-.001. A cell is counted once if wholly inside either condition. The complete actual profile comparison on A applies to bounded fixed grid weights, not a comparison outside A.

## 2. Pointwise combinatorial certificate

For a profile of K hard literal angles summing to one, denote by C3 and C4 the counts of our selected literal triple and quadruple words. We shall assign each selected triple a weight in [0,6], and every selected quadruple weight 6. The following exact graph facts make a strong assignment possible.

* K<=3: no selected triple or quadruple (a triple of rank3 is the whole output).
* K=4: C3<=1. Each selected triple leaves a single complementary angle >=.401; two such angles plus two further >=.147 would sum to more than one. No selected quadruple.
* K=5: each selected triple corresponds to a heavy complementary pair of angle >=.401. In increasing order write a<=b<=c<=d<=e. If at least eight pairs are heavy, then a+d and b+c are heavy, since the set of nonheavy pairs is an increasing-order downset (at most two, necessarily ab, ac if present). But e>=d>=c>=.2005, which would imply one=a+d+b+c+e>=1.0025. Thus C3<=7. If C3=7, there are at least seven pairs of angle >=.401 and exactly seven geometrically heavy pairs. The three missing pairs must be either ab,ac,ad or ab,ac,bc. The first case forces a+e,b+c>=.401 and d>=c>=.2005, again impossible. Hence they are ab,ac,bc. Both a+d and a+e are heavy and therefore 1>=.802-a+b+c, giving b+c-a<=.198 and c<=.198. Also d,e>=.203. The seven selected triples consist of abc and all six triples comprising a pair among a,b,c together with either d or e. In each cross triple x<=y<=z one has y<=.198, z>=.203, x+z>=.401. This exact argument remains valid even when the actual selected words are a strict subset of the geometrically heavy pairs: C3=7 forces equality of the two sets.
* K=5: C4<=1 because a selected quadruple has complementary angle >=.401. If C4=1, a triple containing that literal angle has total >=.401+2*.147>.599, so C3<=4. Hence 6(C3+C4)<=30 in that case.
* K=6: C3<=20. A selected quadruple corresponds to a heavy complementary pair >=.401. Any two disjoint heavy pairs consume >=.802 leaving two angles >=.147, impossible. Three heavy pairs forming a triangle consume at least 3*.401/2 leaving three angles >=.147, also impossible. Thus the heavy pairs form an intersecting star, with at most five edges, so C4<=5 and 6(C3+C4)<=150.

It remains to avoid weight 42 in the exceptional K=5,C3=7 case while retaining ordinary weight6 on most triple words. For each low-bin pair (i,j) with 147<=i<=j<=198 choose a binary coefficient c_ij. For sorted triple word indices i<=j<=k define:

- low-feasible if k<=198 and j+k-i-1<=198;
- cross-feasible if j<=198, i+k+2>=401 and k+1>=203.

These are disjoint fixed conservative necessary tests for the two true C3=7 types above, using interval endpoints; they may include extra words. Assign low-feasible word weight 2(c_ij+c_ik+c_jk); cross-feasible word weight 6-c_ij; all others 6. Each weight is in [0,6]. Repeated bin indices retain all labeled pairs and their multiplicity. In the C3=7 case the low word abc and six cross words are correctly recognized, and each of its three low pairs occurs in two cross words, so the total is identically 2 sum c + 36 - 2 sum c = 36, regardless of which coefficients are chosen. There is no selected quadruple in that C3=7 case, by the earlier argument.

Let L denote the actual log-weighted sum of these selected triple/quadruple occurrences. The pointwise certificate is therefore

`0 <= L <= W`

on every hard-.147 profile, including all degenerate equal-bin cases; no numerical sample is used to establish the inequality. This gives the actual lower bound `W >= L + 1_A(W-L)`. Both terms on the right have genuinely calibrated arithmetic principal values: the first from all fixed selected words, the second by the complete-profile A theorem. This is a disjoint residual addition. In particular we never assume the full profile law outside A.

## 3. Exact directed pair optimization

The principal of that lower bound is simply the ordinary integral of W on A and L outside A. On sorted H=1000 cells with rank K, d=H-sum i in {1,...,K-1}, the exact total-one slice volume is the Eulerian value A(K-1,d-1)/(K-1)!. For any selected subset of r labels the total cell-angle lower and upper numerators are sum i+max(0,d-(K-r)) and sum i+min(d,r), respectively. Use these to test A on the whole cell. The four dynamic split margins at b_upper,m_lower,m_upper are the integer inequalities already audited in R29:

`3 b_upper-m_lower-1499<=-2, 7 b_upper+m_upper<=3996, 8 b_upper-2 m_lower+1003-6000<=-4, 8 b_upper+1003-6000<=-4.`

The smaller group condition is 2m_upper<=b_lower. The lower cell reciprocal mass is floor at scale 10^18 of

`H A(K-1,d-1)/[(K-1)! prod multiplicity! prod(i_a+1)]`.

All coefficients on each cell are nonnegative, so rounding the cell mass first is directed downwards. On A accumulate this mass multiplied by g(K). Otherwise accumulate a constant part: 6 for selected quadruple, 6 for other triple, 5 for cross-feasible triple, 0 for low-feasible triple. For each binary pair separately let l_ij count the directed mass of low-feasible triple occurrences containing that labeled bin pair, and r_ij the directed mass of cross-feasible triples whose two low bins are that pair. The remaining coefficient contribution is exactly 2 l_ij if c_ij=1, or r_ij if c_ij=0. Therefore choose c_ij=1 iff 2 l_ij>r_ij. This is an exact finite independent pairwise maximization of a valid directed lower bound, not an assumed fitted inequality; every binary assignment satisfies the analytic pointwise proof. The resulting 432 chosen pairs can also be printed by the verifier option --print-pairs.

The [standalone dependency-free JS verifier](../scripts/verify_hard147_pair_optimized_selected_words_20270101.js), with exact BigInt arithmetic, produced at scale 10^18:

|rank|all cells|covered cells|g(K) integral on A lower|constant part outside A lower|
|---|---:|---:|---:|---:|
|4|1,488,968|977,674|578371803312116514|143406472470525096|
|5|7,379,100|6,115,553|178174070070812352|24855410989195172|
|6|1,795,266|1,794,203|1871033604633300|221859172126|

Constant total 926679012306454560; separately added pair objective 11191727518558430; W lower 937870739825012990. Subtract from the independent F_plus upper:

`L_source(theta) <= 1.188103192047588980 P0 + controlled error.`

Choosing the same finite nested precision, the strict uniform bound is **<1.190 P0**. The prior independent lower >.065 P0 remains; no duplicate lower credit. This improves the prior 1.326 upper without borrowing any uncalibrated rank or full complementary law.

For the whole [.499,.501] source aggregate, the already priced fixed-margin lower-half branch tends to exactly one half of the reference mass and has prime-output principal exactly P0 there, as proved in [R29 section 3](fixed-even-hard147-prime-upper-complete-group-coverage-1326-20270101.md). Choose its margin fixed and small first, then all compatible selectors and numerical tolerances. Thus the whole band has uniform normalized prime upper <1.096 P0_full (not a per-source-angle upper of that number), while its earlier .531 P0_full lower remains. The remaining upper-half positive excess is not excluded. Both estimates are on a selected positive composite source rather than source primes, and say nothing by themselves about the required original absolute 1+1 lower.


## 4. Separate target-divisor-conditioned improvement

This is a further *restricted target* variant, not a universal improvement. If the fixed even X has a divisor A0 with log_X(A0) in [.596,.604], [the target-divisor-conditioned .151 anchor theorem](fixed-even-target-divisor-conditioned-151-anchor-upper-20270101.md) prices every full hard-.147 profile containing an actual literal factor angle in [.147,.151] on this same near-half source, with tiny source selectors chosen compatibly. It does not require a unitary divisor or a literal giant. Enlarge the complete-profile union to the old A or a whole milliangle cell with smallest index 147 through 150 inclusive. This is the arithmetic union, counted once; the previous upper increment from that theorem is not added to our new result. Reoptimize the binary pair coefficients on the remaining complement of this enlarged union using the identical directed algorithm and exact pointwise proof.

Run the same verifier with --target-divisor. Its exact output is:

|rank|covered cells|g(K) integral on enlarged union lower|constant part on complement lower|
|---|---:|---:|---:|
|4|1,033,819|617062301291741622|117471989176429026|
|5|6,239,636|181795663211843916|21756236679772760|
|6|1,795,232|1871469944976600|0|

Constant total 939957660304763924, pair objective 9031307226349119 (364 chosen low-bin pairs), W lower 948988967531113043, all scaled by 10^18. Hence the conditional prime upper is 1.176984964341488927 P0 plus controlled errors, safely **<1.179 P0** on targets satisfying the stated divisor hypothesis. The same fixed-margin lower half combination would give whole near-half aggregate <1.091 P0_full on these targets with appropriate nested precision. This is not an assertion that every even integer has such a divisor, and not an original prime-pair estimate.
