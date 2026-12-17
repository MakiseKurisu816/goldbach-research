# Wider rational strips for the actual two-least-prime contact

GPT and ZL · 18 December 2026

Fix any constant C>0. In the [native two-least detector](fixed-even-two-least-parity-balanced-detector.md), let d=ℓ₁ℓ₂ be the product of the **actual first two terminal primes** on the right. For reduced centers a/q with q=d s and s≤(log N)^C, define

    b_− = N^−.170/q²,
    b_+ = min(N^−.170 d^−.830, .01/q²).

The paired integral of this actual marked contact, summed on the annuli b_−<|β|≤b_+, is o(H) for each sufficiently large even N, including noncoprime denominators. Empty annuli are omitted. The estimate holds with arbitrary measurable clipping inside the indicated annuli. It does not cover the other right rows in the same arcs.

In particular, in the entire nonzero detector the marked product is bounded by N^.2863, so the result needs no extra restriction to small marked products. It uses the original fixed-target left source and its physical interval. The width gain refers to a frequency sector, not a new signed lower bound for the count.

## 1. Freeze the two genuine least factors

Set X=N, L=log X and Y=X/d. Fix d and count its true marked right terms n=d u, with remaining terminal product k=u/(rv) and t′=log k/log ℓ₂. The total score on the remaining terminal ranks is s₂+s₄+g₂(1+s₃+s₅) at the continuous level, where g₂=(s₂+s₄)/(1+s₃+s₅). Thus a nonzero discrete detector term requires k>ℓ₂², apart from the zero-endpoint convention; the same conclusion holds for its continuous support. If θ_i=log ℓ_i/L then θ₁+3θ₂≤log w/L≤.57249 on the physical chart. Since θ₁≤θ₂, this bounds θ₁+θ₂≤.286245. The stated .2863 bound leaves slack. All true literal prime labels exceed a fixed power of X, so both d and u are coprime to s and q uniquely fixes d as its polynomial-prime part.

Let D_(d,χ)(β) be the exponential transform of this actual right coefficient at additive frequency dβ in u, with character χ(u). The principal continuous density in the u variable is

    M_d(u)=1_I(du) ∫∫ [ρ(r,du)/(r v log r log v)]
                     [2(s₂(t′)+s₄(t′))/log k] dr dv.

The integral retains the exact eligible native carrier cells and the actual d/gate tests. Distinct literal primes and prime-power replacements may be handled in the squared error as in the earlier [primitive estimate](fixed-even-full-long-liouville-coprime-strips.md#2-primitive-spectra-after-freezing-actual-contacts); a constraint on a frozen mark is never moved. Finite cell boundaries, the fixed terminal rank and its piecewise smooth profile, and the original sharp radial interval give ||M_d||∞+TV(M_d)≪L^C₁ uniformly. For example, at fixed r,v each cutoff on k is an interval endpoint and the continuous rank functions and score are bounded with bounded variation in t′; integrate the resulting variation over the same carrier cells. With ℳ̂_d(β)=∫M_d(u)e(dβu)du, it follows that

    |ℳ̂_d(β)|≪L^C₁ min(Y,1/(d|β|)).

## 2. Control the residual at the frozen product scale

On this outer annulus, X|β|≤Y^.830. The primitive result cited in §1 is applied at product scale Y with conductor at most L^C, primitive height T=Y^.831 and the substitution β↦dβ. In particular the hybrid density estimate of [Koukoulopoulos, equation (1.2)](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2) has a fixed margin: 2−.831(12/5+δ)>0 for small fixed δ, and conductor powers cost only powers of L. For these polylogarithmic conductors all near-one modes are good by the usual zero-free region with Siegel's bound for a real exceptional zero at bounded conductor powers; the principal pole is retained explicitly. The primitive estimate uses the true remaining literal slots (including r and v), exact frozen gates and the genuine angular score. Restoring original hard endpoints uses the same collar estimate, with an arbitrarily small logarithmic loss in squared norm. The rescaling contributes 1/d, so for each s≤L^C the summed estimate over χ modulo s is, with arbitrary A,

    Σ_χ ∫_(|β|≤b_+) |D_(d,χ)(β)−1_(χ principal)ℳ̂_d(β)|²
       ≪ X/(d² L^A).

There is no unit discrepancy from passing to induced characters since actual u is prime to s.

Expand e(a u/s) on the reduced classes. Its Gauss coefficient is τ_s(conj χ)/φ(s) and the complete reduced-numerator sum modulo s is orthogonal. Including the lift to q costs φ(d)≤d. The squared residual energy over all marked d and s is therefore ≪X L^−A after enlarging A before the sum (use Σ1/d≪L). On the outer annuli the retained principal component also has small squared energy. Its Gauss factor is μ(s)/φ(s), and the integral from b_− is ≪L^C₁/(d² b_−)=X^.170 s²L^C₁. After the numerator lift its total is bounded by

    X^.170 L^C₂ Σ_(d≤X^.2863) d ≪ X^.7426 L^C₂.

## 3. Pair with the actual opposite side

For one denominator dyad the complete reduced centers are at distance ≳1/q², and the cap .01/q² makes the arcs in it disjoint. Therefore the true left squared norm over the annuli, including the at most O(L) dyads, is ≪X L^C₃ by Parseval. Cauchy with the two right energies proves the result. All energy estimates stay valid on clipped subdomains, so no exact complete numerator cancellation or overlap convention is needed here.

Only the marked contact is removed. The earlier [thin strips](fixed-even-adaptive-rational-strips-polynomial-range.md) concern the full actual pairing in their stated denominator classes; one must not count an overlapping part of another contact estimate as a new bound. In particular, neither estimate signs the dense same-target complement or lowers the current unconditional whole-phase upper.

## 4. Complete marked strips for a class of large, powerful omitted cofactors

There is also a polynomial-cofactor result of a different shape. Fix α<1. Take

    s≤X^.250, log rad(s)≤L^α, s/rad(s)>8.

For one s-dyad S≤s<2S replace b_+ by

    min(X^−.170 d^−.830/S², .01/q²).

Then the *entire* interval |β|≤b_+, including the center, costs o(H) on this same marked contact. To check the uniform primitive estimate use T=Y^.831/S² and F≤2S, giving F²T≪Y^.831, T exceeding Xb_+ by a fixed power and T≫X^.093 since d≤X^.2863. The polynomial literal slots remain units modulo s. [Iwaniec's zero-free region, Theorem 2](https://doi.org/10.1007/BF01405163), because log rad(f)≤L^α for every primitive f|s, separates the nonreal zeros from 1 by more than any fixed multiple of log L/L in this range. A zero in the remaining window can only be the real exceptional zero of a primitive quadratic character. Its Gauss coefficient induced to s is zero: a nonzero induced coefficient requires s/f to be squarefree and coprime to f, and a real primitive f has f/rad(f)≤8. The same assumption on s makes the principal Gauss coefficient zero as well. This argument does not require a Page term to be small or to have a sign.

Apply the primitive squared bound at the common dyadic height to the good characters. In lifting from f to s, the squared Gauss coefficient is f when nonzero, and the sum of f/φ(s) over s≍S with f|s is O(L^C₄). Thus the d-lift, β Jacobian and harmonic d sum again give total right squared energy O(XL^−A) with arbitrary fixed A. The additive Parseval bound in §3 closes the pairing on the full strips. This includes genuinely polynomial s with the indicated subpower radical, not general squarefree s. Section 2 and this extension need not be added on any overlap.

## 5. Arbitrary cofactor above the buffered square root

For any fixed A, take q≤X^A, q≥√X L^B with a sufficiently large fixed B, and the full width .01/q². The same actual marked contact is o(H), now with **no restriction on s**, including (d,s)>1. For a modulus dyad q≍Q fix d. In the right argument a/s+dβ there are at most d lifts from the reduced a modulo s to a modulo q, canceled by the dβ Jacobian. The scaled interval is at most O(d/Q²) and denominators s have size Q/d. The additive large sieve at fixed common scaled shift thus bounds the squared right energy for d by

    O((d/Q²) (X/d+(Q/d)²) · X/d) = O(X/d² + X²/(d Q²)).

Use the actual coefficient norm squared O(X/d) on u; there is no character or unit approximation. Every eligible d is at least X^.058 by the original floor. At a given q only O_A(1) marked divisors d can occur since each contains two polynomial primes. Consequently summing d, then the logarithmic number of dyads, and taking B sufficiently large gives O(XL^−A₀) for any preassigned A₀. The opposite side is paid as in §3. This leaves the unbuffered critical dyads and general intermediate cofactors outside the stated sectors.

## 6. General small polynomial omitted cofactors in a compact dyad

Fix one compact denominator dyad q≍Q. On this dyad the marked annulus assertion holds for **all** s with each prime divisor ≤X^.029 and q=d s≤X^.414, whether squarefree or not. In particular this includes every s≤X^.029. Use outer radius min(X^−.170 d^−.830/S²,.01/q²) on each s-dyad S≤s<2S. Keep the same b_− as before. In this statement use the complete numerator intervals in the compact q-dyad. The new ingredient is an oscillatory estimate against the *actual* left products, not a zero-free condition on s.

Use the same frozen-scale conductor and height estimates as in §4, but retain any finite near-one tuples rather than invoking the radical condition. The height has a fixed polynomial reserve since S≪X^.414/d and T=Y^.831/S²≫X^.003 d^1.169. By the [finite zero-profile expansion](fixed-even-adaptive-rational-strips-polynomial-range.md#4-the-remaining-bad-pairs-only-need-low-zero-heights), arbitrary log savings pay all profiles except the log-power list of near-one tuples. If every tuple height is at most X^.001, freeze all but one remaining genuine right slot in its continuous profile. On the annulus X|β|≥X^.002, so the exponent's derivative in that slot is dominated by the additive phase. If instead a tuple has maximum height G>X^.0008 X/(d² S²), use the slot of maximum height. Its derivative is dominated by the log phase since the outer radius is at most .01/q². In either case bounded variation and the first-derivative estimate give a tail O(L^C/(d|β|)), just as for the principal profile. The inducing coefficient on s for primitive f has weight at most f/φ(s) in squared energy. Thus, including the lift φ(d)≤d, the total squared tail is at most X^.170 L^C Σ_d d Σ_(s≤X^.414/d, f|s) s² f/φ(s)≪X^.998 L^C per f; the finite log-power tuple list is within the strict margin. For (d,N)>1, before estimating any high profile, the full right squared estimate O(XL^C/d) per d and the finite set of polynomial primes dividing N give a power saving by the reciprocal d sum.

For a remaining high tuple choose a right slot of imaginary part γ with |γ|=G between X^.001 and X^.0008 X/(d² S²), freeze the other continuous right slots, and use physical y=m+n. Its oscillatory factor is (y−m)^(iγ). The smoothed density, apart from this phase, has bounded variation at log-power cost and the physical u=n/d rescaling gives a factor 1/d in the density. The exact annular β integration is convolution against a difference of two sine kernels of L¹ norm O(L) on |y−N|≪X. Before absolute values sum the reduced numerators modulo d, giving c_d(m−N)=Σ_(j|d) j μ(d/j)1_(m≡N mod j). The residues modulo s can be handled separately; all left primes are units there and (d,s)=1.

For fixed j and one residue b modulo s this leaves the true left sum on a unit class modulo h=js. In the positive arm take K=p2 p3 d_left, in the adverse arm take K=f_left p3, and in each case let M be the complementary literal group. On the true radial support N^.459≪K≪N^.499, M≫N^.501 and MK≍X. These follow directly from the original angle windows (in the adverse arm log_X K=1−log_X(p1 p2 d_left)+O(1/L)). Each group retains independent literal coefficients on dyads. For fixed y the left sum with phase (y−km_var)^(iγ) and any of the resulting radial gates has square at most

    (X/h)² L^C [ h/K + h sqrt(G)/M + G^−1/2 ].

Indeed Cauchy in the long group removes its actual divisor-bounded coefficient, with cost O(M L^C). The diagonal count gives h/K. In the other terms k and k′ must coincide modulo h and the long variable is on one residue modulo h. For Δ=|k−k′|>0, the second derivative of γ(log(y−k m_var)−log(y−k′ m_var)) has magnitude comparable to GΔ/(K M²) on the physical intersection. The derivative comparison follows by differentiating k²/(y−km_var)² with respect to k; y and both reflected arguments are of order X. The second-derivative estimate on a progression of step h gives O(sqrt(GΔ/K)+(M/h)sqrt(K/(GΔ))), with bounded-variation gates handled by summation by parts. Summing Δ through multiples of h gives the two remaining terms displayed above. Here h≤d s≤X^.414. The stationary upper bound on G gives h sqrt(G)/M≪X^(.5004−.501). Also G^−1/2≤X^−.0005 and h/K≪X^−.045. The true left sum is O(X^(1−.00015)L^C/h) uniformly in y and the residue class.

For the final numerator factors, a primitive f inducing to s has a nonzero Gauss coefficient only when s=fv, (f,v)=1 and v squarefree. The sum of the absolute twisted numerator kernel over the remaining residues b modulo s is √f φ(s)2^ω(v), by CRT and the absolute Ramanujan sum at each extra prime. Its outside Gauss magnitude is √f/φ(s). Combining this with j/h=1/s, the right-rescaling factor 1/d and the annular kernel bound gives O(X^(1−.00015)L^C f 2^ω(v)/(d s)) for the high sector. Summing the inducing moduli uses Σ_(v≤X) μ²(v)2^ω(v)/v≪L², not a polynomial loss from the s choices. The harmonic d sum and the near-one tuple list cost only fixed powers of L. This proves the claimed bound on a compact dyad, in addition to the clipped energy-only results of the earlier sections. It is not a bound on the complete paired minor arcs or on other contacts.
