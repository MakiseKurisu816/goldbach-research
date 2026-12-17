# Large genuine right contacts at the unbuffered square root

GPT and ZL · 18 December 2026

Let X=N, L=log X and H=S(N)X/L². Keep either genuine five-prime left arm on the original hard physical interval. On the right keep a fixed literal-prime chart of bounded rank and bounded multiplicity, with the actual weights and with each surviving prime above X^c for some fixed c>0. The right sequence here is the squarefree part of that chart. For reduced a/q, q≤2√X, isolate right summands n for which the **actual** contact d=(q,n) satisfies d≥X^.145. The sum of the complete paired integrals of this component on |β|≤.01/X about those centers is o(H), uniformly for every sufficiently large even N. The statement allows any omitted cofactor q/d, including overlap of its primes with d and factors of N. In particular it includes actual large composite contacts; it is not restricted to whole-modulus or one marked prime contacts.

More generally one may impose d≥X^D for any fixed D>1/7; choose the hybrid height and density reserve depending on D. The proof also works with any fixed log power in the width if **all complete intervals are counted with their multiplicities**. A true per-row union in such widths is discussed below. No sign of the dense all-unit remainder follows.

## 1. Freeze only the measured right contacts

Write s=q/d and Y=X/d. Put t=dβ. The right sequence at a/q+β on this exact contact is the sum on n=d u, (u,s)=1, with additive frequency a/s+t in u. Expand the unit phase into characters modulo s. For a primitive conductor f|s, the unit restriction is Möbius inclusion–exclusion on h|s with (h,f)=1. A supported term freezes the actual literal prime factors of d h. Repeated frozen primes yield zero, and otherwise these labels have only boundedly many assignments. The contact d is squarefree; s need not be.

At the frozen scale Y/h use primitive conductors up to 2√X/(d h) and height T=X^τ. With the numerical cutoff .145 one may take τ=.001. If v=log_X(d h), the density reserve is

    2(1−v) − (12/5+ε)(1+τ−2v);

it is positive at v=.145 for ε=.0002, τ=.001 and increases thereafter. For any fixed D>1/7 choose ε,τ>0 sufficiently small to have a strict margin at D. Also the hybrid mean scale is dominated by Y/h, and the physical additive slope is only O(1), or a fixed log power in the widened version. Hence the same true literal-slot argument as [the native primitive estimate](fixed-even-full-long-liouville-coprime-strips.md#2-primitive-spectra-after-freezing-actual-contacts), using [Koukoulopoulos (1.2)](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2), gives squared energy O(Y L^C/h²) in t, with arbitrary log savings for good nonprincipal modes. All hard original gates use the same log-small collars; tests between frozen labels are exact. A single log-power bad list works for all d,h by using the largest conductor cap and the fixed height for the list. Every bad primitive conductor exceeds each fixed log power for sufficiently large X, by the usual zero-free and small-conductor Siegel–Walfisz estimates.

For a primitive f the outside squared Gauss weight in the reduced numerator energy is at most f/φ(s). Summing it over s with f h|s costs O(L^C/h). The lift from s to q has φ(q)/φ(s)≤d, canceled by dβ. Thus for fixed d,h the total original-variable energy is O(X L^C/(d h³)); h>1 contains a polynomial prime. For each q there are only boundedly many supported d,h because each active prime is polynomial. Summing d harmonically and taking arbitrary log savings for the other good modes pays all these terms by Cauchy with the full actual left. The left arcs are disjoint at .01/X; at radius L^B/X the ordinary additive large sieve at a common shift bounds their aggregate left norm squared by O(XL^B). The retained right energy is O(XL^C). Hence we may also remove left rows containing an actual polynomial prime dividing N, at power cost, and discard from the bad right part every contact d containing a polynomial prime dividing any retained bad conductor f, using Σ_(d:p|d)1/d≪L/p. Neither cleaning drops a genuine contribution at scale H.

## 2. The principal at the omitted modulus

The right principal has the inducing coefficient μ(s)/φ(s), and is independent of the reduced numerator. Its complete numerator sum is c_q(m−N). This is exact even when d and s share a prime. Write q=q_N q′, with q_N supported on the primes of N. The cleaned left terms give c_(q_N)(m−N)=μ(q_N), so every actual residue in the remaining expansion is the original N modulo j|q′, with (j,N)=1. The weighted absolute residue discrepancy after β integration has coefficient O(L^C j/q) since |right transform|≪X/d and 1/(dφ(s))≪L^C/q. The dyadic j/q sum over multiples of j is logarithmic. The [Fouvry estimate with actual hard ends](fixed-even-natural-width-prime-root-contact.md#2-use-the-original-variable-range-form-of-fouvrys-theorem) therefore pays all errors. It uses the actual small SW prime p1 on the left and the fixed integer residue N throughout.

The exact local principal for q′ is zero if q′ is not squarefree; otherwise it is φ(q′)^−1 Σ_(u|(q′,m)) μ(u)u. At fixed m the nonzero factors can equivalently be written as −1 for p|m and 1/(p−1) otherwise. Write q′=u v with u|m and (v,m)=1. The absolute coefficient summed over q≥d_min is at most

    L^C Σ_(q_N|rad(N),u|rad(m)) 1/(q_N u)
              Σ_(v≥d_min/(q_N u)) 1/[v φ(v)]
       ≪ X^o(1)/d_min.

The bound uses q_N squarefree when its factor is nonzero, the bounded true divisor rank of m, and a reciprocal-square tail for v. At fixed log width this yields a power saving. This proves the principal calculation with all numerator overlaps intact.

## 3. Complete the numerator away from the bad conductor

Fix one retained primitive bad ψ of conductor f>1. A nonzero inducing Gauss requires s=f k, k squarefree and coprime to f, with magnitude √f. We already paid (d,f)>1. The right inducing character depends only on the numerator modulo f; completing every other component gives c_(d k)(m−N). In this step a shared p|d,k gives the genuine factor c_(p²), not c_p².

For an exact left contact z=(m,f), put f′=f/z and expand its residual additive phase on units modulo f′. There are only boundedly many actual z choices. The coefficient for a character ξ modulo f′, after completing modulo f, has absolute value at most

    [√f/(φ(f)φ(f′))] |τ_(f′)(ξ)| · |G_f(ψ ξ^up,N)|

before the separate multiplier 1/φ(k). Unit changes of numerator remove the inverse of dk from absolute values; the envelope therefore does not vary with the later progression modulus. It is important not to sum this coefficient over ξ before using the large sieve.

Write f=f_N f₀, where f_N is the entire N-supported part. At p^a||f_N with ν=v_p(N)≥1 the cleaned left rows are units, so p∤z. A nonzero target Gauss term forces ξ to be primitive there: otherwise ψξ remains primitive at p^a and its Gauss sum at N vanishes. Let the product ψξ there have conductor p^b. If b>0 it requires b=a−ν; the alternative b=0 is possible only if ν≥a−1. The resulting Gauss bound is p^a/p^(b/2), also valid for b=0. Absorb the fixed ψ^-1 at the whole f_N part into the left product coefficients, leaving only the product character variable there, of primitive conductor h_N. Put l₀=f₀/z; on f₀ the original left variable has conductor c₀|l₀, and its target Gauss factor is at most √f₀ since (f₀,N)=1. Set c′=h_N c₀. The variable left character is primitive of conductor c′. Multiplying the displayed coefficient by φ(c′) gives an envelope

    O(L^C) φ(c′) · √c₀/(l₀ √h_N) ≤ O(L^C) √c′.

The transformation of the character is injective within these conductor constraints; the possible conductor choices cost at most τ(f)^O(1). The exact z contact is assigned to actual left prime slots, and ξ(m/z) and the fixed twists separate across those divided groups. In particular the variable c′ remains fixed independently of the large-sieve modulus.

To organize the outside factors write d=P C R g, k=g k₀ k_N, with g=(d,k) and R the N-supported portion of d; nonzero shared primes in g do not divide N. Here k_N is the N-supported portion of k off d. At p in g the two terms p² and p in the Ramanujan expansion have equal weights p²/φ(p²)=p/φ(p). Every left character induced from modulus p cancels, including the principal. Therefore the local surviving characters have primitive conductor p². At each other d-prime not in R, put it in P if its left local character is nonprincipal and otherwise in C. The latter contributes the exact local principal factor, jointly

    P_C(m)=φ(C)^−1 Σ_(u|(C,m)) μ(u)u.

This is a decomposition of the exact complete numerator, not a selection of a single constituent left model. The factors of R and k_N are already constant since m is cleaned. The reciprocal totient sum over k_N is log-bounded.

## 4. The active left characters: divide out the actual u

For P g>1 the progression expansion has j=P g² ℓ with ℓ|k₀. Its primitive left conductor J is at least P g² and contains a polynomial prime. The limits imply

    J≤j≤2√X/(f C R),      J≥max(X^c,d_min/(C R)).

The multiplicity of assigning g,P inside one j is bounded: g is detected by the only repeated prime powers in j, and P uses polynomial primes. Right absolute β integral is O(L^C/d). The factor j/[dφ(k)] is (g/φ(g)) ℓ/[C R φ(k₀)φ(k_N)], and the harmonic k₀ sum over multiples of ℓ costs only logs. These absolute steps can be taken before the primitive left mean.

Use the original left grouping p1 p2 p3 against d_left f_left, with sizes M,K and max(M,K)≪X^(1−γ), γ=.382. Fix u|C. Assign both the actual u and z primes to their original groups and divide them out; (u z,j)=1 and (u,f)=1. In these divided groups M′K′≍X/(u z) and the norm product is O(√(X/(u z))L^C). The exact twists of the removed factors are scalars. The hard radial condition is separated on the log product (half-integer endpoint adjustment); the common bounded or log-power radial phase has a common Fourier majorant of log-power mass, as in the [polynomial-width proof](fixed-even-polynomial-omitted-cofactor-strips.md#3-the-remaining-primitive-characters-and-the-common-radial-parameter). This controls the β suprema before the modulus sum.

Run the primitive large sieve **jointly** on the remaining character of conductor J and the variable primitive character of the fixed conductor c′. Their coprime product has conductor J c′. Reduced numerators of these moduli in one J-dyad have spacing at least a constant times 1/(c′ J²), because the common c′ cancels one copy in the determinant. Primitive Gauss orthogonality and the ordinary additive large sieve therefore give the squared bound (M′+c′J²)/(c′J) times the one-block squared norm, normalized by 1/[φ(J)φ(c′)]; use the same for K′. Imprimitive left characters at j are grouped by their primitive J and the complementary factor. Its exact unit restriction separates across the two blocks and the complementary reciprocal totient sum costs only logs. With the prior envelope √c′, the joint bilinear bound in a conductor dyad is

    L^C √(X/(u z)) [√c′ J + √M′ + √K′ + √(X/(u z))/(√c′ J)].

In the first term c′≤f and J≤2√X/(f C R) yield total O(X f^−1/2+o(1)L^C) after the u,C,R and divisor sums. The two middle terms give X^(1−γ/2+o(1)). In the last term the divided product length and norm together give X/(u z); discard √c′ and z from the denominator. This cancels u in the exact profile weight u/φ(C). With the existing 1/(C R), the total per C,R before conductor-choice losses is at most

    L^C X / [C² R · max(X^c,d_min/(C R))].

Split at C=d_min/(R X^c): the first part is harmonic and the second a C^−2 tail. The sum is O(X/d_min·L^C), even when the split is below 1. R contains only polynomial primes dividing N, hence has boundedly many choices. The f^o(1) divisor factors here and in the middle terms are within the power reserve. The first remains log-small because the bad f exceed every fixed log power. This proves the active estimate with no √f loss in the small-conductor term.

## 5. The all-principal branch at the non-N contact primes

If P g=1, there is no active left character at d. Keep the **complete primitive f-numerator** without expanding the left side at f: the magnitude of its primitive Gauss sum at (m−N) times a unit is at most √f for every m, canceled by the outside √f/φ(f) up to logs. Retain the exact P_C and expand only the k₀ residue. For fixed n,u,ℓ the left integer m lies in an affine progression of step uℓ. The complete β integral has kernel |K_b(v)|≪min(b,1/|v|) and its sum on that progression is O(b+L/(uℓ)). Thus the bound per d,k is

    L^C X/[dφ(k)φ(C)] · [b σ(k)σ(C)+L τ(k)τ(C)].

Summation gives O(L^C[X b (√X/d_min)/f + X/d_min]). In particular there is no √f penalty in this branch either. This completes the result. The strict density margin, not the left estimates, now sets the common d cutoff.

## 6. The true rowwise union at every fixed log width

At radius L^B/X, the complete-interval proof counts memberships with multiplicity. One can also retain each actual right row n only once at α whenever any eligible center contacts it. This is a row-dependent union, not one globally assigned center.

The overlap correction is exact finite inclusion–exclusion. Distinct intersecting centers have nonzero reduced determinant O(L^B). Two genuine contacting products d_i,d_j have only polynomial primes, so gcd(d_i,q_j)=gcd(d_j,q_i)=1. For a fixed row with several contacts their pairwise coprime product divides n. Since all d_i≥X^D for a fixed D>0, only boundedly many such contacts can occur on a row. Expand the union through this fixed inclusion–exclusion order. For a fixed tuple of d_i and a given intersecting set of center denominators q_i=d_i s_i, put h=∏d_i. The joint contact is exactly h|n, (n/h,∏s_i)=1. Expand the latter by squarefree t|∏s_i, retaining only polynomial primes based on the actual right chart; the corresponding Fourier sequence is the fixed literal sum B_(ht) for n divisible by ht. It is independent of the particular centers after h and t are fixed.

For a pair d₁,d₂ in this tuple, rescale θ=d₁d₂ α. The possible first and second reduced centers become a d₂/s₁ and a′ d₁/s₂. They remain reduced by the determinant coprimality just noted; their scaled radii are at most L^B d₁d₂/X. At a fixed θ the numbers of centers in these two scaled families are bounded by L^C(1+d₂/d₁) and L^C(1+d₁/d₂), respectively, by additive spacing at denominators at most 2√X/d_i, also counting whole-period wraps. Each fixed pair of scaled centers has at most O(L^B) original overlapping lifts: the determinant has O(L^B) possibilities and each fixes the two lift variables modulo d₁,d₂ by coprimality. Hence the overlap-weight multiplicity at fixed θ is at most L^C max(d₁/d₂,d₂/d₁). The other centers in the tuple cost only log powers since the original cover multiplicity is at most a log power. For fixed d_i,t use Parseval of B_(ht) at the integer multiple (ht/(d₁d₂))θ, with coefficient norm squared O(X/(ht)). With the Jacobian, the overlap squared energy is bounded by

    X L^C max(d₁/d₂,d₂/d₁)/(d₁d₂·h t).

All remaining d_i and t sum harmonically. For d₁≥d₂≥d_min, the pair sum is bounded by Σ 1/(d₁ d₂³)≪L/d_min². In the final Cauchy over fixed d_i,t at an original point α there are at most a log-power number of terms: there are log-power many covering centers, a bounded number of active polynomial divisor choices per center, and only boundedly many polynomial primes in the union of the omitted factors in any fixed-size tuple. Thus total right overlap energy is O(XL^C/d_min²), and pairing with the full left is o(H) by ordinary Parseval. This proves the true rowwise union result for the same cutoff, even when d shares prime powers with its own omitted factor.

## 7. A subtest below the uniform density cutoff

There is a separate power-margin variant when d is only assumed polynomial, but at least one remaining actual literal prime U after the contact is at most d X^−δ for a fixed δ>0. Take T=X^τ with τ sufficiently small relative to δ and all fixed literal lower exponents. In a true short-slot dyad the normalized smooth prime Dirichlet polynomial for each good primitive character is O(L^−A) uniformly at |t|≤T/8 (with the usual log-power frequency shifts). This follows by the smooth explicit formula: each zero kernel is O(L^C U^(σ−1)(1+|t−γ|)^−A₁), and unit-height zero counts are O(L); the good near-one cutoff gives the arbitrary log gain. This uses no pointwise assertion for the bad primitive list. The complementary literal product has length V≍X/(dU)≥(Q²T)X^(δ−τ) with Q=2√X/d, so the normalized hybrid mean for the complementary product is log-bounded by the ordinary hybrid large sieve. Thus the good full-slot Mellin product is log-small without the joint 12/5 margin. The original log-small collars, inclusion–exclusion extra freezes (estimated by the full hybrid mean), and the bad-character argument above complete this subtest. The short prime is chosen by the actual literal order before smoothing its clipped endpoint; if an ordering comparison is in a collar, its harmonic mass after freezing the other label is log-small, up to the polynomial spacing error. For example, on a carrier contact d=r in the native range [.13551,.145], the subset with a remaining least terminal prime at most X^.130 qualifies. This includes the long rank-five and higher right charts, but not all three-factor boxes or the terminal prime charts.
