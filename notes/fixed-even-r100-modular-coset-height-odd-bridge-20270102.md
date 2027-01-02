# R100 — Modular coset and height obstructions, with exact finite odd bridge in a broader actual core chart

January 2, 2027. Continue R97 on the genuine principal-character two-colour refinement. Retain all actual edge capacities and no invented reflected pairs. On each split vertex v=(P,mu(a)), an incidence e carries actual positive cofactor a_e and row n_e=P a_e, a target unit. Each reflected edge e connects two incidences with n_e+m_e=N. This note supplies a new arithmetic obstruction to odd/even overlap and concrete finite witnesses, not a positive uniform lower bound for the original angular graph, reserve gain, or proof of strong Goldbach.

## 1. Exact quotient obstruction (not restricted to quadratic characters)

Let G_N=(Z/NZ)^× and H any subgroup with −1 not in H; a divisor modulus d|N, d>2, may be used instead. The incidence row coset of e at v is g_{v,e}=P a_e H. An edge's two incidence cosets are antipodal: g_{w,e}=−g_{v,e}. If all actual cofactor ratios a_e/a_f at each split vertex belong to H, then g_{v,e} is constant per vertex. Colour the coset set G_N/H by any signs s(g) with s(−g)=−s(g) (possible because −1 is not in H, so antipodal pairs are disjoint). This bipartitions the entire refined graph. In particular J_L=0 and no odd cycles at any length. This uses actual ratios and applies separately to any genuine connected subcarrier. It does not require an odd real Dirichlet character: −1 may be a square in G_N, yet still be outside H.

Quantitative version: for each v let d_v be total incidence capacity and w_{v,g} the capacity in coset g; choose a modal g_v. Put D_H=sum_v(d_v−max_g w_{v,g}). Delete every edge where at least one endpoint incidence differs from its modal coset. The deleted weight B_H<=D_H (subtract twice-counted doubly nonmodal edges once). Remaining graph is bipartite by the preceding actual row-coset map. Thus weighted fractional packing of odd cycles <=B_H: every odd cycle must traverse a deleted edge, and charge each packed cycle to one such edge. Also for the nonlazy stationary transition of R97, define P_clean substochastic by deleting transitions of those edges with original denominators. Because the retained graph is bipartite, the endpoint matrices P_clean^L and P_clean^(L+1) have disjoint supports. The lost stationary path masses are at most L B_H/A_R and (L+1)B_H/A_R, by a union bound over traversals. Hence

    J_L <= min(1,(2L+1) B_H/A_R) <= min(1,(2L+1)D_H/A_R).

This is an arithmetic upper obstruction for the principal-refined odd packing and overlap, not an upper bound on all ORIGINAL signed negative cycles, since even negative cycles can disappear on refinement. Neither failure of the obstruction nor large D_H implies positivity. One may also colour antipodal cosets first, then choose each vertex's modal colour; the actual minority capacity can only improve on choosing a modal coset.

## 2. Short word and height cover

Within a component, form the exact alphabet R={a_e/a_f mod N : e,f incident at same split vertex}; inverse-closed and contains 1. Along a closed actual walk with h edges, list at each vertex the ratio of incoming to outgoing cofactors. Multiplying these h ratios gives (−1)^h mod N, because along an edge (P a)=−(Q b) mod N and all anchor factors cancel cyclically. Every odd closed walk of length h thus represents −1 as a word of h letters in R. If multiplicative word distance from 1 to −1 exceeds 2L+1 (infinite if outside generated subgroup), then J_L=0: a positive endpoint overlap would concatenate L and L+1 stationary bridges to an odd closed walk. Conversely J_L>0 iff an odd cycle of length <=2L+1 exists in the actual graph: one direction is extraction; for the other, split an odd cycle of length 2k+1 into paths of lengths k,k+1, pad by even backtracks to L,L+1, swapping assignments if L−k odd. All actual path probabilities are positive. Word representation alone is NOT sufficient for composing paths in the actual graph.

There is a continuous exact packing obstruction. For positive rational r=u/v in lowest terms write Ht(r)=max(u,v). It is multiplicatively subadditive after logarithm: Ht(r s)<=Ht(r)Ht(s). For each vertex pick any actual representative cofactor a_v. Define an edge length

    x_e = [log Ht(a_e/a_v) + log Ht(b_e/a_w)] / log(N/2).

An odd cycle gives a positive reduced product ratio U/V≡−1 mod N. Thus U+V is a positive multiple of N, and Ht(U/V)>=N/2. At each vertex the ratio of its adjacent cofactors is the product of their two ratios via representative a_v. Height submultiplicativity gives sum_e x_e>=1 around every odd cycle. Charging the fractional capacity restrictions yields

    Pi_odd <= sum_e c_e x_e.

This new height LP cover prices actual same-vertex cofactor overlap (cancellation of common gcd) rather than only coarse full label size. If anchors >N^beta, ratios individually have height <=N^(1−beta), but much smaller actual gcd-reduced heights sharpen the cover. Could choose representatives to minimize their actual weighted costs. No estimate showing either this obstruction small or its failure uniform. For original signed negative even cycles the reduced ratio can be +1 mod N, so the displayed odd proof must not be uncritically transferred.

## 3. Concrete exact finite arithmetic witnesses

**New rough, squarefree, target-unit, central triangle in broader core chart.** N=16000. The three actual reflected edges are

    233*31 + 131*67 = 7223+8777=16000,
    157*41 + 131*73 = 6437+9563=16000,
    157*47 + 233*37 = 7379+8621=16000.

All nine distinct factors 31,37,41,47,67,73,131,157,233 are primes by trial division. Every row is squarefree and coprime to N=2^7*5^3. All lie strictly 6400..9600; anchors are >sqrt N and <N^.89 (131²>N, 233^4<N³). The minimum prime 31 exceeds z=exp(sqrt(log N)) rigorously: e>8/3 gives e^10>N; sqrt(10)<10/3, e<11/4, and 11^10<31³4^10. All local short cofactors have mu=−1, so principal split retains the genuine triangle. Every full row has mu=+1, providing an explicit odd negative cycle of three positive-positive edges in this broader geometry. On the genuine three-edge subcarrier with equal capacities c>0 (reduce to min actual capacity if available), the stationary P has off-diagonal 1/2, P² off-diagonal 1/4 and diagonal 1/2. Hence J_1=1/2, negative packing >=A_triangle/6=c/2 by R97 bridge; direct simple triangle packing c. Exact integer identities and powers checked. This is NOT an occurrence on the original .86–.89 angle carrier: anchors only ~N^.5 and short labels ~N^.4, so it supplies no original asymptotic positive mass. The finite search tested 2,001 even targets from 10,000 to 16,000 excluding multiples of 6, requiring the displayed rough/squarefree/target-unit/central/unique giant-prime and upper-core conditions; first discovered such odd component at N=16000.

The previously certified R55 physical nine-cycle remains an actual original-angle witness (subject to positive weights at its rows). Every short label prime there, so principal split also retains the cycle. Equal-capacity C_9 subcarrier has J_4=1/16: stationary length-4 and length-5 endpoint supports intersect in the two endpoints ±4 cyclic steps, with masses 1/16 and 1/32 there. This gives concrete actual positive bridge at that fixed certified target but not generally.

**Strict modular subgroup extension.** N=586=2*293, use actual squarefree target-unit rows 101+5*97, 3*97+5*59, 173+7*59, 3*59+409. Each factor prime, giant anchors >sqrt N, principal-split graph is tree. At 97 and 59 the ratios are generated by residues 235,419,503 (together with inverse ratios). Exact modular exponent check: each's 73rd power is 1 modulo 586. Their subgroup excludes −1 since 73 is odd. Yet 155²=−1 mod 586, so no real character can distinguish −1 from 1 there. This is a concrete arithmetic case where subgroup exclusion applies beyond the odd-real-character chart. These small rows are finite broad fixtures only; not subject to original angular/rough flags.

**Converse fails even for genuine reflected pairs.** N=106=2*53, actual squarefree target-unit rows 29+7*11, 3*11+73, 3*17+5*11. Prime anchors >sqrt N, principal split graph is a star/tree with center (11,−1). Incident cofactor ratios generate residues 61 and 31, and 61^26=−1 mod 106 exactly, so subgroup contains −1. Nevertheless J_L=0 for all L because tree bipartite. Thus even an actual subgroup −1 representation is not an arithmetic odd cycle without composition. In a finite exact audit over even N=2p with p≡1 mod4 up to discovery of all three fixture types, 428 actual squarefree target-unit principal-split components were checked; none with subgroup excluding −1 was nonbipartite. This is not asymptotic proof and the algebraic theorem does not depend on enumeration.

## 4. Remaining challenge

Uniform fixed-N arithmetic odd bridge overlap on the original retained angular carrier still unresolved. New necessary coset, word-length and reduced-height criteria clarify which arithmetic transition relations would have to overcome a genuine obstruction; concrete finite witnesses show positivity under narrower explicit finite charts, not any 1+1 theorem or selected/unconditional ledger change.
