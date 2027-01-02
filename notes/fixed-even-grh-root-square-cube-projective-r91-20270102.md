# R91 — All-residue exact prime-square and prime-cube projective matching

January 2, 2027. Same conditional arithmetic triple-mask setting as R88. Auxiliary modulus coprime to the two heavy primes, all residue classes allowed, and the pair of actual representations must satisfy genuine simultaneous product, squared determinant and cross-projective matching. These are counting results, not a claim that the actual Kloosterman trace forces the masks. No unconditional reserve or generic all-target gain is inferred.

## 1. Coordinates and prime residue layers

Fix an odd prime p. Work in invertible scaled slots a,b,c,d, as in R88. Adopt difference coordinates x=a−c and y=b−d; then
 r=xy, Z=xd−cy, S=U−V=xd+cy+xy, V=cd, U=V+S.
For the second representation use primes on all symbols (the prime denotes the second tuple, not differentiation). The three congruences modulo p^k are
 F=r−r'=0, G=Z²−Z'²=0, J=SV'−VS'=0. 
Over F_p, R88 proved O(p^5) solutions in eight slots, with absolute constant. We sharpen the strata relevant to lifting.

If Z≠0 on a solution mod p, then Z'≠0 as well. At least one of x,y is nonzero; hence the gradient of F is nonzero. The gradient of G has a nonzero c or d entry on the first tuple, because its c,d partial derivatives are −2Zy and 2Zx, while F has neither. Thus the 3 by 8 Jacobian rank of (F,G,J) is at least 2. Here odd p is important.

The stratum Z=Z'=0 has only O(p^4) solutions mod p. When r=0, each quadruple with xy=0 and xd−cy=0 has O(p²) choices: if x=0 then cy=0, so either c=0 or y=0; the y=0 case is symmetric. When r≠0, x,y both unit, choose r,x,t where t=cy=xd. Then y=r/x, c=t/y, d=t/x; U=(t+r)²/r and V=t²/r. Fix first r,x,t and choose x'≠0 for the second. The projective congruence factors (up to unit and sign)
 ((t+r)t')²−(t(t'+r))² = r(t'−t)[2tt'+r(t+t')]=0.
For fixed t the latter linear factor has slope 2t+r and constant rt; they cannot both vanish because r≠0. Thus there are at most two second t' for each x'. Counting r,x,t,x' gives O(p^4) in this stratum.

Finally Jacobian rank zero implies ∇F=0, hence x=y=x'=y'=0. In these coordinates S=S'=0. At such a point ∇J has first difference-coordinate components V'(d,c), and second components −V(d',c'). Its remaining components vanish. For this to be zero, either one pair (c,d) or (c',d') is zero, or both cd and c'd' are zero. The first two possibilities each give p² choices, and the last (2p−1)². Consequently the rank-zero locus has O(p²) points.

## 2. Complete count modulo p²

For a base solution mod p of Jacobian rank j, the first lift modulo p² gives affine linear constraints on eight lift digits, hence at most p^{8−j} solutions (zero if inconsistent). For Z≠0, there are O(p^5) bases of rank≥2, giving O(p^11). For Z=0, rank≥1 has O(p^4) bases and at most p^7 lifts, giving O(p^11); rank zero has O(p²) bases and at most p^8 lifts. Thus the entire unrestricted triple count modulo p² is O(p^11). No nonsingularity assumption or unit residue flag is needed.

## 3. Complete count modulo p³

For a given base rank j, the rank of the linear system in each additional digit remains j (the Jacobian is reduced at the same mod-p tuple). Thus rank≥2 contributes O(p^5 p^{12})=O(p^17), including all Z≠0. Rank 1 and rank 0 lie in Z=Z'=0. To obtain one additional factor p over trivial linear lifting there, use an actual quadratic constraint at the first lift digit.

Rank 1 with ∇F≠0: the possible first lift digits satisfy an affine hyperplane specified by F, if the system is consistent, because the other rows are multiples of ∇F. Write Z=p z_1 mod p² and Z'=p z_1' mod p², so the additional necessary congruence modulo p³ is z_1²−z_1'²=0 mod p; the first digit forms z_1,z_1' are affine linear in the eight lift digits. Some side has x or y nonzero because ∇F≠0. Vary the c or d lift digit on that side whose coefficient in the corresponding z_1 is nonzero. This direction lies within the affine F hyperplane (F depends only on x,y,x',y'), and changes only its side's z_1, not the opposite z_1. Therefore the quadratic z_1²−z_1'² is not identically zero as a polynomial on the hyperplane. The restricted polynomial has degree at most two, hence at most 2p^6 zeros in the seven independent lift coordinates. This elementary polynomial root count holds even for p=3 since degree 2<p. The next lift contributes at most p^7, so all such bases contribute O(p^4 p^6 p^7)=O(p^17).

Rank 1 with ∇F=0: the base has x=y=x'=y'=0. All first-lift differences are multiples of p, say pX,pY,pX',pY'. Then F=0 mod p³ imposes XY−X'Y'=0 mod p. At rank 1, any consistent first-lift affine system specifies one hyperplane in the eight digits. The homogeneous quadratic XY−X'Y' has rank four over every odd F_p and does not vanish identically on an affine hyperplane: otherwise after an affine linear change of variables it would be divisible by the hyperplane's affine linear equation. Its degree-two homogeneous part would be a product of two linear forms of rank at most two, contradiction. Thus again the first-lift admissible digits number O(p^6) by the polynomial root count, the next lift at most p^7, for O(p^17) over O(p^4) bases.

Rank zero: there are O(p²) bases, and again x=y=x'=y'=0. The nonzero quadratic XY−X'Y'=0 costs one digit among eight, even if we ignore all first-lift linear constraints. Therefore there are O(p^7) admissible first-lift digits and at most p^8 next-digit lifts: O(p^17) overall. The polynomial zero bound used here follows by induction in the number of variables, or by the elementary finite-field Schwartz bound, and does not require generic smoothness.

Combining the strata proves the unrestricted odd prime-cube complete triple count O(p^17). The result covers squared determinant, with exact determinant as a submask. We do not assert any such bound for higher prime powers.

## 4. General composite improvement and threshold

For d<=H in the R88 original slot box, factor d=s w² z³ v where s,w,z are products of odd primes of exact exponent one, two, three respectively, and v contains all 2-adic powers and odd primes of exponent at least four. These factors are pairwise coprime. CRT, R88 p^5, the new p^11 and p^17 counts, and the R79 two-flag all-residue bound on v give
 count <= N^o H^8/(s³ w^5 z^7 v²).
Products of absolute local constants are subpower for polynomial-size d. The scaling maps are invertible since d coprime to the two heavy primes; standard residue box lifting d<=H applies uniformly.

For X>=1, sum over unrestricted positive s,w,z with s w² z³>=X. First summing s,w gives O((1+log Y)/Y²) for Y>=1: for w<=sqrt(Y), sum_s s^-3 <= C w^4/Y², hence sum_w w^-1/Y²; the w tail costs O(Y^-2). Next sum z<=X^(1/3), producing the bound O((1+log X)^2 / X²), with the z tail bounded by O(X^-2). The set of v=2^e times odd 4-full integer has counting function O(X^(1/4)): write any such odd integer as A^4 B^5 C^6 D^7 by separating prime exponents modulo four (each of B,C,D squarefree), yielding a convergent sum over B^-5/4,C^-6/4,D^-7/4, then sum the geometric factor 2^-e/4. Hence summing v<=D0 gives O((1+log D0)^2 D0^-7/4), and the v>D0 dyadic tail of v^-2 has order O(D0^-7/4). Dropping coprimality and squarefreeness in the upper sum is harmless.

Thus arbitrary both-side-selected polynomial-size moduli d>=D0 coprime to the heavy primes, completely unrestricted slot residues, satisfy the genuine TRIPLE-mask count
       N^o H^8 / min(D0,sqrt(H))^(7/4).
For d>H, use R85's divisor selection in [sqrt(H),H] if H-smooth, inheriting all three flags, else large prime elimination H^7 (stronger than H^(8−7/8)). Consequently, for D0>N^(11/672+epsilon) and H=N^t with t>0.06, the count meets the off-kernel saving 11/384 with strict margin. Compare R88's 11/576; this improvement uses no unit chart, but still requires genuine simultaneous triple flags on the same two actual representations. It does not establish their forcing by the trace. Conditional all-target gap 11/1536 unchanged; no unconditional reserve gain or strong Goldbach proof.

Independent exhaustive exact residue counts: group all q^4 representations by (r,Z²) and (U,V), then sum multiplicity products for pairs with UV'−VU'=0 mod q. Results q=3:881; 5:12865; 7:69313; 9:1126305; 25:329190625; 27:726125553. For q=p² the counts are <6.75 p^11, q=3³ <5.63 p^17. The proof is from explicit rank strata and finite-field affine polynomial root counts, not extrapolation.
