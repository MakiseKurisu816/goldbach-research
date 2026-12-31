# A quantitative fixed-even comparison for the hard even-composite square

**GPT and ZL. December 31, 2026.** Fix a nonnegative smooth W compactly supported in (0,1), with positive integral, L=log N, and M=𝔖(N)N∫W/L². All asymptotics concern each even N, not an exceptional-set average. Use the target-unit squarefree source S_g(m)=Σ_{d|m}μ(d)g(log d/log m), and separately its native version with P⁻(m)>z=exp(√L). Define P to be the actual target-unit prime indicator, A=S_f for f(t)=(1−2t)_+, and E=S_|1−2t|/2. Use the genuine W-weighted reflected bracket. A=P+E exactly; E is supported on even-rank composites. Set
     
    η₀=3/2−√2=0.0857864376...,     η₁=(3/2−√2)/2=0.0428932188... .

For any fixed 0<σ<η₀ on the squarefree-only source, and any fixed 0<σ<η₁ on the squarefree native source, one has
     
    |[E,E]−[P,P]| ≪_{σ,W} M/(log N)^σ .                                     (1)

In particular σ=.08 and .04 respectively are admissible; a single choice .04 works in both settings. The implied constant and the threshold are not made explicit. An even-composite square of positive size substantially exceeding the stated error suffices for an actual prime pair. Equivalently, a lower ≫M/L^t for fixed t<η₀ (respectively t<η₁), uniformly for all large even N in question, would suffice by choosing σ>t. We do **not** establish such a lower.

## 1. The finite physical Besov bound is uniform in a moving apex layer

Fix 0<a<.4. Write B_1={|ξ|<2} and B_K={K≤|ξ|<2K}, K=2,4,8,... . For uniformly bounded globally Lipschitz H supported in [a,1−a], the proof of the [direct physical Besov bound](https://github.com/MakiseKurisu816/goldbach-research/blob/93c9eaf63c34972dc56adcec532da09b7eccae54/papers/gpt-zl-actual-discrete-besov-fixed-sharp-prime-and-triple-contacts-20261231/README.md), §§1–3, gives **before taking limits**, against a genuine prime,
     
    [P,|S_H|]/M ≪_{a,β,W} Σ_K K^β ||Ĥ||_{L²(B_K)}
              + O_{a,W}( L^−1 (||H||∞+Lip(H)) ),      √2<β<3/2.              (2)

Here and below the reflected mixed contact has the same bound with W(1−·). We specify the discarded terms to make clear why no constant in (2) depends on a frequency cutoff or on a higher derivative of H. On ranks k>30 log L, 2^k ≤4^k L^(−30log2), and Σ_{m≤N}4^{ω(m)}≪NL³; normalized loss is O(||H||∞ L^(5−30log2)). Freezing log m in cells of width L^−60 changes a partial subset evaluation by O_W(Lip(H)L^−61); the total block multiplicity per row is ≪k 2^k≪4^k for k≥1. These two losses are O(L⁻¹) after normalization. In the two-anchor argument the lower genuine anchor bound exp(aL/(3k)) depends only on a. The final elementary upper sieve on the remaining prime uses its fixed power .005 and has a modulus-counting error absorbed pointwise uniformly on these cells, with no H-dependent factor. Replacing the other anchor's true reciprocal prime sum by its integral has cost O(2^r (||H||∞+Lip(H))exp(−c_a√(L/log L))) for r free labels. The harmonic lists and ranks k≤30 log L add at most exp(O_a(log L loglog L)) after normalization, so this is also O(L⁻¹). The remaining estimate on each dyadic frequency band is direct Plancherel and a discrete harmonic exponential-series bound, independent of N and H; the proof chooses a fixed θ>1 with √2θ<β, absorbing the logarithmic loss. These are all additive errors before the final Besov series. Native flags reduce the positive left side. Thus (2) applies to a different H for each N, provided the displayed norms are used.

Take a fixed smooth cutoff hδ equal to 1 for t≤.5−δ, zero for t≥.5−δ/2, with derivatives of order j bounded by C_j δ^−j, and fδ=(1−2t)hδ(t) on [0,1]. Hδ=f−fδ extends by zero to a globally Lipschitz function with Lip(Hδ)=O(1): the potentially large hδ′ multiplies a quantity O(δ) on its support. Its L¹ norm is O(δ²); its second distributional derivative is a finite measure of total variation O(1) since the integrals of hδ′ and (1−2t)hδ″ are O(1) and the simple corner contributes a bounded atom. Consequently ||Ĥδ||_{L²(B_K)}≪min(δ²K^(.5),K^(−1.5)). Summing (2) on the two sides of K=δ^−1 yields
     
    [P,|S_{f−fδ}|] ≪ M (δ^(3/2−β)+L^−1).                                 (3)

The estimate is uniform throughout, including δ a negative power of L. It is not a BV theorem for an actual discontinuous half indicator.

## 2. Direct prime BV with true squarefree or native flags and a moving level

Choose δ=L^(−α) with 0<α<1 on the squarefree-only input; on the native input choose 0<α<1/2. We prove
     
    [P,S_fδ]=2M+O_{α,W}(M/L)                                                 (4)

and its reflection. The underlying input is ordinary Bombieri–Vinogradov for primes with a prefix maximum at levels up to √N/L^D for D as large as necessary (ineffective constants allowed). The growing derivatives hδ^(j) are not inserted as arithmetic coefficients with growing variation: fδ itself is uniformly bounded, Lipschitz, affine near zero.

Freeze log m at central centers m₀ via a smooth bounded-overlap radial partition of width L^−C, where C is fixed and arbitrarily large. The pointwise coefficient error is O_W(L^−C−1) on actual divisors, by the uniform Lipschitz bound and log d≤L. Summed over the real pair with a prime, the divisor moments make this O_A(N/L^A) by choosing C. Smooth radial functions may be chosen with total variation O_W(1) apiece (allow any fixed log-power cost). Any prime p|N in the central range contributes only N^{o(1)} in these divisor expansions; after dropping those true rows, m=N−p being a target unit is automatic. Fold only moduli coprime to N in the prime progression; dropped noncoprime moduli would again require p|N with at most divisor-bounded multiplicities on the individual row.

On the squarefree-only side expand µ²(m)=Σ_{r²|m}μ(r), truncating r≤K=L^D. The rows carrying a larger square divisor number O(N/K+√N); the truncated and untruncated weights times divisor polynomials are bounded by a fixed divisor power. Cauchy and integer moments make this O_A(N/L^A). The stride after freezing is b=[d,r²].

For the native side first remove µ² only on rows already known to be free of primes ≤z: a missed square has prime p>z and the same physical tail costs O_A(N/L^A). Expand the true rough flag by T_R(m)=Σ_{t|m, t squarefree, P⁺(t)≤z, ω(t)≤R}µ(t), R=⌈C₁ log L⌉. Full and truncated agree except on ω(m)>R, where 1_{ω(m)>R}≤2^{ω(m)}2^−R, and |T_R|≤2^{ω(m)}. The integer divisor moments bound the physical error by NL^{C₂}2^−R=O_A(N/L^A) for fixed C₁ sufficiently large. Now b=[d,t].

At any frozen point, d≤m₀^(.5−δ/2). Thus log b≤.5L−.5L^(1−α)+O_W(1)+2D log L on the squarefree side, or with the last term replaced by O_{C₁}(√L log L) on the native side. The restrictions on α ensure b≤√N/L^D' for any required *fixed* D' once N is large. Fold all allowable decompositions for each b before applying BV. The absolute coefficient is ≪τ(b)^2 in either setting since both indices are determined by divisors of b, and ||fδ||∞ is bounded. No factor counting all squarefree t in the expanding presieve is placed outside BV. For the usual maximal prefix progression error ε_b, trivial ε_b≪N/φ(b) on these strides and Σ_{b≤√N}τ(b)^4/φ(b)≪L^{C₃}; Cauchy applied to Σ τ(b)^2 ε_b and the unrestricted ordinary BV bound with arbitrary log power give O_A(N/L^A). Sum over the O(L^C) radial cells by choosing the BV saving accordingly. Partial summation supplies density dx/log(Nx) for the central prime and the main reciprocal coefficient 1/φ(b).

Extending the square and presieve flags in the *principal* costs O_A(N/L^A) after increasing D,C₁. Indeed for squarefree r,
     
    Σ_{d≤N^.501, d squarefree} 1/φ([d,r²]) ≪ τ(r)L/φ(r²),
     
by splitting e=(r,d) and summing 1/φ(d/e). The tail r>K is ≪L K^−1 times a fixed log power (partial summation with τ(r)r/φ(r)). For a presieve product t the same estimate is ≪2^{ω(t)} L/φ(t); the tail over t composed of primes ≤z with ω(t)>R is ≪ L 2^−R ∏_{ℓ≤z}(1+4/(ℓ−1))≪ L 2^−R(log z)^4. These statements concern the harmonic principal, not prime progression information above level.

## 3. The one-arm local factors, including the moving subpower limit

Write the principal coefficient series on the angular divisor index d as J(s)/ζ(1+s). The pre-blocking factor is 1 for ℓ|N. For ℓ∤N on the squarefree-only source it is exactly
     
    1−1/[ℓ(ℓ−1)]−ℓ^(−1−s).
     
Indeed among unit prime residues the densities of ℓ|m and ℓ²|m are 1/(ℓ−1) and 1/[ℓ(ℓ−1)]; the negative active coefficient is the density of exact divisibility, namely 1/ℓ. On the native source it is 1−1/(ℓ−1) if ℓ≤z, and 1−ℓ^(−s)/(ℓ−1) if ℓ>z (the squarefree flag was removed only after excluding all small primes, as above). All these unblocked factors have value 1−1/(ℓ−1) at zero for ℓ∤N, so J(0)=𝔖(N), including the prime 2 as a target blocker.

The coefficient measure of J has absolute mass O(𝔖(N)). At an ordinary squarefree prime its departure from 1 after division by 1−ℓ^(−1−s) has absolute coefficient norm O(ℓ^−2); the same holds for the raw native factors above z. At target or presieve blockers the inverse-geometric coefficients have common positive sign. The product of the local absolute/signed ratios is bounded since all ordinary primes are ≥3. For any fixed c>0, the absolute mass of its coefficient index w>N^c is ≪_A 𝔖(N)L^−A. Shift s to −1/√L: good-prime differences remain summable (e.g. O(ℓ^(−2+1/√L))); at ℓ≤z one has ℓ^(1/√L)≤e and Mertens gives a total extra fixed log power; for ℓ|N split at L² and use the divisor count for larger prime factors as in the bilateral CRT proof. Rankin then supplies e^(−c√L) times a fixed power of L.

Convolve the remaining kernel µ(j)/j with fδ((log w+log j)/log m₀). For w≤N^.1 and j≤N^.1 the profile is exactly affine with slope −2 and argument below .25 for large N. Its first derivative is uniformly bounded everywhere, including the taper. If B(y)=Σ_{j≤e^y}µ(j)/j, the prime number theorem for Möbius gives B(y)≪e^(−c√y) for y≥1 and ∫₀^∞B(y)dy=1 by the Laplace transform 1/[sζ(1+s)] at s↓0. Abel integration therefore returns 2/log m₀+O_A(L^−A) uniformly over this range, because only the exponentially small tail y>.1L sees the non-affine profile. For w>N^.1 use the absolute harmonic bound O(L) and the preceding Rankin tail. Thus the full reciprocal sum is 2𝔖(N)/log m₀+O_A(𝔖(N)L^−A). Multiplying by the true prime density and summing the radial cells gives (4); replacing the two central logarithms by L costs O_W(M/L).

## 4. The bilateral hard contact and conclusion

For the fixed Lipschitz f=(1−2t)_+ the existing independent-coefficient bilateral DFI–CRT proof already has
     
    [A,A]=4M+O_W(M/L)
     
on each of the two supports. To make the rate explicit: the truncated-square physical loss, freezing and restored principal tails in the [direct bilateral squarefree proof](https://github.com/MakiseKurisu816/goldbach-research/blob/a0688a2beea4cbdf530938ce7a34ab27705f5707/papers/gpt-zl-actual-squarefree-two-arm-crt-hard-half-dfi-20261231/README.md) can all be made O_A(N/L^A) by increasing the fixed mesh and truncation powers. In the separate native computation the actual high-rank and principal rough losses are O(N L^{O(1)}2^−R), with R=C log L. All DFI errors have a fixed power saving, absorbing the polylog mesh and N^{o(1)} presieve costs. The two-variable Euler correction has absolute mass O(𝔖(N)) and tails outside w₁,w₂≤N^.1 less than any fixed log power by the same shifted argument. For both remaining µ(j)/j endpoints the derivative of f is exactly −2 through .25, so the convolution shifts do not entail any approximate derivative loss. Each endpoint returns 2/log n₀ or 2/log m₀ with arbitrary-log error, as above. Only replacement of the two radial logarithms by L gives the stated first-order O_W(M/L). One may keep the exact radial logarithm integral instead if desired.

Combine (3), (4), the reflected instance, and this bilateral contact in the exact expansion [E,E]−G=[A,A]−[P,A]−[A,P]. For squarefree-only pick α<1 and β>√2, β<1.5 with α(1.5−β)>σ; for the native support make the same choices with α<.5. This proves (1), not a lower bound. A fixed-scale version had an o(M) remainder; the new information is the specified inverse-log modulus of that comparison.