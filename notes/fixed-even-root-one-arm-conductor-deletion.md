# A one-arm conductor deletion on full square-root dyads

GPT and ZL · 18 December 2026

Let X=N be a fixed even target. Use complete arcs |β|≤.01/X about reduced a/q, with √X/2≤q≤2√X and (q,N)=1. On each side keep the actual q-unit mask. The left sequence is either native five-prime arm on the original physical interval [.001X,.999X]. The right sequence may be any of the bounded native literal charts with fixed rank, bounded multiplicity and a fixed positive lower exponent on every literal prime. Its smoothed primitive explicit formula can be decomposed so that the following two parts, paired against the **full actual left unit arm**, contribute o(H), H=S(N)X/(log X)^2:

1. All right zero tuples from primitive conductors X^.040≤f≤X^.320.
2. All right zero tuples with X^.320<f≤2√X whose largest real part is at least 129/167.

This covers a band of primitive conductors across the full coprime denominator dyad. It is not a sparse denominator estimate. It does not delete the small-conductor terms or the large-conductor terms with all real parts below 129/167, and gives no sign for the entire pairing. The intervals are disjoint at the stated radius. All estimates below also apply to sums of complete arcs at any fixed log-power radius, counted with their multiplicities; a clipping result is not claimed.

## 1. A fixed-target shifted-character Gram bound

For the original left chart, choose the three-slot product p2 p3 d for the positive arm, of exponent at least .484 and at most .499. For the negative arm choose the two-slot product p3 times the last left prime. Its exponent is 1−log_X(p1p2d)+O(1/log X), hence between .464 and .499 up to constant physical-scale factors. Denote the chosen product length by K, and the complementary length by M, with KM comparable to X. Use log dyads and keep the left literal factor intervals exactly. Separate only the radial function of the product, using partial summation and truncated Perron at half-integer endpoints for the hard product gate, with height X^C and log L¹ cost. The error can be taken smaller than any fixed power of X; arbitrary Mellin twists do not change the coefficient norms used below. The left q-unit masks are multiplicative and remain exact. This does not require an energy upper bound for the chosen right zero subprofile to pay any left collar.

For a primitive χ modulo f, with (f,N)=1, finite Fourier inversion by its Gauss sum gives, for arbitrary coefficients c_k on k coprime to f,
    
    sum_(s mod f) | sum_k c_k χ(N−ks) |²
      = sum_(t mod f, (t,f)=1) | sum_k c_k χ(k) e(tN inv(k)/f) |².
    
Conjugating t or χ if the Gauss convention is reversed leaves the estimate identical. By finite Parseval this is at most f times the maximum multiplicity of k modulo f times sum |c_k|². No bound for the distribution of actual primes in progressions is used here.

A nonzero right induced Gauss factor at q requires q=fv with v squarefree and (v,f)=1. Completing the reduced numerator against e(−aN/q) and the left additive phase gives, up to a fixed unit factor, the actual left sum weighted by (f/φ(q)) conjugate(χ(m−N)) c_v(m−N). Expand c_v over j|v. Fix the residue u of k modulo j; the true complementary product variable is then ℓ≡N/u modulo j. The other unit conditions on k and ℓ stay separate. Completion over the long ℓ slot costs O(M/(fj)+1)=O(M/(fj)), since fj≤q and M≥X^.501 up to constants. On the k side the Gram bound has alias multiplicity O(1+K/(fj)) because k is in one residue modulo j and (f,j)=1. Cauchy first in ℓ, then between u classes, uses the permutation u↦N/u on units modulo j and gives for the genuine shifted left sum, before the Ramanujan multiplier j,
    
    O(L^C X sqrt((1+K/(fj))/(Kj))).
    
This bound is uniform in the common β: on the actual radial interval, partial summation of the separated product cutoff against e(βkℓ) costs O(1+X|β|), a fixed log power at the stated widths. The coefficient norms of the two actual products are O(KL^C) and O(ML^C); no progression-distribution claim for either product is required.

For a fixed right continuous zero tuple all of whose real parts are ≤1−a, the sup norm of its transform on these arcs is O(X^(1−a)L^C). After β integration and summation over q in the dyad for its conductor f, the preceding estimate is at most
    
    X^(1−a) L^C (sqrt(V/K)+1/sqrt(f))
      ≪ X^(1−a+.018) L^C / sqrt(f),   V=√X/f.
    
Indeed f/φ(q)≪L^C/v and the ordinary divisor sums of j^(1/2) over j|v cost at most V^(1/2)L^C in the weighted v average. The terms with 1/sqrt(f) cost only a log power. If a nonzero tuple has fewer factors, the same estimate uses its actual maximum real part, not an assumed shared zero between slots.

## 2. Transport from genuine sharp unit coefficients

The right unit expansion is exact: expand the additive phase by characters on units and restore the induced character's unit restriction by squarefree inclusion–exclusion over h|v, (h,f)=1. For fixed h, complete numerator orthogonality leaves weight f/φ(q). Summing in q with q divisible by hf costs O(L^C/h). At a common β the multiplicative large sieve for the actual h-frozen coefficients has factor O(X/h+(2√X/h)^2), at true scale X/h, and their squared coefficient norm is O(XL^C/h). After integration the squared energy is O(XL^C/h³). The number of actual h per q is bounded by the fixed lower exponent and literal rank; every h>1 contains a polynomial-size prime. Therefore the exact unit corrections on the right are power-small in the paired integral, using [global additive energy for the actual left q-unit mask](fixed-even-sparse-all-unit-root-arcs.md#1-exact-unit-mask-and-simultaneous-squared-error-transport). That energy is O(XL^C) by direct inclusion–exclusion on true left prime divisors, rescaling each fixed divisibility by its factor and applying the additive large sieve with the matching reduced denominator and numerator lifts.

The same argument with h=1 restores smoothing and counts prime-power replacement errors globally, not separately in each modulus. The native endpoint and angular collars have squared coefficient norm O(XL^(−A)) for arbitrarily large fixed A by fixing all but a moving literal slot; prime powers induced by replacing prime indicators by Λ/log have a power-small coefficient norm. Thus one may work with smooth separated right factors and exactly held left q-unit masks. All the right primitive reconstructions considered separately in the deletion estimates below are formed from the same smoothed expansion.

At the physical slope X|β|≤.01 or a log power, use a common polynomial Mellin height T=X^τ, with fixed τ arbitrarily small relative to the fixed rank and the margins below. Smooth Mellin-to-additive inversion allows |t|≤T/4 at arbitrary power error (repeated integration by parts); the individual smooth explicit formula then keeps zeros up to T, since the pole and the zero kernels decay in height separation and all log-power shifts fit inside T/4. Thus the reconstructed right tuples have the genuine continuous slot densities u^(ρ−1)du/log u plugged into the same smooth weights at their actual scales. Fixed finite contour terms farther left are power-small by taking the usual fixed contour sufficiently far left; zeros on or to the left of 1/2 can be bounded together by the elementary zero count and the product weight X^(−1/2). To count tuples with largest real part in a fixed mesh cell, choose a slot attaining that part and count its zero by a primitive density theorem, then count the other slots trivially, O(T log X) each. The latter power is arbitrarily small by the choice of τ. No density estimate for correlated zeros is assumed.

## 3. Pay the two conductor ranges

On f≈X^ν, use [Heath-Brown (1979), Theorem 2(2)–(3)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2), whose two exponents are 5/(3−σ) and 20/9 on (F²T^(6/5))^((1−σ)A(σ)+ε). If a=1−σ and .5≤σ≤1, set C(a)=min(10a/(2+a),40a/9). With τ,ε and the fixed mesh sufficiently fine, the cost exponent differs arbitrarily little from
    
    1−a+.018 + (C(a)−.5)ν.
    
For largest real part ≤.5 use a=.5 and C=2 from the elementary count. On [.040,.320], the displayed expression is affine in ν. At ν=.040 its maximum over 0≤a≤.5 is .998 at a=0; at ν=.320 both branches are increasing in a, and its maximum is .998 at a=.5. This pays all tuples on the whole medium-conductor range.

For σ≥129/167, [Heath-Brown, Theorem 3, same page](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2) bounds the primitive count by (F²T²)^(2(1−σ)+ε). Use C(a)=4a. On [.320,.500] and [0,38/167] the same exponent is affine in each variable separately, so the maximum occurs at a corner; it is below .996. Constants in 2√X and arbitrarily small fixed exponent expenses fit the margin. Summing over the fixed mesh and log-power dyads proves the claimed o(H) deletions. Nothing here bounds the remaining dense same-target signed covariance.
