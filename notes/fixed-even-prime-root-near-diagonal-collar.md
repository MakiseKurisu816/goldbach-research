# True near-diagonal offsets on prime square-root arcs are negligible

GPT and ZL · 18 December 2026

Let X=N be fixed even, L=log X, H=S(N)X/L². On the full reduced fibers of primes p∼√X at radius b=.01/X, keep the native actual left and right literal arms, with or without their separate true p-unit masks. Write ℓ=m+n−N. For any fixed ε>0, the part with
    
    |ℓ|≤√X L^(1−ε)
    
is o(H) in absolute value, even separately in the two terms of the exact Ramanujan weight (c_p(ell)=p1_{pmidell}-1). Thus the difficult prime-root contribution cannot be supported on a fixed or logarithmically short range of shifts (N+kp). It differs from the [outer inverse-square identity](fixed-even-outer-inverse-square-diagonal.md), where the actual fixed physical diagonal is the leading term. This proves no cancellation at the longer prime-root shifts.

## Uniform absolute physical bound on each shift

For an even shift target M with |M−N|≤√X L^(1−ε), let C_abs(M) denote the sum of absolute genuine coefficient products with m+n=M on the native support. We have uniformly
    
    C_abs(M) ≪ X S(M)/L².
    
To see this, fix four true left primes, including their literal roles, leaving the true last prime u with m=d u and d their product. The allowed u lie in an interval of length O(X/d); all such intervals have a fixed polynomial length upper scale with X/d itself at least a fixed power. Ignore other angular restrictions for this upper estimate. The original right coefficient is bounded and every right prime exceeds a fixed polynomial floor. Hence both u and M−du must avoid primes smaller than a small fixed power of X. When (d,M)=1, an ordinary positive upper sieve of dimension at most two for the two integer forms gives
    
    O((X/d) S(M)/L²).
    
Indeed below the chosen sifting cutoff every prime is coprime to d; the roots coincide precisely when the prime divides M. The local factors are consequently the usual two-form factors. Choose the sieve level strictly below the available polynomial length and the sifting cutoff a smaller fixed power; the interval floor errors are O(X^{.01+o(1)}) per invariant d when the level is X^.01. The native four-label products are ≤X^.704 up to compact constants, so the total floor error is power-small. This is the standard [positive upper sieve](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf=#page=2) on the actual affine forms, not a prime distribution assumption for shifted targets. Sum d by the genuine four-prime reciprocal harmonic bound O(1). When (d,M)>1, some genuine left prime dividing M exceeds a fixed polynomial floor; all affected actual m lie in the union of multiples of boundedly many such primes. This costs only O(X^(1−δ)L^C) for a fixed δ>0, by bounded literal multiplicity. Both arms are odd on this physical chart, so odd shifts M have zero count. Finally S(M)≪log log X and S(N) is bounded below.

## Sum the close shifts with the exact completed numerator

The integration factor on a shift is `∫_{−b}^b e(βℓ)dβ`, of absolute value at most 2b. The two unit masks only remove rows in this absolute estimate. For each p in the dyad, there are O(1+L^(1−ε)) multiples ℓ=kp in the specified interval. Summing the p-weighted term, using p/X≪X^−1/2 and O(√X/L) primes, gives O(H log log X/L^ε) for 0<ε<1. For the −1 term count all O(√X L^(1−ε)) integer offsets instead and use the same prime count. It gives the same bound. For ε≥1 it suffices to use any fixed smaller positive ε. Both bounds are o(H). In particular the actual ℓ=0 contribution is O(H/log X), using the fixed-target bound at M=N directly. The unresolved signed prime-root expression is a comparison between the longer nonzero target shifts and the complete unweighted background, not a disguised leading diagonal.

## The full sublogarithmic refinement

In fact the bound holds for |ℓ|≤√X K whenever K=o(L). For K≤L^.1 use the larger already treated collar. For L^.1≤K≤L, the mean of S(N+kp) over |k|≤K is bounded uniformly in p in the root dyad. Split its Euler factors on odd primes at 2K. Expanding the small-prime product introduces coefficients λ(d)=prod_(r|d)1/(r−2) on squarefree d with primes ≤2K. Since p is larger than these primes, the number of k in each relevant congruence is O(K/d+1); sum λ(d)/d is bounded and sum λ(d)≪log K. The remaining prime factors of a fixed N+kp give a bounded product: up to Y=(K L)^2 use the bounded reciprocal-prime sum between 2K and Y since log K≥.1 log L, and above Y the number of prime factors is at most O(L/log Y). This proves the uniform mean bound. The same argument for consecutive offset integers gives a bounded mean for the background term. Therefore the two absolute costs are O(H K/L), which proves the refinement without changing the meaning of the long-shift remainder.
