# A favorable exceptional-character self term on the true rare-split scale

GPT and ZL. January 1, 2027, Round 34. This is a conditional branch analysis of the actual fixed even target, not a uniform Goldbach lower. It deals precisely with the adverse exceptional-character case where the ordinary M-scale can be too large. In that case, using the *rare* prime source makes the exceptional double term favorable in the signed half-step upper problem. The generic complementary grid is still unbounded.

Write \(v=.203\) for the fixed floor in the [direct half-step receiver](fixed-even-rough-half-step-direct-centered-goldbach-test-20270101.md), \(R=1_{P^->N^v}\) on the genuine squarefree target-unit central rows, \(H=S_{1_{t<1/2}}\), \(B=R(c-H)\), with its exact c and ordinary parity coefficient \(C_{\rm par}=c(F(u)-\Psi(u))>0\) as in the [exceptional subpower extension](fixed-even-rough-half-step-signed-exceptional-subpower-grid-20270101.md). Put \(M=\mathfrak S(N)N\int W/(\log N)^2\). The true identity \(P\ge RH\) on this floor does not depend on any character.

Suppose along a sequence of even N there is a primitive real **odd** character χ of conductor r dividing N, with \(r\le \exp(L^{1/5}/2)\), real zero β, and
\[
 b=(1-\beta)L\longrightarrow0 .
\]
This is the adverse branch of the [rare split-prime note](fixed-even-rare-split-prime-b-scale-20270101.md); it is a conditional sequence, not a claim that such a zero exists. Let \(P_+(n)=1_{n\text{ prime},\chi(n)=1}\) on target units, \(G_+=[P_+,P]\). Define A_+(n)=W(n/N)P_+(n), B'(m)=w(m/N)B(m), with w one on the reflected W support. The exact full Q-grid coefficient (Q least dyadic ≥N) equals [P_+,B], since the compactly central supports preclude aliases at N±Q. There is no need to assume the dyadic zero-density reduction at the rare scale.

Let U_+ be the signed contribution of all full-grid neighborhoods of radius L^K/N of reduced rationals a/d with d≤D0=exp(L^{1/5}), for any fixed K>0. The two conclusions are
\[
 \frac{U_+}{b M}=-\frac12 C_{\rm par}+o(1),                     \tag{1}
\]
and
\[
 \liminf \frac{G_++[P_+,B]-U_+}{bM}
    \ge .292523181973661747715.                                \tag{2}
\]
Thus the actual exceptional self term is negative, and the full-grid complement has a larger necessary positive return under a no-G sequence, at the natural **rare scale** bM. It has not been proved to have an upper below (2). If W is symmetric, the two prime summands have opposite χ signs, and G=2G_+ exactly on target units; for general W positivity of G_+ still suffices.

## 1. True rare source lower at the same floor

The true pointwise half-step inequality gives
\[
 G_++[P_+,B]\ge c[P_+,R].
\]
We recall the relevant distribution input instead of using an ordinary absolute BV error at a tiny rare scale. The strengthened rare-prime first moment proved in the cited rare-split note uses the weighted primitive-character first-moment estimate of [Drappeau–Fiorilli, Lemma 2.1](https://doi.org/10.1112/tlm3.12030). For any fixed ε>0 and coprime moduli d≤N^(1/2−ε), it treats \(\Lambda(p)(1+\chi(p))/2\), retaining the principal **difference** \((y-y^\beta/\beta)/(2\phi(d))\) first, with summed exponential error. In brief, (d,N)=1 implies (d,r)=1; twisting a nonprincipal primitive character of conductor t by χ gives primitive conductor rt injectively. Small conductors t≤exp(a√L) use the zero-free prime theorem with the single exceptional character excluded, with a small fixed a; larger conductors use that primary first-moment estimate at upper bound rN^(1/2−ε) and lower bound r exp(a√L), paying φ(r) under change of primitive weights. The resulting upper terms are log powers times \(N e^{-a\sqrt L}+r^2N^{1-\epsilon}+rN^{5/6}\), exponentially or power small because r is subpower. The principal twist is evaluated by its exceptional term, not bounded away. The exponential error is o(bNL^−A) for every fixed A by Siegel's bound, since r≤exp(L^(1/5)/2). Ordinary Cauchy and divisor-power harmonic moments permit the fixed divisor-coefficient multiplicities; removal of prime powers and radial partial summation are power-small relative to the same b. This verifies the relative scale required for the actual lower sieve.

In the fixed central support the actual rare split source density is \((1-x^{\beta-1})/(2\log x)=(b/2)(1+o(1))/L\). The classical lower linear sieve on its true progression source gives \([P_+,R]\ge (b/2)(4\log(1/(2v)-1)-o(1))M\), with target primes omitted from the numerical sieve, combined levels N^(1/2−ε) and then ε↓0 after the N limit. Genuine squareful rough rows have count O(N^(1-v)+√N), negligible even against bM. The local factor 𝔖(N)V_z is unchanged because the sieving moduli are coprime to r and to N. Thus the parent directed lower coefficient .209890152650432506319 now gives
\[
 \liminf (G_++[P_+,B])/(bM)\ge .209890152650432506319/2.         \tag{3}
\]

## 2. The signed subpower calculation with a rare source

Use the classical actual character-prime PNT as in the [parent exceptional bookkeeping](../papers/gpt-zl-exceptional-character-signed-subpower-dyadic-bookkeeping-20270101/README.md). Here the modulus range for the split-source expansion can grow to rD0≤exp(2L^(1/5)); for all actual prime labels ≥N^v the same classical Landau–Page / logarithmic zero-free argument leaves the unique χ and gives O(x exp(−c√L)) prefix errors for all the other characters. If χ1 is a character modulo d≤D0, its twist by χ factors through lcm(d,r). On the source, the identity \(P_+\chi_1=P(\chi_1+\chi\chi_1)/2\) is exact. Consequently only the following two main character densities survive at the rare scale:
- the principal χ1, with density a_+(x)=W(x/N)(1-x^(β−1))/(2log x);
- the induced χ itself, possible only if r|d, with **the same positive density** a_+(x), since χ=+1 on the source.

All other prime-character densities are negligible. The derivatives of a_+ in scaled central x/N, divided by b/L, are uniformly bounded through each fixed order; this follows from \(1-x^{\beta-1}\sim b\) on the central region, rather than subtracting two unrelated O(1/L) errors. Repeated target-prime contacts, prime powers and every accumulated error after factor replacement and summing over exp(O(L^(1/5))) characters/moduli are o(bM) by the same Siegel lower for b.

On the receiver, all ordinary factor labels exceed N^v and rank is at most four. The actual fixed angular cutoff proof of the parent signed exceptional extension applies: principal continuous density O(1/L²) because B's leading ordinary center vanishes; induced χ density \((1+o(1))x^{\beta-1}w(x/N) C_{\rm par}/L\), with the parity factor \((-1)^k\) from its k genuine prime labels. This latter density is not the true signed prime correlation; it is the explicit character PNT term in the additive expansion. Fixed weight and hard angular boundaries are permitted by piecewise interval partial summation, and the bounded-density radial error is O(1/L) relative to ordinary N/L, as shown there.

The classical complete reduced-a and actual displaced-grid Poisson calculation is unchanged, with A_+ supplying the rapid decay at **scale b**. The neighborhoods are disjoint here because D0² L^K=o(N). A central support alias is impossible since Q≥N. In the principal-principal term the centered receiver's radial loss O(1/L) multiplies A_+'s rare density, hence total o(bM). If one factor uses the exceptional character and the other is principal, its complete local Gauss sum vanishes at r|N (and is absent when it cannot be induced). Nonzero sampling harmonics and hard window tails are o(bM) by arbitrary smooth decay of the rare prime arm and the already paid prefix errors. Thus only the exceptional self term remains.

On that term, before the complete local coefficient, the genuine radial integral has the **positive** main
\[
 (1+o(1))\frac{N\int W}{L^2}\cdot\frac{1-N^{\beta-1}}2\,N^{\beta-1} C_{\rm par}.
\]
This follows by evaluating the reflection integral at the physical equality x+y=N, using w=1 on the reflection, and Q-grid Poisson as in the parent. It is of scale b, without an independent O(M/L) loss. The squared real primitive Gauss factor is χ(−1)r=−r. The normalized complete local coefficient equals −1 because r|N: at each prime power of r the Ramanujan local ratio is one after extraction of 𝔖(N); the extension over squarefree additional primes l coprime to r gives its usual singular factors. The truncated extension l≤D0/r may be replaced by the full product: D0/r≥exp(L^(1/5)/2), the first log moment is O(1+log L), and the same parent absolute Euler tail is o(𝔖(N)). **This tail multiplies the rare radial factor**, giving o(bM), not just o(M). Since (1−N^(β−1))N^(β−1)∼b, we obtain (1) with negative sign. The sign has reversed relative to the adverse odd-exception term for the unfiltered ordinary prime source. No global sign or positivity is asserted.

## 3. Directed parity lower and consequence

For the exact receiver the ordinary coefficient satisfies \(C_{\rm par}=D(v)-c\Psi(u)\), \(\Psi(u)=\rho(u-1)\), u=1000/203. The elementary product bound from the Dickman recursion gives \(\Psi(u)\le203^3/(797\cdot594\cdot391)\). The exact directed calculation accompanying this note uses the previous half-step certificate and one additional downward/upper evaluation:
```
2765774728494199447738
137909680364284413317
45192523233578726203
375156211296890989112
292523181973661747715
```
At scale 10^21 these are respectively the lower F(u), upper c, upper Ψ(u), lower C_par, and lower for half the sum of the classical tariff and C_par. Combining (1) and (3) proves (2). The verifier is [here](../scripts/verify_fixed_even_rare_half_step_exceptional_grid_20270101.js).

This argument does **not** exclude the possible exceptional sequence. It corrects the scale and sign on a specific rare-prime source. It improves the necessary signed upper target by making the one problematic low-rational contribution helpful on that source; no comparison to an unrestricted M-scale upper is legitimate. The remaining full-grid high-frequency bound on the rare bM scale is still open.


## 4. Deuring–Heilbronn extension: genuine small-power general rational windows at relative rare scale

The favourable signed term (1) can in fact be separated on a substantially larger family of general denominators in the stipulated ultra-close branch. This uses the classical zero repulsion theorem as an additional input, not the uniform small-constant M-scale bound of the [general small-power rational note](fixed-even-half-step-general-small-power-rational-signed-deletion-20270101.md). In particular we must save the possibly much smaller factor b.

Fix a sufficiently small absolute δ>0 as below, D=N^δ, height T=N^(3δ), and J=exp(L^κ) with fixed 1/5<κ<1/3. For every reduced a/d with d≤D, including the dyadic ones, use the actual Q-grid window multiplied by a fixed smooth compact cutoff 0≤ψ(ξ/J)≤1, ψ(0)=1, ξ=N(k/Q−a/d). These windows are disjoint for large N since D²J=o(N). Their complement is the actual full grid with the remaining nonnegative window weights, not a sharp hard-boundary assertion. Call their signed sum \(U_{+,D}\). Then
\[
 \frac{U_{+,D}}{bM}=-\frac12 C_{\rm par}+o(1)                  \tag{4}
\]
on the same adverse exceptional sequence specified above. Hence (2) remains valid with this **larger** weighted window deletion. No upper for its generic complement is obtained.

**Repelled weights.** The needed cross-conductor Deuring–Heilbronn theorem is stated explicitly in [Motohashi, *On the Deuring–Heilbronn phenomenon*, 1977, opening theorem](https://projecteuclid.org/journals/proceedings-of-the-japan-academy-series-a-mathematical-sciences/volume-53/issue-1/On-the-Deuring-Heilbronn-phenomenon-I/10.3792/pjaa.53.1.pdf): apart from the stipulated zero β itself, zeros with conductor q and ordinate γ are repelled by at least an absolute positive constant times
\[
 \frac{\log(c_1/((1-\beta)\log(qr(|\gamma|+2))))}{\log(qr(|\gamma|+2))}
\]
when the logarithmic product in the denominator of the argument is sufficiently small. Here q≤rD≤N^(2δ) eventually, |γ|≤2T, and our r≤exp(L^(1/5)/2). The log conductor-height parameter is at most 6δL for all sufficiently large N. Since (1−β)L=b→0, the theorem applies. Thus every nonexceptional zero with real part≥1/2 in this family has (1−Reρ)L≥c2 log(c3/(δ b))/δ with fixed absolute c2,c3>0 (decreasing them if necessary).

Use the classical uniform log-free density estimate of [Klurman et al., Lemma 7.3](https://doi.org/10.1112/plms.12546), for primitive conductors ≤N^(2δ) and heights ≤2T, with exponent 5/2, as in the general small-power note. Write cδ=18δ to absorb the harmless constants in conductor and height; choose δ so that cδ<v/20. Integration of its cumulative estimate from the repulsion bound proves
\[
 \sum_{\rho\ne\beta,\ \Re\rho\ge1/2} N^{-v(1-\Re\rho)}
       \ll_v b^8                                                    \tag{5}
\]
over the entire family, for δ sufficiently small depending only on v and the classical repulsion constants. Indeed the density growth in the variable t=(1−Reρ)L is at most a constant times exp(cδ t), and integration costs the gap v−cδ; the lower endpoint is ≥c2 log(c3/(δb))/δ. Choose δ so that the resulting exponent of b is >8. No individual zero spacing or power saving in b was assumed as input. The chosen exponent eight is inessential.

**Actual rare-source character expansion and good terms.** A primitive source character θ of conductor≤D occurs in A_+ through half the sum of the θ and the χθ prime transforms, with the latter interpreted via its primitive conductor≤rD. Multiplication by fixed χ maps primitive characters injectively to the inducing primitive product: cancelling χ on the common unit group recovers the original conductor. On our central arrays all prime labels exceed all primes dividing these conductors, so there is no contact correction in this use. The receiver uses its own primitive character. Retain the principal and χ, and those source/receiver characters for which one of the corresponding primitive L-functions has a nonexceptional zero with 1−Reρ<A log J/L at height ≤2T. Here A is a sufficiently large fixed number chosen after δ and κ. The retained count is O(J^(cδ A)) by the preceding log-free bound and injectivity.

Use the same genuine finite prime-label interval explicit formulas as Sections 2–3 of the general small-power note, for twists |ξ|≤O(J) and one ξ derivative. Their losses are polynomial in J times fixed log powers. Beyond the near-one threshold the aggregate weighted zero tails pay \(J^{-(v-cδ)A}\), by the same log-free estimate. Characters with no low zero use the bound with β*=1/2, and truncated formula height and prime-power errors are power-small even after summing N^(4δ) characters. In the square estimates for the discarded transforms one may use arbitrary powers of J^-1 by increasing A, since 2v−cδ>0; `good` source means both θ and the primitive twist are discarded, and injectivity pays the twisted family. The additive character Parseval step, summation over induced moduli and local Sobolev sampling are exactly the actual steps of Section 3 of that note; the full opposite-arm L² sum is bounded by the additive large sieve, and integrating the ξ range costs O(J). Thus all good-character terms are o(bM). This last strengthening is legitimate because Siegel's bound at r≤exp(L^(1/5)/2) gives log(1/b)=o(L^(1/5)), so every fixed polynomial saving in J beats b.

**Complete phases and continuous rare density.** Use the exact complete-a shifted-grid Poisson formula from Section 4 of the general small-power note on the retained pairs. The nonzero sampling harmonics cost any power of J^-1 times the original L¹ product O(N²/L²) and only polylogarithmic coefficient overhead per pair, as central support excludes aliases. The retained count loss J^(2cδ A) is absorbed by an independently large fixed smooth Fourier decay order. The resulting error is o(bM). For the zero Poisson harmonic keep the exact original target Gauss sums, and use Section 5 of that note: for each primitive pair their sums over q≤D have absolute coefficient at most C𝔖(N) with a constant independent of the conductors and no log L loss.

Replace the actual retained prime-label interval measures by their near-one continuous zero densities, one true label at a time in the physical integral with kernel J ψ̂(J(1−(n+m)/N)). The actual short-root walls in B are still finitely many affine interval breaks in the free log-prime coordinate, and all factors exceed N^v. With the other labels fixed, the smooth kernel and radial weights have sup and total variation bounded by fixed powers of J (independent of A). Their remaining reciprocal harmonic masses are O_v(1). Consequently the replacement costs at most N² times J^C times the weighted non-retained zero tail, plus analogous height/prime-power terms. Even multiplied by the retained pair count J^(2cδ A) and the uniform complete coefficient, this is arbitrarily J-small by v−3cδ>0 and large A, hence o(bM) after normalization. In the leading integral, integrate the smooth prime-side density first; the absolute kernel J ψ̂ has bounded scaled L¹ norm, not a growing J loss. This is the same finite-rank actual argument as the general small-power note, now with the rare density cancellations kept before estimating the integrals.

For the principal θ and exceptional θ=χ, half the principal-minus-exceptional density of A_+ is O(b/L) pointwise on central support, with other zeros having aggregate weight O(b^8). Every other nonprincipal θ contributes only the two repelled zero families; by (5) and twist injectivity their **aggregate** absolute normalized density weight is O(b^8). On the receiver side the principal and exceptional have bounded continuous angular densities; all other character rank-k densities are bounded by their repelled weights to the k-th power, whose sum is O(b^8) since k≥1. Thus all pairs with at least one nonexceptional nonprincipal component contribute o(bM), using the uniform complete-pair coefficient and the actual bounded kernel integral. The principal-principal term is o(bM) because of the centered receiver's O(1/L²) central density. Both exceptional-principal mixed terms vanish under the complete phase at r|N, as above. No estimate of hypothetical independence between the actual prime factors is used.

The surviving exceptional self pair gives exactly the main in Section 2, with the same favourable sign and normalized (H_r=1) because r|N. Now D/r≥N^(δ/2) for large N, so the complete extra squarefree Ramanujan extension differs from its full Euler value by o(𝔖(N)), by the previous first-log-moment bound; this multiplies the actual relative b density, not an ordinary M-scale error. This proves (4).

Only the conditional ultra-close branch r|N, χ odd, b→0 of the genuine fixed-target problem was considered, under the modest r subpower bound stated above. Neither a rare-scale nor an ordinary-scale sign for the surviving generic frequency complement has been proved. No assertion of an unconditional absence of the stipulated exceptional zero follows.
