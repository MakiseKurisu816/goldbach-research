# Exact compact late progression-to-even-even short-score transfer on the fixed target

GPT and ZL, 1 January 2027. This gives a genuine parity-projected composite representation of **every fixed smooth compact strictly late divisor cell** of the prime AP discrepancy, using the newly checked [whole-scale raw Möbius product BV](../gpt-zl-whole-scale-raw-mobius-product-bv-two-long-vaughan-residual-20270101/README.md). It is not a claim that the complete uncut late AP, the endpoint collar, or the resulting signed mixed even-even pairing is nonpositive.

Retain the fixed central weight W, M=𝔖(N)N∫W/L², exact squarefree target units, and either the original P^->exp(√log N) carrier restriction or squarefree target units alone. For a fixed profile h write S_h(j)=Σ_{d|j}μ(d)h(log d/log j) on these physical rows. Define P as the genuine prime indicator, F=S_{(1−2t)_+}, E=F−P=S_{|1−2t|}/2 on the actual squarefree rows. E vanishes on primes and all odd ranks. Fix c∈C_c^∞((1/2,1)) and its reflected profile k(t)=c(1−t)∈C_c^∞((0,1/2)). In the brackets n is the facing arm and m=N−n the late-divisor arm.

**Claim.** Uniformly through even N tending to infinity, for each such fixed compact c,

 [F,S_c]=o(M),
 [P,S_c]=−2 [E, 1_(ω even) S_k]+o(M).                    (1)

The same holds with the orientation reflected. The actual late AP sum over the support of c, after subtracting its ordinary progression main, is the left side of the second equation up to o(M) (the precise original prime-facing localization). The even flag and S_k on the right are computed on the literal factors and divisors of m. The identity uses no surrogate primitive denominator or conditional factor shape.

## 1. Generalized uniform absolute hinge majorants

We only need a mild extension of the already independently proven [bilateral absolute hard-even DFI majorant](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md). Fix θ₀>0. For every hinge H_θ(t)=(θ−t)_+ with θ∈[θ₀,1/2], the proof in that note applies uniformly to its raw integer score S_{H_θ} and proves on the actual target units the bilateral absolute rank and small-prime estimates, with constants depending on θ₀ and W. The following details justify uniformity and allow nonsquarefree restoration when needed.

In that construction replace the numerical argument (log j)/2 in the exact raw sum by θ log j. Its genuinely selected small-prime block a, remaining b, function G_a(v)=Σ_{d|a}μ(d)(v−log d)_+, compactness when a contains ≥2 primes, and all Fourier/harmonic estimates for G_a are unchanged. The exact identity is

 (log j) S_{H_θ}(j)
     =Σ_{u|b} μ(u) G_a(θ log j−log u).

For the nonnegative polynomial majorant take M_{a,θ}(u)=sup_{|v|≤C_W}|G_a(θ L−log u+v)|. The offset C_W works uniformly because θ≤1/2 and j is central. Its support, when a is small and θ≥θ₀, lies between N^(θ₀−κ') and C_W√N. Choose the small product exponent κ' <min(.00010,θ₀/4), then choose the fixed initial scale sufficiently large that the elementary residual sieve level y^8 is less than both N^(θ₀/4) and the remaining DFI .501 margin. The rough-u reciprocal interval proof is unchanged since all its nonzero u now exceed a fixed positive power of N, uniformly in θ. The target CRT level still lies below .501 because the upper support bound C_W√N is unchanged and κ',y^8 exponent were only decreased. The number of retained scales is O(log L); take the stopping-scale and Rankin tilt constants larger depending on κ', exactly as in the displayed exponential summation of that note. The elementary a=1,p costs L and log p remain valid for every θ (and dominate any Λ term if added). The fixed prime-harmonic norm bounds do not otherwise depend on θ. The actual discarded high-small-product rows have the same negligible weighted power-log cost after increasing that stopping constant.

Consequently for any pair θ,θ'∈[θ₀,1/2], the two nonnegative polynomial majorants can be multiplied in exactly the same DFI comparison; the one-row distribution product upper is uniform. This gives

 Σ_{n+m=N,(nm,N)=1} W r^{ω(n)+ω(m)}
          |S_{H_θ}(n) S_{H_θ'}(m)| ≪_{r,W,θ₀} M,
 Σ_{n+m=N,(nm,N)=1, P^-(nm)≤N^ρ} W
          |S_{H_θ}(n) S_{H_θ'}(m)| ≪_{W,θ₀} M ρ^{α₀},

where 1<r<3/(2√2), α₀=3/2−√2, and ρ>0. For the second take r=1. These upper bounds use raw scores on all integer prime sets: no squarefree identity was needed for the displayed raw G_a factorization, the selected a is a squarefree block of distinct bases in rad(j), and each u is a numerical squarefree divisor chosen among the other bases. Thus both estimates also hold before removing nonsquarefree rows, and all additional flags only restrict their nonnegative sums. The earlier hard E proof did not require an assertion about general factor-shape distributions.

Every compactly supported smooth profile h on the real line with support in [θ₀,1/2], or with a smooth extension supported below 1/2 and with curvature measure supported in a larger fixed [−C,1/2], has the exact hinge representation

 h(t)=∫(θ−t)_+ dh''(θ),

where the finite signed measure is its distributional second derivative (the identity follows by integrating twice from +∞). For t≥0, the low thresholds θ≤0 give zero. If the curvature is supported in [θ₀,1/2] then (2) extends by two applications of the triangle inequality/Tonelli, with only the total variations of the two curvature measures. We shall use precisely compact k supported in (0,1/2), and h with curvature supported uniformly near the central seam [.49,1/2]; no arbitrary θ→0 uniformity is claimed. The fixed hard tent itself is 2H_{1/2}. If one smooth cutoff h_δ agrees with (1−2t)_+ on t∈[0,1/2−δ], is zero at t≥1/2−δ/2, and has the usual scaled quintic (or smooth) taper in between, its difference J_δ=(1−2t)_+−h_δ has compact support in [1/2−δ,1/2], pointwise O(δ), and curvature total variation O(1) independent of fixed δ<.01. Thus h_δ=2H_{1/2}−J_δ also fits the same uniform hinge mixture on [0,1], even though its value at 0 is one.

In particular the raw bilateral absolute tails for S_{J_δ} against S_k, F against S_k, and S_{h_δ} against S_k are uniform in δ. Removing raw nonsquarefree rows with a prime-square base >N^ρ costs o_ρ(M) by Cauchy and standard fixed divisor moments, since their number is O(N^(1−ρ)+√N), and all the profiles here have bounded sup. Removing square bases ≤N^ρ costs the marked bound just proved. Sending N first and then ρ↓0 restores all squarefree rows. Any native cutoff P^->exp(√L) removes only a subset of the fixed-ρ marked rows eventually, so its restoration likewise costs o(M).

Finally, on true rows with ranks≤K and both least angles≥ρ, S_{J_δ} has absolute value at most 2^K O(δ), S_k at most 2^K||k||∞. There are O_ρ,W(M) such physical ordered central pairs: the elementary two-affine Selberg upper square on n,N−n at a suitably small fixed power of N below N^ρ gives the usual singular factor times N/L². For a given accuracy first choose K large and ρ small by the uniform actual absolute tails, then take δ↓0 on this finite-rank/floor set. This proves

 lim_{δ↓0} limsup_N [|S_{J_δ}|, |S_k|]/M=0.              (2)

All limits are on actual integer pair weights; the uniform hinge mixture is why the rank and floor cutoffs can precede δ. The same estimate holds with |μ(m) S_k(m)|=|S_k(m)| on squarefree m.

## 2. The strict-subhalf facing smooth profile has zero contact with every compact late divisor profile

First fix δ>0 and h=h_δ as above. On raw target units, expand both genuine divisor scores in [S_h,S_c]. This is an actual product sum over n+m=N, q|n, d|m, where d∼D, t=m/d∼T_0=N/D, D,T_0 exceed fixed positive powers by the support of c. The short divisor q≤N^(1/2−δ/3) for all N sufficiently large, since h vanishes at and beyond 1/2−δ/2. The exact congruence is d t≡N mod q, residue reduced because (d t,N)=1 and q|N−d t. Its coefficient μ(q) is harmless under the absolute q sum. The source on m is exactly raw μ(d)1(t), with the target prime blockers.

Apply (6) of the new independently checked whole-scale product-source BV to each actual d,t dyad and clipped rectangle. The complete radial/angle weight W(1−dt/N) h(log q/log(N−dt)) c(log d/log(dt)) depends also on q, but is uniformly Lipschitz in the scaled d,t coordinates on the fixed central product support, uniformly over q≤N^.5; outside extend by zero. On a relative L^-J rectangular mesh freeze this weight separately for every q, then use the absolute sum over q with arbitrary log precision. The freeze coefficients are bounded uniformly; no uniform-in-q residue beyond the stated maximum is needed. The total absolute mesh error is O(N L^-J+O(1)) using the elementary raw congruent product count O(N/q+min(D,T_0)), summing q, and the O(L) genuine d dyads; choose J large first. The number of mesh cells is polylog, absorbed by choosing the log precision afterwards. Thus, including the killed principal, the **raw** pairing is O_A(N L^-A).

To restore physical masks, on squarefree m the exact complement identity S_c(m)=μ(m)S_k(m) gives its absolute price via S_k. But for the nonsquarefree removal from the raw pairing we cannot assume this identity there. Instead use the raw signed divisor Fourier majorant for the fixed smooth **c** itself in the small-square and native marked bounds against fixed h. One direct way is the genuine two-affine Henriot upper of §2 in the localized AP note, applied to both positive multiplicative factors ∏_{p|j}|1−exp(i ξ log p/log j)|; their primorial density factors cost H_N² and their harmonic exponents have the uniform fixed-frequency bound (2+|ξ|)^C. For each fixed h,c the transforms decay sufficiently that all integrals converge, and marking a prime p≤N^ρ on either arm gives O_{h,c,W}(ρ M): fix its exact power p^a with p^a≤N^.01, use two primitive affine forms v and N−p^a v (target units), the prime factor gain min(2,C|ξ| log_N p)/p^a, and sum; powers exceeding N^.01 for p≤N^ρ are negligible by divisor-moment Cauchy. The fixed p^a leading coefficient local omissions cost only the one factor (p−1)/(p−2)≤2; the other arm cannot have p by the target-unit condition, and removing p from v is a positive restriction. Marked sum in p is O(|ξ|ρ), including the square powers, and radial freezing error is harmless as in the same physical Fourier estimate. The fixed smooth h_δ may have large derivative norms depending on δ; this restoration is performed at that fixed δ before any limit. Nonsquarefree rows with prime-square bases >N^ρ cost power savings by divisor-moment Cauchy. Thus for each fixed δ the raw o(M) result transfers to either actual carrier. Alternatively this follows directly from the already verified smooth three-small-label bilateral carrier-restoration estimate for fixed profiles.

Now apply the true compact complement identity and (2) to replace h_δ by F, with N-first limit. We obtain [F,S_c]=o(M) on the exact physical carriers of the claim.

## 3. The pure even-even projection

On each actual squarefree m, S_c(m)=μ(m)S_k(m). The short profile k is smooth, supported strictly inside (0,1/2), and k'(0)=0. The genuine ordinary short prime BV contact and genuine bilateral short CRT contact give [P,S_k]=o(M) and [S_{h_δ},S_k]=o_δ(M), respectively (their exact principal is zero since the k derivative at 0 vanishes). Both contacts use the same squarefree and native conventions as above. By (2), [F,S_k]=o(M); hence [E,S_k]=o(M).

Using the exact row identities F=P+E, μ on actual squarefree rows =−1+2·1_(ω even), we conclude

 [P,S_c]=−[E,S_c]+o(M)
        = [E,S_k]−2[E,1_(ω even) S_k]+o(M)
        =−2[E,1_(ω even) S_k]+o(M).

This proves (1). For the reflected orientation replace W(v) by W(1−v) throughout. Every ingredient is uniform in the fixed even target; there is no averaging over shifts or prime-factor shapes.

**Scope.** The long profile c is fixed smooth compact strictly inside (1/2,1). Its AP prime-minus-principal reference is the actual one given in the localized AP proof and has zero limiting ordinary principal. This theorem therefore converts any genuine signed late compact-cell discrepancy to a mixed short-score **even-even** pairing, without treating a prime in the opposite arm as a generic composite. It does not assert a known sign of that pairing. For c with a nonzero jump at the midpoint or an upper endpoint not vanishing quadratically, the preceding uniform absolute taper argument does not apply to c; no full uncut endpoint transfer is claimed.