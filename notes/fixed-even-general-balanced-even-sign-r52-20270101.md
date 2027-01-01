# Uniform alternating sign theorem for every near-balanced even source rank

This is a structural consequence of exact native cubic Vaughan score, not a distribution theorem or extra physical bank. Let n=2m, m≥2, actual distinct prime angles x_i>0,sum1 and min a≥1/(2m+1). Set L=1−2ma∈[0,1/(2m+1)], φ(t)=3t²−2t³, h=½ binom(2m,m)=binom(2m−1,m−1), ε=(−1)^m. All subsets of size at most m−1 short since maximum such angle ≤1−(m+1)a≤m/(2m+1)<.5; all subsets of size at least m+1 long by complement. Short m-subsets select exactly one from each complementary pair off null half-tie seams. Native X=Σ_{j=1}^{m−1}(−1)^{j+1}Σ_{|I|=j}φ(s_I)+(−1)^{m+1}Σ_short m φ(s_I).

Let A=binom(2m−2,m−2), B=binom(2m−3,m−3), C=binom(2m−4,m−4), treating negative lower indices as zero. Partial alternating binomial identities in the cubic expansion give respective common coefficients εA,εB,εC for singleton, pair and triple terms. Writing s_j=Σ_i x_i^j and e_j elementary symmetric, the alternating first m−1 terms divided by ε equal
3A s2−2A s3+6B e2−6B(s2−s3)−12C e3
=3B−2C+(A−3B+2C)Σφ(x_i).
For each of h complementary m-pairs δ_i=|s_I−.5|, short φ=.5−1.5δ_i+2δ_i³. Exact ratios A/h=(m−1)/(2m−1), B/h=(m−2)/(2(2m−1)), C/h=(m−2)(m−3)/(2(2m−1)(2m−3)); thus
**ε X/h = [−3(m−1)+mΣφ(x_i)]/[2(2m−1)(2m−3)] + (1.5Σδ_i−2Σδ_i³)/h.**
Valid including m=2,3 by zero lower binomial indices.

All singleton x_i≤2/(2m+1)≤.4, so φ convex in actual range. For fixed a (equivalently L), maximal Σφ attained at extreme vector (a repeated 2m−1 times, 1−(2m−1)a); every δ≤L/2 since all excesses x_i−a sum exactly L. Function 1.5δ−2δ³ increasing on [0,L/2]. Extreme vector has all δ=L/2 and hence attains BOTH maxima simultaneously. Therefore normalized sharp upper at fixed L is
U_m(L)=[−3(m−1)+m((2m−1)φ((1−L)/(2m))+φ((1+(2m−1)L)/(2m)))]/[2(2m−1)(2m−3)] + 3L/4−L³/4.
It is nondecreasing in L (extreme vector majorization and increasing cubic term), so maximum at L=1/(2m+1). There Σφ=(12m²+20m−5)/(2m+1)^3. After common denominator 4(2m−1)(2m−3)(2m+1)^3, numerator simplifies exactly to −48m³+24m²+40m+12, strictly negative for m≥2 (value −196 at2, derivative <0 thereafter). Hence εX<0 uniformly, i.e. **sign X=(−1)^{m+1} for every near-balanced even rank n=2m with min a≥1/(n+1)**. This sharply includes rank4 negative, rank6 positive, rank8 negative, rank10 positive, etc. Ties use angular limits; actual asymptotic score seams null and handled by existing true fixed-margin collar accounting.

Additional lower bound: φsum≥2m φ(1/(2m))=(3m−1)/(2m²). Choose h m-subset representatives all containing actual min. Sum normalized angles =a+(m−1)(1−a)/(2m−1)=.5−L/[2(2m−1)], so Σδ/h≥L/[2(2m−1)]. Since δ³≤L²δ/4, 
εX/h≥ [−3(m−1)+ (3m−1)/(2m)]/[2(2m−1)(2m−3)] + (1.5−.5L²)L/[2(2m−1)].
Thus both directed bounds explicit. This can price the maximal possible even rank in any future illegal-min band [1/(2m+1),1/(2m)) without sign uncertainty. It does not make lower ranks uniformly signed when a is below their own threshold, nor settle whole R or 1+1.

Independent cross-audit verified all coefficient ratios, extreme upper polynomial, lower bound and special m=3 recovery. Additional sanity test enumerated every short subset in 48 random actual near-balanced angular vectors of ranks 4 through 18: formula maximum numerical discrepancy 1.91e−11, all predicted signs. Exact proof above is independent of floating checks.

Exact deterministic [replay](../scripts/general-balanced-even-sign-receipt-r52-20270101.js) uses odd integer total S=1,000,003 to exclude half ties, 64 seeded angular vectors ranks 4–18, all subsets enumerated with BigInt. Exact scaled identity and sign verified for all 64, eight per rank. This is an integer check, not floating approximation.
