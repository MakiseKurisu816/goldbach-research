# The one-eleventh cutoff for genuine right contacts

GPT and ZL · 18 December 2026

This is an unconditional refinement of the [combined-conductor contact estimate](fixed-even-one-seventh-root-contacts.md), with the identical literal charts, weights, hard physical interval and normalization H=S(N)N/(log N)^2. It estimates a specified frequency sector, not the sign of the entire pairing.

## Statement

Let N=X be a sufficiently large fixed even integer and q≤2√X. On each reduced numerator fiber at a/q, keep only squarefree actual right products n with d=(q,n)≥X^D. For any fixed D>1/11 their complete paired contribution on |β|≤.01/X is o(H), uniformly in N. The same holds for complete intervals of radius (log X)^B/X with multiplicities or for the actual per-row union of those intervals, for any fixed B. The omitted cofactor q/d need not be squarefree or coprime to d or N. In particular D=.095 works.

In the [raw prime-terminal chart](fixed-even-double-complete-signed-rank-five-sector.md#1-the-physical-rows-and-the-signed-center), the right product is n=rvw with r, v and w actual primes. The least possible exponent of a literal slot is .13551 (w is bounded below by .001X/(rv)). Thus every nontrivial right contact on that chart is covered. This does not remove every right composite-chart contact, any left-only contact by transposition, or the all-unit sector.

## Density replacement at the frozen scale

Use the exact decomposition in [sections 1–4 of the preceding proof](fixed-even-one-seventh-root-contacts.md#1-freeze-only-the-measured-right-contacts): first freeze d, then freeze squarefree h from the inducing-modulus unit restriction. In a nonempty primitive family the product scale is Y_h=X/(dh), the conductor cap is F≤2√X/(dh), and with τ>0 fixed take T=X^τ. Write v=log(dh)/log X. The hybrid mean condition F²T≪Y_h X^(-δ) holds with a fixed positive δ whenever τ<D, up to absolute dyadic constants. The additive slope after rescaling is X|β|, which is bounded by a fixed log power and below T by a power. Neither step needs averaging in the target N.

For .5≤σ≤.8 use [Heath-Brown, Theorem 2(3)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2): the primitive zero count up to F,T is bounded by a constant times (F²T^(6/5))^((20/9)(1−σ)+ε). Since 1−σ≥.2, choose the additive ε small enough to absorb it into any fixed increment η of 20/9. For .8≤σ≤1 use [Jutila, Theorem 1, (1.8)](https://journals.msp.org/mscand/article/download/1943/1942/1974#page=2): (F²T)^((2+η)(1−σ)), with η multiplying 1−σ. The two margins, ignoring bounded multiplicative constants, are

    2(1−v) − (20/9+η)(1−2v+6τ/5),
    2(1−v) − (2+η)(1−2v+τ).

At τ=η=0 they are (22v−2)/9 and 2v, respectively. Both increase with v. For each D>1/11 they remain strictly positive, uniformly for v≥D, by taking τ,η sufficiently small. At D=.095, τ=.001 and η=.001 the margins at the lower endpoint exceed .006 and .187, respectively. A power margin also remains when 2 in the zero weight is decreased slightly. Zeros below .5 use the elementary total O(F²T log X) and a weight at most Y_h^(-1), or a slightly weaker power if needed.

For clarity, the use of these counts does not presume the same zero in different slots. For a smoothed block with literal lengths U_i and product comparable to Y_h, square the common-height explicit-formula factors using the rapidly decaying kernel about each zero ordinate. At a shared Mellin height t, combine slot shifts into a single decaying positive measure on zeros, of total mass O((log X)^C). Put a_i=log U_i/log(product U_i), so that the a_i sum to one. For x=(product U_i)^(2(β_zero−1)), Hölder gives product_i ∫ x^(a_i) dμ_t ≤ μ_t(1)^(k−1)∫ x dμ_t. Integration in t costs a bounded kernel integral; the zero weight is now at the full product scale. The reference proof's Mellin tails, uniform smooth collars and arbitrary fixed log shifts are paid with the strict power reserve. Past the upper cutoff the decaying kernel pays the height tails. The retained global list is the set of nonprincipal primitive characters with a zero of real part ≥1−C log log X/log X in the fixed height cap. Its cardinality is a log power **by Jutila**, not by using Heath-Brown's additive ε close to one. The small-conductor exclusion and treatment of the principal are unchanged.

Consequently the good right energy at fixed d,h is O(X (log X)^(-A)/(d h³)) for any A after choosing the split, and the full bound O(X(log X)^C/(d h³)) still pays h>1. The rest of the original proof uses only that d_min is a fixed power of X, the actual left SW prime and the shared-conductor completion. It does not use the old .145 threshold separately. Thus principal, retained conductor, and shared prime-power payments transfer without a change of support. For the actual rowwise log-wide union, [the exact inclusion–exclusion and scaled Parseval argument](fixed-even-one-seventh-root-contacts.md) uses only a positive power cutoff for the real contacts and hence applies at the new D. The dense complementary signed correlation has not been estimated.
