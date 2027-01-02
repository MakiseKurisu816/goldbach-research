# R94 — Unrestricted odd prime fourth-power simultaneous matching

January 2, 2027. Continuation of R91 in the same original R88 scaled eight-slot box. This establishes a stronger conditional triple-mask count, only when genuine product, squared determinant and cross-projective flags are all present. No implication that the actual trace forces the flags and no unconditional reserve gain.

## 1. Equations, rank strata and lifts

For the first tuple in coordinates x=a−c, y=b−d, c,d, set r=xy, Z=xd−cy, S=xd+cy+xy, V=cd, U=V+S. Use primes for the other tuple. The three congruences over the integers are F=r−r'=0, G=Z²−Z'²=0 and J=SV'−VS'=0, modulo p^k. Let p be odd. R91 proves O(p^5) first residue solutions, O(p^4) solutions on Z=Z'=0, Jacobian rank at least two when Z≠0, and O(p²) rank-zero solutions. We use the same unrestricted all-residue convention. For every base rank j, lifting the three equations from p^i to p^(i+1) has at most p^(8−j) choices of eight next digits, since the derivative matrix is fixed modulo p. Call the three successive digit blocks h_1,h_2,h_3.

**Claim:** the unrestricted count modulo p^4 is O(p^23), absolute constant.

Rank at least two is already O(p^5 p^18)=O(p^23). Rank one and zero require additional first- and second-digit constraints.

## 2. Rank one with nonzero gradient of F

The base lies in Z=Z'=0, and the first-digit linear system consists (if consistent) of the single affine F hyperplane in eight variables. Write z_1=Z/p mod p, z'_1=Z'/p mod p. Each is affine in h_1. On a tuple with (x,y)≠(0,0), a change of the corresponding c or d digit varies z_1 with nonzero coefficient, without affecting F or the other tuple. On a tuple with x=y=0 but (c,d)≠(0,0), a change of its x or y digit varies z_1 with nonzero coefficient, again without affecting F (its gradient is zero on that tuple) or the other tuple. Thus unless one entire base tuple is zero, z_1,z'_1 are two independent affine coordinates on the F hyperplane. This argument also shows their linear parts independent modulo the row of the rank-one Jacobian.

The necessary congruence G mod p^3 is z_1²−z_1'²=0. If z_1=±z_1'≠0, there are O(p^6) choices of h_1. To lift to p^4, write Z/p=z_1+p z_2 mod p² and similarly on the other side using fixed representatives; the condition on h_2 is affine with linear part 2z_1∇Z−2z'_1∇Z'. This is independent of ∇F by the preceding coordinate variation. It costs one further factor p in the rank-one second-digit system. (The constraint concerns h_2 even though it is a p^4 congruence.) Thus O(p^6) choices of h_2; the final digit has at most p^7 choices. With O(p^4) base solutions this contributes O(p^(4+6+6+7))=O(p^23). If z_1=z'_1=0, independence gives O(p^5) first digits; ignore G thereafter, giving O(p^(4+5+7+7))=O(p^23).

For the exceptional bases where one entire tuple vanishes, the opposite tuple has nonzero F gradient and r=Z=0. Either x≠0,y=d=0 (c free), or y≠0,x=c=0 (d free). These bases number O(p²); naive rank-one lifting O(p^21) is sufficient.

## 3. Rank one with zero gradient of F

Now x=y=x'=y'=0 at the base. Take their integer representatives zero. Write the lifted differences as pX,pY,pX',pY'. Their first digits are X_1,Y_1,X'_1,Y'_1. The nonzero rank-one row is ∇J and involves only the difference digits; with the other four coordinates fixed at their base residues, the first constraint is the homogeneous nonzero linear form
 L = V'(dX_1+cY_1) − V(d'X'_1+c'Y'_1) =0.
There is no constant term because at the chosen base representatives F,G,J are identically zero. Set q=XY−X'Y'. Its rank over odd F_p is four. Its restriction to ker L (dimension three) has radical of dimension at most one: if a vector in ker L is orthogonal to ker L under the nondegenerate bilinear polarization of q, it belongs to (ker L)^⊥, of dimension one. Consequently this restricted quadratic has rank at least two and is nonzero. Its zero locus has O(p²) points in three variables, by the elementary degree-two polynomial root count.

The necessary F condition mod p^3 is q=0 on first differences. Together with the free four c,d,c',d' digits this gives O(p^6) admissible first lifts. Outside the radical of the restricted quadratic, the derivative of q is not proportional to L. The F constraint mod p^4 (equivalently q=0 mod p²) therefore imposes an independent affine linear constraint on the second-digit lift, giving O(p^6) second digits and p^7 final digits. In the radical there are O(p) possible four first differences, hence O(p^5) first lifts; use p^7 each for the two subsequent digits. Counting O(p^4) base solutions gives the same O(p^23) in both cases.

## 4. Rank-zero bases

There are O(p²) base points by R91. Again all difference representatives vanish; F/p²=q and G/p² is the difference of two squared linear forms modulo p on first digits,
 (dX_1−cY_1)^2−(d'X'_1−c'Y'_1)^2.
Except for the all-zero base, this polynomial is nonzero and factors as the product of two nonzero linear forms (they may be proportional); this is because at least one of c,d,c',d' is nonzero, and their forms involve disjoint pairs of variables. Its zero set is a union of at most two hyperplanes. On each the restriction of the nondegenerate rank-four q has rank at least two, as in section 3; thus the common zero set has O(p²) first-difference choices. There are O(p^6) first lifts including the four other digits. If the first difference vector is nonzero, its full q gradient is nonzero, so F mod p^4 imposes one affine constraint on the second digits, giving p^7; the final digits have at most p^8. Total O(p^(2+6+7+8))=O(p^23). If that vector is zero, there are only p^4 first lifts and the bound is O(p^(2+4+8+8))=O(p^22).

For the all-zero base, use merely the first-digit quadratic q=0 (necessary from F mod p^3), giving O(p^7) first lifts and at most p^8 each for second and third. Its contribution is O(p^23). This completes the count, without unit restrictions, also at p=3.

## 5. Composite consequence

For d<=H, write d=s w² z³ u⁴ v where s,w,z,u are products of odd primes of exact exponents one, two, three and four; v is the remaining power of two times odd 5-full number. The factors are coprime. CRT, R91 and the new count give
   N^o H^8 / (s³ w^5 z^7 u^9 v²).
The residual v uses R79's simultaneous two-flag bound; constants contribute only N^o for polynomial-size moduli. Standard box lifting and invertible scaling by the two heavy primes are as in R88.

The sum of s^-3 w^-5 z^-7 u^-9 over s w² z³ u⁴>=X is O((1+log X)^3 X^-2) for X>=1. For completeness, induct on the exponents: the previous tail estimate at X/a^j for a<=X^(1/j) multiplies by a^(-2j−1), producing a harmonic sum; the tail a>X^(1/j) contributes O(X^-2) by summing a^(-2j−1) times the finite smaller-exponent sums. As in R91 one can drop squarefreeness and coprimality in this upper bound. Odd 5-full numbers have counting function O(Y^(1/5)): write each as A^5 B^6 C^7 D^8 E^9 by separating exponents modulo five, with B,C,D,E squarefree; summing their respective powers to −1/5 times the exponents converges. Summing the geometric factors for powers of two preserves O(Y^(1/5)). Therefore sum over v<=D0 and v>D0 gives
   sum_{d>=D0} 1/(s³ w^5 z^7 u^9 v²) ≪ (1+log D0)^3 D0^(-9/5).
For the d>H case, use exactly the R85 inherited divisor-selection or large-prime elimination already invoked by R91. Thus the unrestricted conditional triple-mask bound is
   N^o H^8 / min(D0,sqrt(H))^(9/5).
It improves R91 exponent 7/4 to 9/5 and the strict off-kernel threshold 11/672 to 55/3456, provided H=N^t with t>0.06. This is only a genuine triple-mask result, not a generic trace estimate or an unconditional proof. The all-target signed spectral gap 11/1536 and unconditional reserve remain open/unchanged.

## 6. Independent base-strata audit

Exhaustive enumeration over all eight-slot base solutions at p=3,5,7,11 checked every rank assertion, the two independent affine-coordinate directions when rank=1 and ∇F≠0 unless one tuple is zero, the exceptional zero-tuple classification, the homogeneous linear form when ∇F=0 and rank=1, and nonzero G factors on nonzero rank-zero bases. Rank counts (0,1,2,3) respectively: p=3 (33,328,136,384); p=5 (113,2960,1856,7936); p=7 (241,11832,10584,46656); p=11 (641,73640,81000,512000). All assertions passed, covering 750,340 base solutions total. This merely audits the rank stratification and is not an enumeration modulo p^4.
