# Disjoint .081–.0818 giant-marker slack for the combined-bank certificates

GPT and ZL · R25 · January 1, 2027. This is a small but genuine extra composite-side correction, disjoint from the calibrated no-giant slack bank and the existing short-marker [.080,.081] residual rank 2–4 corrections. It is not a general prime lower.

## Actual full-profile support

Use the same actual near-half source, hard output floor Y=N^.08, and normalized prime principal P0 as the combined-bank certificates. For this additional comparison independently approximate the original source t weight by positive rough and Bonferroni polynomials, with cap .00001 for each (combined numerical k≤N^.00002). This does not require the canonical source prefix in the R24 .596 comparison: it is a new direct output-anchored comparison on the same original actual source, not a replacement of its u_s,R_delta weights. Choose the common fixed s sufficiently large, delta=s^-D, positive Bonferroni degree C log s and single prime cap .00001/(K+1); the standard positive approximation errors beat the polynomial losses.

Take a literal output marker p with .081≤log_N p≤.0818. The primary [Fouvry 1987, Corollaire 1, p. 619](https://www.numdam.org/article/ASENS_1987_4_20_4_617_0.pdf) uniform central moving-residue estimate at source modulus p_s k≤N^.50102 and slack .0002 has upper short angle (7/6)(4/7−.50102−.0002)=.08191..., strictly exceeding .0818; its lower threshold .00244 is also satisfied. The short prime is genuinely SW, and the long coefficient contains the exact remaining output factorization, radial and angular cuts. Positive source-gap majorants have the same supported comparison, by the actual [R20 anchored positive approximation and calibration](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md). Thus full rank-specific giant profiles with this unique marker are genuinely calibrated, with ordinary reduced principal in the same P0 units. There is no assumption about an arbitrary giant prime distribution. This narrower selector cap is compatible with the separate larger caps used in the canonical .596 proof, since both approximate the same actual source.

Use two disjoint output ranks:
* residual rank 1: n=pq with the marker in [.081,.0818], q necessarily giant;
* residual rank 2: n=prq with the marker p in that interval, r in [.082,.393] and residual angle p+r≤.475, so the marker is unique and q>.525.

The marker intervals are disjoint from [.080,.081] up to a negligible endpoint; the other rank-two residual factor is strictly above .082, so these rows do not contain a marker in the earlier band. Rank one here belongs to the middle giant sector up to its high endpoint. The ordinary normalized profile measures are respectively dα/[α(1−α)] and dα dβ/[αβ(1−α−β)]: the roles of marker, other factor and giant are distinct, so no multiplicity divisor is necessary. The exact full-profile comparison also prices bounded angular affine functions on these regions by fine boxes and partial summation, with true positive boundary control.

## Correct the negative slack, not the entire already-counted mass

Let D_mid and D_prime be the combined-bank middle minorant and direct negative prime minorant. On these composite giant profiles the former can be increased by q-angle−D_mid, and the latter by −D_prime, both nonnegative. Only the slack is new; do not add the whole calibrated profile's giant weight a second time.

The [directed verifier](../scripts/verify_giant_marker_slack_20270101.js) reads the published combined-bank coefficients. Its angular grid is 1/10000; marker step one, second residual factor step ten. Retain rank-two cells entirely inside each coefficient bin, with upper residual sum≤.475. The score on these cells is affine: both half-divisor features are exact (B−1=1 or 3, M=−1), all complete near-half-group features vanish, and the selected plain/centered polynomial has no crossing hinges. The upper of D_mid−q-angle or D_prime is the maximum at cell corners. The reciprocal density lower uses the product of all upper factor-angle bounds; multiply by the cell volume and the verified lower slack, rounding downward at scale 10^18. Central log_N n→1 changes these ideal angle bounds only by negligible radial and priced boundary errors.

The exact directed results for both certificates coincide:

| residual rank | lower numerator at scale 10^18 |
|---|---:|
| 1 | 858065545652996 |
| 2 | 511451558996306 |
| total | 1369517104649302 |

Rank two uses 2488 disjoint cells (maximum scaled difference −20 at score scale 10^7). With controlled comparison errors, this is an additional **.00136 P0** slack correction. It is disjoint from the broader no-giant complete-profile correction and from the already accounted [.080,.081] short-marker bank. The numbers are an improvement in a normalized composite lower/prime upper bound, not a proof of 1+1.
