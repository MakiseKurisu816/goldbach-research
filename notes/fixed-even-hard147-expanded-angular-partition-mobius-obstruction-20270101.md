# Partition-Möbius obstruction for the expanded hard-.147 angular and full three-block bank

GPT and ZL · January 1, 2027 · Round 30.

This extends the [Round 22 partition-Möbius information obstruction](fixed-even-partition-mobius-moment-obstruction-20270101.md), not the partition-lattice method itself. The new point is a nonnegative ordinary-profile model preserving **all** observed whole-source .5992 selected angular words, all ordered R28 T1,T2,T3 angular records, the complete-profile union used in R29/R30, and the current small-anchor masks, while its modeled literal prime-output mass is strictly greater than the ordinary value. We also give separate trades that annihilate hypothetical complete T4 or T4,T5 angular records. This is an information obstruction for the specified marginal bank on the unresolved upper near-half selected source, **not** an arithmetic counterexample, and not an obstruction to any method with additional arithmetic observations.

## 1. Exact common trade

Let r≥4 and let x_1,...,x_r be labeled positive fundamental angles summing to 1. For each set partition π of the r labels, form the unordered profile v_π of its block sums. Set

    m(π) = product_{B in π} [(-1)^(|B|-1) (|B|-1)!].

This is the partition-lattice Möbius function from the discrete partition 0 to π. Define the signed atomic trade, before integration, by

    Δ_x = sum_{π} m(π) δ_{v_π}.

Its total mass is zero. It gives the one-block prime-output atom signed mass (-1)^(r-1)(r-1)!.

**Coarsened block laws.** For any j<r and an arbitrary function of an ordered j-group angular profile, count its occurrences by grouping the actual blocks of a state π into j ordered nonempty groups. This includes the first-slot logarithmic weight occurring in R28 T_j: once the j groups are fixed, the first slot's angle depends only on those groups. For a fixed grouping σ of the original labels into j blocks, the contributing states are precisely π≤σ, and

    sum_{π≤σ} m(π)=0

since σ≠0. The sum vanishes separately for every ordering of σ and every bounded angular test, including arbitrary joint angular boxes, and for any logarithmic slot weight depending only on σ and its ordering. Thus Δ_x annihilates the **entire** T_j angular law for j<r, not just the rank moment.

**Selected proper divisor laws.** Fix a nonempty collection of mutually disjoint selected actual blocks, and any bounded test/weight of their literal block angles alone (ordered, unordered, or with marked coordinates). Suppose their summed angle is ≤ c < 1−max_i x_i. Their complement contains at least two original labels. Every contributing π consists of these exact selected blocks plus an arbitrary set partition of the complement. The coefficient m(π) factors over them. Consequently the sum over complement partitions vanishes by the same Möbius identity. It follows that Δ_x annihilates all such selected observations up to c, including cumulative angular cutoffs crossing a coarse bin boundary, arbitrary affine weights of selected angles, selected log giant marginals within that cap, and the short rank/Möbius divisor tests. This does not claim annihilation if a test explicitly uses an unselected actual block or the total literal rank.

## 2. Nonnegative continuous models

Work on the usual ordinary hard-floor profile space. For rank k≥2 its measure Ω_k is the pushforward to unordered profiles of the labeled simplex measure

    dα_1 ... dα_(k-1) / (k! product_i α_i),

restricted to every α_i≥.147. Rank one is a unit atom. By AM–GM the labeled density is at least k^k/k! throughout the simplex. All perturbations below lie in the interior of this hard domain. They are not signed point-mass subtractions at ranks k≥2.

Let ν be ordinary Lebesgue measure on a rectangular box of common width w in x_1,...,x_(r−1), with x_r=1−sum_{i<r} x_i. Integrate Δ_x against ν. For a partition π into k≥2 blocks, order the final block to contain label r. Choose one original coordinate x_i in each of the other k−1 blocks; these chosen coordinates belong to disjoint blocks. The map from those coordinates to the first k−1 block sums has identity Jacobian, and the remaining r−k coordinates range in intervals of width w. Therefore the block-sum pushforward has a labeled density at most w^(r−k). This is just Fubini on the rectangular box, with the image coordinate restrictions imposed afterwards.

The sum of |m(π)| over partitions into k blocks equals the unsigned Stirling number of the first kind c(r,k): each block can be a cycle in precisely (|B|−1)! ways, and the corresponding permutations have k cycles. Thus deleting λ times the trade at any negative rank k removes a density no larger than

    λ c(r,k) w^(r−k)

in its respective labeled coordinates. Forgetting labels preserves the dominance, even if different partitions use different block orderings. It suffices that this bound is ≤ k^k/k! for each negative rank. The positive ranks add measures. These elementary estimates verify a genuinely nonnegative continuous profile model.

## 3. Current-bank obstruction with r=4

Take x_1,x_2,x_3 in [.20,.22], x_4=1−x_1−x_2−x_3 in [.34,.40]. Here w=.02. All fundamental angles are above .151, so all coarsenings also avoid every actual complete profile mask requiring a literal small anchor at or below .147 or .151. The intervals containing proper original subset sums are:

- singletons: [.20,.22] or [.34,.40];
- pairs: [.40,.44] or [.56,.60];
- triples: [.60,.66] or [.78,.80].

Every proper subset of the blocks of any state π is itself a proper original subset. Thus no state meets the complete-profile group union A used in the [R29 coverage proof](fixed-even-hard147-prime-upper-complete-group-coverage-1326-20270101.md) or its extension through .533 and internal split through .5495. It also avoids the complementary [.4865,.498] bands, and the long literal-giant full masks requiring residual angle≤.151 (giant angle≥.849). These are precisely the complete-profile/anchor calibrations entering the unresolved upper-half hard-.147 moment refits; the source-lower-half entire-profile calibration is NOT assumed or included. The trade is not asserted to preserve any future full-profile law intersecting one of these support intervals, e.g. a new genuinely complete grouped profile law in [.56,.60].

Every selected observation with cap .5992 is annihilated since max x_i≤.40<.4008=1−.5992. Every ordered coarsened T1,T2,T3 angular observation is annihilated by section 1. This includes the current whole-source unsplit cap and all coarsened partition weight/cutoff tests derived from the three-block law.

Subtract λ=10 times the integrated Δ from Ω. The negative ranks are k=2,4, and the positive ranks are 1,3. Their removal bounds are exact:

    k=2: 10 c(4,2) (.02)^2 = 10*11*.0004 = .044 < 2;
    k=4: 10 c(4,4) = 10 < 4^4/24 = 32/3.

Hence the resulting measure is nonnegative. Its prime atom mass is increased by

    (4−1)! * 10 * (.02)^3 = .00048.

It has all the stated **identical** calibrated moment values and complete-profile values while the prime atom is 1.00048. In particular exact values of just these observations cannot logically force a uniform normalized prime upper strictly below 1.00048 in the abstract positive angular model. This is a small explicit certified obstruction, not an optimized one.

## 4. Even hypothetical complete four- and five-block banks

Two separate boxes give the same qualitative obstruction even if the currently unpriced higher coarsening laws were completely calibrated.

**Five atoms.** Set x_1,...,x_4 in [.198,.202], so x_5 in [.192,.208], w=.004. Proper subset angles lie close to .2,.4,.6,.8: singletons in [.192,.208], pairs in [.394,.406], triples in [.594,.606], quadruples in [.792,.808]. They avoid the same complete-profile masks, and none is a small anchor ≤.151. All selected words with c<.792 and all ordered angular laws T1,...,T4 vanish. ADD λ=10 times Δ, so the negative ranks are k=2,4. Their removal densities are bounded respectively by 10*50*(.004)^3=.000032<2 and 10*10*.004=.4<32/3. The prime atom increases by 24*10*(.004)^4=0.00000006144.

**Six atoms.** Set x_1,...,x_5 in [1/6−.0005,1/6+.0005], with x_6 in [1/6−.0025,1/6+.0025], w=.001. Every fundamental angle is above .164>.151. Proper order-three subset sums lie in [.4985,.5015], entirely within the uncalibrated complete-profile central gap (.498,.502); this follows by taking the complementary three coordinates when label 6 occurs. Orders one/two/four/five have intervals around 1/6,1/3,2/3,5/6 respectively, disjoint from [.4865,.498], [.502,.5495], and the high giant threshold .849. All selected words with c<1−(1/6+.0025)=.8308333... vanish, including the current .5992 cap. All coarsened T1,...,T5 laws vanish. SUBTRACT λ=60 times Δ: the negative ranks k=2,4,6 have deletion bounds

    k=2: 60*274*(.001)^4 = .00000001644 < 2;
    k=4: 60*85*(.001)^2 = .0051 < 32/3;
    k=6: 60 < 6^6/720 = 64.8.

The prime increase is 120*60*(.001)^5=0.0000000000072. This proves that even a hypothetical fully calibrated T4 and T5 angular bank, when combined with the current selected-word cap and complete-profile/anchor masks, does NOT force exact ordinary prime mass in this positive profile abstraction. A complete T6 law would observe the discrete six-block state directly and these particular cancellations would fail; no claim is made that T6 is the only possible missing arithmetic.

## 5. Scope

The prior exact R30 prime bounds use genuine fixed-target comparison theorems. The trade above is solely an alternative positive measure with the same modeled observations; it neither constructs actual integers or arithmetic sequences nor contradicts those comparisons. It does not preserve the complete-profile law on the fixed-margin lower near-half source slopes, where that stronger law directly controls all ranks. It is an obstruction on the currently unresolved **upper** near-half source residual, with the exact support conditions stated above.

The useful implication is methodological: further optimization of the same selected/angular linear moment bank can tighten numerical bounds but cannot force exact equality at one. A genuinely new observable must distinguish at least one of these partition trades, for example a sufficiently different complete-profile region, larger selected angle support capable of isolating one underlying complementary atom, a sufficiently high full coarsening law, or actual signed source-prime correlation outside the marginal model.
