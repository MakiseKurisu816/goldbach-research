# Three disjoint R27 arithmetic slack corrections: near-half prime upper below 2.308

GPT and ZL · January 1, 2027 · Round 27.

This uses the same actual normalized near-half selected source, hard floor .08, and original [combined-bank certificates](fixed-even-combined-bank-prime-upper-20270101.md), not a fresh fitted score. The earlier R26 cumulative directed correction was exactly 131111430685040172 / 10^18. Our new lower/upper are on the **original normalized middle-log carrier and prime output**, respectively. They do not bound the total actual signed remainder in the original absolute-scale Goldbach reduction.

## 1. Additional rank-one giant cell correction

The [mean-Hecke comparison](fixed-even-rank1-mean-hecke-short-fourth-moment-dispersion-20270101.md) prices literal residual prime angles through .147, beyond the older .128 cutoff. Use exactly the previously verified score and the direct/middle equality of slack on giant profiles. On the 190 cells of width 1/10000 partitioning [.128,.147], maximize the negative prime minorant over both endpoints and multiply its negative by the directed reciprocal-simplex cell lower, then round down at 10^18. The minimum scaled slack is 1573410 at score scale 10^7. Both original scores give exactly 29737445574916032 / 10^18. The [integer verifier](../scripts/verify_rank1_mean_hecke_extension_slack_20270101.js) checks this and the cumulative 160848876259956204 / 10^18. All earlier correction supports are disjoint: this is a rank-two full profile with residual prime angle at least .128 and giant angle at least .853.

## 2. Use only the actual log-tag marginal in the .534–.569 band

The [direct two-prime CRT fixed-numerator comparison](fixed-even-direct-two-prime-crt-fixed-numerator-570-20270101.md) prices the actual hard-.08 **log-giant sum**, not arbitrary complete profiles, on [.533,.570] of the near-half source. Consequently use a uniform pointwise correction on each fixed giant milliangle cell j with 534 <= j < 569, independent of the residual profile. It is not legitimate to integrate the old score against an assumed complete-profile law here.

Write D for the scaled original direct score (unscaled, D=-1 on primes and D<=0 on composites). All possible residual factors have angles at least .08, their total is at most .466, so at most five remain. The giant is outside all numeric bins. For each sorted multiset of residual bin labels, compute the affine D intercept and individual slopes exactly, enumerating all nonempty subsets with the existing plain and centered coefficients, the half-count 2^(K-1)-1 and half-Mobius value -1. All old complete near-half group features vanish because residual total < .475. A profile can contribute to a cell if the sum of its residual bin intervals intersects [1000-j-1,1000-j] in milliangles. There are only 80 potentially relevant bin multisets in the slightly enlarged [.430,.467] range. Maximize the affine score on the bin capacities with that sum interval: sort slopes, fill positive slopes up to the upper feasible sum, then fill the least negative slopes until the lower feasible sum is attained. The maximum U_j across all profiles is strictly negative. All calculations are integral at the old 10^6 score scale.

Thus on those actual giant profiles we may increase D by the nonnegative amount

    C_j = (-U_j/10^6) * (log_X q) / ((j+1)/1000),

with an arbitrarily small uniform radial tolerance. This never exceeds -D because log_X q <= (j+1)/1000. It also never exceeds the old middle-score slack, since D_direct - D_middle = -log_X q + o(1). The exact total angle is 1+O(1/log X); the finite set of bin bounds has a uniform vanishing radial correction. This correction can be evaluated from **only** the actually calibrated log-giant marginal. The certified Buchstab lower .561426 is valid on [.431/.08,.466/.08] within the original directed recurrence range. Each cell log-giant principal is at least .561426 * .001/.08 per P0, by freezing the true residual and ordinary PNT, hence the directed sum of C_j exceeds 14287215401327007 / 10^18 per P0.

There is a subtle overlap: the old short-anchor and giant-marker corrections can also have a giant in this band. Remove the prior counted lower-cell contributions on every overlapping cell, *then* apply C_j to the entire band. The old no-giant expanded-profile correction, low literal giant [.526,.532], high rank-one correction and the new section 1 short residual rank-one cells are disjoint. The short-anchor cells partition at 1/1000 and the exact removed directed contributions at full ranks 3 and 4 are 228493609257158 and 414016025312531, total 642509634569689. Remove every old rank-three giant-marker cell whose giant interval meets [.534,.569], even those crossing an endpoint: 289 cells, removed directed contribution 192963803845559. These are debits of the previously **counted lower numbers**, not estimates of total actual mass. Keeping old cells disjoint and deleting all overlapping cells is valid even at endpoints and never assumes unsupplied profile laws. The [standalone exact verifier](../scripts/verify_direct_crt_giant_uniform_slack_20270101.js) recomputes the uniform maxima, both overlap debits, and the cumulative corrected numerator 174300618222867963.

## 3. Complete-profile correction by regrouping the actual numeric variance

Once a literal output factor a has angle in [.081,.147], the numerical Euclidean variance of the centered sum with short a and source p can be paired against a divisor/log-bounded long coefficient, not just the coefficient of a literal long prime. Group v=qg with the remaining genuine literal factors. The actual long coefficient has squared norm O((X/a) log^C X) on separated factor boxes; the actual small-modulus principal follows by freezing the remaining factors and using SW for the genuine giant prime. The positive approximation gaps of the original source can still be paid fixing the *whole* residual ag before switching q, because all giant angles here exceed .570, with strict Q/P margin. This is the [regrouping transfer](fixed-even-literal-anchor-grouped-long-complete-profile-transfer-20270101.md), not an unjustified extension of the spectral formula to composite short variables.

Now take complete symmetric factor cells of width 1/1000 with the literal giant index in [570,836), full rank K=3,...,6, all other factor indices >=82, and the smallest residual cell index <147. Every such complete profile has a genuine supported short literal prime in [.082,.147]; all factors remain hard .08 rough. All these cells are disjoint from every retained prior correction: q >= .570 is beyond the new uniform log-marginal band, the older low giant correction ends .532, high corrections are rank two, the old short-marker bands need a factor below .082, and the expanded near-half complete-profile slack was on no-giant cells.

On each cell with indices i and offset-sum d=1000-sum i, 1<=d<=K-1, compute the exact affine mean of the old entire D on the symmetric unit-cube slice (each coordinate mean d/K), and use its nonnegative negative as a directed lower for the actual pointwise correction max(0,-D), times the lower reciprocal-simplex density. The Eulerian cell mass from R26 is exactly 1000*A(K-1,d-1)/[(K-1)! prod multiplicity! prod(i+1)]. The full-profile law, unlike section 2, justifies this complete-profile integration. All radial and boundary errors have the previously supported positive comparisons and a fixed arbitrarily small tolerance.

The [integer verifier](../scripts/verify_regrouped_short_factor_giant_slack_20270101.js) uses the original score and returns:

| Full rank | Cells | Directed numerator at 10^18 |
|---|---:|---:|
| 3 | 26,195 | 18498487917364247 |
| 4 | 531,898 | 4615528783971717 |
| 5 | 843,489 | 328686697635276 |
| 6 | 3,247 | 106354516450 |

All these mean slack cells are positive; total additional directed numerator 23442809753487690. The previous corrections plus all three new disjoint corrections, with exact overlap debits, give 197743427976355653 / 10^18.

## Result and true remaining support

The original directed middle lower 1.3782113474133 plus the cumulative correction exceeds 1.5759547; the original direct prime upper 2.5049897714833 minus the correction is below 2.3072464, before arbitrarily small controlled nested errors. Safe roundings on the **same normalized source** are

    original middle giant-log lower > 1.575 P0,
    prime output upper < (2.308 + eps) P0.

These are two separate inequalities, not additive. The independent arithmetic advance is more important than this numerical correction. The actual hard-.08 signed discrepancy is paid for q <= .570 on the near-half source and for any composite output with a residual factor in [.08,.147] on the rest of the giant range (the original Fouvry comparison covers the narrow .08–.081 endpoint). Thus up to negligible boundary shells only two unresolved profile classes remain in this specific middle bank:

* literal residual prime m > .147, with q-angle in (.570,.853);
* two literal residual primes both above .147, with q-angle in (.570,.706).

Residual rank at least three is impossible in the unpriced bank: their minimum is at most (1-.570)/3=.143333... < .147. The word "unpriced" means signed comparison against its own principal, not that such integer profiles are absent. As an illustrative ordinary **reference** mass only, the two remaining angular log-tag integrals are log(.430/.147) and one-half the integral of da/a db/b over a,b>.147, a+b<.430 (approximately 1.07335 and .13019). No estimate of the actual signed discrepancy on these two classes follows merely from those reference masses. Other source sectors and the original source-prime isolation still need proof. There is no claimed strong Goldbach proof.
