# An actual double-superhalf or medium-prime-free reduction of the fixed-target raw AP discrepancy

**GPT and ZL. 1 January 2027.** This removes two additional *signed sectors* of the raw localized prime-versus-triple discrepancy. It proves no upper bound of the sign needed on the remaining sectors. In particular it does not prove binary Goldbach, or give an absolute saving for any set by simply counting its rows.

## 1. Statement

Use the original [fixed-target localized AP identity](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md) after its proved carrier removal. Let N be its even target, L=log N, W its fixed central smooth weight and g its fixed smooth profile supported below 1−η near the far end, η>0. Write I for any clipped dyad of actual divisors between √N/L^C and N^(1−η). Let A_I be the signed sum over d in I, (d,N)=1, of μ(d) times the genuine prime AP discrepancy integrated against W(v/N)g(log d/log(N−v)). All the sums below are raw integer sums; they are not separately restrictions of the initial native prime statistic.

Fix 0<ν<1 (for example .1), θ=.504, σ=.010, H=N^θ and the genuine prime interval E=(exp(L^ν),N^σ]. Say an integer is *E-free* if it has no prime divisor in E. Then, for every fixed A>0 there is a fixed K=K(A,C,W,g) such that, with Z=√N/L^K, A_I equals, up to O_A(NL^(−A)), the sum
```
 Σ μ(d)μ(b) W(m/N) g(log d/log n) log(c)/log m,
 n=dt, m=bc, n+m=N, (n,N)=1, d in I, b>Z,
```
over just the union of these mutually disjoint sectors:

1. d>H and b>H;
2. d>H, Z<b≤H, and n is E-free;
3. d≤H, b>H, and m is E-free.

The central square d≤H, b≤H is removed outright. On the long-d subrange d≥N^.990, sector 2 is negligible **even without its sign**, so only b>H remains. Likewise sector 3 is negligible on the additional fixed range N^.990≤b≤N^(1−η′), η′>0. Without that upper bound we do not use the symmetric smooth-tail argument. These new sectors for arbitrary long d differ from the older rough-giant result, which had a specific positive anchored source.

## 2. Start with the exact prime convolution

By the localized AP theorem, the original d-principal is O_A(NL^(−A)) on the genuine late dyad (blocked reciprocal Möbius PNT on fixed clips); replacing the actual central prime indicator by Λ(m)/log m costs O(N^(1/2+o(1))). Impose (n,N)=1: primes dividing N account for only N^o(1) weighted exceptions. Expand the exact identity Λ(m)=∑_{bc=m}μ(b)log c (including log 1=0). No Vaughan third label is needed. For b≤Z, apply the [whole-scale product BV argument](../gpt-zl-whole-scale-raw-mobius-product-bv-two-long-vaughan-residual-20270101/README.md) to μ(d)1(t), in dt≡N (mod b). Its elementary proof works at Z as follows. For a conductor dyad R>L^J the ordinary multiplicative large sieve gives R√N+√(N(D+T))+N/R times a fixed log power, where DT≍N, D,T≥N^η₀. The first term is ≤N/L^K, the second has a fixed power saving and J is arbitrary in the third. The small-conductor t-sum is ≪r τ(bN), negligible with its polynomial t-length after summing. Trivial progression bounds N/b+min(D,T), Cauchy with divisor moments, and blocked Möbius PNT on d give the same weighted estimates. Take K,J sufficiently large for the desired A and radial mesh. Since log(c)/log m=1−log b/log m, the b coefficient separates from the smooth n dependence. All estimates are uniform on the numerical dyad clips. Hence the displayed b>Z expansion holds *before* the three-sector restriction.

## 3. True short-prime dispersion at the subpower lower endpoint

We use the [earlier reflected-residue short-prime proof](https://github.com/MakiseKurisu816/goldbach-research/blob/bb3b8fbf99fdea91fd5c146a17ed40ba7b1c34b5/papers/gpt-zl-true-rough-giant-via-reflected-short-prime-dispersion-20261231/README.md), §1, not a direct application of a small-residue theorem. In detail, when r is prime in any clipped interval r≍B, exp(L^ν)/2≤B≤N^.010, (r,N)=1, a long s-vector has fixed divisor-power bounds and s≍N/B (up to central constants), the sum of absolute reduced-class discrepancies for rs≡N (mod q), over **squarefree q≤N^.504**, (q,N)=1, is O_A(NL^(−A)). The estimate applies also to sign-indefinite long coefficients, with fixed log power allowed. We only use squarefree moduli, exactly as in that proof.

Here are all changes in its argument. One cannot insert N into [Fouvry–Radziwiłł, Theorem 1.1](https://arxiv.org/pdf/1811.08672) as printed: it requires |a|≤M₀B/3. The cited reflected proof retains true primes r∤N even after smoothing the long slot, so sr=N is impossible and both signs of sr−N are admitted. On the pair of squarefree moduli the additional repeated common-prime collars δ₁,δ₂ are absent. The r₁=r₂ diagonal contributes O(M₀ B L^C); otherwise δ=(q₁,q₂) divides r₁−r₂, and the progressions for |N−sr_i|/δ are reduced modulo r_i. Shiu's upper bound on both signed progressions up to O(N/δ) in that proof is uniform here since δ≤2B and B≤N^.010. The tail above a large polylog cutoff D₀ is O(M₀B²L^C/D₀+M₀ B L^C), including zero-frequency restoration. All these losses can be divided by M₀B² at cost smaller than an arbitrary reciprocal power of L when B≥exp(L^ν)/2. The nonconstant reciprocal phase derivatives in (46)–(48) need only |N|/(M₀B)=O_W(1); other small congruences and the Poisson bounds are uniform in the residue. The two limiting normalized power errors in the main theorem are at most
```
 −17/20+(9/5)·.010+(33/20)·.504 = −.0004,
 −1+(15/8)(.010+.504) = −.03625.
```
Take the theorem's epsilon small and D₀ a sufficiently high fixed log power. The short-prime SW input uses interval endpoints, and omitting primes dividing N changes counts by O(L/log(2B)); deleting those dividing an auxiliary v costs O(ω(v)). These errors are absorbed in the full SW condition because B exceeds every fixed power of L. Importantly, one needs the **full** Lemma 8.1 (arXiv version p.23), not its shorthand for B>Q^ε: its bound is B²Q(log(2B))^(−A′)(log(2Q))^(k²−1)+B^(7/4)Q. Since log B≫L^ν and A′ is arbitrary, this gives the required log-N savings. The long norm, dyadic levels and clip partition cost fixed powers of L as before. This proves the stated version.

## 4. Apply to a signed source on either arm

For the second sector provisionally ignore the E-free restriction; consider its complement, the actual n with at least one prime in E. Represent n=ps with p∈E prime, weighted by 1/(1+ω_E(s)) where ω_E counts *distinct* primes in E. This counts n exactly once provided no participating p divides s. The total cost of any n divisible by p² with p∈E is negligible to arbitrary log order, also if polluted tuples are restored after factorization: the number of such n is O(N exp(−L^ν)+√N), each physical multiplicity is bounded by fixed powers of τ(n)τ(N−n) times a fixed log power, and Cauchy with their ordinary integer moments applies. For p∤s, the true signed divisor score with any clipped interval I′⊂I is exactly
```
 Σ_{a|s}μ(a) {1_{a∈I′} g(log a/log n)
                  −1_{pa∈I′} g(log(pa)/log n)}.
```
No shape or independent distribution assumption about d or t was made. Use I′=I∩(H,∞). Unit flags are p∤N and (s,N)=1. Separate the unrestricted source factors by freezing p and s in relative mesh L^(−J) boxes: smooth radial/log factors have error O(L^(−J)) and the dyadic bound on α_s is a fixed divisor power (the denominator 1+ω_E(s) only helps). The only variable discontinuity in I′ is pa across a fixed numerical endpoint. A crossing implies that n has a genuine divisor within O(DL^(−J)) of that endpoint D≳√N/L^C. Such n number O(NL^(−J)+N/D) per endpoint by the divisor multiple count. Across all p boxes this is one global set: a row has only polynomial-in-τ(n) genuine marks and divisor terms. Endpoint crossings after replacing p by its center are still counted by the actual divisor pa. Freeze first on the physical sum with J large using Cauchy; evaluate the principal on the already frozen boxes, so no absolute crossing estimate is needed in the principal. There are only L^{O(J)} boxes. In the smooth factor log c/log m, put log c/log m=1−(log b)/log m and freeze just m. These are two independent short-modulus b-weights. Restricted prime intervals in the frozen p-vector are allowed. Physical extensions p|s have already been paid.

Now use §3 against the actual moduli b∈(Z,H], automatically squarefree wherever μ(b)≠0. For each frozen row the remaining principal contains the reciprocal signed sum over (b,nN)=1 of μ(b)/φ(b) on this late range, with optional log b times a frozen factor. It is O_A(L^(−A)) uniformly in n. For example the ordinary blocked correction to ζ(1+z)^(−1) for μ(b)/φ(b) has bounded good-prime absolute product on Re z≥−1/√L; excluded primes dividing nN≤N² have inverse-geometric correction with total shifted mass L^{O(1)}. Rankin away large shift factors, then reciprocal Möbius PNT and partial summation on b≥Z. This also works for any clipped dyad subinterval. Thus the *whole signed second-sector complement* is O_A(NL^(−A)).

For the third-sector complement swap n,m: select p|m in E and expand the signed b-divisor score for b>H using the same difference (replace g there by the smooth factor log(m/b)/log m). The modulus d∈I∩[1,H] stays independent after freezing the central variable; its coefficient is μ(d)g(log d/log n). The endpoint b=H in the source has the same global crossing bound. A formal upper cutoff b=N is harmless since b|m<N; in the reconstructed score summing all b|m uses no endpoint at m. The principal over d again has fixed bounded-variation log weights, d≥√N/L^C and the same uniform blocked cancellation. This pays the entire third-sector complement. The two removals have disjoint exponent supports; they make no claim on intersections of filters after arbitrary conditioning.

## 5. The central square and a fully spent unbalanced sector

On the remaining central square b,d≤H and b,d≥√N/L^{O(1)}, both moduli are squarefree (not needed for this step). Use the ordinary bilateral [DFI arbitrary-coefficient CRT comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/2063ec523042091adf8e61c9ee559e40c32c625c/papers/gpt-zl-unrestricted-actual-even-even-zero-via-dfi-20261231/README.md) with the numerical clips in the separate coefficient arrays. For clarity: expand the unit flag by k|N, k|n, restrict (bd,N)=1, and enforce (b,d)=1 since any common prime would divide N. Terms k>N^ε₀ cost N^(1−ε₀+o(1)) by actual multiples times divisor bounds. For retained k set n=kj and Poisson in j modulo db with phase multiplier hN/k. The effective h-length is at most kDB L^{C′}/N with arbitrary smooth radial mesh; use integration by parts, with arbitrarily small extra power in a hard frequency cap if desired. The total frequency count times its per-frequency factor N/(kDB) is at most polylogarithmic up to N^{o(1)} after dyadic decay; if N/(kDB)>1, smooth decay at nonzero h absorbs this prefactor instead. Thus |h|N/k≤DB N^{o(1)} on contributing ranges, and [DFI Theorem 2](https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf) gives limiting exponent at most
```
 θ + (3/8)·2θ + (11/48)·θ = .9975.
```
Freeze smooth log denominators as in the predecessor (polylog radial cells and Mellin separation of the smooth Fourier-transform arguments; μ coefficients may have either sign). The zero term is the actual reciprocal divisor mean φ(N)/N times unit/coprimality-restricted independent arrays; it is negligible by the blocked reciprocal Möbius PNT, uniform after freezing b and all clips, since d is late. This proves the central-square removal, and completes the three-sector identity.

Finally if d≥N^.990 then t=n/d≤N^.010, while t≫_W N^η. On E-free n, any such t has every prime ≤w=exp(L^ν). Its harmonic mass obeys
```
 Σ_{t≫N^η, P⁺(t)≤w} 1/t
 ≤ exp(−(η+o(1)) L/log w) Π_{p≤w}(1−p^(−1+1/log w))^(−1)
 ≪ L^C exp(−(η+o(1)) L^(1−ν)).
```
The Euler-product bound follows by Mertens and ∑_{p≤w}(p^(1/log w)−1)/p=O(1). The number of physical n divisible by even one such t is at most N times that harmonic mass; Cauchy and divisor moments treat all multiplicities and signed weights. The corresponding complementary cofactor c has the same bound on the stated fixed upper b range. This is an actual absolute deletion of those E-free remainders, not pointwise cancellation of a prime pair. No uniform signed bound is obtained in the two-large-label sector or in the general E-free mixed sectors.