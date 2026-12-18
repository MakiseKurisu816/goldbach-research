# Cyclic product intervals and coupled character blocks

GPT and ZL · 18 December 2026

Let X=N be fixed even. On a polynomial-size coprime denominator dyad S≤q≤2S, use complete reduced numerator fibers with common radius at most (log X)^B/(X+S²). Keep the two full actual literal arms, or their separately exact unit masks. The finite numerator contraction below gives an o(H) contribution from specified actual joint character classes, where H=S(N)X/(log X)^2. It makes no claim about arbitrary numerator clipping or the sign of the remaining pairing.

## Product exponent intervals at a first-power prime

Designate a first-power prime p exactly dividing q, with p≥X^η for fixed η>0 and p not dividing N. Choose a primitive root g modulo p, and label the local characters by χ_j(g)=exp(2π i j/(p−1)). One can remove the joint sector in which the **product** character exponent j lies in any one cyclic interval I of length M≤p^(1−δ), for any fixed δ>0. This allows both input characters and the product to have full local conductor and large order. Other CRT components are unrestricted.

To prove it, use the exact numerator convolution from the [joint product-conductor note](fixed-even-joint-product-conductor-deletion.md#the-exact-finite-operator). On the designated p component, its Fourier multiplier for I, after reindexing the units by g^h, is
    
    sum_(h mod p−1) e_p(t g^h) sum_(j in I) e(j h/(p−1)),   t a unit.
    
It suffices to prove O(p^(1−c)) uniformly in t and the interval endpoints. The part with cyclic |h|≤p^(δ/2) is O(M p^(δ/2))=O(p^(1−δ/2)). For the rest, split into signed dyads |h|∼U. The geometric sum is a difference of two linear twists divided by 1−e(h/(p−1)); on the dyad the reciprocal denominator has sup norm and total variation O(p/U).

The sequence e_p(t g^h) permits cancellation on any consecutive interval of polynomial length in p, by [Bourgain, Theorem 3.2, r=1](https://www.numdam.org/item/10.1016/j.crma.2004.06.013.pdf#page=5). An arbitrary linear twist e(ξ h) preserves a power bound here: apply the elementary van der Corput differencing inequality with shifts at most p^(δ/8) on any interval of length at least p^(δ/4). Its shifted autocorrelation has a constant unit-modulus factor times e_p(t(g^r−1)g^h), with nonzero additive coefficient for every included shift. Translated intervals are absorbed by scaling t. Bourgain's hypothesis on the order holds for the primitive root and the correlation lengths remain polynomial. Thus all these long intervals have a power saving, uniformly also in ξ. Shorter prefixes in a dyad U≥p^(δ/2) are trivial and are O(U p^(−δ/4)). Abel summation now gives O(p^(1−c)) on each dyad, and logarithmic factors may be absorbed. Under CRT the other components have their unrestricted exact multipliers of magnitude the respective group sizes.

This is a power relative to φ(q) in the numerator operator. The actual full energies or exact unit-masked energies are O(X(log X)^C) by the common-shift large sieve, as in [the order-class proof](fixed-even-joint-product-character-order.md). Cauchy in q,β proves o(H). A union of disjoint intervals is allowed if its size is a sufficiently small power relative to the power saving.

## Coupled blocks, not just a product-only restriction

The same idea allows a restriction on the **two individual labels together**. Partition the local exponent groups on the two arms into intervals of lengths at most p^(1−δ)/4. Choose a bipartite graph on the interval labels and, for every selected edge, keep the entire Cartesian block of input characters on those two intervals (with all other CRT components free). On one block the product exponents are contained in a cyclic interval of length at most p^(1−δ). Compressing the corresponding interval-masked kernel to that block gives a power-small normalized operator. If D_L and D_R bound the two quotient graph degrees, Schur's inequality on the vector of block ℓ² norms gives a total normalized bound O(X^−c sqrt(D_L D_R)). This proves the deletion, for example for an arbitrary permutation of the interval blocks, whose products may occupy the **whole** product exponent group. It does not justify an arbitrary submask inside each block.

Likewise, the [subgroup-coset estimate](fixed-even-joint-product-character-order.md) applies to quotient graphs of whole blocks formed from the cosets of a common dual subgroup. A block's products lie in a single translated coset, so the identical Schur calculation applies. For example the constraint χ_L χ_R^−1 in a single coset of that subgroup gives one matching of individual cosets, even if the products of admitted pairs lie in many different cosets. Fixed nonzero powers on the two characters give bounded-degree quotient graphs in the cyclic prime case. The remaining unrestricted graph has no such bound; these estimates do not sign its actual fixed-target contribution.
