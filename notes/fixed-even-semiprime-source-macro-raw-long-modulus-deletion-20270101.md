# Genuine semiprime-source macro long-modulus deletions

2027-01-01, R33. Fixed even target, raw long-modulus remainder, not a lower bound for the Goldbach count or for a low-order coefficient diagonal.

## Statement and scope

Write X for the even target, L=log X, and take a fixed smooth radial weight W supported in a compact subinterval of (0,1). Let n=UV be a product of two distinct primes with U the smaller prime, V of complementary scale X/U (so UV is in the radial support), and (UV,X)=1. The actual semiprime source coefficient A_1(n) is 2 log U log V/(log n)^2 in the normalized positive-binomial convention. In the following write w(U,V) for this bounded coefficient multiplied by W(UV/X), and optionally by fixed smooth source angle weights. The literal prime variables U,V, not independent random profiles, are summed.

For either region below and every fixed C>0,
$$
\sum_{U,V}w(U,V)\sum_{d\in \mathcal D}\mu(d)g\left(\frac{\log d}{\log(X-UV)}\right)
\left(1_{UV\equiv X\pmod d}-\frac{1_{(UV,d)=1}}{\varphi(d)}\right)
=O_{C,g,W}(X L^{-C}).
$$
Here g is any fixed smooth function on the compact range in question (it can be a fixed low-coefficient kernel), and d is coprime to X. Impose throughout the long cutoff d>D_X=X^{1/2}L^{-B}, for fixed B. One may impose additional lower and upper thresholds within this raw long range uniformly. The following two regions apply, disjoint from each other. Exponents are to base X.

* A: U has angle in [.049,.052]; d≤X^.584, d squarefree, exactly one prime factor p has angle in [.350,.355], and all other prime factors are ≤X^.005.
* B: U has angle in [.049,.051]; d=p_b p_g is a product of two primes with b in [.166,.170] and g in [.355,.360]. Thus d has angle in [.521,.530].

The source V is of angle 1−angle(U)+O(1/L), thanks to the radial support. In particular the source primes are distinct from all factors of d in these regions. The target-unit mask is exact. The reflection is at the single actual X throughout.

These are signed raw long-modulus discrepancies in the semiprime-source A_1 row of the low-coefficient kernel decomposition. They are not a deletion for arbitrary coupled receiver masks. Where an independent earlier argument removes hard-floor/squareful/truncated receiver flags in absolute error from the entire smooth coefficient sum, these raw sectors can be removed in that decomposition; this note does not establish removal after imposing an arbitrary new factorization condition on the reflected integer X−UV. It neither evaluates the entire A_1×A_j row nor resolves A_1×A_1.

## Arithmetic input and exponent checks

Use J. Lichtman, [Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier](https://arxiv.org/html/2309.08522v1), Proposition 5.2 (and Definition 2.1 for the SW condition). Set theta=7/32. For a convolution of lengths H,K with HK asymptotic up to fixed factors to X, let u=log_X H, and let q_i=log_X Q_i denote the three modulus scales. For a uniformly moving numerator |a|<X^{1+epsilon}, the proposition yields arbitrary log savings whenever the following four inequalities have fixed strict margins:
$$
q_1<u,quad 2u+q_2+2q_3<1,
$$
$
\theta+u+q_1+5q_2+2q_3<2,
qquad
(1+2\theta)u+q_1+(5-2\theta)q_2+(2+2\theta)q_3<2.
$$
These are the four inequalities in Proposition 5.2 with its epsilon losses absorbed by strict margins. The short convolution coefficient must be one-bounded, SW, and z_0-rough, z_0=X^{1/(loglog X)^3}; the other convolution coefficient and three separate modulus coefficients are one-bounded, and the moduli each coprime to the numerator.

Take a=X, H the dyadic scale of U, K that of V. The implicit scale x of the proposition is comparable to X, so its numerator condition holds for sufficiently large X. Choose the theorem epsilon sufficiently small below all margins below.

### Region A

Let h=log_X d and g=log_X p. Fix the dyadic source-U scale H and put T=X^{u-2epsilon_0}, for a sufficiently small fixed epsilon_0>0 (e.g. <.0001). Sort the tiny prime divisors of d in increasing order and take their longest initial prefix product q_1≤T. Let q_2 be the remaining tiny-prime product, q_3=p. The tiny part has angle at least .145−o(1), so the prefix does not exhaust it. All tiny primes are at most X^.005, hence
$$
u-2\epsilon_0-.005\le\log_X q_1\le u-2\epsilon_0 .
$$
Writing e=u−log_X(q_1) in numerical notation, all dyadic rounding allowed, 2epsilon_0−o(1)≤e≤.006 and the group exponents satisfy log_X(q_2)=h−g−u+e, log_X(q_3)=g up to o(1). The other three left sides are at most
$$
h+g+u+e\le .997,
$$
$
\theta+5h-3g-3u+4e\le1.96575,
$$
$
(5-2\theta)h-(3-4\theta)(g+u)+(4-2\theta)e\le1.838.
$$
These estimates have ample slack, including dyadic endpoints and source-scale rounding.

### Region B

Take q_1=1 as a singleton numerical group, q_2=p_b, q_3=p_g. In Lichtman's convention Q<q≤2Q the singleton 1 is realized, for example, by Q_1=3/4; the positive real scales in Proposition 5.2 have no lower-bound condition on Q_1. Its exponent is 0+o(1). The three remaining left sides are at most .992, 1.83975, and 1.7264375 respectively. Again all inequalities are strict, even with dyadic rounding.

## Exact separation of the actual coefficients

1. Partition U,V into dyadic intervals, and then if needed into multiplicative boxes of ratio 1+L^{-M} for arbitrary fixed M. Keep only pairs of boxes whose product scale is comparable to X. A numerical interval indicator on the prime U retains the full SW condition uniformly in its endpoints: use the ordinary prime SW estimate for differences of two endpoints for small moduli, and a trivial progression bound for moduli greater than a sufficiently large log power. The additional coprimality blocker in Definition 2.1 removes at most omega(b) primes, and the target-unit condition removes at most O(1) source primes in these fixed-power intervals. Thus the required bound with tau(b)^{O(1)} holds after increasing the log-saving parameter. The source prime U is z_0-rough, and all source and target mask indicators in a separated box are one-bounded. V requires no SW condition. The bounded source weights are frozen to constants on each pair of fine boxes, so no SW claim for arbitrary varying source weights is needed.

2. In region A, numerical grouped factors q_1,q_2 are both squarefree with P^+≤X^.005, q_1≤T, and all groups are individually coprime to X. They reconstruct the unique original tiny-prime split precisely by
$$
P^+(q_1)<P^-(q_2),\qquad q_1P^-(q_2)>T.
$$
Both inequalities are strict. Both groups are nontrivial for large X, as follows from the prefix-size lower bound and the remaining tiny mass. The first inequality guarantees disjoint prime sets and correct sorted order. The second guarantees maximality. q_3 is the unique macro literal prime. Thus every actual d yields exactly one triple, and every such triple gives exactly one permitted squarefree d. The Möbius coefficient is the product of the three one-bounded group Möbius coefficients. In B the distinct literal-prime bands already guarantee uniqueness, squarefreeness and separation.

3. The two coupled inequalities in A are each exact rank comparators of a real key of q_1 with a real key of q_2 (for the product inequality take logarithms). Rank-compress the union of the finite keys, giving equal keys equal ranks. Their range is at most X^{O(1)}. Write the strict rank-difference step function as a finite cyclic Fourier series with period greater than twice the rank range; its normalized Fourier coefficient l^1 norm is O(log X), by summing the finite geometric-series bound min(1,O(1/min(j,P−j))). Each character of a rank difference is a product of two one-bounded phases, on the modulus groups only, leaving source SW untouched. The two inequalities together cost O(L^2). This is an exact separated reconstruction, not an assumption of arbitrary well-factorability for the original modulus indicator.

4. Dyadically partition all three numerical modulus groups and refine to the same multiplicative mesh. The number of boxes is a fixed power of L. Freezing the smooth source and kernel weights in these boxes gives product-separable constants with error O(L^{-M}) uniformly on the compact central radial support. Extend W smoothly by zero away from that support; no sharp UV restriction is needed. To impose sharp lower/upper bounds on d, discard only the mesh boxes crossing such a boundary, whose products lie in an interval of relative width O(L^{-M}); individual macro-prime and source-U angular bands are imposed exactly on their own groups. No Fourier factor is inserted in the SW source.

5. The absolute cost of all freezing and discarded boundary errors is harmless. For fixed d≤X^.584, there are at most X/d+O(1) actual source products in the congruence in (0,X), because the two prime factors are uniquely ordered. The primitive reference is at most X/phi(d). Summing over d gives O(XL), using the elementary sum of 1/phi(d). In a boundary interval of relative width O(L^{-M}), the progression part is O(XL^{-M}+X/D+ D), D denoting its scale, and the reference is O(X loglog X (L^{-M}+1/D)), by d/phi(d)≪loglog(3d). On the actual long range D≥X^.5 L^{-B} and D≤X^.584, all endpoint errors can therefore be made O(XL^{-C}) by increasing M. Region B's d scale is automatically fixed-power long. If an added threshold lies outside the allowed d support there is nothing to discard. Uniqueness in step 2 is essential for this absolute bound.

6. Proposition 5.2 applies on every resulting box and every comparator phase with the above strict powers, with its original primitive main term, uniformly for the one fixed numerator X. Sum the O(L^{O(M)}) boxes and the O(L^2) comparator l^1 factor, taking the theorem saving arbitrarily large. The asserted arbitrary log saving follows.

This is a genuine numerical convolution application to an actual low-binomial semiprime source, with one-bounded separated factors and the exact primitive comparison. It does not assert the same saving with unrestricted semiprime angle or modulus profile, and does not infer a parity-sensitive lower bound from the deletion.

Related earlier raw/receiver reductions: [two moderate prime modulus deletion](../papers/gpt-zl-two-moderate-prime-raw-long-modulus-deletion-20270101/README.md), [genuine long union / semiprime source](../papers/gpt-zl-genuine-long-union-semiprime-source-partition-cycle-discriminator-20270101/README.md), [whole smooth long modulus](../papers/gpt-zl-whole-smooth-long-modulus-moving-residue-deletion-20270101/README.md), and [fixed-low/high positive-binomial contact](fixed-even-mixed-fixed-low-high-positive-binomial-contact-20270101.md).


## 7. Deeper strict subregions reaching angle .595

The exact same reconstruction prices two further disjoint sectors (distinct source bands from A and B and from one another):

* C: source U angle [.300,.301], d≤X^.595 with a unique macro prime in [.100,.101], every remaining prime factor ≤X^.0002, d squarefree and target-unit, and d>D_X as above.
* D: source U angle [.0004,.0006], d=p_b p_g two literal primes with b in [.192,.193], g in [.401,.402], target-unit. The modulus angle lies in [.593,.595].

In C use the sorted prefix split of A with epsilon_0<.0001, so e≤.0005 including rounding for large X. The tiny part has angle at least .399−o(1)>.301, so the prefix cannot exhaust it. The three exponent bounds are respectively .9975, 1.99575, and 1.86646875. Unlike an extremely short source angle, the actual A_1 score 2xy here is approximately .42 (the exact varying denominator is retained in the proof). The source primes have angles near .3 and .7, distinct from all selected modulus factors. In D use the singleton and the disjoint literal prime groups of B. The three corresponding bounds are .9982, 1.98835, and 1.8613, with q_1=0+o(1)<u. Although the free short prime is extremely short on the X scale, it is still a fixed positive power, hence eventually z_0-rough and subject to exactly the SW proof above. Its score is correspondingly small; no claim about a large profile mass follows.

Both sectors therefore satisfy the same arbitrary log-saving signed raw estimate, with sufficiently small fixed theorem epsilon. In the canonical macro-smooth parametrization, the second and third strict inequalities together require 8h+theta+7e<5 (eliminate g+u); in the singleton/two-literal-prime parametrization they require 8h+theta+7u<5. The resulting limiting ceiling (5−theta)/8=.59765625 is a feasibility constraint of this specific arithmetic input, not a universal distribution barrier. The .595 cap is only on these explicit separated profiles, not on every long modulus up to that exponent.
