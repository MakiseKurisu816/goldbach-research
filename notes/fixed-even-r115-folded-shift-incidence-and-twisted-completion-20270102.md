# R115 — genuine averaged folded rank-defect debit, resultant incidence and fully twisted multiplier completion

January 2, 2027. Fresh main 40894fc355f98217223b4dd087d009faffc40369. Work continues the same conditional actual compact D/O spectral branch, with heavy distinct primes p,q~K=N^κ, R=pq, H=N^t, t>.06, 4t<κ, γ=11/384. R112 paid one-heavy trace-parameter coincidences in the actual folded Frobenius expansion. Here we pay large common-modulus rank defect and zero integer resultant of actual *difference-coefficient* vectors, even when neither heavy trace parameter matches. The larger rank mask uses a single R106 overlap penalty, not its square. We also derive exact arbitrary additive twists of the local square-multiplier correlation. None supplies cancellation on the remaining genuine off-resonant sparse weighted core or changes the unconditional reserve.

## 1. Exact folded shift support and weights

Use R106's cheap small primitive-direction pruning *before* the n spectral norm, with fixed δ>γ/4=11/1536 and arbitrarily small strict margin, leaving actual h vectors primitive radius ≥H N^-δ. Every actual product index m=|n(h)n(h')|=q² A1+p² A2−R C0, signed A1,A2 nonzero products of bounded h slots, C0 the signed mixed sum. Each coefficient triple has O(N^o) representations, and fixed A1,A2 already determine the slots up to bounded divisor factors. Take any actual coefficient vectors P,Q with bounded representation weights N^o (including arbitrary separated Bessel phases). Total mass O(N^o H⁴) each.

Put B=H². A shift v=(v1,v2,v3) is exact difference of coefficient triples of two actual P products; define nonnegative overlap U(v) as sum of absolute representation pair weights, including multiplicity. Analogous W(w) for Q. Put L(v)=q² v1+p² v2−R v3, the literal index difference. All |v_i|≪B; because B≪p,q, L(v)=0 implies v1=v2=v3=0 by reductions mod p,q. R106 exact nonzero difference result:
    U(v),W(v) ≪N^{2δ+o} H² for v≠0;
    U(0),W(0)≪N^o H⁴;
    sum_v U(v),sum_w W(w)≪N^o H⁸.
The folded Frob² expansion from R112 enforces c|L(v),c|L(w), with actual central c~C in H² N^(−γ−η)<c<H² N^(2γ+η), (c,R)=1, fixed tiny η. Normalized heavy K_R products bounded by 16, so weighted absolute pieces of the Frobenius expansion are bounded (up to N^o) by corresponding sums U(v)W(w).

Crucial: for any fixed nonzero v, there are N^o possible c (polynomial-sized divisors of nonzero L(v)). This holds even if c is selected by the shift. For each folded v, v3 is determined mod c by v1,v2 (R invertible), so O(1+B/C) bounded integer lifts. Define averaged energy over c~C by C^-1 times its sum. This is sufficient because Cauchy implies sum_c sqrt(E_c)≤C times sqrt(average E), and R109 Bessel separation costs N^o min(1,H²/C) uniformly in dyad. All absolute-weight envelopes here hold uniformly in that phase, so averaging remains valid even with c-dependent coefficients bounded by the common enclosing representation weights. R109 sufficient averaged squared-Frobenius target:
    average E ≪ N^(-2γ−ε) H^18 C^-3 /min(1,H²/C)^2.
Here ε>0 can be arbitrarily small fixed margin. Let E0 denote the expression without N^(-2γ−ε), namely H^18/C³ for C≤B and H^14/C for C≥B. No weighted cancellation assumed in the paid masks.

## 2. Projected zero shift and weighted projected primitive statistics

Write v*=(v1,v2). First handle v*=0 (including v=0) or w*=0 exactly. Fix first actual product representation; the second product has exactly same A1,A2, so only N^o representation possibilities. Thus sum_{v*=0}U(v)≪N^o H⁴, and similarly W. For all w≠0, averaging folded support over c gives ≤N^o H⁸/C by divisor count; w=0 contributes N^o H⁴. Since C≪H⁴, the former dominates. Therefore average absolute Frob² piece with projected zero on either side is O(N^o H^12/C). Relative to E0 this is at most N^o H^-2 for both dyad ranges (small C ratio=C²/H⁶≤H^-2). Paid throughout since t>γ. No need to impose unit c on products beyond earlier selected support.

For v*≠0 define g(v)=gcd(|v1|,|v2|), r(v)=max(|v1|,|v2|)/g(v), a positive primitive radius. Both ≤O(B). Two genuinely weighted bounds, independent of c:

(a) For any d≤O(B), sum_{d|v1,v2} U(v)≪N^o H⁴(1+B/d)²≪N^o H⁸/d². Indeed fix the first actual m representation (O(H⁴)); second A1,A2 must lie in the two fixed residue classes mod d and are each integers in an interval of length O(B), hence O((1+B/d)²) possible pairs. Each pair of nonzero exact coordinate products has N^o representations by signed factor divisors, without any independent distribution assumption. In particular
    sum_{v*≠0} U(v) g(v) ≪ N^o H⁸,
using g≤sum_{d|g}d, the display and ∑_{d≤O(B)}1/d=O(log N). Also sum_{g(v)≥G} U(v)≪N^o H⁸/G by summing d≥G.

(b) For fixed projected shift v* there are ≪N^o H⁴ pair representations, again fixing first m and forcing second A1,A2 exactly. Number of nonzero projected shifts v* with r(v)≤S is O(B S), 1≤S≤O(B), because primitive directions at max-norm radius j number O(j) and have O(B/j) multiples. Therefore sum_{r(v)≤S} U(v)≪N^o H⁶ S. Dyadic summation of this bound gives sum_{v*≠0} U(v) B/r(v)≪N^o H⁸.

So uniformly
    sum_{v*≠0} U(v) (1+g(v)+B/r(v)) ≪N^o H⁸.   (1)
This is stronger than inserting the worst R106 overlap on every first shift. No primitive-radius loss N^{2δ} is incurred in (1). Same on Q side.

## 3. Large common-modulus rank defect: actual averaged one-overlap debit

For folded shifts v,w (nonzero projected shifts after §2), put
    D=v1 w2−v2 w1, E=v3 w2−v2 w3, F=v1 w3−v3 w1.
Because v3 ≡(q² v1+p² v2)/R (mod c) and likewise for w, for any divisor d|c all three 2×2 minors vanish mod d iff D≡0 mod d. Define exact rank-defect divisor d_* = gcd(c,D) (gcd(c,0)=c). This is a genuinely occurring submodule rank defect in the *folded difference* lattice, not a trace support condition. Consider the mask d_*≥D0≥1 fixed per dyad.

For fixed v*≠0, c, and d|c with d≥D0, count projected w* satisfying det(v*,w*)≡0 mod d. Write v*=g(v)v0 primitive of radius r(v). Then det(v0,w*) lies in one of O(1+r(v) B gcd(g(v),d)/d) multiples of d/gcd(g(v),d) within O(r(v)B). For each integer determinant value, solutions lie on an affine integer line with primitive step v0, giving O(1+B/r(v)) possibilities. Multiplying, since r(v)≪B, yields
    #w* ≪ 1+B/r(v)+B² gcd(g(v),d)/d.
Each admits O(1+B/C) lifts w3 by the actual fold. Each w≠0 has W(w)≪N^{2δ+o}H². Sum over divisors d≥D0 (N^o choices at fixed c), use gcd(g,d)/d≤g/D0. Sum over actual first shift and c|L(v) (each nonzero shift has only N^o c). By (1) the averaged rank mask E_rank is
    E_rank ≪ N^{2δ+o} H^10 C^-1 (1+B/C) (1+B²/D0)
           ≪ N^{2δ+o} H^14 /(C D0) (1+H²/C).     (2)
The latter uses D0≤2C≪B² on nonempty mask. This is the *single* R106 overlap penalty. No independence of auxiliary c with shifts presumed, and c-dependent bounded weights are enclosed by universal shift multiplicity.

Relative to E0, (2) is ≤N^{2δ+o} min(1,C/H²)/D0. Consequently every actual dyad with
    log_N(D0) + max(0,log_N(H²/C)) > 2γ+2δ + ε
is paid in the controlling Frobenius² budget. Taking δ↓γ/4 makes the central sufficient threshold >5γ/2=55/768=.07161458…. In particular full defect d_*=c is paid throughout central C because relative ratio ≤N^{2δ}/H² and 2t>2γ+2δ. This includes exactly parallel projected nonzero shifts. The result includes arbitrary composite c, not just squarefree. It does not say the trace forces high defect. Only the actual terms satisfying this mask are paid, internal Frob² debit with sqrt splitting.

For clarity a simpler per-c (not averaged) proof yields rank mask bound N^{4δ+o} H^12 (1+B/C)²/D0: number 2×2 integer matrices in box B with determinant b≠0 is O(N^o B²), since v*=g primitive direction, g|b, radius j shell O(j), O(1+B/j) solutions w per line; sum j≤O(B/g). For b=0 count O(B² log B), including zero vectors. Thus number with determinant multiple d is ≪N^o B²(1+B²/d), then lift both third coordinates. Ratio to E0 ≤N^{4δ+o}(C/B)/D0. Averaged (2) improves this by one overlap penalty and removes the large-C loss. Do not add the two upper-bound savings.

Further actual shift masks follow by the same averaging and using only one overlap on unrestricted nonzero w: each c-folded w count ≤O(B²(1+B/C)), hence W mass ≤N^{2δ+o} H^6(1+B/C); allow w=0 separately by §2. On first side use (a) if g(v)≥G, or (b) if r(v)≤S:
    E_g≥G ≪N^{2δ+o} H^14/(C G)(1+B/C);
    E_r≤S ≪N^{2δ+o} H^12 S/C (1+B/C).
Thus same rank threshold suffices for G, or for B/S. These are projected shift gcd/primitive-radius restrictions, distinct from the original h direction cutoff. Their contributions can overlap; pay union by triangle, not by multiplying savings. Generic retained shifts have large primitive radius, low gcd, and modest rank defect; no full norm estimate.

## 4. Zero homogeneous resultant deletion and independent auxiliary divisor incidence

Let Q_v(X,Y)=v1 X²−v3 XY+v2 Y². Evaluation Q_v(q,p)=L(v); similarly Q_w. Their exact homogeneous resultant is
    Res(v,w)=D²−E F
with D,E,F as above (standard quadratic resultant; direct expansion or Sylvester determinant). For every folded v,w,
    q D≡p E (mod c), p D≡q F (mod c)
by subtracting linear relations for v3,w3. Hence c|Res even when D nonunit. Indeed R·D²≡R E F and R unit c. This also follows by their shared root (q:p) mod c. This is an automatic algebraic incidence, not the assumption of a flag.

Pay actual exceptional Res=0 separately. Nonzero v,w proportional: choose primitive integer triple radius j, O(j²) options, each has O(B/j) multiples; sum products of multiplicities O(B³). Nonproportional rational binary quadratics sharing a root over algebraic closure have a common rational linear factor; otherwise an irreducible quadratic over Q would divide both and force proportionality. This includes degree drops / projective roots at infinity. Choose primitive integral linear factor ell of max coefficient j (O(j) directions per shell). By Gauss lemma Q_v=ell L' for integer linear L', and bound on Q_v's coefficients implies ||L'||∞≪ B/j: if the largest coefficients of the two factors align in same variable, that squared coefficient controls; if opposite, the middle coefficient controls unless the other coefficient of L' is at least half as large, in which case squared coefficient controls. Same for w. Consequently O((B/j)²) quotients per form, j≤O(B), and total pair count O(B⁴ sum_j j/j⁴)=O(B⁴). Together ≪B⁴ actual candidate coefficient-shift pairs with Res=0, after removing zero vectors in §2.

Both shifts' R106 nonzero overlap weights cost N^{4δ+o}H⁴. Each pair permits N^o auxiliary c divisors by L(v)≠0. Averaged absolute contribution
    E_res0 ≪ N^{4δ+o} H^12/C,
relative to E0 ≤N^{4δ+o}/H², paid throughout because 2t>.12>2γ+4δ≈.08594 for δ just above γ/4. Thus zero integer resultant is deleted even for two projected shifts independent mod c and neither heavy trace resonant. No overlap assumptions with other masks.

For complementary Res≠0, every auxiliary c lies among the actual N^o divisors of the *fixed integer* Res(v,w), independent of p,q. Moreover for c'|c with (c',D)=1, q/p≡E/D and p/q≡F/D mod c'. The exact folded incidence therefore fixes an actual heavy-prime ratio class modulo any coprime part. This may be useful for outer tuple averaging. If c squarefree then c'=c/gcd(c,D) is coprime D; for repeated primes take the unit-prime part ∏_{ell^a||c,ell∤D}ell^a, not c/d_* automatically. No claim that this ratio class gives further cancellation with prime weights; counting it alone reproduces generic congruence scale.

## 5. Fully twisted square-multiplier completion (new exact formula)

R112 evaluated only the complete untwisted local correlation of K_p(u c^-2), K_p(v c^-2). For odd prime p and u≠0, normalized K_p(z)=p^-1/2 sum_{y≠0} e_p(y+z/y) (real by y→−y), including K_p(0)=−1/sqrt(p). Define f_u(x)=K_p(u x²) for all x∈F_p. Its *unnormalized* additive Fourier transform is exactly
    hat f_u(s)=sum_x f_u(x)e_p(−s x)=sqrt(p) χ(s²−4u),       (3)
where χ quadratic character including zero. Proof: open K and complete quadratic Gauss sum over x. It equals τ(χ)χ(u/y)e_p(−s² y/(4u)); remaining y sum with χ(y) is τ(χ)χ(1−s²/(4u)), with zero allowed. Multiply τ²/p^.5=χ(−1) sqrt(p), and simplify χ(−1)χ(u)χ(1−s²/(4u))=χ(s²−4u). All constants exact.

By Fourier convolution, for all u,v nonzero and s arbitrary,
    sum_x f_u(x) f_v(x)e_p(−s x)
      =sum_{t∈F_p} χ((t²−4u)((s−t)²−4v)).                 (4)
Each quadratic has distinct roots over algebraic closure. The product is a square polynomial iff their two root sets coincide, which forces s=0 and u=v by sums and products of roots, since p odd. All other cases use elementary Weil bound for quadratic character of nonsquare polynomial of degree≤4: |sum|≤3sqrt(p)+O(1) (strip repeated factors; at most 4 exceptional zeros). In square case exact sum p−#{roots in F_p}. Thus off-resonant u≠v has O(sqrt p) at *every* additive Fourier frequency, not only zero. Removing x=0 adds only 1/p in absolute. No deep trace monodromy needed; the exact character sum is explicit. This extends R112 complete mean and agrees with its cubic formula after change of variables.

By ordinary completion, sum of f_u(x)f_v(x) on any interval or arithmetic progression of ≤p residues with unit step and u≠v is O(sqrt(p) log(2p)); proof Fourier ℓ1 of a length-J geometric progression ≪p log(2p), and all transforms O(sqrt p). Smooth weight with bounded sup and total variation follows partial summation. Longer lengths split into complete periods and residual interval. For actual p fixed in §4 independent c divisor of Res and unit D, q runs in a fixed ratio class mod c (or a unit part); local p parameters u,v are fixed signed coordinate-products of original two product pairs, scaled by multiplier x=q/c modulo p: K_R's p factor is K_p(q²/c²·A1(m1)A1(m3)), similarly m2,m4. Thus in this **unweighted enclosing integer progression** q∈K-dyad, q≡z p(c), the x step is one mod p, interval length ≍K/c. At central c~H², 4t<κ implies K/c≫sqrt(p) by a fixed power margin, so (4) provides genuine complete local cancellation on that enclosing unweighted axis. R112 already pays u=v; (4) handles every remaining local parameter pair.

Important nontransfer: the actual q is prime, and the second-heavy normalized K_q factor, arithmetic coefficients and restrictions depend on q. These are not smooth/constant multiplier weights. Also the full actual progression may include additional modulus du and actual support cuts. Neither arbitrary bounded weights nor sparse prime-only subsets are controlled by the above unweighted interval bound. R109/R112's fixed-heavy folded q variable c originally depends on shifts; even with independent resultant divisors and ratio selection, nothing permits deleting the other q-dependent factors or replacing primes by all integers in a signed sum. We do NOT claim any new all-target weighted spectral cancellation from (4). It gives exact completion axis and precise real obstacle for future work.

## 6. Independent finite audit

Enumerated actual signed determinant-product representations on H=2,p=37,q=41 and H=3,p=167,q=173 with all nonzero slots and primitive radius≥ceil(H/2), grouped exact coefficient shift multiplicities, and all c∈[H²,2H²]. Fifteen c fixtures, 1,715,247 distinct folded ordered shift-pair cases. Verified c|Res and d=gcd(c,D) divides E,F in every case; 824,784 unit-D pairs verified both exact heavy ratio identities. Among nonzero projected pairs 228,336 exact zero-resultants, and 26,983 pairs had projected zero on at least one side; all classified without floating point. This verifies identities, not asymptotic estimates. Numerical direct Fourier check of (4) for all u,v nonzero and all s on ten primes 3,5,7,11,13,17,19,23,29,31: 75,592 checks; max complex error 2.39e-13; 148 exact square cases u=v,s=0; largest nonsquare |sum|/sqrt(p)≈2.183. All passed. No publication by subagent.

The original full generic off-resonant signed core remains unpaid. These are internal Frobenius sparse-mask deletions and exact completion identities, not additive independent raw-bank credit, unconditional reserve gain, or proof of 1+1.