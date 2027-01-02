# R97 — All odd prime powers, arbitrary composite triple matching

January 2, 2027. Same genuine triple masks as R88–R94, not a claim of trace forcing. In eight slots (x,y,c,d,x',y',c',d') define r=xy, Z=xd−cy, S=xd+cy+xy, V=cd, and primed companions. Let F=r−r', G=Z²−Z'², J=SV'−VS'. For all odd primes p and all k>=1 we prove

    T_k(p) := #{F=G=J=0 mod p^k} <= C (k+1)^3 p^(6k−1).

The constant C is absolute. This strengthens and subsumes the R94 p^5 count, and asymptotically attains the exponent-two modulus-tail saving without unit flags.

## 1. Elementary auxiliary probability bounds

Work with independent uniform p-adic digits, or finite residues to the required precision. For independent uniform a,b mod p^m, P(ab=0) <= (m+1)p^(−m), by partitioning v_p(a)=0,...,m−1 and the zero residue. Hence the same bound holds for A²=B² (change (A,B) to (A−B,A+B), invertible since p odd). For fixed A, P_B(B²=A² mod p^m) <= 2 p^(−m+min(v_p(A),floor(m/2))): if v(A)<ceil(m/2), the two possible root balls are ±A mod p^(m−v(A)) (when 2v(A)<m); otherwise B must vanish mod p^ceil(m/2). The displayed cap agrees in the borderline where m is even. Thus if A is uniform multiples of p^b, the averaged probability is <= O(m+1) p^(−m+b), even when b>=m (then the right side is harmless). This follows from E p^min(v(A),floor(m/2)) <= O(m+1)p^b using valuation tails.

For determinant D=XY−UV of a 2 by 2 matrix of independent uniform p-adic integers, P(v(D)>=j)<=3p^−j. Indeed condition on min(v(X),v(U))=a, whose probability is <=p^−2a; if a<j the linear congruence in (Y,V) has probability p^(−j+a); if a>=j the total tail is p^−2j. Geometric summation proves the bound. Consequently A=pD obeys E p^min(v(A),floor(m/2)) <= O(m+1)p.

A further elementary bound used below: fix B divisible p^b, v0 mod p arbitrary, V uniform with residue v0 and u uniform independent. For b>=a>=0,

    P(p^(2a) divides Vu²−Bu) <= C p^−a.                       (1)

For t=v(u)<a, the congruence in V is modulo p^(2a−2t): B/u is integral because b>=a>t. Since V is prescribed mod p only, the probability is at most p^(−2a+2t+1). Multiply the probability p^−t for t, sum t<a, and add the tail p^−a; this is O(p^−a) by geometric summation. All statements hold uniformly at finite precision adequate for the displayed congruences.

## 2. Base strata and rank at least two

R91 established O(p^5) first residues in total, O(p^4) with Z=Z'=0, all bases with Z nonzero have Jacobian rank at least two, rank zero has O(p²) residues, and in rank zero x=y=x'=y'=0. Rank zero requires either one entire (c,d) pair zero, or both pairs axial cd=c'd'=0. These follow from the explicit difference-coordinate calculations in R91. For rank>=2, each additional digit obeys at least two independent linear constraints, giving O(p^5 p^(6(k−1)))=O(p^(6k−1)). For the following ranks take k>=3 and m=k−2; k=1,2 are covered by R91.

## 3. Rank one and grad F nonzero

For bases with neither tuple identically zero, grad F, grad Z, grad Z' are independent: on each side, vary c or d in a direction changing its determinant if the differences are nonzero; if the differences vanish, vary its x or y using a nonzero coefficient c,d, since F has zero gradient on that side. These directions lie in ker grad F and affect only the corresponding determinant. Thus there is an invertible 3-coordinate minor over F_p. At each lift digit the map to (F,Z,Z') has exactly p^5 preimages for each compatible new digit triple. In particular F=0 costs p^−(k−1) and conditional normalized A=Z/p, B=Z'/p are independent uniform modulo p^(k−1). G mod p^k reduces to A²=B² mod p^m. Ignore J thereafter. Per base the lift bound is
 p^(7(k−1)) O(m+1)p^−m. With O(p^4) bases this gives O((k+1)p^(6k−1)).

If one entire tuple vanishes at base, opposite tuple has grad F nonzero and F=Z=Z'=0. There are O(p²) such bases (opposite x or y nonzero, other difference zero and respective d or c zero). Fix all four lifts of the vanished tuple first, normalized determinant A=pD where D is determinant in four independent normalized variables. In the opposite tuple, F and its determinant have independent gradients, since some difference is nonzero and the determinant c/d derivative does not affect F. Digit counting gives F=0 and conditional B=Z'/p uniform for every fixed vanished tuple. Thus averaged G cost O((m+1)p^(−m+1)), by section 1. Including all four vanished tuple lifts, total O(p² p^(7(k−1)) (m+1)p^(−m+1))=O((k+1)p^(6k−2)), smaller than required.

## 4. Rank one and grad F zero: uniform rank-two polynomial lemma

At base all differences zero, so write original x,y,x',y'=pW with W=(X,Y,X',Y'), q(W)=XY−X'Y'. Fix c,d,c',d' modulo p^k (p^(4(k−1)) choices per base). H=J/p is a linear form plus p times a quadratic in W. Its reduction L is nonzero because the original Jacobian has rank one and grad F zero. Choose pivot W coordinate with linear coefficient unit in H. For any other three coordinates the equation H=0 mod p^(k−1) uniquely determines the pivot by successive single-variable affine lifts. This solution can be represented by an integral polynomial to any required finite precision: write the pivot as a unit-denominator linear form of the free variables plus p times a quadratic expression in pivot and free variables (unit inverse use integer representative modulo sufficient precision). Iterative substitution, starting with the linear term, gains one p-adic digit each iteration. Thus q evaluated on the solution is congruent modulo p^m to an integral polynomial f in the three free coordinates, whose reduction mod p is q restricted to ker L, of quadratic rank >=2: for a nondegenerate four-dimensional form the radical of a hyperplane restriction has dimension at most one. In fact f is rank>=2 quadratic plus possible linear/constant terms mod p (here no such terms needed).

Lemma: for any integral polynomial in n variables whose mod-p polynomial is of degree two, with homogeneous quadratic rank at least two, P(f=0 mod p^m)<= C(m+1)p^−m, uniformly regardless of higher-degree integral coefficients divisible p. Proof: smooth zero residues number <=2p^(n−1) by degree-two root count; each has unique solved digit in a nonzero derivative direction, giving smooth probability <=2p^−m. Singular zero residues have size <=p^(n−2) because the affine gradient is a linear system of rank >=2. For each singular residue a, if p² does not divide f(a), no lifts to m>=2. Otherwise g(T)=f(a+pT)/p² is integral (Taylor coefficients are integral, the linear terms divisible p²) and mod p has the same homogeneous quadratic rank >=2, since its quadratic coefficient mod p is the quadratic coefficient of f and terms of degree >=3 vanish after dividing by p². Its constant and linear terms may vary freely, which the lemma allows. Thus for m>=2 probability is <=2p^−m+p^−2 P_{m−2} where P_j denotes the supremum under the same hypothesis. Induction with P_0=1 and P_1<=2/p proves the assertion. This argument is integral polynomial lifting, not an invocation of an unproved analytic normal form.

F=p²q requires f=0 mod p^m, so this lemma gives per base at most
 p^(4(k−1)) p^(3(k−1)) C(m+1)p^−m.
With O(p^4) bases, O((k+1)p^(6k−1)). This directly covers the radical branch audited for p^5, with no assumption of full regularity.

## 5. Rank-zero nonzero bases: discard J, use q and normalized determinant flags

All differences vanish at base; write pW as above. Put A=Z/p=dX−cY, B=Z'/p=d'X'−c'Y'. Then F and G require q(W)=0 and A²=B² mod p^m. We bound the probability over all eight lift digits by O((m+1)^2)p^(−2m+1), ignoring J. This is sufficient because there are O(p²) bases and p^(8(k−1)) unconstrained lifts per base.

If both coefficient pairs are nonzero at base, both are axial. By swapping (x,c) with (y,d) on either side (does not affect G as it uses determinant squared; F, J unchanged), assume c,c' units. On a side use invertible variables u=X/c, A=dX−cY, V=cd; then XY=Vu²−Au. For fixed unit c, u,A are independently uniform, and V uniform in its prescribed mod-p residue (here zero), independently of u,A. Same for primed side. The A²=B² flag costs <=(m+1)p^−m. Conditional on A,B,u,u', the equation Vu²−Au=V'u'²−Bu' modulo p^m is linear in the free V,V' lifts. Let a=min(v(u),v(u')). The probability is <=p^(−max(m−1−2a,0)). Averaging over u,u' costs at most O(m+1)p^(−m+1): partition exact a smaller than ceil((m−1)/2), use P(a>=j)=p^(−2j); the remaining tail is no larger. So total <=O((m+1)^2)p^(−2m+1).

If one coefficient pair vanishes (say c,d), write c=pC,d=pD, and choose opposite c' unit by swapping coordinates if needed. On first side A=p(DX−CY), q0=XY. On opposite side use B,u',V' independently uniform except the prescribed base residue of V', with q'=V'u'^2−Bu'. Set h=ceil(m/2), a=min(v(X),v(Y)). For a<h, divide X,Y by p^a and split into two choices according to which is a unit (overlap allowed for upper bound). The event X,Y both divisible by p^a has density p^−2a. On the primitive branch, fixing the unit normalized coordinate, q0=q' costs at most p^(−m+2a) over the other normalized coordinate, provided p^(2a)|q'. For each fixed such X,Y the conditional A is uniform multiples of p^(a+1) because one normalized coefficient of linear map D X−C Y is unit. Thus the G conditional probability P_A(A²=B²) depends only on B,a, not on the exact X,Y. It vanishes unless B divisible by p^(a+1) (since a+1<=h), and its average over B is <=O(m+1)p^(−m+a+1) by section 1. For every such B, condition p^(2a)|q' costs O(p^−a) over u',V', by (1). Combining these conditional estimates in this order, including the choice of primitive pivot, gives O((m+1)p^(−2m+1)) per a. Summing a<h gives O((m+1)^2)p^(−2m+1). On the residual a>=h, density p^−2h; A then divisible by p^(h+1), hence G forces B divisible by p^h (probability p^−h), and q0=0 mod p^m forces p^(2floor(m/2))|q', whose conditional probability O(p^−floor(m/2)) follows from (1), since h>=floor. Total O(p^(−3h−floor(m/2)))<=O(p^(−2m+1)). All arguments allow nonunit V'; the base condition need not force it zero.

Thus every nonzero rankzero stratum together contributes O((m+1)^2 p² p^(8(k−1)) p^(−2m+1))=O((k+1)^2 p^(6k−1)).

## 6. All-zero residue and induction

At the all-zero base all eight original variables divisible p. F is homogeneous degree 2, G and J degree 4. Writing slots p times new slots, the triple equalities modulo p^k imply the same three homogeneous equalities modulo p^(k−4) in new slots, whenever k>=5. New slots range mod p^(k−1), so each solution modulo p^(k−4) has at most p^24 lifts. This is a necessary relaxation, enough for the upper bound. Hence T_k <= C0(k+1)^2 p^(6k−1)+p^24 T_(k−4), for k>=5, with uniform C0 from all other strata. The verified R91 and R94 counts establish the uniform base cases k=1,2,3,4. Since 24+6(k−4)−1=6k−1, induction / summation over steps of four gives T_k <= C(k+1)^3 p^(6k−1). No constants grow in p.

## 7. Composite improvement

For d<=H coprime to the heavy primes, CRT uses the new bound at every odd p^k|d. Per prime-power local constant C(k+1)^3 gives a divisor-type subpower factor (bounded by a fixed power of tau(d)); at powers of two retain the prior R79 two-flag all-residue bound. Once transported into the eight-slot original box, the genuine triple matching count is therefore

    N^o H^8 / (d² rad_odd(d)),

where rad_odd(d) is the product of odd prime divisors. For every fixed epsilon>0, sum over d>=D: d^−2/rad_odd(d) <= D^(−2+epsilon) d^−epsilon/rad_odd(d), and the last series converges. Euler factors at odd p are 1+p^(−1−epsilon)/(1−p^−epsilon), convergent product, and the 2 factor is (1−2^−epsilon)^−1. Equivalently, on polynomial-size scales the loss can be presented as N^o by choosing epsilon subpower via standard diagonalization. For d>H use inherited R85 divisor selection in [sqrt(H),H] when H-smooth (all three flags inherit), else large-prime elimination H^7. Consequently unrestricted genuine triple masks across arbitrary composite d yield

    N^o H^8 / min(D0,sqrt(H))^2.

This restores the sufficient off-kernel threshold D0>N^(11/768+epsilon) for H=N^t, t>.06, without any unit residue hypothesis. It is stronger than R94 1/64, and matches the previously attained restricted-mask threshold. It remains entirely conditional on genuine simultaneous product, squared-determinant, and cross-projective flags in the same actual pair. No actual trace forcing, generic signed spectral bound, unconditional reserve improvement or strong Goldbach proof follows.