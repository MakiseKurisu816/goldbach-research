# Full-row tiny-factor pruning and an exact signed macro-core quotient

GPT and ZL, January 1, 2027. R59. Builds on the physical giant–giant box, R54–R56 signed graphs, and the exact star reduction. This is an unconditional structural criterion on this actual weighted support, not a lower bound for packing density, a signed moment improvement, or a proof of Goldbach.

## 1. The full tiny part, not just short labels, is subpower outside negligible actual capacity

For fixed even N let L=log N and l=log L, z=exp(sqrt L). Retain exactly the original central smooth nonnegative weights W,v1,v2, squarefree z-rough target units n=jr, m=ks, n+m=N, and genuine short/long angular support (.86,.89) for long r,s. All weights are bounded by a constant depending only on the original fixed functions. The total actual unsigned weight A is asymptotic to c S(N)N for c>0; S(N) is the Goldbach singular series, bounded below uniformly for even N.

Set y=N^(l^(-4)), which eventually exceeds z. For any positive integer x≤N put x_T=product of primes p≤y dividing x. On the physical squarefree integers this is exactly the tiny part of x; x_M=x/x_T is coprime to x_T. Let s=1/log y. Expanding a product of positive terms and using floor(N/d)≤N/d gives

 sum_{x≤N} x_T^s
 = sum_{x≤N} product_{p≤y, p|x} [1+(p^s−1)]
 ≤ N product_{p≤y} (1+(p^s−1)/p)
 ≪ N.

Indeed p^s−1≤e s log p for p≤y and the standard elementary prime harmonic estimate sum_{p≤y} log p/p≪log y bounds the last product. No distribution assumption on rough paired integers enters this unweighted estimate. Markov therefore gives

 # {x≤N: x_T>N^(l^(-2))} ≪ N exp(−l²),

because N^(s/l²)=exp(l²). This estimate alone does not imply a statement for divisor-weighted rows.

For each possible full pair n,m, its original total occurrence weight is bounded by C τ(n)τ(m), as there is one complementary long factor for each short divisor on each side. The sum of its squared upper weights over n∈[1,N−1] is

 ≪ sum τ(n)^2 τ(N−n)^2 ≤ (sum τ(n)^4 sum τ(N−n)^4)^(1/2) ≪ N L^15.

For completeness τ(x)^4≤d_16(x): primewise (a+1)^4≤binomial(a+15,15). An injection maps any four exponents in [0,a] to the sixteen counts of threshold indices k=1,...,a having each of the sixteen possible subsets of the four exponents ≥k; the exponents are recovered from those counts. Summing d_16(x) over x≤N is at most N(1+log N)^15 by iterating harmonic sums over fifteen factors. Thus ordinary Cauchy–Schwarz establishes that the actual original edge weight with n_T>N^(l^(-2)) or m_T>N^(l^(-2)) is

 ≪ N L^(15/2) exp(−l²/2)=o(N)=o(A).

This uses only an upper bound after dropping original flags; the retained rows are precisely actual rows meeting all flags plus the full-pair tiny cutoff. Removing all bad ordered occurrences (or aggregated capacities) is legitimate. Every fractional packing of negative simple cycles can be thinned by o(A) mass to stay in the retained graph, since each removed cycle uses at least one bad edge and its weight is charged against that edge capacity. If an orientation-merged edge has both good and bad occurrence capacities, first choose a supporting ordered occurrence in proportion to its contribution; the same bad-capacity charge gives the statement, with no loss from this randomized splitting other than removed bad capacity. In fact goodness below will be identical for the two orientations of a fixed full pair.

All tiny parts of j,k,r,s now also satisfy the same bound, because they divide n_T or m_T. Their macro components are the ones obtained by removing all primes ≤y, and the actual angular change after removal is at most l^(-2). In particular for long r,s their macro cores

 P=r_M, Q=s_M

satisfy P,Q≥N^(.86−l^(-2)) and hence PQ>N for sufficiently large N. Each is a squarefree target unit; on any actual edge gcd(P,Q)=1 because gcd(n,m)=gcd(n,N)=1. For comparison the R56 macro-rank argument with the slightly different cutoff y=N^(l^(-4)) gives a marked factor upper O(sqrt L*l^4), hence short macro rank ≤10 log l outside o(A) capacity (4−10log2<0). The R56 total short-rank concentration also still applies with exactly the same proof, and no rank claim on full n is needed here.

## 2. Unique full pair per macro-core edge and coherent sign

For any ordered pair P,Q of macro cores supporting an actual edge in the retained graph, the full pair (n,m) obeys

 n=P a, m=Q b, P a+Q b=N, a,b≥1.

Since gcd(P,Q)=1 and PQ>N, there is at most one such positive integer pair (a,b): if two solutions exist, Q divides a−a', but |a−a'|<N/P<Q. Thus uniqueness is exact, independent of occurrence weights and of small factors. Interchanging P,Q simply exchanges n,m. P≠Q on any edge, as gcd(P,Q)=1 and both exceed 1.

The original signed graph has edge sign σ_rs=−μ(j)μ(k). Multiply each long-vertex spin by g(r)=μ(r_T) (a sign because r sf). With r=P r_T, s=Q s_T and the unique full pair, squarefreeness gives the new edge sign

 σ'_rs = g(r) σ_rs g(s) = −μ(n)μ(m) μ(P)μ(Q).

This holds for every actual occurrence between the given cores, including both ordered orientations. Thus parallel edges after quotienting long vertices by P=r_M have an identical signed value. Equivalently an additional macro vertex gauge μ(P) puts the sign in the form −μ(n)μ(m); this does NOT determine that unknown full sign.

Define the signed macro-core quotient graph with vertices P, nonzero edge capacities

 w_PQ=sum_{r_M=P, s_M=Q} w_rs,

where the sum is over original unordered edges and w_rs is their actual orientation-summed capacity after pruning. It has no self-loops, and its edge sign is as displayed above. This is a true finite arithmetic quotient of the actual weighted graph, not a random arithmetic model. The total capacities in both graphs are identical.

## 3. One-way exact packing and spectral comparison

A negative simple cycle in the retained original graph projects to a negative signed closed walk in the quotient, since signs after gauge have exactly the displayed quotient value and the product of vertex gauges around a cycle is +1. A signed closed walk decomposes into simple cycles and backtracks by splitting at repeated vertices. Each backtrack has positive sign, so a negative walk contains a negative simple cycle. Select one such negative simple quotient cycle, decreasing edge loads (including multiplicities). Given any feasible fractional packing, this maps its cycles to a quotient packing of the SAME total mass; loads on each quotient edge are at most the sum of the original loads on edges projecting there, bounded by w_PQ. Therefore

 P_orig,retained ≤ P_macro.

Including removed capacity costs o(A), so for the original physical graph P_orig≤P_macro+o(A). Conversely no lifting without a genuine shared tiny-divisor condition is asserted.

For minimum failed edge weight, any macro-constant spin assignment on the gauged original graph has EXACTLY the same failed weight as the corresponding quotient spin assignment. Hence minFail_orig,retained≤minFail_macro. If D_r is the degree in the retained original graph, D_P=sum_{r_M=P}D_r is the quotient degree (both count each edge twice in the total degree sum). The subspace of real macro-constant functions is an isometric copy of quotient functions in the degree-weighted Hilbert norm, and restricting the original signed adjacency quadratic form to that subspace gives exactly the quotient signed adjacency form. Gauging preserves normalized signed adjacency spectrum. Rayleigh maximization over the full original space is at least maximization over this subspace. Thus with the same notation T for the normalized signed adjacency in each graph,

 λ_max(T_orig,retained)≥λ_max(T_macro),
 1−λ_max(T_orig,retained)≤1−λ_max(T_macro).

The direction matters: a quotient spectral gap does not prove any lower bound on the original gap, while a vanishing quotient gap implies the retained original gap also vanishes. No conclusion about spectral stability after removing o(A) total weight is asserted; local degrees can be small.

## 4. Physical lifting criterion with edge-dependent tiny-divisor overlap

One can preserve ordered orientation types as parallel quotient edges, all with the same sign. For a quotient edge type e=(P,Q) carrying a particular ordered full pair (n,m), tiny variants t|n_T, u|m_T have r=P t, s=Q u. The original exact flags are automatic for these divisors, provided r,s obey original angular support. For fixed full n,m, edge positivity/weight factors exactly across arms, so define nonnegative normalized endpoint distributions p_{e,P}(t), p_{e,Q}(u) proportional to the appropriate one-arm weights v1(log_N(Pt)), v2(log_N(Qu)), on all compatible tiny divisors, zero elsewhere. Write c_e for the total capacity of that orientation type. Actual original orientation edge capacities are then precisely c_e p_{e,P}(t) p_{e,Q}(u). Distinct types with the same unordered endpoint cores may be kept separate in capacity accounting. When a quotient packing uses an aggregated edge, its traversal may choose its orientation type proportionally to c_e, so the resulting total expected load on each type is bounded by c_e. This is a deterministic convex combination of choices and not a claim about arithmetic randomness.

Take a negative simple quotient cycle C with specified orientation types on all edges, and let e_v^-,e_v^+ be the two types incident to a core P_v on C. Define the actual overlap probability mass

 κ_v = sum_t min(p_{e_v^-,P_v}(t),p_{e_v^+,P_v}(t))
     = 1 − TV(p_{e_v^-,P_v}, p_{e_v^+,P_v}).

If some κ_v=0 the formula below yields zero lift. Otherwise draw independent variants t_v at each core with probability mass proportional to the displayed minimum. Each resulting list of long vertices is distinct because the quotient cores of a simple cycle are distinct. Edges are genuine original occurrences with exactly the quotient signs after gauge; thus each resulting cycle is negative. If the macro cycle has fractional packing weight x, assign its lift distribution total weight x θ_C with

 θ_C = min_{vw∈C} κ_v κ_w.

For each orientation edge e=vw, the resulting weight on variant pair t,u is at most x θ_C/(κ_vκ_w) p_{e,v}(t)p_{e,w}(u)≤x p_{e,v}(t)p_{e,w}(u). Summing over all quotient cycles in a feasible packing bounds the load at every physical orientation edge by c_e p_{e,v}(t)p_{e,w}(u), its actual capacity. Merging orientations preserves feasibility. Hence

 P_orig,retained ≥ sum_C x_C θ_C

for any feasible typed quotient packing. In particular a macroscopic quotient packing with uniform κ_v≥κ>0 throughout its cycles lifts at least a κ² fraction to a physical macroscopic packing. More generally θ_C≥max(0,1−sum_{v∈C}(1−κ_v)), using (1−a)(1−b)≥1−a−b.

These overlap probabilities are actual normalized one-arm weights on tiny divisors of two full numbers sharing the same macro core. They are not arbitrary new choices and can be small. This is a sufficient lifting criterion, not an estimate of the overlaps. The original full sign remains open: no macroscopic quotient packing or bounded-overlap condition has been established.

## 5. Scope

The sole new unconditional conclusions are full-row tiny pruning with o(A) physical cost; an exact signed macro quotient with unique full pair for each actual macro edge; exact one-way packing, minimum-energy and spectral comparisons; and the edge-dependent overlap lift criterion. The tiny signs have been gauged away from individual variants but not from actual full pairs. No independent parity, cycle density, or root ledger gain is claimed.

## 6. Uniform tiny-divisor overlap is exactly a bounded tiny-rank difference criterion on another o(A) pruning

Discard additionally any original ordered occurrence whose first or second one-arm function at its macro core is small: v1(log_N P)≤l^(-1) or v2(log_N Q)≤l^(-1). Since the fixed smooth functions have bounded derivative, every actual t|n_T changes log_N P by at most l^(-2); the corresponding true v_i(log_N(Pt)) is O(l^(-1)) on the discarded arm. On the enlarged angular support [N^.10,N^.15] for short labels, the positive native CRT two-form upper per fixed j,k is O(S(N)N/(jkL))+N^{o(1)}, with both rough harmonic sums O(sqrt L). Consequently the total unweighted number of true occurrences on these enlarged central ranges is O(S(N)N)+N^{.30+o(1)}=O(A); this follows by the same proof as R56 §1, dropping the angular weight but not the containing range. The discarded **weighted** capacity is therefore O(A/l)=o(A). Again remove any affected cycles by the capacity charge bound. The remaining ordered-type pruning depends only on its two cores, and thus not on tiny variants.

On any surviving ordered type e=(P,Q), with unique full pair (n,m), all divisors t|n_T and u|m_T really give positive weights and compatible original angular support: v_i at the macro-core angle is ≥l^(-1), while moving by log_N t or log_N u changes v_i by O(l^(-2)). Since n,m are sf rough target units, every such divisor choice gives exactly one physical complementary short label, preserving all arithmetic flags. The old central radial flag is fixed by the full pair. Uniformly, each endpoint distribution is within relative 1+O(1/l) of uniform on the entire divisor set of the corresponding full tiny part. If two incident types at P have relevant full integers n and n' (on whichever ordered sides P occurs), write T=n_T, T'=n'_T, G=gcd(T,T'). They are squarefree. The two divisor sets intersect in exactly the divisors of G. Therefore

 κ_P = (1+O(1/l)) * τ(G)/max(τ(T),τ(T'))
     = (1+O(1/l)) * 2^(−max(Ω(T/G),Ω(T'/G))).

Indeed each summand of the minimum of the two normalized endpoint weights differs by relative 1+O(1/l) from min(1/τ(T),1/τ(T')) on the common divisor set, and vanishes otherwise. Thus on this further retained support the genuine overlap lift criterion takes a purely arithmetic form: a positive macroscopic quotient packing whose cycles have uniformly bounded max(Ω(T/G),Ω(T'/G)) at all core changes lifts a fixed positive fraction to the original physical packing. Conversely the displayed overlap may tend to zero where the symmetric difference of tiny prime sets becomes large. No distribution of this rank difference or packing is proved. Uniformly bounded difference is only a sufficient lifting condition, not a necessary condition for an original packing (an original packing can deliberately route through nonuniform overlapping subsets). This refinement identifies exactly what arithmetic control of the tiny factors could make the macro quotient useful.

## 7. Global macro cancellation on quotient cycles

The R56 transport barrier also persists on the quotient without requiring any compatible tiny variants. For a negative simple quotient cycle of h edges, choose its (unique) full reflected pairs in cyclic direction, and write a_i=n_i/P_i, b_i=m_i/P_{i+1}. Then a_i P_i+b_i P_{i+1}=N, all target units, with a_i,b_i squarefree and a_{i,M},b_{i,M} actual short macro parts of angular size ≤ξ for any fixed .14<ξ<1/7 and large N; their tiny parts are entire n_{i,T},m_{i,T}, bounded by N^(l^(-2)). Set J=product a_i, K=product b_i. Multiplying modulo N gives J≡(−1)^h K mod N, while the quotient cycle sign is (−1)^h λ(JK) because the core vertex gauges square away. Let G=gcd(J_M,K_M) be the **full product macro gcd**, not just the product of local incident gcds; it divides J,K and is a target unit. After exact cancellation, the sign is unchanged and J/G≡(−1)^h K/G mod N. Negativity forces max(J/G,K/G)≥N/2 (otherwise odd parity is impossible, and even parity forces equality and positive sign). Central support bounds the product of full reflected radial ratios and gives K0^(-h)≤J/K≤K0^h for fixed K0 as before; hence min(J/G,K/G)≥N/(2K0^h). Both disjoint residual macro products satisfy

 log(J_M/G)/L, log(K_M/G)/L ≥ 1−(log2+h log K0)/L−h/l².

They are coprime, so no prime shared across arbitrary different vertices of the two directions contributes its cancelled exponent to this transport (a leftover exponent may survive only on one side). For h=o(l²) each direction still requires one full angular unit of residual macro product and at least eight short-label macro contributions (since each ≤N^ξ). This is a stronger cancellation statement on potentially not physically liftable quotient cycles, not a weighted count of such cycles. Combined with §6 it isolates two independent arithmetic necessities for a useful short-cycle packing: enough globally noncancelling macro transport and enough local tiny-divisor overlap for lifting.
