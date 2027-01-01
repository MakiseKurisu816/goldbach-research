# R73 — conditional two-bridge certificate and canonical full-row positive contraction

January 1, 2027. Same actual R67/R70 fixed-cut canonical all-core quotient. Below are exact new finite weighted graph and arithmetic incidence reductions. No uniform arithmetic bridge variance, spectral gap, minimum-frustration lower, or literal prime-pair bound is proved. All actual weights and signs are retained. In particular the results do not resolve strong Goldbach.

## 1. Conditional bridge pairs remove the stationary return penalty

Let H be any genuine retained coherent signed quotient (also any induced positive-capacity subgraph), with total unordered capacity A_H>0, positive edge capacities c_uv, signed edge labels sigma_uv∈{±1}, degrees d_u=Σ_v c_uv, and stationary distribution pi_u=d_u/(2A_H). Use the LAZY unsigned and signed transitions P=(I+D^{-1}C)/2 and S=(I+D^{-1}C_sigma)/2, where C_uv=c_uv and C_sigma,uv=sigma_uv c_uv. A holding step has sign +1 and is not a physical edge traversal. Non-holding transitions have the actual edge sign. Both P,S are self-adjoint in the weighted Hilbert space with measure pi; S is a real signed contraction with spectrum in [0,1]. For each u,v such that P^ell_uv>0,
 m_ell(u,v) = S^ell_uv/P^ell_uv
is exactly the conditional mean sign of a length-ell lazy path given its two ordered endpoints. This follows by expanding the two matrix products over identical path supports. The ratio is omitted when P^ell_uv=0, in which case also S^ell_uv=0. Define
 V_ell = Σ_{u,v} pi_u P^ell_uv (1−m_ell(u,v)^2),   0≤V_ell≤1.
This is the stationary endpoint-weighted conditional sign variance, involving only actual edge walks, not a model for the row signs.

Sample a stationary length-ell lazy path X; conditional on its ordered endpoint pair (u,v), sample a second path Y independently according to exactly the same lazy bridge law from u to v. Both marginal path laws are precisely the original stationary path law: the second is obtained by first sampling the original endpoint distribution pi_u P^ell_uv, then its original conditional law. Conditional on endpoints the two signs are independent with mean m_ell. Thus the probability their signs disagree is V_ell/2. On a disagreement concatenate X with reverse Y, giving a sign-negative closed walk of at most 2ell physical edge traversals, after deleting all holds. Decompose by repeated vertices and backtracks. At least one negative simple cycle remains because signs multiply and backtracks are positive. Choose one deterministically among these cycles; extraction cannot increase any edge load.

Every original unordered edge e is traversed with probability c_e/(2A_H) on each marginal lazy step. Thus the expected combined load over the two ell-step paths is exactly ell*c_e/A_H. Assign each disagreeing path pair packing mass (A_H/ell) times its probability and extract the chosen negative cycle. The total assigned load on each e is at most c_e. The resulting genuine feasible fractional negative-cycle packing consequently satisfies
 Pi_{<=2ell}(H) >= A_H V_ell/(2ell).                         (1)
This is an actual capacity certificate on the quotient, not an upper bound on arbitrary packings. Unlike R67's unconditional stationary closed-walk sampling, it never multiplies by the small return probability. Conditioning on the SAME ENDPOINTS uses exactly matched bridge laws and therefore preserves both stationary marginals and congestion; conditioning directly on NEGATIVITY instead would not have this property, and is not used.

In particular if a genuine subgraph H has A_H/A≥(log N)^(-D), and V_ell≥(log N)^(-B) at some ell≤(log N)^C with fixed finite D,B,C, then (1) gives inverse-log negative packing mass. R67's direct complete-row true-spin bound then gives 1+rho_N≥A_H V_ell/(ell A) and strictly positive ++ full-row sign capacity once the earlier arbitrary-log-small full-row one-arm moments are used. This does not by itself yield any literal prime pairs.

## 2. Endpoint predictor formulation and monotonicity

Write p_+ and p_- for the positive and negative path masses at each endpoint pair: p_++p_-=P^ell_uv and p_+−p_-=S^ell_uv. Then p_+ p_-/(p_++p_-) is the actual local sign collision weight and
 V_ell=4 Σ_{u,v} pi_u p_+ p_-/(p_++p_-).
Also the minimum endpoint-only sign misprediction probability for a stationary path is
 Xi_ell=Σ pi_u min(p_+,p_-)=½(1−Σ pi_u |S^ell_uv|).
Since for 0≤a≤b one has a/2≤ab/(a+b)≤a, exactly 2Xi_ell≤V_ell≤4Xi_ell. Thus an inverse-log amount of unavoidable endpoint-only sign uncertainty suffices. Neither independent row signs nor independent physical paths are assumed; the only independence is the deliberately sampled conditional bridges.

Both Xi_ell and V_ell are nondecreasing. For the first, triangle inequality and stochasticity give Σ_v |S^{ell+1}_uv|≤Σ_w |S^ell_uw| for each u. For variance, use matrix multiplication: m_{ell+1}(u,v) is a convex combination of m_ell(u,w)·s(w,v), with nonnegative weights P^ell_uw P_wv/P^{ell+1}_uv and single-step sign s=+1 for holds, sigma otherwise. Squared Jensen and sum against P^{ell+1}_uv yield
 Σ_v P^{ell+1}_uv m_{ell+1}(u,v)^2 ≤ Σ_w P^ell_uw m_ell(u,w)^2.
This proves the claimed monotonicity, including zero transition entries.

Explicit 2-step test for distinct endpoints u,v: paths with exactly one hold and one true edge contribute mass c_uv/(2 d_u) with sign sigma_uv (zero if no edge); two true transitions through w contribute c_uw c_wv/(4d_u d_w) with sign sigma_uw sigma_wv. The two-hold term exists only u=v and then sign is +; two-step returns also have sign +. Splitting these actual positive weights by their sign and inserting in V_2 gives a genuine triangle/4-cycle overlap certificate. No such overlap lower is asserted for the actual arithmetic carrier.

For any spin, a disagreement of the two path signs requires at least one failed non-holding edge somewhere in the pair, since the endpoint spin product cancels in the sign comparison. The expected combined failed-edge count is ell*F/A_H. Consequently V_ell/2≤ell F/A_H for every spin and (1) is consistent with the minimum frustration bound. This also gives a direct proof of the full-row sign implication without explicitly storing the cycle packing.

## 3. Equivalence to the R70 localized signed-gap target, no unsigned mixing required

Let gamma=1−lambda_max(T_sigma)>0 on H, with T_sigma=D^{-1}C_sigma the nonlazy signed transition. Its normalized signed eigenvalues are in [−1,1]. Hence S=(I+T_sigma)/2 is positive semidefinite and its operator norm on L²(pi) is at most 1−gamma/2. Weighted Cauchy gives
 Σ_{u,v} pi_u |S^ell_uv|
 ≤ [Σ_{u,v} pi_u pi_v]^(1/2)
   [Σ_{u,v} pi_u |S^ell_uv|²/pi_v]^(1/2)
 = ||S^ell||_HS ≤ sqrt(|V_H|)(1−gamma/2)^ell.
Since |S^ell_uv|≤P^ell_uv, V_ell≥1−Σ pi|S^ell_uv|. Choosing ell=ceil((2/gamma) log(2 sqrt(|V_H|))) (or larger) yields V_ell≥1/2, including gamma=2 by direct inspection of S=0. No unsigned mixing, lower bridge probability, minimum degree, or partition-expansion hypothesis is used. All steps remain valid for arbitrary finite positive degree measure. It follows from R70's localized coarea theorem (if F_*(G)≥delta A_R then some induced H has A_H≥delta A_R/2 and gamma_H≥delta²/32) that an inverse-log minimum frustration lower is equivalent, with explicit polynomial-log losses, to inverse-log conditional bridge variance on some induced genuine inverse-log-capacity subgraph at polynomial-log length. The reverse is (1) plus the negative-cycle charging bound. This supplies a new route around the sparse stationary-return obstruction; it does not establish the arithmetic lower required by either criterion.

## 4. Exact arithmetic sign of a path

For the canonical fixed-cut graph, each nonholding edge P,Q corresponds to one true full pair n,m (up to orientation), with sign −mu(n)mu(m)mu(P)mu(Q). Along a path with h actual edges, its sign equals
 (−1)^h mu(P_start)mu(P_end) Π_{i=1}^h mu(n_i)mu(m_i),
because every interior macro-core sign cancels. Thus conditional sign comparison between endpoint-matched paths is an exact parity comparison of full-row signs, without requiring intersections of tiny-factor variants. Holds are harmless. The path law still uses actual nonnegative capacities. No individual factor or full-number sign has been replaced by a random variable assumed independent.

## 5. Canonical full-row incidence and a positive contraction norm target

Now specialize to the R70 canonical all-core graph on retained full pairs. Use both orientations of each genuine full pair; each oriented row n has weight a(n)=c(n,N−n)=a(N−n), and its finite nonempty genuine eligible divisor set C(n). This defines an oriented row Hilbert space with squared norm Σ_n a(n)|h(n)|². The core Hilbert measure is d(P)=Σ_{n:P∈C(n)} a(n)/|C(n)|, equal to the actual canonical graph degree because its pair capacity is split uniformly over C(n)×C(N−n). Both total measures are 2A_R.

Gauge the core spins by mu(P), which changes the edge sign to −mu(n)mu(N−n); this is an orthogonal conjugation in the degree-weighted space. Define
 Jf(n)= (1/|C(n)|) Σ_{P∈C(n)} f(P),
 J*h(P)=d(P)^{-1} Σ_{n:P∈C(n)} a(n)h(n)/|C(n)|.
Then J is a contraction by the exact weighted Jensen inequality, and J* is its Hilbert adjoint. Define the actual signed reflection R h(n)=−mu(n)mu(N−n)h(N−n). It is a self-adjoint involution because a(n)=a(N−n), the rows squarefree, and reflection exchanges retained pairs. Let R_0 similarly reflect with sign +. Direct expansion over genuine pairs proves
 T_g=J*R J,   T_unsigned=J*R_0 J.                           (2)
For example the n term in (2) contributes a(n)/(d(P)|C(n)||C(N−n)|) times the actual gauged edge sign to each opposite core. This is the literal canonical weighted graph action.

Put B=(I+R)/2, the orthogonal projection onto +1 signed-reflection space, and C=JJ*, a positive semidefinite reversible Markov contraction on full oriented rows. The normalized signed gap gamma is the smallest Rayleigh ratio of I−T_g. The exact energy decomposition is
 I−T_g=(I−J*J)+2J*(I−B)J.
Both summands are PSD, so
 I−J*BJ <= I−T_g <= 2(I−J*BJ)
as quadratic forms. With beta=1−||BJ||²=1−||BCB|| (BCB positive semidefinite), this gives sharp up-to-factor-two comparison
 beta <= gamma <= 2 beta.                                  (3)
Indeed (BJ)*(BJ)=J*BJ and (BJ)(BJ)*=BCB have identical nonzero squared singular values. Thus the positive weighted signed-reflection compression BCB on ACTUAL full rows is an exactly equivalent spectral norm target, not a heuristic comparison of unrelated matrices. It may help analyze co-core overlaps using the natural full-number row rather than the physical long-vertex graph. It does not prove a positive norm deficit.

More concretely the first summand's quadratic form equals Σ_n a(n) Var_{P uniform in C(n)} f(P), with variance interpreted as mean |f−mean f|². The second summand equals twice ||(I−B)Jf||². A near-extremal signed mode must simultaneously be nearly constant across eligible core choices for nearly every weighted full row, and nearly satisfy Jf(n)=−mu(n)mu(N−n)Jf(N−n). This is a quantitative quadratic-form version of R70's discrete near-balanced consistency. Conversely these two exact residuals control the whole signed Rayleigh quotient. There is no assertion that incidence C alone must mix enough to force a sign lower; in particular if full rows were all opposite-sign, the constant vector would satisfy both zero residuals. 

## 6. Remaining arithmetic task

The bridge certificate (1), monotone conditional sign variance, and positive contraction norm deficit (3) are mathematically exact in the actual coherent quotient and bypass the numerical return-loss phenomenon of R67 for the certificate construction. The R70 unsigned short-cycle packing does not by itself ensure V_ell>0, and (3) does not supply an arithmetic norm deficit. The actual inverse-log conditional sign variance or localized normalized gap remains open; no same-sign quantitative ledger gain or Goldbach claim follows without it.
Independent finite algebra sanity check (synthetic only): 100 deterministic weighted signed graphs on 3–5 vertices, lazy paths of lengths 1–4 (400 graph-length cases), exact rational BigInt enumeration of stationary path masses and endpoint-conditioned sign-pair loads. Verified disagreement mass = V_ell/2, Xi_ell and V_ell monotonic, 2Xi_ell≤V_ell≤4Xi_ell, and every expected disagreeing-pair edge load ≤ell c_e/A_H. All checks passed. No synthetic graph is treated as actual arithmetic evidence; the analytic identities above cover all finite coherent weighted graphs.
