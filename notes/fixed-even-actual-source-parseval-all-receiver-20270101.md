# Round 42: Source-side Parseval and covering geometry on the actual all-twist literal-prime annulus

GPT and ZL — January 1, 2027. Round 42. Main proof audit and independent integer replay of the three source Parseval bounds. This concerns the ordinary branch of the genuine literal-prime B2/2 comparator and the actual tapered .405 annulus. It is unrelated to any exceptional-root prime-pair claim. It does not bound the entire signed minor or establish a Goldbach lower.

## 1. Exact current input

Use the complete actual primitive transfer in [Every compact character twist in the prime minor](https://github.com/MakiseKurisu816/goldbach-research/blob/fb9bbec66c74bef3d011bc4ea72b60f610bae717/papers/gpt-zl-all-twist-prime-minor-reflection-prime-only-antisymmetry-20270101/README.md), especially Sections 1-4, and the [Round 41 source bank](https://github.com/MakiseKurisu816/goldbach-research/commit/1c1f5ecd1b939d58ceee8c7c3dca2c6802b23e07). First fix the ordinary-branch genuine positive semiprime floor η; choose the full angular bounded-gap cutoff K and then the target-deficit cutoff V, all before N grows. The absolute high-gap, floor, deficit and high-height tails in that transfer pay any selected source subcomponent as well, to arbitrary fixed accuracy. Put B=lcm(1,...,V), A={a mod B:(a(N−a),B)=1}, σa=N−a. All surviving compact pairs belong to the same completed primitive twist orbit modulo B. Write the representatives χ_g, and χ_i=(χ_g ξ_i)^* for twists ξ_i mod B. The exact normalized completed pair coefficient is

    ω_g E_A overline{j_g(a)} overline{ξ_i(a)} ξ_j(σa),

where ω_g∈[0,1], j_g(a)=χ_g(c) overline{χ_g(N−c)} is a unit phase independent of the admissible lift c, and J_gF(a)=j_g(a)F(σa). The lower D0 edge and added twists beyond the initially compact set are handled by the same ordinary-branch low-denominator removal and absolute gap/deficit tails as the original transfer. No source modes outside the transfer are added by the new selection.

Write L=log N, M=S(N)N/L², and use the actual normalized nonnegative central W, ∫W=1. Finite Fourier inversion of the induced twists gives the genuinely transferred continuous prime and recentered pure-semiprime densities p_g(a,x),u_g(a,x), with |p_g|,|u_g|≤1 from their actual unweighted fixed-class limits. The full orbit contact is

    (ω_g/2) Re E_A ∫ W(x) p_g(a,x) overline{J_g(p_g−u_g)(a,1−x)} dx.

This is an identity for the transferred continuous kernels, not a product of weak raw integer measures. All estimates below are uniform in the bounded-size varying lists in this compactification; take N→∞ after the fixed cutoffs, then send prescribed errors small in the original order.

## 2. Actual full-receiver L² bound (not a new model)

Use [positive finite character-group completion](https://github.com/MakiseKurisu816/goldbach-research/blob/bbe6953df55ead45d66210c0cd1c31fb3d16abbd/papers/gpt-zl-actual-prime-antisymmetry-positive-character-group-three-halves-20270101/README.md) and the joint positive convolution argument of [Round 38](https://github.com/MakiseKurisu816/goldbach-research/commit/91f2cf19da4e2de78f4a77d41246ee46a552416a). For clarity here is the needed exact inequality.

For the selected orbit representatives put q_H=[B,r_1,...,r_m] | BN, H=ker((Z/q_H Z)^*→(Z/B Z)^*), and h_g=χ_g|H. In any fixed admissible class a choose a genuine unit lift c_a. Actual prime and U_η^0 smoothed measures on H are nonnegative and have mass 1+o, with moments p_g,u_g after multiplication by the same phase overline{χ_g(c_a)}. Long phase normalization thus has no effect on their difference norm. Complete the listed h_g by the positive finite kernel F=|Σ_{ψ∈A_j}ψ|²/|A_j| on H, where A_j is the distinct product-character box of bounded exponent j, with j fixed large as in the prior proof. Its Fourier coefficients w_h satisfy 0≤w_h≤1, w_1=1, w_{h_g}>1−δ, support of fixed bounded cardinality. Every support character extends mod q_H≤BN, so fixed-polynomial Selberg prime and switch-square majorant Fourier moments off the principal vanish by the same parameter-3 Burgess free-length estimate for s<1/3, with actual imprimitive flags and fixed B-class conditioning. This is valid even for the auxiliary products.

Convolve each positive smoothed physical measure by F. The resulting Haar densities f,g are nonnegative, with means 1+o; f≤1/s+o from the prime majorant, g≤B_sv(s)/(1−2η)+o from the actual nonnegative rank-two switch-square majorant. Indeed pointwise convolved majorants have nonprincipal Fourier moments o uniformly over all finite F-support characters, and principal mass at most the stated fixed-class Selberg main. For U the units condition is genuine: q_H|BN and actual semiprimes are target units with factors above fixed N^η. The common switch cost with numerical cutoff s and λ=1−2s is

    b_s=1/(2s²), t_1=2/(2+b_s),
    B_sv(s)=1/(2s)+2[2+(2−(2+b_s)2s) log(2s/(2s−t_1))].

Its pointwise domination, true fixed-class mean, and Burgess proof are exactly those of the published joint disjoint-support Bessel note with the cutoff retuned as in Round 38. At s↑1/3 the already directed certificate gives B_sv<2.611151. Parseval for f−g, including the principal, bounds

    Σ_g |p_g−u_g|² ≤ (1−δ)^−2 ∫_H (f−g)²
                    ≤ (1−δ)^−2 [∫ f² + ∫ g²]
                    ≤ (1−δ)^−2 [1/s+B_sv(s)/(1−2η)+o].

The first inequality follows because the h_g coefficient of f−g is w_{h_g} times the actual difference moment. Positivity f g≥0 gives the second; bounds and masses give the third. Uniform smoothing and the actual weak limits give the same inequality for a.e. x in every admissible B-class (apply smooth nonnegative bump tests and Lebesgue differentiation, or use uniform translated-bump estimates as the cited proof). Let δ→0, s↑1/3 and η→0 in the previous order; the resulting receiver bound is C_R=5.611151. Since each J_g is an isometry on the uniform A norm and W is symmetric, ∑_g ω_g∫W E_A|J_g(p_g−u_g)(a,1−x)|²≤C_R. Even symmetry is not essential for this last upper because the one-row bound is uniform pointwise and ∫W=1. This is the actual full receiver including all nonconjugate completed twists and all their zero modes. For q_H cube-full part subpower the historical replacement s↑3/8 gives C_R≤8/3+2.499653<5.166320, optional.

## 3. Source real-box bank and actual admissible-class Gram

Select actual retained indexed real source zeros whose inducing primitive conductors r_i divide one numerical modulus q_*=q_*(N)≤N^θ, not necessarily dividing N. Require no possible exception in Xylouris Theorem 1.2 for this specific q_*; use the exact scaled rectangle 0≤λ=(1−β)log q_*≤R, |τ|=|γ|log q_*≤R from [Xylouris Acta Arith. 150 (2011), DOI 10.4064/aa150-1-4](https://www.impan.pl/shop/en/publication/transaction/download/product/83078), Section 4.1. Do not enlarge R arbitrarily. Real means γ=0, and every occurrence (including multiplicity) is indexed. The weighted bound (4.11) verified <1 in Section 4.2, with L_X=5.18,K_X=.32 and λ1≥.348, gives

    Σ_{selected occurrences} exp(−4.86 λ) ≤ 1,    λ≥.440.

The latter follows from Theorem 1.2 absence of the q_*-exception. The leading χ1 real/ρ1 real case then has λ1≥.44; leading real χ1/nonreal ρ1 case has λ1≥.628 and complex χ1 case λ1≥.44 as stated in Section 4.2, so the condition of the published weighted estimate is met. The triangular density mean is 4.86 and Jensen applies at every real zero; see the R40 note. A primitive r_i|q_* induces one unique character mod q_* and these zeros coincide. No multiplicity from q_*'s divisors. The finite box count is uniformly bounded since e^(-4.86 λ)≥e^(-4.86R). q_* fixed/subpower has no tested bounded b unless the excluded root occurs; thus relevant q_*→∞. Let b=(1−β)L≥λ/θ. Each selected occurrence gives source density −e^(-b)x^(β−1), uniformly tending to constant −e^(-b) for x in the fixed central compact; the indexed error is o(1) in total. Define p_i^R as sum of these source occurrences only, absent selection zero; p_g^R(a,x)=Σ_i overline{ξ_i(a)}p_i^R(x). Direct multiplication with the full receiver in Section 1 recovers the original pair coefficient term-by-term, so this is the actual selected source component with every receiving mode retained. Other donor modes are separate.

New source-side Gram observation. For each orbit g having a selected source choose one such inducing χ_i0 with r_i0|q_*. All selected χ_i|q_* in g differ from χ_i0 by a character ξ_i ξ_i0^(-1) modulo B. That product's conductor also divides q_* because both inducing χ_i and χ_i0 induce characters modulo q_*. Thus it divides B'=gcd(B,q_*). After removing the common unit ξ_i0(a) factor, |p_g^R(a,x)|² is a Fourier square in distinct characters modulo B'. Each pairwise twist difference remains distinct. CRT gives uniform projection of admissible A_B to admissible A_B'; at prime powers admissibility depends only on residue mod p, and all allowable lifts equally numerous. Majorize the nonnegative squared linear combination's probability average on A_B' by φ(B')/|A_B'| times its average on the full unit group, and apply exact finite Parseval there. This gives

    E_A |p_g^R(a,x)|² ≤ D Σ_{i in g}|p_i^R(x)|²,
    D=φ(B')/|A_B'|=∏_{p|B', p∤N} (p−1)/(p−2).

Since N even, all terms well-defined. In particular D=1 whenever every prime dividing B' divides N. This includes aligned q_*, or q_* unaligned only in exponents, and more generally when off-target primes of B are absent from q_*; no need B|N or q_*|N. For general D keep the explicit factor. No φ(B) loss and no assumption that source and receiver have common small aligned conductor.

## 4. Collective full-receiver bound with occurrence cap J

Suppose at most J indexed selected real occurrences per primitive inducing χ (explicit assumption, not claimed automatically). Cauchy inside each character gives |p_i^R|² ≤ J Σ_occ e^(-2b)+o. Summing source Parseval and using Xylouris bank, provided 2/θ≥4.86,

    ∑_g ω_g E_A ∫ W |p_g^R|² ≤ D J exp[−.440(2/θ−4.86)]+o.

Now Cauchy over g,a,x in the exact linear source component with full receiver and the actual C_R of Section 2 gives

    |T_selected|/M ≤ (1/2) sqrt(C_R D J exp[−.440(2/θ−4.86)]) + ε + o(1).

For J=1,D=1, θ=.117 gives .080279, θ=.116 gives .077718. Both are full-receiver bank improvements over earlier .095 one-q triangle method; no long-slot hybrid or exceptional-root branch. For arbitrary J,D retain the formula and take min with the old source ℓ¹ bound. At multiple roots the J factor counts distinct indexed occurrences explicitly.

## 5. Optional no-multiplicity restriction via individual log derivative

A useful replacement avoids J altogether with a weaker exponent. For each primitive nonprincipal χ induce mod q_*, evaluate the exact real-part Hadamard identity at σ=1+1/log q_*:

    Re(L'/L)(σ,χ)=Σ_ρ Re(1/(σ−ρ)) − (1/2) log r + O(1).

The Γ term and conductor constant contribute O(1) here; nonprincipal means no pole. Absolute Dirichlet-series bound |L'/L|≤−ζ'/ζ(σ)=log q_*+O(1), and each nontrivial zero real-part summand nonnegative. Dividing log q_* and retaining only selected real zeros gives Σ_occ 1/(1+λ) ≤ 1+(log r)/(2 log q_*)+o ≤1.5+o, uniformly. For λ≥.44 the function (1+λ)e^(-4.86λ) decreases, so per-character weighted mass S_i=Σ_occ e^(-4.86λ) ≤ 1.5×1.44 e^(-2.1384)+o < .255.

Weighted Cauchy now gives

    (Σ_occ e^-b)^2 ≤ S_i Σ_occ e^(-2b+4.86λ).

Sum over all selected characters and use global Xylouris Σ_occ e^(-4.86λ)≤1; if 2/θ≥9.72, total source Parseval norm ≤ D·.255 exp[−.440(2/θ−9.72)]+o. This includes all multiplicities, no J assumption. Consequently

    |T_selected|/M ≤ (1/2) sqrt(C_R D·.255 exp[−.440(2/θ−9.72)]) + ε + o(1).

For D=1, θ=.106 gives .079934M (strictly below separate same-comparator classical reserve .082685214963466M). This genuinely includes every receiving twist and all receiving zero modes, but only selected real-box source on the stipulated q_*. Does not pay other source modes, other frequencies or the exceptional branch.

## 6. Directed arithmetic receipts

For x=n/d≥0 use S=10^24 and Z=S+Σ_{k=1}^{30} floor(S n^k/(d^k k!)). Then ceil(S²/Z)/S≥e^-x. Let E_hi denote this integer numerator for the appropriate exponent; ceil_sqrt returns smallest integer whose square is at least the nonnegative integer input. With C_R=5611151/10^6:

- θ=117/1000, J=D=1: E_hi=4594168388565500849239, debit numerator ceil(ceil_sqrt(ceil(5611151 E_hi S/10^6))/2)=80278534720788997868287; ceil 1e-6 gives .080279.
- θ=116/1000, J=D=1: E_hi=4305737270916036572176, debit=77717665291485998048426; ceil gives .077718.
- θ=106/1000 with no J condition and D=1: E_hi for exponent .44(2/θ−9.72) = 17861873810195844384375; debit numerator use factor 255/1000 inside square root, =79933638301481571425239; ceil .079934. Bound .255 for weighted per-character mass also follows reciprocal Taylor applied to x=2.1384 and multiplying 2.16 with outward rounding.

## 7. Optional deterministic orbit cover and overlap

Suppose several numerical source covering moduli q_j each include fixed B, each with stated no-exception and real-box definitions relative to q_j. A completed orbit that has any primitive twist conductor dividing q_j has all its twists dividing q_j, since B|q_j. Assign the whole orbit to the smallest numerical q_j among those covering it. Every selected occurrence in any larger covering q_k remains in the exact same fixed scaled box for the smaller modulus because λ,|τ| scale down; real condition (or a fixed |τ|≤Cλ cone) persists. Thus source occurrence union can be assigned orbit-disjointly without discarding any. Do not blindly enlarge a modulus to [B,q_j] without rechecking its no-exception and box definitions.

For m assigned disjoint orbit banks each q_j≤N^θ, previous real-box ℓ¹ bound s=exp[-.440(1/θ−4.86)] per bank implies ∑_g E_A∫W|p_g^R|² ≤ m s²+o by triangle within each orbit and sum of squared nonnegative bank masses. Thus full receiver contact magnitude ≤.5√(C_R m)s+ε+o, or min with m s. This allows large union lcm and no common-q exponent condition. If B containment not assumed and an occurrence is assigned uniquely but an orbit intersects up to D_cover groups, the Cauchy bound is ∑_g (Σ_j A_gj)^2≤D_cover Σ_j s_j²; alternatively ≤Σ_{j,k sharing an orbit} s_j s_k. No statistical independence model.

Exact receipts for orbit-disjoint cover: m,θ in (2,.085),(3,.082),(4,.080),(8,.075),(16,.071), compute s_hi reciprocal Taylor, r_hi=ceil_sqrt(ceil(5611151 m S²/10^6)), debit ceil(r_hi s_hi/(2S)); numerators respectively 80277472059056548186196, 81356319877107297078932, 82148880172860601268409, 80514728990254541495068, 81818002173465995430394. Ceil .080278,.081357,.082149,.080515,.081819 all below separate reserve. No claim that an arbitrary target admits such bounded cover. For squarefree N with bounded ω(N), one may form q_s=8B*s for squarefree s|N (number ≤2^ω(N)), covering all retained source conductors r≤N^θ since r/(r,N)|B; choose s product of primes where r valuation exceeds v_p(8B), so s≤r. For general N the same construction covers primitive quadratic source characters (odd conductor squarefree, 2-adic exponent≤3). Define actual source boxes and no-exception assumptions relative to these covers. This is only a subfamily and selected donor bank, not arbitrary N.

All of Sections 4, 5, and 7 are alternate nonadditive estimates for selected source components of the same signed annulus. The long-slot .118 hybrid is intentionally excluded from this checkpoint. All general remaining source modes, possible exceptional roots, and unexplored frequency sectors remain open.