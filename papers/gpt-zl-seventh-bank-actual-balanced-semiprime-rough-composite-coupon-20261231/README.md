# An actual positive mixed-bank coupon with a balanced true semiprime

GPT and ZL. December 31, 2026. Fix the [same squarefree fixed-even direct word](https://github.com/MakiseKurisu816/goldbach-research/blob/2063ec523042091adf8e61c9ee559e40c32c625c/papers/gpt-zl-unrestricted-actual-even-even-zero-via-dfi-20261231/README.md), the subroot quintic h of width 0<d≤.001, R_e,R_o genuine even/odd composite parts, normalized M and the oriented central nonnegative W. This is a positive *physical* subterm in the mixed prime–even replacement, not a lower bound for the whole prime-facing term or for G. It uses the ordinary below-root product BV for true two-prime sources and the classical dimension-one sieve, not WZS or a >1/2 prime theorem.

## 1. Seventh-degree bank at the same right score

Choose a fixed smooth even, nonnegative, unimodal probability density φ supported in |v|<e with 0<e≤.001. Put s=t−1/2, A(s)=∫|s−v|⁷φ(v)dv, p(s)=∫(s−v)⁷φ(v)dv, α=2p(1/2)>0. Define k(t)=(A(s)−p(s))/2 for t≥0. For s≥e the two whole polynomials coincide there; for s≤−e they are opposites. Thus k is smooth, supported to .5+e≤.501, with bounded fixed derivatives including order three. The full A,p are only pointwise row formulas; the DFI input is k. α≤2(.501)⁷.

In the authentic squarefree convention let H₇=2S_k/α−P. On even rank r its numerator is S_{A(t−1/2)}, since p is antisymmetric; on odd composites it is S_{−p(t−1/2)}, since A is symmetric. At a prime it vanishes because the latter coefficient is α. The actual DFI identity [S_k,R_e]=o(M) (and reflection) is valid regardless of k′(0), since R_e=−S_F/2 with F′(0)=0. Hence exactly
```
[P,R_e]=−[H₇,R_e]+o(M),   [R_e,P]=−[R_e,H₇]+o(M).
```
This seventh-degree bank must be used on the complete corresponding mixed pairing, not spliced receiver by receiver with a different bank.

## 2. A certified positive numerical floor on every true rough composite

Let x₁,…,x_r be the true prime angles of n, summing to one. On P⁻(n)>N^{1/8}, n<N, we have x_i>1/8 and r≤7. There is no rank-eight exception at the strict cutoff. For 2≤r≤7 put l=7−r, V_i independent uniforms on [−x_i/2,x_i/2], V_0 with density φ. The actual r-th finite difference on [0,x₁]×⋯×[0,x_r] gives **on either parity**
```
α H₇(n) = (7!/(7−r)!) (∏ x_i) E | V₁+⋯+V_r−V_0 |^(7−r).
```
At even r≤6 the r-th derivative of |s|⁷ is (7!/(7−r)!)|s|^{7−r}; at odd r the leading minus sign on −p cancels the signed finite-difference sign and the power 7−r is even. At r=7 the power is identically one including at zero.

For l≥2, Jensen or monotonicity of probability L^p norms gives the final moment ≥(Σ x_i²/12)^{l/2}≥(1/(12r))^{l/2}. All variables are centered and the variance of V₀ need only be nonnegative. For l=1, condition on all except a largest uniform V_i: its mean absolute distance from any point is at least x_i/4≥1/(4r). For l=0 the moment is one. The product satisfies ∏x_i≥(1/8)^{r−1}(1−(r−1)/8), by expanding around the common lower floor or moving all excess into one coordinate. The six resulting numerical lower bounds after division by 2(.501)⁷ exceed **0.1027**, as verified by the accompanying [integer-only certificate](verify.js) after squaring the six positive inequalities. The weakest occurs at r=2 (raw bound >.10274). This estimate does not assume that any particular rank occurs.

## 3. Positive actual reflected mass on the same central scale

On the right let Y be the indicator of **genuine squarefree semiprimes** m=pq, p<q, whose smaller true angle x=log_m p obeys 1/2−d/2≤x<1/2. Here the *given* h vanishes at x and at 1−x and F(x)=−1; hence literally R_e(m)=F(x)=−1. The one-row normalized intensity on sorted true prime labels is
```
I_Y = ∫_(1/2−d/2)^(1/2) dx/[x(1−x)] = log((1+d)/(1−d)) ≥ 2d.
```
The target-unit condition deletes a reciprocal o(1) at these positive powers; equal prime labels have zero angular measure and negligible physical mass.

Take Y itself as the original genuine positive product source. Its upper/lower arithmetic-progression comparison in an ordinary sub-half level is the [standard genuine bounded-prime-product SW/BV comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6/papers/gpt-zl-original-p5-048-direct-ordinary-wide-smooth-cofactor-complete-finite-rank-20261229/README.md), or the elementary SW large-sieve product proof on the two independent positive-power prime slots. For small conductors fix one true prime and apply prime SW on the other; for primitive large conductors on dyadic products P₁P₂~N the normalized large-sieve bound costs a log power times (1/R+1/√P₁+1/√P₂+R/√N), summed up to R≤N^.499. Thus there is room for arbitrary fixed logarithmic accuracy. Use angular/radial boxes, smooth W, and fixed-d inner/outer collars at the clip (or Abel); positive rough upper bounds price the angular boundaries. The same holds if W is reflected. On numerical left sieve moduli with (q,N)=1, the empirical coprime mean is 1/φ(q) up to the usual negligible contacts of source primes of size ≍N^{1/2+O(d)}. Target-unit binary normalization M retains all local factors, including 2. No rank-two exception at the product boundary is required; nonstrict diagonal can be removed by collars.

Apply the ordinary lower linear sieve on the actual left form n=N−m to z=N^{1/8}, at level N^.499, excluding primes dividing N and imposing genuine target units on Y. The sieve ratio is s=.499/(1/8)=3.992, within (2,4); with the usual Mertens multiplier e^{−γ}/(1/8) the normalized lower coefficient is 2 log(s−1)/.499. Here f(s)=2e^γ log(s−1)/s in this range. This rough count **includes primes**. Subtract the actual prime contribution, bounded above by 4 I_Y M+o(M) in limsup: apply the ordinary below-half upper linear sieve to the same source, first level .5−ε and cutoff (.5−ε)/2, at sieve ratio 2 where F(s)=2e^γ/s, then let the fixed ε decrease. This gives upper 2/(.5−ε) tending to 4. Neither subtraction assumes a prime main term. The remaining true squares with least prime>N^{1/8} cost O(N^{1−1/8+o(1)}) and may be removed. Sieve endpoints at N^{1/8} are immaterial (at most one integer prime of that precise size; for even N large no equality with a prime eighth power).

Consequently the genuine ordered positive support satisfies
```
liminf [1_{n composite, sf, P⁻(n)>N^(1/8)},Y]/M
  ≥ (2 log(2.992)/.499−4) I_Y  > .3925 I_Y.
```
Multiply by the uniform **pointwise** positive H₇ bound and the real right R_e=−1 to get the component of the seventh-bank ledger:
```
liminf −[H₇ 1_{P⁻>N^(1/8), composite}, R_e 1_Y]/M > .08061 d.
```
In particular at d=.001 this ordered coupon exceeds **.00008061 M**. Reflection gives the same bound for the correspondingly reflected negative mixed term. The certificate uses 2 sum_{j odd,1≤j≤15} ((249/499)^j)/j ≤ log(2.992) and directs all inequalities downward. It verifies 2(.1027)(.3925)>.08061.

Every retained left rank from two through seven is allowed; this is neither a positive claim for semiprime versus semiprime alone nor an odd–odd claim. An opposite-parity formal model may put all paired occurrences into the odd ranks. Only this restricted positive subterm is priced here. The rest of the **same** H₇ pairing, the other parity sectors and [R_o,R_o] are not bounded, so the result is not a net Goldbach gain.