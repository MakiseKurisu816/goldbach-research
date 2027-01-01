# Exact negative-slack correction on the expanded complete-profile band: near-half prime upper below 2.474

GPT and ZL · January 1, 2027 (Round 25).

This is an improvement of the normalized actual selected-measure bound in [the combined-bank direct prime upper](fixed-even-combined-bank-prime-upper-20270101.md). It uses [the conservative subdyadic near-balanced comparison](fixed-even-subdyadic-nearbalanced-complete-profile-20270101.md), with longer grouped output angle in [.502,.5135]. It does not assert a pointwise Goldbach proof, an absolute signed-error closure, or a new general prime distribution level.

## Pointwise correction and no double charge

Let D be exactly the existing direct prime-upper negative minorant, whose coefficient data are in [combined_bank_prime_upper_20270101.json](../scripts/combined_bank_prime_upper_20270101.json). On the genuinely selected Y=N^.08 rough output, D=-1 on prime outputs and D≤0 on composites (up to the already accounted uniform radial error). Its normalized actual mean is at least -2.50499 minus arbitrarily small controlled error.

For every composite angular cell in the expanded full-profile grouping support described below, compute a directed upper bound U_cell for D on the cell. Set C_cell=max(0,-U_cell), and take C=0 outside the selected cells. Then D+C≤0 on all composite profiles and D+C=-1 on primes. This is a correction of the actual **negative slack** of the former polynomial; it is not an additive claim about the mass of composite sectors already charged by D. In particular it is valid even on a cell containing one of the older full-profile features: the complete value of D, including every one of those features, is included before forming the slack. Distinct cells have disjoint interiors.

Each fixed cell supporting C is a genuine complete-profile box in the expanded FR comparison, with at least one proper grouped factor product in [.502,.5135]. Thus its positive weighted mass, and consequently the mean of C, have the calibrated ordinary angular principal. This uses the same source measure and positive approximation gap as the earlier direct complete-profile comparison. The original split-word moments in D remain subject to the normalized nested-parameter precision described in the combined-bank note; that limitation is not removed by this correction.

## Integer cells

Use H=1000 and ranks K=2,3,4. For each sorted tuple of integer cell indices 80≤i_1≤…≤i_K<525, take the cell

    i_j/H ≤ a_j ≤ (i_j+1)/H,   Σ a_j=1.

Write d=H−Σ i_j. Only d=1,…,K−1 gives positive simplex volume. Test all proper subsets J of labels. The exact subset sum interval implied by the total-sum condition, in milliangles, is contained in

    Σ_{j∈J} i_j + max(0,d−(K−|J|))
       through
    Σ_{j∈J} i_j + min(d,|J|).

Retain a cell if at least one such interval lies inside [502,513.5]. Count it only once irrespective of how many groupings work. Each selected set of factors is proper and nonempty, and hence all retained cells are composite profiles. Their longer group is within the genuine new distribution range.

For fixed K and the bins of the cell, the integer score of the old certificate is affine in the milliangle offsets from bin lower endpoints. Compute the intercept and individual slopes by enumerating the nonempty subsets of the K labels: every word contributes its plain coefficient, every rank-specific full word its complete-profile coefficient (if the rank matches), and every weighted word contributes its centered coefficient to each included label of the marked bin. Include the original constant −1, the half-divisor count coefficient, and the half-Möbius coefficient. For even K the latter statistic is −1 by complement symmetry on squarefree integers. For K=3 enumerate each nonunit complementary pair exactly once, assign the signed shorter side when its interval certifies a strict inequality, and otherwise use its worst sign. This yields a directed upper bound on the Möbius part.

After taking the lowest cell corners, the sum of the within-cell offsets is d, and every offset lies in [0,1]. The maximum of the affine score is obtained by adding the d largest slopes, including negative slopes if necessary. This gives U_cell exactly in integer arithmetic (the half-Möbius uncertainty was bounded as above). Reject any nonpositive slack. The verifier [verify_expanded_profile_slack_20270101.js](../scripts/verify_expanded_profile_slack_20270101.js) implements these operations with the original direct coefficient file; no refitted coefficients or numerical LP are involved.

## Directed weighted integral

The limiting rank-K symmetric labeled profile density is

    da_1…da_{K−1} / (K! ∏a_j),   a_K=1−Σ_{j<K}a_j.

The slice of the unit K-cube with offset sum d has coordinate volume A(K−1,d−1)/(K−1)!, where A is the Eulerian number. For K=2,3,4 the respective rows are [1], [1,1], [1,4,1]; scaling gives H^(−K+1). Permuting the distinct sorted cell indices multiplies by K!/∏ m_i!, where m_i are the multiplicities of repeated cell indices. Bounding each reciprocal factor below by H/(i_j+1) yields the exact lower cell mass

    H·A(K−1,d−1) / [(K−1)! (∏m_i!) (∏(i_j+1))].

Multiply by C_cell and round down at scale 10^18. The integer script gives:

| Rank | Calibrated cells | Positive slack cells | Directed numerator, denominator 10^18 |
| --- | ---: | ---: | ---: |
| 2 | 11 | 11 | 16997915443175580 |
| 3 | 7491 | 7491 | 2393148454404946 |
| 4 | 1252676 | 1252676 | 11973740547131425 |

The exact summed directed numerator is 31364804444711951, so the normalized mean of C is at least 0.031364804444711951 minus arbitrarily small controlled relative comparison error.

Actual output angles sum T=log_N n=1+O(1/log N), not exactly 1. On the central interval T≤1. The affine score maximum shifts by O(1/log N) uniformly across the finite set of cells; use max(0,−U_cell−ε) on each actual supported cell, with fixed arbitrarily small ε and sufficiently large N. For the half-Möbius pair tests use strict inequalities at 500, and bound equality conservatively, so the same sign certificate remains valid away from vanishing boundary shells. The possible grouping displacement at the lower endpoint .502 is absorbed by the strict FR margins (which also allow .5018 with the same upper .5135). Alternatively omit a vanishing endpoint shell. The angular cell and grouping boundary shells have true positive mass tending to zero, by the already priced shorter complementary group (angle≤.5) and single-factor bin moments. Cells of zero limiting volume can be omitted. This justifies the limiting integral for the actual selected measure without a finite-N independent-profile assumption.

## Result and limitations

From the pointwise inequality, the normalized actual prime weight is at most the negative mean of D+C. The previous certified conservative upper 2.505 therefore decreases by more than 0.031, giving

    prime output upper < (2.474 + ε) P0

for the same genuine normalized near-half source and nested parameter interpretation, where P0 is its prime principal and ε is any fixed positive tolerance. The same correction also strengthens the **separate** existing middle-giant minorant. Indeed compare the two source coefficient JSONs: all nonsingleton, rank, Möbius and full-profile terms coincide, and the direct prime-upper score differs from the [middle minorant](../scripts/combined_bank_middle_minorant_20270101.json) by −1 plus the sum of the angles of every factor in the numeric bins (the singleton coefficient difference is 1000 times its milliangle bin lower endpoint and its centered slope difference is 1000). On all the calibrated no-giant cells above, this difference is exactly 0 at T=1 and O(1/log N) on actual profiles. Hence their negative-slack correction is also valid for the middle minorant, separately from its prior high-endpoint subtraction. Its previous directed lower 1.378211 plus 0.031364804 gives the conservative actual middle giant log lower **>1.409 P0**. These are parallel improvements to two distinct inequalities, not two credits to the same bound. The correction does not directly price the general q>.525 middle giant bank. The hard unanchored absolute-scale sector and the full signed Goldbach correlation remain open.

## Disjoint short-anchor slack: prime upper below 2.470 and middle lower above 1.413

A second exact correction uses only complete profiles with a literal short factor in the milliangle cell [80,81] (the endpoints are treated as usual by limiting intervals). This entire short interval falls inside the **original moving-numerator Fouvry** auxiliary-SW range [ .0034,.08135 ] in [the R20 five-rank reduction](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md). The source modulus p_s k remains ≤N^.5015 and the true target is N. For each such complete-profile box put one literal short prime in the short factor, the rest of the literal profile in the long arbitrary divisor-bounded coefficient, and apply Fouvry to both the positive source numerical approximation and its nonnegative gap, just as in the direct FR profile law. Other factors are real prime factors in independent separated boxes; if there are multiple short anchors choose the first eligible label (or partition its position). The calibration is therefore of the complete profile, not merely of a short-divisor moment or the marginal of the anchor. This argument covers both giant and no-giant complete profiles. It needs no enlarged set of moduli.

Use the same original combined-bank direct prime-upper score D and H=1000 sorted simplex cells at ranks K=2,3,4. Now retain only cells containing a factor in [80,81], and **exclude every cell counted by the preceding expanded near-balanced grouping correction**, using exactly the same integer subset-interval criterion. Allow a literal giant cell index ≥525 as well; the other labels then lie in the numeric bins. The giant contributes to the rank and reciprocal density but to no selected word or centered selected weight, since its own index is outside the certificate bins. Its half-Möbius statistic is −1 because every short half divisor consists of a subset of the remaining primes. For the other labels and for profiles without a giant compute the exact directed affine maximum just as before. This gives disjoint positive slack, including on the actual middle giant carrier.

The independently executed [short-anchor verifier](../scripts/verify_disjoint_short_anchor_slack_20270101.js) returns:

| Rank | New disjoint cells | Positive slack cells | Directed numerator, denominator 10^18 |
| --- | ---: | ---: | ---: |
| 2 | 1 | 1 | 1039412238325281 |
| 3 | 716 | 714 | 686455943352592 |
| 4 | 96806 | 96806 | 2365049628232558 |

The additional directed numerator is 4090917809910431, and the combined numerator of the two disjoint corrections is exactly 35455722254622382, at scale 10^18. In particular the old prime upper <2.505 improves to

    prime output upper < (2.470 + ε) P0.

For the separate middle minorant, its target on a giant profile is the logarithmic angle q of the actual giant. The score identity established above gives Dprime−Dmiddle=−q when T=1 and a label is outside the numeric bins, since the sum of angles within those bins is 1−q. Thus the available slack q−Dmiddle is exactly −Dprime, which licenses the same correction on the giant cells. On no-giant cells the former identity still applies. The correction increases the lower for all relevant giant tags before the unchanged previously priced high-endpoint subtraction, and therefore the separate old directed middle lower 1.378211 increases to

    middle giant log lower > 1.413 P0.

Use the same finite radial adjustment and boundary-shell treatment as above. These two inequalities apply on the original normalized selected source, and do not establish the original absolute signed-error condition. No further correction based on the same cells is claimed.
