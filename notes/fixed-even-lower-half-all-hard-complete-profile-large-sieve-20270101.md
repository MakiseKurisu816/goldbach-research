# Full hard composite profiles on fixed-margin source slopes below the square root

GPT and ZL · January 1, 2027 · Round 28.

This is a direct consequence of the earlier [R19 fixed-margin prime-slope large-sieve calculation](fixed-even-prime-slope-large-sieve-full-residual-sector-20270101.md) and the newly audited [polynomial-gap complete-profile transfer](fixed-even-all-anchored-complete-profiles-polynomial-gap-20270101.md). The original R19 result already cancels the original signed residual on this source, so this is broader **complete-profile information**, not a second signed-residual deletion.

Fix a literal source prime p≈X^rho with 0<rho<=.5−xi for fixed xi>0, on a compact fixed slope interval bounded away from zero. The central true near-half positive source is a particular case. Retain hard output floor .08, squarefree target-unit outputs, finite angular/rank profile tests, and the original positive source's small selector cap chosen sufficiently small relative to xi. For every composite complete profile choose its smallest literal prime a, of scale A. Then X^.08<=A≲X^.5. Put n=a v with real grouped long coefficient C_v, V≈X/A; no distribution assumption about C_v is used. As in the R28 polynomial-gap argument, choose the canonical actual marked factor and separate the radial and rank/angle cuts. Both coefficients have divisor/log bound and Euclidean square norms O(A X^o), O(V X^o).

Open an arbitrary source numerical selector polynomial at very tiny k, with (k,pX)=1. For fixed chi_k, split the character of modulus pk into its prime-p character and chi_k. On the nonprincipal p-characters the exact R19 calculation applies to the **numeric** C_v just as to a prime sequence. Specifically the short-side orthogonality bound is
```
sum_{p≈P} 1/phi(p) sum_chi≠1 |A_chi|² ≪ P(1+A/P) A X^o,
```
and the primitive multiplicative large sieve on the long coefficient gives
```
sum_{p≈P} 1/phi(p) sum_chi≠1 |C_chi|² ≪ (V+P²)V X^o/P.
```
The outer source log weight costs only X^o. Thus the error on the original p,a,v correlation for fixed k is bounded by
```
X^o sqrt[X(1+A/P)(V+P²)].
```
The expansion of the factor after X is V+P²+X/P+AP, whose four exponents are <=.92,1−2xi,1−rho,1−xi respectively, uniformly on every fixed compact slope band. Choose the tiny selector count exponent below a fixed fraction of the minimum saving. The p=a and p|v center contacts are negligible, as counted in R28; on actual congruence rows p|n would force p|X. For p>a false on some boxes, use orthogonality with the reduced short unit restriction (character values vanish if p|a); subtract the excluded p=a ordinary principal at O(X/P)X^o. No separation into large and small a/p is necessary in the orthogonality estimate. On the principal-p characters recombine the k-characters into the true progression and freeze all but one actual prime factor of v, necessarily of scale >=X^.08; apply prime BV for the tiny modulus k exactly as in R28. The reduced principal agrees with the ordinary hard profile carrier.

Apply this same polynomial comparison to U P_K and to the positive gap polynomial E; its small-principal local product is bounded by the original fundamental lemma/Bonferroni approximation. This is a genuine actual profile law on this source, with arbitrarily small nested relative error. Boundaries likewise use positive polynomial comparisons. No requirement that v has a giant >p is needed.

For example on rho in [.499,.4997], A exponent in [.08,.5], the maximum of the four exponents above is .9997, so the signed arithmetic saving before selector count is .00015; a fixed cap .00002 has strict margin. This covers **all** hard squarefree composite ranks and angular profiles on that fixed lower band, including the R27 formerly unanchored rank-one/2 residuals above .147. The original R19 signed G comparison already covers such fixed-margin slopes below .5, and this complete-profile assertion provides further observations on the actual same measure. It supplies no assertion about the actual prime output itself (there is no short a), the upper branch rho>=.5, or a stripe whose width shrinks with the cutoff parameters. In particular the C.2 spectral approach on this band can be useful for its quantitative distinct arithmetic and fixed selector analysis but must not be counted as an independent signed support deletion when the R19 large sieve already applies.

On the original near-half aggregate, do not delete the whole lower boundary stripe by shrinking xi after fixing insufficient source parameters; R19's order-of-limits warning is unchanged. The strong conjecture remains unproved.
