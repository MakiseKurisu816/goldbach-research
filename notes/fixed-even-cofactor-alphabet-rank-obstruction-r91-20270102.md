# R91 — Cofactor-prime alphabet and global rank obstruction to signed-cycle character compression

January 2, 2027. Same R70/R88 genuine retained squarefree z-rough target-unit pairs, z=exp(sqrt(log N)), n+m=N. Each actual coherent edge P,Q corresponds to a genuinely retained pair n=Pa,m=Qb, with actual allocated capacity. The full-pair aggregate capacity is bounded by C tau(n)tau(m), and total retained graph capacity A_R asymptotically at least a fixed positive constant times A ≫ N, as in R70 §4. All estimates below concern actual capacity, with no random model of row signs. New result: any inverse-log mass cycle packing must involve an enormous union of cofactor primes and a large global parity-equation rank. This obstructs exact low-support or low-rank global character selection, but does not prove positive starting signed packing.

## 1. Actual uniform weighted capacity of one cofactor prime

For a prime p dividing n, let W_p be the sum of all retained coherent edge capacities over oriented full pairs having p|n, or p|m. By the original full-pair aggregation bound, summing over all core allocations cannot exceed C times the full-pair divisor weight. Including both orientations costs only an absolute constant. For every integer r>2, Holder with exponents r,r,r/(r-2), nonnegative divisor weights, and the count of positive multiples of p below N give

 W_p <= C (N/p)^(1-2/r)
             (sum_{n<N} tau(n)^r)^(1/r)
             (sum_{n<N} tau(N-n)^r)^(1/r).

This bounds all edges whose either genuine cofactor has the prime p, because a|n and b|m. No distribution in residue classes is invoked.

For integers k>=1, tau_k counts ordered k-tuples of positive integers with product n. The standard elementary inequality tau(n)^r<=tau_{2^r}(n) holds even when r grows. Indeed, on a prime exponent e, every vector (b_1,...,b_r) with 0<=b_i<=e gives the nested sequence of subsets S_j={i:b_i>=j}, j=1,...,e. Their multiplicities, indexed by all 2^r possible subsets, form a weak composition of e into 2^r parts. That composition uniquely determines each b_i as the sum of multiplicities of subsets containing i. This is an injection, proving (e+1)^r<=binom(e+2^r-1,2^r-1); multiplicativity gives the inequality for n. Uniformly in k,

 sum_{n<=N} tau_k(n) <= N (sum_{a<=N}1/a)^(k-1) <= N (1+log N)^(k-1),

by summing over the first k-1 factors and bounding the last count by N divided by their product. Combining,

 W_p <= C N p^(-1+2/r) (1+log N)^[2(2^r-1)/r].         (1)

Take r=max(4,floor((1/4)log_2 log N)). Then r→infinity, 2^r=O((log N)^1/4), and the logarithm of the last factor in (1) is O((log N)^1/4 log log N/r)=o(sqrt(log N)). For every actual cofactor prime p>z this yields the UNIFORM bound

 W_p <= N exp(-(1-o(1))sqrt(log N)) = N z^(-1+o(1)).    (2)

The o(1) here is independent of p and the selected graph or packing.

## 2. Exact obstruction for small cofactor alphabets

Let S be any finite set of actual cofactor primes, and G_S the actual subgraph retaining only edges whose both cofactors a,b are supported on S (the unit 1 has empty support). Edges of this subgraph for which a=b=1 form a matching: the anchor P is then the full n and Q is full m=N-n, so each P has at most one opposite partner among such edges. A matching has no cycles and admits a successful spin assignment for arbitrary edge signs.

Every cycle of G_S, of either parity or sign, contains an edge with at least one nontrivial cofactor, hence contains an edge incident to a cofactor prime p in S. The total capacity C_S of these exceptional edges satisfies

 C_S <= sum_{p in S} W_p <= N |S| z^(-1+o(1)).         (3)

This follows by the ordinary union bound (no independent prime incidence is assumed); alternatively sum the sharper individual bounds (1). Since the matching can be balanced, the minimum signed frustration of G_S is <= C_S. For any feasible fractional packing of cycles in G_S, charge every cycle to one of its exceptional edges; summing the capacity restrictions proves that its packing mass is <= C_S, even if lengths are unbounded. In particular this holds for any packing of negative cycles.

If Q=product_{p in S}p <= N^K for a fixed K, since all p>z one has |S|<=K sqrt(log N). Then (3) is o(A_R (log N)^(-B)) for every fixed B. Thus a common cofactor alphabet of polynomial-size radical cannot possibly carry an inverse-polylogarithmic fraction of the actual negative-cycle mass needed for R70, even if the chosen exact CRT character has no cofactor mismatch whatsoever.

Conversely let any actual feasible cycle packing have mass >=delta A_R, with delta >=(log N)^(-B), and take S to be the union of primes of all cofactors on all its positive-weight cycles. Applying (3) to the packing itself gives

 |S| >= delta z^(1-o(1)) = exp((1-o(1))sqrt(log N)),
 log Q >= |S| log z >= exp((1-o(1))sqrt(log N)).

Here and below constants and log factors are absorbed into the o(1). Thus the entire cofactor alphabet of a successful packing has radical far larger than every fixed polynomial of N. This is an actual capacity obstruction, rather than a synthetic parity example.

## 3. Global parity-system rank is necessarily enormous

The R88 cofactor-clean condition uses the prime-incidence vectors of every actual a and b, over F2 on coordinates indexed by S. Their simultaneous equations have the all-ones satisfying prime bit assignment. Let d be their span rank for the entire packing just considered. Every vector is supported in the union of supports of any d independent basis vectors selected from the actual cofactor list; coordinates outside that union vanish on the entire span. Since every cofactor is <=N and z-rough squarefree, each such basis vector has at most sqrt(log N) nonzero coordinates. Consequently

 |S| <= d sqrt(log N),       d >= z^(1-o(1))

for any inverse-log mass packing. Therefore under the independent fair prime-bit model, the probability of making every cofactor in this entire packing clean is exactly 2^(-d), at most exp(-z^(1-o(1))). No single uniformly selected independent-bit sample can plausibly realize the WHOLE packing by a low-rank simultaneous system. R88's deliberately localized cycle-by-cycle expectation remains valid and is not contradicted.

## 4. A complementary positive CRT transfer, and its limitation

For completeness, on a fixed S let Q=product S. Since all p are odd, choose by CRT an odd integer M0 modulo 8Q with M0=1 mod 8 and Legendre symbol (M0/p)=-1 for every p in S. Take M=M0+8Qt for t=1,...,T. By quadratic reciprocity the real even Jacobi character (. / M) agrees with Mobius on all cofactors supported on S. The only additional losses are edges where M shares a prime p outside S with a full endpoint. Such primes all exceed z; since 8Q is invertible modulo p, their individual loss probability is <=1/p+1/T. For a given edge, at most 2 sqrt(log N) prime factors are involved, so expected relative edge loss is <=2 sqrt(log N)(1/z+1/T). For a given actual cycle of h<=H edges the corresponding union bound is <=2H sqrt(log N)(1/z+1/T). If H is any fixed power of log N, choosing T>=H(log N)^2 yields o(1) uniformly on these events. Weighted averaging the sum of the relative lost edge capacity and relative lost packing mass (omit either term if its mass is zero) produces ONE M recovering (1-o(1)) of BOTH the capacity of G_S and any already-existing length<=H packing in G_S. Replacing M with its squarefree kernel preserves all selected character values and can only decrease conductor, which is O(QT).

This provides a near-lossless deterministic cofactor-alphabet version of R88 for cycles even of polylog length, but (2)-(3) prove why forcing a common polynomial-radical alphabet does not supply the needed inverse-log arithmetic packing. The radical Q is an upper bound for the explicit CRT construction, not a lower bound on any possible character conductor. Nothing here forbids smaller genuine characters from matching many primes by a different mechanism, nor does the global rank bound imply that an individual short cycle or a small localized subset has large rank. The original same-target arithmetic signed variance/lower bound remains open. No numerical ledger, ordinary reserve, conditional gap, or strong Goldbach proof credit.

Independent finite checks: all 732 exact binomial inequalities for r=1,...,12 and e=0,...,60 passed with integer arithmetic; the uniform argument is the injection above, not an extrapolation. Separately enumerate genuine squarefree target-unit unoriented pairs for each even N=100,...,1000 and all divisor anchors exceeding sqrt(N), without R70 asymptotic cutoffs or weights. Among 35,605 such full pairs and 70,425 anchor-pair edges, the 32,595 edges with two unit cofactors indeed formed a matching for every fixed N; no loops. This is a finite implementation check only; the actual capacity theorem is (1)-(3).