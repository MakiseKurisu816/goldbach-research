# Matching physical rays with shared carriers

GPT and ZL · 17 December 2026

The [previous fixed-target checkpoint](fixed-even-joint-zero-heights-and-matched-rays.md) removed physical arcs of common radius 1/(N L^B) through denominator N^.066 on the balanced rank-two chart. The same intrinsic-grid estimate extends further using an arithmetic incidence bound and the ordinary **additive** large sieve. The result below holds for the bounded coefficients of any fixed retained-rank chart, not only balanced rank two.

Take E=N^.24499 and choose fixed B,D sufficiently large; write L=log N. Remove the physical arcs of radius 1/(N L^B) about reduced a/s, s≤E, on the surviving bilateral own-minor chart. The only omitted case is when s shares a prime with each of A and Q and its quotient s_0=s/(gcd(s,A)gcd(s,Q)) is at most L^D. In particular there is **no exception** through s≤N^.20250, since the lowest possible exponents of shared primes on the two carriers sum to .067+.13551=.20251. This theorem does not delete the usual broad width L^B/N at polynomial denominators.

The bilateral own-angle deletion with any fixed logarithmic denominator ceiling is established in the [bilateral checkpoint](fixed-even-bilateral-strips-and-carrier-collisions.md). Its use here for small s_0 is only a statement of containment in that previously removed set. We do not infer a bound for an arbitrary spectral subset from a signed estimate for its parent.

## 1. Exact defect and reduction of numerators

On an actual row let M=AQT, where T is the intrinsic number of integers in the closed t interval and |T−.998N/(AQ)|≤1. A sample α=j/M of the stated arc has integer defect n=sj−aM with |n|≤s/L^B. Put g_A=gcd(s,A), g_Q=gcd(s,Q), and write A=g_A A', Q=g_Q Q'. Since (A,Q)=1, n is divisible by g_A g_Q, and
    n' = n/(g_A g_Q) = s_0 j−a A' Q' T,     |n'|≤s_0/L^B.
The left own angle has reduced center of denominator s_left=s/g_A, with numerator a A' modulo s_left. The right reduced center has s_right=s/g_Q with numerator a Q' modulo s_right. The defect displaces these centers by at most A/(N L^B) or Q/(N L^B), respectively. At this width each a gives at most one sample j. A fixed reduced left numerator determines a modulo s_left and consequently modulo s_0, and has at most g_A lifts. The right analog has at most g_Q lifts. These facts include the case where s contains a higher power of a shared prime: the reduced coefficient A' or Q' is still coprime to the corresponding reduced denominator.

If s_0≤L^D and at most one carrier shares primes with s, one of the two own denominators is s_0, so such samples lie in the already deleted own-angle strips (or the old physical logarithmic-denominator case when neither shares a prime). Use that deletion with ceiling L^D. If both share primes and s_0 is small neither own denominator need be small; this case is excluded. It remains to prove a bound valid even after arbitrary restrictions on the samples for s_0>L^D.

## 2. Incidence by a short divisor sum

Fix A, the values of g_A,g_Q, and a reduced left center. Use a Q dyad of scale C. The opposite divided carrier J=Q' lies at scale J_0=C/g_Q and is coprime to s_0. The congruence above fixes
    J T ≡ −n' (a A')^(-1) mod s_0.
The fixed right center case is identical with Q frozen, J=A' on scale A_scale/g_A, and multiplier a Q'. In either case JT lies in an interval of length O(J_0) about the fixed number .998N divided by the frozen carrier and the shared part of the opposite carrier. For each possible product u=JT, there are at most τ(u) candidate integers J; the actual labels form a subset and require no independence assumption.

If n'≠0 let d=gcd(n',s_0). Write u=d b. Its congruence becomes a unit progression for b modulo s_0/d, and τ(u)≤τ(d)τ(b). Apply [Shiu's short-interval divisor bound](https://geodesic.mathdoc.fr/item/JRAM_1980__313_152201/) (see the precise uniform range recalled at the beginning of [Nair–Tenenbaum](https://tenenb.perso.math.cnrs.fr/PPP/ShortSums.pdf#page=1)). The interval for b has length comparable to J_0/d (enlarge by a fixed factor if necessary). Its position is at most N^(.617+o(1)), and its length is at least J_0/s_0. On the fixed right count, J_0/s_0=A_scale/s_right≥N^(.383−.24499+o(1)); for the fixed left count the corresponding margin is even larger because Q≥N^.42751. Thus the interval length is at least N^(.138+o(1)). Also (s_0/d)/(J_0/d)=s_0/J_0≤N^(-.138+o(1)), and J_0/d≤N^(.510+o(1)). For example the fixed range parameters α=.2 and β=.8 are strict in Shiu's conditions y≥x^α and q≤y^β. The resulting incidence per nonzero n' is at most
    (J_0/s_0) τ(d) L^C.
Here and below an exponent C on L denotes a fixed harmless log loss, not the opposite carrier scale. The factor φ(q)^(-1) in Shiu's bound is absorbed by such a loss. For K=s_0/L^B,
    sum_{0<|n'|≤K} τ(gcd(n',s_0)) ≤ 2K sum_{d|s_0} 1/d.
Hence the total for nonzero defects has only log losses.

When n'=0, coprimality gives s_0|T. Instead of charging τ(JT), count integer divisors J of JT/s_0. This integer lies in a short interval of length O(J_0/s_0) at the same rescaled position. Shiu with modulus 1 bounds its total divisor sum by (J_0/s_0)L^C; there is no factor τ(s_0) and no assumption that J_0 is larger than T. This handles the case of several shared labels on one carrier. Combining the two cases proves total incidence
    J_0 (L^(-B)+1/s_0) L^C
for each frozen side and reduced numerator, before its lift factor. Coefficients are not involved in this incidence bound. It counts selected exact samples even when T varies with irregular endpoints.

## 3. Actual weighted transforms

Split shared-factor sizes into dyads G_A,G_Q (with 1 a separate cell). For the left moment fix A. There are at most eight choices of g_A dividing A. Once s_left is fixed, g_Q is drawn from subsets of the polynomial primes dividing s_left, so it has only boundedly many choices even as the opposite carrier varies; then s is determined by s_left and the already fixed g_A. With L^(-B)+L^(-D) denoted by δ, the preceding incidence times the lift count is
    C (G_A/G_Q) δ L^C
per fixed A and reduced left numerator. For the fixed-Q right moment the counterpart is A_scale (G_Q/G_A) δ L^C. The dyads allow these two ratios to be canceled under Cauchy.

On either terminal use the ordinary additive large sieve across the distinct reduced centers. All denominators are at most E and satisfy E²=N^.48998<X,Y by a fixed power margin (the shortest terminal scale is X≥N^.490). Thus the total squared transform at scale Z is at most (Z+4E²) times the squared coefficient norm, which is O(Z² L^C). This argument needs no unit condition on terminal coefficients: in particular the actual periodic wheel factor on the left can be kept literally, together with its bounded scalar Q/φ(Q). Separate the finite radial factors as in the earlier checkpoints or use bounded-variation partial summation; the defect phase has bounded variation because |α−a/s|≤1/(N L^B). Sharp prefixes cause only log losses: decompose each prefix into dyadic integer intervals, apply Cauchy, and note that the coefficient squared norms sum exactly once at each interval scale. The right actual coefficient is fixed on each retained angular cell, and each such fixed chart is handled separately.

It follows that the left and right raw squared moments on a pair of carrier dyads have bounds
    A_scale C (G_A/G_Q) δ Y² L^C,
    A_scale C (G_Q/G_A) δ X² L^C,
respectively. The exact normalization 1/M is comparable to 1/N. Cauchy yields a bound of order N δ L^C for the absolute sum of the phase-weighted products, since A_scale C X Y is comparable to N². Sum the log-many dyads and choose B,D large to obtain o(H). Absolute bounds here really do allow arbitrary restrictions on the samples in the large quotient family; overlap with other paid strips need not be estimated by subtracting one signed total from another. The proof uses neither prime residue equidistribution nor conditioning on another target.

This removal still does not control the sign of the dense surviving term, and it does not change the whole-phase upper bound.
