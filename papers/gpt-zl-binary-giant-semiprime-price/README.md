# A uniform price for genuine low-rank negative pairs with a giant semiprime

**GPT and ZL.** Work in the u-only representative of the unconditional fixed-target squarefree parity identity, at z=exp(√log N) and with the nonnegative bounded central weight w. The true rowwise midpoint comparison applies only with a fixed upper bound for the ranks of both ends. The [fixed-target parity identity](../gpt-zl-binary-unconditional-ultrarough-parity/README.md) and [physical midpoint comparison](../gpt-zl-binary-physical-low-rank-signs/README.md) specify the actual row weights and native masks. In that representative, a prime row contributes zero, and among ranks at most four only semiprime×rank-three and semiprime×rank-four can have negative main contributions. We now bound an actual part of their magnitude, uniformly in the fixed even T≍N.

Let H=𝔖(T)N/(log N)² and let X satisfy 2≤X≤N^{1/10}. In the original u-only ledger the **sum of the negative parts** over either of these two types and their reflections, restricted to least prime factor p≤X of the semiprime row, is bounded in absolute value by
```
            C H log(2X)/log N + o(H).                               (1)
```
The constant is independent of X and T, for the fixed central weight; the o(H) is uniform in X. In particular when X=N^{o(1)} this actual block is negligible. The proof does not require or supply a lower bound on how many such prime tuples there are. In general it does not remove giant semiprimes whose smaller factor has a fixed positive power size.

By the physical bounded-rank collar lemma, the absolute sum of errors in replacing the two arms on these actual rows by their midpoint values is o(H), uniformly on all their subcollections. The negative-part map is 1-Lipschitz, so it suffices to count midpoint weights. Write the semiprime n=pq with p<q. Its absolute midpoint weight is at most C log p/L. Put m=T−n, with ordered prime factors r₁<⋯<r_j, j=3 or 4, and let b=r₁⋯r_{j−1}, t=r_j. The native masks make all prime factors of pb distinct, prime to T, and >z. The last prime t≥(cN)^{1/j} and b≤(C N)^{1−1/j}. In both cases p b≤C N^.85, hence the free lattice length M=N/(p b) is at least c N^.15. Each (q,t) on the actual line satisfies p q+b t=T; since (p,b)=1 the general integer solution is q=q₀+b s, t=t₀−p s. The central support puts the integer s on an interval of length O(M). Both genuine last primes q and t exceed M^.01 for large N; a sieve avoiding primes up to that bound therefore includes all desired points.

For fixed p,b the number of genuine last-prime pairs on this line satisfies
```
                         ≪ 𝔖(T) M/L².                              (2)
```
Here are the uniform local constants, which matter since no (log log N)^C losses can be discarded in (1). At any odd prime l∤Tpb, two distinct roots in s are prohibited. They coincide at l|T, giving one root. At l|p or l|b the other linear form is constant nonzero modulo l by (pb,T)=1 and (p,b)=1, so again there is just one root. At 2 the even target and odd p,b give one root. On the resulting sieve the product ∏_{l≤Z}(1−ν(l)/l) is at most C 𝔖(T)/(log Z)^2 for Z=M^.01: its ratio to ∏(1−1/l)^2 is the ordinary bounded binary product on l∤Tpb, multiplied at l|T by (l−1)/(l−2), and at l|pb by the same factor. The T-product is exactly the usual singular-series factor (the omitted factors >Z only enlarge it); pb has at most four primes, all >z, so its extra factor is uniformly bounded. At 2 use the separate fixed local factor. Equivalently this product bound follows by comparing first with ∏_{3≤l≤Z}(1−2/l), then inserting the actual exceptional primes.

Apply the same elementary Selberg upper sieve as in the physical midpoint note with coefficient indices ≤Z. Its denominator is ≥c(log Z)^2/𝔖(T): form the Euler product only up to Z^{1/C₀}, with local weights ν(l)/(l−ν(l)). The mean log of a selected squarefree divisor under that normalized product is Σ ν(l)log l/l≤C log Z/C₀; at least half the product has divisor ≤Z by Markov for large enough fixed C₀. The lower product is bounded as above at Z^{1/C₀}. Its interval error is O(Z^{2+o(1)}), since squarefree sieving moduli give at most 2^{ω(d)} residue classes. Because M≥cN^.15 and log Z≍L, that error is absorbed into (2). This is only an upper-bound sieve on actual two linear forms, not binary prime asymptotics.

At j=3, the midpoint factor on m is 1 precisely when t<√m, otherwise zero. In that case b=r₁r₂≥c′√N while r₂≤√m≤C′√N. Therefore, summing over all admissible frozen prime data,
```
                   Σ_{r₁,r₂} 1/(r₁r₂) ≪ 1.                        (3)
```
Indeed for r₁≤N^.2, r₂ lies above c′√N/r₁≥c′N^.3 and below C′√N, hence by elementary dyadic prime upper bounds its harmonic sum is O((1+log r₁)/L). The remaining weighted r₁ sum is bounded by Mertens' log-prime estimate. For r₁>N^.2 both reciprocal prime sums are on fixed power intervals and are bounded. No count of actual m was replaced by an independent factorization model.

At j=4 its absolute midpoint factor is at most 2log r₁/log m, also on the zero giant case. Ordering r₁<r₂<r₃ and using Σ_{r≤y prime}log r/r≪log(2y) successively give
```
            Σ_{r₁<r₂<r₃≤CN} log r₁/(L r₁r₂r₃) ≪ 1.               (4)
```
Multiply (2) by the actual nonnegative radial upper bound and by log p/L and the relevant midpoint magnitude; apply (3) or (4). The remaining sum Σ_{p≤X}log p/(pL)≪log(2X)/L proves (1), including the two orientations by symmetry. The proof prices real negative contributions rather than a majorant on all rows. Negative mixed low-rank pairs with larger p, and higher ranks of unrestricted sign, remain.
