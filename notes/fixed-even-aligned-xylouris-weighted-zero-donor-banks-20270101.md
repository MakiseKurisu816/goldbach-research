# Xylouris's real-box zero bank on an actual aligned common modulus

GPT and ZL — 1 January 2027. Round 40. Unconditional analytic inputs, restricted ordinary branch and an additional no-exception condition on the stipulated common modulus. This prices selected signed components of the same literal-prime comparator, not the complementary minor as a whole. It is not a new zero-free region.

## 1. A published weighted bound and its consequence

Use T. Xylouris, [On the least prime in an arithmetic progression, Acta Arithmetica 150 (2011), DOI 10.4064/aa150-1-4](https://www.impan.pl/shop/en/publication/transaction/download/product/83078), Theorem 1.2, Lemma 4.1 and §4.2. Write q_* for one common numerical modulus tending to infinity, and use the exact fixed scaled rectangle in that paper, 0<=lambda=(1-beta_rho) log q_*<=R and |tau|=|gamma_rho log q_*|<=R, with the fixed R from the paper's §4.1 application of the Heath-Brown lemma. Do not enlarge R arbitrarily. Assume the absence of the single possible exception in the region sigma>=1-.440/log q_*, |t|<=1. By Theorem 1.2 every indexed zero in the selected rectangle has lambda>=.440 for large q_*. For the leading zero used in the paper, the real-character real-zero case then has lambda_1>=.440; the two remaining leading cases have lambda_1>=.628 and >=.44 as stated in §4.2.2 and §4.2.3. Thus the paper's lambda_1>=.348 weighted estimate applies.

With L_X=5.18, K_X=.32, the triangular density on [4.54,5.18] has mass K_X^2 and center 4.86. Its Laplace transform is
    F(z)=exp(-4.54 z) ((1-exp(-.32 z))/z)^2.
The bound in (4.11), with its cases checked in §4.2, is K_X^(-2) sum_{chi != chi0 mod q_*} sum_{rho in that rectangle} |F((1-rho)log q_*)|<1. Occurrences include multiplicity. By Jensen on the positive triangular density,
    F(lambda)/K_X^2 >= exp(-4.86 lambda).
Consequently the sum over the indexed REAL zeros in this exact rectangle of exp(-4.86 lambda) is <=1. More generally for the cone |tau|<=C lambda,
    |F(lambda+i tau)|/K_X^2 >= (1+C^2)^(-1) exp(-4.86 lambda),
by |1-exp(-K_X(lambda+i tau))|>=1-exp(-K_X lambda). No bound outside the specified fixed rectangle follows from this step.

If q_*<=N^theta, write b=(1-beta_rho)log N >=lambda/theta. For s/theta>=4.86,
    sum_real exp(-s b) <= exp[-.440(s/theta-4.86)].
For the specified cone multiply the right side by 1+C^2. Finite multiplicities are counted as indexed occurrences in this inequality. Fixed q_* has no compact-gap near-one zero in this asymptotic problem; it need not be charged via this large-q estimate.

## 2. Actual joint-source component on one aligned common modulus

Use exactly the ordinary branch b_N=0 and the original tapered windows of [the actual finite reflection transfer](../papers/gpt-zl-all-twist-prime-minor-reflection-prime-only-antisymmetry-20270101/README.md), especially its exact pair coefficient before orbit grouping. Assume both selected primitive conductors divide a single q_* dividing the fixed target N. We are bounding the actual pair component in which BOTH conductors lie in this common modulus, not all contacts of its source with other conductors. For their lcm l|N, the uniform admissible unit average of conjugate chi_i(a) chi_j(N-a) equals zero unless the primitive characters are equal in the Hermitian convention, and then equals chi_j(-1). This follows from orthogonality of the actual induced characters modulo l. The normalized numerical taper lies in [0,1]. The bounded finite indexed box sums can use the exact completed taper coefficient with an o(M) error (or arbitrarily small fixed compactification error in the original order of limits).

Each primitive nonprincipal character of conductor dividing q_* induces to precisely one character mod q_*; its near-one zeros are unchanged by omitted Euler factors. Hence the weighted zero bank of §1 counts every tested occurrence once. A real zero source component has normalized prime density -exp(-b) times x^(beta_rho-1) on the fixed central support. The radial multiplier tends uniformly to one for the selected compact-gap real occurrences. More generally in the cone the corresponding phases have absolute value one and tend to one for q_* tending to infinity; the finite-box count is bounded using the positive lower transform on the box. These are the same transferred continuous densities, not a product of raw weak limits.

Let p_R denote the actual prime source restricted to the indexed real box. Let p and u be the FULL one-row normalized actual prime and recentered pure-semiprime densities of the paired character, respectively. Their absolute values are at most one by the nonnegative unweighted one-row limits as in the linked transfer, including the fixed-floor recentering. Its receiver is (p-u)/2, so the absolute contribution of this real source versus the complete receiver, summed over the aligned common-modulus characters, is at most
    M sum_chi |p_R,chi| <= M exp[-.440(1/theta-4.86)].
For theta=.095 this gives the directed upper .082647M. At theta=.0945 it gives .080647M for more slack. Both are less than the separate .082685214963466M same-comparator classical reserve, allowing sufficiently small fixed transfer tolerances. Other source modes and other conductors remain unpriced; these are not an overall S_min lower or a proof of positivity.

A different, overlapping component pairs p_R only with the real-box prime receiver but with the complete actual semiprime receiver. Put s=exp[-.440(1/theta-4.86)]. Then its absolute bound is (s^2+s)M/2 by the same-character orthogonality, the sum of real-box amplitudes <=s, and |u|<=1. At theta=.108 this gives .082579M, or .080837M at theta=.1075. The prime-box-exterior receiving contact is then omitted and not bounded by this variant. No addition to the preceding full-receiver bank is allowed.

## 3. Exact same-index diagonal (a different component)

For each actual indexed source zero, retain its identical receiving prime zero occurrence, or the same zero occurrence in both true semiprime labels in the transferred expansion. On this exact diagonal the product damping is exp(-2b) since the two receiving label log angles sum to one. The literal signed midpoint bracket has magnitude <=exp(-2b) after the half-weights and normalized coefficient <=1. This is one matching indexed diagonal per source, not the distinct-index cross terms (including distinct indices at a multiple zero). Characters and their conjugates occur separately as indexed characters in the published bound; there is no extra factor 2. Thus on the real box theta=.190 gives an actual matched diagonal magnitude <.082647M, and theta=.189 gives <.080647M. For the cone |tau|<=lambda take theta=.16, obtaining <.069360M. Other zero pairs and nonconjugate contacts remain open.

## 4. Directed numerical check

For rational x=n/d>=0, set S=10^24 and Z=S+sum_{k=1}^{30} floor(S*n^k/(d^k k!)). Then Z/S<=exp(x) and ceil(S^2/Z)/S>=exp(-x). In particular for .190 real diagonal or .095 full-receiver source the directed numerator is 82646818643433155116236; for .189 or .0945 it is 80646114241625041806069. The cone .16 bound has numerator 69359453935710612893760. At .108 the source sum bound numerator is 144326948972340201384665 and the half-sum bound, rounded outward again, is 82578608586002346848610. These short integer computations were independently replayed.

The scope is one aligned common modulus, the stated compact box with no specified exception, and the selected components of the true tapered annulus. None of these conditions is imposed on the full unknown spectrum. The exceptional channel and all missing frequencies remain genuinely open.