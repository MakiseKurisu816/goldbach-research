# R88 — Nonunit projective triple masks and averaged composite singularities

January 2, 2027. Same conditional rank-four D/O off-norm positive absolute endpoint as R85. Fix distinct heavy primes k1,k2, R=k1k2, H=N^t, t>0.06. All actual nonzero h slots lie in [-CH,CH]; weights N^o(1). The required representation-pair saving remains >11/384. Auxiliary d is positive polynomial-size, coprime to R and may be selected by both actual representations. These are arithmetic support bounds, not claims that the trace forces the masks.

Set a=k2 h1,b=k2 h1',c=k1 h2,d1=k1 h2', so the map from four slots is invertible modulo any auxiliary modulus coprime to R. Write U=ab,V=cd1,W=ad1+bc,Z=ad1−bc=R D; r=(a−c)(b−d1)=U+V−W. R85's identity Z²=(U−V)²−2r(U+V)+r² applies. We study simultaneous matching r'=r, D'^2=D², UV'−VU'=0 modulo auxiliary modulus (exact determinant matching included). The primes dividing R are excluded. Absolute product matching follows by sign branches as in R85.

## 1. Odd prime triple matching, entirely nonunit allowed

Over F_p for odd p, each representation determines the outer-product matrix M=(a,c)^T(b,d1) with entries U,ad1,bc,V. Each nonzero rank-one matrix has exactly p−1 factor decompositions, because its column space determines the first factor up to a nonzero scalar and the second is then unique. M=0 has 2p²−1 decompositions (one of the factors is zero).

If (U,V) is nonzero, projective matching implies (U',V')=lambda(U,V) for lambda in F_p, including zero. Substitution in the R85 identity gives
 (lambda−1)[(lambda+1)(U−V)²−2r(U+V)]=0.
Unless identically zero, this polynomial has at most two roots. Each lambda fixes U',V',W'; square matching fixes Z' up to two choices and 2 invertible fixes the cross-products. Thus at most four second matrices, each with at most p decompositions, except zero M'. Zero M' requires r=Z=0.

For r=Z=0 the first and second each have O(p²) representations: r=0 implies a=c or b=d1; if a=c, Z=a(d1−b)=0 gives either a=c=0 or b=d1, each with p² choices. The symmetric implication holds if b=d1. Hence all these pairs cost O(p⁴), including zero matrices. If the polynomial above is identically zero, then U=V≠0 and r=0 (2 and U+V are units), giving Z=0 by identity, already covered.

If (U,V)=(0,0), there are O(p²) first representations, since ab=cd1=0. For r=0 the identity gives Z=0, handled. For r≠0, choose any second a',c' with a'−c'≠0 and choose one of ≤2 Z' square roots. Then b'−d1'=r/(a'−c') and Z'=(a'−c')d1'−c'(b'−d1') determine b',d1' uniquely. Hence O(p²) second representations and O(p⁴) such pairs.

All remaining first choices O(p⁴) have at most 4p second choices. Total <=C0 p⁵ for an absolute constant C0. Thus CRT and the actual original slot box lifts give N^o H⁸/d³ for each odd squarefree modulus d<=H, without ANY unit flags. No independence of actual slots is assumed beyond an enclosing box. Union over arbitrary both-side-selected d>=D0 gives N^o H⁸/D0² for d<=H. R85 reduction of smooth large d to [sqrt(H),H], and its large-prime elimination O(N^o H⁷), extend this to H⁸/min(D0,sqrt(H))². Thus the 11/768 threshold holds on all odd squarefree triple-matched masks without unit restrictions.

## 2. Odd composite singular average in the unit chart

For an odd p^a0 dividing d, impose r,U,V,U',V' units only modulo p. In R85 the second fiber bound is at most 4 p^a0 gcd(v_p,D)gcd(v_p,E), where v_p=p^floor(a0/2), E=r(U+V)−(U−V)². We remove both singular penalties in the first-pair average.

All scaled a,b,c,d1 are units. Define t=a/c, u=b/d1; r unit forces t,u !=1 modulo p. Direct expansion yields
 E=−ac(b−d1)²−bd1(a−c)²=−abcd1 [t+t^(-1)+u+u^(-1)−4].
 Z=cd1(t−u).
If D=0 modulo p, then t=u and E is unit, because t+t^(-1)−2=(t−1)²/t and 2 is a unit. Thus D and E divisibility never occur together at this p. The E zero locus in the two unit variables is smooth modulo odd p on this chart: derivatives 1−t^(-2),1−u^(-2) could both vanish only at t,u=±1. The r condition excludes 1, and t=u=−1 gives −8 rather than zero modulo any odd p. For fixed t mod p there are at most two u solving E=0 (quadratic after multiplication by u). Thus at most 2p solutions modulo p, each lifts to exactly p^{j−1} two-dimensional solution pairs modulo p^j because one partial derivative is a unit: choose one free digit at each step and uniquely solve the other. Hence <=2p^j pairs (t,u) modulo p^j with E divisible by p^j; D=0 has <=p^j. In four unit variables modulo p^a0, each t,u fixes a,b given c,d1, and lifts modulo p^j have p^{2(a0−j)} possible pairs. Accordingly #first with p^j dividing E or D <=2 p^{4a0−j}; this is exact uniform counting in completed residue classes, not a density assumption about original primes.

Since D and E cannot share p, their product singular penalty is 1 or the single nontrivial gcd. It is bounded by
 1+sum_{j=1}^{floor(a0/2)} p^j (1_{p^j|D}+1_{p^j|E}).
Summing over first gives at most (1+3 floor(a0/2))p^{4a0}. Multiplying R85's per-first 4p^a0 bound gives O((a0+1)p^{5a0}) complete pair residues. Thus the singular factors are removed in the fixed-modulus pair average even for arbitrary odd powers, with only divisor-type loss. No pointwise uniform bound is claimed. This proof is valid under stated unit conditions at this p, independently of other primes.

## 3. Mixed moduli with arbitrary 2-part and nonunit singleton primes

Combine Section 1 at odd exponent-one primes, Section 2 at odd repeated primes with actual units r,U,V,U',V' modulo those primes, and R79's two-flag all-residue complete count N^o (2^a)^6 at the 2-part. For d=2^a m<=H we obtain actual pair bound N^o H⁸/(2^{2a}m³); all units required only at repeated odd primes, not singleton odd primes or 2. Product weights included by the N^o envelope. Sum over all d>=D0:
 sum_{a>=0} 2^{-2a} sum_{m>=max(1,D0/2^a)} m^{-3} <= O((1+log D0)/D0²).
Indeed each a<=log2 D0 costs O(D0^-2) and the tail is geometric. No assumption on bound of 2-adic exponent. Reduction to medium divisor for H-smooth large d preserves unit conditions: any odd prime repeated in divisor was repeated originally. With p>H use R85 two-flag large-prime H⁷ elimination, as the triple implies two flags. Thus arbitrary both-side-selected polynomial moduli in this mixed unit chart attain H⁸/min(D0,sqrt(H))² up to N^o, sufficient for D0>N^(11/768+epsilon). This is not a statement that geometry forces any unit or matching flag.

## 4. General composite triple masks with absolutely no residue flags

For each modulus d=s v, where s is product of odd primes occurring to exponent exactly one, and v contains the entire 2-part and odd repeated prime powers, use Section 1 on s and the R79 two-flag all-residue pair count N^o v^6 on v. CRT gives a fixed-modulus actual bound N^o H⁸/(s³v²) for d<=H. All residues admitted at every prime, no nondegeneracy. Integers v=2^a w with odd powerful w (every prime exponent >=2) have counting function O(sqrt(X)): write each w=x²y³ with y squarefree (each even exponent contributes to x; each odd exponent >=3 includes one y³), so #w<=Y <= sqrt(Y) sum_{y>=1} y^-3/2. Summing over 2^a gives bounded geometric multiplier. Hence for v<=D0 the inner sum over s>=D0/v gives O(v²/D0²), cancelling v^-2, total O(D0^-3/2). For v>D0 dyadic summation of v^-2 over O(sqrt(v)) such v gives O(D0^-3/2), with inner s sum bounded. Consequently arbitrary both-selected modulus triple matches with no residues excluded have count
 N^o H⁸ / min(D0,sqrt(H))^(3/2).
Same large-modulus reduction: inherited flags, and R85 p>H estimate H⁷ is stronger than H^(8−3/4). This pays the off-bracket for D0>N^(11/576+epsilon) (strict margin) or medium smooth modulus, since (3/4)t>.045. Improvement over R85's 11/384 two-flag both-side threshold; no unit or first-selection hypothesis. It is not claimed sharp; the powerful composite projective fibers are not fully resolved.

No projective matching forced from the actual Kloosterman trace is proved here. These bounds apply solely if an actual same-support mask supplies the three simultaneous congruences for a common modulus. No generic all-target closure, no signed trace lower bound, unchanged conditional deficit 11/1536, unchanged unconditional reserve, no proof of strong Goldbach.

Independent finite sanity checks: complete enumeration of all four scaled residues, grouping by (r,Z²) and projective coordinate (with zero vector matching all), gave total triple-matched ordered pairs 881,12865,69313,667281,1542913 at p=3,5,7,11,13 respectively, all below 4.16 p^5. Exact restricted (t,u) tests at p^j=3,9,27,5,25,49,121 confirmed D and E never share p, D roots <=p^j and E roots <=2p^j. The proof is by complete residue counts and CRT above, not extrapolation from these tests.
