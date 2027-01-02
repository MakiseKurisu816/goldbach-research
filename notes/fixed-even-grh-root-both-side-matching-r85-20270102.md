# R85 — Both-side-selected joint congruences, sharpness, and a genuine projective triple mask

January 2, 2027. Same conditional rank-four D/O positive fourth-norm endpoint as R73–R82. The pointwise absolute off-kernel envelope after summing geometric moduli requires a genuine representation cross-pair count saving >11/384. These are arithmetic counting results on actual support, not a signed trace estimate, no claim of generic flags, no change to unconditional reserve or all-target gap.

Fix distinct heavy primes k1,k2~K, R=k1 k2, H=N^t<<K, T~KH. All actual h slots are bounded by CH and nonzero. For a representation with slots A=h1, B=h1', c=h2, z=h2', write x=k2 A−k1 c, y=k2 B−k1 z, r=xy (signed product), D=Az−Bc. Actual top-scale x,y nonzero, |x|,|y|~KH, r polynomial-size and unit R. A second representation uses tilde variables. Upper bounds include all eligible boxes, so true additional flags only reduce mass. Absolute weights bounded by N^o(1) may be incorporated; signs of |xy| separated into finitely many cases. Lower examples use unit weights solely to show the combinatorial limitation, not the actual weighted spectral trace.

## 1. Two joint congruences even if the auxiliary modulus is selected by both representations

Consider the support consisting of ordered pairs for which there exists a positive polynomial-size d>=D0 coprime to R satisfying

    r~=r mod d, and either D~=D mod d or D~²=D² mod d.

The modulus may depend arbitrarily on both actual representations; no small candidate family per first is required. The weighted count of this union is

    <= N^o H⁸ / min(D0, sqrt(H)).                           (1)

In particular for genuine pair-selected flags with D0>N^(11/384+epsilon), this pays the earlier off bracket because t>0.06, so t/2>0.03>11/384. This is a viable both-side mask that cannot be obtained from a single both-side congruence (a product difference can itself be selected as modulus).

Small moduli d<=H: R79's fixed d actual pair-count bound N^o H⁸/d² holds for arbitrary composite d, including even and all nonunit residues, for both exact determinant and determinant-square matching. Sum all integers D0<=d<=H and use Σ_{d>=D0}d^-2=O(1/D0). This is a union estimate, not a product of independent marginal densities. For d>H whose prime factors are all <=H, select a divisor d' in [sqrt(H),H]: if a prime is already in this interval choose it; otherwise multiply prime factors with multiplicity until the first crossing of sqrt(H). The product at crossing is <=H. Both congruences survive reduction. The small-modulus union then costs H^-1/2. If d has a prime factor p>H, the following direct elimination applies.

For H<p<=C' H (C' a fixed constant larger than the slot constant C), R76 squarefree fixed-prime bound gives <=N^o H² second representations per first, uniform in all r,D residues. For square matching use at most two square roots mod p. There are O(H) such primes, total <=N^o H⁷. More explicitly, after A~,B~ fixed, a linear relation in x~,y~ and xy product relation give at most 2 residue pairs when both A~,B~ are units mod p, and at most 2p when either is zero. The average factor gcd(p,A~B~) over the nonzero slots is O(H²) since multiples of p are sparse; each modular residue has O(1) lifts. This recovers the needed count without any prime distribution assumption.

For p>C'H coprime to R, both-side selection can be controlled **without summing over large primes**. In the square variant, D~≡±D mod p, so split into two signs and denote the chosen residue by s=±D. Keep r,s from the first representation. Fix the first four slots and the second A~,B~,c~. Then x~=k2 A~−k1 c~ is an actual nonzero integer. (It is nonzero by top-scale and also by heavy prime coprimality and nonzero small h slots.) The two congruences in the remaining z~ are

    r−x~(k2 B~−k1 z~)=0 mod p,
    s+B~c~−A~z~=0 mod p.

Taking A~ times the first plus k1 x~ times the second eliminates z~ and forces

    F = A~ r + k1 s x~ − B~ x~² = 0 mod p.                 (2)

This is an integer of polynomial size in N. If F≠0 it has at most O(log N/log H)=O_t(1) prime divisors p>C'H. For each such p, the actual A~ is nonzero with |A~|<=CH<p, hence invertible, and the determinant equation fixes z~ mod p with O(1) actual lifts. This is valid even if p divides x~ (no inverse of x~ is used). For each seven fixed slots we therefore get O_t(1) choices, total O(H⁷). If F=0 as an integer, its coefficient in B~ is −x~²≠0, so for fixed first, A~,c~, at most one possible B~; allow all O(H) values of z~ to bound this entire exceptional set by O(H⁷). No field zero-locus estimate or weight cancellation is needed. Thus all large-prime pairs together cost O(N^o H⁷), and (1) follows.

The count is for the union, not multiple copies sorted by d. If desired, for off-diagonal signed r'≠r all qualifying d divide the nonzero polynomial-size integer r−r', so the actual multiplicity of possible d is N^o. We do not identify this independently selected divisor with the geometric modulus of Kuznetsov. Applying a separately summed kernel remains justified only for a genuine pair mask not requiring a hidden per-modulus comparison.

## 2. The first-selection loss is sharp, already for unit squarefree exact matching

Take M=H^alpha, 0<alpha<1/2, and selectable primes p∈[M,2M]. Reuse R82's first box h1,|h2'| in [.75H,H], |h2|,h1' in [.5H,.6H], h1,h1'>0,h2,h2'<0 (rescale for smaller C). The second box is half-scaled first. Thus all actual x,y and x~,y~ are positive ~KH and units R, internal D,D~ have magnitude comparable to H², and product magnitudes are strictly separated (true off-diagonal). No near-collinear exception is used.

For each p choose event E_p that first r is a p-unit and r~=r, D~=D mod p. In invertible (A,B,x,y) coordinates, first count (p−1)² p²; each first admits (p−1)p second residues (choose x~ unit, set y~=r/x~, solve surjective linear equation for A~,B~). Hence joint density comparable to p^-2 among p⁸ residues. Since p=o(H), actual fixed-width boxes lift every residue with Theta(H/p) choices per coordinate and #E_p≥c H⁸/p². For distinct p,q, CRT and pq=o(H) give #E_p∩E_q≤C H⁸/(pq)². By PNT Σ_{M≤p≤2M}1/p² is comparable to 1/(M log M). The second Bonferroni term is O(H⁸/(M² log²M)), so the union contains ≥c H⁸/(M log M) ordered pairs. Select the least qualifying p after observing both sides, one d=p per pair and D0=M.

The factor D0^-1 in (1) is thus sharp up to subpower on general both-side-selected two-congruence masks. In particular no universal N^o H⁸/D0² count follows solely from congruence matching and polynomial-size d, even for prime d, exact (not square) matching, p-unit product and these positive top-scale actual boxes. This is a combinatorial lower bound under those flags, not a lower bound for arbitrary signed/weighted spectral traces.

## 3. A true third joint flag restores the stronger exponent

Define actual internal coordinates A1=h1 h1', A2=h2 h2', C=h1 h2'+h2 h1', D=h1 h2'−h2 h1', and their scaled counterparts

    U=k2² A1, V=k1² A2, W=R C, Z=R D.

Exact identity W²−Z²=4UV and r=U+V−W yield

    Z²=(U−V)²−2r(U+V)+r².                                 (3)

Add the actual cross-projective congruence U V~−V U~=0 mod d to product and determinant-square matching. Suppose d is odd, coprime R, and actual r,U,V,U~,V~ are units mod d. (Exact determinant is a stronger mask, included.) These restrictions are not asserted for generic pairs. For every prime power p^a dividing d, there is a unit lambda with U~=lambda U, V~=lambda V. From (3) and r~=r, Z~²=Z² one gets the factored quadratic

    (lambda−1)[(lambda+1)(U−V)²−2r(U+V)] =0 mod p^a.       (4)

For prime p, the polynomial is nonzero: if U−V=0 then U+V=2U is a unit and r unit, so the second bracket is a unit; otherwise quadratic coefficient nonzero. Thus at most two lambda. For each fixed lambda, U~,V~ fixed, and r~=r fixes W~ hence C~ (R unit). D~²=D² has at most two roots mod p. For fixed C~,D~, the two cross products are (C~±D~)/2 (p odd); with unit coordinate products, all second h slots are units. Fix any one upper slot freely (at most p choices); the other upper slot is fixed by A1~, and the two lower slots are fixed by the cross products; remaining consistency constraints only shrink the set. Thus <=4p second residue quadruples modulo p.

For odd squarefree d<=H, CRT and actual box lifts prove <=N^o H⁴/d³ second representations uniformly per first. Hence even allowing d to depend on both sides, union over D0<=d<=H costs

    <= N^o H⁸/D0².                                        (5)

This is a genuine stronger joint count, not adding separate marginal savings. For d>H whose prime factors are <=H use the same divisor in [sqrt(H),H], inheriting all three congruences and unit flags, thus gaining H^-1. For d carrying a prime p>H, the two-flag elimination in §1 already yields N^o H⁷, sufficient. Therefore (5) with H⁸/min(D0, sqrt(H))², and threshold 11/768 (strict margin), holds for all odd squarefree d under these three actual unit flags, even with both-side-selected d.

## 4. Explicit composite odd-modulus extension and its singular costs

For each p^a|d, let Delta=U−V, Sigma=U+V, E=r Sigma−Delta², and v=∏p^floor(a/2) (square-root factor of d). The equation (4) has at most

    2 gcd(p^floor(a/2), E)

lambda solutions. Indeed if p|Delta, r and Sigma are unit since p odd and U,V units, so second bracket unit and only lambda=1 mod p^a. Otherwise Delta is a unit and second bracket proportional to lambda−c0, with c0=2r Sigma/Delta²−1. Complete square using 2 unit: (lambda−1)(lambda−c0)=0 equivalent to (2lambda−1−c0)²=(1−c0)². The elementary square-root bound of R79/R82 gives at most 2 gcd(p^floor(a/2),1−c0)=2 gcd(p^floor(a/2),E), because 1−c0=−2E/Delta². Independently D~²=D² has at most 2 gcd(p^floor(a/2),D) possible roots, and with exact U~,V~,C~,D~ the same one-free-unit-slot count is <=p^a. Thus for any odd d<=H with the genuine unit flags the pointwise actual bound is

    # second <= N^o H⁴/d³ gcd(v,E) gcd(v,D).               (6)

For exact determinant matching the gcd(v,D) factor is simply unnecessary. In particular determinant and projective-discriminant nondegeneracy gcd(v,D)=gcd(v,E)=1 (or subpower-product bound) restores (5) for arbitrary odd composite d; a genuine bound on their product <=d^eta, 0<=eta<2, gives both-side union H⁸ D0^{-(2-eta)} N^o on d<=H. The divisor reduction is compatible since v of a divisor divides v of d, E,D fixed first; if only absolute cap on product known, use that cap. Large p>H elimination same as §1. The precise factors in (6) are needed; no assertion that they are uniformly small for actual first-selected/both-selected composite moduli.

## 5. Status

The new both-side-selected two-congruence count and projective triple chart can pay actual norm subsets at the above power thresholds. They do not prove the Kloosterman trace imposes product/determinant/projective matching flags; these constraints define explicit auxiliary arithmetic masks and no generic off-norm closure. No scope expansion of the 11/1536 conditional all-target deficit, no unconditional reserve gain, no proof of strong Goldbach.

Independent finite check of §4: for p^a=3,9,27,5,25,7 use k1=1,k2=2 in residue coordinates (both local units), enumerate all 931,734 local slot quadruples, retain r,U,V units, and group by exact (r,D²,U/V mod p^a). For each of the 117,616 retained first tuples, count the entire matching second fiber and verify it against the explicit 4 p^a gcd(p^floor(a/2),E) gcd(p^floor(a/2),D) bound; all checks passed. No extrapolation from these finite tests is needed for the proof.

For clarity on absolute product signs: in any opposite-sign branch negate both slots of one of the two factors in the second representation. This is a bijection of the enlarged signed box, flips r',D',U',V',C' simultaneously, preserves determinant-square and projective-zero congruences and unit flags, and converts absolute product matching to signed r'=r. Exact determinant matching merely becomes the opposite allowed D' sign. All formulas therefore apply after at most a fixed number of sign branches; original support may be a subset only. Lower examples are entirely positive signed products.
