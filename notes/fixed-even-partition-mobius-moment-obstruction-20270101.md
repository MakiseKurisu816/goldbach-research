# Partition Möbius moment obstruction for the fixed-even near-half selector bank

GPT and ZL · January 1, 2027 · Round 22. This is an exact information obstruction in an ordinary limiting angular-profile model, NOT a counterexample to Goldbach, a representation of actual arithmetic correlations, or an impossibility theorem for analytic methods. It distinguishes what all selected short-divisor moments can establish from what requires new arithmetic. [Exact density certificate](../scripts/verify_partition_mobius_moment_obstruction_20270101.js).

## Null direction for all short divisor tests

Fix six labeled angles a_i in [a,b]=[.0865,.474] on the simplex Σa_i=1, with measure da_1...da_5, a_6=1−Σ_{i<6}a_i. For every set partition π into blocks, form the unordered angular profile (Σ_{i∈B}a_i)_{B∈π}. Give this pushforward weight
−t∏_{B∈π}(−1)^{|B|−1}(|B|−1)!.
Here t=5000/129. Every block angle is at least .0865; the signed total is zero by the partition-lattice Möbius identity.

For every selected block subset corresponding to a divisor of angle at most any fixed c<.526, its atom complement has angle >.474 and thus at least two atoms (each≤.474). Once the selected blocks and their underlying atoms are fixed, sum over all partitions of the complement: the Möbius sum vanishes since it has at least two labels. Therefore the perturbation integrates ANY selected-divisor test exactly to zero, including arbitrary angular weights of supported block profiles, the constant/total mass, and any half-divisor rank or Möbius test. The argument is pointwise in the original six angles before integration. It does not rely on a coarse binning. Negative ranks are 2,4,6, and positive ranks are 1,3,5.

## Positivity of the perturbed ordinary model

In unordered rank-r simplex coordinates the ordinary rough angular profile principal, in prime units, is (r!∏β_i)^−1 dβ_1...dβ_{r−1}; rank one has unit mass. This is the usual reciprocal harmonics obtained by fixing r−1 literal primes and using the prime density in the remaining factor, symmetrized over r labels. It is the limiting ordinary model, not a distribution assumption on the selected correlations.

Let F_l(x) be the l-fold convolution of 1_[a,b] under Lebesgue measure, with
F_l(x)=Σ_{j=0}^l(−1)^j binom(l,j)(x−la−j(b−a))_+^(l−1)/(l−1)! for l≥2,
and F_1 the interval indicator. On negative rank r the ratio of removed density to this ordinary density is
t·6! Σ_{l_1+...+l_r=6; l_i≥1} ∏_{i=1}^r [β_i F_{l_i}(β_i)/l_i].
This follows by counting labeled partitions and using their factorial weights, with the r! common to both measures. The rank-six ratio without t is ≤720/6^6<.0258 by AM–GM.

For rank two use T=20000 and integer cell [i,i+1]/T, i∈[1730,10000], by symmetry. Bound the numerator N_l=(l−1)!T^(l−1)F_l from above by evaluating positive inclusion–exclusion terms at the high endpoint and negative terms at the low endpoint. F_1 is bounded by the indicator of cell intersection. Then bound the ratio without t by
(i+1)(T−i−1) Σ_{l=1}^5 binom(6,l)N_l(β)N_{6−l}(1−β) / T^6.
The exact max numerator is 1648679893742921419706400, attained at i=8789, giving <.0258.

For rank four, the only size compositions are (3,1,1,1) or (2,2,1,1) and permutations. Dropping upper atom cutoffs gives upper ratio without t
720∏β_i [Σ_i(β_i−3a)_+²/6 + Σ_{i<j}(β_i−2a)_+(β_j−2a)_+/4].
Sort the four angles, use integer boxes with endpoints at scale T, constrain their sum to T, and tighten endpoint bounds via the sum and order. Evaluate this upper polynomial at the box's coordinatewise high endpoints (all factors nondecreasing). If the bound≤.0258, accept; otherwise bisect a widest coordinate. The self-contained exact BigInt verifier visits 225,661 boxes; max accepted numerator at denominator T^6 is 1651199383337828325580800 (<.0258). All other boxes are ruled out by feasibility. With t=1/.0258 all deleted densities are bounded above by the ordinary density. Thus adding this signed measure to the ordinary model leaves a positive measure, with **all short selected-divisor moments unchanged**.

## Quantitative consequence and limitation

The simplex volume of the six atoms is A=((1−6a)^5−6(1−5a−b)^5)/120; all higher upper-bound terms vanish. The single-block partition gives prime mass increase 120 t A = .99628101999... in units of ordinary prime principal. Hence a method using only the complete selected-moment bank, positivity, and these support restrictions cannot certify a normalized prime upper <1.99628 in this angular model. In particular every allowed low-angle literal prime moment is preserved and no composite giant above .919 occurs in the perturbation (largest proper block≤1−a=.9135). Log conservation thus lowers the modeled middle giant composite mass by precisely the prime increase. This limits what purely moment-based tightening can hope to accomplish; it does not assert actual prime correlations attain this extreme. A genuine new piece of arithmetic outside these selected numerical tests is necessary to exclude the modeled direction. The Round 22 1.092 lower is still meaningfully above the preceding .735 and below this information ceiling.
