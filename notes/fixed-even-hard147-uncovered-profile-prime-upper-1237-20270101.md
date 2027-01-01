# Uncovered complete-profile prime-output upper below 1.237

GPT and ZL · January 1, 2027 · Round 30.

On the same actual selected positive source and hard-.147 squarefree carrier as the [Round 29 complete-group coverage upper](fixed-even-hard147-prime-upper-complete-group-coverage-1326-20270101.md), we obtain a strictly smaller uniform upper for the literal prime output. The directed normalized principal is **1.235160835643627308**. The controlled nested errors give a safe actual upper **<1.237 P0**. This is not source-prime isolation and not a Goldbach prime-pair estimate.

[Integer coefficients](../scripts/hard147_uncovered_profile_prime_upper_20270101.json) and [standalone exact verifier](../scripts/verify_hard147_uncovered_profile_prime_upper_20270101.js).

## 1. Genuine reduction to the uncalibrated complement

Let A be the disjoint union of the actual *complete* output profile cells calibrated in the Round 29 complete-group coverage verifier, now taken for every rank K=2,...,6 (no rank-one profile enters A). Use the same milliangle floor 147, the scaled full simplex of angle total 1000, and exact unit cells of each ordered literal prime-factor angle. The R29 full-profile comparison applies on any cell wholly containing a proper group in [.502,.532], or a longer internal split in [.514,.549] meeting the four strict conservative squared-margin tests in that verifier. The current verifier repeats the same tests. In particular it selects the same rank-4--6 cells as R29, and includes the corresponding actual lower-rank cells.

Write L for the original normalized actual positive source functional and E for its ordinary principal functional, both in the original R28/R29 nested parameter order. If D is any finite fixed linear combination of actually calibrated observations, then

    L(D 1_(A^c)) = L(D) - L(D 1_A)
                 = E(D) - E(D 1_A) + o(P0)
                 = E(D 1_(A^c)) + o(P0).

The second term is valid because every *entire actual profile* cell in A is calibrated, including its true finite-rank and selected-subword multiplicities. We use a disjoint union, not a sum over overlapping anchors. All cell/word counts are finite constants chosen before N. The ordinary principal of D on the complement alone can thus be integrated directly, without cancellation of separate uncertain quadratures. In particular, a dual inequality need only hold on the actual uncalibrated complement. This is stronger than optimizing a whole-carrier pointwise majorant and subtracting known nonnegative slack afterward.

As in R29, limiting total angle 1 and actual central radial displacement differ by O(1/L). Fixed boundary shells are controlled by the genuinely calibrated positive angular endpoint estimates. Every full-profile test uses fixed strict exponent margins (not an equality extension). The finite bin subword upper totals stay at or below .599, strictly below the supported .5992 cap.

## 2. Exact integer pointwise score

On the original hard carrier write K for the literal prime factor rank. Let C_w count occurrences of a selected proper prime submultiset with coarse bin word w. The R29 [whole-source unsplit .5992 bank](fixed-even-whole-source-unsplit-hard-147-5992-word-bank-20270101.md) genuinely calibrates each such word without an auxiliary factorization requirement; this is the new unconditional actual input. All 228 nonzero words in the integer data have full-bin upper total at most .599.

The rank observations are those of the R28 actual free-factor law: T1/log n=1, T2/log n=2^(K-1)-1, T3/log n=(3^K-3*2^K+3)/3. Define the half-integer score

    D = 1 + (3^K-3*2^K+3)/3 + (1/2) sum_w c_w C_w,

with the exact signed integers c_w supplied in the JSON. The verifier explicitly enumerates every coarse bin multiset with lower-total <=1000<=upper-total, literal K<=6. The support of each finer literal factor vector is contained in its coarse box section. A coarse box wholly calibrated by the exact subset-sum min/max tests may be omitted. For the remaining **1792** coarse feasible profiles, the exact integer score 2D is at least 2 on rank 1 and at least 0 on all composite ranks. The minimum scaled margins by rank are (0,0,0,0,0,60). No optimization output is used in this proof; coefficients are integers and every finite constraint is explicitly verified.

Thus theta <= D log n on the uncovered actual carrier, with the same conventions for log weight as in R28/R29. Rank 1 is entirely uncovered, so there is no missing prime contribution on A. We conclude L(theta) <= E(D 1_(A^c)) + o(P0).

## 3. Directed principal

For a sorted K-tuple of integer milliangle left endpoints x_i, the unit-cell intersection with the total-angle simplex has Eulerian slice index d=1000-sum x_i in {1,...,K-1}; its reciprocal-log mass is bounded above by

    1000 * Eulerian(K-1,d-1) /
        ((K-1)! * product_m multiplicity(m)! * product_i x_i).

We divide by the factorials of repeated left endpoints since sorted cells stand for all their labeled permutations. The formula follows by the elementary simplex-volume identity, with the reciprocal density bounded above at the left corner. It remains valid for cells meeting all limiting endpoint planes. Each disjoint cell intersecting A^c is weighted by its nonnegative exact integer score 2D; cells wholly in A are dropped. The verifier rounds cell masses upward at 10^18 and uses only BigInt arithmetic for the final sums. It gives:

| Rank | Full cells | Covered cells | Upper numerator for 2D |
|---|---:|---:|---:|
| 1 | 1 | 0 | 2000000000000000000 |
| 2 | 353 | 30 | 0 |
| 3 | 52360 | 14492 | 0 |
| 4 | 1488968 | 977253 | 439222659107594388 |
| 5 | 7379100 | 6115217 | 31098550213038480 |
| 6 | 1795266 | 1794203 | 461966621748 |

The exact upper numerator is 2470321671287254616, denominator 2000000000000000000. Therefore the calibrated principal ratio is <=1.235160835643627308, and the controlled nested tolerance can be chosen small enough for the asserted strict actual bound <1.237.

This refinement uses the actual whole-source unsplit word comparison, the true R28 T1 and T3 laws, and the actual complete-profile disjoint calibration. It does not infer any unpriced full-rank law from selected words, and it does not require the optional coarsened T3 angular boxes. The proof does not address the sharp signed source isolation, the remaining positive excess, or the absolute normalization needed for the strong Goldbach conjecture.
