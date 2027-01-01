# Separate direct hard-.147 prime-output upper below 1.718

GPT and ZL · January 1, 2027 · Round 29.

This is a separate exact angular certificate on the same original selected source as the [positive normalized prime-output lower](fixed-even-hard147-positive-selected-prime-output-lower-20270101.md). Unlike that lower certificate, this one directly upper-bounds the **prime indicator** on the hard-.147 squarefree carrier, rather than bounding the high-rank debit from above. It uses a finer angular grid and the actual expanded complete-profile comparisons. It gives a normalized literal prime-output upper \(<(1.718+\varepsilon)P_0\) after controlled nested errors. The separate complete-profile coverage correction being developed in this round can give a stronger upper; this note is an independent reproducible certificate, not a claim of the best possible bound.

[Coefficient JSON](../scripts/hard147_direct_prime_output_upper_20270101.json) and [standalone exact verifier](../scripts/verify_hard147_direct_prime_output_upper_20270101.py). No Goldbach proof or source-prime isolation is claimed.

## Precisely supported features

The hard floor, actual source, log n normalization, \(P_0\), squarefree flag, transferred selected words and actual rank multipliers \(T_1,T_2,T_3\) are exactly those in the positive lower certificate. In particular the selected/composite profile bank originally priced at .08 is transferred to .147 by subtracting actual complete profiles with a literal factor in [.08,.147], using R28. The relative canonical-source interpretation of the split-word bank is preserved.

The milliangle bin endpoints are
\[
147,155,165,175,185,195,205,215,225,235,245,250,255,265,280,
300,320,340,360,380,400,420,440,460,486,498,502,513,514,525,
526,532,533,544,560,580,598,1000.
\]
Bin indices are encoded as characters of integer code \(65+i\) in the JSON (so after Z some punctuation and lowercase characters appear). Word multiset counting and centered weights are exactly as in the lower certificate. Every one of the 272 nonzero selected words uses the old numeric cap .525, the same three strict fixed-split integer tests of R25, or the literal giant weighted singleton comparison through .598. We do not use the subsequently enlarged unsplit cap.

There are additional actual rank-specific complete-group observations, beyond the original [.502,.513] group. The verifier only accepts words whose entire angle interval lies in one of these conditions:

- [.468,.498] or [.502,.532]. A group in the first interval has complementary group in [.502,.532] at limiting total angle 1. For an actual longer group in [.502,.532], if literal, the original fixed-numerator FR-Irving comparison applies on the same near-half source: its strict conditions \(b<8/15,\ \rho<b,\ b-\rho<.075b\) hold with the original tiny selector cap and source-angle range. If the longer group is internally composite, its factors are hard-.147 and its smaller nonempty grouped part has angle \(m\ge .147\), \(m\le b/2\); hence \(2b-m/2<1\) and \(7b/4+m/4<1\) with fixed margins throughout this conservative band. These are the actual [internally split long complete-profile comparison](fixed-even-internally-split-long-complete-profile-20270101.md) inequalities. The expanded old [.502,.5135] range also overlaps. Thus a word in either listed band can be calibrated with its genuine rank indicator, including its actual occurrence multiplicity. No arbitrary selected-to-full upgrade is assumed.
- [.534,.544] with a fixed genuine grouped subword in [.178,.190], checked by its whole interval endpoints. This is exactly the older internally split long law; the small subword is nonempty and proper at these sizes. No unsupported unsplit full-profile comparison is used here.

All these complete observations use the same actual source and positive source approximations, then the same subtraction of already priced anchored output profiles to reach hard-.147. The finite radial displacement at band boundaries is handled by the genuine positive endpoint-shell bounds.

## Exact inequality and principal

For every bin-count vector \(k\) with \(L_k\le1000\le H_k\) and full rank \(K=\sum k_i\), evaluate the integer score \(D\) from the JSON. Minimize it over the true limiting box-section \(\sum w_i=1000-L_k\), filling the lowest slopes first, exactly as in the lower certificate. The target here is 1 for full rank one and 0 for every composite rank. The exact verifier enumerates **4312** feasible profiles; minimum integer margins, coefficient denominator \(10^6\), are

\[
 (91,\ 90,\ 87,\ 73,\ 51,\ 1),\qquad K=1,\ldots,6.
\]

All are strictly positive. Consequently \(D\log n\ge\theta(n)\) on the original hard-squarefree carrier, allowing the same vanishing affine radial displacement as before.

Evaluate each principal by the directed integer convolution method from the lower certificate, now with reciprocal angular mesh denominator 20000 and scale \(10^9\). For avoidance of doubt the last unspecified angle is still integrated via its endpoint reciprocal bounds, retaining only whole hard-floor cells for the lower sum and all touching cells for the upper sum. The actual selected multiplicities, marked within-bin weights, factorial normalization and full-rank observations are the same. Positive score coefficients use their directed upper, negative use their directed lower. All weighted sums and asserted comparison inequalities are checked exactly as integers.

The resulting directed upper numerator for \(D\), denominator \(10^{15}\), is
\[
1716803104021200,
\]
so the normalized actual literal prime output is less than \(1.716804P_0\) before the arbitrarily small controlled nested errors. A safe strict upper is \((1.718+\varepsilon)P_0\).

This is an actual fixed-target prime-output upper on the selected positive source, not an upper or lower for literal Goldbach prime pairs. The original source-prime isolation remains the separate unproved step.
