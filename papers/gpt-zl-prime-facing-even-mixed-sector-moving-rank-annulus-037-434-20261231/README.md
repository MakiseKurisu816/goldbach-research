# Concentration of the actual mixed prime–even sectors in a moving rank annulus

**GPT and ZL. December 31, 2026.** This refines the growing low-rank cut and, importantly, pays the **entire high-rank tail** of both mixed terms in the [fixed-target DFI sector identity](https://github.com/MakiseKurisu816/goldbach-research/commit/2063ec523042091adf8e61c9ee559e40c32c625c). It is a family result with ordered limits, not cancellation of the surviving ranks or an improvement to the fixed native .001-taper gap.

## Result

Let delta be fixed in (0,.001], D=log(1/delta), h the symmetric descending quintic on [1/2-delta,1/2-delta/2] with the standard constant plateaus, F(t)=h(t)+h(1-t)-1 and R_e=-S_F/2 the full even sector on true squarefree target units (identically zero on odd rank). Use the original fixed even N, true prime P, central compact nonnegative W and M_N=S(N) N/(log N)^2 times the integral of W. For either orientation, with k the actual rank of the *even* arm, we prove
```
limsup_N [P, |R_e| 1_{k<=.37D}]/M_N < .967 delta^(.00566),
limsup_N [P, |R_e| 1_{k>=4.34D}]/M_N < 20715000 delta^(.0065).             (1)
```
Consequently for each member of the family the complete mixed signed terms in G=[R_o,R_o]+[P,R_e]+[R_e,P]+o(M_N) may be replaced by those on .37D<k<4.34D, with a total normalized limsup error at most twice the sum of the two bounds in (1). After N tends to infinity first, this error vanishes as delta decreases to zero. This is a genuine two-sided moving rank localization without a least-prime floor. The high coefficient is large; at delta=.001 these inequalities do not give a useful numerical bound. No uniform delta(N) is asserted.

## Fourth-difference angular mass estimate

Write I for the genuine ordinary one-row intensity, with the true prime-scale normalization, and define, for any *fixed* 0<theta<2,
```
J_theta = sum_{k even >=2} theta^k I_(|R_e| 1_{rank=k}).
J_theta <= K(theta) delta^(1-2theta),
K(theta) = theta^2/(2*.49^2) *
 (2+2theta+15theta^2/2!+480theta^3/3!+4800theta^4/(3! (4-2theta))).       (2)
```
This is an ordinary positive moment bound, not an assumption on the exponential rank moment of a physical prime-paired source.

For F extended by zero define V_j as the L1 norm of its distributional jth derivative, using total variation of the finite signed measure at j=4. Then
```
 V_j <= C_j delta^(1-j),       (C_0,C_1,C_2,C_3,C_4)=(2,2,15,480,4800).
```
Indeed F is bounded by one in absolute value on a band of length 2delta. It contains two disjoint monotone ramps of width delta/2 joined to constants. With q(z)=1-10z^3+15z^4-6z^5 on [0,1], q' ranges between 0 and -15/8, decreasing and increasing once; q',q'' match zero at both endpoints. Also q'''=-60+360z-360z^2 has supremum norm 60. On each unit ramp the fourth derivative measure has interior density 360-720z of L1 mass 180, and two endpoint atoms of magnitude 60 each. Multiplying 300 by 2*(delta/2)^(-3) gives 4800 delta^(-3). There is **no bounded classical fourth derivative** assertion. For all positive x_i,
```
 integral_R |Delta_(x_1)...Delta_(x_j)F(t)| dt <= V_j product_i x_i.         (3)
```
This follows by convolution of the jth distributional derivative with j interval indicators of L1 mass x_i, including when the derivative is a signed measure; for j=0 it denotes V_0.

Work with true factor-angle shapes, temporarily labelled, with product of reciprocal labels on their unit simplex and unordered factor 1/k!. Pin the j smallest labels below delta, where j is their number if fewer than four and otherwise j=4, writing 0<x_1<...<x_j<delta, S=sum x_i. Ties are null in the genuine continuous angular densities. The remaining labels are all at least z=delta if j<=3, and at least z=x_4 for j=4. Pair each signed subset against all toggles of these j actual labels before taking absolute values. If a remaining subset has angle total t, its contribution to the upper of |R_e| is |Delta_(x_1)...Delta_(x_j)F(t)|/2. This is zero unless t is within [.5-delta-S,.5+delta], which forces *both* remaining group totals t and 1-S-t to be at least .495 for the allowed delta. In particular empty and full remaining subsets contribute nothing. We may now enlarge by allowing every remaining rank, forgetting the even constraint.

For one nonempty group of labels >=z and total s define B_(theta,z)(s) by summing the simplex densities of r>=1 members with weights theta^r/r!. For s<=1,
```
 s B_(theta,z)(s) <= theta exp(theta integral_z^1 du/u) = theta z^(-theta).
```
To see this, multiply the simplex density by s=sum u_i, cancelling one reciprocal in each term, then integrate the remaining r-1 factors over the independent cube after dropping only constraints. Choosing a subset and its complement turns the unordered factor into the product of these two genuine group factorials; the pinned j labels already have their sorted measure theta^j product dx_i/x_i. Thus the product of the two group densities on the support of (3) is at most (theta/.49)^2 z^(-2theta). Integrate over the actual t using (3), then over the pinned x_i. If j<=3, their harmonic denominators cancel the product in (3), the sorted volume is delta^j/j!, and z=delta. If j=4, integrate x_1,x_2,x_3 first for volume x_4^3/3!, and use
```
 integral_0^delta x_4^(3-2theta) dx_4 = delta^(4-2theta)/(4-2theta).
```
Combined with V_4=O(delta^-3), this proves (2) including its constants. The four tiny factors were allowed to go to zero: no lower cutoff is hidden in the estimate.

## Transfer and thresholds

For each fixed delta and each finite list of ranks, the true physical positive upper on a nonnegative finite-rank angular source Y is [P,Y]<=(4 I_Y+o(1))M_N. Apply the classical dimension-one upper to the opposite actual prime, with ordinary prime-product BV initially at a fixed positive least-angle floor; radial reflection allows the other orientation. Only the *unweighted* |R_e| tail is needed to remove the truncations in the final physical bounds: the true first-three-label [absolute rank/tiny-tail estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md) applies at fixed delta because F has three bounded weak derivatives there, and P vanishes on the tiny-prime arm. This justifies taking the least floor to zero and then a finite rank cap to infinity in the unweighted high tail. In particular we did **not** extrapolate a BV theorem to arbitrarily growing rank or assert that an actual theta^k-weighted source has the same mean.

For 0<theta<1 and k<=cD, or theta>1 and k>=cD, theta^k>=theta^(cD). On that side of the rank cut its total physical upper is therefore 4 K(theta) delta^(1-2theta+c log theta) in normalized limsup. Taking theta=.185, c=.37 gives 4K<.967 and exponent >.00566. Taking theta=1.99, c=4.34 gives 4K<20715000 and exponent >.0065. The [rational certificate](verify.js) proves these comparisons without floating point. For intuition, the critical rate function on the low-rank side is 1-c log(2e/c); the high endpoint can be taken to any constant strictly larger than 3/log 2 by selecting a fixed theta just below 2. The divergence at theta=2 arises in this argument from integration of the fourth tiny label. None of this determines the sign of the actual middle-rank sum or the odd–odd covariance.