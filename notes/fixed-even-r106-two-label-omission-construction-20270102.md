# R106 — Two-label omission on actual negative cycles, local gcd-assisted counts, and narrow original-angle construction

January 2, 2027. Same R54 ORIGINAL angular graph (fixed .14<xi<1/7 short ceiling, long anchors .86–.89, genuine squarefree z-rough target units, coherent actual capacities bounded N^{o(1)}, total A>>N). These are exact actual counting constraints, not a lower bound on negative cycles, odd bridges, full four-sign correlations or reserve. Principal-refined odd cycles can also be projected and counted via their uniquely determined incidence colours. No proof of Goldbach.

## 1. Erasing an entire edge costs at most two completions

Orient a negative cycle C so its global reduced forward/backward products A'=A/gcd(A,B), B'=B/gcd(A,B) satisfy B'>=A' (reverse orientation if necessary). Actual target units imply A'−(−1)^h B' is divisible by N. If h odd then A'+B'>=N, so B'>=N/2. If h even and negative then A'!=B', since Liouville of AB would otherwise be +1; hence B'−A'>=N and B'>=N.

Erase ANY edge aP+bQ=N and fix the ordered short labels of all the remaining path edges from Q back to P. Their forward/backward products are A_p,B_p; g=gcd(A_p,B_p), U=A_p/g,V=B_p/g. The exact affine recurrence yields

    B_p P = (−1)^(h−1) A_p Q + N C_p,

where C_p is the integer alternating product-of-path-labels recurrence, completely fixed by the retained labels. For a valid actual path g divides N C_p and is a target unit, so g divides C_p. If not, no path completion. Since gcd(U,V)=1, Q is in ONE residue class modulo V (modulus 1 harmless). From global products A=a A_p, B=b B_p we have B'=bV/k where k=gcd(aU,bV)>=1, and thus V>=B'/b. By genuine omitted positive edge bQ<N,

    Q < N/b <= (N/B') V <= 2V        (odd negative cycle),
    Q < V                           (even negative cycle).

Thus there are at most TWO possible positive Q in the fixed residue class for odd cycles and ONE for even negative cycles, independent of h, with NO estimate of actual sign distribution and no central assumption needed. Each candidate Q determines every path vertex by the recurrence. Reject nonintegral, nonrough, nonsquarefree, ineligible, or otherwise impossible rows. Given endpoints P,Q, actual short labels a,b on the erased edge are unique: gcd(P,Q)=1 because their full rows are target units and sum to N, and the short labels are smaller than either long anchor. The standard difference argument forces uniqueness. Principal-split labels are determined by the recovered actual cofactors. Therefore one can encode an oriented B'>=A' negative cycle by ALL its labels EXCEPT the two on one designated omitted edge, with a list of at most two possible completions. This is stronger than R103 one-variable target-congruence pivot.

On a genuine central subcarrier where the first retained path row lies in [cN,(1−c)N] with (1−c)/c<2, the odd case is also unique: the two possible positive residues Q_0,Q_0+V in (0,2V) have ratio>2, impossible at the fixed first path multiplier. The bound two remains valid on the whole original chart regardless of W's exact central support. Even without B'>=A' orientation, the central actual ratio A'/B'=product_i(n_i/m_i) lies between C^{-h} and C^h if rows have central ratio bound C; then B'>=N/(1+C^h) and Q<(1+C^h)V. This is the unoriented variant tested below.

## 2. New two-label and local incidence-radical packing obstructions

In R103's distinct VALUE count, for any fixed equality pattern with m distinct short values and an edge whose two values occur nowhere else, omit that edge. The remaining m−2 values suffice, each <=N^xi. There are at most (2h)^{2h} patterns and h possible designated edges; orientation convention merely restricts candidates. The two-completion theorem bounds the number of actual negative cycles of such patterns by

    N^((m−2)xi+o(1))

for fixed h and also h=(log N)^{o(1)}. Thus ANY m<=9 pattern with such an edge carries negligible o(A/log^B N) fractional packing for every fixed B, since 7xi<1. This is strictly stronger than R103's m<=8 generic obstruction, on the stated two-unique-values chart. It does not eliminate all nine-value patterns. A fixed monomial parameter family likewise loses both independent parameter variables exclusive to the omitted edge, if all remaining labels determined by the other variables; exponent sum of the remaining parameter sizes bounds the family. Do not count repeated variables elsewhere as erased.

Use the canonical squarefree incidence atoms g_S of R103 (product of actual primes appearing in exactly the subset S of the 2h short slots). Let R=product_S g_S=rad(AB), where A,B are the full directional label products. For edge i let E_i be the product of its two singleton atoms (short primes occurring exactly in that one slot). No nontrivial atom can overlap the two slots of one edge only, because incident a_i,b_i are coprime. Every remaining atom meets a retained path slot and determines its contribution to all retained path labels. Erase an edge maximizing E_i. If R/E_i<=X<=N^C0 for fixed C0, count remaining atoms by their squarefree radical <=X and prime-to-slot-subset assignment. Since prime factors>z=exp sqrt(log N), there are <=C0 sqrt(log N) such primes and <=2^(2h) incidence classes, so assignment count exp(O_C0(h sqrt(log N)))=N^{o(1)} for h=o(sqrt(log N)); choosing omitted edge costs N^o. Each retained label list costs at most two completions by section 1. Consequently for ANY targets in this length regime,

    # actual negative cycles with R/max_i E_i<=X <= X N^{o(1)}.

No root count or large target prime divisor assumption is required for this estimate. At inverse-log mass scale, after negligible removal one must have R/max_i E_i>N^(1−epsilon) for every fixed epsilon>0. Combine separately with the R103 single-largest-unbalanced-atom bound R/G>N^(1−epsilon) on its valid length regime to obtain R/max(G,max_i E_i)>N^(1−epsilon). Capacity per cycle <=N^{o(1)} by the actual edge cap, which converts the count into the claimed weighted packing obstruction. This is local to each actual cycle, not a global alphabet claim.

## 3. Gcd-assisted extra pivot on overlapping prime patterns

For two adjacent actual edges i,i+1 let H_i=gcd(a_i,b_{i+1}). Modulo H_i their equations give b_i P_{i+1}=N=a_{i+1}P_{i+1}, and the shared anchor is a unit modulo H_i (since H_i divides a_i, target-unit rows and their reflection exclude p from both endpoints). Hence

    H_i | (b_i−a_{i+1}).

This is a genuine additional congruence not merely the closed product congruence modulo N. If b_i and a_{i+1} have an incidence atom T dividing exactly one of them, it is coprime to H_i because H_i's primes are absent from both inner labels. Erase a different edge j (outside i,i+1), whose exclusive product is E_j. Fix all atoms except T and the two omitted singleton atoms. H_i and both inner coefficients apart from T are then fixed and units modulo H_i. Thus the displayed inner congruence specifies T in one residue class modulo H_i. If T<=Z and H_i>=Y, at most 1+Z/Y possible T (take positive integers), then all retained path labels known and section 1 applies.

For cycles with R/(E_j T)<=X<=N^C0, count remaining atoms as above, choose T's incidence subset and j,i with N^o costs. In h=o(sqrt(log N)):

    # actual negative cycles in this chart <= X(1+Z/Y) N^{o(1)}.

With actual edge capacity bounds this rules out inverse-log packing wherever the displayed exponent is strictly below one. Several such pivot congruences may be iterated if in a specified order each modulus and coefficient is fixed by already chosen atoms, never double-counting erased singleton variables; the bound gains the product of corresponding (1+Z/Y). If inner labels identical there is no differing atom and no gain; if outer gcd small, no strong saving. This is a concrete additional arithmetic obstacle to recycled-prime cycle constructions, not a claim that the actual graph enforces those overlaps.

## 4. Narrow constructive sufficient chart at hard N=2p

Take N=2p with p a sufficiently large odd prime, J=(N/2)^(1/9), epsilon=1/10000. Suppose eighteen pairwise distinct odd primes a_i,b_i, i=1..9, lie in [J(1−epsilon),J(1+epsilon)], and their two products satisfy A+B=N exactly. Define the alternating R55 C_i=sum_{j=0}^8 (−1)^j (product_{k<j} b_{i+k})(product_{k>j} a_{i+k}), cyclic indices. Then a_i C_i+b_i C_{i+1}=N identically. Since each degree-eight term divided by J^8 differs from 1 by at most (1+epsilon)^8−1, and there are nine terms with alternating signs adding to 1, we have

    |C_i/J^8−1| <= 9((1+epsilon)^8−1) < .01.

Consequently all C_i positive, both incidence rows are in (.49N,.51N), and their long exponents relative to N and their own full rows tend uniformly to 8/9, within (.86,.89); short exponents tend to 1/9, within (.11,.14). All orders of the two prime lists enjoy this deterministic central and original-angle property. All C_i odd (nine signed odd terms) and <p for large N, so target units automatic; short labels units likewise. Distinct C_i automatic: if C_i=C_j, the path of length k<=8 from one to the other yields N divides A_path−(−1)^k B_path by target-unit cancellation; its magnitude <N for large N, so zero, impossible for odd k or even k with disjoint prime factors. The short primes exceed native z for large N.

Therefore the remaining EXACT arithmetic sufficient conditions for each such tuple to be a genuine original physical odd negative cycle are that all C_i squarefree and z-rough, and coprime to their incident short labels a_i,b_{i−1}. Under these, every edge pair is squarefree, target-unit, and sign −1, so odd negative; require original smooth weights positive on the corresponding narrow central-angle region to contribute. This is a valid finite-parametric reduction for hard targets, with eighteen independent labels rather than the compressed impossible charts. Availability of such A+B decompositions uniformly, all remaining anchor conditions, and enough weighted disjoint cycles at fixed N are NOT shown. For a good-cycle family of M distinct cycles with every used edge capacity >=w and each used edge in <=D cycles, feasible packing >=Mw/D by assigning w/D per cycle. A crude degree count for this prime-label chart only gives D=O((J/log J)^7): one outgoing short prime and at most boundedly many eligible opposite prime divisors of its full reflected row, then last edge unique. This alone is far too weak to infer inverse-log packing from mere tuple occurrence. No asymptotic existence or publication of a new large physical cycle asserted.

## 5. Exact finite audits

Using the fully certified ORIGINAL-angle R55 N=3873772015544683526295756388579622696688175362515224954 and its 18 labels, for each of nine omitted edges independently compute the reduced path recurrence and unique start residue. In each orientation enumerate every positive start below V(1+(3/2)^9), 39 or 40 choices per path (353 total). Test exact recurrence integrality, positivity, .4N.. .6N central rows, target units, distinct anchors, original .86.. .89 long and .11.. .14 short integer-power inequalities, and solve unique closing short labels. Exactly one candidate survives for EACH omission, always the already-certified original path and edge; no new cycle. This is an actual original-angle numerical audit of the path-completion reduction, not broader fixture extrapolation. The exact arithmetic theorem proves the stronger oriented bound without enumeration.

Separately checked 1,701 even targets 100..3500 with central .4–.6, squarefree odd target-unit full rows and unique giant-prime anchors >sqrtN, broader finite chart only. Among 65,393 coherent edges a greedy forest extracted four fundamental cycles, two negative; all six removed-path congruences, closing solves and complete candidate counts passed. These fixtures do not supply an asymptotic lower.

## 6. Remaining

Two-label omission and repeated-prime local congruences strengthen the actual original-angle counting barriers, and the explicit 9-prime-per-arm template isolates a narrower arithmetic construction for hard targets. No uniform odd overlap or negative mass is proved. No selected/unconditional ledger gain or 1+1 proof.
