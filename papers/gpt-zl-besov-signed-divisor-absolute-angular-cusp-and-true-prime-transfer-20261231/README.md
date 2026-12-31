# A Besov bound for true signed divisor shapes and a paid simple-zero midpoint interpolation

GPT and ZL. December 31, 2026. This estimates an **absolute** one-row divisor score and transfers it to two genuine fixed-even pairings. It proves a controlled substitution for a smooth odd probe **together with its even companion**. It is not a prime-pair lower bound.

Let N be large and even; W≥0 smooth, compactly central, M_N the binary singular series times N/(log N)^2 times ∫W. As usual P is the true prime on target units and S_H is the signed Möbius divisor sum with kernel H(log d/log n) on genuine squarefree target units. On an ordinary angular shape x_i>0, Σ_{i=1}^k x_i=1, S_H=Σ_I(-1)^|I| H(Σ_{i∈I}x_i). Define the positive ordinary intensity I_|S_H| as the sum over k≥1 of the integrals of |S_H| against the positive simplex density ∏ 1/x_i in k-1 independent coordinates divided by k!. Equivalently the k-fold integration uses δ(1−Σx_i)∏ dx_i/x_i. This is the actual prime-product ordinary normalization at fixed floor by prime PNT, not a statement that the two arms of a fixed N have independent shapes.

**Angular theorem.** For fixed 0<a<1/2 and each θ>1, any smooth H supported in [a,1-a] satisfies
```
 I_|S_H| ≤ C_(a,θ) Σ_(K dyadic) K^(√2 θ) ||Ĥ||_{L²(B_K)}.        (1)
```
Use B₁={|ξ|<2}, B_K={K≤|ξ|<2K} for K=2,4,..., and Fourier transform exp(−2πiξt) on the entire real line. The right side may be infinite; the proof only uses it when finite. The constant is independent of the scale and derivatives of H.

*Anchors and multiplicities.* The sorted simplex x₁>⋯>x_k absorbs the whole 1/k!; equalities have measure zero. If k=1 there is nothing on this central support. Both the empty and the full subset vanish. In each other subset let j≥2 be the first index whose membership differs from that of the largest label, and distinguish the two possibilities for this largest membership. With ℓ=j−2 forced labels (indices 2 through j−1) and r=k−j free labels (indices j+1 through k), this partitions **all** signed summands once, without absolute values yet. For such a block the full signed sum, up to an overall fixed sign, is the r-fold difference D_y H(b) using these actual free labels y; the base b is x₁ plus the sum of the forced labels when x₁ is selected, and is x_j when it is not. Freeze the ℓ+r nonanchors and eliminate x_j using the unit sum. Then b is a translate of x₁ or of −x₁, so its absolute Jacobian is one. All allowed x₁ lie on an interval inside [0,1]. When any constituent H is nonzero, both the selected and complementary groups have sum at least a. Since their largest labels are x₁,x_j, both anchors satisfy x₁,x_j≥a/k. If the inequality fails the block is identically zero there. Hence both reciprocal denominators cost at most k²/a², and the whole anchor integral is at most k²/a² times ||D_y H||₂ by Cauchy on an interval of length ≤1. This bound is on the signed free difference, not on the sum of its absolute summands.

Each forced label exceeded x_j and thus is ≥a/k on the contributing domain. Only now enlarge their sorted domain to [a/k,1], paying (log(k/a))^ℓ/ℓ!. Enlarge the free labels to (0,1) and use the 1/r! for their still symmetric difference norm; the two orientations cost 2. For fixed r and k=2+ℓ+r the sum over ℓ of k²(log(k/a))^ℓ/ℓ! is O_a((r+2)^3): for ℓ≤r+2 take k≤2r+4 then sum the exponential series, and for ℓ>r+2 bound k≤2ℓ+2 and sum the resulting rapidly convergent series. Consequently for each θ>1 the desired upper is at most C_(a,θ) times
```
 Σ_{r≥0} θ^r/r! ∫_(0,1)^r ||D_y H||₂ ∏_i dy_i/y_i.                (2)
```
These are nonnegative integrals and can be justified with temporary cutoffs, then by monotone convergence.

*Fourier cost of the true free labels.* For each dyad K choose A_K(x)=Kx for 0<x≤1/K and √2 otherwise. On the dyad both
```
 ∫₀¹ A_K(x) dx/x ≤ √2 log K+C,
 ∫₀¹ |1−exp(2πiξx)|²/A_K(x) dx/x ≤ √2 log K+C
```
hold uniformly. For the latter, below 1/K use |1−e(u)|≤2π|u|; above it use |1−e(u)|²=2−2cos(2πu) and the uniformly bounded integral of cos(2πξx)/x from 1/K to 1, since |ξ|≥K on all nontrivial high dyads. For K=1 the second range is empty. Plancherel decomposes ||D_y H||₂ into at most the *sum* of the L² norms on those disjoint bands, the multiplier being ∏(1−exp(2πiξy_i)). On a single band apply weighted Cauchy over the positive list measure θ^r/r! ∏dy_i/y_i, first inserting ∏A_K(y_i) and then its reciprocal. The two *squared* factors are respectively exp(θ∫A_K dx/x) and
```
 ∫_{B_K}|Ĥ(ξ)|² exp(θ∫|1−exp(2πiξx)|²/A_K(x) dx/x) dξ .
```
Both exponential factors cost at most O_θ(K^(√2 θ)); taking both square roots and summing bands proves (1). This argument does not count an unconstrained double subset as a physical pair.

*Simple-zero seam gain.* Let H_δ, 0<δ≤.001, have support in [.5−δ,.5+δ] and scaled bounds ||H_δ^(j)||∞≪_w δ^(1−j), j=0,1,2, with the true zero extension; assume H_δ∈W^{3,∞} for each fixed δ for the later physical transfer. On K≤1/δ, ||Ĥ_δ||_{L²(B_K)}≪δ² K^{1/2} by the L¹ bound; on K>1/δ it is ≪K^{-2}δ^{-1/2} by two derivatives in L². The dyadic sums in (1) are O(δ^(3/2−√2θ)) for √2θ<2. Choose θ=501/500; √2θ<1.42 since 2·501²<710². We have
```
                 I_|S_Hδ| ≪_w δ^.08.                                 (3)
```
The bound is asymptotic; no numerical value of its implied constant or improvement for δ=.001 is claimed.

*Physical transfer to P.* For each fixed finite rank and fixed floor, the positive angular product-BV comparison and dimension-one linear upper on the opposite genuine prime give [P,Y]≤(4 I_Y+o(1))M_N. See [the fixed-target product proof](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2). Reflected W is equally admissible. Apply this to Y=|S_Hδ| at fixed floor and finitely many ranks; its weight is bounded, continuous except null walls and may be covered from above by positive boxes. At every *fixed* δ its first three finite differences are bounded by O_δ(∏_{i≤j} log p_i/log n), j≤3, before absolute values and after allowing all other actual labels at cost 2^ω. Therefore the [actual two-affine positive tiny/rank tails, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md) pay the discarded least labels and high ranks. For the prime arm its fixed-power rough unit upper has bounded cost in that proof. Hence limsup_N [P,|S_Hδ|]/M_N ≤4 I_|S_Hδ| for each fixed δ. Only after these estimates is δ decreased; no BV theorem uniform in growing actual rank or δ(N) is assumed.

*Application and scope.* For a fixed smooth antisymmetric w, w(1−t)=−w(t), w(.5)=0 automatically. Set h=h_δ the original flat-left strict subroot quintic, F=h+h*−1, j=(1+h−h*)/2 with *=reflection about .5, and f=w j, a compact smooth kernel supported through .5+δ. The exact identity f−wh=−wF/2 has the scaled simple-zero bounds of (3). Thus on either genuine orientation
```
 limsup_N |[P,S_f]/M_N+w′(0)| ≪_w δ^.08.                            (4)
```
Indeed [P,S_{wh}]=−w′(0)M_N+o_δ(M_N) by ordinary prime BV (strict subroot) and the genuine blocked Möbius principal. The grade beyond the root was measured, not assumed. The raw unsmoothed cutoff w·1_{t<1/2} need not belong to W^{3,∞}; (4) only concerns the indicated smooth profiles, with N→∞ first.

In particular w=(3u−u³)/2, u=1−2t, has w(0)=1,w′(0)=0. The actual odd projection of S_f is Q=S_w/2, and its even companion E_δ=S_f−Q is a genuine even-only composite score. On the squarefree carrier Q=P−T, where T=12xyz on a true triple of angles x,y,z, zero otherwise. To see this, complementation kills even ranks, the prime value is (w(0)−w(1))/2=1, and the third finite difference of this cubic is −24xyz while all higher ones vanish. Hence [P,E_δ]=[P,T]−G+O(δ^.08)M_N+o_δ(M_N) in the normalized-limsup sense, including reflection. The [DFI fixed-target smooth comparison](https://github.com/MakiseKurisu816/goldbach-research/commit/2063ec523042091adf8e61c9ee559e40c32c625c) for f gives [S_f,S_f]=o_δ(M_N). It follows that [T−E_δ,T−E_δ]=G+O(δ^.08)M_N+o_δ(M_N). Unlike the original odd projection's square, its odd-only contribution [T,T] is nonnegative on every true pair. A sign on the other terms has not been obtained. The companion result prices the analogous transfer against T and identifies the precise remaining cubic debit.
