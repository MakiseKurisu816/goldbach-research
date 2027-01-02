# R115 — Actual mixed-ratio path transversality and a relative-degree kernel

January 2, 2027; read R112 and continue from main 40894fc355f98217223b4dd087d009faffc40369. This concerns the ORIGINAL R54 angular graph, not the widened R70 >sqrt(N) chart. Actual edges are n=aP, m=bQ, n+m=N, all full rows squarefree, z-rough, target units; N even, z=exp(sqrt(log N)); short factors N^{.11-o(1)} <= a,b <= N^xi for a fixed .14<xi<1/7, long anchors N^{.86-o(1)} <= P,Q <= N^{.89+o(1)}. Each actual coherent edge has capacity c_e=N^{o(1)} uniformly and sign sigma_e=-mu(a)mu(b). Write A=sum_e c_e >> N. These are the native graph hypotheses; no assumed independence of true signs. This round gives an arithmetic local-incidence bound, removes low-relative-degree carriers at polynomially negligible cost, and proves uniform mixed-path separation. It also gives an exact large-common-divisor path sign obstruction. There is NO positive negative-cycle or bridge lower bound, no reserve improvement, no new 1+1 proof.

## 1. Weighted local row congestion, on actual arithmetic

At vertex Q orient an edge as aQ+bP=N. Fix a, so n=aQ is fixed; m=N-aQ is fixed. There are at most tau(m) actual choices of (b,P) with bP=m. Thus the total incident capacity of this row a is

    w(Q,a) <= tau(N-aQ) max_e c_e <= N^{o(1)}.

Uniformity follows from the elementary divisor bound tau(t)=N^{o(1)} for t<=N and the native per-edge bound. Aggregation of coherent edges cannot create extra row choices. In the original graph a pair of distinct anchors has at most one ordered short pair: any two solutions differ by a multiple of the other anchor because gcd(P,Q)=1, and short labels are smaller than either anchor. This uniqueness is not needed for the row estimate if capacities are already coherently aggregated.

Take any positive target-unit integer d and choose Y to be one of three actual fields on the next oriented edge: outgoing short label a, incoming short label b, or next anchor P. If d|Y, then

    Y=a:        a = 0 mod d;
    Y=b or P:   aQ = N mod d.

In the second case the solution is impossible if gcd(Q,d)>1, because gcd(N,d)=1; otherwise a lies in a unique residue class mod d. Since 1<=a<N/Q, the number of candidate rows is <=1+N/(Qd). Consequently, for every one of these fields,

    sum_{e at Q : d|Y(e)} c_e <= N^{o(1)} (1+N/(Qd)).       (1)

The estimate applies to an arbitrary genuine subgraph by deleting edges, and to the at-most-two-colour R97 refined graph using its underlying anchor Q; the sum of capacities associated with a row in a subgraph or refinement cannot exceed the original row weight.

For any integer X<=N known before sampling that next edge and any real H>=1, if gcd(X,Y)>H then some d|X with d>H divides Y. All contributing divisors are target units (since Y is), and there are <=tau(X)=N^{o(1)} candidates. Summing (1) gives uniformly in the known X and all three choices Y,

    W(Q; X,Y,H) := sum_{e at Q : gcd(X,Y(e))>H} c_e
                  <= N^{o(1)} (1+N/(QH)).                 (2)

No signs or independence of prior row fields are invoked. It is crucial that X is known before the next transition, so that the conditional law of that transition is the actual Markov transition from Q. In particular one may not apply (2) after conditioning on an entire endpoint-matched second bridge path, where the transition law has changed.

Exact two-step strengthening: along a_1P_0+b_1Q=N and a_2Q+b_2P_2=N let G=gcd(P_0,P_2). Since G is a target unit, subtract the equations mod G to obtain G|(b_1-a_2) (Q is coprime to G by the first equation). If G>N^xi, then b_1=a_2 and hence a_1P_0=b_2P_2. These two traversals represent the same physical reflected row. Thus distinct rows incident to a fixed intermediate Q cannot send their opposite anchors into the same prime-divisor block p>N^xi; more generally their opposite anchors have gcd<=N^xi. This is an exact mixed-ratio local arithmetic constraint and does not follow from a generic graph model.

## 2. Stationary all-lag transversality

Let W be the ordinary nonlazy weighted walk, D_Q=sum_{e at Q} c_e, pi_Q=D_Q/(2A). At each step conditional on its past the next edge has probability c_e/D_Q. For a history-measurable X<=N, (2) therefore bounds the conditional event by min(1,W(Q;X,Y,H)/D_Q). If the current Q has stationary marginal, average over Q and cancel D_Q:

    Pr(gcd(X,Y)>H)
       <= (N^{o(1)}/(2A)) sum_{Q in V} (1+N/(QH))
       <= N^{-.11+o(1)} + N^{o(1)}/H.                      (3)

Here |V|<=N^{.89+o(1)}, and sum_{Q in V}1/Q<=sum_{j<=N}1/j=O(log N), since vertices are distinct underlying positive integer anchors. For a split graph with at most two copies per anchor the bounds change only by a constant, provided its total capacity remains >>N. A_v=0 vertices can be discarded. This is an unconditional stationary statement under the native coherent graph hypotheses, uniform in the time index and history. For fixed H=N^delta the right side is N^{-min(delta,.11)+o(1)}.

Consequences:
* Any two short labels on distinct edges of a stationary path (including both outgoing/incoming possibilities in chronological order) have gcd<=N^delta except on probability N^{-min(delta,.11)+o(1)}. The earlier short factor is known before drawing the later edge, and the incoming short factor on the later edge is covered in (1). Same-edge short labels are already coprime. By the same argument any two anchors at distinct times have gcd<=N^delta except on the same bound; likewise any prior known short/anchor and later newly sampled short/anchor. Do not apply this to the intentionally repeated common vertex at adjacent edge incidences or to a stationary lazy hold.
* A path of k>0 actual edge transitions (k polylogarithmic, or fixed) has pairwise low-gcd short labels and low-gcd distinct-time anchors except on probability O(k^2)N^{-min(delta,.11)+o(1)}. Take delta<.11 fixed. Since native short labels are >=N^{.11-o(1)}, all 2k short values on distinct edges then are distinct, and no unordered ratio layer {(-a/b),(-b/a)} repeats anywhere along the path. This extends R112's adjacent repeated-layer obstruction to ALL temporal positions for actual stationary paths. It is NOT a claim about every cycle or arbitrary capacity packing.
* If two independently randomized paths begin at a common stationary anchor, condition on the other path's endpoint X and the first path up to its final step. The last transition of the first still has its actual law; its predecessor marginal is stationary. Equation (3) applies to the two endpoints for any positive lengths. In particular exact endpoint coincidence probability is O(N^{-.11+o(1)}), since an anchor is >=N^{.86-o(1)} and equality implies gcd=X>N^.8. The same bound holds for the success probability of any deterministic endpoint prediction f(P_0) valued in anchors, uniformly over positive lags. Thus naive independent same-endpoint bridge sampling has genuine polynomial loss: the conditional endpoint coupling of R73/R82 is essential to avoid it. High endpoint uncertainty does not imply sign variance.
* Any two endpoints of ONE stationary path share a divisor >N^delta only on negligible mass; in particular same giant-prime block is negligible at every positive lag. An inverse-log signed bridge cannot be established by looking ONLY at same-large-factor start/end carriers. The last-step argument does not require the paths to be short.

On the path-good event above, U=product_i a_i and V=product_i b_i satisfy gcd(U,V)<=product_{i!=j}gcd(a_i,b_j)<=N^{k(k-1)delta}; the elementary product bound follows prime-by-prime, and same-edge gcd=1. Hence each reduced numerator and denominator is >=N^{.11 k-k(k-1)delta-o(1)} for FIXED k. For k=5, delta=.001 gives >=N^{.53-o(1)}, already beyond the ordinary sqrt(N) rational reconstruction range. For k=10, the same delta yields >=N^{1.01-o(1)}. Thus most paths of these lengths really have large mixed rational height after cancellation. This does NOT imply their residues wrap uniformly or have opposite sign; it removes a short-height explanation for the remaining overlap failure on typical walks.

## 3. Capacity-almost-full relative-degree kernel: uniform, not just stationary

Fix epsilon>0. Iteratively remove any currently present vertex Q with current degree

    D_Q(current) < N^{1-epsilon}/Q.

Charge each removed edge once, when its first endpoint is removed. If B is total capacity removed then

    B <= N^{1-epsilon} sum_{Q in V} 1/Q
      <= O(N^{1-epsilon} log N) = o(A).

This terminates on a nonempty genuine induced weighted subgraph K with A_K=A-B and all its degrees >=N^{1-epsilon}/Q. For R97 refinement use the underlying anchor Q in the threshold and sum, at most twice the harmonic sum. Same capacity conclusion holds if A_R>>N. Every retained edge is an original actual edge with its original sign/capacity.

On K, for an arbitrary starting distribution, at every step and for every history-measurable integer X<=N, (2) divided by D_Q(K) gives the uniform conditional bound

    Pr_K(gcd(X,Y)>H | actual prior history)
         <= N^{epsilon+o(1)} (H^{-1}+Q/N)
         <= N^{epsilon+o(1)} (H^{-1}+N^{-.11+o(1)}).        (4)

Thus choose 0<epsilon<min(delta,.11) and H=N^delta to obtain polynomial transversality for EVERY initial vertex, not only stationary. A union bound applies to polylogarithmic path lengths, and all three current fields can be included. Endpoint predictor and independent-walk endpoint coincidence bounds also become uniform over starts: take H=N^.8 in (4), giving N^{-.11+epsilon+o(1)}. The integer X may even be determined by an independently sampled second path, so long as it does not change the first path's next-step law. Equation (4) is a strong anti-concentration property of actual row incidences, not a theorem of signed expansion.

## 4. Bridge functionals survive peeling and within-path localization

For k>=1 a specific weighted stationary path e_1,...,e_k has original probability

    w_G = c_{e_1}/(2A) * product_{i=1}^{k-1} c_{e_{i+1}}/D_{v_i}(G).

On K, for any retained path, both A_K<=A and D_{v_i}(K)<=D_{v_i}(G); hence w_K>=w_G pointwise. By stationarity in G at every step the probability of crossing a removed undirected edge is B/A, so total original path mass lost at length k is <=kB/A by the union bound. A path starting at a removed vertex necessarily loses an edge if k>=1.

For the principal-refined unsigned odd/even bridge J_L= sum_{u,v} min(pi_u(W^L)_{uv}, pi_u(W^{L+1})_{uv}), the endpoint measures of surviving paths increase pointwise on K. Removing those original paths can reduce this minimum sum by at most L B/A + (L+1)B/A. Therefore

    J_L(K) >= J_L(G) - (2L+1)B/A.                           (5)

Comparison concerns a common refined graph before/after peeling, not an identification of the original and split vertex sets.

For the original signed equal-length conditional bridge variance, let M_+(u,v), M_-(u,v) be the joint stationary endpoint path masses of signs + and -, respectively. Two independent paths conditional on (u,v), with endpoints drawn from their genuine stationary joint law, have mismatch probability

    V_k = sum_{u,v} 2 M_+ M_-/(M_++M_-),                     (6)

with the summand zero if both are zero. The summand is increasing in each argument, and each one-sided coordinate slope is in [0,2] (differentiate inside the positive quadrant, extend by continuity). Deleting a total path mass <=kB/A reduces V_k by at most 2kB/A, and shifting to K increases retained masses. Consequently

    V_k(K) >= V_k(G) - 2kB/A.                                (7)

The original signs are unchanged. Equations (5)-(7) also hold with the actual nonlazy walk on any genuine signed subcarrier meeting the capacity hypotheses. A genuine inverse-log bridge estimate, if ever found, survives this peeling for polylogarithmic lengths.

Moreover the common endpoint submeasure realizing J_L is dominated, on each path marginal, by that length's stationary path law; and conditional matched-path sampling realizing V_k has exact stationary path marginals. Hence one may truncate **within each path** to the high-relative-degree and low-gcd/mixed-layer-separated events of Sections 2-3, losing at most the two ordinary bad-path probabilities (or at most twice their sum, via the Lipschitz route for (6)). By (3), endpoint pairs sharing a large divisor >N^delta themselves contribute at most N^{-min(delta,.11)+o(1)} to either functional. This localizes the remaining genuine bridge target to distinct-large-block endpoints and mixed distinct-ratio, pairwise-low-gcd marginal paths, with polynomially negligible loss. It does not bound gcds across the two paths after endpoint conditioning, prove overlap of their signs, or compare their conditional laws to independent uniform residue models.

## 5. Exact mixed-path affine intercept obstruction

For an arbitrary oriented actual k-edge walk P_0 -> ... -> P_k, write a_i P_{i-1}+b_i P_i=N, U_i=product_{j<=i}a_j, V_i=product_{j<=i}b_j, V_0=1, S_0=0. Iteration gives the exact identity

    V_k P_k = (-1)^k U_k P_0 + N S_k,
    S_{k+1}=V_k-a_{k+1}S_k.                                 (8)

S_k is a signed sum of k monomials of degree k-1 in the short labels, so |S_k|<=kN^{(k-1)xi}. Each short label is odd (target N even and actual units). Thus S_k=k mod 2. If G=gcd(P_0,P_k), reducing (8) mod G gives G|NS_k and then G|S_k since G is a target unit.

In particular whenever G>kN^{(k-1)xi}, one must have S_k=0. This forces k even. From V_k P_k=U_k P_0, complete multiplicativity of Liouville, and squarefreeness of anchors,

    sigma(path) = (-1)^k lambda(U_k V_k) = mu(P_0)mu(P_k).

Thus every such path is positive after switching by the true anchor signs mu(P); odd paths are impossible. This is an exact obstruction for arbitrary MIXED ratios, not merely the same-ratio paths of R112. For common giant prime p>sqrt(N), all lengths k<=4 satisfy it for any fixed xi<1/7 and large N. If p>N^{.84+eta} for any fixed eta>0, choose xi sufficiently close to .14; then all lengths k<=7 satisfy it for large N. The two-step case has the sharper exact bound G|b_1-a_2 from Section 1. On principal-refined graph the projected path obeys the same identity, so the parity obstruction also holds there. At any lag the same-divisor endpoints have negligible stationary mass by Section 2 anyway. These are obstructions to a same-block short-overlap proof, not a new source of frustration.

## 6. Finite arithmetic audits

A deterministic independent JavaScript check built actual graphs for 451 even targets 100..1000. Included squarefree odd target-unit full rows n,m=N-n and all divisors P,Q>sqrt(N); this is a BROADER finite fixture, not the native angular/rough chart. Each actual coherent edge was assigned an integer capacity 1..7, deterministically chosen, with no effect on signs. 70,425 undirected edges and 68,501 (target,anchor) incidences were audited. For each Q, every divisor candidate integer 1<=d<=N and each of the three fields a,b,P was checked against the exact residue requirement and bound M_Q*(floor(N/(Qd))+1), where M_Q=max_a actual aggregate row capacity. All 139,592,820 weighted capacity checks passed. Every pair of incident edges was checked for gcd of its opposite anchors dividing the difference of its local short labels; 246,474 same-row pairs were included. Seeded actual paths through length 7 gave 189,420 prefix checks (93,353 involved multiple distinct ratio layers), confirming the exact integer recurrence, parity, endpoint divisor and size bound; 56,023 zero-intercept cases agreed with even parity and anchor-gauged positive sign, and 41,032 cases above the forcing threshold all did likewise. All checks passed. The proofs in Sections 1-5, not this broad fixture, establish the native asymptotic statements. No fixed-N positive odd bridge or signed mismatch lower bound was discovered.

## 7. Remaining

These estimates show the correct mixed-ratio comparison must work on a genuine high-degree, arithmetically separated kernel and exploit conditional endpoint sign overlap there. The R73/R82 conditional bridge formulation avoids a now-proved polynomial collision loss of ordinary independent paths. The full fixed-even parity-correlation lower bound remains missing. Neither high arithmetic height, near-full degree, low gcd, absence of repeated layers, nor high endpoint entropy alone supplies it. No unconditional reserve change or strong Goldbach claim.

## 8. Positive uniform arithmetic slope-overlap and determinant-nonzero cycle packing

This section goes beyond necessary obstructions: it supplies actual uniform fixed-N cycle mass with a precise **weaker-than-negative** certificate. Work on the relative-degree kernel K from Section 3. Keep fixed k, 0<epsilon<delta<.11. Let a good length-k path have all short labels from distinct steps pairwise gcd<=N^delta (same-step labels already coprime). Equation (4) and a union bound give, from **every** starting anchor u in K,

    Pr_u(path not good) <= O(k^2) N^{-min(delta,.11)+epsilon+o(1)}.

The probability of a specific actual ordered short tuple (a_1,b_1,...,a_k,b_k), from a specified starting anchor u, is at most

    N^{-k(.11-epsilon)+o(1)}.                               (9)

Indeed each step lies in one actual row a_i, whose TOTAL capacity is N^{o(1)} by Section 1; divide by D_Q(K)>=N^{1-epsilon}/Q and use Q<=N^{.89+o(1)}. Multiplying these bounds proves (9) for fixed k. The same ordered labels and start determine every successive anchor by exact affine recursion, so no missing path multiplicity. This proof does not assume independence of row labels other than the actual Markov path law.

For a fixed rational slope R=U_k/V_k in reduced terms r/s, and a good path, write U_k=g r, V_k=g s, where g=gcd(U_k,V_k). Section 2 gives 1<=g<=N^{k(k-1)delta}. For each integer g, the number of ordered factorizations of U_k and V_k into k positive integers is N^{o(1)}, by the elementary divisor bound applied to integers of size <=N^{k xi}=N^{O(1)} and fixed k. Restrictions to actual squarefree labels only remove choices. Thus at most N^{k(k-1)delta+o(1)} ordered good tuples yield the specified reduced slope. Combining with (9),

    max_R Pr_u(path good AND U_k/V_k=R)
        <= N^{-k(.11-epsilon)+k(k-1)delta+o(1)} =: B_k.    (10)

This atom bound holds uniformly for each fixed start in the actual arithmetic kernel, not a random label model.

Now draw an endpoint v from the true k-step distribution p_u(v) on K. Conditional on v, draw two independently randomized actual length-k paths from u to v. Each path marginal is the original unconditional law from u. The event both paths good and with equal slope has probability

    sum_{v:p_u(v)>0} p_u(v) sum_R (m_u(v,R)/p_u(v))^2,

where m_u(v,R)=Pr_u(endpoint=v, good, slope=R). The conditional events of different R are disjoint, and m_u(v,R)<=B_k. The summand for each v is <=B_k sum_R m_u(v,R)/p_u(v)<=B_k. Since there are at most N^{.89+o(1)} endpoints, this gives

    Pr_u(both good and same slope) <= N^{.89+o(1)} B_k.     (11)

For k=9, epsilon=.0001, delta=.0005, the exponent in (10) equals

    9(.11-.0001)-72(.0005) = .9531 > .89.

Equation (11) is then <=N^{-.0631+o(1)}; the probability either path is bad is <=N^{-.0004+o(1)}. Consequently, uniformly from **every** starting anchor of K, two conditionally endpoint-matched genuine 9-step paths have DISTINCT reduced rational slopes with probability

    >= 1 - N^{-.0004+o(1)}.                                (12)

Here and below constants and sums of polynomially small terms are absorbed by o(1). Their actual endpoint agreement implies U V' == U' V mod N since they have the same length and target-unit endpoints. Inequality of reduced rational slopes implies D=U V'-U' V is a nonzero multiple of N. This is an actual uniform mixed-ratio modular collision: it is NOT just the formal possibility of a collision when rational height crosses sqrt(N).

One can turn (12) into a positive genuine cycle packing. Let u now be stationary on K; draw the two matched paths as in (11). Their concatenation (first forward, second reversed) is a closed walk of at most 18 traversals, with signed rational multiplier U V'/(V U')!=1. In general define an oriented edge multiplier as -a/b; reversing inverts it. Multipliers multiply commutatively along concatenation, and a backtrack has multiplier 1. Decompose the closed walk into simple cycles and backtracks using only its own edge traversals; if every simple cycle had multiplier 1 then the entire multiplier would be 1. Therefore on the event (12) deterministically extract one simple cycle whose multiplier is not 1, equivalently whose cyclic determinant

    D_C = product_i a_i - (-1)^h product_i b_i

is nonzero for its length h. (All closed walks still satisfy D_C=0 mod N.) Since h<=18 and for h<=7 both products are <=N^{7xi}=o(N), the nonzero case requires h>=8. The extracted cycle is a genuine actual arithmetic cycle, not a guessed support.

Each of the two paths has the exact stationary path law as marginal, so its expected number of traversals of an undirected e is k c_e/A_K. Across both paths the expectation is 2k c_e/A_K. Extraction cannot increase edge use. Give each extracted cycle its sampling probability times A_K/(2k), summing over identical cycles. This is a feasible fractional packing in K and in the original graph, with total weight

    Pi_{D!=0, h<=18}(G) >= (A_K/18) (1-N^{-.0004+o(1)})
                         >= (A/18) (1-N^{-.0001+o(1)}).    (13)

The last bound uses the actual relative-degree peeling loss B/A<=N^{-.0001+o(1)}. More exactly the last expression is a LOWER bound, not an asymptotic equality for the maximum packing. This is genuine positive uniform capacity mass of arithmetic determinant-nonzero cycles of lengths 8 through 18. It is NOT a negative-cycle packing or a proof of positive signed bridge. A D!=0 cycle can have sigma(C)=+1, since its sign additionally requires the true Liouville parity (-1)^h lambda(product_i a_i b_i)=-1. The equality of rational slope residues does not determine that parity. This is the remaining genuinely arithmetic difference between (12) and the sign-variance lower bound.

General parameter form: on a genuine subcarrier of total capacity >>N with all anchors <=N^{alpha+o(1)}, the relative-degree kernel and corresponding proofs use 1-alpha instead of .11 and alpha instead of .89. Any FIXED k with k(1-alpha)>alpha permits sufficiently small epsilon<delta and gives a positive determinant-nonzero packing of length <=2k. For alpha=.88 this would allow k=8 IF such a heavy subcarrier has been independently established. No such narrower subcarrier lower bound is inferred here. On the original chart the unconditional 9-step proof applies under its native hypotheses.

## 9. Lazy signed bridge compatibility

The main proofs used nonlazy walks. They also localize the lazy R73 equal-length signed bridge (ordinary holding probability q fixed, holds have sign +) without pretending a hold is an actual ratio edge. The jump-chain after deleting holds is the actual nonlazy walk; the hold pattern is independent of the jump chain. Conditional on any positive number of real steps, the stationary jump-chain has the separation bound (3). For a lazy signed mismatch bridge, any contribution with gcd(start,end)>H must include at least one path with a positive number of real steps (two all-hold paths agree in sign). Each path marginal is the true lazy stationary path law, so the contribution is <=2(N^{-.11+o(1)}+N^{o(1)}/H), even if the probability of an all-hold path is not negligible. Do not count repeated hold vertices as failed transversality.

Peeling also preserves lazy bridge mass. The stationary distributions of G and K have total variation <=B/A: write d_G=d_K+(d_G-d_K) and use total degree sums 2A and 2A_K. Couple the two stationary initial anchors with disagreement probability <=B/A. Thereafter while the states agree, couple the holding decision exactly, and for a real move choose the G edge, taking the same edge in K if retained, otherwise drawing from the normalized retained edges at the state. The K real move marginal is correct because its retained probabilities are the G probabilities conditioned on retention. Continue arbitrarily after a disagreement. The G marginal is stationary and crosses a removed edge with probability (1-q)B/A per step. Thus the two full path laws disagree with probability <=(1+k(1-q))B/A. Their common path submeasure has at least this complement mass. The endpoint functions min(x,y) and 2xy/(x+y) are monotone and have coordinate Lipschitz constants 1 and 2 respectively, so this common submeasure transfers overlap/mismatch with an O(kB/A) loss. This gives the necessary lazy compatibility independently of the nonlazy pointwise path formula.

The new positive statement (13) itself uses **actual nonlazy** 9+9 traversals and remains valid regardless of lazy comparison conventions. It leaves the sign obstruction fully explicit: actual modular ratio collisions and arithmetic nonzero determinant cycles have positive mass, but positive mass of **negative** cycles has not been shown.

## 10. Independent exact audit of Section 8 and a genuine parity distinction

Enumerated all length-4 actual paths from every starting anchor for five BROADER genuine finite squarefree odd target-unit graphs N=106,134,148,178,188, with all divisor anchors >sqrt(N) and deterministic integer coherent capacities 1..3. At each target, choose the lcm L of all positive degrees, so individual path probabilities from any start have exact integer numerators on denominator L^4. Group by actual endpoint, then enumerate ordered endpoint-matched pairs with exact rational stationary pair masses, extract the first simple cycle of nonunit signed rational multiplier, and weight by A/8. Across 73,714 ordered pairs, 720 distinct-slope events occurred. All 189 actual edge-load inequalities passed exact BigInt rational checks and all extracted cycles had nonzero determinant; finite targets have no asymptotic implication. By target the distinct-slope event counts were 144,224,176,176,0. This tests the coupling/extraction/capacity mechanism, not the original-chart asymptotic exponent estimates.

Importantly, real arithmetic already exhibits both parity outcomes for D!=0:
* N=106, cyclic anchors 11,19,29, ordered labels (1,5),(1,3),(1,7). Check 11+5*19=106, 19+3*29=106, 29+7*11=106. A=1, B=105, D=A+B=106. All three edge signs are +, so this determinant-nonzero triangle is POSITIVE, not negative.
* N=178, cyclic anchors 17,23,31, ordered labels (1,7),(1,5),(3,5). Check 17+7*23=178, 23+5*31=178, 3*31+5*17=178. A=3, B=175, D=A+B=178. The first two edge signs are +, the last is -, so this determinant-nonzero triangle is NEGATIVE.

Both are BROADER finite fixtures, not the native angular/rough chart. This explicitly prevents a general arithmetic identification of determinant-nonzero support with negative-cycle support. The native positive mass theorem (13) really requires an additional parity argument to prove Goldbach's needed signed gap.
## 11. Positive high-complexity D!=0 packing after compressed-template deletion

The R103 and R106 cycle counts apply verbatim to the D!=0 class, not only to negative cycles: their use of negativity was exactly to ensure a nonzero determinant. More explicitly, A'=A/gcd(A,B), B'=B/gcd(A,B) satisfy A'-(-1)^h B'=0 mod N because all factors are target units. If D!=0 then the reduced difference is also nonzero; upon orienting B'>=A', odd h implies B'>=N/2 and even h implies B'>=N. The R106 omitted-edge reconstruction and its one/two-completion bound therefore require no sign hypothesis beyond D!=0. Similarly some short value/prime incidence atom has unbalanced forward/backward exponent, as otherwise A=B and either D=0 or N|2A impossible for target-unit A and N>2. The R103 unit-power pivot count and unique nonzero-determinant anchor reconstruction are unchanged.

For the fixed length range 8<=h<=18 of (13), all those counts are uniform with N^{o(1)} factors:
* at most N^{(m-1)xi+o(1)} cycles for <=m distinct short values, so m<=8 contributes o(A/log^B N) packed weight for every fixed B;
* at most N^{(m-2)xi+o(1)} cycles with an edge whose two short values are each exclusive to that edge, so the subfamily m<=9 with such an edge contributes negligible weight;
* using the same canonical squarefree incidence atoms g_S, R=rad(AB), G=max unbalanced atom, and E=max_i E_i the largest product of the omitted edge's two singleton atoms, R103 and R106 give <=X N^{o(1)} cycles on each of R/G<=X or R/E<=X.

Each count converts to a capacity weight bound using max_e c_e=N^{o(1)}, since the weight of each cycle in any feasible packing cannot exceed any edge capacity on it. Thus for every fixed epsilon0>0, remove the families R/max(G,E)<=N^{1-epsilon0} and the compressed short-value families above from the packing (13). The remaining feasible packing still has weight >=(1-o(1))A/18. Actual high-complexity, highly noncompressed determinant-nonzero mixed-ratio cycles of bounded length therefore occur with positive uniform capacity mass, rather than merely having a conditional parametric construction. No negative sign parity is claimed in this remaining packing. This strengthens the interpretation of (13) without invoking any new sign distribution.
