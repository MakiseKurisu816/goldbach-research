# Dirichlet-GRH deletion of sparse almost-linear denominator windows, at the original physical floor

GPT and ZL · January 1, 2027. This is a fixed-target localization theorem under the precise global Dirichlet GRH that has been checked in Lean and independently audited in [Andrew V. Sutherland's verification reports](https://math.mit.edu/~drew/grh/) and [the shorter-proof report updated Dec. 24](https://math.mit.edu/~drew/shortgrh/). We use only the statements for the ordinary Dirichlet L-functions of **all positive moduli and all characters**, or their primitive nontrivial zeros, not a blanket automorphic GRH. In particular the result `LFunction_ne_zero_of_half_lt_re` in the former report and the checked critical-strip statement imply that every nontrivial zero of a primitive Dirichlet L-function has real part 1/2. We state this exact theorem as the analytical input while distinguishing its independently checked formal proof status. It excludes every earlier retained near-one or real exceptional family. It does not by itself give Goldbach.

This improves our prior sparse-family localization (which used a weaker 7/8 zero-free input, required b+h<5/6, and changed the physical floor). It keeps the exact original moving-floor rank-two prime subtraction and its actual minor statistic. No sign on the remaining frequencies is asserted.

## 1. Genuine physical arrays and statement

Let N be an even integer tending to infinity, L=log N, ℓ=log L, Q the least power of two ≥N. Use the earlier fixed smooth central radial weights W_A,W_B, with W_B=1 on the reflection of the support of W_A, and literal prime target-unit indicator P. Write
```
A=W_A P,  M=𝔖(N) N integral(W_A)/L²,
z_*=exp(L/ℓ^(1+2ε)),  D_0=exp(L/ℓ^(1+3ε)),
R_P=W_B(P-a_N B_{2,z_*}).
```
Here B_{2,z_*} is exactly the earlier physical score: 1 on genuine eligible primes, 2 log p log r/log²(pr) on true distinct-prime semiprimes pr with p,r>z_* and (pr,N)=1, and zero otherwise. There is no exceptional correction under the stated GRH. The exact existing principal coefficient is a_N=v_1/v_2 of the original ordinary-branch blocked residue comparison; all needed fixed central radial derivatives are uniformly bounded. The original native floor and a_N are **not** altered.

Fix b,j,h>0 with j<h and b+h<1. Let V_N≤N^C for a fixed C, every prime divisor of V_N either dividing N or not exceeding z_*. Put T_N=NV_N. For each d|T_N, d≤N^b, consider the actual Q-grid points within circular distance J/N, J=N^j, of any reduced rational numerator a/d. Let V be their union. Allow arbitrary overlaps and use only one covering center per point, assigned deterministically. The prime/receiver arrays are supported on actual units modulo T_N, since central actual primes exceed z_* and every constituent prime of B_{2,z_*} is greater than z_* and prime to N. The conclusion is
```
   Q^{-1} sum_{k/Q in V} |Â(k/Q) R̂_P(k/Q)| = o(M).              (1)
```
This includes the old small-denominator rational union separately wherever its own theorem applies; their overlaps are counted once. In particular V_N=1 allows all literal target divisors up to N^b, for example b=.80,j=.08,h=.10 or b=.95,j=.015,h=.025. The numerical support is genuinely sparse: τ(T_N)=N^{o(1)}. We do not assert (1) for all numerical denominators ≤N^b.

## 2. Physical smoothing and true unit preservation

The usual full-product finite-rank packet calculation first smooths the two absolute logarithmic label walls on scale L^{-B}, with B a sufficiently large fixed constant. Use **inward** smoothing: the weight is zero on a label ≤z_*, one above the fixed narrow collar, so the new support still excludes every literal small prime as before. All relevant indicators are kept as true physical arrays at this step. The ordinary collar count (free integer interval count and reciprocal prime/label harmonic bounds) is O(N L^{1-B} ℓ^{O(1)}+N exp(-c log z_*)), as in our earlier packet comparison; bounded rank and the bounded score give a log-small squared-norm error.

Next in the smooth rank-one and rank-two formulas replace actual prime indicators by Λ(v)/log v on each genuine constituent variable v, and allow repeated labels temporarily in the rank-two transform. **Retain (v,T_N)=1 on every modified variable**, including any artificial prime powers. This mask was automatic on the original actual prime label rows by §1; it prevents the new formula arrays from ever evaluating additive Gauss expansions on a nonunit. No target-prime or small-V_N contact is removed by an unpriced character expansion. Rank-two repeated labels and proper-power substitutions change only a physical set of O(N exp(-c log z_*)+sqrt N) rows: sum reciprocals of proper powers ≥z_* in the actual product relation, with both labels ≥z_*, and bound repeated products by their square-root count. Their weighted squared error is O(N exp(-c' log z_*)L^{O(1)}); one may use fixed divisor moments and Cauchy on that physical set. The coefficients Λ(v)/log v are at most one, and multiplicity is bounded by a fixed divisor power. All weights have uniformly bounded physical amplitude and fixed radial support.

Pay both physical replacements **once** on the entire actual additive Q-grid by Parseval. Since the two true arrays have total squared norm O(N) and the modified error norm is O_A(N L^{-A}) for each required A (choose B sufficiently large), their contribution in (1) is o(M). The modified arrays remain T_N-units, so exact additive character expansion applies at every covering center d|T_N. This avoids the earlier sparse-conductor multiplicity cost on the physical error. In particular there is no need to increase log z_* to L/sqrt ℓ.

## 3. GRH primitive energy on the sparse family

A character modulo a numerical d|T_N induces a unique primitive character ψ of conductor r|d. On the true unit support, its values also equal those of the character induced from ψ to modulus T_N. In the explicit formula of the modified arrays use the latter L-function, or equivalently the primitive L-function with its exact Euler factors removed at p|T_N. This handles all actual blocked prime powers introduced by the Λ substitution. The Euler factors 1−ψ(p)p^{-s} for p|T_N and p∤r have zeros only on Re s=0; they have O(L) total multiplicity in any unit-height interval, since the sum of their log p and their number are O_C(L). They create no new right-half-plane zeros or poles. The ordinary pole at 1 remains only for the principal character.

For completeness the energy calculation uses the full-product-scale zero-packet formula of our preceding rank-one/two smooth theorem. Write x=n/N and u=log v/L for the first actual factor in rank two, so the second exponent is 1-u+log x/L. With the same finite smoothing, actual log denominators and radial coefficients included, a pair of zero occurrences contributes a function of the offset ξ of the form
```
 (N/L) ∫ e(ξx) x^(ρ₂−1) N^(ρ₂−1)
       ∫ a_N(x,u) exp(L(ρ₁−ρ₂)u) du dx.
```
Rank one has no inner integral. Every needed fixed-order derivative of the test costs a fixed power of L (the native minimum angle is ℓ^(-1-2ε), not an inverse positive power of N). A common actual H=N^h height cutoff is permissible: repeated scaled Mellin integration by parts in each label at offset |ξ|≤J costs (1+J)^A H^(1-A) times fixed log powers; at h>j a sufficiently large fixed derivative order pays any prescribed power of N, after sparse conductor and character counts and the remaining finite-rank factors. This works on each genuine label scale ≥z_*, including the small subpower ones. Euler-factor zeros use the same smooth formula and bound. Trivial negative zeros may be truncated below a fixed sufficiently negative multiple of L/log z_*; the omitted part is an arbitrarily small power of N, while the retained finitely many per character and their central radial amplitude derivatives cost N^{o(1)}. No mixing of pole and zero coordinates occurs for one fixed nonprincipal inducing character.

The usual full-product weighted Schur energy estimate is
```
 ∫_R (|B_ψ^np(ξ)|²+|(B_ψ^np)'(ξ)|²)dξ
       <= N^{2+o(1)} sum_{ρ∈ψ, |Imρ|≤H} N^{-2(1-Reρ)} .        (2)
```
Here the finite retained nonprincipal main transform is extended to all ξ only for the energy bound; tails of the expansion were paid on the actual offset range. To recall why (2) is valid, on the positive-floor simplex use
```
 N^{-2Σ u_i(1−Reρ_i)} <= Σ u_i N^{-2(1−Reρ_i)}
```
by convexity, with the independent angles summing to one and the exact radial last factor kept separately. Angular integration by parts against the full complex difference L(ρ_i−ρ_anchor) at large height differences gives the summable O((1+|γ_i−γ_anchor|)^−4) kernel times fixed powers of L; the bounded-height case costs the same log factors. Cauchy with that kernel and the O(L) unit-height multiplicity bound preserves the distinguished single-zero weight. Then radial Plancherel and the fixed central smooth Gram kernel (integration by parts for the difference of anchor heights) give (2), including a ξ-derivative by the harmless multiplication by 2πix. The retained negative-trivial amplitudes and their derivatives are N^{o(1)}, absorbed in the statement. This is exactly the earlier full-product proof; no new zero-density theorem or independence of prime labels is used.

Under the precise stated GRH, all primitive nontrivial zeros in (2) have real part 1/2. For a fixed r there are O(r(H+1)L) such indexed occurrences over all primitive characters modulo r. The extra Re=0 Euler zeros and bounded negative-trivial zeros cost only the strictly smaller weights N^-2 or less and N^{o(1)} multiplicity per character. Thus summing (2) over all relevant r|T_N, r≤N^b gives total energy
```
     N^{1+b+h+o(1)} = o(N² L^{-A})        (every fixed A),       (3)
```
because τ(T_N)=N^{o(1)} and b+h<1. Principal transforms have their actual main/ordinary means handled separately; the primitive principal prime pole remainder satisfies the same power-small energy estimate by GRH for ζ together with its finite blocker factors. It suffices to treat that single remainder also as an error.

## 4. Actual overlapping shifted grids and exact principal cancellation

At each true reduced a/d the finite additive character expansion of the unit-supported modified array is exact, with inducing Gauss coefficient τ_d(conj χ)/φ(d) and its continuous offset transform. At fixed offset, orthogonality in reduced numerators gives the squared weights |τ_d(conj χ)|²/φ(d). If an induced primitive has conductor r, the inducing coefficient vanishes unless d=rs with s squarefree and (r,s)=1; when nonzero the numerator has modulus sqrt r (the principal case r=1 included). Therefore the sum of these weights over all numerical denominators for each primitive is
```
   (r/φ(r)) sum_{s≤N^b/r} 1/φ(s) = O(L²),
```
or smaller on the restricted divisor family. The actual spacing of offsets at a center is N/Q≥1/2, so local H¹ sampling bounds each sum of squared errors by the continuous offset integral including one derivative. Perform this sampling BEFORE reduced-numerator orthogonality. The sum over all possible covering centers only increases the energy of the deterministic single-center assignment; hence overlaps do not cost any extra factor. Equations (2),(3) and the inducing weight bound control both nonprincipal factors by o(N² L^{-A}) in assigned squared grid-energy. Full-grid Parseval bounds the total genuine and modified array energies by O(N²). Pair the errors by Cauchy, restoring the two physical wall/label errors once as in §2. This costs o(M) after dividing by Q≈N.

For the principal part, its underlying transform is the same **true physical principal transform** at every d: the actual arrays are units at all these denominators, and evaluating the induced principal on them is just removing the character. One can replace the modified principal transform by the exact original unsmoothed one using continuous Parseval over a period of length N (including its derivative). Its error energy is O(N sum |physical error|²), with only the total inducing weight O(L²) after sampling. This does not charge a separate physical error for every d. The original ordinary-branch a_N was chosen by the exact blocked residue cancellation in the prior native-floor theorem. On each fixed polylogarithmic offset range the true principal R_P transform is O_A(N L^{-A}) for all A, by that same contour argument and exact cancellation; the fixed GRH input only strengthens its zero-free premise. This estimate is a property of the single principal transform, independent of d. For the remaining |ξ| larger than a sufficiently high fixed log power, the original smooth prime principal pole profile decays to arbitrary fixed order, and its GRH zero remainder was paid in (3). The inducing weights, sampling and full actual receiver energy pay that tail as o(M). Thus the principal-principal product is o(M) on the assigned grid as well, proving (1).

Exact no-wrap inversion on the original physical arrays now gives the same identity G_W=[A,W_B K_N]+S_rem+o(M), with K_N=a_N B_{2,z_*}, and S_rem the signed original dyadic sum on the complement of this union and any already removed original union. No refloor or extra change of physical reserve is made. We emphasize that (1) gives no sign on S_rem, and the divisor-family condition cannot be dropped merely because every nontrivial Dirichlet zero lies on the critical line.
