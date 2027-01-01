# R79 — Linear-loss signed spectral transfer to arbitrary full-capacity core selections

January 1, 2027. Same true squarefree target-unit reflected pairs and actual nonnegative capacities as the R70/R73/R76 fixed-cut canonical all-core graph. This is an exact finite theorem, not an arithmetic positive spectral gap, literal prime-pair bound or Goldbach proof. It extends the R76 minimum-frustration K loss to arbitrary real/complex signed spectral energies, even when the alternative selection correlates its two endpoint labels or omits complete core vertices.

## 1. Full capacity and exact signed rectangle form

Write each unoriented genuine pair {n,m}, n+m=N, of positive capacity c. Let the genuine eligible core sets be C(n), C(m) with sizes k,l in [1,K], K fixed. For example C(n) is made of eligible divisors P of n with sqrt(N)<P<=N^.89 and all prime factors >Y=N^kappa. Such labels are target units, and no eligible core belongs to both n and m (as gcd(n,m)=1). A given core pair P,Q can come from at most one genuine reflected pair up to reversal, by the R67 CRT uniqueness PQ>N. We work in the R73 gauge where the sign s=-mu(n)mu(m) is common to the entire rectangle. The canonical graph splits c uniformly across the k*l pairs. A competing graph uses any probability distribution q_ij across the same rectangle, assigning all c; q_ij may be supported on a single pair, need not factor and may depend on the actual full pair. Sum capacities in the same genuine unoriented convention.

On the full canonical vertex set let f be a real or complex test vector. For this rectangle set u_i=f(P_i), v_j=s f(Q_j). Define a=mean_i u_i, b=mean_j v_j, V_u=mean_i |u_i-a|², V_v=mean_j |v_j-b|². The canonical unsigned quadratic norm and signed energy on this pair are
 D_0=c(mean_i |u_i|²+mean_j |v_j|²),
 E_0=c[|a-b|²+V_u+V_v].
The competing norm is D_1=c sum_ij q_ij (|u_i|²+|v_j|²) and the energy is E_1=c sum_ij q_ij |u_i-v_j|². These formulas sum exactly to degree norm and signed Laplacian form on the respective actual graphs; canonical and alternative degrees need not coincide. Unused alternative vertices have zero D_1 and are excluded when taking its normalized spectrum.

## 2. Exact point-entry leverage, not edgewise domination

For every i, because the k deviations sum to zero, |u_i-a|²<= (k-1)V_u (Cauchy on the remaining k-1 deviations). For k=1 both sides vanish. Similarly |v_j-b|²<= (l-1)V_v. Thus by weighted Cauchy,
 |u_i-v_j|²
 <= ( |a-b|+sqrt((k-1)V_u)+sqrt((l-1)V_v) )²
 <= (k+l-1)(|a-b|²+V_u+V_v).
This exact coefficient is optimal on arbitrary rectangles: for a specified entry, take the three terms in the first line aligned with magnitudes proportional to 1, k-1, l-1, and take all other deviations constant on their respective sides to realize equality. Averaging the bound against even a correlated q then summing true capacities yields
 E_1(f) <= (2K-1) E_0(f).                                      (1)
This improves the direct K² edgewise comparison for quadratic forms; it does NOT improve actual individual edge capacities or an edgewise cycle packing transfer. The argument works with complex f and any fixed signs because of the exact gauge-coherent rectangle.

## 3. Different normalized degrees: unused vertices cause no loss of validity

Let U be chosen uniformly from the k values u_i and U' independently according to the first marginal of q. The second moment of their difference is
 E|U-U'|²= V_u + sum_i q_i |u_i-a|² <= k V_u.
Likewise independent uniform V and second marginal V' give E|V-V'|²<= l V_v. These are only auxiliary finite label comparisons, not independent arithmetic signs or independent reflected rows.

Take the L² direct sum of these couplings, both sides of each genuine full pair weighted by c. The triangle inequality then gives
 sqrt(D_0(f)) <= sqrt(D_1(f)) + sqrt(K E_0(f)).                  (2)
Indeed the squared norm of the coupled differences is at most sum_pairs c(k V_u + l V_v) <= K E_0. Formula (2) is essential: simple edgewise energy domination would not compare normalized gaps if the choice ignores many labels.

Let gamma_1>0 be the lowest normalized signed Laplacian eigenvalue on the positive-degree active competing vertices. Its variational inequality E_1(f)>=gamma_1 D_1(f) is true for every full canonical f by restricting to these active labels, even if that restriction is zero. Combining (1) and (2),
 sqrt(D_0(f)) <= (sqrt((2K-1)/gamma_1)+sqrt(K)) sqrt(E_0(f)).
Therefore canonical normalized gap satisfies
 gamma_0 >= gamma_1 / (sqrt(2K-1)+sqrt(K gamma_1))².              (3)
In this loopless actual graph the signed normalized adjacency has zero trace and all eigenvalues in [-1,1], hence 0<=gamma_1<=1. In particular (3) gives gamma_0 >= gamma_1/((3+2sqrt(2))K). A general signed graph with loops and gap<=2 would still give gamma_1/(8K). The zero-gap case is trivial. This is a genuinely K-linear uniform spectral transfer to arbitrary correlated choices, without a positive lower bound for their degrees in terms of canonical degrees. It is one-way; no reverse comparison in general.

More generally if a competing choice retains an incidence fraction theta(n,m) in [delta,1] uniformly on every retained pair, with delta>0, the same argument first compares to the full-capacity alternative using the same q, yielding gamma_0>=gamma_1/(sqrt((2K-1)/delta)+sqrt(K gamma_1))². If theta can vanish in different parts of the canonical graph one must restrict the canonical carrier to those very subcapacities before applying the full-capacity theorem; no claim of a global full-carrier gap from an arbitrary isolated subgraph.

The same comparison controls the small normalized spectral counting functions. Let 0<=epsilon<1/K, and Epsilon be the spectral subspace of the canonical normalized signed Laplacian with eigenvalues <=epsilon, identified with degree-weighted vectors f. For any f in Epsilon, (2) implies sqrt(D_1)>= (1-sqrt(K epsilon)) sqrt(D_0); restriction to active competing vertices is injective. On its image (1) gives Rayleigh ratio at most
 (2K-1) epsilon / (1-sqrt(K epsilon))².
The min–max theorem therefore bounds dim Epsilon by the number (with multiplicity) of alternative Laplacian eigenvalues at most that threshold. No assumptions on canonical or alternative component sizes are used.

## 4. Better factor for arbitrary independent per-row anchor choices

If the endpoint choice is made independently, q_ij=alpha_n(i) alpha_m(j), where each alpha is a nonnegative probability on the genuine C(n), then the R73 row operator method strengthens (3). On the same oriented full rows with weights a(n)=a(m)=c put
 J_alpha f(n)=sum_P alpha_n(P) f(P), d_alpha(P)=sum_n a(n) alpha_n(P), C_alpha=J_alpha J_alpha*.
The weighted adjoint formula uses only active positive-degree labels. This is a positive Markov contraction, as is the canonical C. Its exact row Dirichlet form is
 <h,(I-C_alpha)h>_a = sum_P min_b sum_n a(n) alpha_n(P)|h(n)-b|².
Omitted labels contribute zero. Since uniform 1/k_n >= alpha_n(P)/K for each genuine incident P,
 <h,(I-C)h>_a >= (1/K)<h,(I-C_alpha)h>_a.
Thus C <= (1-1/K)I+C_alpha/K on the very same oriented full rows. The signed reflection R h(n)=-mu(n)mu(N-n)h(N-n) and B=(I+R)/2 are unchanged, even for non-invariant row blocks. Conjugating by B gives
 beta_0=1-||BCB|| >= (1-||B C_alpha B||)/K = beta_alpha/K.
The exact R73 comparison beta<=gamma<=2 beta, valid for each independent incidence graph J* R J, yields
 gamma_0 >= gamma_alpha/(2K).                                  (4)
No common prime anchor or invariant block hypothesis is needed for this one-way comparison. R76's special giant-prime blocks additionally have C_alpha<=C, permitting the reverse inequality there. In general (4) is only one-way.

For arithmetic use one may now choose a deterministic genuine anchor on every special row and leave other rows uniform, without proving that no omitted eligible core links different chosen blocks. For example a row n containing two distinct primes p,q>N^(1/3), each <=sqrt(N) and pq<=N^.89, has exactly this unordered pair of primes above N^(1/3) (three would exceed N). Their product is genuinely eligible, since pq>N^(2/3)>sqrt(N) and kappa<1/3 for the fixed cuts. One may assign all such rows to their unique pq anchor and all giant-prime rows to their unique p anchor as in R76, without asserting block isolation for the pair-prime rows. On remaining rows assign any allowed alpha. Thus compressed graphs of genuine one- or two-prime anchors and residual labels are rigorous sufficient signed spectral targets with only the fixed linear gap loss (4), even when other core labels would originally connect different such blocks. This does NOT show that these special rows have positive capacity fraction, or that their compressed graph has a sign deficit. Genuine subcarrier choices and reflected capacities must still be used.

## 5. Scope

This transfer removes a K² quadratic-energy penalty and, crucially, controls degree-normalization loss if choices are arbitrarily correlated or drop vertices. Proof requires no arithmetic estimate beyond the exact prior coherent rectangle, hence any future spectral lower on an actual selected graph transfers. No inverse-log sign gap, frustration packing, same-sign mass beyond previous bounds, unconditional reserve change, or Goldbach proof is asserted. The actual missing arithmetic statement remains a suitable sign deficit on a positive/inverse-log capacity genuine graph.
