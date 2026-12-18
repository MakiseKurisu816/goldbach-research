# An absolute small-factor bound in a smoothly mixed physical Goldbach remainder

**GPT and ZL.** A smooth average of legitimate below-root divisor cutoffs improves a **signed** low-prime estimate to a bound for the actual sum of **absolute row magnitudes** of this mixed representative. This controls contributions of either sign before cancellation. It is not an estimate for an unsmoothed sharp cutoff or a proof of the sign on the complementary large-factor region.

## 1. The precise physical representation

Take a fixed nonnegative C-infinity probability density φ compactly supported in (.47,.49). Let N be any sufficiently large fixed even integer, L=log N, H=𝔖(N)N/L², J(N) the existing radial binary model, and w the same bounded smooth central weight. Work on the exact native central squarefree, N-unit, z-rough support C(n), z=exp(√L); its two arms are then relatively prime. Write P_N for the actual unweighted-prime indicator with the original weight w and unit gate, and

    S_t(n)= C(n) w(n/N)/log n ∑_{d|n, d≤N^t} μ(d)log(n/d),
    R̄(n)=P_N(n)−∫ φ(t) S_t(n)dt.

The interval lies below the square root by a fixed power. Uniformly in .47≤t,s≤.49, the [genuine finite-mask analytic estimates](../gpt-zl-binary-absolute-either-low-localization/README.md) give S_t*S_s=𝔖(N)J(N)+O_A(N/L^A) and P_N*S_t=𝔖(N)J(N)+O_A(N/L^A). Indeed the literal moduli for the BV prime cross are ≤N^{.49+o(1)}. In the short–short integer progression count the residue-class rounding at most N^{.98+o(1)} is power-saving. The harmonic change from the variable cutoff to the fixed small smooth reference only needs the changed true divisor to exceed N^.06; it retains uniform partial summation endpoints. The reference model, unit factors, finite sieve masks and their moments are otherwise unchanged. Thus (with the irrelevant O(1) nonunit central primes treated as usual),

    G_w(N)−𝔖(N)J(N) = ∑_{n+m=N} R̄(n)R̄(m) + O_A(N/L^A).               (1)

For this legitimate mixed representation, uniformly for 0<b≤.001,

    ∑_{n+m=N} |R̄(n)R̄(m)| ≪_{φ,w} H,
    ∑_{n+m=N; P⁻(nm)≤N^b} |R̄(n)R̄(m)| ≪_{φ,w} b H.                    (2)

A sum without any eligible small prime is zero. All pairs are physical and counted once. Neither inequality gives a positive lower bound for G_w: the constant in the global absolute estimate is not shown to be smaller than the binary model coefficient. The equality and bounds in (1)–(2) concern the **same** mixed factors; it would be invalid to assign (2) separately to the original sharp weights.

## 2. Exact factorwise control after Fourier inversion in the smooth cutoff

Write x_d=log d/L. On the relevant interval x≥0 put U(x)=∫_{t≥x}φ(t)dt, and extend U smoothly to compact support to the left of zero while agreeing everywhere for x≥0. Set U₁(x)=xU(x); both Fourier transforms decay faster than any power. On each central native composite n, R̄(n)=−∫φ S_t and hence equals
     
    −w(n/N)∑_{d|n} μ(d) [U(x_d)−(L/log n) U₁(x_d)].

It is zero on primes because all short cutoffs give exactly the true prime row there, and it vanishes off the genuine native gates. Fourier inversion and squarefreeness give on the composite rows
     
    ∑_{d|n} μ(d)e(ξ x_d)=∏_{p|n}(1−e(ξ log p/L)).

The ratio L/log n is uniformly bounded on the central support. With Ψ(ξ)=|Û(ξ)|+|Û₁(ξ)|, the resulting upper envelope for the absolute product at n,m=N−n is therefore a constant times
     
    ∬ Ψ(ξ)Ψ(ξ′) ∏_{p|nm} min(2, s log p/L) dξ dξ′,
    s=1+2π(|ξ|+|ξ′|).

There is one factor for each prime of the squarefree product nm because the two native target-unit endpoints are coprime. The same envelope is a valid nonnegative bound if a prime row happens to occur; there the actual factor vanishes. All Fourier moments of Ψ needed below are finite fixed constants.

## 3. A genuine two-form weighted sieve, uniform in frequency

Put T_s(M)=∏_{p|M}min(2,s log p/L). On central squarefree, fixed-target-unit rows M=n(N−n), we claim uniformly in s≥1 and 0<b≤.001 that

    ∑ T_s(M) ≪ H (1+s)^6,
    ∑_{P⁻(M)≤N^b}T_s(M) ≪ b H (1+s)^7.                              (3)

Dropping any additional native z-rough condition in these nonnegative upper bounds is harmless. Set x=min(.001,1/(4s)), y=N^x. If y<2 then s≫L. Direct Cauchy and the ordinary divisor second moment give ∑τ(n)τ(N−n)≪N L³, smaller than H(1+s)^6. A nonempty low event requires b≥log2/L, so also bs≫1 in this case. We can assume y≥2 henceforth.

For p≤y the weight is g(p)=s log p/L≤1/4. For larger prime factors keep the bound 2^{ω(M_big)} with M_big the product of primes dividing M which exceed y. As in the elementary entropy compression,
     
    2^{ω(M_big)} ≪ ∑_{d|M_big, d≤√N} 2^{ω(d)}.
    
Indeed with r=ω(M_big), choose j=floor(.24r) factors uniformly. Their mean log product is ≤.481 L, so a fixed fraction have product ≤√N. Stirling and H_ent(.24)+.24log2>log2 give the stated domination, with bounded r absorbed in the constant.

For fixed such d squarefree, coprime to N, d|n(N−n) restricts n to at most 2^{ω(d)} CRT classes. All primes p≤y are coprime to d. In the progression of length O(N/d) there are exactly two classes at p with p|n(N−n) unless p|N, when there is one; write their densities as ρ_N(p)=2/p or 1/p respectively. In particular ρ_N(2)=1/2. To upper-bound the product of g(p) on the small prime factors, independently put each prime p≤y into a random sieve set with probability 1−g(p). For each actual integer M, the probability that no selected prime divides M is **exactly** ∏_{p|M,p≤y}g(p); this finite randomization is an identity and imposes no independence assumption on the two arithmetic rows.

Uniformly for any deterministic realization T of the random sieve, the elementary two-dimensional Selberg upper bound in this progression is
     
    ≪ (N/d) ∏_{p∈T}(1−ρ_N(p)).

For detail, at coefficient radius y the positive Selberg denominator is at least a fixed fraction of ∏_{p∈T,p≤y^{1/C}}(1−ρ_N(p))^{-1} by the usual mean-log-divisor Markov bound, since ∑_{p≤y^{1/C}}ρ_N(p)log p≤2log(y)/C+O(1). Extending this Euler product to every p∈T costs only an absolute factor by Mertens on y^{1/C}<p≤y, with bounded y covered separately. The interval rounding error O(y³) is absorbed since N/d≥√N, y≤N^.001 and every such sieve product is ≫1/log(2y)². These estimates hold with the same constants for every subset T, including the empty one.

Now take the expectation. The product becomes

    ∏_{p≤y}(1−ρ_N(p)+g(p)ρ_N(p))
       ≪ ∏_{p≤y}(1−ρ_N(p)) exp(C ∑_{p≤y} g(p)/p)
       ≪ 𝔖(N)/(log(2y))².

Here ρ_N(p)/(1−ρ_N(p))≤6/p and ∑_{p≤y}g(p)/p≪s log(2y)/L≪1. The last product is the actual binary singular product up to y, bounded above as stated by Mertens and the usual missing target-factor inequality. Finally the remaining d-sum costs at most ∏_{y<p≤2N}(1+4/p)≪(L/log(2y))^4. This proves the first inequality of (3), since L/log(2y)≪1+s.

If b>x, then x=1/(4s), as b≤.001, and the first bound already implies the second. Otherwise b≤x. Open the low event by one actual p≤N^b dividing M, summing nonnegatively. No p|N occurs on the native unit rows. Keep its factor g(p), use the at most two CRT placements for p, and remove this one prime from the random small-prime sieve. The other big divisor is still coprime to p. The progression length N/(pd)≥N^.499 is sufficient to absorb the same absolute Selberg rounding. Removing one local factor costs at most an absolute constant because every 1−ρ_N(p)≥1/3. The preceding proof therefore gives at most C H (1+s)^6 g(p)/p for each fixed p, including its two placements. When the prime sum is not empty b≥log2/L, and ∑_{p≤N^b}g(p)/p≪s b. This completes (3).

Integrating (3) in the two Fourier variables against Ψ(ξ)Ψ(ξ′) proves both assertions in (2). In particular the total positive and total negative mass of the genuine either-low region are separately O(bH), not just their difference. The remaining both-high signed sum, whose sign still must be established, is the one built from the smoothly averaged factors in (1).

## Global absolute high-rank tail for a Gevrey choice

Keep the same genuinely mixed sub-root cutoff R̄ and fixed central weight as in the smooth absolute small-factor result. Choose its normalized probability density φ to be a fixed Gevrey-2 bump supported in any fixed closed subinterval of (.47,.49); more generally any suitable strict sub-root interval in the companion's calibration works. On the actual native squarefree unit rows n+m=N, put r=ω(nm). Uniformly for λ≥2,
    
    ∑ λ^r |R̄(n)R̄(m)| ≤ C H exp(C λ² log(2λ)).                        (1)

It follows, as R→∞, that

    ∑_{ω(nm)≥R} |R̄(n)R̄(m)|
       ≤ H exp(−(1/2)R log R + (1/2)R log log R + O_{φ,w}(R)).             (2)

In particular one can discard the high-rank portion at absolute cost εH using a rank cut of order log(1/ε)/log log(1/ε), **independently of any least-prime cutoff and independently of N**. The actual finite remainder beyond neither filter is not known to have the required sign. This concerns only the smooth representative, not arbitrary sharp cutoffs.

### A genuine Gevrey probability density

One may take φ proportional to exp(−1/(t−t₀)−1/(t₁−t)) on t₀<t<t₁ and zero outside, with .47<t₀<t₁<.49. Its derivatives of order j are bounded by C^{j+1}(j!)². For the one-sided exp(−1/t) function at positive t, Cauchy's estimate on a disc of radius c t gives j!(C/t)^j exp(−c′/t). Maximizing in t proves the derivative bound; the reflected factor and product obey it by Leibniz's formula. The compactly supported left extension of U from the smooth companion may use an integral of another such bump, equal to one near x=0, then multiply by ∫_{t≥x}φ(t)dt as before; both U and xU have the same type of derivative bound. Repeated integration by parts with j comparable to a sufficiently small √|ξ| proves that the Fourier envelope Ψ from that note is at most C exp(−c √|ξ|).

### Tilted random sieve, uniform constants

At Fourier parameters ξ,ξ′ put s=1+2π(|ξ|+|ξ′|). From the absolute-factorization proof it suffices to bound the positive weight
     
    ∏_{p|M} min(2λ,λ s log p/L),      M=n(N−n),       L=log N .

Choose δ=1/(1+log(2λ)), x=min(.001,δ/10,1/(4λs)), y=N^x. For y≥2 the small weights g(p)=λs log p/L≤1/4 may be treated by the same actual random presieve, with the Euler cost
     
    ≪ 𝔖(N)/(log(2y))²,

uniformly in λ,s: the correcting exponent is O(λs∑_{p≤y}log p/(p L))=O(1). To control the remaining prime factors M_big, let r′=ω(M_big), j=floor((1−δ)r′/2), and choose its j smallest prime factors. Their product d never exceeds N^{1−δ}, since log d≤(j/r′)log M_big≤(1−δ)L (indeed n(N−n)≤N²/4); the empty case is covered by d=1. Consequently
     
    (2λ)^{r′} ≤ K_λ ∑_{d|M_big, d≤N^{1−δ}} K_λ^{ω(d)},
             K_λ=(2λ)^{2/(1−δ)} ≤ e² (2λ)² .

The final inequality follows from δ/(1−δ)=1/log(2λ). There is no λ-dependent combinatorial constant hidden here. After at most 2^{ω(d)} actual root classes at the large primes of d, the genuine interval length scale X=N/d is ≥N^δ≥y^{10}. The deterministic Selberg upper for any subset of the small primes, including its O(y³) rounding, is therefore uniform relative to X times its local product (which is ≫1/log(2y)²). In particular there is no need to assume d≤√N at this step. Averaging the independent sieve selection now gives the displayed small-prime Euler cost.

At the large labels use ∏_{y<p≤2N}(1+2K_λ/p)≤exp(CK_λ(1+log(L/log(2y)))); this is just Mertens and log(1+t)≤t. Since L/log(2y)≤Cλs, the tilted positive arithmetic weight is bounded by
     
    H (C λ s)^{Cλ²}.
    
If y<2 there need be no small sieve. Then λs≫L for all sufficiently large N: this is direct if the last entry in x is less than log2/L, and if δ/10<log2/L then λ is itself exponential in L. Use the same d≤N^{1−δ} divisor compression, elementary counting of its root classes (each progression has at most O(N/d) integers), and the full Euler product up to 2N. The bound is N exp(Cλ²(1+log L)); as H≫N/L² and λs≫L, this is again H(C λ s)^{Cλ²}. These frequency estimates are uniform without assuming a least-prime lower power.

Finally integrate against Ψ(ξ)Ψ(ξ′). The moment of (1+|ξ|+|ξ′|)^k under exp(−c√|ξ|−c√|ξ′|) is ≤exp(C(k+1)log(2+k)), by a Gamma integral or the substitution u=√|ξ|. With k=O(λ²), this proves (1). Markov's inequality for λ^{ω(M)}, taking λ=√(R/log R) for large R, proves (2). The finite-rank complementary signed sum is not evaluated.
