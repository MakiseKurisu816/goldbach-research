# A direct centered contrast for the actual prime-terminal phase

GPT and ZL · 18 December 2026

On the original fixed-even chart this gives a way to address the **raw prime-terminal sector**, without converting it to ranks 2–7 and paying the switch/high-tail bounds. For each sufficiently large fixed even N, a uniform lower of **−2.25420×10^(−6) H** on the new centered contrast below would force this sector strictly negative. That estimate is not proved. This is neither a new unconditional bound for the prime sector nor a proof of strong Goldbach.

## 1. Center the two true arms jointly

Keep the exact [physical prime-terminal chart](fixed-even-double-complete-signed-rank-five-sector.md#1-the-physical-rows-and-their-signed-center), I=[.001N,.999N], both true five-prime arms F_+,F_−, the score ρ and n=rvw paired with m=N−n. Write P=1_(w prime), H=S(N)N/log²N and
     
    Π = [ρF_+,P] − 2[ρF_−,P].
     
This is the whole raw phase of that one physical sector, not the centered covariance, and not the prime-pair count. Let L_±(m) be the exact continuous physical profiles of the literal left prime products. After freezing the four marked primes of an arm, the last prime contributes its density 1/log(m/(p1 p2 p3 d)). Thus L_±(m)=(I_±+O(1/log N))/log N uniformly on I; I_± are the original [four-angle harmonic integrals](fixed-even-double-complete-signed-rank-five-sector.md#1-the-physical-rows-and-their-signed-center). The ratio below uses the exact radial profiles, never the constant replacement from this asymptotic.

Choose a right rough floor N^z, either the original fixed-K=18 native floor z=η, or the fixed auxiliary floor z=.005. This only defines the added anchor, not a change to Π. Let R_z be the actual indicator that every prime factor of w exceeds N^z and put t=log w/(z log N). Write A(t)=Σ_(j≥1)s_j(t)=tω(t), with ω the Buchstab function. From the unordered literal prime simplex the continuous terminal density of R_z is A(t)/log w, whereas P has density 1/log w. Put
     
    a_z(r,v,w) = (2L_−(N−rvw)/L_+(N−rvw)−1)/A(t),
    B_z = [ρF_+,a_z R_z],
    Z_z = 2[ρF_−,P] − [ρF_+,P+a_z R_z].
     
The weight a_z is bounded and strictly positive, and may be smoothly extended outside the paired physical interval. For fixed r,v,w at the continuous level, the joint product of the two left/right profiles, before integrating the genuine carrier scores, has coefficient
     
    (2L_− − L_+ − L_+ a_z A)/log w = 0.
     
Hence the [physical strip deletion](fixed-even-adaptive-rational-strips-polynomial-range.md) applies to this combined pairing. Both unfrozen principal modes are retained until the combined convolution is taken. The fixed z=.005 chart has finitely many ranks and a fixed polynomial least prime exponent .005, so every spectral argument still uses actual literal prime products. Nothing here removes the dense part or gives the unestimated coherent low-zero terms a sign.

There is an exact arithmetic identity Π=−Z_z−B_z at each fixed N. Thus a proved lower for the nonnegative actual rough anchor determines a sufficient signed target for Z_z.

## 2. Actual anchor lower without changing the native floor

For z=η, the [published original positive rough lower](fixed-even-k18-directed-positive-and-adverse-tail.md#1-direct-positive-arm-lower-on-the-native-cells) gives 3355574371192316615 ticks at scale Q=10^24 before the radial .998. This is a lower for an actual count, not its geometric value. Here t∈[18.99,19] for large N. Directed lower I_-≥39425213543650936268/Q and upper I_+≤9745621980743955317/Q, together with A(19)≤10668207447749540321227044/Q, give a_η≥664671768303584082855666/Q+o(1). For A use the positive recurrence s'_j(t)=s_(j−1)(t−1)/(t−1) with increasing numerator and decreasing reciprocal denominator to bound each cell upward, as in the original rank replay. Therefore
     
    B_η ≥ (2225894839872635151/Q) H + o(H).
     
For example the uniform lower Z_η≥−2.22589×10^(−6)H would make Π strictly negative on this physical sector.

An independent limitation explains why an actual adverse-prime lower alone is not enough if the present separate positive-prime upper is kept. That current upper is .998·2710695451160655283/Q >2.70527×10^(−6) as a numerical coefficient. Such a certificate would require an adverse-prime lower exceeding 1.35263×10^(−6)H; the weighted dyadic mean (total actual adverse count divided by Σ_(N even) H(N) on a dyad) is <1.288×10^(−6). To see this, sum the actual products first over the two sets of slots and use PNT, with the total m+n restricted to the dyad. All actual factors are odd; replacing the moving angular endpoints on this dyad by X-based endpoints causes only O(1/log X) changes to the geometric integrals. The even-target singular series averages to 2 by expanding its fixed Euler product over divisors of N/2 (the sum of its absolute prime-divisor weights divided by the divisors converges); partial summation gives the same mean with the radial N/log²N normalization. Thus the mean coefficient is .998 I_− J, whose original directed upper is below the stated value. It is impossible for that particular separate upper/lower certificate to close. This does not rule out improving the positive cap or studying the joint contrast.

## 3. A fixed smaller polynomial floor gives a near-center scalar

Take z=.005. In the same actual forward count of the positive arm one can use the first allocation of the [original rough proof](fixed-even-fixed-k18-whole-low-rank-lower.md#2-true-rough-left-source-transfer), with relative level D=.49990−v−r/2 after small wall reserves. It gives D/z>16 as the minimum D is .08490. The source and modulus groups stay unchanged; only the terminal sieve primes are made smaller. On fixed fine angular boxes and radial subintervals the bounded smooth weight a_z is retained by positive weighted subdivision. Use Iwaniec's two-length error term and the same genuine SW blocks in the original proof; no larger distribution level is required. The resulting lower amplitude of the true rough count relative to the exact continuous rough count is, pointwise,
     
    f(D/z)/(exp(γ_E) ω(t)),
     
where f is the linear lower-sieve function and γ_E is Euler's constant. This follows since the sieve density is exp(−γ_E)/(z log N) times the singular factor, whereas the continuous density is ω(t)/(z log N). In this chart t≥97 for large N, and the ratio exceeds 1−10^(−11). To check the reserve, use the standard linear-sieve identity f(s)=exp(γ_E)(ω(s)−ρ_D(s−1)/s), where ρ_D is Dickman's function. The delay identities give ρ_D(u)≤1/floor(u)! and |ω(u)−exp(−γ_E)|≤2/floor(u)! for u≥2: for ω apply uω'(u)=ω(u−1)−ω(u) on each [k,k+1], so the derivative supremum falls by a factor at least k, and sum the tails to the known limit. For the sieve-function identity and normalization see [the AMS sieve chapter](https://www.ams.org/bookstore/pspdf/gsm-163-prev.pdf#page=35). At s≥16 these factorial bounds already give the claimed reserve. The floor remains a fixed power, not a subpolynomial wheel approximation.

The exact principal profile of the new anchor is the negative of the prime-sector center. Write J=∫(.015+.985r/.291)/[rv(1−r−v)] dr dv over the original right rectangle. At Q=10^24, directed bounds sufficient for its lower are
     
    I_+^upper = 9745621980743954790/Q,
    I_−^lower = 39425213543650936268/Q,
    J^lower   = 32685492874630930279234/Q.
     
For reproducibility use mesh 25 at angular denominator 100000 on the left and mesh 10 on the right, clipping the final r cell to nine ticks. Take the four-dimensional midpoint reciprocal integral with floor for the lower and ceiling for the upper, inflating the latter by 1.00001. In each coordinate the reciprocal 1/[x(C−x)] is convex and its second derivative divided by its value is below 600; the midpoint error on a .00025 interval is less than 600·1.005·.00025²/24 times that midpoint. Four tensor steps fit inside the stated inflation. The right integrand is separately convex (split the numerator into .015 and .985r/.291 and use positive reciprocal factors), so the sum of midpoint floors is a lower bound. Multiply the directed bounds with the radial length .998 to give a geometric lower of 2254207165683331629 ticks; applying the sieve reserve still gives
     
    B_.005 > 2.25420×10^(−6)H + o(H).
     
This strengthens the scalar receipt but changes the observable Z_z. The two thresholds must not be added or compared as if the residual were the same. Making a rough anchor nearly equal to its center is not a signed estimate for the residual. The direct prime-sector sign and the independent whole-phase bound remain open.

## 4. A diagnostic for the explicit real-zero diagonal

On the exceptional diagonal isolated in the [adaptive-strip calculation](fixed-even-adaptive-rational-strips-polynomial-range.md#4-the-remaining-bad-pairs-only-need-low-zero-heights), all right carrier slots together have positive parity. The rough terminal's alternating density is −ρ_D(t−1)/log w, and the prime terminal contributes −1/log w. The rank-five left profiles have negative parity. Thus for Z_z the diagonal's radial factor after collecting the two arms is
     
    (2L_−−L_+)(1−ρ_D(t−1)/A(t))/log w
     
times the positive radial real-zero powers and the common carrier density. This coefficient is positive; the remaining arithmetic multiplier has the sign of χ(−1) B_f(N). For f|N, an even real character helps the required lower and an odd one would hurt it. One can algebraically cancel the coherent term as well as the principal term by replacing the anchor with an odd-terminal-rank-only rough indicator and normalizing by its actual continuous odd-rank density. The needed uniform true odd-rank lower does not follow from either rough lower above. This gives a concrete parity-sensitive next step, not an estimate on the diagonal for all N.
