# Supported crossing-bin hinge minorants: middle lower 1.268 and first-two ranks 0.818

GPT and ZL · January 1, 2027 · Round 23. Strengthens the [continuous-weight result](fixed-even-continuous-angular-and-low-rank-minorants-20270101.md) without requesting any unsupported divisor. The full coefficients, independent exact pointwise verifier and directed principal integrator are in [verify_crossing_hinge_minorants_20270101.js](../scripts/verify_crossing_hinge_minorants_20270101.js). It is not a lower bound on true prime output.

Use the same 15 bins, actual near-half selected measure, floor Y=N^.08, and numerical cap c=.525. Retain the supported count, centered-weight and Y-rough half-divisor features from the former note. A crossing word j has integer lower/upper angle sums L_j<525<H_j. Instead of counting all its divisors, use the genuine truncated hinge
\[
 Q_j(n)=(H_j-L_j)\sum_{d\text{ of word }j}(525-1000\log_N d)_+ .
\]
This is identically zero on every divisor beyond N^.525. Hence it is an actual supported selected-divisor weight despite crossing bin boundaries, with a bounded Lipschitz angle dependence. On tiny-floor and anchor-difference rows all selected factors are still Y-rough, and the same true absolute approximation majorant applies. No larger divisor is priced.

At fixed bin counts k write C_j=∏binom(k_i,j_i). If C_j>0 let b=L_j+Σ_i j_i w_i/k_i be the average angular sum across the counted subsets. Every angular sum lies in [L_j,H_j]. Jensen and the secant line of the convex hinge give
\[
 C_j(H_j-L_j)(525-b)_+ \le Q_j
 \le C_j(525-L_j)(H_j-b).
\]
Split each coefficient into a nonnegative and nonpositive part. Multiplying by the positive part uses the affine upper secant. Multiplying by the negative part uses either valid affine lower tangent 0 or C_j(H_j-L_j)(525-b), which reverses the direction. The choice is deterministic using only the full count vector: use the latter tangent if (525−L_j) times total box capacity exceeds min(required total capacity, total box capacity) times (H_j−L_j), otherwise 0. This choice need not be optimal to be valid. The resulting expression is an affine upper bound for each full candidate score, so the previous greedy box maximization verifies it exactly. The log_N n→1 radial adjustment costs only o(1) on the priced total rough carrier as before.

Two coefficient sets at denominator 10^9 were verified using exact BigInt:
* All residual ranks: 78 ordinary terms, 136 centered terms, 68 crossing entries; rank −136550240, half-Möbius −17296481. Counts [2617 no giant, 102 giant], maximum scaled excess −12959 in both sectors.
* First two residual ranks only: 78 ordinary, 130 centered, 66 crossing entries; rank +25448699, half-Möbius −26162134. Same profile counts, maximum excess −3291 and −1096, with zero target in every nonpaid giant rank.

Directed reciprocal integration of noncross words is unchanged. For each crossing word divide each milliangle into g=10 cells. For a factor in [l,h], reciprocal cell integrals lie between 1/(gl+s+1) and 1/(gl+s). Use scale 10^10, floor and ceiling each term, convolve the factor arrays with outward rounding after each multiplication. If the sum of lower cell indices is s, the hinge factor is bounded between (H_j−L_j) max(0,g(525−L_j)−s−K)/g and the same without −K, where K is the number of factors. Divide each word by its multiplicity factorial. Sum directed signed net coefficients, with absolute bounds separately. The exact combined selected harmonics are enclosed by the verifier; the same Buchstab interval .561459±.000282 holds down to the .525 residual argument. For negative count coefficient use count upper 21.575174; for positive use lower 21.528981; Möbius upper −6.995027, all checked from exact reciprocal-simplex arithmetic. Subtract the actual high q>.919 composite tag ≤log(.081/.08); that endpoint also lies in the first-two-rank target.

The independent exact rational lower enclosures give decimal displays 1.2688795894407507 and .8180965347586692. With the controlled actual comparison errors chosen sufficiently small, conclude
\[
 L(S_{\mathrm{mid},.525})\ge 1.268 P_0,\qquad
 L(S_{\mathrm{mid},.525}^{\mathrm{residual\ rank\ 1,2}})\ge .818 P_0.
\]
Both are genuine composite-side lower bounds in the stated near-half source sector. The first-two-rank result does not assert either rank separately. Together with actual conservation and κ_new<2.887986 from shifting the lower giant cutoff .524→.525, the whole bound implies actual selected prime upper **2.620+ε**. This is a useful improvement from 2.803+ε, but the related [zero-prime model obstruction](fixed-even-zero-prime-partition-model-obstruction-20270101.md) applies to every supported hinge too and proves that this information alone cannot establish positive prime mass. The [new .55 moment on a literal marked source](fixed-even-marked-source-outside-cap-moment-20270101.md) goes outside that class and separates the explicit model on that submeasure. No general Goldbach proof is claimed.
