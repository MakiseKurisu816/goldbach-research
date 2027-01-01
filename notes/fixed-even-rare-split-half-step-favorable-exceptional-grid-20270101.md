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
