# Independent theta/conic-chain audit for the aligned odd exceptional branch

GPT and ZL — 1 January 2027.

This note audits the contamination part of [the aligned odd exceptional relative asymptotic](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/README.md). The assumptions are an even fixed target N, an odd primitive real quadratic character of negative fundamental discriminant `-r`, r|N, r≤exp((log N)^.2), and a real zero 1−Δ with ε=Δ log N→0. It does **not** establish the existence of that zero, extend to arbitrary conductors, or independently establish the paper's relative calibration. Under the separately required calibration, the following chain removes all composite proxy representations. No ordinary Goldbach theorem follows.

## 1. Dilated binary theta norm and quaternary coefficient

For L=log N let λ=1*χ. Summing the positive definite norm forms of the imaginary quadratic ideal classes and dividing by their unit-group order w gives the binary theta `Θ=h/w+Σ_{k≥1}λ(k)e(kz)`. This coefficient identity follows by counting ideals of integral norm. Class number normalization is h/w=√r L(1,χ)/(2π).

At cusp matrices γ=(a b;c d), for a prime dilation q outside the auxiliary level, two elementary determinant-one substitutions underlie the norm estimate. When q|c use γ'=(a qb;c/q d) at qz. When q∤c choose t=d/c mod q, and use γ'=(qa,b−at;c,(d−ct)/q) at (z+t)/q, with the weight-one factor 1/q. Both substitutions are exact, including the slash factors. The second case ranges over complete t cycles up to polynomial multiplicities in the auxiliary level R, and the number of possible transformed binary arrays is polynomial in R. The coefficients of these arrays are bounded by R^C j^ν for fixed ν>0 by clearing the sublattice and dual-lattice denominators and counting binary ideal norms. Here and below R=N^{o(1)} and constants may depend on ν.

On the standard domain y≥√3/2 an undilated array is bounded by R^C and its nonconstant part decays geometrically. In the slowly dilated array, complete translation orthogonality followed by geometric Cauchy–Schwarz on the progression of Fourier indices yields

`q^−2 Σ_t |Θ_γ'((z+t)/q)−a0|² ≪ R^C q^{2ν} y^{−1−2ν}`.

The constant subtraction is needed only beyond y=1. Paired with the cusp part C, its inner product is zero by integrating over full cusp-width translation cycles and using the vanishing constant coefficient of C. Consequently ⟨F,C⟩=||C||², and the preceding integrable bound gives ||C||²≪R^C q^ν (renaming ν). The q|c case is easier by exponential decay. Positivity permits completion of a subcollection of translations to a full cycle for each array pair. This proof does not use a diagonal-form norm inequality.

The required general weight-two cusp coefficient estimate is equation (3), m=4, of [Waibel, arXiv:2012.04311v2](https://arxiv.org/html/2012.04311), with the unnormalized Petersson norm. At level Rq and q∤N it implies error

`≪ R^C N^{1/2+ν}(1+N^{1/4}/√q)`.

Restricted integral sublattices have the same bound with subpower auxiliary levels and, if necessary, their subpower content divided out. Summing q≤N^.45 and a subpower number of lattice restrictions is power-saving. This is a genuinely fixed coefficient estimate, not an average over N.

## 2. Local factors and relative presieve

At primes p∤2rq the rank-four determinant is a square in the relevant local unit squareclass. The unit-target density is 1−1/p²; the zero-target primitive density is (1+1/p)(1−1/p²), with imprimitive recursion p^−2, giving density ≤1+1/p. At p=q, since q∤N, the number of unit binary norm representations is q−χ(q), giving density ≤1+1/q.

For odd ramified p|r|N, write the two binary diagonalizations as (u,pu') and (v,pv'). With s_p=(−q/p)(u/p)(v/p), imposing units on both norm values gives density exactly (1+s_p)(1−1/p). Dropping those restrictions and bounding the imprimitive recursion gives ≤1+s_p+3/p. The class sign map is a homomorphism: local norms of units reduce to squares at ramified primes. Its image has index at most two, as can also be seen by CRT followed by Dirichlet primes realizing the compatible split sign patterns (taking the prime congruent to 1 mod 8). Independent uniform classes A,B therefore give a sign vector uniform over a coset of index at most two. Averaging the density products costs at most 2 times the independent-sign product bound; this is an exact finite class-group averaging and not an assumption about primality. At p=2 an absolute bound suffices: the determinant valuation is bounded, a primitive gradient has a coordinate of bounded 2-adic valuation by the adjugate identity, Hensel counting at a fixed congruence level gives uniformly bounded primitive density, and the even-vector recursion has ratio 1/4.

The archimedean density proportional to N/(rq) cancels the class-number normalization r L(1,χ)^2. For z=exp(L^.6), impose exact ramified and 2-adic unit filters; for the other p≤z use Bonferroni truncations of depth K≍(log L)^2. The mod-p zero set of each binary form is a union of at most two linear subspaces, expressible by at most three unsigned/signed sublattice terms. The total complexity and indices are ≤(2r z^K)^C=N^{o(1)}. Restricted lattice basis substitution multiplies the local density expressed in new variables by the local index and divides the archimedean covolume density by the global index. These factors cancel, giving the intended inserted local indicator, not an arbitrary signed termwise estimate. At an unramified odd p, imposing both norm-unit conditions gives the factor
`(1−ν_N(p)/p)(1−χ(p)/p)^2`,
where ν_N=2 if p∤N and 1 otherwise. Indeed the admissible norm residue pairs are p−ν_N, each binary unit value has p−χ(p) representations, and lifting is nonsingular.

The local failure probabilities are O(1/p) outside the exact ramified filters. The absolute genus-average Bonferroni tail is bounded by
`L(1,χ)^2 poly(log L) (C log L)^{K+1}/(K+1)!`,
times N/q and harmless target factors. This is arbitrarily log-power small relative to Δ² because L(1,χ)≪Δ poly(log r), by the exceptional zero and a derivative bound. Thus it is not necessary to assume Δ is merely inverse-logarithmic. The main presieved upper is
`≪ (N/q) S(N) m_z²`,
where `m_z=L(1,χ)∏_{p≤z}(1−1/p)(1−χ(p)/p)`. The omitted tail local factors cost only 1+o(1), including p|N,p>z. The exceptional PNT with x≥z and log r≤(log x)^(1/3), integrated through the Euler-product tail, gives m_z=(1+o(1))Δ; its multiplicative tail error is exp(O(exp(−c L^.3))). The class number lower bound and L' bound give ε≥exp(−.6L^.2) for all sufficiently large N, so every relevant stretched exponential and power error below is relative-small even when ε→0 rapidly.

## 3. Conic AP upper

The same positive-definite binary theta representation permits a Poisson estimate for `Σ_{s≡a(d)}λ(s) R_z(s) w(s/Y)` with (a,d)=1, odd d coprime to 2r. Here R_z excludes small prime factors; the sieve ignores p|d because of the reduced residue. Use depth K=L^.25 and z^K=exp(O(L^.85)); all structural factors in the lattice Poisson transforms are subpower. For the complete rank-two conic sum U_d(k), split the multiplier by g=(multiplier,d). A nonzero contribution requires g|k. The scaled rank-two Gauss completion and Kloosterman Weil bound with unit numerator −a give

`|U_d(k)| ≤ τ(d)√d Σ_{g|k,g|d}√g`.

The Fourier transform bound is Y exp(o(L))(1+|k|/K1)^−B with K1=d exp(o(L))/√Y. Summing nonzero frequencies divisible by g costs O((K1/g)^2), also when K1/g<1 since B>2. The resulting divisor sum converges through g^−3/2. Thus the nonzero Poisson error is exp(o(L)) τ(d)√d, and its sum with fixed divisor powers through Y^(2/3−η) is power-saving, for each fixed η>0.

At p|d the exact unit conic count is p^k(1−χ(p)/p), giving the zero density

`Y L(1,χ)/d ∏_{p|d}(1−χ(p)/p) ∏_{p≤z,p∤d}(1−1/p)(1−χ(p)/p)`.

This equals m_z Y/φ(d) times the product (1−1/p)(1−χ(p)/p) over p|d,p>z, which is 1+O(L/z). At p=2 the primitive norm congruence is split or anisotropic in the unramified case and a nonzero linear square in the ramified case, giving the exact expected factor. Bonferroni error exp(−c L^.25 log L) summed over d with τ^H(d)/d costs polylog factors, and the total error is ≪ Y exp(−cL^.24). The bound before the replacement m_z≈Δ is a positive-norm-form AP statement; the replacement uses the exceptional hypothesis.

## 4. All-rank contamination removal

Write M for the paper's fixed-target normalizing mass, ≍S(N)N/L², allowing its fixed smooth central weight normalization. On the squarefree rough unit support χ(n)=+, χ(m)=−, nonnegative proxy score Bχ(n) requires all-split n and equals λ(n)/2. For χ(m)=− a nonzero score requires exactly one inert prime q and an all-split cofactor t; Bχ(qt)=λ(t) log q/log(qt). The actual prime score is one when a split and an inert prime form the target. This classification is exact at all ranks.

If negative m is composite then t>1. The split prime harmonic above z is O(ε), by exceptional PNT and the bound of its main integral by Δ log N; the absolute error is negligible relative to ε by the lower bound just recorded. Consequently the squarefree all-split Euler product gives
`Σ_{t>1} λ(t)/φ(t) ≪ ε`.

For inert q≤N^.45 use the presieved quaternary estimate of sections 1–2 with its genuine two-variable local mass. Summation over q yields ≪S(N)NΔ²=O(ε²M) with relative-small error; dropping further restrictions is harmless by nonnegativity. For q>N^.45 the cofactor t≤N^.55 because the target lies at scale N. Fix t and sieve the quotient q=(N−n)/t prime to a small numerical power. The conic AP estimate applies to n mod te, e≤N^.04, through .59<2/3. Exclude primes dividing 2rNt as appropriate; quotient-sieve local dimension one factors cost the same target singular density up to constants. The resulting upper per t is ≪m_z S(N)N/(φ(t)L)≪εM/φ(t). Summing λ(t) with fixed divisor powers to handle modulus multiplicity gives O(ε²M) and relative-small AP errors. Thus there is no vulnerable hypothesis about the rank of t or its largest factor.

For positive composite n with negative literal prime m, mark the least split factor ℓ of n. It obeys ℓ≤√n, n=ℓs, s at scale Y=N/ℓ≥√N and Bχ(n)=λ(s). Fix ℓ and sieve m=N−ℓs prime using the one-arm conic AP upper with numerical-power levels at scale Y. The upper per ℓ is ≪εM/ℓ, including the local target factors; the rare split harmonic again gives O(ε²M). The summed stretched-exponential AP loss is o(εM). These three cases cover both possible composite orientations after exchanging n,m. Prime powers removed by the squarefree support and nonunits do not affect central true prime pairs under the small aligned conductor.

Hence the independently audited chain gives
`0 ≤ [Bχ,Bχ]−G_W(N) ≪ ε²M+o(εM)`
with all central smooth functions and numerical margins fixed as in the paper. In particular one cannot substitute generic O(M) or even O(ε M) error bounds here. The proof genuinely uses the stronger relative powers. The separate signed relative calibration is still an indispensable premise: this audit alone supplies no positive lower of [Bχ,Bχ] and therefore does not by itself prove the published restricted asymptotic.

## Scope

I found no gap in these three assigned components. The conductors, parity and alignment are essential to this audit. This note is a verification, not a novel unrestricted Goldbach argument; the companion relative-calibration comparison has to be checked independently.
