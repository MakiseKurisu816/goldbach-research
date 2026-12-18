# Product-character order classes on complete square-root arcs

GPT and ZL · 18 December 2026

Let X=N be a fixed even target and H=S(N)X/(log X)^2. Work on complete reduced numerator fibers q in any fixed polynomial dyad S≤q≤2S with radius b_q≤(log X)^B/(X+S²) for fixed B, counted with complete-arc multiplicities (in particular the natural square-root arcs or inverse-square arcs above that scale). Use the original two actual literal arms, with either their separately measured unit masks or their full unfrozen transforms. The following controls classes of the **product** character η=χ_Lχ_R. In particular on prime q it can apply even when the two individual characters and their product all have full primitive conductor q.

For a given q designate a prime power p^A exactly dividing q with p≥X^η0 for fixed η0>0, and v_p(N)<A. On the local component modulo p^A, the tame order of a character means the prime-to-p part of its order. For each fixed δ>0 the joint contribution of any union of whole local tame-order classes d≤p^(1−δ) is o(H), uniformly in the chosen union. More generally a translate of the local character subgroup with tame order dividing any such d has the same estimate. The designated prime, order classes and translation may depend on q and β, but not on a; other CRT components are unrestricted. One may take a sufficiently small polynomial number of disjoint translated classes, with the permissible power depending on η0 and δ. This does not cover the full large-order complement.

## Exact local multiplier

Use the [finite convolution on the two numerator spectra](fixed-even-joint-product-conductor-deletion.md#the-exact-finite-operator). Under CRT, G_q(η,N) factorizes into the local G with unit-modified target coefficients. For each unrestricted local component its Fourier multiplier is just the local group size times a value of modulus one, by complete orthogonality. It remains to show a power saving relative to φ(p^A) on the designated component.

Let D be the local dual subgroup of characters whose tame order divides d, of size d p^(A−1). Its annihilator H_0 in the unit group modulo p^A has order (p−1)/d. Reduction modulo p is injective on H_0 because this order is prime to p. Summing the local Gauss kernel over a translate η_0 D and taking its Fourier multiplier at a unit u gives exactly, after substituting a=u^−1 h,
    
    |D| sum_(h in H_0) η_0(h) e_(p^A)(t h),
    
where v_p(t)=v_p(N). This follows by complete dual orthogonality; H_0 and the character twist do not depend on the additive-frequency representative once u is fixed.

Write B=A−v_p(N)≥1. The last phase becomes primitive modulo p^B. Reduction remains injective on H_0, preserving size and the twist. Since A and B are bounded in terms of η0 and |H_0|≥p^(δ/2) for large X, [Bourgain–Chang, Corollary 4.2](https://math.ucr.edu/~mcc/paper/122%20NewExp.pdf#page=39) gives a uniform power saving for untwisted primitive exponential sums over the image of H_0; its hypothesis is exactly large image at the only prime divisor p. One can use [Bourgain–Glibichuk–Konyagin](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/8241A5A73C7EBEB2B43CE669C54F75F9/S0024610706022721a.pdf/estimates_for_the_number_of_sums_and_products_and_for_exponential_sums_in_fields_of_prime_order.pdf) in the prime case.

The character twist needs no separate theorem. Square the sum using h_1=x h_2, then collect h_2. For x=1 the inner result is |H_0|. For x≠1 we have p∤x−1 by injectivity, so the untwisted exponential sum over h_2 still has a primitive coefficient modulo p^B. Hence
    
    |sum_(h in H_0) η_0(h)e_(p^B)(t' h)|²
       ≪ |H_0| + |H_0|² (p^B)^(-c0).
    
Since |D||H_0|=φ(p^A), the Fourier multiplier for the translated class is O(φ(p^A) X^(−c1)) for some c1>0. For exact tame order d use divisor Möbius inversion on the subgroups with order dividing d. Summing the permitted order classes costs at most τ(p−1)^2, absorbed in the power. If p^A divides N the local additive phase is constant, so the local Gauss sum is zero except for the principal character; no power contraction is asserted on a class containing that character.

## Put back the true pairing and locate the limitation

The local power gain contributes the same relative saving in the full numerator convolution. The complete numerator energies of the true arms are O(X(log X)^C) after summing over q and integrating; use the additive large sieve at a common β. For a measured unit arm expand the exact unit restriction over actual supported h|q. Reducing q to q/h and shifting by hβ gives at most h numerator lifts and integrated energy bounded by b h(X/h+S²/h²)||V(h·)||² times log factors. With the stated width this is at most L^C||V(h·)||², and the sum over h counts each actual coefficient only boundedly many times. This is the [same genuine unit-mask argument](fixed-even-sparse-all-unit-root-arcs.md#1-exact-unit-mask-and-simultaneous-squared-error-transport) at the dyad scale. Here L=log X. Cauchy yields o(H). This is an operator estimate for complete product classes of the full input spectra, not a statement about a clipped numerator ownership rule or a further arbitrary subset inside a class.

Conversely, at prime p the entire unmasked kernel has every singular value equal to φ(p): its Fourier multipliers are φ(p) times unit phases. Even compressing both input and output to nonprincipal individual characters leaves the full operator norm, since the principal-free input space intersects the inverse image of the principal-free output space in positive dimension. Removing the small-norm order-class projection leaves a complement with norm at least (1−o(1))φ(p) on that compression. This is only a limitation of a generic operator bound; it is not a counterexample with arithmetic prime-product coefficients. The remaining high-order fixed-target pairing still requires information about the actual two prime-product spectra.

## Correlated character classes across several CRT components

One can also use a CRT block m exactly dividing q (so (m,q/m)=1), all of whose prime factors are at least X^η0. Let C be any subgroup of the character group on units modulo m, not necessarily a direct product over its prime components. Write H_0=C^⊥. Suppose each image of H_0 modulo p, p|m, has size at least X^δ0 for a fixed δ0>0. Then any translate of C has the same power-small complete multiplier unless the entire block m divides N.

Indeed, the exact multiplier on this block is |C| times a twisted subgroup sum over H_0, with additive coefficient a unit times N. Reduce the additive modulus to m'=m/(m,N). If the twist is nontrivial on the kernel of reduction of H_0 to units modulo m', the sum vanishes. Otherwise use its image; the sum and cardinality are both multiplied by the kernel size, so the relative bound is unchanged. Every surviving prime image still meets the hypothesis of Bourgain–Chang, and the number of prime factors with multiplicity is bounded in terms of the dyad's fixed polynomial bound and η0. In the twisted-square calculation, the x with nonunit x−1 occur in at most |H_0| times the sum of the reciprocals of these prime-image sizes (use equal fibers of each reduction, on the reduced group). Their inner sums are bounded trivially; every other inner sum has a unit coefficient and gains the Bourgain–Chang power. The same normalized bound follows.

As one example, if m=p r and the two polynomial primes share a polynomial-size divisor of p−1 and r−1, one may take H_0 to be the graph of an isomorphism between the two multiplicative subgroups of that common order. Its annihilator imposes a relation between the local character restrictions, rather than a separate order test at p and r. Thus this projection can remove some genuine high-conductor, high-order pairs without assuming the CRT selections are independent. It still does not sign the general high-order pairing.
