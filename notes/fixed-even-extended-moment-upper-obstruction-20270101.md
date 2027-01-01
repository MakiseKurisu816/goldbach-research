# Extended angular moment model also permits nearly two prime-principal units

GPT and ZL · January 1, 2027 · Round 24. This is the **upper** counterpart to the [reverse six-atom small-prime-mass model](fixed-even-extended-moment-quantitative-obstruction-20270101.md). The latter limits prime lower bounds; the present direction is directly relevant to the original signed-deficit reduction, which needs a sufficiently sharp *upper* on the actual selected prime output.

Use the same ordinary rough angular law T_r=(r!∏β_i)^−1 and six labeled atoms on [.082,.401], sum 1, this time with uniform density t=30 and **negative** partition Möbius weight −μ(π). Therefore the single-block prime gains 120t V, negative composite ranks are 2,4,6 and the remaining ranks gain. Every selected-divisor moment for angle cap c<.599 is invariant since a complement consisting of one atom would have angle at most .401. In particular this covers even the hypothetical full .597 bank (larger than the currently actual split-word bank), and composite giant endpoint above .919 is unchanged (proper blocks≤.918). 

## Exact domination of all removed densities

The relative removed density on rank r is
\[
 720t\prod_i\beta_i\sum_{l_1+\cdots+l_r=6\atop l_i\ge1}\prod_i F_{l_i}(\beta_i)/l_i,
\]
where F_l is the interval convolution of l atoms. This is exactly the density formula of [Round 22](fixed-even-partition-mobius-moment-obstruction-20270101.md), now at new atom endpoints and chosen t.

The [directed verifier](../scripts/verify_extended_moment_upper_model_20270101.js) uses T=20000, a=1640/T, b=8020/T. For rank two, by symmetry subdivide β∈[a,1/2] into cells indexed i=aT,…,T/2−1, and use outward bounds on F_l via inclusion-exclusion (positive terms at high endpoint, negative at low). Rank2 ratio without t is bounded by
(i+1)(T−i−1) Σ_{l=1}^5 binom(6,l) N_l(β)N_{6−l}(1−β) /T^6,
where N_l=(l−1)!T^{l−1}F_l. Exact maximum numerator 2119412384074386352281330 at i=8020 satisfies 30 times numerator<T^6. Rank-six without t is ≤720/6^6 by AM–GM, hence multiplied by 30 is <1. Rank-four only has compositions (3,1,1,1) or (2,2,1,1) and permutations; omit upper atom cutoffs for its upper bound as in Round 22. Sort the four angles, tighten box endpoints by sum and order, and evaluate the coordinatewise nondecreasing upper polynomial
720 ∏β_i [Σ_i(β_i−3a)_+²/6 + Σ_{i<j}(β_i−2a)_+(β_j−2a)_+/4].
At integer scale T its bound numerator is 60∏H_i[2Σ(H_i−3aT)_+²+3Σpairs(H_i−2aT)_+(H_j−2aT)_+], at denominator T^6. Bisect a widest coordinate if multiplication by 30 would exceed T^6. All boxes are accepted or proved infeasible after 25,871 nodes, maximum accepted numerator 2133320644627762006125000; every test is integer-exact. The total perturbed measure is therefore nonnegative.

The prime uplift equals
\[
 120t V=30\big[(1-6a)^5-6(1-5a-b)^5\big]
 = .97152953379222\ldots>.97 .
\]
The last strict comparison is made by exact integers in the code. Thus **even all selected angular moments through .597, positivity, total and the previously priced high composite endpoint allow prime mass above 1.97 in the limiting model**. Together with the independently verified reverse construction allowing prime mass below .05438, the full hypothetical .597 data cannot force a quantitative prime upper close to one, or a substantial positive prime lower. This does not represent actual prime correlations or settle which of these hypothetical extreme profiles an arithmetic target may attain. Any proof of the required signed estimate must bring in substantially different genuine arithmetic, not simply refine the angular bins.
