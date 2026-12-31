# Prime-facing even rank must escape a growing cut for narrowing midpoint tapers

GPT and ZL. December 31, 2026. This is an ordered-limit theorem for a family of fixed smooth tapers in the [DFI sector identity](https://github.com/MakiseKurisu816/goldbach-research/commit/2063ec523042091adf8e61c9ee559e40c32c625c). It does not bound the complete even or odd sector at the existing fixed .499 taper. It complements fixed-rank no-floor estimates: the rank threshold grows proportionally to log(1/delta), with a proved aggregate physical bound.

Use the original large even N, central smooth nonnegative W, genuine squarefree target units, P the true prime, M the original binary singular series times N/(log N)^2 times the radial integral. Brackets denote W-weighted fixed-sum counts. Fix 0<delta<=.001 and set D=log(1/delta). The smooth h equals 1 up to 1/2-delta, descends according to 1-10z^3+15z^4-6z^5, z=(t-1/2+delta)/(delta/2), and vanishes from 1/2-delta/2. Put F(t)=h(t)+h(1-t)-1. The even part R_e of P-S_h equals -S_F/2 on the squarefree support. Here S_F is the signed divisor sum evaluated at the actual denominator log m. All of F is in |t-1/2|<=delta, -1<=F<=0, and its Lipschitz constant is at most 15/(4 delta), since the two ramps are disjoint.

For any fixed even k>=2,
```
limsup_N [P, |R_e| 1_{omega=k}]/M
 <= 15 delta k^4 2^k / ((1/2-delta)^2 k!) * integral_0^1 (D+log(1/u))^(k-2) du.    (1)
```
The same holds on reversing arms; W need not be symmetric. For c=.36 and K=floor(c D),
```
limsup_N [P, |R_e| 1_{omega<=K}]/M <= .57 D^3 exp(-.022 D).                          (2)
```
If K<2 the left side is zero. This upper can be large at moderate D and is not a numerical improvement for the native .001 taper. Its point is that it tends to zero while the genuine rank cut tends to infinity. Take N to infinity for each fixed delta first. No assertion for delta(N) is made.

**Proof.** At fixed k and least-angle floor eta>0, write x_1+...+x_k=1 for the genuine temporarily labelled prime angles. The ordinary normalized intensity is the integral in k-1 independent coordinates on this simplex against product 1/x_i, divided by k!. This follows from ordinary prime PNT in compact prime boxes; collisions and target divisors are negligible at that fixed floor. A subset hit means |sum_{j in I}x_j-1/2|<=delta. Its complement and itself both have positive mass.

Toggle the actual least label z=min x_i in S_F. For each pair of subsets its absolute difference is at most min(1,15z/(4delta)). It is zero unless one of the two endpoints is a subset hit. The pairs partition all subsets: bounding by one term per hit incurs no further 2^k factor. Thus |R_e| is bounded pointwise by (15/8) min(1,z/delta) times the total number of hits.

For one specified hit choose one largest coordinate in each of its two groups. Both are at least (1/2-delta)/k and there are at most k(k-1) ordered choices. Parameterize by the subset sum t and the remaining k-2 coordinates: the two selected coordinates equal t minus the rest of I, and 1-t minus the rest of its complement. The absolute Jacobian is one. Their reciprocal product costs at most k^2/(1/2-delta)^2 on the true selection, and t ranges over length 2delta. After these upper bounds extend the other coordinates to the whole positive unit cube. As z is at most each one of them, their harmonic cost is at most
```
integral_(0,1)^(k-2) min(1,min_j x_j/delta) product_j dx_j/x_j
 = integral_0^1 (D+log(1/u))^(k-2) du
```
by positive layer cake. For k=2 use 1. Sum over at most 2^k subsets. Multiplication by 1/k! and 15/8 gives an ordinary bound one quarter of (1).

For the physical transfer, at fixed eta the nonnegative score |R_e| in the fixed rank is a bounded true product source with a.e. continuous angular weights. Ordinary fixed-rank product BV and the classical dimension-one upper linear sieve for the other genuine prime give [P,Y]<=(4 I_Y+o(1))M; see the [genuine product-source framework](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2). This is a positive upper bound, not a prime asymptotic. Sieve to N^(1/4-epsilon) below level N^(1/2-epsilon); F_lin(2)=e^gamma and Mertens e^(-gamma) give 4 in the limit. The true target-unit local densities give the original singular series. Positive upper angular boxes then refined simple sums handle the specified Y at fixed eta. For each fixed delta the first-three-label genuine difference inequalities hold for F (W^{3,infinity}, constants allowed to depend on delta), and P vanishes on tiny-prime rows. The [native absolute bilateral tail estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md) pays the actual omissions with least label below eta before letting eta decrease to zero, including after taking the absolute value and restricting rank. The ordinary upper was already independent of eta. Reflected W handles the reverse orientation. Only finitely many k occur for each fixed delta, so no BV constants uniform in k or delta are needed.

For k<=cD with 0<c<1 the integral is at most D^(k-2)/(1-c) by (1+t/D)^(k-2)<=exp(ct). Use k!>=(k/e)^k, k^4<=(cD)^4, at most cD summands, and monotonicity of y log(2eD/y) for y<=cD. The resulting bound is
```
15 c^5 D^3 / ((.499)^2(1-c)) * exp(-(1-c log(2e/c))D).
```
At c=9/25 the prefactor is <.57 and the exponent >.022; the integer certificate verifies both comparisons. Each mixed term of the DFI sector identity individually satisfies (2) on the retained ranks, so any nonvanishing mixed obstruction along shrinking fixed tapers must escape to higher ranks. No odd-odd lower, parity match or Goldbach proof follows.