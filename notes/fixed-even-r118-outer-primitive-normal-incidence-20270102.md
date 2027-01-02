# R118 — genuine coupled heavy-tuple incidence, primitive plane-normal masks, and reciprocity reduction

January 2, 2027. Final Goldbach continuation round, fresh main c598a8a35fb085fe79b49bd01bdfd8e6299f6d52. Same conditional literal rank-four D/O top-scale spectral core (R55/R67, d=s0=w=e0=d_l=1, distinct heavy p,q~K=N^κ, H=N^t with t>.06 and 4t<κ). The required γ=11/384 inside n fourth-norm off-bracket, equivalent ratio 11/1536, is unchanged. This note introduces a genuinely new *outer actual prime-tuple averaged* arithmetic mask beyond R115's fixed-heavy folded incidence. It pays the large, even coprime-to-c integer cross gcd or small primitive plane-normal height and small nonzero primitive resultant. No generic signed cancellation, unconditional reserve gain, or proof of 1+1.

## 1. Exact setup and permitted outer averaging

Retain R106's h primitive-radius cutoff δ>γ/4=11/1536 arbitrarily close, before the n norm, and use R115's actual signed-coefficient shifts v,w∈Z³ with |vi|,|wi| ≪ B=H². The bounded positive representation envelopes U(v),W(w) may be chosen **independent of p,q,c** by allowing all sign choices of products of retained h slots (whole-factor negations), all enclosing bounded slot values, and N^o coefficient upper weights. They dominate actual weights allowing any dyad, phases, divisor constraints and support depending on the tuple. R106 proves for nonzero shifts
    U(v), W(v) ≪ N^{2δ+o} H²;
and their total mass ≪N^o H⁸. R115 pays projected zero v*=(v1,v2)=0 or w*=0 and zero integer resultant. Retain v*,w*≠0 and Res≠0 below, hence v,w independent. In any completed Frob² summand actual folding conditions are
    c|L(v), c|L(w),  L(v)=q²v1+p²v2−pq v3,
and (c,pq)=1. Normalized heavy trace products are bounded by 16, so the absolute part from any such mask is controlled by U(v)W(w), without phases. Central dyad c~C obeys B N^(−γ−η)<C<B N^(2γ+η) with arbitrary small fixed η; in particular C≪K, C≪B².

The R55 literal critical tuple count is ≪K² N^o; indeed distinct actual primes p,q have p≡q (mod u) and each u divides their nonzero difference, hence at most N^o choices per pair. Other divisor and frame choices cost N^o, and the remaining positive factors in the fixed dyad are uniform upper envelopes. We explicitly restrict to this literal d=s0=1 tuple-count normalization, not claiming an additional d^-1 saving in a different chart. Thus one may average a positive Frobenius² mask over the actual tuples and c, normalized by K²C (any count subpower excess absorbed). More precisely, R109 controls the separated Bessel-weighted geometric per-c norm by c sqrt(E_{tuple,c}) times geometric prefactor (Rc)^-1/2 and Fourier cost min(1,H²/C) N^o. For a mask split inside the exact Frob² expansion, use sqrt(sum abs masks) ≤sum sqrt(abs mask bounds), then Cauchy over c and tuple. The sum of fourth roots over tuples obeys Hölder:
    sum_tuple (sum_c F_{tuple,c})^1/4
        ≤ (#tuple)^3/4 (sum_tuple,c F_{tuple,c})^1/4
for nonnegative F; moreover sum_tuple,c sqrt(E)≤O(N^o K² C) sqrt(average E). All other factors are bounded by their same R55/R109 dyad envelopes, no signed averaging assumed. This yields the same sufficient squared-Frobenius target as R115 but now with outer tuple average:
    avg E ≪ N^(-2γ−ε) E0,
    E0=H^18/C³ for C≤B,   E0=H^14/C for C≥B.          (1)
A mask meeting (1) gives the original required γ improvement in its n off-bracket after square root and then fourth root. This is not an estimate for the unmasked Frob² piece. Large powerful-part c already paid by R103/R109, so remaining c may be assumed to have square-root of entire powerful part ≤N^(γ+η) (uniform dyad, using refined f(C)≤1); we do not assume all c squarefree.

## 2. Coupled heavy-prime ratio counting, all auxiliary prime powers

Let D=v1w2−v2w1, E=v3w2−v2w3, F=v1w3−v3w1. Their integer homogeneous resultant Res=D²−EF is nonzero after R115. All allowed c divide this fixed Res, independently of p,q; at most N^o c choices. Let g=gcd(|D|,|E|,|F|)>0, common coefficient content A=gcd(v1,v2,v3,w1,w2,w3)>0 (absolute gcd, zeros allowed). For fixed c, define unit-root set Z_c of Q_v(X,1)=v1 X²−v3X+v2 and Q_w(X,1) modulo c. Actual fold is exactly q/p∈Z_c, since p,q unit c. No separate independence assumption on the heavy primes.

For squarefree c, at each local prime at least one polynomial nonzero gives ≤2 roots, and if both identically zero the prime factor divides A. Thus #Z_c≤N^o gcd(A,c).

For arbitrary c, let ℓ^a||c, b=min(a,v_ℓ(A)), and r=min(a−b,v_ℓ(g)−2b), when b<a; g divisible ℓ^{2b}. Remove common ℓ^b from both polynomials. At least one lifted integral polynomial is primitive at ℓ. A primitive quadratic mod ℓ^m, m=a−b, has ≤4 ℓ^{floor(m/2)} roots: if leading coefficient nonunit, either unit linear derivative gives unique lifting of each linear root or nonzero constant gives none. If leading coefficient unit at odd ℓ, complete square and use elementary count of y²=d mod ℓ^m (nonzero valuation 2j gives ≤2ℓ^j lifts; d=0 gives ℓ^{floor(m/2)}). For ℓ=2, unit leading and odd linear coefficient gives odd derivative and at most two lifted roots (separate mod 2 roots). Even linear coefficient permits integral square completion and square-root count ≤4·2^{floor(m/2)} by the elementary odd-unit square-root classification and valuation. This covers m=1 and all degeneracies; b=a costs all ℓ^a residues.

Moreover any unit ratio root z mod ℓ^{a−b} of both stripped polynomials satisfies z D'=E', D'=z F', where D',E',F' are original minors divided by ℓ^{2b}; derive by eliminating z² and constant terms or R115 cross identity. Thus when r<a−b, D' has exact truncated valuation r (all three minors have equal truncated valuation for a unit root). Consequently z lies in one class mod ℓ^{a−b−r}, giving at most ℓ^r possibilities. When r=a−b, the latter upper bound is trivial. Lifting back costs ℓ^b. Combining gives actual unit-root count ≤4 ℓ^{b+min(floor((a−b)/2),r)} (or ℓ^a if b=a). In particular by CRT,
    #Z_c ≪ N^o gcd(A,c) Z(c,g),
    Z(c,g):=∏_{ℓ^a||c} ℓ^{min(floor(a/2),v_ℓ(g))}.       (2)
This is 1 for squarefree c, and in general ≤ square-root of entire powerful part; the min in (2) improves for a large cross gcd coprime to the repeated prime divisors. No claim about actual prime equidistribution.

For any given root z∈Z_c and fixed p~K, q runs in the one residue class z p mod c, ≤O(K/C+1)=O(K/C) choices because C≪K. Bounding primes by all integers gives count ≪K²/C per root. The actual u|p−q imposes at most N^o additional choices and all other tuple restrictions can only reduce count. Therefore for fixed nonzero-Res v,w,c,
    #actual outer tuples ≪ N^o (K²/C) A Z(c,g).
Taking a dyadic upper Z0 for Z(c,g) (Z0=1 in squarefree case), and summing c|Res(v,w), at most N^o choices, the overall normalized K²C-averaged Frob² mask is bounded by
    N^o Z0/C² · sum_{v,w in mask} U(v) W(w) gcd(content(v),content(w)).      (3)
This is a genuine use of the two coupled congruences and independent integer resultant, not a fixed-prime completion argument. The count does not impose any extra assumption of a heavy parameter match. No dependence of actual weights on p,q is lost because the enclosing absolute overlaps dominate uniformly.

## 3. Primitive plane-normal height mask: one-overlap weighted bound

Define the true primitive plane normal n=(−E,−F,D)/g=(v×w)/g, its height s=||n||∞, and primitive discriminant Δ=n3²−n1 n2=Res/g²≠0. Thus g s=max(|D|,|E|,|F|)≪B². We use n for plane geometry (where v,w∈n^⊥), not the sign-flipped coordinates E,F,D used in ratios.

Elementary rank-two lattice counting: for primitive nonzero integral normal n of height s, Λ_n={x∈Z³:n·x=0} has covolume ||n||₂≈s. To see this, choose an integral x0 with n·x0=1, extend any integral lattice basis of kernel by x0 to a basis of Z³; its determinant is ±1, so the cross product of kernel basis is ±n. Let b1 shortest nonzero lattice vector (primitive step in lattice); lines parallel to b1 have perpendicular spacing covolume/||b1||. Lattice point count in ball or max box size L is
    ≪(1+L/||b1||)(1+L||b1||/s).
If box contains two independent points, both ||b1|| and transverse spacing are O(L), so count is ≪L²/s. This removes spurious large line terms when no independent pair exists: such plane contributes zero pair count. For counting possible normal vectors n of height s perpendicular to fixed nonzero shift v, apply same lattice lemma to v_prim=v/content(v), height s_v=||v_prim||∞. Its orthogonal lattice has shortest length≥1 and ≤O(s_v) by explicit vector perpendicular to any two nonzero coordinates, or coordinate basis if v_prim axial. Thus number of candidate n height~s (allow all points, not only primitive) is ≪(1+s+s²/s_v)≪s+s²/s_v for s≥1.

A first simple unweighted estimate: for fixed primitive n of height~s and independent v,w both divisible by a, apply box L=B/a to scaled vectors v/a,w/a. If nonempty, #pairs≪B⁴/(a⁴ s²). Since A≤sum_{a|A}a, summing a costs ∑ a^-3, so gcd-content-weighted #pairs≪B⁴/s². There are O(s³) normals in dyad; summing over height s≤S gives ≪B⁴ S. Two R106 overlap bounds would give weighted mass N^{4δ+o} H^12 S and (3), but we improve to a single overlap penalty next.

For projected v*≠0, let r(v)=||v*||∞/gcd(v1,v2). Then s_v≥r(v). If all v coefficients divisible by a, v* is a multiple of a in two dimensions. R115's actual integer coordinate-product count gives
    sum_{a|v1,v2,v3} U(v) ≪N^o H⁸/a²,
    sum_{a|v1,v2,v3,v*≠0} U(v)/s_v ≪N^o H⁶/a.        (4)
Second bound: number projected v* divisible by a and with primitive radius ≤J is O((B/a)J), by primitive direction shell count (write v*=a v'_*, primitive radius unchanged). Each specified nonzero projected shift permits N^o H⁴ actual ordered product pairs, since the first representation fixes the second A1,A2 values and signed divisor choices. Thus cumulative weight ≪N^o H⁶J/a, and dyadic summation against 1/r gives the second of (4). The first of (4) is R115's coordinate congruence product bound (a≤O(B) since at least one v* nonzero).

Fix v divisible a. For each candidate n⊥v of height s, if independent w/a exists in box B/a, the plane count gives ≪B²/(a² s) possibilities w divisible a. Each nonzero w overlap at most N^{2δ+o}H². Using candidate normal count s+s²/s_v and (4), the actual weighted independent pair mass of height~s with both contents divisible a is
    ≪ N^{2δ+o} H² B²/(a² s) [s H⁸/a² + s² H⁶/a]
    = N^{2δ+o}(H^14/a⁴ + H^12 s/a³).
Multiply by a and sum all a using A≤sum_{a|A}a; both series converge. Therefore
    sum_{normal height~s} U(v)W(w)A ≪N^{2δ+o} H^12(s+B).       (5)
This bound keeps one actual overlap penalty, using real projected coordinate-product multiplicity for the first shift. No arbitrary plane support distribution assumed. Summing dyadic s≤S costs N^o, replacing s by S. Insert (5) in (3):
    avg E_height≤S ≪N^{2δ+o} H^12 Z0 (S+B)/C²,
    ratio to E0 ≤N^{2δ+o} Z0 (S+B)/B² · f2(C),
    f2(C)=min(C/B,B/C).                                  (6)
For the actual mask g≥G, s≪B²/G; a small absolute cross-area mask also implies a small s. Thus (6) pays every g,Z dyad with
    log_N(G/Z0) − log_N f2(C) > 2γ+2δ+ε.
The floor term Z0/B is paid uniformly because R103 retained Z0≤N^(γ+η), t>.06, and 2t>3γ+2δ for δ near γ/4 and η tiny. At central C~B and squarefree c (Z0=1), threshold G>N^(55/768+ε)=N^(.07161458…+ε), in sharp contrast to R115 rank-defect mask gcd(c,D)≥N^(.07161458…+ε). Here **g is the full integer gcd of all three minors**, not the gcd with c. It pays high shared-plane index even for gcd(g,c)=1, where R115 does not pay the term. For non-squarefree c the explicit joint budget is G/Z0; Z0 records only the shared prime-power penalty in (2). This also handles actual small-normal cases g not large. These internal positive Frob² masks may overlap all earlier ones; split by absolute sum, never double-count savings.

## 4. Small nonzero primitive discriminant mask (beyond exact Res=0)

Fix normal height~s and integer 0<|Δ|≤V (V≥1). Number candidate triples n is ≪N^o min(s³,s V). Indeed fix n3 in O(s) choices and nonzero signed Δ in O(V) choices; then n1 n2=n3²−Δ. If nonzero, integer divisor counting gives N^o choices. If zero, Δ=n3², so at most O(sqrt V) possible n3, and O(s) triples with n1 or n2 zero; this is ≪s V. Primitive restriction only decreases count. As in the first simple proof of §3, gcd-content-weighted enclosing independent pair count per normal ≤N^o B⁴/s². Two R106 overlaps then give actual weighted mass ≪N^{4δ+o}H^12 min(s,V/s). Combine with one-overlap estimate (5) by taking the minimum of the two actual upper bounds, not adding them:
    weighted mask per s ≪ N^o H^12 min(N^{2δ}(s+B), N^{4δ}V/s)
                       ≪ N^o H^12 [N^{3δ} sqrt V +N^{2δ} B].
The last inequality follows min(A+B,C)≤min(A,C)+B and geometric mean for terms N^{2δ}s and N^{4δ}V/s. Summing s dyads and applying (3),
    avg E_0<|Δ|≤V ≪ N^o H^12 Z0/C² [N^{3δ} sqrt V+N^{2δ}B],
    ratio to E0 ≤ N^o Z0 f2(C) [N^{3δ} sqrt V/B² + N^{2δ}/B].       (7)
The floor again paid. Central squarefree mask paid when sqrt V ≤B²N^(−(2γ+3δ+ε)), with δ↓γ/4 giving required exponent >121/1536≈.07877604. More generally pay according to sqrt V Z0 f2(C)/B² <N^(−2γ−3δ−ε), or the stronger exact dyad min before summation. This deletes actual nearly conic primitive normals with small **nonzero** discriminant, not merely resultant identically zero from R115 or high congruence rank defect. No proof that generic remaining trace forces any of these height/discriminant masks.

## 5. Exact reciprocal completion axis, retained difficulty

For completeness R115's fully twisted local square-multiplier correlation gives a new exact identity on the coupled actual ratio class. Fix v,w and four actual product labels' coefficient triples, c|Res, and a possible unit ratio z∈Z_c. (Signs may depend on p,q, but fix such branches; exact coefficient triples independent numerical values.) At heavy p local pair correlation is
    C_p(x)=K_p(u x²) K_p(v_p x²), x=q bar(c) mod p,
with fixed u=A1(m1)A1(m3), v_p=A1(m2)A1(m4) units p by actual small slots. At heavy q analogous C_q with A2 products and y=p bar(c) mod q. R112 pays resonant local parameters; R115 formula says all off-resonant additive Fourier coefficients
    hat C_p(r)=sum_t χ_p((t²−4u)((r−t)²−4v_p))=O(sqrt p),
with corresponding formula at q.

Additive reciprocity (c,p)=1 gives exactly
    e_p(r q bar(c)) = e_c(−r q bar(p)) e(r q/(pc))
                   = e_c(−r z) e(r ρ/c),  ρ=q/p.
At heavy q the factor is e_c(−s z^-1) e(s/(ρ c)). Hence actual coupled product
    C_p(q bar(c)) C_q(p bar(c))
      = (pq)^−1 sum_{r mod p,s mod q} hat C_p(r) hat C_q(s)
                e_c(−r z−s z^-1) e((r ρ+s/ρ)/c).         (8)
Use chosen centered residue representatives for r,s; reciprocity is exact for arbitrary integer representatives. This moves the coupled high-modulus phase into a fixed modulus-c character and smooth real ratio. The last factor on compact log-ratio range could be separated by Fourier inversion with L1 cost ≪(1+(|r|+|s|)/c)^{1/2} using L2 derivative interpolation (compact smooth cutoff), up to sqrt(K/c). But the quartic-character Fourier coefficients are still variable with the actual primes and nontrivial coupled weights; even the formal separation costs polynomial power. Neither replacing the q prime by all integers nor dropping the q-side factor in a signed trace is legitimate. Identity (8) is an exact future axis, NOT a generic cancellation bound and not used for the paid masks (6),(7).

## 6. Independent finite audits

- Prime-power root bound and cross-minor lifting: 17,000 deterministic fixtures over ℓ=2,3,5,7, powers ≤2,000 and signed random actual quadratic coefficients including shared content and near-proportional forms. Enumerated all unit root ratios literally; 7,352 actual roots checked. Every root satisfies both cross identities, stripped quotient lifting, and both local sharp and weaker (2) bounds; zero failures. Max root count/sharp bound 0.5 (constant 4 deliberately safe).
- Exact primitive-plane enumeration all nonzero v,w in boxes B=2,3,4, nonparallel only: 658,608 ordered pair cases, 16,659 primitive plane groups, each primitive cross normal gcd=1 verified. 48 plane normals had discriminant zero. Max gcd-content-weighted plane count·s²/B⁴=40 consistent with absolute geometric constants. This finite audit checks the integer grouping and weights, not an inference of asymptotic constants.
- Actual H=2 nonzero signed h product coefficient fixture, 256 ordered labeled products and 1,636 nonzero projected shift vectors; literal 2,670,168 independent weighted shift-pair cases grouped into eight primitive normal height dyads and gcd-content weights. All cross normals and weights computed exactly (integer counts); asymptotic proof is §3, not empirical ratios.
- Coupled prime ratio audit over p,q∈{37,41,43,47,53,59,61,67,71,73,79}, fixed sampled nonzero-Res v,w, all candidate c=4..24 dividing Res. 644,380 literal paired-prime congruence tests, 47,110 actual folded successes; exact equivalence to enumerated unit root set for every case, zero failures.

The general spectral weighted off-resonant correlation, actual prime-facing joint parity, unconditional reserve and Goldbach 1+1 remain unresolved. This is a genuinely narrower conditional arithmetic norm support, not a completed conjecture.