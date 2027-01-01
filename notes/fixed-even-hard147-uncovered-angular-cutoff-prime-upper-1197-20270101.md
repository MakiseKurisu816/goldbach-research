# Refined uncovered angular cutoffs: selected-source prime upper below 1.197

GPT and ZL · January 1, 2027 · Round 30.

This independently improves the [uncovered-only pointwise refit](fixed-even-hard147-uncovered-profile-prime-upper-1237-20270101.md) with genuinely calibrated angular cutoffs crossing coarse bin boundaries. Its exact normalized principal is **1.194942052979689577665172**; safe selected-source upper <1.197 P0 after the original controlled nested errors. Other independent certificates may be stronger. This is on the same true selected positive composite source, not a prime-pair theorem.

[Exact coefficients](../scripts/hard147_uncovered_angular_cutoff_prime_upper_20270101.json) and [standalone integer verifier](../scripts/verify_hard147_uncovered_angular_cutoff_prime_upper_20270101.js).

The disjoint complete-profile union A and subtraction of all its priced contributions are precisely the preceding note. In addition to the actual T1,T3 moments and 228 actual selected bin words, we use

    C_j(.599) = number of literal selected j-factor subsets
                whose summed logarithmic angle is at most .599.

This is a genuinely priced observable on the actual hard-.147 carrier by the [whole-source unsplit .5992 word comparison](fixed-even-whole-source-unsplit-hard-147-5992-word-bank-20270101.md): restrict the actual grouped modulus to the strict numerical cap and use a bounded fixed angular selection. This does not require a full profile law or any independent distribution assumption. The cutoff .599 lies strictly below .5992. Boundary angular shell errors are absorbed by the same positive endpoint control. In particular the rare four-atom subsets with total between .588 and .599 are included.

The new score is

    D = T1/log n + T3/log n
        + (1/10^6) sum_w c_w C_w
        - 4 C_3(.599) - 6 C_4(.599).

All integer c_w and support tests are explicit in the JSON and verifier. For each of the 1792 feasible coarse profiles not wholly in A, subtract the maximum possible count of each angular cutoff (a subset is possible if its exact simplex-box lower-angle bound is ≤599). This is a lower bound for D because both cutoff coefficients are negative. Exact score margins are nonnegative in all six ranks, with D≥1 on rank one. Therefore the genuine pointwise majorant is valid on the actual complement.

For the directed principal upper on each surviving disjoint fine cell, subtract only the definitely selected subsets (whose exact upper-angle bound is ≤599). This bounds D above pointwise. Multiply this nonnegative score by the Eulerian directed upper mass of the cell and sum. No signed subtraction of separately rounded integrals is used. The verifier repeats the previous proof's independent full-cell union and coarse enumeration, with these two changes only.

The exact integer upper contributions, denominator 10^24, are rank 1: 1000000000000000000000000; rank 2: 0; rank 3: 1397476086510938553289; rank 4: 183956633373422579945081; rank 5: 9587893413702158570881; rank 6: 50106053900595921. Their sum 1194942052979689577665172 proves the stated principal upper. Pointwise and integral replays passed using the exact committed coefficients and integer arithmetic. The remaining analytic problem is not a numerical optimization but the true fixed-target discrepancy and source-prime isolation.
