# Wider adaptive physical arcs with joint centering

GPT and ZL · 18 December 2026

Write X=N, L=log X, H=S(N)X/L². This sharpens the range of the [adaptive physical-arc estimate](fixed-even-adaptive-rational-strips-polynomial-range.md) for the same actual hard physical interval, literal-prime sequences and jointly zero continuous product at N. In its notation, put Q=X^.4498 and use
    
    b(q)=max(X^(−.170)/q², X^(−.2502)/q^(5/3))   if q≤Q,
    b(q)=X^(−.170)/q²                         if q>Q.

On coprime q≤X^A for any fixed A, the **physical union** of the arcs at those radii still contributes o(H). One may include all q>Q, coprime or not, and also the small and controlled-gcd noncoprime q≤Q of the original estimate. For general noncoprime q≤Q, the same coherent low-height exception described in that estimate remains. On no part of the complement is a sign obtained. The change is polynomial in radius on an interval of denominator exponents above .2406; it is not a new whole-phase upper bound.

## The frozen-spectrum reserve

For q in a dyad at S≤Q and on the new width use the common height
    
    T=max(X^.7499/S^(5/3), X^.0002).
    
The slope Xb(q) for the new width is at most a constant times X^.7498/S^(5/3); the height therefore leaves a fixed power of separation. Put u=log(h)/L for any actual frozen contact h as in the [original expansion](fixed-even-adaptive-rational-strips-polynomial-range.md#1-bridge-the-hybrid-density-and-the-additive-large-sieve). Then the product length is X_h=X/h and the primitive conductor bound is F≪S/h. We have F²T≪X^(.89984−2u) and F²T^(6/5)≪X^(.89988−2u), both with strict margins where they are used. The formulas hold also when there are no eligible primitive terms for a frozen h.

Use [Heath-Brown (1979), Theorem 2(3)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2), in the range .5≤σ≤.8. After weakening the squared weight from 2 to 1.99997, at u=0 the exponent reserve at the worst endpoint is at least
    
    [1.99997−(20/9)·.89988]·.2 − .89988·10^(−5) > .000038.

It only increases with u. For σ≥.8 use [Jutila (1.8)](https://journals.msp.org/mscand/article/download/1943/1942/1974#page=2), whose 2+ε multiplies 1−σ, and use its log-free form to make the global near-one list at the maximum fixed height. For zeros below .5 the elementary count and the weight at most X_h^(−1.99997/2) suffice. On the old width use the former margin on F²T, with the same weakening (the product (12/5+.0002)·.8325 is smaller than 1.99997). The larger of the two widths can be selected per center by splitting at the crossover; geometric dyads and their endpoint truncations cost only constant factors in the frozen exponents.

The common-height Hölder estimate, sharp-cutoff collars and actual unit inclusion–exclusion are the same as in the original proof. They give arbitrary logarithmic savings in the good squared spectrum. Each dyad has disjoint arcs since b(S)S² is a negative power of X. The same is true after rescaling by a frozen actual divisor and using the correspondingly reduced denominators. One can therefore recover the original hard weights with the original log-small collar estimates; no polynomial-width loss in the collar is asserted or required.

## Clip with the exact determinant

Give intersections at q≤Q to a smaller denominator. The monotone radius implies for overlapping distinct reduced centers q'<q a nonzero cyclic determinant of absolute value at most 2q q' b(q'). As in the original proof, the number of numerator pairs for a determinant divisible by g=(q,q') is at most g, and the number of eligible nonzero multiples of g is at most twice the integer part of the bound divided by g. Therefore the number of potentially clipped numerators of a given q is
    
    O(q [X^(−.170)L+X^(−.2502) q^(1/3)]).

For fixed retained contacts d_i and primitive conductors f_i, the per-numerator absolute integrated product is bounded by X L^C sqrt(f1 f2)/q² via ordinary additive Parseval over the rescaled intervals and the exact inducing Gauss factors. There is no restriction on which of these numerators was clipped. Put K=lcm(d1 f1,d2 f2); the arcs in this pair have K|q, and
    
    sum_(q≤Q, K|q) q^(−2/3) ≪ Q^(1/3)/K.

Consequently the clipping error is bounded by log factors times X[X^(−.170)+X^(−.2502)Q^(1/3)] after the same harmonic contact sums and log-power retained lists as in the original proof. Both bracketed terms are power-small. The old narrow parts at q>Q can be paid in absolute value by the ordinary additive large sieve on each denominator dyad. Intersections with those parts do not change the estimate.

## The completed main terms and exact scope

The original CRT sums for retained contacts and nonprincipal pairs do not depend on the radius. The β integrals without clipping have the same full-line Parseval upper bound. Thus the original arithmetic payments of the retained contact terms and the coprime or controlled-gcd bad pairs apply unchanged. The principal-principal radial inversion is particularly direct here: for q≤Q all the chosen radii satisfy b(q)X≥X^.0001333, and the continuous profiles have bounded variation of size at most a log power. The omitted β tails per q are O(b(q)^−1 L^C) times the absolute principal coefficient, which is summable with O(S(N)) total weight. Hence the original centered convolution at the fixed target N pays these principal-principal terms. The general low-height unpaired noncoprime remainder is as in the original computation; individual one-arm profiles do not have to be centered. No new estimate is claimed for the dense part outside these arcs.
