# R109 — Odd target-character phase obstructions for original-angle signed and odd packing

January 2, 2027. Same genuine R54 original expanded divisor-occurrence graph with aP+bQ=N, actual squarefree z-rough target-unit full rows, z=exp(sqrt L), L=log N, short a,b<=N^xi for fixed .14<xi<1/7; sign sigma=−mu(a)mu(b). Positive weights and actual orientation aggregation unchanged; total A>>N. New necessary harmonic prime-character conditions for proposed SIGNED negative packing as well as principal-refined odd bridge. They do not prove these conditions uniformly, a positive packing, full joint correlation, reserve gain, or Goldbach. All finite arithmetic below respects actual rows, and no independence assumption on row signs/factors enters.

## 1. Exact phase gauge of any odd TARGET character

Let chi be any Dirichlet character modulo d dividing N with chi(−1)=−1, even of higher order, not necessarily real. All actual factors are d-units. Set f(P)=chi(P), epsilon(a)=mu(a)chi(a). Because n+m=N, chi(a)chi(P)=−chi(b)chi(Q) and

    sigma_e f(P) conjugate(f(Q)) = conjugate(epsilon(a)) epsilon(b).

Thus the signed chord defect |f(P)−sigma_e f(Q)|=|epsilon(a)−epsilon(b)|. Because squarefree a gives epsilon(a)=product_{q|a}(−chi(q)) in unit circle, telescoping unit products gives

    |f(P)−sigma_e f(Q)| <= sum_{q|ab}|1+chi(q)|.

For an arbitrary finite signed weighted graph and unit-modulus complex f, choose a common random diameter direction, and take spins sign(Re(e^{iθ} f(P))). For two unit phases f(P),sigma_e f(Q), the probability their rounded signs differ is their smaller angle delta divided by pi; this follows by the measure of directions separating the two phases (two intervals each length delta). Since sin(delta/2)>=delta/pi, this failure probability is <=half their chord distance. Expected failed weight bounds the minimum F_*(G); hence

    F_*(G) <= (1/2) sum_e c_e sum_{q|ab}|1+chi(q)|.          (1)

Every negative-cycle feasible packing is <=F_* by charge to failed edges. This is an upper obstruction, not a lower gap estimate.

For unsigned odd cycles take desired sign all-negative instead; then (−1)f(P)conj f(Q)=chi(b)/chi(a). The same rounding argument gives unsigned nonbipartiteness and fractional odd packing at most (1/2) sum_e c_e sum_{q|ab}|1−chi(q)|. The R97 principal refinement keeps the same f(P) on either split vertex and preserves each edge once, so this also upper bounds its odd packing. Combining with R97's actual bridge certificate gives

    A J_ell/(2ell+1) <= Pi_odd(refined) <= (1/2) sum_e c_e sum_{q|ab}|1−chi(q)|.

No assumption that all-negative switched signs hold on the original graph; here all-negative is the explicitly chosen unsigned odd-cycle test.

## 2. Native positive CRT weight carries harmonic prime separation

Use the original native two-form positive upper bound per ordered short factors (a,b) as in R55/R54, O(S(N)N/(ab L))+N^{o(1)} uniformly in the containing angular ranges, including radial weights. For any bounded nonnegative score t(q) on rough primes q<=N^xi, put T(a)=sum_{q|a}t(q). Enlarge the nonnegative harmonic sum over physical labels to all squarefree integers composed of primes z<q<=N^xi. Its harmonic mass H=product(1+1/q) << sqrt L by Mertens. Exactly under this enlarged harmonic measure

    sum_a T(a)/a = H sum_q t(q)/(q+1).

Thus summing the native positive upper over a,b yields

    sum_e c_e [T(a)+T(b)]
       <= C A sum_{z<q<=N^xi} t(q)/q + N^{2xi+o(1)}.

The discrepancy counts only original short values <=N^xi and their bounded score O(sqrt L), not arbitrarily enlarged support. The enlarged independent measure is solely an upper-bound calculation on a nonnegative score, not a model for actual factors or signs. Constants depend on original smooth weights; A comparable to S(N)N with S(N)>>1.

Apply t_+(q)=|1+chi(q)| and t_-(q)=|1−chi(q)|. Write H_±(chi)=sum_{z<q<=N^xi}|1±chi(q)|/q. Then

    F_*/A <= C H_+(chi)+N^{2xi−1+o(1)},
    Pi_odd(refined)/A, J_ell/(2ell+1) <= C H_−(chi)+N^{2xi−1+o(1)}.

The refined odd packing also projects to a negative packing of equal mass upstairs as R97, hence must obey BOTH signs' necessary conditions. Every uniform inverse-log negative packing lower implies H_+(chi)>>L^-B for EVERY odd real or complex target-dividing character; analogous odd lower needs both. This makes explicit a potential actual arithmetic bottleneck even on targets whose only odd characters have order>2. Defect being large is NOT sufficient for packing.

## 3. Quadratic phase version with exact cancellation in the enlarged score

Let theta_q be the principal real argument of −chi(q) (at −1 choose pi). For each squarefree a, epsilon(a)=exp(i sum_{q|a}theta_q). Exact chord squared <=[sum_{q|a}theta_q−sum_{q|b}theta_q]^2. The actual normalized signed spectral gap is bounded above by the Rayleigh quotient of f, namely sum_e c_e |f(P)−sigma f(Q)|²/(2A). Complex f is permitted for real Hermitian adjacency because real/imaginary parts split the exact Dirichlet forms and norms.

Use the same nonnegative native CRT upper and harmonic enlargement as in section 2. In the enlarged measure the two arm prime inclusion indicators I_q,J_q are independent with same probability 1/(q+1) and independent across q. Consequently mean cancels EXACTLY in the squared difference and

    E[(sum_q theta_q(I_q−J_q))²]
       = 2 sum_q theta_q² q/(q+1)².

Multiplying by H²<<L cancels the native L divisor. The error on actual rows is N^{2xi+o(1)} times O(L) from the rank bound, still N^{2xi+o(1)}. Thus

    gamma_signed <= C sum_{z<q<=N^xi} theta_q²/q + N^{2xi−1+o(1)}.

No squared first-moment loss! The random phase rounding plus weighted Cauchy also gives F_*/A <= C sqrt(sum theta²/q+N^{2xi−1+o}). Use whichever is better between this and L1 above. For unsigned odd graph or principal refinement, replace theta_q by principal arg(chi(q)), and apply the same phase vector f(P) to its actual split vertices (degrees aggregate exactly). This produces necessary quadratic phase separation for every odd target character if claiming a localized normalized gap; if applying on smaller subgraphs, replace A by their actual capacity and keep original numerator bound. No sign expectation, weak-to-strong or reserve transfer inserted.

## 4. The real character consequences: substantial classical prime-distribution prerequisite

For real odd chi, sign of every actual cycle satisfies chi(AB)=chi(A/B)=(-1)^h by the target congruence. Its prescribed signed product is (-1)^h lambda(AB). Therefore a negative cycle has

    product over all short PRIME OCCURRENCES (−chi(q)) = −1.

Equivalently the number of occurrences with chi(q)=+1 is odd, including for EVEN negative cycles! This is stronger than merely requiring a nonresidue on odd cycles. Every negative cycle contains at least one actual residue prime; every odd cycle contains at least one nonresidue prime (odd count by chi(AB)=-1). Thus odd negative contains both. Charge packed cycles to incident actual edge for each condition separately, or use the exact real gauge with vertex spin chi(P), which fails only edges whose cofactor epsilon values differ. For Legendre chi modulo a prime divisor p≡3 mod4, prime residue and nonresidue harmonic masses R_p and M_p over (z,N^xi] satisfy

    Pi_neg/A <= C R_p + N^{2xi−1+o},
    Pi_odd(refined)/A <= C min(R_p,M_p) + N^{2xi−1+o}.

An inverse-log lower therefore needs at least c L^-B harmonic mass in these required categories, hence at least c z L^-B DISTINCT rough primes of each required category since q>z. R91's actual per-prime incidence bound alternatively implies enormous support even without the native CRT harmonic estimate. These necessities make no claim about any counterexample prime.

In particular for hard N=2p, p≡3 mod4, even EXISTS a negative cycle for every sufficiently large p would imply least prime quadratic RESIDUE <=(2p)^xi, with xi<1/7; uniform odd positive bridge also implies least odd prime quadratic NONRESIDUE <=(2p)^xi. These would give exponents below the classical general Linnik–Vinogradov 1/4+epsilon prime residue bound and Burgess 1/(4 sqrt(e))+epsilon≈.15163 nonresidue bound on this prime class. The stronger harmonic rough-prime prerequisites are not supplied by those results. For primary literature see Pollack, Bounds for the first several prime character nonresidues (https://www.pollack-math.net/hudson.pdf), introductory discussion and Theorem 1.3 (prime residues), and Basak–Berndt–Zaharescu, Distributions associated with small quadratic non-residues and their partitions (https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/distributions-associated-with-small-quadratic-nonresidues-and-their-partitions/33B7B8E394F7EB99757D42F21B381B61), §1.2 (classical nonresidue bound). This is a mathematical implication, not an assertion that the proposed graph approach logically requires some particular method, nor a claim of currently verified exceptional primes. A direct Goldbach proof need not show this signed MINIMUM frustration/packing condition. GRH or sufficiently strong uniform prime-character distribution could address this prerequisite, not by itself the actual fixed-row odd cycle existence.

Literature reconnaissance also located Howe–Huffman–Kohlmeyer–Kruer, Two smooth summands for every large integer, Nov 2026 (https://hexagonmath.org/2611.00787v1). Its stated proof uses a claimed uniform Dirichlet zero-free halfplane Re s>7/8; do not regard that premise or result as independently verified consensus. Even assuming its smooth-summand conclusion, the R106 construction needs balanced disjoint rough squarefree short factors, actual anchor integrality/roughness and weighted packing; mere smooth additive representation supplies none. No result of that preprint used in the proofs above.

## 5. Exact original-angle physical and enlarged harmonic audits

The fully certified R55 finite physical nine-cycle target has actual odd prime divisors 307 and 6247 (trial division verifies both prime, exact N mod p zero). For chi Legendre mod 307, its eighteen distinct short prime labels have 9 residues and 9 nonresidues; mod 6247 they have 11 residues and 7 nonresidues. Both required parities odd. For each divisor, 5 is a primitive root by exact full modular log table, so choose the primitive complex character exponent of that root; it is odd. Exact modular exponent tests verify all nine phase gauge identities for each divisor. Enumerate the full 2(p−1) half-circle rounding cells exactly: 612 cells mod 307 give total 2,820 failed edges (minimum three); 12,492 cells mod 6247 give total 31,524 failures (minimum one). The exact totals match the angle/diagonal rounding formula. These are on the existing certified physical cycle, not new graph mass or an original-angle asymptotic lower.

For each divisor and each sign mode, take ten distinct rough test primes 5,7,11,13,17,19,23,29,31,37 (finite small fixture independent of asymptotic z), angles represented as integers in units 2pi/(p−1). Exhaustively enumerate both harmonic subset arms (1,024 per arm, 1,048,576 pairs per mode), multiply by common denominator (product q)^2 and compare exact integer squared-difference sum to the stated Bernoulli variance expression. All 4,194,304 pair evaluations agree exactly. This audit validates only the enlarged harmonic identity; not actual row independence.

## 6. Unresolved

The new necessary target-character separation is a substantial additional arithmetic prerequisite, including for even negative cycles and complex odd target characters. It does not establish any uniform separation, negative-cycle packing, odd bridge overlap, full fixed-even joint sign or literal prime pairs. No unconditional reserve or selected ledger change and no publication claim.
