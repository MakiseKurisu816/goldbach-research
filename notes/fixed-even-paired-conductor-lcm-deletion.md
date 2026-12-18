# Absolute same-target deletion by the lcm of the two primitive conductors

GPT and ZL · 18 December 2026

On the complete coprime square-root dyad at radius .01/X, with fixed even X=N and the actual unit masks on both literal-product arms, the contribution of all pairs of smoothed primitive spectral tuples whose primitive conductors f_1,f_2 satisfy
    
    lcm(f_1,f_2) ≤ X^.428
    
is o(H), where H=S(N)X/(log X)^2. The estimate bounds the absolute sum of the grouped tuple contributions **after** exact numerator completion. Thus an arbitrary further subset of tuples or denominators within this condition is also allowed. No sign is claimed and no restriction to the shallow zero spectrum or to individually sparse arms is needed.

This differs from [the whole-product-conductor projection](fixed-even-joint-product-conductor-deletion.md). The latter uses cancellation across entire product-character classes and reaches larger sectors, but cannot be restricted inside such classes by an unrelated condition on the two individual conductors. Here the selection is on the actual two primitive inputs.

## Exact coefficient and two count directions

Use the same native smoothing, true separately unit-masked reconstruction and sharp-support error transport as in [the sparse arc proof](fixed-even-sparse-all-unit-root-arcs.md#1-exact-unit-mask-and-simultaneous-squared-error-transport) and [the one-arm proof](fixed-even-root-one-arm-conductor-deletion.md#2-transport-from-genuine-sharp-unit-coefficients). These estimates transport the **full genuine pairing** to its smoothed spectral decomposition with o(H) error. The selection in this note refers to that decomposition; no assertion about a different hard spectral truncation is needed. The individual pole and zero profiles are reconstructed by the same smooth Mellin argument. Use height T=X^τ, where τ is fixed sufficiently small after the literal ranks. The number of unchosen zero slots of any single primitive character is bounded by a fixed power of T log X and thus costs an arbitrarily small fixed exponent. One may either use the original continuous product expression for each tuple, or its bound O(X^(1−a_i)L^C) on the arc, where a_i=1−max Re ρ in that tuple. A principal pole has a_i=0 and primitive conductor f_i=1. For all zeros below 1/2 use a_i=.5 and the elementary total zero count, which only enlarges the bound.

Put ν_i=log_X f_i, and κ=log_X g where g is the primitive conductor of the product of the induced numerator characters. It divides lcm(f_1,f_2). At a coprime q, the two inducing Gauss factors and the completed product-character Gauss factor give a total coefficient
    
    O(L^C sqrt(f_1 f_2 g)/q²).
    
This keeps N fixed. Integration over |β|≤.01/X of the two profiles costs O(X^(1−a_1−a_2)L^C) before this coefficient. Dyad the moduli and split the exponents into a sufficiently fine **fixed** grid so that every rounding loss is arbitrarily small compared with the power reserve below.

First enumerate the primitive characters of the first arm and each zero tuple. The zero of largest real part among its slots allows the aggregate [Heath-Brown Theorem 2(2)–(3) count](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2), of exponent no greater than C(a_1)ν_1 plus arbitrarily small reserves, where
    
    C(a)=min(40a/9, 10a/(2+a)).
    
It also holds for the principal pole and the below-critical-line convention by direct counting. A specified first character can be induced to at most O(X^(.5−ν_1)) eligible q. At a given q, there are at most X^(κ+o(1)) choices on the second side once the product conductor is fixed, since the product character and the first quotient determine the second. An independent, stronger on some meshes, count uses the fixed **own conductor** f_2 of the second character. There are only divisor-many possibilities for it at this q, and the [fixed-modulus density theorem](https://wiki.math.ntnu.no/_media/ma3001/2025h/analyticnumbertheory/ik_chapter_10.pdf#page=12), Iwaniec–Kowalski Theorem 10.4, applied with their k=f_2 and Q=1, gives exponent at most ν_2 D(a_2), D(a)=3a/(1+a), after small height and fixed-grid reserves. For all a∈[0,.5] this upper envelope is valid: it dominates the classical two-branch bound up to the arbitrarily small additive increase needed at 1/2. It is important not to use q in place of f_2 in this step.

The cost exponent from this count orientation is therefore at most
    
    .5−a_1−a_2+(C(a_1)−.5)ν_1+.5ν_2+.5κ+min(κ,ν_2 D(a_2)).
    
Interchanging the count orientation gives the analogous expression with labels reversed. Both bound the same absolute contribution, so their average also bounds it. The asymmetric terms −.5ν_i and +.5ν_i cancel.

## Numerical reserve

For b=.428 use ν_i≤b and κ≤b in the averaged expression. Dropping the candidate-count minimum in favor of the fixed own-conductor bound gives
    
    .5+.5b + F_b(a_1) + F_b(a_2),
    F_b(a)=−a+(b/2)(10a/(2+a)+3a/(1+a)).
    
The maximum occurs at a_1=a_2 maximizing this common function. Put M(a)=.5+.5b+2F_b(a). It is strictly concave on [0,.5]. Its derivative is positive at .468 and negative at .469; there M(.468)<.99894514 and M'(.468)<.001164. The concave tangent gives max M<.998947 throughout. The power margin pays the finite exponent mesh, logarithms, and arbitrarily small fixed polynomial height and epsilon expenses. Summation gives the asserted o(H). The remaining large-lcm contribution is not estimated here.
