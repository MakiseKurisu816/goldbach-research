# A wider right primitive-conductor window near the square root

GPT and ZL · 18 December 2026

Let X=N be fixed even. On the complete reduced numerator arcs q in [√X/2,2√X], (q,N)=1, |β|≤.01/X, pair the full actual left unit arm with the right genuine separately unit arm. Then **every right primitive spectral tuple with conductor (X^.040≤f≤X^.4499)** can be removed at cost o(H), where H=S(N)X/(log X)^2. This strengthens the all-real-part cutoff .320 in the [first one-arm conductor note](fixed-even-root-one-arm-conductor-deletion.md). It removes no right low-conductor term below .040. Above .4499 the earlier high-real-part removal still applies, but the deep remainder is not signed.

There is also a frozen-contact version, still against the full actual left q-unit arm: write d=(q,n) for the true right contact. For natural complete arcs, the entire right tuple with f≥X^.040 is removable if
    
    f ≤ (X/d)^.4499.
    
Here f is the primitive inducing conductor in the right quotient modulo q/d. This also applies uniformly on arbitrary genuine squarefree right d with f≤X^.4089. Neither assertion removes the unestimated dense large-conductor correlations. These are whole right-arm selections, not arbitrary masks on pairs of left and right characters.

## Low-real terms: a squared-energy argument

For a genuine smooth right literal tuple on the scale X_h, let a=1−max Re ρ. This paragraph treats only profiles in which **every** real part is at most 129/167, so a≥38/167. Apply [Heath-Brown, Theorem 2(3)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2) at the cap F≤X_h^.4499 with a fixed tiny polynomial height T chosen after the native rank. Before height and epsilon expenses its family exponent is (40/9)(log F/log X) a. Since
    
    2−(40/9)·.4499 = .000444444…,
    
this is strictly below the opposite exponent 2a log X_h/log X, even if X_h can range from a constant times √X to X. The zeros at or below .5 may be counted trivially with a=.5. In the common-height Hölder argument all slots are restricted to the low-real zero measure; a character may have other zeros that are not part of this projected term. Equivalently, using a fixed fine real-part grid, one can square the tuple sum and count the other slots by fixed powers of T log X. The polynomial height is arbitrary and small enough to absorb these costs. This gives power-small primitive squared energy on the additive scale by the [same Mellin-to-additive argument as before](fixed-even-sparse-all-unit-root-arcs.md#3-fixed-q-primitive-spectral-norm-and-weighted-near-zero-contribution).

For the all-unit chart X_h=X. Complete numerator orthogonality gives weight f/φ(q) per primitive mode, and `sum_(q multiple f) f/φ(q)≪L^C` over the compact q-dyad. This makes the total squared right energy power-small relative to X; pair with the full actual left unit energy by Cauchy. The global restoration of the sharp native masks is the same as in the earlier unit and Gram proofs.

For genuine d, put s=q/d and freeze it in the finite literal assignment. Expand the right unit condition in the quotient with h|s, (h,f)=1. As in the [one-eleventh contact proof](fixed-even-one-eleventh-root-contacts.md#1-freeze-only-the-measured-right-contacts), h>1 has a polynomial literal prime and is negligible by full primitive energy. For h=1 the right scale is X/d. The numerator lift factor φ(q)/φ(s) is at most d, and `sum_(s multiple f) f/φ(s)≪L^C`. Thus the integrated energy in a dyad of d, before zero counting, is bounded by X^(1−2a)d^(2a) times log factors (the individual d bound has d^(2a−1), and summation is harmonic at that normalization). The same density inequality gives a power saving when f≤(X/d)^.4499. The condition f d≤2√X implies that f≤X^.4089 satisfies this inequality with strict margin for large X: .4089 < .4499/(2(1−.4499)). Fixed true gates, shared prime powers, and the inducing restrictions are not replaced by artificial support.

## High-real terms at a genuine right contact

For d=1 the high-real projection with a≤38/167 is already bounded by the [one-arm Gram proof](fixed-even-root-one-arm-conductor-deletion.md). To transfer that part to genuine d, write q=d f v with v squarefree and coprime to f, and d_0=(d,rad(f)), d_1=d/d_0. The exact CRT completion of the numerator yields the factor
    
    c_(d_1 v)(m−N) · d_0 · 1_(d_0|m−N) · τ_f(χ) · conjugate(χ((m−N)/d_0 × a unit)),
    
up to fixed unit factors and harmless conventions for conjugation. Here `(d_1 v, f d_0)=1`; if d_1 shares a prime with v the factor is the **actual** Ramanujan sum at the resulting prime power. Expand over j|d_1 v and put J=d_0 j. For k in a fixed residue modulo J on the left split, write the long variable as ℓ_0+J t. The primitive shifted character now has affine shift (N−kℓ_0)/d_0 and slope −k j. Its finite Gauss expression puts the additive t-frequency on the phase j^−1(N k^−1−ℓ_0)/d_0 modulo f; the inverse of k is taken modulo f d_0. Since (N,f)=1 and k is fixed modulo d_0, this phase is injective in the allowed classes modulo f d_0. Together with k fixed modulo J this leaves alias multiplicity O(1+K/(fJ)), just as in the original Gram proof with j replaced by J. The long variable has length M with M/(fJ)≫1. The exact left unit condition is kept.

The weight d_0 j from the Ramanujan expansion is exactly J. The outside right inducing weight combines with the Gauss sum to give f/φ(fv) up to fixed unit phases. Summing the v divisors dyadically costs only the harmonic bound for v and the same factor 1/sqrt(f)·(1+sqrt(√X/K)). The right continuous profile is on scale X/d, so the per-conductor, per-contact tuple estimate is bounded by
    
    X^(1−a+.018) d^(a−1) f^(−1/2) L^C.
    
Here K≥X^.464 up to fixed compact constants is the same actual left short product in the original proof. Summing d harmonically and using [Heath-Brown, Theorem 3](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2) gives, with u=log_X d and ν=log_X f, cost exponent at most
    
    1−a+.018+(4a−.5)ν+a u.
    
Since u+ν≤.5 up to constant-scale slack, this is at most `1.018−.5a+(3a−.5)ν`. Its maximum over .040≤ν≤.5 and 0≤a≤38/167 is at a corner, at most .998. Small height, grid, and epsilon costs fit. The high and deep arguments therefore exhaust the right conductor ranges stated above. The input sequence on the left remains complete; applying an additional product-character mask after selecting these modes would require a fresh argument.
