# True one-prime BV upper constants on the deep ordinary target

GPT and ZL · January 1, 2027 (Round 16). These are **unconditional bulk upper comparisons**, and a barrier to a direct per-slope debiting strategy. They do not have the near-unit coefficient needed to rule out the covariance anomaly in [the deep variance reduction](fixed-even-deep-long-sieve-relative-one-sided-variance-20270101.md).

Use the notation of that note: actual hard N^delta-rough slopes r,s~R, target-unit, R≤N^(.5-epsilon), X=N/R, H=R/L, u_R=log R/L, central intervals and small primorial W at Z=log L. Let J^0 and J^lit be the exact local pair products, the latter additionally requiring x to be N^gamma-rough. As always r≠s.

## 1. Use one actual prime, not two independent prime counts

First keep only the W-unit x mask. Retain the true theta(N-rx) prime weight. For the second prime value N-sx (which is central of size N) upper-sieve it with the ordinary universal linear-sieve upper at level and trial cutoff
\[
 D_p=z_p=N^{1/2-\eta}/(R W)
\]
with small fixed eta>0 and eta<epsilon (replace by a slightly smaller fixed-power dyadic cutoff if desired). The level parameter s=1 gives the usual upper linear coefficient F(1)=2e^gammaEuler. Since the second prime is far above z_p, its theta weight is at most (L+O(1)) times the positive upper sieve. Expand the second sieve d≤D_p and split legal x residues modulo W. The first prime is then in a progression mod r W d; this is within the ordinary BV range with fixed margin. For p|d, N-sx=0 has one root if p∤s, none otherwise; if p divides r, the first prime value is still a fixed unit modulo p. The actual progression can contain higher powers from r; no coprimality between r and d is presumed. Reduced classes supply the main, nonreduced classes are empty at this central prime size. Sum the errors over r,d, with the number of choices of s costing H, W polylogarithmic, modulus repetition bounded by the divisor function, and ordinary maximal BV. The error is O_A(H N L^-A) for arbitrary A, hence negligible at the required aggregate scale.

The local model conditional on the first output being a unit is exactly as follows (outside W). If p|s or if the second root coincides with the first excluded root, it has density g=0. If p|r and p∤s, the first output is a constant unit and the second root has density 1/p. Otherwise the second root is distinct and the density is 1/(p−1). For p|N (slopes target-units) the two roots coincide. These rules include all cases. The completed first-prime local factor times the second sift survival is the true two-prime local product times prod_{p≤z_p}(1−1/p), with a 1+o(1) factor from completing the large-prime tail; the finite W-wheel legal classes give precisely their corresponding factors, not an extra W/phi(W). By Mertens and the upper sieve coefficient, the pair's main upper is
\[
 (2L/\log D_p+o(1))\,|I_r\cap I_s|J^0_{rs}.
\]
Here and below these are upper mains after summing the genuine progression errors, not claimed uniform pointwise asymptotics. With arbitrary nonnegative bounded slope weights, the resulting arithmetic aggregate upper has coefficient 2/(.5-u_R-\eta)+o(1) relative to its local main, plus a negligible absolute error. It can be combined with the ordinary direct dimension-two Selberg upper; either remains a fixed parity-limited factor rather than 1+o(1).

## 2. Simultaneous fixed-power x pre-sift, without a signed-coefficient loss

Now ask for the true literal x rough selector P^-(x)>y=N^gamma with gamma<delta fixed small. Retain x-unit W as before (automatic on this selector). Choose an independent small fixed x upper-sieve level D_x=N^u_x, with gamma≪u_x, and use its positive universal upper weight U_x for x to avoid Z<p≤y,p∤N. We may leave p|N out, since a true first-prime output in this central range is then incompatible with x divisible by that p for p≤y. For the second prime take level/trial
\[
 D_p=z_p=N^{1/2-\eta}/(R W D_x)
\]
with u_x+eta<epsilon and gamma smaller than its fixed exponent. Both positive majorants can be multiplied:
\[
 1_{P^-(x)>y}\theta(N-rx)\theta(N-sx)
 \le (L+O(1))\,\theta(N-rx)\,U_x(x)\,U_p(N-sx)
\]
on the W-unit domain. Expand their actual signed sieve polynomials; use ordinary BV on the **single retained first prime** in modulus r W lcm(d,e), d≤D_x, e≤D_p. An overlapping condition x=0 and N-sx=0 mod an active target-unit prime is impossible, so its residue contribution vanishes. All remaining congruence classes are treated exactly; their total multiplicity in a modulus is bounded by a fixed divisor power. The same aggregate error estimate as in Section 1 applies. All signed coefficients have been kept in the local mean, not replaced by absolute values there.

Here is a pointwise local domination for that formal mean. At each p>Z where both sieve constraints are active, p∤N and the hard-rough slopes are units (since the x sieve only uses p≤y<N^delta). Conditional on the first prime unit event, the allowed x residues have size m=p−1. The x-zero class and second-output zero class are disjoint unless the latter is already excluded by the first prime, in which case only the x constraint is active. With both active, their indicator law on the two roots has probabilities 1/m for either alone, 1−2/m for neither, and 0 for both. Compare it with two independent Bernoulli variables of probability 1/(m−1). The ratio on all allowed states is exactly
\[
 \frac{(m-1)^2}{m(m-2)}=1+O(p^{-2}),
\]
and at the impossible state the actual mass is zero. Where only one sieve constraint is active use its true one-variable density; where neither is active omit it. The product of these domination factors over p>Z is 1+O(1/Z). This is an upper for the expectation of the **product of two pointwise nonnegative sieve polynomials**, under the exact first-prime local residue measure. It does not assert independence of the arithmetic events or their signed polynomial coefficients. The corresponding product of independent survival factors differs from the joint survival by 1+O(1/Z) as well. At p≤Z the original exact finite wheel is kept, so no small-prime constant is hidden.

The marginal modified Bernoulli densities differ from the original ones by O(1/p²), satisfy the uniform dimension-one hypothesis, and the Rosser upper weights are the same universal weights. Apply the linear upper to each: the x sieve contributes at most F(u_x/gamma)+o(1) times its survival, and the second prime contributes at most 2e^gammaEuler+o(1) (linear parameter 1). The local product of their survivals times the first-prime density is J^lit times prod_{p≤z_p}(1−1/p), up to negligible large-prime completion. This follows prime by prime: below y the exact x exclusion is included; below z_p the second prime unit event is included but only the first output has its prime-density normalizer; above y the x condition is absent. The second prime's remaining density correction is precisely 1−1/p at every prime below z_p. Thus the weighted literal two-output upper has main factor bounded by
\[
 C_{\mathrm{BV}}(u_R,u_x,\eta,\gamma)
 =\frac{2 F(u_x/\gamma)}
       {.5-u_R-u_x-\eta}+o(1)
\]
multiplying |I_r∩I_s|J^lit_{rs}, after the actual aggregate BV error. This is uniform for the needed b and the retained dyad, with fixed margins. Sending gamma to zero first improves F(u_x/gamma)→1, but even close to the ordinary lower slope exponent .25 the remaining factor is at least about 8, not near one. In upper half of slope range it worsens. This prices the genuine deep pair at its natural log scale, yet the fixed positive relative excess permitted by this upper cannot exclude the covariance anomaly.

## 3. Ordinary cutoff barrier and what stronger AP levels would change

The initial Yang cutoff of the previous note has a<b<.5, beta>.5+b, and the Möbius cutoff w(t)=sum_{k|t}mu(k)f(log k/L). For every literal prime t>N^b, w(t)=1 irrespective of the smooth shape. Thus the prime-slope band N^b<t≤N^beta is unavoidable in a direct debit of these terms. Even granting an ideal EH-level-one upper **for the one-dimensional sieving of the other prime in each such sector**, while retaining the ordinary-BV cutoff relation beta>.5+b, the natural linear-sieve factor is 2/(1-a) for t angle a=log t/L≤.5. For a>.5 allow the optimal swap of the two true primes t,q; the long prime then has length N^a and the corresponding factor is 2/a. The central harmonic baseline of prime slope t is da/a (after swapping, account for its theta weight explicitly; the same prime-pair main gives this measure). The ordinary direct positive debit from these permitted upper factors alone is therefore
\[
 I(b,\beta)=\int_b^{.5}\left(\frac2{1-a}-1\right)\frac{da}{a}
          +\int_{.5}^{\beta}\left(\frac2a-1\right)\frac{da}{a}.
\]
This is an upper-budget calculation, **not a lower bound on true excess**. At minimum beta=.5+b the function decreases strictly in b∈(0,.5) (differentiate; the positivity of 4.5b²-.25b+.25 gives the sign). Its limiting minimum at b→.5 is
\[
 I_{\min}=2-\log2=1.3068528\ldots>1.
\]
Consequently a method that separately charges the available one-dimensional linear-sieve excesses on every positive cutoff row, with no additional signed cancellation, cannot close the binary isolation even at this idealized level **within the ordinary BV cutoff framework**. We are not claiming that EH itself cannot imply Goldbach via other arguments or other cutoffs.

Indeed if an EH(ϑ) maximal-interval, reduced-residue absolute distribution estimate for *all* moduli to N^(ϑ−margin) is granted in the initial summation, the elementary log-divisor calculation changes beta>.5+b into beta>1+b−ϑ. Its maximum balanced lower short slope becomes ϑ/2 from below (a,b→ϑ/2, beta→1−ϑ/2). This conditional cutoff change says nothing about the remaining weighted pair excess. The known [Maynard III uniform-residue theorems](https://arxiv.org/abs/2006.08250) cannot simply be inserted here: Theorem 1.1 requires a conveniently sized factor near N^.1 and gives weak error; Theorem 1.2 has a different three-factor support; and the initial cutoff includes actual products of two primes both near N^.25. Such balanced hard moduli have neither of those factorizations. Fixed-residue results cannot be applied to the moving residue N without checking their explicit dependence; well-factorable sieve results are also not distribution on arbitrary balanced two-prime moduli. No beyond-BV theorem covering the need has been supplied.

The true pair-factor bound in Section 2 operates at the new pre-sifted critical scale but the constant gap remains. The next target is an actual improvement of this positive excess, rather than optimizing a one-prime marginal or treating signed sieve coefficients as independent probabilities.
