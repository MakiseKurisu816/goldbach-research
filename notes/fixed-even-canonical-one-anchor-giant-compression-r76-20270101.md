# R76 — one-anchor canonical frustration and giant-prime positive block compression

January 1, 2027. Same actual retained R70/R73 fixed-cut canonical all-core graph, with actual nonnegative weights and signs. These are exact new finite inequalities applied to the actual arithmetic incidence. No uniform sign deficit, same-sign row lower, or literal Goldbach proof is asserted.

## 1. One-power improvement of the R70 capacity loss for frustration

For a full pair (n,m), let k=|C(n)| and l=|C(m)|, with 1≤k,l≤K=2^ceil(1/kappa) as in R70. Gauge the core spins by the true macro signs: u(P)=mu(P)X(P). A uniformly and independently sampled pair of eligible cores succeeds exactly when u(P)u(Q)=s, where s=-mu(n)mu(m) is fixed for this genuine full pair. Write f(n,m) for the fraction of k*l core choices that fail.

If u is nonconstant on C(n), then for *every* fixed opposite core Q, at least one of the k values has the wrong product sign, hence f≥1/k. The same argument gives f≥1/l if u is nonconstant on C(m). If both sides are constant, f is either 0 or 1. Therefore, whenever there exists even one failing eligible core pair,

 f(n,m)≥1/max(k,l)≥1/K.                                      (1)

This improves the R70 counting argument, which used only one failed entry in the k-by-l rectangle and gave 1/K². It depends crucially on the actual rank-one product spin structure and the coherence of the full-pair sign under the gauge; it does not assume independent arithmetic row signs.

Writing F(X)=Σ_{unoriented pairs} c(n,m) f(n,m) for canonical failed capacity, (1) gives

 Σ_{pairs with any failed choice} c(n,m) ≤ K F(X).             (2)

On every other full pair all eligible cores on each side have a single common spin value, and its signed full-number colors are opposite. Thus the R70 necessary near-balanced consistency conclusion holds with K rather than K².

Moreover, for any competing choice graph from R70, where some full-pair subcapacity ≤c(n,m) is distributed over eligible core choices by *arbitrary* probabilities, the failed capacity under X is no larger than c(n,m) times the indicator of any failure. Summing (2) gives F_choice(X)≤K F(X). The same statement holds if choices depend on the full pair, orientation or occurrence. Choose a minimizing spin for the canonical graph, extend or restrict it harmlessly on any isolated competing vertices, and obtain

 F_*(canonical) ≥ F_*(choice)/K.                             (3)

This sharpens the K^-2 comparison for minimum frustration specifically. The original R70 edgewise domination and direct packing transfer remain K^-2 in general; (3) must not be substituted as an edgewise capacity comparison. The constant K in (2)–(3) is still fixed in N. The factor 1/max(k,l) in (1) is optimal for arbitrary spin rectangles: for k≥l, make one of the k left spins opposite all others and choose all right spins equal so that exactly that row fails. No new quantitative arithmetic F_* lower is proved.

## 2. Actual giant-prime row blocks have a uniformly positive co-core mixing gap

Use the R73 oriented full-row Hilbert space with measure a(n)=a(N-n)>0, incidence Jf(n)=Σ_{P∈C(n)} f(P)/k_n, core degree d(P)=Σ_{n:P∈C(n)}a(n)/k_n and positive reversible row Markov contraction C=JJ*. The eligible cores satisfy sqrt(N)<P≤N^.89, P|n_{>Y}, Y=N^kappa, kappa<.5, and every retained row has nonempty C(n).

If n possesses a prime p>sqrt(N), it is unique (n≤N). Every divisor of n that exceeds sqrt(N) contains p, because a divisor omitting p is ≤n/p<sqrt(N). Nonempty eligibility therefore forces p≤N^.89. The prime p itself belongs to C(n), because p>Y and is in the eligible range. Conversely, every row sharing any eligible core with n also contains this same unique giant prime p. Thus each nonempty actual row block

 U_p={n retained: p|n},  p>sqrt(N) prime,

is invariant under C, distinct such blocks are disjoint, and every n∈U_p has the shared genuine anchor p as an eligible core. The remaining rows U_0 (no prime >sqrt(N)) form an invariant subspace as well. This statement does not require that both members of every reflected pair contain giant primes, nor that the giant-prime sectors have a positive limiting fraction of the true retained capacity.

Let W_p=Σ_{n∈U_p}a(n), d_p=d(p)=Σ_{n∈U_p}a(n)/k_n, and define weighted probability measures mu_p(n)=a(n)/W_p and nu_p(n)=a(n)/(k_n*d_p) on the actual block. Let E_p be orthogonal projection onto its constant functions. On any row function h supported on U_p, use the exact R73 incidence Dirichlet identity

 <h,(I-C)h>_a = Σ_P d(P) Var_{n weighted by a(n)/(k_n*d(P)), P∈C(n)}(h(n)).

Indeed expand ||J*h||², using the degree measure and the identity Σ_{P∈C(n)}1/k_n=1. Each summand is nonnegative. The sole anchor P=p term equals

 d_p Var_{nu_p}(h)
 = min_b Σ_{n∈U_p} (a(n)/k_n)|h(n)-b|²
 ≥ (1/K) min_b Σ_{n∈U_p} a(n)|h(n)-b|²
 = (1/K) ||(I-E_p)h||_a².                                 (4)

The minimum is over real or complex constants b, as appropriate. Thus the unsigned row mixing gap within every actual giant-prime block is at least 1/K. This is stronger than the immediate complete-kernel minorization by 1/K²: the min-variance comparison removes one anchor-incidence factor. It is a uniform fixed-cut estimate on the *co-core row operator*, not a gap for the full signed graph.

Because C is PSD and Markov and fixes block constants, E_p≤C_p≤E_p+(1-1/K)(I-E_p) on each giant block, as quadratic forms; C_p denotes the restriction. There is no claim of a similar gap for U_0.

## 3. Hybrid genuine prime-anchor quotient and two-sided norm target

Define a new incidence J_h by assigning every giant-prime row n∈U_p solely to its genuine eligible prime anchor p, and keeping the old uniform core averaging for n∈U_0. Its core degree uses these same actual row weights, so its J_h* is the true weighted adjoint. The non-giant eligible cores cannot meet giant blocks, as proved above. Its induced full-row positive contraction is

 D=J_h J_h* = (direct sum of E_p on all nonempty U_p) direct-sum C_0,

where C_0 retains the old actual operator on rows without giant primes. By (4), on the whole row space,

 D ≤ C ≤ (1−1/K) I + (1/K)D.                                (5)

For the U_0 block the upper bound follows simply from C_0≤I; for giant blocks it is (4). The R73 signed-reflection projection B=(I+R)/2, R h(n)=−mu(n)mu(N−n)h(N−n), is unchanged by the new incidence, and need not preserve the block decomposition. Conjugate (5) by B and use positivity to conclude

 ||BDB|| ≤ ||BCB|| ≤ (1−1/K)+(1/K)||BDB||.

In deficit form, beta_h=1−||BDB||, beta=1−||BCB|| satisfy

 beta_h/K ≤ beta ≤ beta_h.                                 (6)

The hybrid core signed graph is exactly J_h* R J_h (gauge already included), using genuine pair capacities and admissible eligible core choices. R73's beta-to-gap comparison applies separately to both graphs, since both J and J_h are weighted contractions with the same row reflection. Therefore their normalized nonlazy signed gaps satisfy

 gamma_h/(2K) ≤ gamma ≤ 2 gamma_h.                          (7)

No sign or capacity of any actual pair has been modified, except the allowed redistribution among eligible cores. The compression replaces potentially many long labels by one genuine giant prime per block without an additional N-dependent spectral loss. Edges between two giant anchor primes are still coherent by the true CRT uniqueness (>sqrt(N), target units); edges involving U_0 retain their genuine original labels. Formula (3) also applies to this competing hybrid choice graph for minimum frustration. The PSD proof (5)–(7) is independent of edgewise domination.

## 4. Scope and remaining bottleneck

An explicit arithmetic sign deficit or negative-cycle packing on this hybrid graph is still required. If a future proof prices the both-giant-prime subgraph directly, it can now transfer its frustrated mass by (3) or its *whole-hybrid* spectral deficit by (7). No claim that the both-giant-prime subgraph retains a macroscopic fraction of the selected actual carrier is made here. In particular, a signed gap of an isolated restricted subgraph does not automatically lower the full normalized gap; use the R70 capacity-weighted localized frustration criterion in that case. Both-giant-prime weights are still true original weighted reflected pairs; no product-measure or marginal approximation was used.

The new inequalities are actual finite reductions, not evidence of an arithmetic positive sign. They do not increase the ordinary literal-prime reserve or prove strong Goldbach.
