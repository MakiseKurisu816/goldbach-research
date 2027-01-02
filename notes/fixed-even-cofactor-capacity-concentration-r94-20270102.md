# R94 — Concentration of genuine cofactor-clean capacity, sharper cycle transfer, and a local-span conductor criterion

January 2, 2027. On the same genuine R70/R88 fixed-even squarefree z-rough target-unit retained weighted graph (z=exp(sqrt(log N)), total unordered capacity A_R >> N), write each actual edge e as n_e=P_e a_e, m_e=Q_e b_e, n_e+m_e=N. Keep exactly the same nonnegative capacities c_e and actual signed cycle products. All statements below are transfer results conditional on an input negative-cycle packing, not an arithmetic lower bound on that packing, a literal prime-pair result, or a reserve/ledger improvement. The R91 per-prime capacity bound is crucial and used only on these actual rows.

## 1. Exact bit-model covariance and actual concentration

Put L=log N. Let W_p be the sum of capacities of all edges with p dividing either genuine full row. R91 proves uniformly for every p>z that W_p <= N z^(-1+o(1)). In particular it bounds incidence in either genuine cofactor; denote its uniform upper bound by W= N z^(-1+o(1)). Since a_e,b_e divide squarefree z-rough full rows, their combined prime support S_e has size <=2 sqrt(L); target-unit arithmetic makes the two supports disjoint.

Sample independent fair bits x_p for all actual prime divisors; define X_e=1 when x(a_e)=Omega(a_e) mod 2 and x(b_e)=Omega(b_e) mod 2 (x(c) is the sum of the prime bits of c). The all-ones assignment satisfies every cofactor equation simultaneously; each X_e has expectation 2^(-r_e)>=1/4, r_e<=2. For any collection C of edges set X_C=product X_e, let V_C be the F2 row span of its cofactor-incidence vectors and r_C=dim V_C. Then E X_C=2^(-r_C), and for any two collections C,D,

    Cov(X_C,X_D)=2^(-r_C-r_D)(2^(dim(V_C intersect V_D))-1).

This follows from consistency and rank addition for V_C+V_D. In particular disjoint prime supports imply zero covariance (more generally disjoint spans imply zero even if they share some prime); the covariance is nonnegative and at most min(E X_C,E X_D).

For actual clean capacity B=sum_e c_e X_e the variance bound is

    E B >= A_R/4,
    Var B <= sum_e c_e E X_e sum_{f:S_f intersects S_e} c_f
          <= 2 sqrt(L) W E B.                             (1)

The last inequality is the actual incidence union bound: for each prime in S_e, the summed capacity of all f incident to that prime is <=W. It includes diagonal terms when the support is nonempty; empty-support X_e is constant. Thus Var B / A_R² <= z^(-1+o(1)). For every epsilon>0,
    
    Pr(B < A_R/4 - epsilon A_R) <= epsilon^(-2) z^(-1+o(1)).

Now let any genuine feasible fractional negative-cycle packing have weights t_C, total Pi, cycles of at most H edges. Its surviving mass is Y=sum_C t_C X_C. Every surviving negative cycle retains its original sign under the R88 cofactor-clean switching, including even negative cycles. Feasibility is unchanged since an accepted edge retains exactly its old capacity. Set S_C=union S_e, and Ybar=E Y=sum_C t_C 2^(-r_C). For every p>z,

    sum_{C:p in S_C} t_C <= sum_{e:p in S_e} sum_{C:e in C} t_C <= W_p.

This is ordinary feasible packing accounting, not independence of actual Möbius signs. Applying the covariance argument again, with |S_C|<=2H sqrt(L), gives

    Var Y <= 2H sqrt(L) W Ybar.                            (2)

Hence if Ybar>0,

    Pr(Y < (1-epsilon)Ybar) <= 2H sqrt(L) W/(epsilon² Ybar).

In particular, for H <= (1-eta) sqrt(L)/log 4 with fixed eta>0 and Pi>=A_R L^(-B0) for fixed B0, the deterministic rank bound r_C<=2H gives Ybar>=4^(-H)Pi>=z^(-1+eta) A_R L^(-B0). The latter probability is <=epsilon^(-2) z^(-eta+o(1)), exponentially small in sqrt(L) for e.g. epsilon=L^(-1/4). So almost every bit sample simultaneously keeps (1/4-o(1))A_R and (1-o(1))Ybar in this growing-length regime. The general condition is just Ybar/(H sqrt(L) W)→infinity, with epsilon tending to zero sufficiently slowly, not a fixed length restriction. All bit samples are realizable by actual (possibly enormous conductor) even characters via CRT as in R88. This high-probability assertion says nothing about existence of the input negative packing. R91's enormous GLOBAL rank obstruction is consistent with the small local-event covariance proved here; preserving all cycles is not required.

## 2. Smaller polynomial conductor, stronger capacity and no factor seven

For actual genuine characters, suppose every selected eligible anchor is >=N^beta for fixed 0<beta<1. Fix H>=3 independent of N. Sample T=ceil(N^(H(1-beta)) L²) consecutive integers M=1+8t, 1<=t<=T, and use the real even Jacobi character chi_M=(./M). Require all involved full rows to be coprime to M for every event. For an event involving h edges, where h<=max(H,2)=H, their actual primes exceed z and their combined support size <=2h sqrt(L). Hence the probability M is nonunit for any of them is <=2h sqrt(L)(1/z+1/T).

On the unit event, quadratic reciprocity gives chi_M(c)=(M/c) for each squarefree cofactor. Expand a basis of the event's cofactor-equation system of rank r into its 2^r Fourier parity terms. After reducing products to symmetric-difference squarefree supports d, the coefficient absolute values sum to one, the constant is 2^(-r), and every nonempty d is odd squarefree and divides the product of all involved actual cofactors. Because each a_e,b_e<=N^(1-beta), sqrt(d)<=N^(h(1-beta)). The elementary Gauss interval bound from R85 (the complete primitive character's Fourier coefficients have absolute value <=sqrt(d), and summation of the geometric-series Fourier kernel costs O(log(2d))) gives

    |E_{t<=T} ((1+8t)/d)| <= C sqrt(d) log(2d)/T = O_H(1/L).

The expanded polynomial has absolute value <=1 also off the unit event, so defining the actual event indicator to be zero there loses at most the displayed nonunit probability. Thus the actual mean differs from the fair-bit mean by O_H(1/L), uniformly over all single-edge events, pairs of edge events, and individual cycles of length <=H. The mean actual capacity satisfies E B >=(1/4-O_H(1/L)) A_R. For each edge pair, its actual covariance differs from its exact bit covariance by O_H(1/L), since the two single-event means and joint-event mean have uniform errors. Summing with nonnegative capacities, (1) gives

    Var B/A_R² <= z^(-1+o(1)) + O_H(1/L).

Consequently Pr(B < (1/4-L^(-1/4)) A_R) = O_H(L^(-1/2)). For Pi>0, the actual E Y differs from Ybar by at most O_H(Pi/L). Since 0<=Y<=Pi, excluding all samples of bad capacity loses expected mass at most O_H(Pi L^(-1/2)); therefore

    E[Y 1_{B >= (1/4-L^(-1/4)) A_R}] >= Ybar - O_H(Pi L^(-1/2))
                                      = (1-o_H(1)) Ybar,

where the final relative estimate uses Ybar>=4^(-H)Pi. An expectation of this nonnegative quantity is at most its largest value, so ONE M has BOTH capacity B >=(1/4-L^(-1/4)) A_R and surviving negative packing mass >=(1-o_H(1)) sum_C t_C 2^(-r_C) >=(4^(-H)-o_H(1))Pi. If Pi=0, the capacity bound alone follows directly from its expectation.

Replacing M by its odd squarefree kernel gives an even primitive quadratic (or principal) character of conductor <=M<=1+8T, agreeing with chi_M on all originally accepted actual units. The already accepted subcarrier can be retained verbatim after replacement; no enlargement is needed. Under the R88 exact cofactor switch its sign is -chi_M(n)chi_M(m); cycle products are unchanged. Compared with R88 this improves the simultaneous capacity from A_R/8 to (1/4-o(1))A_R, the packing factor from 4^(-H)/7 to 4^(-H), and the conductor exponent from (H+1)(1-beta) to H(1-beta) without any additional analytic input. For beta=.85, H=10, the exponent is 1.50 instead of 1.65. There is no required lower bound on Pi for this existence result (contrast the high-probability conclusion of section 1).

## 3. Local-span conductor criterion for potentially longer cycles

The preceding elementary proof only needs the largest squarefree character support in each individual event, not a common radical encompassing the entire packing. Define Delta_C=max{product of primes of v : v in V_C}, with empty product 1. An individual edge has Delta_e<=N^(2(1-beta)), and a pair event has Delta_{e,f}<=Delta_e Delta_f<=N^(4(1-beta)). There is no assertion that these event-specific bounds imply a small GLOBAL radical or rank: R91 proves exactly the opposite for sufficiently massive packings.

Consider any stated genuine packing of cycles of length H_N<=L^D (D fixed), satisfying on every positive-weight cycle

    r_C <= C0 log_2 L,     Delta_C <= N^(2kappa),             (3)

with fixed C0,kappa>=0. Use kappa_* = max(kappa,2(1-beta)), and choose T=ceil(N^kappa_* L^B) with B>C0+D+5. This is still a fixed polynomial conductor scale. All individual cycle events and pairs of edge events have sqrt(d)<=N^kappa_*, and log(2d)=O(L). The gauss interval error O(L^(1-B)) is uniform in their rank, since the absolute coefficients of the parity expansion sum to one even when rank grows. The nonunit error is O(L^(D+1/2)(1/z+1/T)); here kappa_*>0 by beta<1. In particular both errors are o(L^(-C0-3)). The same reasoning as in section 2 gives E B>=A_R/4-o(A_R L^(-C0-3)), Var B/A_R²=o(L^(-C0-3)), and the capacity-failure probability at deficit A_R L^(-1/4) is o(L^(-C0-2)). Also Ybar>=L^(-C0)Pi and actual E Y>=Ybar-o(L^(-C0-3)Pi). Removal of bad-capacity samples therefore again loses only o(Ybar), proving ONE actual character of conductor O(N^kappa_* L^B) retains ≥(1/4-o(1))A_R and ≥(1-o(1))Ybar≥(1-o(1))L^(-C0)Pi, even for these potentially polylogarithmic cycle lengths. Conditions (3) must be verified on the actual cycles before applying the theorem; neither follows merely from having a long-anchor carrier. Because each coordinate present in V_C is present in half its vectors, log Delta_C is at least half the log radical of S_C. This also shows explicitly that the support condition constrains each cycle individually, without constraining the global packing alphabet.

## 4. Scope

This is a genuine strengthening of the simultaneous conditional character transfer and an exact local-span criterion for keeping inverse-log packing mass with polynomial conductor. It does not supply the starting arithmetic negative packing, nor force the local-span flags in (3). In particular the actual signed bridge variance, actual minimum frustration, and complete fixed-even prime-prime correlation still require a positive arithmetic estimate. No strong Goldbach proof or quantitative reserve/ledger credit.

All inequalities above follow from actual capacity and exact finite bit-rank arguments, not from a random model for genuine full-row signs.

Independent finite algebra/arithmetic check completed: for each even N=100,...,1300 construct actual squarefree coprime reflected rows with both unique prime anchors exceeding sqrt(N) and with odd rows, capacity tau(n)tau(m), dropping no further rows in this fixture. A greedy spanning-forest fundamental-cycle extraction saturates edge-disjoint cycles at their minimum edge capacity (so the negative subpacking is feasible). These are finite actual reflected-pair fixtures, NOT the asymptotic R70 rough/angular carrier. On 601 graphs, 39,635 actual edges and 709 extracted cycles (315 negative), exhaustively enumerate all 64,176 cofactor prime-bit sample assignments (sum across graphs). Verified individual rank probabilities, 3,295,073 edge-pair and 611 negative-cycle-pair exact rank/covariance identities, and 810 exact variance inequalities using the actual cofactor incidence W and each finite maximum support size. All passed. This check does not infer a uniform actual arithmetic packing or asymptotic mass.

## 5. Arbitrary polylogarithmic-length simultaneous transfer in the exact bit ensemble

There is an additional strengthening for the unrestricted-conductor CRT ensemble, requiring no lower bound on Ybar or Pi. Changing one independent prime bit can change B by at most w_p=sum_{e:p in S_e} c_e, because only those edge indicators depend on it. We have w_p<=W and sum_p w_p<=2 sqrt(L) A_R. Expose the independent prime bits in any order and form the Doob martingale of B. Conditional on previous bits, its next increment has mean zero and lies in an interval of length <=w_p: the two conditional means at that bit differ by at most w_p because the remaining-bit average respects the uniform bounded difference. For a centered variable in an interval of length w, the log-mgf is at most lambda²w²/8: its second derivative is the variance under the exponentially tilted law, at most w²/4 (since the variance is no larger than the mean square displacement from the interval midpoint), and its value and derivative vanish at lambda=0. Integrating twice and then iterating the conditional mgf inequality gives the elementary lower-tail bound

    Pr(B < A_R/4 - epsilon A_R) <= exp(-2 epsilon² A_R² / sum_p w_p²)
                                  <= exp(-epsilon² A_R/(sqrt(L) W)).

The degenerate zero denominator case means B is constant. With epsilon=L^(-1/4), the last probability is at most exp(-z^(1-o(1))). For every finite packing of cycles of length H_N<=L^D (D fixed), Ybar>=4^(-H_N)Pi; the lost expectation from bad-capacity samples is at most Pi exp(-z^(1-o(1)))=o(Ybar), since z grows faster than any fixed power of L. Thus ONE exact-bit assignment (and its genuine CRT character, unrestricted conductor) simultaneously retains (1/4-o(1))A_R and (1-o(1))Ybar, removing the factor 1/7 even for ANY fixed polylogarithmic length. The transferred mass may still be extremely small when H grows; no inverse-log conclusion unless Ybar itself has that scale. Unlike section 1's stronger concentration claim about Y, this is merely existence, and unlike section 3 it supplies no polynomial conductor bound. It does not require the local-span hypotheses (3), and does not contradict R91's global-rank obstruction.
