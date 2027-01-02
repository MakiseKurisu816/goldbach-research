# R118 FINAL — Actual squareclass parity-rank packing, full-capacity refined obstruction, and cross-colour bridge

January 2, 2027. Main c598a8a35fb085fe79b49bd01bdfd8e6299f6d52. Continue R115 on the ORIGINAL R54 angular graph with target-unit squarefree z-rough rows aP+bQ=N, fixed .14<xi<1/7, z=exp(sqrt(log N)), shorts <=N^xi and long anchors <=N^{.89+o(1)}. Actual coherent capacity A=sum_e c_e>>N, max c_e=N^{o(1)}, original edge sign sigma_e=-mu(a)mu(b). R115 gives near-full relative-degree kernel, genuine local row capacity and low-gcd path bounds, and uniform positive determinant-nonzero cycle packing. This round strengthens the positive packing to actual prime-squareclass vectors outside ANY stretched-exponentially large-rank subspace. It also proves exactly why even this extreme diversity does not force true Liouville parity, using the genuine full-capacity principal refinement. No fixed-N true negative-cycle lower, reserve change, or 1+1 proof.

## 1. Actual prime parity squareclass, not formal rational slope

Let F be the finite F2 vector space with coordinates the primes dividing any actual short label on the graph. For a positive integer t composed of these primes write [t] for its vector of prime valuations mod 2, i.e. the vector of its squarefree kernel. For an actual oriented path of k edges with labels (a_i,b_i), put U=product a_i, V=product b_i, and c(path)=[UV]. Orientation reversal leaves each edge's parity vector unchanged. Addition of vectors corresponds to product of integers. The real path sign is

    sigma(path)=(-1)^k lambda(UV)=(-1)^(k+|c(path)|),

where |c| counts nonzero prime coordinates. For a closed cycle C of h edges write w(C)=[A_C B_C]. Its actual sign is (-1)^(h+|w(C)|). A nonzero w(C) guarantees determinant D_C=A_C-(-1)^h B_C!=0: for h even D=0 would give A_C=B_C, hence AB a square; for h odd D>0 always. The converse is false (even a distinct ratio may differ by a rational square). Also a nonzero vector does not guarantee odd weight or negative cycle.

Use R115 relative-degree peeling with a fixed epsilon>0: remove vertices Q of current weighted degree <N^{1-epsilon}/Q. Total lost B<=N^{1-epsilon}sum 1/Q=N^{1-epsilon+o(1)}; A_K=A-B. Retained K has degree D_Q>=N^{1-epsilon}/Q. R115 local row aggregate <=N^{o(1)} and short-field divisibility bound yield, uniformly from every start in K and for each fixed k, a good path event (pairwise gcd of all short labels on distinct edges <=N^delta, same-edge gcd=1) with probability

    >=1-O(k^2)N^{-min(delta,.11)+epsilon+o(1)},  delta>epsilon.

R115 already proved any prescribed actual ordered short tuple of k steps from one start has probability <=N^{-k(.11-epsilon)+o(1)}. These two estimates use no sign distribution or probabilistic model of the labels.

## 2. Squareclass atom bound after removing rational-square ambiguity

For a good path put UV=d t^2 with canonical squarefree d and integer t>=1. Each short label is squarefree. If a prime occurs in m of the total 2k short slots, its exponent in t is floor(m/2)<=binom(m,2). Therefore, prime by prime,

    t <= product_{pairs of distinct short slots} gcd(label_i,label_j)
      <= N^{binom(2k,2) delta}.

Same-edge pair is already coprime, so one could subtract k from the exponent count; keep the simpler weaker bound. For fixed d, choose t from this range, then UV=d t^2 fixed. Both products and total product are <=N^{2k xi}=N^{O(1)} for fixed k, so the number of factorizations of UV into the ordered 2k positive integer slots is N^{o(1)} by repeated divisor bounds. A given ordered tuple and start determine every path vertex by the affine recurrence. Thus, for every true squareclass c and every starting anchor u,

    Pr_u(path good, c(path)=c)
      <= N^{-k(.11-epsilon)+binom(2k,2)delta+o(1)} =: R_k.   (1)

This is stronger than R115 reduced rational slope atom bound in the sense of quotienting out all rational squares: different reduced slopes may collapse to one c, and their full aggregate is still bounded. No sign parity is inferred from (1).

## 3. Uniform avoidance of arbitrary high-rank affine classes

Fix ANY linear subspace H of F with dimension r. There exists a set of r prime coordinates such that projection to those coordinates is injective on H, by selecting an invertible pivot minor of a basis matrix. The projection remains injective on any affine coset c+H. Every actual length-k path squareclass has Hamming weight <=2k xi sqrt(log N), because its product is <=N^{2k xi} and each included prime is >z=exp(sqrt(log N)). Hence for any coset c+H, the number of its vectors which can be actual length-k path squareclasses is at most

    M_H <= sum_{j<=floor(2k xi sqrt(log N))} binom(r,j).       (2)

The key is to count the SECOND PATH class in an affine coset, not the pair's class in H. Using the pair's 4k labels would unnecessarily halve the rank exponent.

Start at any retained u. Draw actual endpoint v from its true length-k distribution p_u(v). Then draw two independent paths conditional on that same endpoint. Let m(v,c)=Pr_u(endpoint=v, good, squareclass=c). Each m(v,c)<=R_k by (1); sum_c m(v,c)<=p_u(v). The probability both paths are good and their parity difference w=c_1+c_2 belongs to H is exactly

    sum_{v:p_u(v)>0} (1/p_u(v)) sum_c m(v,c) sum_{c' in c+H} m(v,c').

The inner sum over c' is <=M_H R_k. Hence each v contributes <=M_H R_k, and the whole expression is at most

    |V(K)| M_H R_k <= N^{.89+o(1)} M_H R_k.                  (3)

Bad-path mass is <=twice the ordinary one-path bound because both marginals are the genuine path law. This is uniform from EVERY retained start; no independent-endpoint collision loss.

Choose k=9, epsilon=.00001, delta=.00005. Then the exponent in N^{.89} R_k is

    -beta = .89 - 9(.11-.00001) + 153(.00005)
          = -0.09226.

For r<=exp(.03 sqrt(log N)), (2) gives M_H<=N^{(18/7)*.03+o(1)}=N^{.077142857...+o(1)} (use the worst xi<1/7). Thus (3) <=N^{-.015117142...+o(1)}. The bad two-path mass is <=N^{-.00004+o(1)}. We have proved

    Pr_u(c(path1)+c(path2) notin H)
        >= 1-N^{-.00004+o(1)},                             (4)

uniformly in every H of rank <=exp(.03 sqrt(log N)) and each start on K. This is actual parity-vector diversity, even after quotienting out any prescribed enormous linear space of prime parity relations. It is not a lower bound on evaluation by the true all-primes-minus functional.

Parameter extension: for any fixed c<.385, take a sufficiently large but FIXED k so that (k*.11-.89)/(2k/7)>c, then choose sufficiently small fixed 0<epsilon<delta. Equations (1)-(3) imply the same type of conclusion, with a positive polynomial small-loss exponent depending on c, for any H of rank <=exp(c sqrt(log N)). Cycle length bound becomes 2k. No limit k varying freely with N is needed. The explicit k=9 theorem is the bounded 18-edge case.

## 4. Actual capacity packing outside subspaces, and independent edge-disjoint cycles

Now draw the starting u from the stationary law on K, the endpoint v and matched paths as above. Their concatenation (the second path reversed) is a genuine original closed walk, with squareclass parity vector w=c_1+c_2. On event (4), w notin H. Decompose the walk into simple cycles and backtracks, using its traversals. Backtracks contribute zero squareclass vector; simple cycles sum to w. Since H is linear, at least one simple cycle has w(C) notin H. Deterministically extract such a cycle. Its determinant is nonzero as H contains 0 and nonzero squareclass implies nonzero determinant. Modulo N its cyclic signed rational multiplier must be 1 (actual rows), so lengths h<=7 are impossible for D!=0 by the short ceiling, 2N^{7xi}=o(N). Thus extracted native cycles have 8<=h<=18.

Each path marginal is precisely stationary real nonlazy walk. Its expected undirected edge traversals are k c_e/A_K; the pair total is 2k c_e/A_K. Extraction cannot increase uses. Assign each extracted cycle its sampling probability times A_K/(2k), summing identical cycles. This is a feasible capacity packing in K and in the original graph. Combining (4) and the peeling cost,

    Pi_{w(C) notin H, 8<=h<=18}(G)
       >= (A_K/18)(1-N^{-.00004+o(1)})
       >= (A/18)(1-N^{-.00001+o(1)}).                       (5)

This strictly strengthens R115 determinant-nonzero cycle mass: nonzero squareclass follows even for H={0}; all squares as well as many other relations are ruled out. The rank of the span of actual cycle prime parity vectors of length 8..18 is therefore greater than floor(exp(.03 sqrt(log N))), since otherwise take H equal to its span and contradict (5).

Moreover there exist floor(exp(.03 sqrt(log N))) actual simple cycles that are BOTH edge-disjoint and have linearly independent w(C). Inductively take H to be the span of previously selected vectors. The packed cycles in (5) intersecting any previously selected edge have total weight <=sum_{used e} c_e, by assigning each such cycle to one used edge it traverses and applying the packing capacities. At each stage with at most floor(exp(.03 sqrt(log N))) cycles already selected, this is at most 18 exp(.03 sqrt(log N)) max c_e=N^{o(1)}=o(A). Consequently one can select a cycle outside H and avoiding all used edges. Repeat. Independence uses nonmembership in the previous span, and does not require independence of any prime signs.

The R103/R106 compressed cycle counting bounds extended in R115 also apply here, because every extracted cycle has D!=0. Thus for fixed epsilon0>0 one may remove the low-incidence-radical families R/max(G,E)<=N^{1-epsilon0} and compressed short-value families at o(A) cost, retaining (1-o(1))A/18 mass outside H. These are actual high-complexity native cycles, not conditional formal templates.

## 5. What rank implies for other sign probes, and what it does not imply

For an auxiliary fully multiplicative sign assignment chi specified by arbitrary independent signs chi(p) on the active primes, define alternate edge signs -chi(ab) on the SAME genuine weighted arithmetic graph. This is a family of probes; chi=lambda is only one member and has every prime sign -1, not a random assignment. Any cycle is balanced under chi only if chi(w(C))=(-1)^h.

For the edge-disjoint independent vectors in Section 4, these are independent affine linear constraints on chi in the dual of F. Hence the fraction of sign assignments for which ALL original cycles are balanced is at most

    2^{-floor(exp(.03 sqrt(log N)))}.

This counts actual graph-compatible complete multiplicative sign assignments. It cannot exclude the one specific assignment lambda: an even-weight hyperplane can have very large rank.

A quantitative probe version follows from (1)-(3) with H={0}, or with a translate of H (fix any difference w). Let nu_good(w) be the stationary endpoint-matched pair squareclass mass, retaining both good paths; total mass m>=1-N^{-.00004+o(1)}. For a fixed difference w, for each first class c there is exactly one matching c'=c+w, hence the same calculation as (3) with M_H=1 gives sup_w nu_good(w)<=N^{-.09226+o(1)}. Over uniform chi on the dual, the Fourier statistic

    T(chi)=sum_w nu_good(w) chi(w)

has expectation nu_good(0) and centered second moment sum_{w!=0}nu_good(w)^2<=N^{-.09226+o(1)}, by exact orthogonality of finite F2 characters. For example outside a fraction N^{-.05226+o(1)} of assignments, |T(chi)|<=N^{-.02+o(1)} by Markov/Chebyshev. The probability of chi(w)=-1 on actual good matched pairs is (m-T(chi))/2. Their concatenations have EVEN length; hence this is precisely negative closed-walk mass under the auxiliary signs. Extraction and the same stationary load argument give a negative-cycle packing >=(A/36)(1-o(1)) for these overwhelmingly many auxiliary assignments, length<=18. No stochastic assumption on actual rows or true lambda is used in this family average. No conclusion is drawn about the fixed lambda member, and this is NOT an actual negative-cycle mass theorem for the user's target graph.

Moreover every equal-length matched pair obeys UV'==U'V mod N with all products units. Therefore UVU'V'==(U'V)^2 mod N. Its squareclass character is trivial under every quadratic character modulo the actual target N. Thus a family of probes restricted to target quadratic characters cannot detect these even-walk differences at all. The actual cycle parity subspace can have enormous rank inside that target-quadratic kernel. Rank does not imply target character mixing or Liouville mixing.

## 6. Actual native obstruction: principal two-colour refinement

Apply exactly Sections 1-4 to the genuine R97 principal-character refinement, which splits each original anchor Q into at most two states (Q,epsilon) with epsilon=mu(a) on the incidence's actual short label. Every original edge appears exactly once, with original capacity and labels, and total capacity is still A>>N. Relative degree peeling uses the underlying anchor Q, at most doubling the harmonic sum. The local row bound and per-edge capacity persist, path count for a fixed ordered tuple and split start is still unique, and the vertex count is at most 2N^{.89+o(1)}, so all exponents and positive rank packing (5) persist.

But along any actual refined path a_i P_{i-1}+b_i P_i=N, its interior split vertex forces

    mu(b_i)=mu(a_{i+1}).

Thus the exact REAL Liouville sign of its squareclass telescopes:

    lambda(UV)=product_i mu(a_i)mu(b_i)
              = epsilon_start epsilon_end.                (6)

This is purely arithmetic/structural on the genuine refined graph, not a fabricated random sign model. Every pair of equal-length paths between the same refined endpoints consequently has lambda(c_1+c_2)=+1, and the exact original edge sign products agree. The refined graph therefore has IDENTICALLY ZERO equal-length signed conditional bridge mismatch, despite exhibiting the SAME positive determinant-nonzero and nonzero-squareclass cycle mass, the same enormous prime-squareclass rank, and avoidance of every subspace of rank exp(.03 sqrt(log N)). In fact any refined closed walk has lambda(w)=+1, so these enormously many independent vectors all lie inside the true Liouville-even hyperplane.

The sign of an odd refined cycle is still negative (after all-negative gauge). No odd cycle or odd/even bridge lower follows from this statement; the extracted nonzero vectors may come from even cycles or pairs of odd cycles. This is a concrete, capacity-preserving actual native obstruction to treating high arithmetic parity-vector diversity as a sign-variance theorem. It is NOT an obstruction/counterexample to the original graph itself, because splitting changes the set of allowed turns. In the original graph, the exact location of the missing sign is a mismatch between mu(b_i) and mu(a_{i+1}) at an interior anchor, and/or different endpoint incidence colours. A proof needs parity mixing of these genuine incidences, not just entropy of their prime-coordinate vectors.

## 7. Separate exact sufficient target: equal-length cross-colour overlap

On that principal-refined graph let Ptilde be its actual unsigned nonlazy walk, pi tilde stationary. For fixed k>=1, define subprobability masses

    M_+(u,w) = pi tilde(u,+) * Ptilde^k((u,+),w),
    M_-(u,w) = pi tilde(u,-) * Ptilde^k((u,-),w),

where w is a refined endpoint and any missing state contributes zero. Put

    J_col(k) = sum_{u,w} min(M_+(u,w),M_-(u,w)).             (7)

This differs from R97's J_L odd/even-length target. Couple the two length-k path laws on their common (u,w) submeasure of mass J_col: for each (u,w), draw conditional paths from (u,+) and (u,-). Their projected original starts are the same u and projected endpoints the same underlying anchor of w. The length is equal, the starting short sign is opposite, and the endpoint colour agrees. Equation (6) shows their actual sign products are opposite. Concatenating gives a genuine negative closed walk in the original graph, hence an extractable negative simple cycle of length <=2k.

Each path marginal in the subprobability coupling is dominated by its original stationary path law on the corresponding starting colour. The two colour classes are disjoint at the START, so the SUM of both path marginals is dominated by the full refined stationary path law, not twice that law. Thus expected aggregate undirected edge traversals are <=k c_e/A. Every refined edge corresponds to its unique original edge, and projection/extraction cannot increase loads. Scaling by A/k gives the exact sufficient inequality

    Pi_neg, length<=2k (G) >= (A/k) J_col(k).                (8)

No positivity of J_col is asserted. Reversibility makes (7) equivalent to overlap at the SAME refined start of endpoint laws reaching opposite-colour copies of one underlying anchor. Equivalently J_col is half of one minus the sum over u of the L1 distance between its two weighted refined endpoint laws. It is zero if the two copies are in different connected components or opposite even-walk classes. This focuses the remaining sign difficulty on genuine cross-colour endpoint mixing or, alternatively, R97 odd/even mixing. Massive squareclass diversity WITHIN each fixed-colour endpoint pair, established in Sections 1-6, does not force this cross-colour overlap.

## 8. Final status

The positive determinant-nonzero packing is now strengthened to positive actual uniform mass outside any stretched-exponential-rank prime parity subspace, with many independent edge-disjoint genuine cycles. The true Liouville all-primes-minus functional remains uncontrolled. The genuine full-capacity principal refinement proves that even very high squareclass entropy cannot itself provide same-length signed mismatch. Equation (8) is a narrower exact sufficient parity target. No true negative-cycle lower bound, no unconditional reserve gain, no strong Goldbach proof.

## 9. Independent exact finite audits and concrete arithmetic distinction

(i) Enumerated every subspace of F2^d for 1<=d<=6, a total of 3,289, and all their 29,210 affine cosets. Gaussian-elimination pivot sets were checked for injectivity on every coset; all 193,992 projected-vector checks and 201,193 low-weight bounds of the form (2) passed exactly. This verifies the affine-coset combinatorial mechanism independently of the asymptotic estimates.

(ii) Built actual BROADER finite squarefree odd target-unit graphs with all divisor anchors >sqrt(N), not the native angular/rough chart, for N=218,226,256,268,274. Assigned each actual coherent edge integer capacity 1..3 and enumerated all length-4 paths from every start. Using the lcm of true degrees for exact common path-probability denominators, grouped paths by genuine endpoint and enumerated all exact rational stationary endpoint-matched pairs. Across 343,908 ordered path pairs, 15,568 had nonzero squareclass difference. Of those, 3,520 had true opposite sign and 12,048 had the SAME sign. The per-target counts (nonzero squareclass, true sign mismatch) were (448,0), (3024,3024), (8848,0), (2720,0), (528,496). Checked exact atom inequality for every occurring pair difference at every start (546 checks). Tested three linear spaces H={0}, span([3]), span([3],[5]) by extracting outside-H simple cycles on each qualifying pair, weighting by A/8 times genuine pair probability. All 46,704 extractions and 1,116 exact rational edge capacity inequalities passed. The finite work is an audit of the coupling and extraction algebra, not an asymptotic native lower bound.

(iii) Explicit same-length true arithmetic even-parity difference, N=256 (broader chart). Two length-2 paths from anchor 17 to 19:
* 17 -> 23 with (a,b)=(11,3), then 23 -> 19 with (7,5). Check 11*17+3*23=256, 7*23+5*19=256.
* 17 -> 41 with (3,5), then 41 -> 19 with (3,7). Check 3*17+5*41=256, 3*41+7*19=256.

All full rows squarefree, odd, target units. Product of the first path's short labels is 11*3*7*5 and second is 3*5*3*7; their product has squareclass 3*11, a NONZERO actual prime-coordinate difference with even Hamming weight. The two true signs agree; the even concatenation is POSITIVE. Thus even nonzero squareclass difference on actual endpoints need not be true sign mismatch.

(iv) Explicit opposite-parity difference, N=226 (broader chart). Two length-2 paths from anchor 17 to 31:
* 17 -> 39 with (11,1), then 39 -> 31 with (5,1). Check 11*17+39=226, 5*39+31=226.
* 17 -> 19 with (1,11), then 19 -> 31 with (7,3). Check 17+11*19=226, 7*19+3*31=226.

All full rows squarefree, odd, target units; pair squareclass 3*5*7 has odd Hamming weight, so actual signs differ. The native principal-refined obstruction in Section 6 is stronger than either finite example because it retains the full genuine native capacity and holds uniformly.

No public publication by this agent.
