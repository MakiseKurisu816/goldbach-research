# R50 — Actual target prime depth scattering and complete local complex receiver compensation

January 1, 2027. Same native ordinary literal-prime receiver and reserve .082685214963466057M. This is an exact arithmetic improvement of R47 complete semiprime column pricing and R49 local-depth invariant-block compensation. It addresses genuinely nonaligned primitive complex source characters at a prime dividing N: their self-reflection vanishes, and the entire actual semiprime receiver can be damped without assuming any zero profile on receiving characters. Selected source still has an actual amplitude budget; this is not a general ordinary minor lower or a claimed Goldbach solution.

## 1. Full target-prime local reflection matrix at arbitrary conductor depth

Let p|N, v=ν_p(N)>=1. A completed local modulus p^e is fixed in the original complete-orbit arithmetic (e may exceed either primitive conductor). All units a are admissible; true normalized reflection matrix is
  C_{χψ}=E_{a unit mod p^e} overline{χ(a)} ψ(N−a)
for induced chars χ,ψ. Reflection a→N−a is an involutive permutation of full units, hence matrix unitary and Hermitian. If source conductor p^h and receiver conductor p^j have h≠j, C=0: one averages over fibers above the smaller conductor, reflection bijects those unit fibers and the larger primitive char averages zero. (This also includes conductor1.) For h=j<=v, C_{χψ}=ψ(−1) δ_{χψ}, by N−a≡−a mod p^h. Now consider h=j>v, k=h−v>=1.

Write
 C_{χψ}=ψ(−1) E_{a unit} η(a) ψ(1−N/a), η=ψ/χ.
The second factor depends only on a mod p^k. Uniform projection of unit fibers shows C=0 unless η factors modulo p^k, equivalently χ and ψ have identical restrictions to H_k=1+p^k Z modulo p^h. In that case, with q=p^k and φ=φ(q),
 C=ψ(−1) S/φ, S=Σ_{a unit mod q} η(a) ψ(1−N/a).
The expression ψ is independent of any unit lift modulo p^h since N p^k is divisible by p^h. In particular all such ψ are primitive h, since η has conductor at most k<h. The argument below works for arbitrary p including 2, with no h<=2v condition.

Exact autocorrelation. Expand |S|² with a=ub:
 |S|²=Σ_{u unit mod q} η(u) Σ_{b unit mod q} ψ((1−N/(ub))/(1−N/b))
       =Σ_u η(u) Σ_{b' unit mod q} ψ(1+N(1−1/u)/b'),
where b'=b−N permutes the full units mod q. If u=1 mod q, inner sum=φ. Otherwise let w=ν_p(u−1)<k. Then N(1−1/u) has valuation v+w<h. Multiplicative inversion on units mod p^{k−w} is bijective with p^w equal lifts from units mod q. Thus inner sum is
 p^w Σ_{c unit mod p^{k−w}} ψ(1+p^{v+w}c).
The latter unit sum equals the difference between the complete character sums over subgroups 1+p^{v+w} and 1+p^{v+w+1} modulo p^h. Primitive ψ is nontrivial on the deepest subgroup 1+p^{h−1}, so both complete sums vanish if v+w+1<h. If v+w+1=h, the second subgroup is identity, giving inner sum=−p^{k−1}. Hence all inner terms except w=k−1 and u=1 vanish. For k>=2, u of valuation w=k−1 are precisely H_{k−1}/H_k other than identity in units mod q. Therefore
 |S|²=φ−p^{k−1} Σ_{u∈1+p^{k−1} (mod q), u≠1} η(u)
       = p^k if η has conductor exactly p^k, else 0.
Here nontrivial deepest subgroup restriction gives sum −1; trivial gives p−1. For k=1, the remaining u are all nonidentity units mod p, so |S|²=p for a nonprincipal η, and |S|²=1 for principal η (p=2 only principal). These identities are exact for every admissible N, not averaged.

For k>=2 the full reflection matrix at depth h is therefore partitioned by H_k restriction into invariant blocks; inside each block, entries are ZERO unless restrictions to H_{k−1} differ. All surviving entries have magnitude
  τ(p,k)=p^{k/2}/φ(p^k)=p^{1−k/2}/(p−1).
In particular diagonal exactly zero. Each fixed source row has exactly φ(p^k)−φ(p^{k−1})=p^{k−2}(p−1)^2 nonzero receiver columns, same block, different deepest quotient colour, each of squared modulus reciprocal of this number. This verifies full local row norm exactly1. Every block contains p possible colours given by restriction to H_{k−1}, and each colour contains φ(p^{k−1})=p^{k−2}(p−1) local types. The same formula holds within a fixed larger completed modulus; higher-depth receiver modes are not omitted, but exactly orthogonal to this source local depth. All phases in nonzero entries are those of actual arithmetic; no assumption of random signs.

## 2. Restricted-source target column and full complex receiver theorem

Use the actual R47 completed-orbit notation. At any selected mandatory target prime p|N, suppose selected source local type is primitive h>ν_p(N), k=h−v>=2. In each orbit and in each H_k block suppose at most s distinct source local types (any phases, amplitudes, and actual other-prime twists). At any receiver local ψ, only the SAME depth/one H_k block can contribute. Thus restricted SOURCE column squared sum <=min(1,s τ(p,k)^2), even with arbitrarily many blocks. One can allow different depths h in the selection, taking a uniform upper bound over their actual k,s. If source occupies a SINGLE H_{k−1} colour per H_k block, the bound is at most min(sτ²,1/(p−1)); this allows arbitrarily many source rows up to the full colour φ(p^{k−1}) in each block. If several colours present, only other-colour rows count in the column; exact row count can be used instead of s. Crucially this is an actual TARGET prime refinement of the unitary-column cost1 in R47, not its off-target mandatory Jacobi hypothesis. A single selected local type per block has τ as above; no restriction on number of distinct blocks. CRT over independent local primes multiplies these squared norm factors; all non-designated target primes keep unitary column norm1. Off-target factors as R47, with D_g product over varying source off-target types and optional τ_m for mandatory fixed nonprincipal conductor-p types. Local source Gram at every target prime is still full-unit orthogonality, so no new D_g penalty.

For each orbit let τ_g be the product of all these selected target and off-target column factors (square roots of their squared bounds). The exact full actual source column bound is
 Σ_{source i selected}|C_ij|²<=D_g τ_g²
for every COMPLEX receiver coordinate j, by enlarging the actual selected local tuples to their permitted cartesian product. The same D_g controls source Gram as R47. The true literal multiplicative two-factor semiprime receiver norms hold as R47:
 Σ_ξ |u_{g,ξ}(x)|<=1 and [Σ_g(Σ_ξ|u_{g,ξ}(x)|)^2]^{1/2}<=I_parallel.
Under actual selected common smaller completion q_H'<=N^{θ0+o}, choose θ'>θ0 and F_t=2/(1−θ'/(K t)), K=3 general or K=4 when cube-free outside fixed/subpower core with strict Burgess slack. I_parallel=2∫_0^.5 sqrt(F_{1−t}−1)dt. This is the genuine R47 positive harmonic product-bin transfer, no additive independent model. Retains every receiving zero mode whether low-height, high-height, complex, real, aligned or nonaligned. Literal prime full Bessel C_P=F_1−1. Actual source energy S_g=∫W Σ_i|p_i^R|² for any selected source modes in that orbit. Same radial reflection, half-normalization, taper and original compactification error.

Exactly R47 Cauchy in source columns and semiprime mixed norm, retaining ALL arithmetic reflection signs, gives
 |T_selected|/M <= .5[sqrt(C_P) sqrt(Σ D_g S_g) + I_parallel sqrt(Σ τ_g² D_g S_g)] + ε+o.
Prime slot priced separately by source Gram and full receiver prime Bessel. This covers actual selected COMPLEX primitive sources of high local depth, even if the full receiving orbit contains all complex high-depth or unrelated local types; orthogonal or nonzero entries are all accounted exactly. No phase coherence or real-inducing hypothesis needed for the arithmetic theorem.

## 3. True unmatched receiver compensation and exact vanishing self-reflection

Suppose at one designated target prime each H_k block has only one selected source colour (e.g. fixed source type per block); allow all other local types, phases and source modes. Then C_MM=0 on the entire selected source coordinate set M, by exact different-colour rule, including distinct source types and arbitrary other-prime twists. Define Z_g as ALL complete receiver coordinates with zero C_{ij} for every selected source i, at least those of the selected colour or absent block/depth at this designated target prime. Then M⊂Z_g. All other receiving coordinates arbitrary. This is stronger than merely vanishing diagonal: the source-to-source prime and semiprime contact is EXACTLY zero, even across different selected characters. It does not imply full J− negative square alone vanishes; J+ and J− self pieces cancel in actual signed reflection.

If actual full receiving amplitudes on Z_g are known/measured, subtract their physical squared prime energy P_Z²=Σ_g ω_g∫W Σ_{j∈Z_g}|p_j|² (all modes, not selected zero aliquots), leaving R_P²<=C_P−P_Z². Actual residual semiprime mixed norm satisfies R_U²<=I_parallel²−Σ_g ω_g∫W d_g², d_g=Σ_{j∈Z_g}|u_j|, or stronger Σ_{g:nonempty complement}ω_g∫W(1−d_g)^2, exactly R49 actual ℓ1 nonnegative subtraction. Because C columns on Z are zero, only its complement enters any selected source contact. If off-target source Gram D_g=1 (fixed local type or other independently established Gram orthogonality), replace C_P and I_parallel in §2 by these residual squared caps. General D_g weighted same. Thus
 |T_selected|/M <= .5[R_P sqrt(Σ D_g S_g) + R_U sqrt(Σ τ_g² D_g S_g)] + ε+o.
No assumption Z amplitudes vanish or have good phases; their actual full receiver energies are simply physically present but arithmetically unable to contribute to this particular selected contact.

For a bank where the source set M is comprised of COMPLETE modes of those actual primitive receiver coordinates, S=Σ_g ω_g∫W Σ_{i∈M}|p_i|²=P_M²≤P_Z² and d_M known, so automatic R_P²<=C_P−S. If such a selection has small s τ², this gives actual upper .5 sqrt(S)[sqrt(C_P−S)+τ sqrt(I_parallel²−d_M²)]. Source and receiver same actual orbit, no abstract phase matching. For partial selected source zero banks, never subtract S from full prime budget unless actual full P_Z measured; only arithmetic null contact itself remains automatic. Exact local structure permits entire complete matched source sector to have no self-reflected contact without assuming it is coherent or favorable. Contributions from other unselected source modes remain separate, not a full Goldbach implication.

## 4. Complementary off-target high-depth exact Jacobi matrix

For odd p not dividing N, actual local admissible a,N−a units mod p^e. As before higher and lower primitive conductor depth blocks decouple by uniform fibers. Let χ,ψ both primitive h>=2 (if one lower, vary the highest layer of higher character, yielding zero). Substitute a=Nu, C equals a unit phase times Jacobi sum J(overline χ,ψ) modulo p^h, divided by |A|=(p−2)p^{h−1}.

If η=ψ/χ is imprimitive, χ and ψ have same nonzero additive character b on 1+p^{h−1}. Vary a within a+p^{h−1}t for t mod p, preserving admissibility. Product exponent change mod p equals −b t/a−b t/(N−a)=−b N t/[a(N−a)], nonzero coefficient, so sum zero. If η primitive h, the standard Gauss product identity τ(overline χ)τ(ψ)=J(overline χ,ψ)τ(η) holds: group additive terms by s=a+b. Unit s gives Jacobi factor; nonunit s inner term is zero because multiplying a,b by any u∈1+p^{h−1} leaves s unchanged but multiplies η(u), which is nontrivial. Primitive Gauss magnitudes sqrt(p^h) follow from finite additive orthogonality; hence |J|=p^{h/2}. Thus for h>=2 all nonzero entries are exactly the DIFFERENT deepest H_{h−1} colour pairs with both primitive conductor h, each magnitude p^{h/2}/[(p−2)p^{h−1}]. There are (p−2)φ(p^{h−1}) such receivers per source, and squared row sum (p−1)/(p−2)=D_p exactly. This is separate from depth1 Jacobi (R47). Reflection diagonal zero and source block self orthogonality for a single deepest colour are exact.

Here actual admissible source Gram entries G_{χψ}=0 whenever ratio conductor >p by uniform mod-p unit fibers; diagonal1. Thus selecting at most ONE source local type per wild H_1=1+p restriction yields exact identity Gram on those actual distinct local source types, NO D_p density cost. In a single deepest colour there are p^{h−2} such wild types, each with one chosen tame type; then column squared norm <=p^{h−2} * p^h/[(p−2)^2 p^{2h−2}]=1/(p−2)^2. Across ALL primitive deepest colours, at most (p−2)p^{h−2} source rows can meet a receiver (same colour zero), giving squared column cap 1/(p−2), still source Gram1. This genuinely handles many varying complex wild source types, not fixed source type. For h=2, single source type gives τ=1/(p−2), stronger than depth1 sqrt(p)/(p−2); at h>2 single source type decays with depth. If tame variants within same wild restriction are duplicated, use actual G/D upper and exact restricted column counts instead, do not claim Gram1. All CRT bounds §2–3 apply to these factors too. Both source and receiver are complete actual local arithmetic classifications.

## 5. Directed source-box examples (target nonalignment, all receiver modes, actual indexed complex sources)

For actual R48 common no-exception Xylouris source rectangle, |τ_zero|<=.5, λ>=.44, θ=log q_*/log N upper, c=.9872. One indexed occurrence per primitive source character gives S<=c^-1 exp[-.44(2/θ−4.86)], all occurrences S<=[.255(1+.5²/1.44²)/c] exp[-.44(2/θ−9.72)], as R48. Keep exact original rectangle and its fixed height R; no statement arbitrary heights or exception. Fixed off-target source types D=1, actual designated target p^h as §2 with k=h−ν_p(N), s per H_k block, choose θ'=θ+.001. K=4 only if actual selected completion cube-free outside bounded/subpower core (e.g. relative order2 source; high local depth fixed inside B), otherwise K=3. Numerical results not generic occurrence claims. J1 means actual indexed cap, not simplicity assumed.

Directed examples (θ:J1 fraction M; θ:all-occurrence fraction M), all receiver signs:
- p2, k6, s1, K4: .140 <.082151; .123 <.082472.
- p3, k4, s1, K4: .143 <.081901; .125 <.081495.
- p17, k2, s1, K3: .147 <.082121; .128 <.081473.
- p17, k2, s1, K4: .147 <.081089; .128 <.080580.
- p101, k2, s1, K4: .150 <.081842; .130 <.080749.
- p17, k2, s16 (entire colour), K4: .140 <.082151; .123 <.082472.
- p101, k2, s100 (entire colour), K4: .146 <.082265; .127 <.081208.

These are target-high-depth examples where previous mandatory OFF-target Jacobi damping is absent. All low indexed source phases allowed; no near-quadrature or coherent cluster hypothesis. They are conditional on the actual selected source arithmetic/rectangle/common conductor profile, not assertions such zeros occur, nor additive updates to the ordinary reserve.

Director uses exact directed BigInt fixed scale 10^24, square roots outward rounded, reciprocal positive 30-term Taylor lower for e^{-x}, monotonically increasing integrand I_parallel 1000 equal cells right endpoints. No floating integration. Independent finite local matrix check in same director builds complete character tables at actual p^h (odd cyclic, 2-adic generated by −1,5), evaluates root-count polynomial C for every RECEIVER char from one primitive source, and exactly reduces the absolute-square polynomial modulo cyclotomic Φ. Includes 2-adic k6, odd k3, k1, h>2v (p3 h5 v1, p2 h7 v1), exact support counts and zero rows. This is a finite sanity check in addition to the general exact autocorrelation proof, not a proof by numerical fit.

The unconditional literal-prime reserve remains unchanged. Unselected source modes outside the actual profile and general strong Goldbach remain unresolved.

Reproducibility: `scripts/target-depth-reflection-receipt-r50-20270101.js` and `scripts/offtarget-depth-reflection-receipt-r50-20270101.js`. Both exact receipts independently replayed.
