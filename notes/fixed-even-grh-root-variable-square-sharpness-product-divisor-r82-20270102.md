# R82 — Sharp variable determinant-square matching and a product-divisor repair

January 2, 2027. Same genuine top-scale signed h-slot boxes of conditional rank-four D/O lane as R73–R79. This advances the support-counting theorem and establishes its limitation, not any signed physical-prime lower, uniform arithmetic sign or Goldbach proof. No change to the ordinary reserve or conditional all-target gap.

Fix distinct heavy primes k1,k2 about K, R=k1 k2, H=N^t much smaller than K, T~KH. With four nonzero h slots bounded by CH, put A=h1, B=h1', x=k2 h1-k1 h2, y=k2 h1'-k1 h2', D=h1 h2'-h2 h1'. Then Ay-Bx=-k1 D and r=xy is the signed Hecke product. Actual source flags may restrict the box. All upper bounds can replace nonnegative absolute representation weights by their N^o(1) vertex upper bounds and split |xy| into its two signed branches. The audited conditional off-norm budget needs a genuine cross-pair saving exponent >11/384. No modulus-dependent restriction on a separately summed kernel is assumed here.

## 1. Sharp interpolation for actual first-selected square matching

For any modulus d<=H coprime to R, write d=u v² with u squarefree, v=∏p^floor(v_p(d)/2). Put lambda(d,D)=gcd(v,D), with gcd taken as nonnegative. As in R79, the number of roots of D'^2≡D² mod d is <=4^omega(d) lambda(d,D); every root keeps gcd(d,r,D'^2)=gcd(d,r,D²). R79's pointwise actual fiber bound therefore gives

    # second | signed r'≡r mod d, D'^2≡D² mod d
    <= N^o H⁴ d^-2 lambda(d,D) sqrt(gcd(d,r,D²)).           (1)

R79's deterministic first-box average, uniform over **all** d<=H, is

    Σ_first sup_{d<=H,(d,R)=1} sqrt(gcd(d,r,D²)) <= N^o H⁴. (2)

This is an actual divisor-sum estimate and allows d chosen as a function of the first representation only. If each first selects at most N^o moduli d lying in [D0,H], and every such d obeys lambda(d,D)<=L, combine (1) and (2):

    # selected ordered pairs <= N^o H⁸ L/D0².              (3)

Thus the natural ambiguity is gcd(D,v), not the whole square part v unless v divides D. In particular squarefree d or genuine gcd(D,v)=1 preserve full exponent 11/768; lambda<=N^o also suffices with fixed margins. If lambda<=d^eta, 0<=eta<=1/2, then the same proof gives H⁸ D0^{-(2-eta)} N^o; a genuine mask with log_N D0 > 11/[384(2-eta)] pays the budget. The extreme eta=1/2 recovers R79's 11/576. The following actual box example shows this interpolation cannot uniformly be improved merely by a smarter averaging argument.

## 2. Counterexample to a universal d^-2 bound for variable square matching

Let M=H^alpha with fixed 0<alpha<1/2; allow all primes p in [M,2M], none dividing R since H<<K. Choose a first h-slot Cartesian box of positive side lengths comparable to H with h1 and |h2'| in [.75H,H], and |h2| and h1' in [.5H,.6H], where h1,h1'>0 and h2,h2'<0. Integer rounding changes only harmless constants; for a different original constant C rescale all intervals by a small fixed factor. Then x,y are positive ~KH; x,y and their product are units modulo R because each h slot is nonzero and its absolute size is less than both heavy primes. Also D<=-(.75²-.6²)H²=-.2025H² (before rounding), so this example does not depend on near-collinearity. The representation has distinct x,y by CRT uniqueness and the disjoint h1 ranges.

For any selectable prime p consider the first-representation event

    E_p: p|D, p∤xy.

Mod p, (h1,h1',h2,h2')→(A,B,x,y) is invertible. Choose x,y nonzero (p−1)² options, then equation Ay−Bx=0 has p choices of A,B. Hence exact residue count is p(p−1)² out of p⁴. Since p<=2M=o(H), every residue in each fixed-width box coordinate has Θ(H/p) lifts, uniformly, so #E_p is Θ(H⁴/p).

For p≠q in the selectable prime interval, CRT gives exact joint density the product of the two local densities. Since pq<=4M²=o(H), each residue has O(H/(pq)) lifts per coordinate, yielding #E_p∩E_q <= C H⁴/(pq), with one fixed C. By the prime number theorem, Σ_{M<=p<=2M}1/p is bounded above and below by positive constants times 1/log M. The first two Bonferroni terms give

    # union_p E_p >= c H⁴/log M − C H⁴/(log M)²
                   >= c' H⁴/log M

for sufficiently large H. No independence of the actual integer first events has been assumed beyond exact CRT and box lifts. Choose the least qualifying prime p for each such first, and the single modulus d=p²∈[M²,4M²]. Then d<=H, lambda(d,D)=p, D²≡0 mod p² and r=xy is a p-unit.

For second representations choose the same h-box scaled by 1/2. All second x',y' are still positive ~KH and units R, |D'| is comparable to H², and each second x',y' is uniformly smaller than the corresponding first x,y, so r'≠r and the pair is genuinely off-diagonal. Mod p² the simultaneous conditions are r'=r and D'^2≡0, i.e., xy=r and D'≡0 mod p in the second coordinates. There are φ(p²)=p²−p choices of x' unit, each determining y' mod p². For each such pair, the linear condition A'y'−B'x'≡0 mod p gives exactly p³ choices of A',B' mod p² (one arbitrary mod p² and one fixed mod p with p lifts). Hence exact solution count mod p² is (p²−p)p³. By invertibility and p²=o(H), box lifts give >=c H⁴/p³ second representations per first. It follows that the ordered pair count is

    >= c H⁸/(M³ log M)
     = c H⁸/(D0^(3/2) log M),  D0=M².                     (4)

As D0 grows polynomially in N, (4) contradicts a universal N^o H⁸/D0² bound. The lower bound holds even with unit product modulo the selected d, positive product signs, distinct true heavy source primes, top-scale positive products, large internal determinants and one modulus choice per first.

More generally, for polynomial scales M² B<=cH with fixed sufficiently small c, let q be a single fixed prime comparable to B, distinct from selectable primes (choose it outside [M,2M] when B has the same scale), or q=1. Select d=p²q and D0=M²B, with B=1 if q=1. Every such d lies within constant factors of D0 and lambda=p~M (squarefree q contributes nothing to v). The first events E_p and their union are unchanged. If unit products modulo q are desired, impose additionally q∤xy, with the same positive first bounds by CRT for E_p since pq<=d<=cH; upper bound the intersections by the prior E_p∩E_q estimate using only the selectable primes. For second representations modulo the fixed prime q it suffices to impose exact determinant and signed-product matching. At least (q−1)q residue choices are available: choose x' unit, y'=r/x', solve the one surjective linear equation for A',B' with q solutions; this works even if r≡0 at q. CRT with the p² solutions then gives >=c H⁴ p/d² second box lifts per first, once the fixed margin c ensures d fits every coordinate interval. Thus

    >= c H⁸ M/(D0² log M).                                (5)

This matches (3) up to subpower factors for polynomial ambiguity caps L~M and D0=M²B. The q=1 case is (4). Thus the variable-square upper bound is combinatorially sharp, not just a failure of a certain proof. It is not a lower bound for any particular weighted spectral trace: weights can vanish, signs and other true flags may cancel or remove these pairs. It cannot by itself rule out future arithmetic or oscillatory improvements.

## 3. Positive actual repair when selected modulus divides first product and common factor is controlled

There is a stronger genuine sufficient mask giving full square-matching gain under a useful additional factor condition. Suppose every first-selected d in [D0,H], coprime to R, obeys d|r=xy and gcd(x,y,d)<=G, with at most N^o selected moduli per first. Then

    # selected square-matched pairs <= N^o H⁸ G/D0².        (6)

In particular G=1 or subpower G recovers the full threshold 11/768, even though D may share large square factors with d. For a genuine polynomial G bound the sufficient condition is 2 log_N D0−log_N G>11/384 with a strict fixed margin. This is not a claim that spectral geometry supplies this condition.

Proof. Define w(l)=∏p^ceil(v_p(l)/2). Expand pointwise

    lambda(d,D) <= Σ_{m²|d, m|D} m,
    sqrt(gcd(d,r,D²)) <= Σ_{q|d, q|r, w(q)|D} sqrt(q).

For each pair m,q put l=lcm(m²,q). Then l|d|r, w(l)=lcm(m,w(q)) divides D, and gcd(x,y,l)<=gcd(x,y,d)<=G. Moreover m sqrt(q)<=l because m²<=l and q<=l. Number of (m,q) yielding a given l is at most τ(l)². Thus the product of the two factors in (1) is bounded uniformly over all these selected d by

    N^o Σ_{l<=H,(l,R)=1} l 1_{l|xy, w(l)|D, gcd(x,y,l)<=G}. (7)

To average (7), fix l and p^a|l, b=ceil(a/2). Work in invertible (A,B,x,y) mod p^a, and classify t=min(v_p(x),v_p(y),a). If t<=a/2, at most 2p^a pairs of x,y satisfy xy≡0 mod p^a (fix one coordinate of valuation t, the second has at most p^t choices). The condition Ay−Bx≡0 mod p^b has density p^{-(b-t)} among A,B because the linear map modulo p^b has image p^t; since b>=t, this yields combined residue density <=2 p^{-a-b+t}. When t>a/2, x,y both multiples of p^t, giving density <=p^{-2t} even before determinant condition; 3t>=a+b, so p^{-2t}<=p^{-a-b+t}. This includes t=a, and all statements also hold for p=2 because only linear maps were used. Thus the combined local density is <=2 p^{-a-b+t} for every t.

For a fixed vector of local t over p|l, CRT gives residue density <=2^omega(l) product p^{-a-b+t}=2^omega(l) g/[l w(l)], where g=∏p^t exactly gcd(x,y,l). If g<=G, this is <=N^o G/[l w(l)]. Summing at most τ(l) valuation vectors costs N^o. Each of four original box-coordinate intervals has O(H/l) lifts per residue since l<=H (fixed-box constants understood). Hence

    # actual first reps in (7) with fixed l <= N^o H⁴ G/[l w(l)].

Multiply by l and sum. Writing uniquely l=u v² with u squarefree gives w(l)=u v, and

    Σ_{l<=H} 1/w(l)
    = Σ_{u v²<=H, u squarefree} 1/(u v)
    <= C log²(2H).

Consequently the sum over first of (7) is N^o H⁴ G. With (1) and d^-2<=D0^-2 this proves (6). More generally one may take the smaller of (3), (6), and the R79 universal variable-square bound, retaining only the genuine applicable hypotheses. No factors from these overlapping estimates should be multiplied without a joint proof.

Large d>H with d|xy and common factor <=G reduce as R79 to a deterministic divisor d' in [sqrt H,H], inheriting divisibility and gcd conditions, unless d has a prime factor >H, where square matching has at most two roots and R76 squarefree bound applies. The divisor alternative gains H^-1 times G, sufficient if t−log_N G>11/384 with fixed margin. These substitutions need the actual first-dependence of d, not a modulus selected by both representations or linked to an already-summed geometric kernel.

## 4. Scope

The generic all-unit source/receiver core has not been proved to obey either a squarefree ambiguity or a product-divisor bounded-common-factor mask. These are rigorous auxiliary counting charts, not new full spectral closure. The variable-square threshold 11/576 is sharp absent additional actual constraints. The earlier 11/1536 all-target spectral deficit and separate ordinary reserve remain unchanged; no strong Goldbach proof.

Independent finite sanity check after the proof: direct integer residue enumeration over p=2,3,5,7 and p^a<=49, 7,815,015 quadruples (A,B,x,y) in total, checked the local t-stratum density bound in §3, the exact p(p−1)² first-event count, and the exact (p²−p)p³ unit-product second-fiber counts of §2. All 47 checks passed. These finite tests supplement, not replace, the asymptotic proofs.
