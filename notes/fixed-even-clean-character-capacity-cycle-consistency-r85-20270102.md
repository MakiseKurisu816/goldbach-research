# R85 — Macroscopic clean-character capacity and exact cycle consistency

January 2, 2027. Same genuine fixed-cut R70–R82 actual retained weighted carrier, with squarefree z-rough target-unit pairs n+m=N, z=exp(sqrt(log N)). Fix one deterministic eligible core P(n)|n on every retained oriented row. Neither weights nor full pairs are fabricated. The character is now allowed to depend on N and to have conductor of order at most N(log N)^2; this is NOT the fixed-small-modulus arithmetic problem. New result: macroscopic genuine capacity and zero R82 cofactor defect can be achieved simultaneously. The unsigned odd-overlap requirement and strong Goldbach remain open.

## 1. Exact unbiased prime bits and genuine clean subcarrier

For an actual reflected pair, write n=P a, m=Q b using the chosen genuine anchors. The four prime sets of P,a,Q,b are pairwise disjoint: squarefreeness makes P and a coprime, Q and b coprime, and gcd(n,m)=gcd(n,N)=1 makes the opposite rows coprime. Both P and Q exceed sqrt(N) and are nonempty. For a hypothetical independent fair sign assignment chi(p) on all primes in the retained rows, extend multiplicatively on their divisors. Retain a pair exactly if

    chi(a)=mu(a), chi(b)=mu(b), chi(n)chi(m)=+1.              (1)

The two cofactor parity conditions have independent probability 1/2 for each nonempty cofactor (the condition for 1 is automatic). Given them, the anchor product chi(P)chi(Q) is independently fair; the last condition has probability 1/2. Thus (1) has probability at least 1/8 on each actual pair, irrespective of factor rank. This uses independence only of the deliberately sampled finite prime signs, not of actual row signs, numbers, adjacent vertices or capacities. By linear weighted expectation some assignment retains genuine capacity >=A_R/8. By R82 the switched edge signs on this retained graph are all -1, precisely because the two cofactors are clean and chi(n)chi(m)=+1; D_chi=0. No arithmetic statement that the selected unsigned graph is nonbipartite follows.

For exact realizability of every assignment as a genuine even real Dirichlet character, use CRT. All present primes are odd for the actual z-rough carrier. Choose a positive M congruent to 1 mod 8 and a nonzero residue mod each present prime p with its Legendre symbol equal to the assigned bit. CRT has a solution. Jacobi character chi_M(x)=(x/M) is quadratic on units, real and even, and for every such p, quadratic reciprocity gives (p/M)=(M/p) since M congruent to 1 mod 4. This does not require M prime. The argument can also handle p=2 by selecting the mod-8 class 1 or 5, still even, but p=2 is absent here. This first exact method incurs no conductor restriction. Taking the odd squarefree kernel M0 of M gives a primitive even quadratic character (or principal when M0=1), equal to chi_M on all present primes.

## 2. A polynomially bounded conductor suffices for macroscopic clean capacity

We now prove, uniformly for every actual edge, pass probability >=1/8-o(1) when M is chosen among the T positive integers M=1+8t, 1<=t<=T, T=ceil(N(log N)^2). A pair has D=nm squarefree odd, D<=N^2/4, every prime divisor >z. The probability M shares a factor with D is at most

    sum_{p|D}(1/p+1/T) <= 2 sqrt(log N)(1/z+1/T) = o(1).

This uniform claim genuinely uses the R70 rough cutoff (there are <=2sqrt(log N) prime divisors of D). It need not hold on arbitrary non-rough rows.

On the unit event (M,D)=1, chi_M(x)=(M/x) for any squarefree x|D by reciprocity. Put psi_d(t)=( (1+8t)/d ) for odd squarefree d, and psi_1=1. The indicator of (1) on the unit event is the product of the k independent parity factors (1±psi_x)/2 for x=a,b,D, omitting the cofactor factors with x=1, where 1<=k<=3. These k prime-incidence vectors are independent over F2: the nonempty disjoint cofactor supports are independent, and D contains the disjoint nonempty anchor prime support. Expanding the product on the unit event, reduce each product to psi_d with d the symmetric-difference squarefree support; hence there is exactly one constant term 2^-k and all other terms have d>1. Extend this reduced expansion to all t. Its absolute value is <=1, and it equals the target indicator on the unit event. Define the actual pass indicator as zero at nonunit values of M. The disagreement of expectations is at most the nonunit probability.

For every odd squarefree d>1 the incomplete elementary character bound along M=1+8t is

    |sum_{t=1}^T psi_d(t)| <= C sqrt(d) log(2d).

Indeed the complete quadratic additive Fourier coefficient modulo an odd prime p vanishes at zero frequency; at k≠0 its modulus is sqrt(p): square the Gauss sum, put x=u y with y nonzero, use the sum over y≠0 of exp(2pi i k(u-1)y/p), equal to p−1 if u=1 and −1 otherwise, and the nonprincipal quadratic character sum zero. CRT gives complete coefficients of magnitude <=sqrt(d), with zero at the zero frequency. Since step 8 is a unit modulo d it merely permutes frequency coefficients and adds phases. Remove complete periods of the interval and apply the finite geometric-series bound for each nonzero Fourier weight; their normalized absolute sum is O(log(2d)). This proves the inequality without any prime-distribution result.

Every d in the above reduced expansion divides D and is <=N^2/4. Thus the incomplete mean is O(sqrt(d)log(2d)/T)=O(1/log N), uniformly. The actual pass fraction is >=2^-k-O(1/log N)-o(1) >=1/8-o(1). Weighted expectation over the true retained capacities proves that for some single M<=1+8T,

    A_H >= (1/8-o(1)) A_R,      D_chi=0.                    (2)

Take M0 the squarefree kernel of M, still 1 mod 8; on selected rows all prime divisors are coprime to M, so primitive even quadratic chi_{M0} agrees with chi_M there. Its conductor is <=M<=1+8T. In the case M0=1 it is the principal character. The retained subcarrier and all switched signs are unchanged. This is a true macroscopic capacity result on the same actual N and one actual character residue carrier, with no equidistribution or typical rank needed. It says nothing about fixed bounded conductor or a character independent of N.

## 3. Exact preservation of an unsigned anchor cycle is a linear consistency test

Fix a genuine simple anchor cycle P_1,...,P_h (cyclic indices), with the actual full pair P_i a_i+P_(i+1)b_i=N on each edge. For prime bit variables x_p with chi(p)=(-1)^x_p, write x(c)=sum_{p|c}x_p mod 2 and w(c)=Omega(c) mod 2. All row factors are squarefree. The whole cycle survives the filter (1) iff the following affine system over F2 is satisfied:

    x(a_i)=w(a_i), x(b_i)=w(b_i),
    x(P_i)+x(P_(i+1))=w(a_i)+w(b_i)   for 1<=i<=h.          (3)

Equivalently use the residue equation x(n_i)+x(m_i)=0 together with the two cofactor equations. The F2 system has a solution iff every linear dependence of its coefficient rows has corresponding right-hand-side sum zero. Necessarily, summing the anchor-edge equations around the cycle gives

    sum_i (w(a_i)+w(b_i)) = 0 mod 2.                       (4)

The ungauged signed product on this cycle is (-1)^(h+sum_i[w(a_i)+w(b_i)]). In particular if h is ODD, (4) is exactly the requirement that this cycle was already negative. A positive odd cycle can NEVER be preserved by any such character. A negative even cycle also cannot survive an all-negative filter (its ideal sign product would be positive). Thus selecting a macroscopic clean graph in (2) does not create odd cycles or repair arithmetic parity; an entirely balanced original signed graph is compatible with (2), and every resulting clean graph is then bipartite.

If (3) is consistent, its rank r is <=3h (indeed the h edge rows have their sum zero). For uniform independent prime bits its exact preservation probability is 2^-r, at least 2^-(3h-1), since the rank of the h cyclic edge rows is <=h-1. If inconsistent its probability is zero, not merely small. The unconstrained CRT realization in section 1 realizes every bit assignment simultaneously and thus this entire distribution of exact filters.

For a finite family of cycles of length <=H with H fixed, the same lower preservation probability up to o(1) is available from a single ensemble M=1+8t, 1<=t<=ceil(N^H (log N)^2). To see this, use a basis of the r independent constraints in (3), expand its product of r parity factors on the unit event, and reduce each term to a distinct squarefree character support d. All relevant primes lie in the union of h actual pair supports, whose total squarefree product is <=N^(2h); thus sqrt(d)<=N^H. Nonunit error is <=2H sqrt(log N)(1/z+1/T), and the finite Fourier interval bound gives O_H(1/log N). Consequently the actual survival probability of each consistent cycle is 2^-r+O_H(1/log N)+o(1), uniformly for h<=H; inconsistent cycles still never survive. These are bounded H results, not a fixed exponent bound for growing H.

Given any feasible fractional packing of consistent odd cycles of length <=H, retaining only entire surviving cycles preserves capacity feasibility on the filtered graph, because the surviving edges keep their actual capacities. For independent prime bits its expected packing mass is at least 2^-(3H-1) times the input packing mass, so some character attains this bound. The polynomial ensemble obtains the same lower factor minus o(1) for fixed H. This is a transfer of an ALREADY existing negative odd-cycle packing, since (4) is necessary. It must not be applied to an arbitrary unsigned odd-cycle packing unless consistency is separately proved. Nor must the character maximizing packing be silently identified with a character maximizing edge capacity in (2); a large surviving packing alone gives the corresponding lower bound on its own carrier capacity.

## 4. Special genuine one-prime and two-prime anchor cycles: exact sufficiency and obstruction

On an all-giant-prime anchor cycle P_i=p_i>sqrt(N), each cofactor <sqrt(N), so no anchor prime can occur in *any* cofactor in the entire cycle. The anchor primes are all distinct. The cofactor subsystem in (3) is always consistent (set x_p=1 for every cofactor prime). Its rank r_C<=2h is independent of the anchor variables. The cyclic anchor equations on distinct p_i have rank h-1 and are solvable iff (4) holds. Thus for a genuine odd cycle with all giant-prime anchors, actual negativity is both necessary and sufficient for character preservation, with exact independent-bit probability

    2^(-r_C-(h-1)) >= 2^-(3h-1).

This is a useful precise equivalence, not existence of such a cycle.

For an all-two-prime anchor cycle P_i=p_i q_i with p_i,q_i>N^(1/3), the residual cofactors are <N^(1/3) and hence again disjoint from every constituent anchor prime. The cofactor equations are still always consistent. However anchor bit variables x(P_i) now form the cut-space image of an auxiliary graph whose vertices are constituent primes and whose edges are the distinct anchor products. A vector of bits indexed by these anchor edges belongs to that image iff its sum around every auxiliary prime-graph cycle is zero: choose prime bits at a root and propagate, with exactly these consistency conditions. Condition (4) gives exactly two provisional vectors x(P_i), differing by the constant all-ones vector, from the cyclic actual anchor equations. The full system is solvable iff at least one belongs to the auxiliary prime-graph cut space. If the auxiliary graph is a forest, (4) alone is sufficient and rank of the anchor equations is h-1. Otherwise even auxiliary cycles impose the same condition on both provisional vectors; odd auxiliary cycles may distinguish the two. Consecutive anchor products are coprime by target-unit arithmetic, but nonconsecutive anchors can share constituent primes. This extra constraint cannot simply be discarded.

Illustrative factor-incidence counterexample to sufficiency of (4) alone in the two-prime abstraction: use nine distinct anchor products in cyclic order, with P_1=u_1u_2,P_3=u_2u_3,P_5=u_3u_4,P_7=u_4u_1 for distinct auxiliary primes, all other anchor products made of disjoint fresh primes. Consecutive anchors are coprime, including P_9,P_1. Prescribe the edge cofactor parities as y_i+y_(i+1) for y_1=1 and y_i=0 otherwise, realized abstractly by one fresh cofactor prime on an odd-parity edge and no cofactor prime on other edges. The total cofactor parity is even, but the auxiliary four-cycle sum of the provisional anchor bits is one, unchanged by global flip; hence system (3) inconsistent. This is a factor-incidence illustration ONLY, not claimed to satisfy the actual same-N reflected equations, and does not establish existence of this obstruction on a genuine cycle. In a mixed giant/two-prime graph the global separation between constituent anchor primes and all cofactors need not hold, so use the general system (3), not the separated criterion.

## 5. Exact remaining bottleneck

R82's one-arm defect can be set to zero and its clean carrier can be macroscopic simultaneously, provided an N-dependent even quadratic character with conductor O(N(log N)^2) is allowed. On this particular same-N selected graph the genuine remaining target is purely unsigned NONBIPARTITENESS, e.g. inverse-log odd/even bridge overlap J_L at polylog L. R70's macroscopic short UNSIGNED cycle packing, which need not contain odd cycles, says nothing about this property. Section 3 proves a more fundamental obstruction: preserving an unsigned odd cycle with the character filter already requires its true negative sign. Even existence of odd cycles on an unfiltered genuine graph cannot by itself establish the selected graph's odd overlap. No arithmetic positive signed gap, 1+1 proof, or ledger change claimed.
