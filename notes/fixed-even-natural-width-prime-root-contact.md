# A true one-contact sector at the unbuffered square-root scale

GPT and ZL · 18 December 2026

On the original fixed-even physical chart, take **all** denominators q in [√N/2,2√N] and physical intervals |β|≤.01/N about every reduced a/q. In the Fourier pairing of the full literal left five-prime source with the true right sequence, impose **q|n only on the right summand n**. This genuine part of the paired integral is o(H), H=S(N)N/log²N, for each sufficiently large fixed even N. Both original left arms and the original hard radial interval are allowed, and (q,N)>1 is allowed. The right source may be any fixed finite literal-prime chart with bounded weights and a fixed polynomial lower bound on every factor. It removes the logarithmic denominator buffer in the [previous one-contact calculation](fixed-even-adaptive-rational-strips-polynomial-range.md#6-a-one-contact-sector-with-a-logarithmic-buffer-below-the-square-root). It even extends to the clipped union at width (log N)^B/N for every fixed B<1/3, as shown below. The partly contacting and all-unit terms of the same annulus are not estimated here.

## 1. Exact numerator reduction to the true left residue

Write A for one of the two actual left arms, with product m=p1p2p3df, and B for the right sequence of actual products n=rvw with bounded weights. For the stated right terms put B_q(β)=Σ_(q|n) B(n)e(βn). Its rational phase is 1 and its absolute size is O(N/q) by bounded literal multiplicity. The arcs are disjoint by reduced-fraction spacing, which is at least 1/(4N) here.

First handle q having a common prime p with N. If such a q occurs on the actual complete right contact, then p>N^c for some fixed c>0, because it divides a literal right product. The integrated right squared norm summed over the complete numerator fibers for these q is
     
    ≪ N Σ_(q≈√N : p|q) 1/q ≪ N/p.
     
There are O_c(1) such p|N; the left integrated norm on the disjoint arcs is O(N) by Parseval. Cauchy therefore pays those noncoprime denominators with a fixed power saving.

For (q,N)=1, use Ramanujan expansion on the exact complete numerator sum:
     
    Σ_(a mod q)^* e(−Na/q) Â(a/q+β)
      = Σ_(j|q) j μ(q/j) Σ_(m≡N mod j) A(m)e(βm).
     
Let E_j(β) denote the actual residue difference from Σ_((m,j)=1) A(m)e(βm)/φ(j). After multiplication by B_q and integration, the absolute error at q is ≪Σ_(j|q) (j/q) sup_|β|≤.01/N |E_j(β)|. For each j the sum of j/q over relevant q≍√N divisible by j is O(1). Thus it suffices to prove a true absolute residue loss ≪_{A₀}NL^(−A₀) summed over all j≤2√N. It is always evaluated at the same integer residue N, not a varying target.

For the principal part, fix a true left product m and expand the local sums. At p^k||q, k≥2, the local coefficient is zero: the two adjacent unit terms are equal if p∤m and both absent if p|m. At p||q it is −1 if p|m and 1/(p−1) otherwise. Therefore only squarefree q remain in this part, and its total absolute coefficient after pairing and β integration is bounded, for each m, by
     
    Σ_(u|rad(m)) (1/u) Σ_(v≈√N/u) 1/[v φ(v)] ≪ L^C/√N .
     
Here u records primes of q dividing m, and we may enlarge the v sum by dropping its coprimality requirements. The left product has only boundedly many divisors. Summing over m pays the whole principal piece by a power of N. Unlike an assumption that both sides are units, this is valid for composite q with left contacts.

## 2. Use the original variable-range form of Fouvry's theorem

Put K on the actual first prime p1∈[N^.067,N^.080] and M on the product of the other four genuine primes. Their coefficient is divisor-bounded and independent of p1 on each literal box. Other given unit masks and the two different d intervals can be handled with the same estimates; removing the polynomial prime contacts at N costs a power saving as in the [earlier adaptive proof](fixed-even-adaptive-rational-strips-polynomial-range.md#1-bridge-the-hybrid-density-and-the-additive-large-sieve). Use log-relative boxes within the usual dyadic supports [K,2K] and [M,2M]. For each surviving box x=4MK is comparable with N, as the product is constrained to the original [.001N,.999N] interval or its negligible endpoint collar.

In [Fouvry, Corollary 1 on p. 619](https://www.numdam.org/article/ASENS_1987_4_20_4_617_0.pdf#page=4), the admissible maximum modulus for this convolution of an arbitrary divisor-bounded block and a Siegel–Walfisz block of size K is
     
    x^(−ε) min(√(Kx), x^(4/7) K^(−6/7)).
     
The theorem permits arbitrary bounded modulus weights, so the sign of the discrepancy gives the absolute sum over all j, including composite ones. The true prime coefficient at p1 satisfies his condition (1.3) on each such subinterval: for polylogarithmic test moduli use ordinary Siegel–Walfisz and subtract the primes dividing the auxiliary coprimality parameter; for larger test moduli the trivial K/k+1 bound plus the principal K/φ(k) is smaller than the claimed absolute error on taking the polylog cutoff sufficiently large. The auxiliary divisor factor in (1.3) absorbs the exclusion of primes dividing that parameter. No fast Mellin twist is placed on this prime coefficient.

Here the two absolute exponents before ε are at least .5335 and 4/7−(.080)·6/7=.502857…, respectively. Their strict margin covers the unbuffered square-root range in the statement. The printed corollary assumes |a|≤x. Its proof also covers |a|≤C x for any fixed C: Fouvry explicitly locates all magnitude dependence of a in [§III.6 and the divisor factor in the lemma, p. 632](https://www.numdam.org/article/ASENS_1987_4_20_4_617_0.pdf#page=17). In §III.6 the smooth phase derivatives involve the size of a only as fixed products of powers of |a|/x, and the divisor estimate uses τ(a)≪_δ |a|^δ. A fixed C changes the constants in both places (or is absorbed by a smaller strict exponent reserve). Thus one may take a=N even for the low end of this original physical interval, where x≍N with a small fixed constant. Independently, on m≥.26N no extension of the printed residue range is needed: use factor boxes of ratio at most 1.01, so 4MK≥N on every such box that meets the gate.

## 3. Preserve the hard physical endpoints without twisting the prime

For any large fixed B₀ subdivide the two block variables into multiplicative boxes of ratio 1+L^(−B₀), within ordinary dyads. Approximate a moving terminal cutoff m≤T by inner and outer unions of whole rectangles. The outer minus inner union lies in a product collar of length O(N L^(−B₀)); bounded literal multiplicity bounds its total unweighted coefficient by O(N L^(−B₀)+1). For (j,N)=1 the true residue mass of this union is at most its total mass divided by φ(j) plus the sum of rectangle discrepancies. Thus a bound valid for the supremum over all terminal endpoints is twice the sum of all absolute rectangle discrepancies, plus O((N L^(−B₀)+1)/(q−1)). The total principal collar sum over j≤2√N is O((N L^(−B₀)+1)L^C), using the ordinary reciprocal-totient sum. There are only log-power many rectangles, so apply Corollary 1 with enough logarithmic reserve to pay all their errors. The hard original interval uses a difference of two endpoints, and Stieltjes summation with e(βm), |β|≤.01/N, costs only a bounded factor. One may also keep a bounded smooth radial left weight of uniformly bounded variation by the same argument. This proves the required absolute residue bound and the stated true right-contact deletion.

The left chart actually has no divisor in a fixed angular neighborhood of 1/2: in the positive arm the nearest possible split places b+c+d≤.499 opposite a+f≥.501; in the negative arm f+c≤.499 opposite a+b+d≥.501, with the other subsets farther away. Thus there is no complete left contact on this compact square-root annulus. For prime q this really leaves the unit–unit block (besides already paid q|N); for composite q it leaves genuinely partial contacts as well. For a proper right contact d=(n,q)<q, the residual numerator modulo q/d still oscillates and the complete-right-contact Ramanujan reduction above does not apply. No established fixed-even ledger bound changes.

## 4. A logarithmically wider union

For any fixed 0<B<1/3 enlarge the complete intervals to |β|≤L^B/N, and assign overlapping frequencies to any one of their active centers. Here only active q, those dividing some actual right product, are considered. The complete-interval errors from Sections 1–3 still hold: the width and Stieltjes summation add only fixed log powers, and in the noncoprime contact bound the left energy can be bounded by the additive large sieve at each common β instead of disjoint-arc Parseval. All the power and logarithmic reserves permit those costs.

It remains to control clipping, for which complete numerator cancellation cannot be assumed. An active q has only polynomial-size prime factors and bounded rank, so there are O(√N/L) such q. This follows by freezing all but one prime factor of q and using PNT for the last, since the sum of reciprocal primes in fixed polynomial angle ranges is bounded. Moreover |B_q(β)|≪N/(qL): assign the literal prime factors of q to the actual right slots in boundedly many ways, freeze all remaining slots except one, and apply the prime upper bound in that remaining slot. There is always such a slot since n is comparable with N on the physical support but q≍√N. The same argument gives ||A||₂²≪N/L by bounded literal multiplicity.

If two distinct centers a/q,a′/q′ overlap after enlargement, their nonzero wrapped integer determinant has absolute value O(L^B). If q and q′ share any prime then it is polynomially large, so such an overlap is impossible. Otherwise for each determinant there is at most one pair in the two reduced residue fibers. Thus for each active q only O(L^B√N/L) numerators might be clipped. Using the absolute right bound just proved, the total right squared integral on the potentially clipped fibers is at most
     
    O(N L^(2B−4)).
     
For the left, the ordinary additive large sieve at a common β over the square-root scale denominators uses center spacing ≫1/N and gives total squared energy O(N L^(B−1)) after β integration. Cauchy bounds the entire clipping loss by O(N L^((3B−5)/2))=o(H). This proves the logarithmically wider result for **all active complete right contacts**. No comparison is made with other partially contacting or unit terms on an overlapping inactive arc. The next section treats a log-small omitted cofactor by a separate argument.

## 5. Right contacts with a small omitted cofactor

For the actual charts here with piecewise smooth weights in the literal variables, the same natural-width result also removes **q/(q,n)≤L^κ** for every fixed κ>0. In this version keep the compact square-root annulus and natural radius .01/N. At radius L^B/N it holds on the clipped active union under 3B+2κ<1. This gives a partial-contact result with a log-small cofactor, not arbitrary right partial contacts.

For each active q write q=d s with d=(q,n) and s≤L^κ. Uniqueness of this split on the active support follows because every true factor of n exceeds a fixed power of N: all small prime-power factors of q must be in s, and every polynomial prime power of q must be in d, with no intermediate factors. The active right condition for that q is thus exactly d|n. The q with (d,N)>1 are already paid by the same power-saving right energy argument; the extra costs from s and from the widened interval are only log powers.

On the other q, use c_q(m+n−N)=c_d(m−N)c_s(m+n−N). For a fixed assignment of the true factors contained in d, choose a remaining true prime x and freeze the other literal slots; write n=d R x, where (dR,s)=1. The free prime exists because d≤2√N and n is comparable with N. For u=m−N the exact complete unit average on its residue modulo s is
     
    (1/φ(s)) Σ_(x mod s)^* c_s(u+dRx) = μ(s)c_s(u)/φ(s).
     
It follows by expanding the Ramanujan sum and evaluating the complete sum over unit x. Siegel–Walfisz in this **right** free prime and bounded variation/partial summation therefore replace the right sum weighted by c_s(u+n) by μ(s)c_s(u)/φ(s) times its unweighted Fourier transform, with O(s² N/(d L^A)) error for any fixed A. Indeed the available x scale is polynomial, each frozen prime product contributes its reciprocal harmonic factor, and the scores and hard comparisons have bounded (or log-power) variation in this variable; additive β at the wider width costs at most log powers as well. Majorizing the absolute c_d-weighted left count by O(N L^C) follows from its divisor expansion and bounded literal multiplicity. The resulting SW errors sum to o(H) after the frequency integrals. This step uses no restricted-congruence Siegel–Walfisz assumption on the left prime in Fouvry.

The retained coefficient on the left is now exactly μ(s)c_q(m−N)/φ(s). Nonsquarefree s vanish. For squarefree s, let s₀=(s,N). Every left m is a unit at these small primes, hence c_(s₀)(m−N)=μ(s₀). The remaining modulus q′=q/s₀ is coprime to N and still uses the fixed residue N. Apply the same unmasked Fouvry and principal estimates to q′; summing over the log-small s₀ costs only log powers. The right amplitude O(N/(dL)) differs from O(N/(qL)) only by s and is harmless in these estimates. This proves the natural radius claim, since the arcs of radius .01/N are already disjoint.

For the larger radius, there are O(√N log L/L) active q, by summing the polynomial-rough d count for fixed s≤L^κ. For two distinct denominators with gcd g, count the nonzero determinants of size O(L^B) which are multiples of g; each gives at most g pairs, so again O(L^B) pairs per pair of active moduli. Also Σ_(active q) s²≪√N L^(2κ−1), by the same rough divisor count. With |B_d(β)|≪N/(dL), the clipped right squared debt is O(N L^(2B+2κ−4) log L). The left squared energy is unchanged, O(N L^(B−1)), so the clipping debt is o(H) when 3B+2κ<1. The residual unit and large omitted-cofactor terms are not estimated.
