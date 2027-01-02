# R112 — Fixed-ratio affine path obstruction and exact bounded-path overlap reduction

January 2, 2027. Same R54 ORIGINAL angular graph: actual squarefree z-rough target-unit n=aP,m=bQ,n+m=N, short labels a,b of size N^(.11... .14) up to central radial factors, long anchors P,Q in original .86... .89 box, actual nonnegative coherent capacity c_e and sigma_e=−mu(a)mu(b). Total A>>N. This note isolates a new genuine arithmetic obstruction to treating the graph as a multiplicative Cayley graph, and an equivalent bounded-path overlap packing target on actual data. No positive uniform packing, bridge, signed gap, reserve or 1+1 proved.

## 1. A ratio generator determines one affine map and has bounded path length

Work modulo the actual N, all factors units. Orient e=P->Q so Q/P = -a/b mod N. If two ordered short pairs give the same ratio then N divides ab'−a'b; since all short labels <=N^xi for fixed xi<1/7, its absolute value <N for large N. Hence ratios agree over positive rationals. Each incident short pair coprime because gcd(aP,bQ)=1, so (a,b)=(a',b'). Thus one modular ratio r fixes ONE ordered short pair (a,b), not merely their multiplicative quotient modulo N. Similarly r=r^(-1) would force a=b by the same bound on a²−b², hence a=b=1, excluded by original short angle. Use an unordered layer {r,r^(-1)}, choose one orientation with pair (a,b). Its actual map is the partial affine function

    F(P)=(N−aP)/b.

The inverse is F_inv(Q)=(N−bQ)/a. Each vertex has at most one next and one preceding vertex in this ratio layer. A nonbacktracking directed path using only this layer has consistent orientation (following inverse after forward immediately returns to previous vertex, by exact affine inverse). Put t(P)=(a+b)P−N. Then

    t(F(P))=−(a/b)t(P).

None of these t(P) vanishes: P=N/(a+b) would divide N, impossible for a target unit P>1. Since gcd(a,b)=1, along k consecutive oriented actual ratio edges,

    b^k | t(P_0),    a^k | t(P_k).

Also t(P_0)=b(P_0−P_1), t(P_k)=a(P_k−P_{k−1}). Therefore

    b^(k−1) | (P_0−P_1),    a^(k−1) | (P_k−P_{k−1}),

both nonzero differences of original eligible anchors. These differences are O(N^.89) while max(a,b)>=N^{.11−o(1)} (original central factors). Thus k−1<=.89/.11+o(1), so k<=9 for large N. This uses actual angular lower short exponent and upper long exponent; a widened >sqrt N core chart need not have the same K. All nonempty ratio layer components are disjoint simple paths of at most K=9 edges (single edges allowed); cycles impossible by the same divisibility or affine iteration, since a,b cannot be equal and fixed point forbidden. No bound claimed on cycles that use multiple different ratios.

In particular an exact multiplicative translation-invariant comparison on a finite nonempty set of actual anchors using one fixed generator and all its successors cannot occur. A nonempty finite invariant set for multiplication by r is a union of full orbits (r unit). Requiring actual successor at every such point contradicts bounded directed paths. Even on each complete modular ratio orbit, at most K/(K+1) of vertices can have that actual outgoing edge: along the cyclic sequence runs of existing edges have length at most K, separated by a missing edge (if the orbit length is short, at least one gap still). Thus the actual graph is not a Cayley graph, even if global prime character sums show its ratio alphabet generates the whole multiplicative structure. This is an obstruction to exact translation minorization/diagonalization, not to approximate harmonic methods with explicitly proved errors.

## 2. Nilpotent actual directed ratio walk

On original vertices with degree d_P, orient one ratio layer as above and let W_r be its nonlazy directed transition, W_r(P,Q)=c_e/d_P on existing oriented edges, zero otherwise. In the degree-weighted space it is substochastic and contraction (weighted Jensen + incoming capacity <=degree), and W_r^(K+1)=0 by path bound. After orthonormal similarity its nonzero entries are c_e/sqrt(d_P d_Q)<=1, on disjoint directed paths. For any complex vector x,

    |<x,W_r x>| <= sum_{paths} sum_{j adjacent}|x_j||x_{j+1}|
                     <= cos(pi/(K+2)) ||x||².

The final inequality is the elementary top eigenvalue of a length-k+1 tridiagonal path adjacency (2 cos(pi/(k+2)), then divide by two), with k<=K. One may sharpen by the maximum actual normalized entry in the layer. The inverse ratio operator is W_r^* by symmetric edge aggregation. Its fixed signed coefficient is sigma_r=−mu(a)mu(b), constant across layer. Thus a genuine single ratio operator is a bounded nilpotent path operator, not the unitary shift of a multiplicative character-diagonal model. A sign-blind sum of layer numerical-radius bounds cannot prove the overall signed gap: the identical upper applies to the unsigned graph whose normalized top eigenvalue is exactly one. Signed inter-layer overlap is required.

## 3. Exact ratio-path incidence-star hierarchy, with weak capacities handled

Partition original edges by the above disjoint ratio layers and their path components. For a path with at most K edges and arbitrary positive capacities, decompose weights by their distinct positive thresholds. At consecutive thresholds t_prev<t, put delta=t−t_prev. Keep only its edges c_e>=t; these form disjoint contiguous subpaths T (discard isolated points). Give each retained threshold subpath increment delta, so an original edge appears across these subpaths with total increment exactly c_e. This avoids comparing minority volume against arbitrarily weak individual bridges.

For each such subpath T of k edges (1<=k<=K), introduce one auxiliary node u_T. There exists an exact internal spin tau_T(v) on T, obtained by propagating its original edge signs from an endpoint; then tau_T(v)tau_T(w)=sigma(vw) for every original neighbor in T. Connect each T vertex v to u_T by an auxiliary star edge of sign tau_T(v), capacity delta * deg_T(v) (degree in the unit-weight path, 1 or 2). The auxiliary graph is bipartite between actual anchors and threshold-layer nodes. Its total capacity is exactly 2A (sum degree=2k per subpath). No new original arithmetic pairs claimed: this is an explicitly defined finite reduction.

For a fixed original spin x_v, independently optimize each auxiliary node spin y_T. Set z_v=tau_T(v)x_v. Its star minority cost D_T=min_y delta sum_v deg_T(v)1_{z_v≠y}. Original threshold path failure F_T=delta #adjacent changes in z. Every changed edge contributes one minority endpoint for either y, so F_T<=D_T. If F_T=0 then D_T=0. Otherwise F_T>=delta while D_T<=k delta by total degree 2k; hence D_T<=k F_T<=K F_T. Sum threshold accounting over actual layers. For the minima over original/auxiliary spins this proves

    F_*(G) <= F_*(G_aux) <= K F_*(G).

This exact equivalence up to constant K gives a new sufficient signed minimum-frustration target on ratio-path overlaps, not an arithmetic lower bound.

There is also an explicit packing comparison with both directions and length tracking. A feasible original negative simple cycle packing lifts as follows: for each occurrence of original edge e in a packed cycle, split its weight among containing threshold subpaths with probabilities delta/c_e (independently conditional on that cycle). Replace each traversed edge vw by the two auxiliary arms v,u_T,w. Their sign product is sigma_e. Concatenate to a negative closed walk; extract a negative simple cycle (nonnegative capacities, decomposing backtracks/repeated vertices). At any threshold arm v,T, summed raw load from the at most deg_T(v) actual incident edges is <=delta deg_T(v), since original edge packing load <=c_e. Extraction reduces load. Thus

    Pi_aux,<=2h >= Pi_G,<=h.

Conversely an auxiliary negative closed cycle alternates original vertices and threshold subpath nodes. Replace each traversal v,u_T,w by the unique actual path segment from v to w in T, whose sign product is tau_T(v)tau_T(w). Concatenation is negative, and extraction gives a negative original simple cycle of length at most K times the number of auxiliary nodes traversed. For an original edge e in T, every projected traversal of e has one chosen endpoint on each side of e inside T. Charge it to its arm on the side with LESS degree volume in T; the two sides' degree volumes sum to 2k, so min<=k. Total charged packed weight <=k delta<=K delta by the arm capacity constraints. Sum over threshold subpaths containing e (increments total exactly c_e). Projected total load on e is <=K c_e. Scale all packed weights by 1/K, then extract. It follows

    Pi_aux,<=l / K <= Pi_G,<=floor(K*l/2),
    Pi_G <= Pi_aux <= K Pi_G  (unrestricted lengths).

These comparisons are exact on the actual variable-capacity graph, no artificial original cycle edges and no independence assumptions. A sufficiently large signed gap on a genuine induced positive-capacity auxiliary subgraph would give original F_* lower via the same R70 coarea/ratio comparison, or use an explicit auxiliary cycle packing. Actual needed overlap sign frustration remains open.

A further limitation from R103 is worth recording: if an auxiliary packed cycle uses at most four distinct unordered ratio types, its projection uses at most eight distinct original short VALUES, and extraction preserves this property. For lengths h=(log N)^{o(1)}, R103's actual negative-cycle count bound N^{7xi+o}=o(A/log^B N) for all B applies. The above constant-loss lifting/projection then proves that these compressed auxiliary overlap cycles cannot carry inverse-log packing either. In particular four-edge auxiliary conflicts formed by two monochromatic paths sharing endpoints are finite local witnesses at best, insufficient for the quantitative target in this regime. Genuine mass needs more varied arithmetic ratio-path interactions.

## 4. Exact finite audit

Independently enumerated 351 fixed even N=100..800, genuine squarefree odd target-unit reflected rows, and all eligible divisor anchors >sqrt(N) (broader small fixture, not original angular or rough flags). 42,372 coherent actual edges; assigned deterministic positive integer edge weights 1..5. Verified for all ratio layers ordered affine map uniqueness, coprime ratios, each directed component a path, and exact b^k|t_start and a^k|t_end with nonzero t. 38,418 path components, 3,121 with >=2 edges, maximum path length six. Example broad-chart N=602, ratio (a,b)=(1,3), path anchors 515,29,191,137,155,149,151; all six actual edge equations hold. This is not an occurrence on the original angular carrier.

Decomposed all variable weights into 40,694 threshold subpaths and checked exact weight reconstruction for every original edge, total star capacity 2A. On 28,080 deterministic spin assignments checked every local F_T<=D_T<=k F_T and global inequality, no violations. Numerical examples are finite algebra tests only. The proof of path bound on the original angle rests on direct divisibility and exponent comparisons, not these fixtures.

The prior R55 certified original-angle nine-cycle uses distinct prime short labels and thus nine distinct unordered ratio layers (one selected actual edge in each); its threshold-star reduction with equal positive capacities is simply its subdivided alternating auxiliary cycle of length 18, with the exact same negative sign. This confirms consistency with the known physical witness, not any new uniform positivity.

## 5. Scope

No initial negative mass or positive signed gap on the original or auxiliary actual graph has been proved. New structure excludes exact Cayley shifts, reduces the genuine weighted packing question to bounded arithmetic ratio-path overlaps, and excludes compressed ratio support in short-cycle mass. No selected/unconditional ledger gain or proof of Goldbach.

## 6. Stronger original-angle local-rainbow pruning (late refinement)

For a fixed ratio pair (a,b), any k-edge directed path has b^k|t(P_start)=(a+b)P_start−N by section 1. Since gcd(a+b,b^k)=1, the start anchor lies in a UNIQUE residue class modulo b^k. It specifies the entire affine path. The analogous reverse bound uses modulus a^k. Original anchor interval length O(N^.89) therefore gives at most

    1 + O(N^.89 / max(a,b)^k)

ordered k-edge paths for this pair (using the smaller of forward and reverse counts). In particular for k=2, both short labels ≥N^(.11−o(1)), so there are <=1+N^(.67+o(1)) such paths per ratio. There are at most N^(2xi) ordered short pairs; hence the entire actual number of length-two same-ratio nonbacktracking paths is <=N^(.67+2xi+o(1)). Each ratio-layer path component of k>=2 edges contains k−1 consecutive length-two paths, and k<=2(k−1). Thus the number of all edges in nonsingleton ratio path components is at most twice this bound. Multiplying by the uniform original coherent edge weight N^{o(1)}, their total capacity is

    O(N^(.67+2xi+o(1))) = o(A (log N)^(-B))

for EVERY fixed B, since xi<1/7 gives .67+2xi<.956<1.

Delete precisely those edges: the remaining actual graph is locally rainbow by ratio, meaning at every vertex no two incident edges have the same unordered modular ratio type. Any preexisting inverse-log actual negative packing loses at most the deleted capacity by the usual failed-edge charge, and the same is true of minimum frustration (deletion changes it by at most deleted weight). This is a stronger arithmetic conclusion than bounded layer length: almost all original weighted carrier consists of singleton ratio path components. It also shows the incidence-star reduction of section 3 merely subdivides nearly all original edges after this quantitative pruning; do not imply it solves the mixed-ratio problem. The arithmetic signs among DIFFERENT ratios remain the genuinely unresolved constraint. This count rests on the original .11 short lower and .89 long upper exponents, not the broader >sqrt N core graph.
