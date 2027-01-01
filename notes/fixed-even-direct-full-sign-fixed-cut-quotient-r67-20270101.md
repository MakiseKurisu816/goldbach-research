# R67 — exact direct full-sign quotient certificates and fixed-cut constant-rank quotient

January 1, 2027. Same genuine giant–giant weighted physical carrier as R59–R64. This note lowers the sufficient **full-row sign** target, not the physical graph packing/spectral target, and makes a fixed positive cutoff quotient available without tiny-divisor overlap. No signed-gap existence, cycle packing, prime-pair positivity or strong Goldbach proof is asserted.

## 1. No physical-overlap loss for the actual full-row sign functional

Keep genuine squarefree z-rough target-unit rows n=jr,m=ks,n+m=N. Let A be their total unoriented positive edge capacity and let rho_N be the actual normalized full four-sign moment, i.e. E_full mu(n)mu(m). For every true physical occurrence the edge sign sigma_rs=-mu(j)mu(k). The actual original test spin is x_r=mu(r), x_s=mu(s). Then
 sigma_rs x_r x_s = -mu(n)mu(m),
so failure of this spin occurs exactly when the two full row Mobius signs agree. The total same-sign capacity is A(1+rho_N)/2, exactly, with no marginal cancellation assumption.

In R59 the tiny-factor gauge is g(r)=mu(r_T). Thus the actual test spin after gauge is g(r)x_r=mu(P) with P=r_M: it is **macro-constant**, not an arbitrary original spin. On each true retained macro edge of unique full pair (n,m), sign sigma'_PQ=-mu(n)mu(m)mu(P)mu(Q). The original retained physical signed energy for this actual spin is therefore IDENTICALLY the coarse macro quotient energy for test value X_P=mu(P). Degree norms also agree. No flat variant assumption is needed for this equality. 

For any retained true subgraph of arbitrary capacity A'>0 whose quotient is formed by merging only coherent signs, with normalized signed gap gamma_Q=1-lambda_max(T_Q), apply its Rayleigh bound to this particular spin X_P=mu(P). Its quotient energy is 4 F_Q, where F_Q is the total failed quotient capacity, and its squared norm is 2 A'. Every failed quotient edge corresponds wholly to genuine same-full-sign rows. Nonnegative energy on omitted physical edges gives the exact lower bound
 1+rho_N >= 2 F_Q/A >= (A'/A) gamma_Q.
This bypasses the R61/R64 spectral comparison loss delta/10 entirely **for the full-row sign objective only**. For arbitrary physical spins and physical gap comparison the previous R61/R64 bounds and overlap issues remain.

Likewise every negative quotient cycle contains at least one failed edge under X_P. For ANY feasible fractional negative-cycle packing of total mass Pi_Q, sum the capacity-constrained loads on failed edges: Pi_Q <= F_Q. Consequently
 1+rho_N >= 2 Pi_Q/A.
No lifting to cycles of original long integer vertices is needed for this full-sign lower. This does not improve the earlier physical packing comparison, and does not imply positive spectral gap of the physical graph.

Both entire-full-row single-sign moments are arbitrary-log-small by the established fourteen-Walsh-marginal calculation. The exact identity
 Pr_full(mu(n)=mu(m)=+1)=(1+rho_N+E_full mu(n)+E_full mu(m))/4
therefore yields a strictly positive same-positive-full-row count if gamma_Q >= c L^-B on a true subgraph with A'/A >= c' L^-D, or if Pi_Q/A >= c'' L^-D, for fixed finite B,D and positive constants (L=log N). The lower exponent in the gap case is now B+D, with no added log2 or other overlap loss. These are still full signs of rough integers, NOT literal prime-pair counts. No such gap or packing is supplied.

## 2. Free selection of genuine large cores for a full-sign certificate

The preceding direct argument permits more than a literal vertex quotient of the physical long-factor graph. For each actual full pair (n,m), aggregate its genuine occurrence capacity (including the original short/long weighting). Keep any nonnegative subcapacity. Split it further by any specified probability distribution on pairs (P,Q) of genuine divisors of n,m with P,Q>sqrt N, respectively, or more generally with PQ>N and no vertex loops. The distribution need not be independent across arms, and labels need not be inherited consistently from an original physical long vertex.

On actual target-unit rows gcd(P,Q)=1. For a fixed ordered (P,Q), the equation P a+Q b=N has at most one pair of positive integer solutions since Q divides the difference a-a' and |a-a'|<N/P<Q. Thus retained pair capacities can be merged into a finite graph of these core labels (oriented roles can be tagged if asymmetric); the sign sigma_PQ=-mu(n)mu(m)mu(P)mu(Q) is coherent, including orientation reversals. Under the explicit test spin X_P=mu(P) each edge fails exactly on the original same-full-sign pair. All capacity accounting in section 1 stays exact. A choice of core labels depending on signs is not asserted to help; no positive quotient gap is automatic from this construction. This merely enlarges the class of admissible arithmetic certificate graphs for full signs. In particular it allows selecting large core divisors directly of full n, rather than insisting on overlap between incompatible physical long variants. A gap of these new graphs need not transfer to an arbitrary physical spin.

## 3. Weighted logarithmic moment at a fixed power cutoff

Write L=log N, z=exp(sqrt L). Choose 0<kappa<=1/10 fixed and Y=N^kappa. On a squarefree genuine full row n let n_{<=Y} be the product of its primes at most Y; all of these exceed z. We claim the uniform actual weighted upper bounds
 sum_e w_e log n_{<=Y} <= C A kappa L + N^{.30+kappa+o(1)},
 sum_e w_e log m_{<=Y} <= C A kappa L + N^{.30+kappa+o(1)},
for a constant C independent of kappa (when kappa fixed, N sufficiently large). Changing from ordered occurrences to unoriented capacities preserves the bound for the sum in both rows; orientations contribute only fixed constants. All genuine occurrence weights are bounded, A asymptotic to c S(N) N with c>0 and S(N) bounded below for even N, and original short labels j,k<=N^.15. 

Indeed n=jr squarefree means log n_{<=Y}=log j_{<=Y}+log r_{<=Y}. For each fixed genuine j,k the exact two-form CRT rough upper used in R59/R64 is
 C_N(j,k) << S(N) N/(jk L)+N^{o(1)}.
For the j term expand log j_{<=Y}=sum_{z<p<=Y,p|j} log p. Dropping constraints in the independent positive harmonic upper gives
 sum_j [log j_{<=Y}]/j
 <= (sum_{z<p<=Y} log p/p) prod_{z<q<=N^.15}(1+1/q)
 << kappa L sqrt L.
Here one removes the marked factor p, retaining only positive contributions; sum log p/p << log Y and rough Euler product << sqrt L. The k harmonic sum is O(sqrt L). The additive sieve error sums to N^{.30+o(1)} even with coefficient log j_{<=Y}<=L. 

For r term expand log r_{<=Y}=sum_{z<p<=Y,p|r} log p. Fixed j,k,p genuine flags imply jp,k squarefree target units, gcd(jp,k)=1, gcd(j,p)=1, all primes > z. Exact CRT n≡0 mod jp, m≡0 mod k gives an interval of O(N/(jkp)) for the two remaining integral forms. Their slopes k,-jp are units at primes <=z. Local excluded residues are the same two-form system (one when small prime divides N, two otherwise). Standard fixed-dimension upper weights through z at level z^s=N^{o(1)} for a fixed sufficiently large s give uniformly
 C_N(j,k,p) << S(N) N/(jkp L)+N^{o(1)}
with additive residue errors at most the divisor local counts 2^omega. This is the same proof as in R64, now with jp<=N^{.15+kappa}. Main term harmonic sums over j,k both cost O(sqrt L), and marked prime sum costs O(kappa L). Summing the additive error over at most N^{.30+kappa} choices and coefficients log p<=L costs N^{.30+kappa+o(1)}. Since original weights are bounded, all these bounds are actual positive weighted bounds after dropping flags, not a distribution model for the two rows. This proves the stated moment inequality and its reflected counterpart.

Choose any fixed eta with 0<eta<.36, e.g. eta=.25. Markov bounds union capacity where either n_{<=Y}>N^eta or m_{<=Y}>N^eta by
 A_bad <= (2C kappa/eta) A + o(A).
For any desired fixed small positive loss choose a sufficiently small fixed kappa (depending on eta, the fixed original weights and the fixed loss). In particular choose kappa so retained capacity A' >= A/2 for sufficiently large N. This is only a fixed positive-fraction retention, not o(A) for fixed kappa. On this subset define P=r_{>Y},Q=s_{>Y}. Since r,s>N^.86 and the removed factors divide the respective retained full removed parts,
 N^{.86-eta}<P,Q<=N^.89.
For eta=.25, both cores exceed N^.61, and product exceeds N. They are genuine squarefree target units. As all primes dividing the cores exceed N^kappa, each has at most floor(.89/kappa) distinct prime factors, a FIXED integer independent of N. The quotient sign is coherent by the exact uniqueness argument, and the original spin after the removed-factor gauge is macro-constant mu(P). Thus section 1 applies to this positive-capacity **constant-rank core** quotient with no need to prove full tiny-rank typicality, flat variant weights, or physical overlap. The fixed kappa may be very small and the resulting bound on rank may be large; no explicit small-rank chart, uniform gap, or graph packing is inferred. This scope is strictly an alternative sufficient target for full-sign positivity.

## 4. An obstruction to direct stationary closed-walk sampling on the R64 pruned quotient

This obstruction applies both to the R64 pruned quotient and the fixed-cut quotient of section 3. Every actual edge between distinct cores is supported by one ordered full pair up to reversal. Its total capacity is at most C tau(n)tau(m)=N^{o(1)}: all genuine full rows are squarefree and z-rough, hence each rank is at most L/log z=sqrt L and tau(n)tau(m)<=2^(2 sqrt L). (R64 pruning improves the individual upper bound to exp(O(l^4)), but is unnecessary here.) Every core is an integer <=N^.89, and both quotients retain positive-fraction capacity. Hence if c_PQ are aggregate positive edge capacities and d_P their degrees, A_R is total unoriented retained capacity, then
 sum_P max_Q c_PQ <= N^{.89+o(1)}.
For the unsigned degree-stationary walk X_0,...,X_h on this precise graph (transition c_PQ/d_P and initial law d_P/(2A_R)), any integer h>=1 satisfies
 Pr(X_h=X_0) <= E[max_Q c_{X_{h-1},Q}/d_{X_{h-1}}]
 = (2A_R)^(-1) sum_P max_Q c_PQ <= N^{-.11+o(1)}.
Indeed condition on the entire history through step h-1 and then apply the largest possible transition probability. The bound is uniform in h and does not require an unsigned mixing estimate.

Naive stationary negative closed-walk packing assigns mass (A_R/h) times the law of each closed negative walk, and extracts a negative cycle. This mass assignment is feasible because expected load of each undirected edge in h stationary steps is h c_PQ/A_R; extraction cannot increase loads. But its total mass is at most A_R N^{-.11+o(1)}/h, certainly not A times an inverse power of log N. Thus this particular method of generating actual quotient certificates cannot achieve the desired inverse-log scale merely by proving a large proportion of closed walks are negative; it needs substantial reweighting/conditioning on return with separate edge congestion bounds. This is NOT an upper bound on arbitrary quotient packing, on the fraction of negative walks conditional on return, or on signed spectral gap; none of these has been estimated.