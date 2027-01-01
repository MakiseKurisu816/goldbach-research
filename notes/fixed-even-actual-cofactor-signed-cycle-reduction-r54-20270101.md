# R54 structural reduction: signed cofactor graph and arithmetic cycle obstructions

January 1, 2027. Applies to the actual expanded divisor-occurrence probability measure of [the fourteen proper Walsh moment note](../papers/gpt-zl-all-fourteen-proper-walsh-marginals-actual-giant-box-20261231/README.md), not a model of independent integer signs. The reduction isolates a new precise sufficient fixed-target arithmetic statement; it does not prove that sufficient statement, the full four-sign moment, or Goldbach.

## 1. Exact actual graph

Keep fixed target N, the central smooth weights W,v1,v2, actual ordered rows n=jr,m=ks,n+m=N, the true squarefree, target-unit and rough flags, and the original nonnegative weight. In the given giant–giant cofactor box, the long cofactors r,s are of size N^{.86} through N^{.89} with the existing strict angular support, while short j,k have exponents in (.11,.14) up to O(1/log N) from central radial changes. More generally for sufficiently large N we can use any fixed ξ>.14 (small enough that 7ξ<1) and j,k≤N^ξ, r,s≥N^{1−ξ-o(1)}.

Make a finite undirected graph whose vertices are the actual long cofactors and whose edges are the actual divisor occurrences, forgetting orientation. Sum the actual weights of both orientations if both exist, without requiring the original weights to be symmetric. Let total positive edge weight be A, as in the unsigned actual occurrence measure. Since gcd(n,N)=1 and n+m=N, gcd(n,m)=1, so gcd(r,s)=gcd(j,k)=1, and r=s would imply r|N, impossible for the target-unit long cofactor r>1.

There is at most one pair of short multipliers attached to a given ordered endpoint pair r,s: if jr+ks=j'r+k's=N, then r(j−j')=s(k'−k), so s|(j−j'); its magnitude is smaller than s. This gives j=j',k=k'. Reversal merely interchanges j,k. Hence the graph is simple after orientation symmetrization. Define the prescribed sign of its edge e by

 σ_e=−μ(j)μ(k).

This is unambiguous and equals −λ(jk), where λ is completely multiplicative Liouville, since j,k squarefree. For the actual spin χ_r=μ(r)∈{−1,+1}, the exact full Walsh moment satisfies

 ρ_N = −(1/A) Σ_e w_e σ_e χ_r χ_s,
 (1+ρ_N)/2 = (1/A) Σ_{e: χ_rχ_s≠σ_e} w_e.

Thus the missing favorable same-full-parity probability is exactly the actual weighted unsatisfied-edge mass. The proper Walsh estimates give the positive-positive probability (1+ρ_N)/4+o(1), as in the parent note. They do not replace the unsatisfied-edge mass by an independence law.

## 2. Arithmetic restrictions on every cycle

Let r_1,...,r_h be any simple cycle of h actual edges (cyclic indices), and let a_i,b_i denote the unique short multipliers at the first/second endpoint of its i-th edge, so

 a_i r_i + b_i r_{i+1} = N.

Every r_i,a_i,b_i is a target unit on the physical graph. Reducing modulo N, multiplying all h equations in ratio form and cancelling the unit product of vertices gives the exact congruence

 J ≡ (−1)^h K (mod N),   J=Π_i a_i, K=Π_i b_i.

Each a_i,b_i is squarefree, but their products need not be; the product of their Möbius signs is therefore evaluated as λ(JK), not as μ(JK). Consequently

 Π_{e in cycle} σ_e = (−1)^h λ(JK).

Call a cycle frustrated if this product equals −1. A spin assignment necessarily fails at least one edge of every frustrated cycle, since multiplying the desired equalities χ_{r_i}χ_{r_{i+1}}=σ_{e_i} would give 1=−1.

Suppose both aggregate products obey 2 max(J,K)<N; in particular this holds for all h with h ξ<1, for sufficiently large N. The congruence then forces J−(−1)^h K=0 as an integer. Odd h is impossible because J+K>0. Even h forces J=K, hence λ(JK)=1 and the cycle is unfrustrated. In particular, with the actual short angular ceiling <.14 and a fixed slight collar ξ<1/7, **every actual odd cycle has length at least 9 and every frustrated actual cycle has length at least 8**. All cycles of length at most seven are either absent or sign-consistent. The statement applies equally to weighted subboxes and does not assume random weights or a comparison to a free prime model.

For longer frustrated cycles one obtains additional actual necessary conditions, not converses. If h is even then J−K=tN with t≠0 and λ(JK)=−1, so max(J,K)≥N. If h is odd then J+K=tN with t>0 and λ(JK)=+1, so max(J,K)≥N/2. With actual multipliers bounded by N^ξ, |t|≤2N^{hξ−1}. For h=8 or 9, this produces a genuine necessary congruence and signed multiplicative condition on products of 8 or 9 short labels at a power-small multiple of the same target. It does not assert existence of such a cycle or give a sufficiency criterion for the individual edge equalities.

## 3. Two explicit sufficient signed estimates on the same graph

A fractional weight packing of frustrated cycles is a sequence τ_C≥0 over actual cycles with product σ=-1, satisfying for every actual edge e,

 Σ_{C containing e} τ_C ≤ w_e.

For any assignment of vertex spins (including the true μ), each such cycle forces at least one failed edge. Summing those inequalities, the total failed-edge weight is at least Σ_C τ_C. Hence a proof on this exact physical graph that Σ_C τ_C≥δ A for some fixed δ>0 would prove ρ_N≥−1+2δ, without any assertion about the marginal signs. This target has no overlap credit with the hard E or raw Vaughan ledgers.

Equivalently as a sufficient spectral estimate (not an assertion of equality of the two sufficient criteria), define the symmetric signed adjacency matrix B_{rs}=w_{rs}σ_{rs} and diagonal D_r=Σ_s w_{rs} on non-isolated vertices, and T=D^{-1/2} B D^{-1/2}. For the real vector z_r=√D_r χ_r of actual long Möbius spins, z^T z=2A and z^T T z/(z^T z)=−ρ_N. Thus any actual uniform bound λ_max(T)≤1−δ gives ρ_N≥−1+δ. The always-valid inequality λ_max(T)≤1 follows from

 x^T(I−T)x=Σ_{e={r,s}} w_e(x_r/√D_r−σ_e x_s/√D_s)^2≥0.

On a connected component, eigenvalue 1 occurs exactly when all cycle signs in that component multiply to +1: equality forces the vertex quantities x_r/√D_r to propagate along each edge by σ_e, and a frustrated cycle would force them all to be zero; conversely a consistent spin yields a nonzero equality vector. A quantitative weighted gap cannot be obtained merely from absence of short frustrated cycles. If some components are balanced, a componentwise or packing estimate may still be effective on positive total weight. All weights are the original physical weights, not independent margins.

An actual positive packing or nontrivial weighted spectral gap remains missing. In particular, a local short-cycle test cannot yield such a packing on this box: all candidate frustrated cycles must meet the arithmetic lower length restrictions above. This is a deterministic obstruction to a certain class of local proofs, not a lower/upper bound for the global Goldbach conjecture.

## 4. Exact low spectral moments cannot distinguish the signed graph

Let U=D^{-1/2}|B|D^{-1/2} be the normalized unsigned adjacency on the same actual weighted vertex set. Expanding traces into closed walks, every closed walk of length k≤7 has positive product of edge signs: remove repeated-vertex subwalks recursively to obtain simple cycles of length at most k and backtracking edge pairs; the former are sign-consistent by §2, and the latter have sign square one. Hence **tr(T^k)=tr(U^k) exactly for k=1,...,7**; both odd traces vanish in this range. This is true for every allowed set of nonnegative weights. Since U has eigenvalue one on every nontrivial connected component, the low normalized-adjacency traces alone cannot demonstrate a distinction between the signed and unsigned matrices. This is a precise obstruction for bounded-order trace-moment methods; it does not rule out a higher-order or other genuine arithmetic spectral-gap bound.

## 5. Exact rectangular multiplicative-character reduction and its supremum barrier

A second precise target is available on a genuine symmetric rectangular subbox. Choose fixed relative short interval I of scale J, long interval Lr of scale R, JR comparable to N, with I×Lr products strictly in (0,N) and a nonempty central sum=N region. For instance fixed shorter intervals around n,m≈N/2 ensure this. Require separable real identical weights on the two arms; do not assume arbitrary W(jr/N) factors in this way. Let f(j)=μ(j) on the genuine short rough squarefree target-unit support and g(r)=μ(r) on the genuine long rough squarefree target-unit support (or multiply by separable real weights). Shared prime factors of j,r or k,s only create actual p²|n or m, p>z; for such actual rows the ordinary p² count O(N/z+√N) and shifted fixed divisor moments absorb the removal of the coprimality mask in an arbitrary-log-small total error, as in the parent occurrence note. All factors are less than N and units. On this rectangle jr≡−ks (mod N) with both products in (0,N) is exactly jr+ks=N. Writing F(χ)=Σ_j f(j)χ(j), G(χ)=Σ_r g(r)χ(r), multiplicative orthogonality gives the exact factorized signed sum (up to the stated mask restoration)

 S_rect=(1/φ(N))Σ_{χ mod N} χ(−1)|F(χ)G(χ)|².

A direct supremum-plus-Parseval estimate gives |S_rect|≤max_χ|F(χ)|²·||g||₂². But Parseval implies that the numerical right side is at least ||f||₂²||g||₂². For nondegenerate fixed relative intervals with the indicated rough cutoff z=e^{√L}, J and R fixed powers of N, ordinary rough interval estimates (Mertens and the fundamental lemma; unit and squarefree omissions negligible) give support sizes asymptotic to constant multiples of J/√L,R/√L. Thus that generic right side is at least of order N/L. In contrast the native two-form rough sieve upper on the same real rectangle, first fixing the actual short j,k and then using their rough reciprocal sums, gives unsigned occurrence mass O(𝔖(N)N/L²), with 𝔖(N)≪log L. The generic right side alone therefore exceeds the target occurrence scale by an unbounded logarithmic factor. It does not give a nontrivial signed estimate, irrespective of how good a supremum short-character bound one proves at this level of Cauchy/Parseval. This is an obstruction to that bound, not a large lower estimate for S_rect and not a reason that a genuinely correlated weighted character estimate could not succeed.

For full arbitrary angular/radial weights, one must separately justify actual partition or Mellin separation; this exact reduction is stated only for the rectangular subbox. It complements, rather than replaces, the signed graph target on the original actual weighted box.
