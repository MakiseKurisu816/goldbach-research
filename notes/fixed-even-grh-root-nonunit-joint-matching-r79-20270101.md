# R79 — All-modulus nonunit joint product–determinant matching via singular-fiber averaging

January 1, 2027. Same conditional R76 distinct rank-four compact D/O off-norm endpoint. This is a genuine arithmetic-support localization theorem, not an assertion that generic spectral pairs satisfy these constraints. The general all-target gap and unconditional reserve remain unchanged.

Fix heavy distinct ordered primes k1,k2 of scale K, R=k1*k2, H=N^t, T~KH. Actual signed nonzero h slots in [-CH,CH] give x=n1=k2 h1-k1 h2, y=n2=k2 h1'-k1 h2', A=h1, B=h1', D=h1 h2'-h2 h1'. The identity A y-B x=-k1 D holds over the integers. Use signed product r=xy; if the actual Hecke index is |xy|, matching signs costs a bounded number of separate branches. Actual representation weights are bounded by N^o(1), which is sufficient for a positive absolute off-norm bound. Every auxiliary modulus below is polynomial-sized and coprime to R. The original integer slots, not hypothetical independent x,y, are counted.

## 1. Exact pointwise residue-fiber bound for arbitrary d<=H, with no unit restriction

Write d arbitrary positive, with prime power p^a|d. Work modulo p^a. Since k1 is a unit, (h1,h1',h2,h2') -> (A,B,x,y) is an invertible linear residue-coordinate transformation. For fixed product residue r and determinant residue s let E_p(r,s) be the number of quadruples satisfying xy=r and Ay-Bx=-k1 s modulo p^a. Let t=min(v_p(x),v_p(y),a), valuations truncated at a. For each (x,y) in the stratum t the linear map from A,B has image p^t Z/p^a Z and kernel of cardinality p^(a+t). Hence no A,B solutions unless p^t|s, and exactly p^(a+t) solutions otherwise, including t=a.

If t<=a/2, at least one of x,y has exact valuation t. Fixing that coordinate gives at most p^(a-t) choices, and the product equation gives at most p^t choices for the other coordinate. Thus at most 2p^a pairs, and necessarily p^(2t)|r. The contribution is at most 2p^(2a+t). For t>a/2, product is necessarily zero modulo p^a. Both coordinates are multiples of p^t, giving at most p^(2(a-t)) pairs; contribution at most p^(3a-t). If this contribution is nonzero then both r≡0 and v_p(s)>=t>a/2, so it is <=p^(2a+a/2). For the first case it is bounded by 2p^(2a+min(v_p(r)/2,v_p(s),a/2)). Summing t gives the same bound with factor 2(a+1). More exactly,

 E_p(r,s) <= 2(a+1) p^(2a) gcd(p^a,r,s²)^(1/2).

No oddness or nonunit hypothesis was used. Thus CRT gives at most N^o(1) d² gcd(d,r,s²)^(1/2) residue quadruples for fixed r,s. For d<=H the original h slots have O(H/d) lifts per coordinate. Consequently their actual weighted count is

 F_d(r,s) <= N^o(1) H⁴ d^(-2) gcd(d,r,s²)^(1/2).                    (1)

The R76 unit-residue pointwise result is recovered for d<=H; this proof extends it to arbitrary nonunit r with an explicit singular-factor penalty. For fixed r=s=0, a singular fiber can be larger than H⁴/d². The penalty should not be discarded pointwise.

## 2. Matching actual first representation removes the nonunit loss, even when d varies with the first

If d is fixed and the two actual representations must have the same product and determinant residues, the cross-pair count is Σ_{r,s} F_d(r,s)^2. Formula (1) and the divisor sum give Σ_{r,s mod d} gcd(d,r,s²) <= d² ∑_{q|d} q/(q w(q))=d² N^o(1), where w(q)=∏p^ceil(v_p(q)/2), since r must be divisible by q and s by w(q). Thus this cross-pair count is N^o(1) H⁸/d². The same fixed-d bound holds when the two residue pairs are related by a bijection (or a uniformly bounded-multiplicity map) by Cauchy–Schwarz.

More importantly, d may be selected as a function of the first actual representation with at most N^o(1) choices per first representation. In this situation a Cauchy–Schwarz over fixed moduli does not suffice. Instead uniformly average the singular factor across the first actual box.

Write q0(q)=∏_{p: v_p(q) odd}p, the squarefree part after removing the largest square divisor. For q<=H coprime to R, count actual representations satisfying

 q|xy and w(q)|D.                                               (2)

At each p^a|q put b=ceil(a/2) and t=min(v_p(x),v_p(y),a). As above, for t<=a/2 at most 2p^a pairs satisfy xy=0 modulo p^a. The condition Ay-Bx≡0 mod p^b allows exactly p^(2a-max(0,b-t)) residue choices of A,B, because the map modulo p^b has image p^min(t,b) and we are imposing one zero residue. Since b-t≥b-floor(a/2)=a mod 2, the joint number is at most 2p^(3a-(a mod 2)). For t>a/2 the product condition is automatic; at most p^(2a-2t) pairs occur and all p^(2a) choices of A,B satisfy a bound (even ignoring the determinant condition). Thus at most p^(4a-2t)<=p^(3a-(a mod 2)). Sum t and apply CRT and the same actual integer box lifts:

 # actual first representations satisfying (2) <= N^o(1) H⁴/[q q0(q)].    (3)

For any first actual x,y,D and any d<=H, the square root of gcd(d,xy,D²) is bounded above by

 Σ_{q<=H, (q,R)=1} sqrt(q) 1_{q|xy, w(q)|D}.

This follows by including q=gcd(d,xy,D²); the other terms are nonnegative. Summing over all first actual h slots and using (3) yields

 Σ_first sup_{d<=H,(d,R)=1} gcd(d,xy,D²)^(1/2)
 <= N^o(1) H⁴ Σ_{q<=H} q^(-1/2)/q0(q)
 <= N^o(1) H⁴.                                                   (4)

The final factor is O(log(2H)) before the N^o(1) coming from the bounded divisor function, since each q uniquely equals u v² with u squarefree, q0(q)=u, and the summand is u^(-3/2)/v. No statistical approximation is used. This also allows zeros of either product or determinant, although actual n1,n2 are nonzero in the top dyad.

Consequently, if every first actual representation selects at most N^o(1) moduli d with D0<=d<=H, (d,R)=1, and only second representations with signed product and determinant respectively congruent to those of the first mod d are counted, then the weighted joint cross-pair count is

 <= N^o(1) H⁸ / D0².                                            (5)

Apply (1) with actual first residue r=xy, s=D, and d^-2<=D0^-2, sum over allowed d and then apply (4). This is a deterministic average over the actual first representation, not merely over residues. It allows arbitrary composite d, including 2-power and fully nonunit residues. If the product signs differ, replacing r by -r leaves the singular factor unchanged; the same is true for replacing either matched residue by a unit multiple, provided the actual relation justifies that branch. Arbitrary nonlinear residue transforms depending on the first are not covered by this argument unless the relevant singular divisibility is controlled.

## 3. Removing the upper size d<=H for the matched-mask threshold

Assume d polynomial-sized, d≥N^(11/768+ε) and (d,R)=1, exact simultaneous product-and-determinant matching relative to the first. If d<=H then (5) applies directly. If d>H and d has a prime factor p>H, select one such prime deterministically and reduce both congruences modulo p. The R76 squarefree theorem gives N^o(1) H² choices of the second representation per first (since p>H), including nonunit residues. This is an H^-2 gain relative to the unconstrained H⁴.

Otherwise every prime divisor of d is <=H. If one prime lies in [sqrt(H),H], select it. If not, multiply prime factors, respecting multiplicities, until the product first reaches sqrt(H); because each factor is below sqrt(H), that divisor d' lies in [sqrt(H),H]. Every original exact congruence still holds modulo this divisor. Again deterministic selection preserves the assumed bounded number of choices per first. By (5) the gain is H^-1. In the surviving conditional simplex t=log_N H>0.06, this is more than the required gain 11/384≈0.02865 (with a strict margin for the H-induced case). Therefore any such actual modulus d>H can be used, without imposing a d<=H² condition or unit product condition. For d within [D0,H] the threshold remains exactly the R76 value 11/768 with a strict fixed margin.

As in R76, using the prior already-summed absolute off-kernel bound N^o T/R is justified only on genuine masks from the actual norm cross-pair geometry. These conclusions establish sufficiency for the actual product-and-determinant matching flags, not that these flags cover all-pair contributions. In particular if d depends on both representations, or is tied to an independently summed geometric kernel modulus, (5) alone does not permit applying the previously summed kernel. A separate compatible uniform envelope is required.

The generic all-unit rank-four conditional sector still remains unpaid. We do not change the 11/1536 all-target gap, the ordinary unconditional reserve, the separate numerical selected net, or the proof status of strong Goldbach.

## 4. Independent exact local sanity test
Integer exhaustive enumeration at p^a=2,4,8,16,32,3,9,27,5,25,7,49 checked 7,815,015 residue quadruples and 5,283 nonempty product–determinant fibers. The squared pointwise bound, simultaneous zero-product + restricted determinant count, and exact collision-count estimate all passed. This check includes even moduli and fully nonunit fibers. The theorem relies on the direct proof above, not on extrapolating these tests.

## 5. Additional fixed-modulus extension: matching determinant squares, not determinants

For a fixed arbitrary d<=H, it also suffices that the two signed products match modulo d and that D'^2≡D² mod d. This can be useful when a discriminant-square relation rather than a determinant relation is available. In contrast to (5), the full power gain for this square variant is proved here only for a fixed modulus.

For each p^a|d, let s be the first determinant residue and define λ_p(s)=p^min(v_p(s),floor(a/2)). The number of s' satisfying s'^2≡s² mod p^a is at most 4λ_p(s). If 2v_p(s)<a, both roots have the same valuation v_p(s), and the unit congruence after removing that valuation has at most two roots for odd p or four for p=2; there are at most p^v_p(s) lifts to the original residue. If 2v_p(s)>=a the roots are all multiples of p^ceil(a/2), again giving the stated bound. Importantly gcd(d,r,s'^2)=gcd(d,r,s²) exactly for all such roots.

The average of ∏_{p^a|d} λ_p(D) sqrt(gcd(p^a,xy,D²)) over the actual first box is N^o(1). To see this, first average uniformly in the four residue coordinates modulo p^a; because d<=H, CRT and box lifts will then give the same bound for the actual box up to N^o(1). Expand the local factor using upper bounds

 λ_p(D) <= Σ_{c=0}^{floor(a/2)} p^c 1_{p^c|D},
 sqrt(gcd(p^a,xy,D²)) <= Σ_{j=0}^a p^(j/2) 1_{p^j|xy, p^ceil(j/2)|D}.

For b=max(c,ceil(j/2)), the residue density of p^j|xy and p^b|D is <=2(a+1)p^(-ceil(j/2)-b). Indeed, classify by t=min(v_p(x),v_p(y),a). If t<=j/2, at most 2p^(2a-j) coordinate pairs satisfy xy≡0 mod p^j (fixing the coordinate of valuation t, and solving for the other modulo p^(j-t)), and the determinant condition has relative density p^-max(0,b-t). Thus the combined exponent is at least j+b-floor(j/2)=ceil(j/2)+b. If t>j/2, simply count the coordinate multiples of p^t with density p^-2t and apply determinant factor p^-max(0,b-t), giving exponent 2t+max(0,b-t)>=ceil(j/2)+b. The cases j=0 and t=a are included.

Every summand after multiplying by its weight p^(j/2+c) is therefore at most 2(a+1), because j/2<=ceil(j/2) and c<=b. Summing j and c, and multiplying over prime factors, costs only N^o(1). This proves the claimed actual first-box average. Applying (1) to all possible determinant square roots for each first representation gives fixed-modulus joint cross-pair count <=N^o(1) H⁸/d² also for arbitrary nonunit residues and even d. Reduction to a fixed divisor or prime as in §3 extends the fixed-modulus threshold for d>H as well.

For the variant where d≤H varies within N^o(1) choices per first representation, use instead the uniform trivial square-root count ≤N^o(1) sqrt(d) and (4). For d≥D0 this yields N^o(1) H⁸ D0^(-3/2), hence a weaker, but still power-saving, modulus threshold log_N d >11/576. A large d>H with prime factors <=H reduces to a divisor d'∈[sqrt(H),H], sufficient since 3t/4>0.045>11/384. A prime factor exceeding H is covered by the squarefree theorem with at most two square roots per odd prime (and the exact even prime case).

This variant does not show that the spectral kernel imposes discriminant-square matching. The geometric-modulus and generic-complement caveats of §3 remain unchanged.

Independent exact integer square-mask check: 981 product–determinant-square fibers corresponding to 2,050,214 weighted residue tuples at p^a=2,4,8,16,32,3,9,27,5,25,7 passed the explicit polynomial-in-a collision and singular-average bounds. This uses direct exact kernel cardinalities and sums, not an empirical estimate.
