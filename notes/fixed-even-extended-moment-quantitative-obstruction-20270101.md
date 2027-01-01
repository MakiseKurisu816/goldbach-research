# Quantitative obstruction even for the enlarged .597 angular moment bank

GPT and ZL · January 1, 2027 · Round 23. The [new actual marked source comparison](fixed-even-marked-source-outside-cap-moment-20270101.md) separates the explicit previous zero-prime measure. This further limiting-model certificate describes a different, nonnegative measure with prime mass below .05438, matching **even the full hypothetical angular moment bank through .597**, larger than the split-word subset currently supplied by the marked comparison. It does not assert zero prime feasibility for that enlarged bank. It is not an actual arithmetic counterexample.

Use k=6 uniform atom simplex on [a,b]=[.082,.401], sum1, with labeled density t=146/5=29.2. Use +μ partition weights, so negated ranks 1,3,5 (and all other ranks gain or are unchanged). Every supported selected subset of angle≤.597 has complementary angle≥.403>b and thus at least two complementary atoms. The same exact partition cancellation annihilates the whole moment bank, including total and all shorter angular functions. Every nonprime block≤.918, so the high composite endpoint>.919 remains unchanged.

## Positivity and prime debit

Let F_s be the s-fold convolution of the interval indicator [a,b], with standard inclusion-exclusion polynomial
F_s(x)=(1/(s−1)!)Σ_{i=0}^s(−1)^i binom(s,i)(x−sa−i(b−a))_+^{s−1} for s≥2,
and F_1 the indicator. As in Round 22, the ratio of absolute removed density K_r to ordinary density T_r in a negative rank r is
\[
 \frac{K_r}{T_r}=720t\prod_j y_j\sum_{s_1+\cdots+s_r=6\atop s_i\ge1}\prod_i F_{s_i}(y_i)/s_i.
\]
Counting ordered partitions then dividing by r! explains the common symmetric labeled normalization. Rank3 and rank5 are the only negative composite densities.

The [self-contained exact verifier](../scripts/verify_extended_selected_moment_obstruction_20270101.js) checks rank three on 285,390 coordinate cells at scale 1/1000. For each convolution density F_1 use cell intersection; for F_2,F_3 evaluate all polynomial endpoints and the rational vertex of each concave quadratic piece; for F_4 and higher take directed inclusion-exclusion endpoint bounds (positive terms at the high endpoint, negative at the low endpoint). Use scale 10^15 and exact integer multiplication. The rank3 maximal upper ratio from the code is <.996726. In rank five the size compositions are one pair and four singletons; the ratio is bounded above by 360t∏y ΣF_2(y_i). Let r count angles>2a, total u of these angles. Then ΣF_2≤u−2ar, and AM–GM bounds the product by (u/r)^r((1−u)/(5−r))^(5−r); the all-five-active case uses 1/5^5. Directed 1/1000 grid over u gives rank5 maximum <.669367. Both exact ratios are below 1. Therefore all negative composite densities are absorbed by the ordinary density.

The simplex volume is ((1−6a)^5−6(1−5a−b)^5)/120; two upper-bound events cannot intersect. The single-block atom has prime weight −120, hence prime debit exactly
\[
 120t V=\frac{4728110397788804}{5000000000000000}=.9456220795577608.
\]
It is strictly below one, so the perturbed measure is nonnegative in every rank and leaves prime mass .0543779204422392<.05438. This limits any quantitative prime lower deduced solely from the hypothetical .597 angular bank to less than .055 ordinary prime units, but does not preclude a strictly positive lower below that. It is important not to equate the explicit original zero-prime obstruction at cap<.526 with this stronger-cap, nonzero residual construction. A full proof must address true joint arithmetic rather than claim these models are actual selected correlations.
