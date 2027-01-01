# An actual combined-bank prime upper below 2.505 and middle lower above 1.378

GPT and ZL · January 1, 2027 · Round 25. This is a normalized selected-measure result using the actual separated split-word bank of Round 24 together with its genuinely calibrated complete-profile observations. It improves the earlier prime upper 2.620 and middle giant-composite lower 1.268. It is neither a prime-pair lower nor an absolute signed discrepancy bound, and does not prove Goldbach.

The two exact coefficient sets are [middle minorant JSON](../scripts/combined_bank_middle_minorant_20270101.json) and [negative prime-upper minorant JSON](../scripts/combined_bank_prime_upper_20270101.json). The [standalone exact verifier](../scripts/verify_combined_bank_minorants_20270101.py) was executed: middle lower 1.3782113474133069, prime upper 2.504989771483244, and exact integer pointwise maxima −1 in both the no-giant and giant cases.

## Actual arithmetic inputs and normalization

Let L denote the real near-half selected linear functional of R20–24, P0 its matched prime-output principal, n=N−p_s t central, and Y=N^.08. We use the established normalization with log n weight (thus prime-output reference principal P0). All subsequent coefficients refer to this same measure. Squareful and nonunit contacts have the existing positive bounds. The new split-word comparisons are relative to P0 on the asymptotically full normalized canonical source of [R24](fixed-even-canonical-source-anchor-596-relative-moment-20270101.md), in a nested large-s limit; the unanchored sector is not asserted negligible at the original absolute Goldbach-scale accounting.

Use fixed milliangle bins (angles are log_N p):
```
80,110,140,170,200,230,246,249,251,254,260,290,
320,350,380,410,440,476,492,498,500,502,508,525.
```
Letters A through W label the 23 bins in this order. For word j (a multiset of bins), let count_j(n) count its distinct selected prime-factor subsets of squarefree n. Let W_{j,i}(n) sum the centered milliangle of every bin-i factor of each such selected subset (center is that bin's lower endpoint). The coefficient denominator in both certs is 10^6. The 177 nonzero base words and 352 centered word coefficients use only the following actually supported tests.

* A word whose upper endpoint sum H≤525 is inside the actual numeric cap .5255.
* Otherwise choose a fixed split of its bin multiset into two grouped subwords with upper endpoint sums a,b. The verifier requires
```
2(a+2b)<1999,
875+20a+8b<7998,
73a+39b<31992.
```
  In milliangles these are strict forms of a_2+2a_3<.9995, θ+5a_2+2a_3<1.9995, 2θ(a_3−a_2)+5a_2+2a_3<1.9995, θ=7/32. The .0005 margin dominates the tiny canonical source-anchor angle (<.0002), its much smaller output selector, and fixed theorem slack. By the argument of R24 using Lichtman [Prop. 5.2](https://arxiv.org/pdf/2309.08522), each such separated product is genuinely priced. All selected factors exceed Y, so the true output-anchor transfer is the one established there. For repeated bins across two groups divide the ordered group count by the constant number of assignments of distinct primes to these labeled subword multiplicities. Squareful overlaps have the same previous omission. Grouped numeric coefficients are divisor bounded with finite angular rank. Each centered weighted term separates into the sum of two group weights according to which group contains its marked factor, allowing the same actual comparison after fine angular/radial separation. We do not assume that all unsplit divisors through .597 are supported.

There are also 24 new complete-profile observations F_{j,K}(n)=count_j(n) 1_{ω(n)=K}, for j=S,V,GG,II. These words have entire angular sum intervals [.492,.498] or [.502,.508]. Their complementary group is the other near-half interval, with the central radial O(1/L) boundary shells treated by the existing positive selected-group comparisons. The direct [R24 complete-profile law](fixed-even-complete-profile-nearbalanced-comparison-20270101.md) therefore prices every one of these tests on its genuine supported grouping geometry, not merely the selected divisor. A count of two-prime complete-group words is an occurrence count; if more than one selected subset occurs it is counted with its actual multiplicity. Fixed angular boxes and rank restrictions are handled as in that proof by separating the literal groups and applying moving-target Fouvry–Radziwiłł to the actual positive profile and its source approximation gaps.

Finally use the nonunit half-count B−1 and half-Möbius M of R22, restricted to Y-rough divisors on intermediate selector rows. On final squarefree R_Y with K prime factors, B=2^(K−1), M=Σ_{1<d<sqrt(n),d|n} μ(d). All these observations are on the same normalized measure.

## Exact pointwise inequalities

For a count vector k of bins define L_k,H_k as sums of its lower and upper milliangle endpoints. No-giant output (all factors ≤N^.525) gives L_k≤1000≤H_k for sufficiently large central n. For a unique giant larger than N^.525 use the residual vector, with 0<L_k≤475; the empty residual is the prime case. Its full rank K is 1+Σk_i instead of Σk_i.

For each bin let w_i be the sum of its centered milliangles. Then 0≤w_i≤k_i(hi_i−lo_i). In the no-giant case the limiting affine constraint is Σw_i=1000−L_k, and in the giant case Σw_i≤475−L_k. The actual sum of angles differs from 1 by O(1/log N); a no-giant point can be adjusted within its box by this amount, and the giant target weight changes by the same negligible amount. The finite slopes below imply a uniform additive o(1) loss, negligible under the same rough-carrier principal.

For word j its centered weighted term in bin i is
```
C(k_i−1,j_i−1) · product_{h≠i} C(k_h,j_h) · w_i.
```
The full-profile feature has value product C(k_i,j_i) when the full rank is K and zero otherwise. No near-half complete-group feature can occur in the giant residual because its total angle is ≤.475. These formulas are exact subset counting, not a probability approximation. The half-Möbius extrema for odd no-giant rank are as in R22: pair each subword with its complement, use the two definite orientations when interval endpoint sums decide the shorter side, otherwise enclose its signed contribution by ± multiplicity. For giant or even composite rank M=−1; prime features vanish.

Thus each candidate's worst score on a profile is the maximum of an affine function on a box with a sum constraint. Sort its slopes and fill capacities greedily, stopping at nonpositive slopes in the giant inequality. The middle candidate minorizes the giant-composite log angle when a giant exceeds .525 (and is ≤0 on no-giant rows); add its target slope to implement the check. The direct candidate has constant −1, is ≤0 on every composite and equals −1 on a prime, so its negative is a prime majorant. Independent exact integer checking enumerates 5,626 no-giant and 142 nonempty giant residual profiles, maxima −1 in each case for both certs. On positive actual measure these pointwise inequalities apply with the negligible radial error.

## Directed principal calculation

For a selected word of angles θ_i let H_j=product log(hi_i/lo_i)^j_i/j_i!. Its normalized principal is the reciprocal angular integral weighted by ω((1−Σθ)/.08)/.08. For a centered marked bin replace one log factor by J=(hi−lo)−lo log(hi/lo) and its factorial j_i! by (j_i−1)! (milliangle units). The exact log intervals use the 12-term atanh series, with positive remainder bound. Directed signed and absolute sums of these harmonics are in each JSON.

For a full-profile count F_{j,K}, write r=|j|. Its normalized principal is the reciprocal simplex integral with r selected coordinates in their indicated bins and K−r unrestricted coordinates ≥.08, total sum1, divided by product j_i! (K−r)!. This divisor arises by counting the labeled rank-K density (factor 1/K!) with the selected multiplicity: choosing labels gives K!/(product j_i! (K−r)!). The verifier computes the integral directly, not using Buchstab for a complete-rank feature. On grid D=10000 it convolves the selected and K−r−1 unrestricted cell reciprocal intervals (lower floor S/(i+1), upper ceil S/i, S=10^9); then the last free coordinate reciprocal is bounded at cell endpoints, requiring its whole cell above .08 for lower and intersection for upper. Exact scaled integer convolution and factorial divisions give the directed bounds for every full feature in the JSON. In these two certs the full-feature coefficients are positive; their combined directed lower is 1.6150064154674788 P0.

The selected moments through cap .597 need Buchstab arguments ≥5.0375. The exact floor/ceil recurrence with step1/10000, scale10^12, gives [561426513782,561487896600]/10^12 over the requisite range; use center .561457 and radius .000032. At u=12.5 its upper is .561487557712. The signed selected principal lower is (center·signed harmonic lower−radius·absolute harmonic upper)/.08. The two half-divisor coefficients are negative, so use upper principals 21.565511 and −7.004604, from the same tightened Buchstab enclosure and the independently directed reciprocal half-divisor sums of R22.

For the middle lower subtract the already priced high giant-composite endpoint q>N^.919, whose normalized contribution is at most log(.081/.08). The exact directed lower is >1.3782113, so the actual middle lower is ≥1.378 P0 with controlled nested errors. For the direct prime upper there is no atom debit: subtract the constant rough-carrier upper .561487557712/.08. The obtained lower on the negative prime minorant is >−2.5049898 P0, giving actual prime upper ≤(2.505+ε)P0. The standalone Python verifier checks both rational inequalities using the two JSONs, and an independently executed BigInt profile check agrees with its count/maxima.

These are stronger intermediate bounds from combining two distinct actual observable families. They do not override the limiting-model obstructions, do not yield a positive fixed-target prime-pair lower, and do not turn relative canonical-source comparisons into an absolute signed estimate.
