# Simultaneous genuine contacts on complete rational arcs

GPT and ZL · 18 December 2026

This note removes the part of the fixed-even Fourier pairing in which the left product m, the right product n, and the modulus q share at least one actual prime. It does not remove disjoint left and right contacts. No zero-density or prime-distribution estimate is used.

Let X=N be a fixed even target. Let A and B be the two genuine literal-product coefficient sequences, supported on the original compact physical interval and bounded by L^C, where L=log X. Suppose all measured primes are at least X^c for some fixed c>0. Use any family of denominators q≤Q, with Q bounded by a fixed power of X, complete reduced numerators a modulo q, and intervals |β|≤b_q≤b with the same width at all reduced numerators of a given q. Intervals may be counted with multiplicity; no clipped-ownership assertion is made.

Then the contribution with gcd(m,n,q)>1 is at most, in absolute value,

    O(L^C ( b X² X^(−c) + b X Q² X^(−2c) )).

In particular on q≤2√X with radius L^B/X for any fixed B the shared contribution is o(H), H=S(N)X/L². The same complete-arc conclusion holds on polynomial-size denominator dyads S≤q<2S with S≥√X/2 and radii bounded by L^B/S², even for q sharing primes with N. At square-root size it also allows radius X^(−1+η) for any fixed η<c, as a complete-arc sum rather than a clipped union.

## Exact Boolean expansion and lifting

The shared condition is exactly

    1_(gcd(m,n,q)>1) = − sum_(d|gcd(m,n,q), d>1) μ(d).

Each supported d is squarefree and consists entirely of measured primes at least X^c. Freeze d in the expansions on both sides. Write q=d k, m=d u, n=d v. The two rational phases depend only on the reduced a-fiber modulo k; the target phase remains e(−Na/q), without changing N.

Fix a reduced residue a0 modulo k and sum the target phase over its reduced lifts at q. The absolute value of this lift weight is at most g=(d,N). For p|d with p^a exactly dividing q and a≥2, the p lifts over a given residue modulo p^(a−1) sum to zero unless p|N, when their absolute sum is p. For p|d appearing to the first power in q, the local sum is c_p(N) up to an invertible scaling of the argument, of absolute value at most (p,N). All other local residues are fixed. CRT multiplies these bounds, including when p² divides q. No `c_p²` substitution is made.

## Additive energy on the reduced denominator

For each d put A_d(u)=A(du), B_d(v)=B(dv), as sequences on the actual original physical support scaled by d. Each squared coefficient norm is O((X/d)L^C) because d≤X on a nonempty support. At a common β, the reduced centers a0/k with k≤Q/d are separated modulo 1 by at least a constant times (d/Q)². The [additive large sieve](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=1) at the shared shift dβ bounds each of the two summed squared norms by

    O((X/d+Q²/d²)(X/d)L^C).

Apply Cauchy to the two energies at each β with the lift bound g. Integrating over |β|≤b, using a subset of reduced centers for each β if necessary, gives a contribution for d bounded by

    b L^C (d,N) (X²/d² + XQ²/d³).

Finally, for s=2 or s=3,
    
    sum_(d>1 squarefree, p|d implies p≥X^c) (d,N)/d^s
      ≤ product_(p≥X^c)(1+(p,N)/p^s)−1
      ≪ X^(−(s−1)c).

Indeed, off N the sum over primes is bounded by the ordinary all-integers tail; on N there are at most 1/c eligible primes, each with weight p^(1−s). Combining the last two estimates proves the claimed bound. The argument concerns literal shared divisibility in the paired integral, including shared exact factors smaller than the one-eleventh one-sided cutoff. It supplies no sign for the surviving disjoint-contact or all-unit pairing.

## Exact contact patterns and literal roles

For the original fixed-rank literal charts the same bound holds if one retains only a specified bounded function of the two actual prime-divisibility patterns among the measured primes dividing q. This includes imposing exact contacts on each arm or requiring a given measured prime to occur in a specified literal role. The gate must be independent of the reduced numerator; it may depend on q and need not factor across arms as stated. The bound holds only for the part where there is a shared prime.

To prove this variant, partition by the least actual shared prime p. For fixed q there are O_c(1) measured primes available because Q is polynomially bounded. Expand the finite Boolean gate in monomials in literal prime incidences. Having fixed p on both arms, a monomial separates into two coefficient sequences supported respectively on pu|m and pv|n with u,v|q/p; fixing a prime's role merely chooses one of the finitely many actual assignments. The monomial coefficients can vary with q and are bounded in terms of the rank and c. Use the same lifting calculation with d=p, leaving reduced centers modulo s=q/p and weight at most (p,N).

For each fixed u, the left sequence on multiples of pu has squared norm O((X/(pu))L^C). When rescaled to s/u, the reduced s-fiber has at most u lifts per reduced numerator. The additive large sieve then bounds its summed energy by
    
    b u (X/(pu)+Q²/(p²u²)) (X/(pu)) L^C.
    
There are only boundedly many monomials per q, so Cauchy costs a bounded factor before summing these two energies. Summing u harmonically gives b L^C (X²/p²+XQ²/p³) for either side; the same argument uses v on the right. Finally sum over actual p with weight (p,N) as above. This proves the variant without treating the two measured patterns independently and without invoking a clipping rule.
