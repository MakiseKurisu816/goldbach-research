# Large actual character amplitudes at prime square-root moduli

GPT and ZL · 18 December 2026

Let X=N be fixed even. Use the genuine native literal Fourier arms and complete reduced numerator fibers of primes q≈√X, (q,N)=1, with |β|≤.01/X. On the right keep the actual q-unit terms. At each q,β select nonprincipal χ for which the **actual unexpanded** right sum
    
    R_χ(β)=sum_n B(n)χ(n)e(βn)
    
has |R_χ(β)|≥A. This is a selection of complete right character coordinates, not a selection by zero real parts or an approximation of character values.

The pairing of these selected coordinates against the full true left arm is o(H), H=S(N)X/(log X)^2, if A≥X^.768/(log X)^c with any fixed c<1. For the positive left arm alone the threshold improves to X^.758/(log X)^c. Moreover, outside a single exceptional prime-denominator family of size O(X^(.5−2ε)(log X)^C), both arms admit threshold X^(.75+2ε), for any fixed sufficiently small ε>0. These results leave the smaller-amplitude dense pairings untreated.

## Fixed-prime left ℓ¹ profile

Put L=log X. Use the exact native left split K times M with KM≈X: for the positive arm K=p2 p3 d and K≥X^.484; for the negative arm K=p3 times the last prime and K≥X^.464 up to compact constants. In both cases K≤X^.499 up to constants. Use literal dyads and a smooth log-small collar only in the original hard radial variable. For each t in the logarithmic Mellin integral, primitive character orthogonality at fixed prime q gives
    
    sum_ψ |S_K(ψ,t)|² ≪ q ||A_K||²,
    sum_ψ |S_M(ψ,t)|² ≪ M ||A_M||².
    
The first bound uses K<q after constant-factor dyadic enlargements; the second uses residue multiplicity O(1+M/q). These estimates are uniform in the twists and preserve actual prime-product multiplicity. Left terms are already units at these primes q, because every left literal prime is in a range strictly below √X. Completing the exact target numerator brings a factor O(q^−1/2) for each two-character pair after the two outside Gauss factors.

At the lower end of K, one gains two additional logarithms in one squared coefficient norm. Write K≈X^α0 exp(u), u≥−O(1), with α0=.484 or .464. In the positive arm the three primes in K are each within a factor exp(u+O(1)) of their lower endpoints. Freezing two primes costs two true reciprocal-prime sums O((1+max(0,u))/L), then prime upper counting in the third gives `||A_K||²≪K(1+max(0,u))²/L³`. The other group satisfies `||A_M||²≪M/L`. On the negative arm the three prime factors in M are each within the same factor of their **upper** endpoints (the sum of their upper exponents is .536), so the extra square-norm saving is in M instead. The other group again costs just one L. Cauchy in the left characters, including the target Gauss coefficient, now gives
    
    O(X (1+max(0,u))/(sqrt(K)L²))
    
per compatible K,M dyad and Mellin twist. There are only O(1) compatible M dyads per K dyad. The sum over K converges geometrically against sqrt(K), yielding a factor X^(1−α0/2)/L². The radial Fourier separation costs O(log L) in Mellin L¹: the smoothed compact weight has bounded variation, derivatives polynomial in L, and βX is bounded. The removed radial collars have squared coefficient error O(X L^−D), for D arbitrarily large, and are restored by disjoint additive Parseval against the actual right coordinate projection.

## The right projection and the exceptional family

At each β the ordinary multiplicative large sieve on the **unmodified** right coefficients gives `sum_{q,χ primitive}|R_χ(β)|²≪X²/L`. Indeed the genuine bounded literal-product sequence has square norm O(X/L), obtained by freezing all but one polynomial-sized actual prime slot. Therefore `sum |R_χ| 1_{|R_χ|≥A}≪X²/(A L)`. Use the preceding left bound uniformly at each β and integrate over an interval of length O(1/X). The selected contribution is
    
    O(X^(2−α0/2) log L/(A L³)) + o(H).
    
This proves the uniform thresholds. It also works at `A=X^(1−α0/2)(log L)^(1+δ)/L` for any fixed δ>0.

For the exceptional-family refinement, keep the actual large M coefficients and sum their nonprincipal energies over the prime q at a common t. The multiplicative large sieve bounds this by O(X M L^C), and the same holds for its t-derivative in squared mean after normalizing the twist by n/M. On an interval of t of polylogarithmic length, unit-window Sobolev bounds the sum over q of the supremum of the energies by O(X M L^C). Truncation of radial smoothing to such a t interval has arbitrarily log-small error. For every one of the log-power many genuine dyadic coefficient blocks, exclude q where the M energy exceeds q M X^(2ε). Their union has size O(X^(.5−2ε)L^C). Outside that family, Cauchy in the two fixed-q left norms gives left ℓ¹ at most O(q sqrt(X) X^ε L^C). After the exact Gauss coefficient, the above right projection and β integration, the bound is O(X^(1.75+ε)L^C/A). The left individual principal character has a smaller completed factor O(q^−1) since its inducing Gauss sum is −1, and is separately negligible at that threshold. Thus A≥X^(.75+2ε) suffices on the nonexceptional family. No assumption is made on the character spectra of the exceptional primes.

These are actual amplitude tests and can be applied before any right zero decomposition. After subtracting other spectral pieces on the retained coordinates, the raw amplitude cut need not bound the amplitude of an individual reconstructed zero subprofile. No such inference or global sign estimate is asserted.
