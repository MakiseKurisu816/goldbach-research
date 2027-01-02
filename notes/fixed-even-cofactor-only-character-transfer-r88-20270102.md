# R88 — Cofactor-only character conversion and simultaneous genuine signed-cycle transfer

January 2, 2027. Same actual retained weighted squarefree z-rough target-unit pairs n+m=N (z=exp(sqrt(log N))), deterministic eligible anchors P(n), and capacities as R70–R85. The result is an exact arithmetic transfer, not a lower bound on the initial signed-cycle packing. It avoids both the odd-cycle restriction and separate character choices for capacity and cycle packing in R85, and reduces the needed conductor on long-anchor carriers. No claim of Goldbach, unconditional reserve change, or conditional/raw credit.

## 1. Exact cofactor-only conversion

Write n=P a, m=Q b on each genuine edge. Take an even quadratic character chi, initially represented by finite independent fair bits on all present prime divisors. Retain precisely the edges satisfying

    chi(a)=mu(a), chi(b)=mu(b).                         (1)

For a genuine character, additionally require chi(n), chi(m) nonzero. Do NOT impose chi(n)chi(m)=+1. The edge sign in R73's full-row gauge is s=−mu(n)mu(m); switching at P by tau(P)=mu(P)chi(P) gives exactly

    s'(n,m)=−mu(a)mu(b)chi(P)chi(Q)=−chi(n)chi(m).     (2)

Thus all selected signs are actual explicitly known character residue signs, with no cofactor-Mobius remainder. Their product around every closed walk equals the original signed product. Unlike R85 where all switched edges became negative, (2) permits both signs and preserves negative cycles of either odd or even length. The resultant sign problem is NOT merely the unsigned nonbipartiteness problem, and there is no claimed sign cancellation from (2) alone.

The cofactor supports of a,b on every edge are disjoint (target units and squarefreeness). Under independent fair bits the probability of (1) is exactly 2^(−k)≥1/4, k the count of nonempty cofactors. In particular the expected actual clean capacity A_chi is ≥A_R/4. Every assignment of the prime bits is realized by some even quadratic character using the CRT construction of R85 §1 (unrestricted conductor); no new arithmetic pairs are created.

## 2. Arbitrary signed cycles and simultaneous capacity transfer

For any genuine simple signed cycle C of h edges let U_C be the event every edge passes (1). Write x_p in F2 for the prime bits and w(c)=Omega(c) mod 2. This event imposes at most 2h linear equations x(a_i)=w(a_i), x(b_i)=w(b_i). These are always jointly consistent: set x_p=1 for every prime (or just the cofactor primes). The rank r_C may be smaller than 2h when cofactors share factors. The exact probability of U_C is 2^(−r_C)≥4^(−h). This holds for every genuine cycle, irrespective of its sign or parity, and requires no separation of anchor primes from cofactors on other edges.

An additional useful fact: condition on U_C. The distribution of independent prime bits is uniform on its nonempty affine solution space. Adding the at most two clean equations of any other genuine edge remains consistent, because the common all-ones bit assignment solves all these equations simultaneously. The new rank increment is at most two. Hence every genuine edge passes with conditional probability at least 1/4, whether or not it belongs to C. By weighted expectation,

    E[A_chi | U_C] >= A_R/4.

For A_R>0 and A_chi≤A_R this gives

    Pr(A_chi >= A_R/8 | U_C) >= (1/4−1/8)/(1−1/8)=1/7.

More explicitly, if the probability on the left is p then E[A_chi|U_C]/A_R≤p+(1−p)/8. Let any feasible fractional packing of original negative cycles of lengths h≤H have weights t_C, total Pi. Define P_chi=sum_C t_C 1_{U_C}; this is the mass of the wholly surviving negative cycles on the selected actual graph, feasible because surviving edges keep the original capacities. Sign invariance (2) ensures every counted cycle is still negative. Linearity gives

    E[P_chi 1_{A_chi>=A_R/8}]
        >= (1/7) sum_C t_C 2^(−r_C)
        >= 4^(−H) Pi / 7.

Consequently ONE character has A_chi>=A_R/8 and a feasible negative-cycle packing mass >=4^(−H) Pi/7 whenever Pi>0. If Pi=0 a character with capacity >=A_R/4 exists by the edge expectation. This transfers BOTH capacity and cycle mass simultaneously and applies to arbitrary mixtures of odd/even negative cycles. It is not an independent distribution claim about actual weights or actual Möbius signs. In particular no nonzero Pi has been proved. Since all-ones is the same witness for every cofactor system, the inconsistency obstruction of R85's extra residue equations disappears, at the price that the output is a genuinely residue-signed, not unsigned, graph.

## 3. Smaller polynomial conductor for actual long anchors

Suppose every retained anchor is at least N^beta for fixed 0<beta<1; thus actual cofactors <=N^(1−beta). For a bounded H family, sample M=1+8t, 1<=t<=T where

    T=ceil(N^((H+1)(1−beta)) (log N)^2).

Define chi_M=Jacobi (./M), and discard each edge on which M is nonunit for either full number. For any event involving a cycle of h<=H edges and at most one other edge, all involved numbers are z-rough. Their combined squarefree prime support has at most 2(H+1)sqrt(log N) distinct primes, so the probability of any nonunit is at most 2(H+1)sqrt(log N)(1/z+1/T)=o_H(1) by residue counts along 1+8t. This bound includes anchors even though they are not in the clean equations.

On the unit event, reciprocity gives chi_M(c)=(M/c) for each squarefree cofactor c. Reduce the cofactor system to a basis of its independent equations (consistent as above). Expand the product of parity indicators into distinct squarefree character supports d. Each d divides the product of the at most 2(H+1) involved cofactors, hence d<=N^(2(H+1)(1−beta)). The elementary complete Gauss Fourier estimate proved in R85 §2 gives for nonempty supports d>1

    |sum_{t=1}^T ((1+8t)/d)| ≪ sqrt(d) log(2d).

After division by T this is O_H(1/log N), uniformly. Reduced expansion is bounded in absolute value by one even outside the unit event, so the loss from disagreement is at most the nonunit error. Uniformly for each such consistent system of rank r, its actual pass probability is 2^(−r)+o_H(1) where H fixed. The same argument works for a single edge, with T=ceil(N^(1−beta) log² N), proving some actual primitive even quadratic character of conductor O(N^(1−beta)log² N) retains >=(1/4−o(1)) A_R.

For simultaneous transfer take the larger T. Since r_C<=2H, uniformly Pr(U_C)=2^(−r_C)+o_H(1) is bounded below by a positive H-dependent constant for large N. The joint probability of U_C and a further edge passing has rank increment <=2 by consistency. Division of the two approximations therefore gives Pr(edge passes|U_C)>=1/4−o_H(1). The earlier conditional expectation and packing proof now gives some actual character with A_chi>=A_R/8 and P_chi>=(4^(−H)/7−o_H(1)) Pi (if Pi=0 use the separate capacity estimate). Replace M by its odd squarefree kernel, whose primitive even quadratic character agrees on selected units, and whose conductor is at most 1+8T.

The conductor gain over R85's cycle scale N^H is explicit. For example beta=.85, H=10, this elementary proof gives exponent 1.65 instead of 10; for single edges exponent .15 instead of 1. This is not an actual fixed-small-modulus distribution result. The new character may depend on N and is not asserted to have modulus dividing N. As an optional further bound, the classical Burgess estimate for primitive cubefree characters (R59 §1 already invokes it) would allow T=N^((H+1)(1−beta)/2+epsilon) for fixed epsilon>0 by choosing a sufficiently large fixed Burgess parameter; the squarefree support d is cubefree, step 8 a unit, so primitive character sums on translates apply. No additional analytic inputs are needed for the elementary main statement, and no ordinary Gram completion follows solely from conductor size.

## 4. What remains

The character in (2) gives the actual known residue-signed compression, not an all-negative unsigned graph. For example a closed walk of h retained edges has sign (−1)^h chi(product of the full endpoints), so residue sign imbalance can be sought through ordered endpoint-matched path bridges using R73's exact feasible packing criterion. To prove a positive lower bound one still needs actual signed endpoint overlap/variance or negative cycles before the transfer; the present theorem does not infer it from arbitrary unsigned cycles. R85's stronger unsigned conclusion applies only with the added residue +1 constraint and then forbids negative even cycles. The new result trades this for shorter conductor and substantially stronger simultaneous retention. No change to any quantitative Goldbach ledger.

Independent algebraic checks: for all a,b coprime and bridge systems, the affine consistency follows directly by x_p=1; rank increments are at most two even for repeated or empty cofactors, so the conditional bound does not require experimental assumptions. A separate transport observation, multiplying actual cyclic equations modulo N, yields A≡(−1)^h B mod N and forbids odd cycles or negative even cycles for product anchors >=N^(h−1), since A+B=(prod n_i+prod m_i)/prod P_i<N. This is essentially R59 §7's stronger global macro cancellation obstruction and is NOT claimed as a novel contribution.
Independent finite arithmetic fixture (not the R70 actual asymptotic carrier): for every even N=100,...,2000, enumerate squarefree target-unit reflected pairs, choose the smallest divisor P>sqrt(N) at each endpoint if available, and use unweighted anchor graph BFS fundamental cycles. For 8,557 fundamental cycles (4,120 negative, including 1,830 negative even cycles) construct actual cofactor prime-incidence rank over F2; maximum rank 10. For each cycle and the first eight graph edges, independently recompute rank after adding the two extra cofactor equations. All 68,456 checks gave rank increment <=2. The affine RHS is the parity of the incidence row and is therefore always consistent. These test the genuine arithmetic implementation of the transfer, not any asymptotic abundance or R70 rough/angular weight statement.
