# Actual mixed-gap Selberg-square majorants on the farther prime-slope slabs

GPT and ZL · January 1, 2027 · Round 23. Strengthens the supported prime upper on the two actual mixed-profile measures in [R22](fixed-even-mixed-gap-conservation-and-prime-majorant-20270101.md), without an optimized profile LP. These are upper bounds, not a genuine prime lower. The [directed Buchstab verifier](../scripts/verify_mixed_gap_selberg_square_20270101.js) gives exact certified constants.

## Further numerical support and anchor masks

Use the audited [separate positive sieve products](fixed-even-separate-positive-sieves-selected-support-20270101.md), with independent fixed caps 10^-5 for d_0, t rough selector and free output quotient tiny-floor selector. Frequency slack ν=5·10^-6. For the actual prime-slope [.509,.510], D≤N^.51002,E≤N^.51891; first BC exponent .99998525. Thus use selected numerical output cap d_*=.5189. For [.513,.514], D≤N^.51402,E≤N^.51591; first exponent .99993525, use d_*=.5159. Second BC exponent and small-H cases have slack as in R20. These strict inequalities use grouped separate coefficients, not a count of fixed coupled tuples. Relative local gaps are controlled by conditioning on the other root states, with genuine positive products. At coincident p|N below the source floor impose only the t root; larger target prime contacts are power-small in the actual divisor-weighted raw counts and reciprocal local main. The new caps are genuine numerical-divisor levels; they do not apply to arbitrary long complement coefficients.

For the original mixed profiles retain R22 g,ell,u thresholds (.004,.021,.070) and (.0007,.029,.066). A squarefree n is retained by B if it has no prime≤N^g, no prime in medium [N^ell,N^u], and its complete gap-prime product is <N^ell. The same disjoint small/medium/grouped gap anchors transfer from the actual tiny floor to B with strict margins. Throughout define J_<(n) as the Möbius sum over gap divisors D<N^ell, including 1. Only on B is it exactly the complete-gap projector. This truncated definition, including on intermediate anchor rows, is essential for the numeric support.

## A Selberg square on the pure upper rough floor

Put y=u and R=N^r where r=(d_*−ell)/2. Use only squarefree j≤R with P^-(j)>N^y, including j=1. Write
\[
 G=\sum_j\frac1{\phi(j)},\quad
 G_j(R/j)=\sum_{l\le R/j\atop(l,j)=1,\,l\text{ squarefree},\,P^-(l)>N^y}\frac1{\phi(l)},\qquad
 \lambda_j=\mu(j)\frac{j}{\phi(j)}\frac{G_j(R/j)}G.
\]
In particular λ_1=1. On B, the nonnegative J_<Q with Q=(Σ_{j|n}λ_j)^2 is a prime majorant, since every central prime has no gap factors and Q=1 there. Expanding the square groups at the numerical lcm [j,k], supported up to N^{2r}, with coefficient bounded by (1+o(1))3^ω([j,k]); |λ_j|≤j/φ(j)=1+o(1) uniformly since all factors>y and rank is bounded. All selected Q factors exceed N^u, so none can share the deleted small or medium or grouped gap anchors. Only the J_< subword may split across an anchor, exactly as repaired in R22. Total selected numeric divisor support J_<Q≤N^{ell+2r}=N^{d_*}. The arbitrary arithmetic weights λ_j are carried entirely in the long coefficient for each anchored comparison; no short-SW property of λ itself is assumed. Positive approximation gaps are priced by the same actual selected/anchored comparison with absolute weights.

The exact Selberg diagonalization is elementary: 1/[j,k]=(j,k)/(jk)=Σ_{a|j,k}φ(a)/(jk). Put z_a=Σ_{a|j}λ_j/j. Möbius inversion of the proposed λ yields z_a=μ(a)/(φ(a)G) on the eligible squarefree a. Thus
\[
 \sum_{j,k}\frac{\lambda_j\lambda_k}{[j,k]}
 =\sum_a\phi(a)z_a^2=\frac1G.
\]
This is the genuine numerical main before output roughness weighting. On the final B J_< support the output is purely N^y-rough; the ordinary hard-rough shifted principal per prime unit is
\[
 \frac1y\sum_{j,k}\frac{\lambda_j\lambda_k}{[j,k]}
 \omega\left(\frac{1-\log_N[j,k]}{y}\right).
\]
Ordinary reciprocal rough law gives G→H_y(r)=1+∫_1^{r/y}ω(v)dv. The absolute lcm harmonic is at most (1+o(1))∏_{N^y<p≤R}(1+3/p)=(r/y)^3+o(1). Indeed for each prime, the lcm can be selected in j only, k only, or both. These are positive absolute bounds on the same numerical expansion. With uniform ω=ω_0+O(Δ) the true selected prime upper is bounded by
ω_0/(y G)+Δ(r/y)^3/y + arbitrarily small controlled error.
This does not replace signed weights by an unproved random model; actual arithmetic comparisons were used first.

## Directed constants and two improved slabs

Use a 10^-5 mesh, integer Buchstab scale 10^15. The verifier implements the directed delay recurrence with a ring buffer (full prefix integration bounds for G). In the old floor cases:

* [.509,.510], ell=.021, y=.070, d_*=.5189, r=.24895. Directed G≥2.558338718902168; Buchstab residual range enclosure [.561456676227778,.561462291970881], absolute harmonic≤44.99+o. Taking ω_0=.5614595, Δ=.0000029, G≥2.55833 gives upper <3.137054, hence L(θ)≤**(3.138+ε) P0** instead of R22's 3.360.
* [.513,.514], ell=.029, y=.066, d_*=.5159, r=.24345. Directed G≥2.632501285458596; ω∈[.561456676227778,.561462291053034], absolute harmonic≤50.19+o. With G≥2.63250 the upper is <3.233720, hence L(θ)≤**(3.234+ε) P0** instead of the previous linear-sieve 2/.513≈3.899.

Exact mixed-gap conservation with the corresponding new giant cutoffs gives actual middle lower κ_mix−2.138−ε and κ_mix−2.234−ε in the two unchanged mixed measures (κ_mix is recomputed at the new d_*). Both reduce the **absolute** possible shortage, not merely a relative fraction of a large principal.

The new smaller selector caps also allow adjusted threshold triples by the actual primary FR/Fouvry inequalities. At source modulus .51002 and ε=.0001, the small anchor ceiling is .00460389, Fouvry medium lower .02024 and upper .07152667. Choose (g,ell,y)=(.0045,.0203,.0715), with 2ell=.0406<y. At modulus .51402 the respective limits are .00093722,.02824,.06686; choose (.0009,.0283,.0668), 2ell=.0566<y. All margins are strict. For each of these *different* actual retained mixed measures the same proof and directed code yield 3.119+ε and 3.222+ε respectively (G≥2.519242625090177 and 2.610661185811051; r=.2493 and .2438). One must use each measure's own κ_mix in conservation; no subtraction or percentage comparison between different measures is claimed.

Finally, in the near-half support itself, w=10^-5 and ν=5·10^-6 allow D≤N^.50102,E≤N^.52551, first BC exponent .99995525. Thus actual cap .5255 is safely supported, Fouvry still covers the .08 floor, and the separate zero-prime moment model is unchanged for any cap<.526. Neither that numerical extension nor the farther prime-uppers closes the required signed discrepancy.
