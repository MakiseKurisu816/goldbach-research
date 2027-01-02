# R82 — Character–cofactor parity reduction to unsigned odd bridges

January 2, 2027. Same genuine fixed-cut retained squarefree target-unit reflected pairs n+m=N and actual nonnegative capacities as R70–R79. This supplies a new arithmetic sign-target criterion, not a proof that its arithmetic inputs hold uniformly. No Goldbach proof, unconditional reserve increase, or conditional/raw ledger credit is claimed.

## 1. Genuine fixed quadratic-character residue carrier and anchor signs

Fix a real Dirichlet character chi which is quadratic on units (principal is allowed). Retain any symmetric genuine subcarrier of pairs for which chi(n),chi(m) are nonzero and chi(n)chi(m)=+1. Keep the original pair capacities or any smaller specified actual nonnegative capacities. No new pairs are created. For every oriented retained row choose one deterministic genuine eligible core P(n)|n (e.g. the one-prime and two-prime anchors of R79), and put a=n/P(n). All factors in a and P are squarefree and chi-units. The edge sign in the R73 macro gauge is s(n,m)=-mu(n)mu(m). Switch the core spin by tau(P)=mu(P)chi(P). By complete multiplicativity on units and coprime squarefree factorization, the switched sign is exactly

    s'(n,m) = -eps(n)eps(m),    eps(n)=mu(a)chi(a).

Indeed mu(n)=mu(P)mu(a), and chi(n)=chi(P)chi(a). After multiplication by tau(P(n))tau(P(m)), the remaining product is -mu(a_n)mu(a_m)chi(P(n))chi(P(m)); the imposed chi(n)chi(m)=1 makes chi(P(n))chi(P(m))=chi(a_n)chi(a_m). This is an identity on actual pairs, not any independence statement. The true full-row signs mu(n),mu(m) are not individually constrained to agree. The further genuine anchor switches used below preserve all signed cycle products.

A uniform fixed-modulus way to define a nonempty *residue* carrier for every even N: choose any fixed prime ell congruent to 1 mod 4, with chi the Legendre symbol modulo ell. If ell divides N, every nonzero residue n mod ell has chi(n)chi(N-n)=chi(-1)=1. Otherwise the sum over n mod ell of chi(n(N-n)) is -chi(-1)=-1, by completing the square or the elementary identity sum_x chi(x^2-A)=-1 for nonzero A (count y^2=x^2-A via (x-y)(x+y)=A). There are ell-2 unit pairs, hence (ell-3)/2 favorable residue classes; ell=5 gives the single class n=N/2 mod 5. This only proves nonempty allowable classes; it gives no lower bound for their genuine retained pair capacity. In particular no modular equidistribution of the actual physical pair measure is presumed.

The arithmetic advantage is that eps(n) depends only on the cofactor a after removing an actual long eligible anchor, and

    eps(n)=(-1)^{#{prime p|a : chi(p)=+1}}.

Thus if every prime dividing the cofactor has chi(p)=-1, its eps is +1, and even parity among chi=+1 prime divisors also suffices. A clean all-negative switched edge does not require mu(n)mu(m)=+1 (the chi/anchor switch can be nontrivial).

## 2. Weighted one-arm defect and exact unsigned odd obstruction

On the deterministic anchor graph H, write its positive unordered edge capacities as c_e and total A_H. Multiple edges, if present, are treated individually; the actual target-unit long anchors have no loops and CRT uniqueness as before. For each oriented row n let weight w(n)=c(n,N-n)=w(N-n), so sum_n w(n)=2A_H and d(P)=sum_{P(n)=P} w(n). Define

    M_P^+ = sum_{P(n)=P, eps(n)=+1} w(n),
    M_P^- = sum_{P(n)=P, eps(n)=-1} w(n),
    D_chi = sum_P min(M_P^+, M_P^-).

Choose a modal sign lambda_P for each anchor (ties arbitrary). The switched sign after this additional vertex switch is -z(n)z(m), where z(n)=lambda_{P(n)}eps(n), and the total of actual oriented minority row weights is exactly D_chi. This is the least such weighted minority incidence over anchor switches. Equivalently, with m_P=sum_n w(n)eps(n)/d(P) over rows at P,

    D_chi=(1/2) sum_P d(P)(1-|m_P|).

An elementary upper bound not requiring a cofactor-Mobius estimate is D_chi <= sum_n w(n) number of chi=+1 prime divisors of a_n (since using modal signs is at least as good as choosing all lambda=+1). This is a sum of actual one-arm divisible-row incidences, not a joint parity lower bound. It can be restricted to any genuine subcarrier before evaluation.

Let B_chi be the capacity of edges with z(n)z(m)=-1, namely edges positive rather than ideal negative after switching. Exactly

    B_chi = D_chi - 2 sum_{edges both minority} c_e <= D_chi.

Let F_bip(H) be minimum capacity of edges whose endpoint spin values agree on the unsigned graph (equivalently A_H minus its maximum cut capacity), and F_*(H,s) the minimum capacity of failed edges with the actual signed requirement. For any spin the signed failure total differs from the all-negative failure total by at most B_chi, because only the B_chi edges can alter a failure indicator. Thus

    |F_*(H,s)-F_bip(H)| <= B_chi <= D_chi.

Likewise, any feasible fractional packing of odd simple cycles in the unsigned graph loses at most B_chi in total packing mass by dropping cycles using any B_chi edge; by capacity feasibility their dropped weights sum to at most sum_{bad e} c_e. All remaining cycles are actually negative, since their entire switched sign sequence is negative and their length odd. This is sharper than bounding sign deviations on all rows if actual minority-minority pairs cancel; for a fully clean cofactor carrier D_chi=0 gives exact equality with the all-negative unsigned frustration and odd-cycle packing is exactly negative-cycle packing.

## 3. A purely unsigned computable odd bridge overlap, with actual capacities

Use the nonlazy reversible weighted transition P of H with stationary pi(P)=d(P)/(2A_H). For possible parallel edges the transition first selects its actual edge with probability c_e/d(P). For L>=1 put

    J_L=sum_{u,v} pi_u min((P^L)_{uv}, (P^(L+1))_{uv}).

This equals one minus the total variation distance between the two probability distributions of ordered endpoints of stationary walks of lengths L and L+1. J_L is nondecreasing by the contraction of total variation under applying the same Markov transition to the second coordinate. No laziness or claimed unsigned mixing is needed; in a bipartite graph J_L=0 identically, as desired.

Define a subprobability endpoint measure pi_u min(P^L_uv,P^(L+1)_uv). Conditional on each endpoint pair in this overlap, independently draw actual bridges of lengths L and L+1 by the original weighted walk laws. Each marginal path measure is bounded pointwise by its original stationary path law; its endpoint mass was just thinned. Concatenate the first bridge with the reverse of the second to obtain a closed walk of odd length at most 2L+1. Remove backtracks and split repeated vertices into simple closed cycles; at least one simple cycle is odd because the total length is odd. Assign each paired bridge mass A_H/(2L+1) times its subprobability, deterministically extracting one such odd cycle. For an unordered actual edge e, stationary nonlazy traversal has probability c_e/A_H per step. The combined expected load on e in the two thinned path measures is at most (2L+1)c_e/A_H, so the extracted cycles indeed form a feasible weighted packing. Consequently

    Pi_odd,<=2L+1(H) >= A_H J_L/(2L+1).

As in section 2, remove every cycle containing even one edge whose switched sign is not the ideal -1; total mass lost cannot exceed B_chi. We have the exact certificate

    Pi_neg,<=2L+1(H,s) >= max(0, A_H J_L/(2L+1) - B_chi)
                           >= max(0, A_H J_L/(2L+1) - D_chi).

It is also possible to calculate the clean endpoint overlap directly. Let P_clean be the substochastic transition keeping only edges with switched sign -1 (or only those with both oriented rows modal, a smaller clean set). Keep original denominators d(P); no renormalization. With J_clean=sum pi_u min((P_clean^L)_uv,(P_clean^(L+1))_uv), the same subprobability bridge proof on clean paths yields Pi_neg>=A_H J_clean/(2L+1). In the exact negative-edge variant, each full stationary path loses probability at most L B_chi/A_H or (L+1) B_chi/A_H by a union bound over steps, hence J_clean>=J_L-(2L+1)B_chi/A_H. For the both-modal variant replace B_chi by the actual capacity of edges incident to a minority row, at most D_chi.

This is not a sign-randomness assumption or a stationary return event bound. Odd/even endpoint overlap is unsigned; the character-twisted defect involves only actual cofactor rows grouped by their selected anchor. For a localized candidate subcarrier, if A_H/A_R is inverse-polylog, L is at most polylog, J_L is inverse-polylog, and D_chi <= (1-delta) A_H J_L/(2L+1) with fixed positive delta, it produces genuine inverse-polylog negative packing. R76's K-linear minimum-frustration transfer (not edgewise packing transfer) applies to these genuine deterministic eligible anchor choices and subcapacities. Then use R67/R70 full-row sign consequence at the correct scope. Nothing here shows literal prime-pair positivity.

## 4. Scope and missing arithmetic quantities

The test specifically calls for a *nonbipartite* unsigned anchor carrier (odd/even endpoint overlap), not merely unsigned cycle packing. Previously known short unsigned cycle mass on genuine carriers, whether odd or even, cannot be substituted for J_L. Even the residue condition above imposes no favorable actual capacity of its own. Most importantly there is currently no uniform upper bound on the actual one-arm cofactor defect D_chi small relative to the odd obstruction, and no proved uniform actual odd/even endpoint overlap. These are two distinct sufficient arithmetic targets; neither one alone implies strong Goldbach.

The two-prime anchor extension of R79 allows use of smaller residual cofactors (a<N^(1/3) for genuine two-prime anchors), so the one-arm parity defect may be examined on a strictly smaller factor range, but no prime distribution, modal concentration or positivity of such subcarrier is asserted.
