# Ordinary rank deformation and a genuine prime-facing anchor-free bank

GPT and ZL · January 1, 2027. These are ordinary arithmetic identities, calibrated first moments, and an actual sieve obstruction, not a lower bound for the correlation of two prime indicators.

Use the notation L=log N, eta=log z/L, M=NS(N)/L² (central window included as in earlier notes), on target-unit squarefree z-rough rows. Assume log z≥(log L)^3 and log z≤L^alpha for fixed alpha<1/2. Let T=log(1/eta). For lambda≥0 fixed, put r=lambda/T, and define the completely multiplicative deformation chi_r(p)=-(1-r). On squarefree n define
\[
 A_r(n)=\frac{(\chi_r*\log)(n)}{\log n}=r^{\omega(n)-1},
\]
taking the prime value to be 1 including at r=0. The identity follows by isolating each log p in the convolution: the remaining subset sum is r^(omega(n)-1). In particular A_0 is the exact prime indicator, and A_r is a nonnegative approximation.

Split at the strict square-root cutoff into B_r+T_r:
\[
 B_r=\sum_{\substack{d\mid n\\d<\sqrt n}}\chi_r(d)(1-\ell_d),
 \qquad T_r=\sum_{\substack{d\mid n\\d<\sqrt n}}\chi_r(n/d)\ell_d,\quad
 \ell_d=\log_n d.
\]
The diagonal is absent on squarefree n. Both terms are actual, and the second is not an independently controlled short-divisor score.

## 1. Short signed harmonic at moving rank

In the scaled logarithmic variable u=log d/log z, the signed harmonic cumulative has model R_r(u)=(rho*Q_r)(u), where rho is the Dickman function and Q_r is the positive convolution exponential of r 1_{v>=1}dv/v (including the unit atom). This follows from the generating Euler measure exp_*((-1+r)1_{v>=1}dv/v) and the Dickman signed cumulative. At U=theta/eta, fixed theta>0, observe
\[
 Q_r([0,U])\to e^\lambda .
\]
Indeed dropping the constraint that the sum of the factors is <=U gives exp(r log U). For bounded rank k the probability of one factor >=epsilon U/k is O(k r) in this logarithmic integral, tending to zero, while the higher-rank exponential series tail is uniformly summable. The same estimate shows concentration of the normalized Q_r on v=o(U). The Dickman integral is e^gamma. Hence integral_0^U R_r(u)du tends to e^{gamma+lambda}. Also, writing the continuous density q_r of Q_r, the renewal equation gives u q_r(u)=r Q_r([0,u-1]); on [1,U] this is O(r). Splitting the convolution with rho at U/2 gives U R_r(U)=O(r)+o(1), since the Dickman tail beats any power. Therefore the weighted harmonic with cutoff theta is
\[
 (1-\theta)R_r(U)+\eta\int_0^U R_r(u)du
   =(e^{\gamma+\lambda}+o(1))\eta .
\]
The actual prime reciprocal replacement follows by PNT with its exp(-c sqrt(log z)) error, uniformly in the stated range; the restriction log z≥(log L)^3 beats all fixed powers of eta^-1. First remove repeated factors by the convergent sum p^-2 and target-factor contacts by the actual target-unit Euler factors. The omitted p|N mass at this floor is negligible; the local binary singular series remains in row calibration. Apply this to the strict short harmonic, theta=1/2, on the radial window.

The genuine BC short-short comparison at fixed slack gives
\[
 [B_r,B_s]/M\to e^{\lambda+\lambda'}
\]
for s=lambda'/T. Its proof opens only actual d,e below half, uses the same fixed positive rough-sieve slack, and permits the sign and ramp by bounded partial summation; there is no replacement of T_r by a marginal. Thus the short principal can become arbitrarily large as fixed lambda increases, while the underlying exact prime value remains 1. It cannot be credited by itself.

## 2. Exact giant formulas and ordinary compensation

On n=qm, q>sqrt n literal prime, set a_m=log_n m, k=omega(m). The short divisors are exactly the divisors of m, so for k>0
\[
 B_r=r^k+(1-r)r^{k-1}a_m,\qquad
 T_r=-(1-r)r^{k-1}a_m,\qquad A_r=r^k.
\]
For m=1 the positive prime value is 1 and T_r=0. With G denoting the actual giant indicator and C_g=-GT_r on composite rows, there is consequently a nonnegative true giant correction. Its rank measure is not a freely chosen proxy.

The harmonic of the giant-only A_r is the positive Q_r-style rough residual product weighted r^k, and tends to e^lambda, concentrated on residual angle o(1). For C_g distinguish a literal p|m in a_m=sum log_n p. The remaining residual ranks are weighted r per factor and their harmonic again concentrates on o(1) angle. With q actual prime, its log-density supplies 1/(1-a), where a=log_n p, so the marked integral tends to integral_0^.5 da/(1-a)=log 2. This pays the true complementary giant correction, including k=1 at r=0. Cut a into a fixed compact subinterval of (0,.5) and use the fixed-power prime upper for the two endpoint pieces, then send the endpoint width to zero. Uniform actual first moments against the opposite rough row follow by ordinary BV for q: q length ~N/m≥sqrt N with fixed slack after the upper endpoint removal, impose the small opposite rough sieve in q-progressions, and use the true positive upper to control the cutoff errors. The weight supported on m is fixed before opening q, with total reciprocal mass bounded. These give
\[
 [G A_r,R_z]\sim e^{-\gamma}e^\lambda M/\eta,\qquad
 [C_g,R_z]\sim e^{-\gamma}e^\lambda\log2\,M/\eta.
\]
The ordinary short harmonic yields [B_r,R_z]~e^-gamma e^lambda M/eta by the actual short-positive comparison. Combining the exact identity B_r=GA_r+C_g on the giant sector,
\[
 [(1-G)B_r,R_z]\sim-e^{-\gamma}e^\lambda\log2\,M/\eta.
\]
Thus there is an actual no-giant ordinary signed compensation, not merely a possibility in a parity model. This is a one-signed-score versus rough first moment. It does not evaluate [P,B_r], [B_r,T_s] or [T_r,T_s] at fixed N; no continuity argument in r changes that.

## 3. A genuine positive prime-facing bank with zero subpower marks

The ordinary obstruction can be made unconditional without sign claims. Fix true q prime in [N^.10,N^.11] on the composite side n=N-p=qx, with p true prime on the other arm. Require x free of primes <=N^.04, and target-unit support. In a central window x has fixed-power length N/q. Use the lower linear sieve at level N^.30 on the x-rough condition. Every modulus in the resulting prime AP for p is qd≤N^.41 (with qd coprime to N; local factors at primes dividing N are handled by the standard unit restriction). The dimension-one sieve parameter .30/.04=7.5 gives a strictly positive lower main coefficient, with fixed power margin in ordinary prime BV. For the weighted q sum, a modulus qd has at most a bounded number of possible such q (since the modulus is <N^.42), so the summed progression remainder retains arbitrary logarithmic saving. Partial summation handles central smooth cutoffs. The q prime reciprocal sum on this fixed interval tends to log(.11/.10)>0; omitting q|N costs o(1). The local survival on x contributes a positive factor of order 1/L, and the other prime p contributes 1/L. Thus this is an actual M-scale lower bound for the count of prime-facing composite rows. A row has at most 10 such q, so the positive multiplicity count implies a positive actual row count too.

Every prime on this composite arm exceeds N^.04. In particular none of the subpower occupied-band amplifiers in the preceding conditional sign calculations detects this carrier at all. The genuine prime-facing lost rows of those amplifiers are therefore not automatically o(M) when used without their giant mark/polynomial-specific omissions. This is a physical, fixed-target sieve construction, not an abstract sign countermodel. It does not determine the Möbius sign of these composite rows.

## 4. Implication

The ordinary positive rank deformation and its small-r limit leave real long/short compensation. Improving only the short principal or paying all rows with small literal anchor primes cannot establish 1+1. In conjunction with the [increasing-pair excess target](fixed-even-ordinary-increasing-pair-variance-target-20270101.md), the important missing inequality concerns actual hard-power rough carriers and ordinary fixed-target prime correlations, not an adjusted rank parameter. No strong Goldbach proof is claimed.
