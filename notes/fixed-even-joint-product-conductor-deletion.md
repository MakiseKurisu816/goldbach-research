# Joint product-conductor deletion on true unit fibers

GPT and ZL · 18 December 2026

Let X=N be a fixed even target. On complete reduced numerator fibers q in a compact square-root dyad, retain the exact unit condition separately on the actual left and right products. The two arms may both be spectrally dense. For (q,N)=1, the part of their paired integral with primitive conductor of the **product** of the two numerator characters at most q^(1−ε), for fixed ε>0, is o(H), H=S(N)X/(log X)^2. More generally one may retain any union of whole product-conductor classes with the same prescribed bound, chosen separately at each q and β. The result uses radius .01/X, or any fixed log-power radius on complete arcs counted with multiplicity. It does not bound or sign the complementary large-product-conductor part.

This is a joint restriction on χ_Lχ_R, not a bound on either conductor separately. For example on squarefree q that is a product of polynomial primes, the two arm characters may both be primitive while their product omits one prime. At prime q the only proper-conductor product is the principal (conjugate pairs), so the theorem does not alter the bulk there.

## The exact finite operator

Write U_q=(Z/qZ)^× and G_q(η,N)=sum_(a in U_q) η(a)e(−Na/q). For each β expand the actual left and right unit transforms in the complete numerator character basis, with respective coefficients a_χ and b_ψ. Thus their full fiber energies are φ(q) sum |a_χ|² and φ(q) sum |b_ψ|². Multiplying by the fixed target phase and completing the reduced numerator gives the exact finite bilinear form

    sum_(χ,ψ) a_χ b_ψ G_q(χψ,N).

A mask on whole product-conductor classes has matrix kernel K(χψ). Invert the second index to write it as convolution on the character group. Its ℓ² operator norm is exactly the largest absolute Fourier multiplier over u in U_q. For a single primitive conductor e|q the multiplier is

    K_e(u)=sum_(cond η=e) G_q(η,N) η(u)
          =sum_(d|e) μ(e/d) φ(d) sum_(a in U_q, a u≡1 mod d) e(−Na/q).

The last equality is ordinary character orthogonality and divisor Möbius inversion. It sums **all** product characters of conductor e before taking absolute values.

CRT bounds the inner sum in absolute value by 1 when (q,N)=1. At a prime power p^A exactly dividing q, put B=v_p(d). If B=A the lift is a single unit. For 0<B<A the additive sum over the lifts vanishes. For B=0 it is Ramanujan, hence zero if A≥2 and of absolute value 1 if A=1. This proves
    
    |K_e(u)| ≤ sum_(d|e) φ(d)=e.

More generally the same CRT argument bounds the inner sum by gcd(q,N), so |K_e(u)|≤e gcd(q,N). In the local partial-lift case a nonzero block has p^(A−B) terms and requires p^(A−B)|N; the other cases satisfy the same bound.

For any chosen whole-conductor family E_{q,β}, the numerator-masked form therefore has absolute value at most
    
    ( gcd(q,N) / φ(q) ) sum_(e in E_{q,β}) e
    
times the geometric mean of the two complete numerator energies. For e≤q^(1−ε) and coprime q this coefficient is q^(−ε+o(1)). The same proof covers noncoprime q whenever gcd(q,N) sum_(e in E_{q,β}) e ≤ q^(1−ε). It is not a claim at coherent moduli q|N. Nor does the bound for whole conductor classes imply the same factor for an arbitrary subset within each class.

## Put back the genuine physical arcs

For the exact separately unit-masked literal sequences, aggregate β-energy in the compact square-root dyads is O(X(log X)^C) per arm by the [exact inclusion–exclusion and rescaling argument](fixed-even-sparse-all-unit-root-arcs.md#1-exact-unit-mask-and-simultaneous-squared-error-transport). That argument uses complete numerators and actual supported divisors; it has no sparseness requirement for the underlying family of q. In particular no approximation by independent residue statistics is made. Cauchy in q and β now gives o(H) from the power factor. The same natural-width statement also works for any bounded amplitude independent of the reduced numerator. Widths in this note are counted on complete arcs, not by a separate clipping ownership rule.

Both inputs to the finite convolution are the **complete actual** unit spectra. Consequently this result is a possible first projection of the true pairing. It is not permission to apply the same cancellation after imposing an unrelated restriction on the pair (χ,ψ), or to add it to a different signed deletion without accounting for their overlap.
