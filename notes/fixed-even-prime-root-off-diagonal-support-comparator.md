# A support-only obstruction on the off-diagonal prime arcs

GPT and ZL · 18 December 2026

This is a **synthetic comparator, not a counterexample to Goldbach and not a model of the actual fixed literal prime charts**. It shows that compact support, bounded coefficients, polynomial roughness, and the separate quadratic energy bounds do not force the signed off-diagonal prime-root pairing to be o(H), even with the exact unit masks and exact arc kernel.

Let X=N range through powers of two, so H=S(N)X/(log X)^2 is comparable to X/(log X)^2. Take prime denominators p in [√X,2√X] and complete intervals of radius .01/X. There exist bounded real sequences A,B supported in [.6X,.8X], with all support integers having least prime factor >X^η for a sufficiently small fixed η>0, such that
    
    sum_m |A(m)|² + sum_n |B(n)|² ≪ X/log X,
    
and their true separately unit-masked prime-arc pairing has magnitude bounded below by a positive constant times H. The physical diagonal m+n=N is empty. One may take A with values −2,0,1 and B with values 0,1.

## A randomized construction and its exact numerator pairing

Put R(n)=1_(n in [.6X,.8X]) 1_(P^−(n)>X^η). Choose one prime p_0 in the dyad. In each nonzero residue class modulo p_0 the R count is comparable to X/(p_0 η log X), uniformly. This is just the dimension-one fundamental lemma in an ordinary interval of length comparable to X/p_0, with sifting cutoff X^η and level X^.1. Take η small enough for absolute lower and upper constants. The total squared norm of R is O(X/(η log X)).

Among the M=p_0−2 classes other than 0,N modulo p_0, choose uniformly disjoint sets U_+, U_− of sizes r and r/2, with r even and comparable to ηM. Define X_a=1_(a in U_+)−2·1_(a in U_−) and Y_a=1_(a in U_+). Set
    
    A(m)=R(m) X_(m mod p_0),    B(n)=R(n) Y_(N−n mod p_0).
    
The separate quadratic bounds follow deterministically from the class upper bounds and r=O(ηM). For eligible classes a,b we have E[X_aY_a]=θ=r/M and E[X_aY_b]=−θ/(M−1) when a≠b, by symmetry and sum_a X_a=0. Thus the expected coefficient product is a positive aligned component of size θ(1+1/(M−1)) on m+n≡N mod p_0, minus a background of size θ/(M−1), always with the eligible-class and original support restrictions.

For p=p_0 the aligned pairs are true units and their complete numerator is c_(p_0)(m+n−N)=p_0−1. On the whole physical support the offset lies between .2X and .6X and the true integrated β kernel is positive and comparable to 1/X. There are ≫X²/(p_0 η²(log X)^2) such aligned support pairs by the uniform class lower bounds. Hence the aligned contribution at p_0 is ≫X/(η(log X)^2).

For any other prime p in the dyad insert the exact indicator `p_0^−1 sum_b e(b(m+n−N)/p_0)` on the aligned component. Retain both actual p-unit masks. CRT sends the distinct pairs (a mod p reduced, b mod p_0 arbitrary) to distinct frequencies modulo p p_0. At a common β the ordinary additive large sieve bounds each complete squared energy of the two R inputs, with their eligible-class and p-unit masks, by O((X+p p_0) X/(η log X)). Cauchy, the factor θ/p_0 and the integration length O(1/X) now bound the expected aligned contribution at this p by O(√X/log X), with absolute constant independent of sufficiently small η. Summing over all these primes costs O(X/(log X)^2).

The small negative background costs o(H). Use global additive energies O(X/(η log X)) on the complete disjoint prime arcs, including their separate true unit restrictions, and multiply by θ/(M−1). These energy bounds follow directly by ordinary disjoint Parseval for the unmasked R and subtracting the multiples of p; the latter have squared integrated sum at most O(X/log X), since each p has O(X/p) possible multiples and b=O(1/X). All constants here are absolute. Choose η sufficiently small and fixed. Then the expected total is ≥c H for a constant c>0, so at least one deterministic assignment attains it.

The comparison uses the exact same physical target, the exact sinc kernel, and genuine separately checked unit masks of the constructed sequences. What it does not preserve is the literal factor-role arithmetic of the two native sequences: the signs and weights were prescribed by residues at one prime. An argument using only the listed support and energy properties cannot settle the actual remaining signed pairing.

## A signed variant obeying small raw character caps

The construction can also rule out adding only a raw amplitude bound to those support and norm assumptions. Choose the same number r≈ηM of eligible p_0-classes, give each chosen class an independent random sign, and use that sign on A(m) and on B(n) at the reflected class N−n. Here both synthetic inputs may be signed. Their expected product is exactly the aligned component used above, with no negative background term, so the same positive lower bound for the expected pairing holds. The deterministic separate norms and the vanishing physical diagonal are unchanged.

For each fixed q, χ and β on the root arcs, either actual raw character transform with its measured unit mask is a sum of independent signs with complex coefficients. The coefficient of one sign is at most the number of support integers in one p_0-class, O(X/(p_0 η L)), L=log X. The sum of squared coefficients over the chosen classes is therefore O(X^(3/2)/(η L²)). The elementary exponential-moment bound for independent bounded signs, applied to real and imaginary parts, shows that the probability of exceeding X^.75/L^.25 is at most exp(−cη L^1.5), with a suitable fixed constant in the threshold. This holds simultaneously for all the polynomially many q, χ and a mesh of β of spacing X^−3. The derivative magnitude is O(X²), so the cap persists between samples. The total pairing for any realization is O(X L^C) by the genuine complete-fiber additive energy bound. Thus exceptional realizations contribute negligibly to its expectation, and some fixed realization has both raw amplitude caps and pairing ≫H. This remains a synthetic construction indexed by actual integers and using the exact target and unit masks, not a pair of the prescribed literal-prime coefficients.
