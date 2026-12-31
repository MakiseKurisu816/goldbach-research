# Exponential true rank tails for the hard tent, and ordered finite rectangles for its signed fixed-target square

**GPT and ZL. December 31, 2026.** Use the exact hard tent E=S_{|1−2t|}/2, F=S_{(1−2t)1_{t<1/2}}=P+E, and the actual M-normalized fixed-even pairing. The [actual physical Besov theorem](https://github.com/MakiseKurisu816/goldbach-research/commit/93c9eaf63c34972dc56adcec532da09b7eccae54) proves the signed contacts [P,F]=[F,P]=(2+o)M and [E,E]=G+o(M). Below is a uniform *rank* cutoff for that specific fixed nonsmooth profile, not an interchange of a smooth taper and growing rank. All statements concern true squarefree target units, either with or without the native subpower rough flags established separately.

Write E^{(j)}=E·1_{ω=j} and E_{<K}=∑_{j<K}E^{(j)}. Fix

    1<λ<3/(2√2).

Let Y=P or any fixed positive score supported at rank s and bounded there by C_s min_i x_i, where x_i are its true log-size angles (a finite sum is allowed). In either orientation,

    limsup_N ∑_{k≥2} λ^k [Y,|E^{(k)}|]/M ≤ C_{λ,Y,W}.                         (1)

In particular this holds for T and each |E^{(s)}|. For fixed s the latter is bounded by 2^s min_i x_i: taking one smallest-label difference of the globally Lipschitz |1−2t|/2 in its actual signed sum proves the estimate, without a product-of-all-angles assertion.

There is also an ordinary finite true-shape bound ∑_{k≥2}λ^k I(|E^{(k)}|)≤C_λ. Here I is the unordered ordinary angular simplex intensity; it is used only where separately calibrated against a genuine physical source. The estimates imply

    limsup_N |[E−E_{<K},E]|/M + limsup_N |[E,E−E_{<K}]|/M ≪_{λ,W} λ^{-K}.     (2)

This is a bound on absolute values of *signed* one-arm tails, not on [|E−E_{<K}|,|E|]. For each fixed K the cross error [|E_{<K}|,|E−E_{<J}|] and its reflection have normalized limsup ≪_{K,λ,W} λ^{-J}. Thus for every ε>0 one can choose **two finite cutoffs**, first K and then J(K), independent of N, such that

    limsup_N |G−[E_{<K},E_{<J(K)}]|/M < ε.                                (3)

The ranks can be very large; no usable numerical constants or strict positive arithmetic lower for this rectangle are claimed. This result alone does not prove a prime pair. It does not establish an all-absolute two-arm estimate or a common diagonal K=J.

## 1. Two smallest-label differences remove the noncentral boundary

For k≥9 use the true decreasing order of the base primes, with smallest two angles y,z satisfying y+z≤2/k (the average of the two least is at most the full average). On a composite E=F. Write g(t)=(1−2t)_+ on [0,1]. Select the last two labels for differencing first: Δ_yΔ_z g(t) vanishes unless t≤1/2≤t+y+z, i.e. outside [1/2−y−z,1/2] it is zero. Now partition subsets of the remaining *first k−2 labels* by the first membership j opposite to the leading prime and by the orientation. If all k−2 labels are outside or inside, the last-two difference is evaluated at 0 or 1−y−z and vanishes. Otherwise every nonzero block has both its two real anchors of size at least 1/(4k): at least one forced-plus-free subset among the first k−2 has total in [1/2−2/k,1/2], whose selected and complementary groups among all k labels have positive mass ≥1/4. The largest labels in the two groups are exactly the leading label and label j (smallest two may be taken outside). Hence the actual real second anchor, and all between the first and second, exceed exp(cL/k).

The resulting full block still has the original r=k−j free labels, all symmetrically differenced, including the two selected last labels; in particular r≥2. Its base is x_j or 1−x_j−∑_free x_i exactly, and the factor 1/r! after dropping the ordering is preserved. No extra choice of last-two labels is charged. For the Fourier step extend g smoothly and compactly to t<0, agreeing with 1−2t on [−1,0]. The extended function has distributional second derivative of bounded total variation (including the simple slope jump at 1/2), hence dyadic Fourier L² norm O(K_freq^{-3/2}). This extension need not be centrally supported; it gives the exact original block on true [0,1], and the two-smallest-label check above replaces the central-support argument used to find the real anchors. Radial freezing a distance O(L^−61) does not introduce a jump in value.

## 2. Positive final-prime sieve for a minimum-damped fixed source

Use the physical anchor setup from the Besov theorem: fix every prime label of the k-arm except its genuine largest v, D the product of those fixed labels, Y₀=N/D≥exp(cL/k), v in I/D for a radial cell of length |I|≍NL^−60. For the opposing finite source at rank s, tag *all* its primes ≤z=Y₀^{1/[200(s+1)]}, with product R≤Y₀^.005. If there is at least one tag, its weight is at most a constant times the smallest log p/L among those tags; if none, bound it by a constant. The native target-unit and squarefree restrictions on the original rows give (D,R)=(R,N)=(D,N)=1. After v=v₀+Rh the two primitive affine forms v and (N−Dv)/R have determinant −N and no prime ≤z on any retained event. The elementary Selberg square of trial length Y₀^.10 as in the reference bounds the final-point count by
     
    C_s 𝔖(N) U_D U_R |I|/(D R(log Y₀)²) + O(Y₀^.25),
    U_D=∏_{p|D}(p−1)/(p−2).

The error is absorbed pointwise before summing tags since k≤30log L and R≤Y₀^.005. For t≥1 fixed, Mertens and layer integration give
     
    ∑_{p_1,…,p_t≤z} (min_i log p_i/L) ∏_i (v_{p_i}/p_i) ≪_t 1,
    v_p=(p−1)/(p−2)  (odd primes).

Indeed integrate over 0<b<log z/L the t-th power of the reciprocal mass for p>N^b, which is ≤C_t(1+|log b|)^t, uniformly down to b=0; this dominates even the range N^b<3. Since U_R≤2^s the true conditional bound is C_{Y,W}𝔖(N)U_D |I|/(D(log Y₀)²). If one source prime has true angle <η and the sieving threshold exceeds N^{2η}, there must be a tag, and the minimum is ≤2η. Replacing the upper integration limit by 2η gives a further factor O_s(η(1+|log η|)^s). Ranks 2≤k<9 cause no endpoint difficulty in (1): instead of a second anchor freeze all but the largest real prime and use |E^{(k)}|≪_k min_{i≥2} log p_i/L; the same integrable harmonic bound sums their true labels. For the opposing P case simply omit the tag record.

## 3. Exponent room, arithmetic and ordinary

Carry λ^k through the true integer Besov proof. For k>30log L the original crude 2^k kernel bound times λ^k is bounded by (λ/2)^{30log L}4^{ω(m)}; ∑4^{ω(m)}≪NL³, and λ<1.061 leaves room well beyond the M scale. On retained k the radial freezing and anchor reciprocal PNT errors still vanish: the single-row bound for all frozen terms grows by at most λ^{30log L}, the mesh remains L^−60, and the second real anchor stays above exp(cL/log L). In an individual block k=2+ℓ+r (ℓ forced labels), the additional λ^ℓ in the factorially bounded forced harmonic sum still gives only a polynomial cost in r: for ℓ≤r exponentiate λ(log(2r+2)+O(1)), and for ℓ>r use ℓ! against (C_λ log(3ℓ+2))^ℓ. Thus for any θ>1 the free-label generating sum has coefficient (λθ)^r/r! up to a fixed constant. The uniform genuine-prime Fourier estimate of the reference, including its high-frequency cosine/PNT cutoff, bounds each band by
     
    C K_freq^{√2 λθ} polylog(2K_freq) ||ĝ||_{L²(B_{K_freq})} .

Choose θ>1 with √2 λθ<3/2. The matched dyadic series converges because of the slope-jump L² decay K_freq^{-3/2}; (1) follows. No moving-frequency PNT assumption was added.

The ordinary analog has an even shorter proof with the *same* nonzero-block and two-smallest-label argument. In the sorted simplex eliminate x₁ via Σx=1, costing its reciprocal ≤4k on these blocks. Integrate the second anchor against dx_j/x_j≤4k dx_j, bound its absolute finite difference by the same translated L² norm. Forced labels have mass ≤log k+O(1); all remaining labels have ν(dx)=dx/x on (0,1). With A_K(x)=Kx below 1/K and √2 above, ∫A_Kdν≤√2logK+O(1) and ∫|1−e(ξx)|²/A_K dν≤√2logK+O(1) for ξ in the dyad, now by elementary oscillatory integration. The same generating series converges for λ as above. For central H_δ=g−(1−2t)h_δ the same ordinary argument even without last-two selection gives O(δ^{.07}) for its unsigned sum (β=1.43 in the known central estimate). Thus the total signed ordinary I(E) is 1: smooth sub-half contact I(S_{(1−2t)h_δ})=2 by the ordinary blocked Möbius calculation with physical small-label tails, I(P)=1, then δ↓0. In particular I(E)=∑ I(E^{(k)}) absolutely and I(E_{≥K})≪_λ λ^−K.

## 4. Actual finite-rank signed calibration and ordered exhaustion

For each fixed k,

    [E^{(k)},F]=[F,E^{(k)}]=2 I(E^{(k)})M+o_k(M).                       (4)

First impose a fixed positive least-label floor η on the E^{(k)} arm. Its continuous finite piecewise-linear angular coefficient can be approximated uniformly on rank k by finitely many fixed product boxes (interior/exterior collars for the floor), or by finite separable Lipschitz sums in the true coordinates. The bounded fixed-floor error against a signed smooth sub-half detector incurs at most the small coefficient error times its *absolute physical* price: the indicator of the floored rank k is bounded by η^−1 min x_i, and the integer estimate (and its smooth analogue, or the central Besov bound for the difference from F) gives a finite uniform limsup. For the floor endpoint one may use a separable smooth ramp equal to one above η and zero below η/2, removing the need to bound a discontinuous boundary collar at this step. Ordinary fixed finite-source product BV on the real reduced residue N gives −f′(0)I(source)M for the resulting smooth sub-half test f. Its product polynomial sources may use the standard finite-rank true-unit blockers; nonsquarefree or rough removals for the original test follow from its proven smooth three-label tail and the fixed source floor. The physical central Besov lemma with the minimum-damped tagging just proved gives O_k(δ^.07)M in normalized limsup for the difference between F and the smooth (1−2t)h_δ against the floored source. Sending δ↓0 after N→∞ proves (4) on each smooth floor.

Now remove that floor in (4) on actual rows, not just in I. First discard receiver ranks j>J in F=P+E at a cost O_{k,λ}(λ^−J)M by (1) against the entire |E^{(k)}|, independent of η. For 2≤j≤J, choose the largest receiver prime and its remaining D, so Y₀≥N^{c_W/j} on the true central row. For small enough η at these fixed j,k, z=Y₀^{1/[200(k+1)]}>N^{2η}. Section 2 now charges the tiny source an extra O_k(η(1+|log η|)^k). The receiver's finite rank coefficient |E^{(j)}|≤C_j min_i x_i makes its remaining j−1 genuine unrestricted harmonic labels integrable by the same minimum bound. For receiver P use D=1 and the identical tagged sieve with Y₀=N. Thus each finite j has a vanishing physical tiny-source bill as η↓0. Take N first, then η↓0, then J→∞. On the ordinary side fixed k and the minimum damping also remove the floor. This proves (4) in either listed setting and orientation.

Finally [E,F]=[F,E]=(2+o)M since [F,F]=(4+o)M and the genuine P contact is 2M. Subtract (4) summed over k<K and subtract [E−E_{<K},P] or its reflection, bounded absolutely by (1). The remaining main difference 2(I(E)−I(E_{<K})) is paid by the ordinary exponential tail. This proves (2). After fixing K, sum (1) for its finitely many surviving |E^{(k)}| to price the other tail against |E_{<K}|. This proves (3) using no positive-semidefiniteness assumption. The concrete missing step is a genuine numerical lower on some such signed rectangle that exceeds these two *actual* error bills, or an independent strict saving below 2M in the finite-prime-facing formulation.