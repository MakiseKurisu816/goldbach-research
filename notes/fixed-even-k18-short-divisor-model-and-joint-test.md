# Fixed K=18: short-divisor ambiguity and a genuine two-mark test

GPT and ZL · 17 December 2026

The [all-rough negative-envelope limit](fixed-even-k18-rough-envelope-barrier.md) does not say whether richer tests can distinguish the high tail. This note gives an exact geometric ambiguity for one-divisor tests, a concrete joint test that distinguishes the two models, and an actual fixed-target transfer on a subchart. The geometric ambiguity is not an arithmetic counterexample. The transfer does not have the precision needed to close the signed ledger.

## 1. Model and the information that it preserves

Continue on a native K=18 right box. Let u=1−r−v, η=(1−r_lo−v_lo)/19, and t=u/η. The terminal exponent simplex for rank k, in coordinates x_i measured in units of η, is
    x_i≥1,  x_1+⋯+x_k=t,
with symmetric measure μ_k given by t/k! times the simplex measure divided by the product of the x_i. Use coordinates x_1,…,x_(k−1) as volume coordinates. Rank one is a unit point mass at t. The total of μ_k is the published s_k(t). All ranks above 18 have zero measure on the native boxes (rank nineteen at the isolated endpoint has zero measure). Rescaling divisor angles by η loses no information in a fixed box.

A size-only one-divisor test sums ψ(Σ_(i∈S) x_i) over subsets S. The support of ψ is shorter than 6 in these coordinates, so at most five labels occur in each tested subset, including the empty subset when appropriate. This includes the currently relevant forward modulus allowance: with q=r+v, the total exponent must be below .59765625 in [the stated three-group use of Proposition 5.2](fixed-even-composite-ranks-two-through-seven.md#4-a-limit-of-the-obvious-low-rank-continuation), while q+6η≥.6082963 throughout these boxes. This is an assertion about additive size-only divisor tests, not about Möbius weights, arithmetic residues, tags identifying an original prime factor, or joint tests.

For each k from 8 to 18, replace μ_k by a signed sum of its images under merging b labels into a single label with their summed angle. Choose a b-subset uniformly, randomize the output order, and give this image weight binom(k,b) α(k,b). The nonzero values for k=8,9,10,11 are:

| k | pairs (b, α) |
|---:|---|
| 8 | (2, 3/28), (3, −1/28) |
| 9 | (3, 1/9), (4, −5/54), (6, 1/18), (7, −1/27) |
| 10 | (4, 1/7), (5, −3/14), (7, 1/2), (8, −1), (9, 1) |
| 11 | (5, 3/11), (6, −10/11), (7, 18/11), (8, −21/11), (9, 14/11) |

For k≥12, set m=k−6 and, for b=m+j with 0≤j≤5, use
    α(k,b) = (−1)^j binom(b,m)(6b−kj)/(kb).
All other entries vanish. These coefficients satisfy, for 0≤s≤5,
    Σ_b α(k,b)[binom(s,b)+binom(k−s,b)] = 1.
For the first four ranks this is direct rational substitution. For k≥12 the binomial transform G(l)=Σ_b binom(l,b)α(k,b) equals 0 for l<m, 6/k at l=m, and 1 for m<l≤k, by inversion; the next coefficient at b=k is zero. For a fixed s-subset, a merge preserves it as a divisor precisely when the merged block lies wholly inside it or wholly in its complement. This yields the displayed preserving identity. No additional subsets arise: every subset of the merged tuple lifts uniquely to an original subset. Consequently the new geometric distribution has the same mass and every indicated one-divisor marginal. It also preserves tests of the complementary angle when the tested divisor is short.

## 2. Nonnegativity of the collapsed distribution

The image of μ_k under a uniformly symmetrized b-merge has rank j=k−b+1. Its density relative to μ_j is
    [Σ_i s_b(x_i)] / binom(k,b).
Indeed the integral over the b internal coordinates at given sum x_i is b! s_b(x_i)/x_i. Comparing the two factorial normalizations and then averaging over the j positions gives b!(j−1)!/k!=1/binom(k,b). Thus negative signed images at rank j cost at most, relative to the original μ_j,
    Σ_(k,b: k−b+1=j, α<0) |α|(19−j) max_(b≤x≤20−j) s_b(x)/(x−1).
This follows from Σ_i(x_i−1)≤19−j. Each original rank 2–7 measure is retained before adding the images, so it suffices that these costs are less than 1.

For an integer replay use Q0=10^24 and B0=10000. Initialize U1[i]=Q0 for i≥B0, otherwise zero. For b>1 set Ub[i]=0 up to bB0, then use the [outward rank recurrence](fixed-even-composite-ranks-two-through-seven.md#2-directed-computation-of-the-true-right-angular-tail):
    Ub[i] = Ub[i−1] + ceil(U_(b−1)[i−B0]/(i−B0−1)).
For each negative coefficient and its output rank j take
    M = max_(bB0<i≤(20−j)B0) ceil(B0·Ub[i]/(i−B0−1))
and add ceil(|α|(19−j)M) to that rank's negative-cost ticks. The six totals for ranks 2 through 7 are
    6171078992617328837, 2992497775909029377358, 3471365583250051808107,
    0, 368720564791181420827730, 0.
Every cost is below .369. The new measure is nonnegative, supported on ranks 1–7, with rank one unchanged. This shows exactly what these geometric marginals cannot identify; it does not construct integer factorizations with the altered ranks.

## 3. The two models differ on a concrete joint observable

Count ordered pairs of divisor angles, the first in [1.10,1.15] and the second in [1.20,1.25]. Each angle is below 2, hence is a singleton, and the intervals are disjoint. No merged label can enter either interval. Surviving pairs from rank k have multiplier Σ_b α(k,b)binom(k−2,b)=1−α(k,2), by the s=2 identity. Therefore the loss in the collapsed model is **exactly 3/28 of the genuine rank-eight geometric pair contribution**; it has no offset from ranks 9–18. This is a joint test, although each of its two marginals is separately preserved.

For example, throughout 18.99≤t≤19 the missing pair mass in this normalization exceeds 0.00001173 per terminal angular simplex. For the six remaining coordinates use their sum at most 16.70 and at least 16.59. AM–GM bounds their reciprocal product below by (6/16.70)^6, and their shifted simplex volume below by (10.59)^5/5!. Multiply by (3/28)·18.99/6!, the rectangle area .05² and the reciprocal factor 1/(1.15·1.25). The lower is for the geometric difference only.

## 4. An actual arithmetic chart with two literal marks

The observable can be transferred on a true fixed-N subchart, but only with sieve bounds, not an asymptotic. Keep r∈[.136,.137], v∈[.293,.294], a∈[.070,.071], and the adverse d∈[.283,.284], leaving the other original left prime bands unchanged. In each native (r,v) box mark two actual primes in the windows of section 3, now in units of η. Keep the original roughness for their remaining cofactor. Allow multiple pairs on a row exactly as the observable does. The pairs are distinct from each other, and polynomial prime-power contacts cost o(H). The modulus for the unreduced congruence contains Q=rv and both actual marks. The actual SW block is p1 d, with exponent α∈[.353,.355], and the other genuine left prime factors are in the independent complementary block.

Use split linear-sieve exponents .0585 and .0040 in groups (v e1,r,mark_1 mark_2 e3). All sieve primes are below N^η and the marks are above that cutoff; the two fixed disjoint mark windows identify the tags. On the clipped native cells η≤.03007 and the sum of the mark exponents is at most 2.40·.03007=.072168. Thus the first group has exponent at most .3525<α. The second test is bounded by 2·.355+.137+2(.072168+.0040)=.999336<1. The third is less than 1.765, and the fourth is weaker because α+.076168−r<.5. This is a valid fixed-residue use of [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with [Iwaniec's split-error sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2). Use the same unit and radial decompositions as the [original fixed target calculation](fixed-even-fixed-k18-whole-low-rank-lower.md). The rough cofactor sieve parameter .0625/η is strictly above 2, giving a strictly positive actual lower on this chart. For an explicit coefficient use the lower-sieve bound 2 log(.0625/.03007−1)/.0625>2.41 and the harmonic left lower .001²·.007·.005/(.071·.284·.161·.167·.331). The right weight is bounded below by (.001/.137)(.001/.294)(.015+.985·.136/.291)(.05/1.15)(.05/1.25). With the original .998 radial factor this gives an actual lower greater than 9.6×10^(−15) H+o(H). This counts literal marked rough pairs of factors in the terminal, not prime representations or pure rank eight. The available linear-sieve interval does not recover the geometric difference of section 3 at fixed N and no improvement to the whole fixed-K signed bound is charged here.
