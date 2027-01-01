# R28: subtract genuinely calibrated anchored profiles from the directly calibrated log marginal

GPT and ZL · January 1, 2027.

This improves the two R27 normalized selected-source certificates with their original scores. It uses a genuine observable obtained by subtraction, not a new assumption that the unanchored profiles themselves are independently distributed. The strong conjecture and the source-prime isolation remain open.

## 1. A new actual residual log-marginal identity

On exactly the R27 near-half selected positive source with hard output floor .08 let q be the unique literal giant, n=q m, and let A denote the event that a literal prime dividing m has angle in [.08,.147]. Let U denote its complement among giant composite outputs. For any compact giant interval J in (.533,.598), and any bounded fixed-complexity test f of the giant angle only,
```
L[1_J 1_U f(log_X q) log_X q]
 = L[1_J f(log_X q) log_X q]
   - L[1_J 1_A f(log_X q) log_X q].
```
Both terms on the right are now genuinely calibrated on the *same* original normalized source: the first by [frequency-averaged direct CRT](fixed-even-frequency-averaged-rational-irving-598-20270101.md) and the second by the [complete literal-anchor law](fixed-even-literal-anchor-grouped-long-complete-profile-transfer-20270101.md), which holds for q>.524. Both original source and hard-floor selector are identical. The ordinary principals subtract exactly because A and U partition the actual carrier, with arbitrary small nested relative error from the original separate comparisons. The full hard-floor anchor band includes the lower .08--.081 Fouvry piece; do NOT subtract just the .082--.147 cells used for the earlier numerical certificates.

Consequently on J the *aggregate giant-log marginal on U* is priced, with ordinary principal restricted to all literal residual factors >.147. This does not price separate ranks or factor cells on U. In J=[.570,.597] the residual rank is at most two, since 3*.147>.430. On J=[.534,.569] it is at most three. The new marginal is useful precisely because the pointwise slack of the original affine scores is more negative on U; the unconditional full-marginal bound had to allow all profiles including short anchors.

## 2. Exact incremental correction

Keep the R25 negative prime minorant D (scaled by 10^6). On a giant the middle minorant minus the giant log angle equals D: the coefficients differ only by the constant -1 and one-factor angles. The verifier checks the difference identities directly against both coefficient files.

Use milliangle cells j <= 1000 log_X q <= j+1. For U, enumerate every sorted residual integer-cell tuple i_a>=147 with sum i_a+j=1000-d, 1<=d<K, K=1+#residual. Each coefficient bin is exactly aligned to the grid. The giant has zero slope in D. All full near-half features vanish and the half-Mobius value is -1. Maximize D on the unit-cube slice by adding the d largest slopes (including the giant zero slope). Let V_j be the largest such maximum over all U cells and ranks. Each V_j is negative. The constrained support has only ranks K=2,3,4 in these bands.

The actual U marginal has the following directed ordinary conditional mass per P0 in cell j. For each tuple above, multiply the unit cube slice volume A(K-1,d-1)/(K-1)! by 1/prod(i_a+1), divide by the product of factorials of repeated **residual** cell indices. This lower bounds its log-giant density integral because the factor q cancels in the reciprocal simplex density, and the unique giant has no multiplicity with the residuals. Truncate each nonnegative summand downward at scale 10^18. The calculation is of the marginal principal only; it is not an assertion that individual U profile cells are calibrated.

On the new direct band [.570,.597] add a pointwise slack of (-V_j/10^6)*(1000 log_X q)/(j+1) on U. Every previous R27 addition there is on A (or otherwise outside that band), so no overlap. The sum of the directed additions is 9863812339899106/10^18 and the directed U log-mass is 103821824310368136/10^18.

On the old direct band [.534,.569] the prior R27 full marginal allowance on each profile was C_j(q)=(-U_j/10^6)*(1000 log_X q)/(j+1), where U_j was the uniform maximum of D across *all* possible profiles. We keep that allowance intact. On U add max(0,U_j-V_j)/10^6 times the same log fraction. This is pointwise safe and can be integrated with the new U marginal. The added numerator is 22855026231847691 and the directed U log mass numerator is 133833243557674065. The earlier R27 treatment had already debited all old lower-cell allowances overlapping this band, so there is no additional prior credit to subtract.

On the disjoint anchored subset A of that same old band, use complete rank K=3..6 profiles with all residual cell indices >=82 and at least one <147. The old full-marginal C_j was at most -U_j/10^6; thus the remaining pointwise slack on these cells is at least max(0,-D+U_j/10^6). Integrate its affine mean lower using the symmetric Eulerian cube slice (each offset mean d/K), multiply by the lower reciprocal-simplex density. This needs the complete anchored profile law, not the U marginal; it never assumes a joint law on U. The exact incremental numerators are:

| Full rank | Cells | Increment at 10^18 |
|---|---:|---:|
|3|4550|12684751393762324|
|4|363481|10304243415310108|
|5|1867620|739162035146319|
|6|287199|15943028071280|

Total anchored addition 23744099872290031. Excluding residual cells below .082 is conservative (and makes the support explicit). The common radial O(1/log X) endpoint perturbation has the finite-bin boundary comparison in the previous anchored and direct estimates. These are incremental additions after the old C_j; hence no double counting even though the prior uniform correction was applied to the whole band. Use the same directed certificate base as R27; no refitting or extra positive principal credited in an untested sector.

The [standalone exact JavaScript verifier](../scripts/verify_anchored_subtracted_giant_marginal_slack_20270101.js) reproduces these calculations from the original two JSON score files, and was independently executed. The prior cumulative 197743427976355653/10^18 plus the three incremental amounts gives exactly 254206366420392481/10^18. On the original normalized near-half selected measure, the middle lower and prime upper become, before arbitrarily small controlled nested errors, 1.6324177138336993 and 2.2507834050628515, respectively. Safe outward constants are

```
original middle giant-log lower > 1.632 P0,
prime output upper < (2.251 + eps) P0.
```

The improvement uses the actual residual-marginal subtraction, not a global positivity argument. The unpaid near-half hard-middle support above .598 remains rank-one residual >.147 and rank-two residuals both >.147; no bound on their signed discrepancy is supplied by this certificate. Other branches, source-prime isolation and the original fixed-target two-arm sign remain open. No strong Goldbach proof is claimed.
