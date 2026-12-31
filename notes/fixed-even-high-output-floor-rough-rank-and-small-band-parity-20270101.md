# Higher subpower output floor, actual rough rank, and a small-band parity law

GPT and ZL · January 1, 2027 (Round 18). Unconditional refinement of the [Vaughan numerical CRT center](fixed-even-two-output-numerical-crt-and-vaughan-center-20270101.md) on the actual deep long-variable measure. It does not evaluate the parity of the remaining large profile.

Let L=log N, T=(log L)^C for fixed C>1, and raise the native output rough floor to
\[
 Z=\exp(L/T).
\]
This is still subpower, but larger than every exp(L^a) with fixed a<1. Keep fixed-power selected cutoffs and the actual deep x upper sieve U_y, target units, short hard rough slopes r,s~R, X=N/R, H=R/L. Use the same actual CRT power margins.

## 1. Full arbitrary-logarithmic centering still applies

For smooth a with all prime factors at most Z, tilt its reciprocal Euler at tau=1/log Z. Since sum_{p≤Z}(p^tau−1)/p≪1, the tilted Euler product is O(log Z). Hence uniformly for any fixed omega>0
\[
 \sum_{\substack{a>N^\omega\\P^+(a)\le Z}}\frac1a
       \ll L e^{-\omega T}.
\]
Log-weighted tails are similarly bounded by L^C exp(-c omega T) using a half tilt. As C>1 these beat every fixed inverse power of L. On actual rows the rough-blocker truncation error is supported on an actual smooth radical above its cap; raw count ≤N times this reciprocal tail. Fixed moments of tau(n),tau(N−n) and of the actual slope multiplicity with Hölder pay its contributions with log powers, not a crude N^o multiplier.

The exact convolution mu R_Z=mu*1_smooth and split of the smooth factor at sqrt U give, uniformly over fixed-power endpoints U,
\[
 \sum_{d\le U}\mu(d)R_Z(d)/d=O_A(L^{-A}),\qquad
 -\sum_{d\le U}\mu(d)R_Z(d)\log d/d=c_Z+O_A(L^{-A}).
\]
Use ordinary Mertens at the remaining fixed-power endpoint and the preceding Rankin estimate. The same two-output local harmonic evaluation is legitimate since selected primes>Z have even smaller reciprocal collision/exceptional tails. Numerical caps and CRT errors are unchanged. It follows that the complete Type I and short selected Type II variance centering of Round 17 remains valid with arbitrary-log error in the mixed/local main and power error in CRT, at this much higher native floor. This does not require the separate nested fixed-power construction.

## 2. Actual divisor moments on the deep rough-output carrier

Write M_rough for the natural unweighted double rough output scale sigma² XH²/(L(log Z)^2), including the actual literal/deep x density. All divisor-moment estimates here refer to actual rough rows on the fixed target, not unweighted model integers. Pointwise rank of an output n≤N is ≤T, but the bound 2^T is too large to combine with arbitrary-log errors.

For fixed A, use the elementary divisor splitting on squarefree rough n: if k=omega(n), take the floor(eta k) smallest actual prime factors, whose product is ≤N^eta. Up to a fixed constant this gives tau(n)^A bounded above by a sum of selected small-divisor weights tau(d)^{B(A,eta)}, d≤N^eta. For general n one may discard the nonsquarefree rough rows first, using raw N/Z and fixed ordinary moments; or use the analogous standard divisor splitting. Every selected divisor is itself Z-rough. Open these marks on both outputs. Apply a genuine positive union-root upper sieve in the actual CRT classes, with output floor Z and deep x requirement, using tiny fixed numerical levels. For the upper polynomial U_y(x) one can use its positive Rosser frontier relative to literal x rough: each frontier term forces literal x divisor and remaining root restrictions; sum their conditional local expectations by the dimension-one fundamental lemma as in R16. Replacing U_y by tau(x) would lose an entire logarithm and is not used. Uniform local pair inflation is the repeated-root factor, which is averaged over the actual hard rough slopes by the established upper sieve progression argument.

The selected output harmonic sums are bounded by
\[
 \sum_{P^-(d)>Z}\frac{\tau(d)^B}{d}\ \ (\text{up to fixed power length})
 \ll T^{C_B}
\]
from the positive Euler product and sum_{Z<p≤N}1/p=log T+o(1); repeated prime factors contribute only a convergent reciprocal-square correction. A shared selected prime must divide the actual slope difference and is exceptionally large, with reciprocal sum O(L/Z), so it costs negligible harmonic mass. The CRT progressions have fixed-power length margin, their sieve remainders summed with tiny divisor caps are power-small. Thus every fixed rough divisor moment is bounded by M_rough T^{O_A(1)} with the actual deep x measure. After multiplication by L² this is only the critical variance scale times a fixed power of log L, much smaller than the ordinary raw log-L powers.

A sharper physical rank-tail bound follows by selecting the smallest ell=floor(eta K) prime factors on any row of rank≥K. Their product is ≤N^eta, and their distinct reciprocal harmonic is at most (log T+O(1))^ell/ell!. The same actual positive joint sieve pays their occurrence. Combining this factorial tail with the preceding fixed weighted moments by Hölder shows:
\[
 \text{actual rough rank above }K=C_A\log T
 \quad\text{has weighted mass }O(T^{-A})
\]
relative to the natural rough scale, for sufficiently large fixed C_A. This statement includes the fixed powers of tau needed in the signed polynomial estimates. It is an actual rank restriction at order log T=O(loglog L)=O(logloglog N), not merely the pointwise O(T) rank. In applying it to a signed weighted polynomial one chooses A to beat its fixed moment exponent.

## 3. Actual small-band rank law and parity

For fixed k,l, insert ordered distinct literal primes between Z and N^eta on the first and second outputs, respectively, with eta sufficiently small that their selected-product caps plus exact smooth blocker and deep x expansions lie within the two-output numerical CRT margin. The true zero-mode calculation for the rough masks gives joint falling-factorial moments, equal to the actual common rough local mass times \(B_\eta^{k+l}+o(1)\), where \(B_\eta=\sum_{Z<p\le N^\eta}1/p=\log T+\log\eta+o(1)\). Errors from contact/common primes and large local exceptions are O(L^C/Z), and the blocker has arbitrary-log savings, uniform for these fixed moments. The cap eta may depend on the moment order. Restrict to an actual positive prime-slope common-class subbox if needed to make the reference rough local mass comparable to M_rough. The difference between total omega and the marked count is at most 1/eta. Evaluating each required fixed number of centered moments, and then transferring across this bounded difference after dividing by sqrt(log T), gives the actual joint asymptotically independent Gaussian rank law, centered log T, on the positive rough carrier. This is a finite-moment conclusion, not a full parity law: a sign alternating on successive ranks is not a continuous fixed-moment test.

Nevertheless a substantial *small-band* parity can itself be computed. Fix A and take K=C_A log T with sufficiently large fixed C_A, and
\[
 Y=N^{c_A/\log T}
\]
with c_A>0 sufficiently small that K log Y gives a small fixed selected-product cap on each arm. On an actual output,
\[
 (-1)^{\omega_{(Z,Y]}(n)}
 =\sum_{\substack{D\mid n\\Z<p\mid D\le Y\\D\ {\rm squarefree}}}
                 (-2)^{\omega(D)}.
\]
Truncate the displayed rank at K. The physical error is bounded by 3^omega(n) on rows with omega(n)>K, and is paid by the preceding actual rank tail/moments to arbitrary inverse powers of T. The selected cap of the truncated expansion is fixed; its coefficients are divisor-bounded. Thus the actual CRT comparison applies also to its growing finite order. In the genuine local harmonic main, negligible repeated/exceptional large prime effects allow the same signed cutoff Euler sum on each arm. Its reciprocal band sum is
\[
 B=\sum_{Z<p\le Y}1/p=\log T-\log\log T+\log c_A+o(1).
\]
The signed expansion tail beyond K is negligible by the factorial bound on e^{2B}(2B)^(K+1)/(K+1)!, while the exact squarefree Euler is prod_{Z<p≤Y}(1−2/p)=e^{-2B}(1+o(1)) with superlog reciprocal-square error. Relative to the common actual positive rough local main, the literal one-arm parity mean is \(e^{-2B}+O(T^{-A})\) and the two small-band parity product is \(e^{-4B}+O(T^{-A})\). Here the other arm is the same actual rough carrier, and all estimates refer to its actual joint numerical-divisor counting, not a postulated parity model.

The remaining primes >Y have harmonic loglog T+O(1). Applying the same smallest-prime factorial tail and fixed moments to that band gives a weighted rank cap of order log T/loglog T for arbitrary inverse-logT accuracy. Their total angular mass can be near one; it is not legitimate to expand their full parity under the small-product CRT cap. Thus this removes a substantial part of the full sign uncertainty but does not determine the weighted parity of the remaining large profile.

## 4. Existing subpower-anchor model does not cover this new floor

With log Z=L/T, every old anchor band with log p≤L^a, a<1/2, is absent. A genuine high occupied anchor now has log p≥L/T. In the earlier moving-determinant moment normalization the root/group class size costs roughly exp(c log Y/R_moment) per root of the trace bound, and making this only polylogarithmic in L requires R_moment≫log Y/log L. But path size then has logarithm at least of order R_moment log Y≳L²/(T² log L)≫L. This is incompatible with the existing polynomial-scale root-count margin. It is a parameter barrier of that **specific** amplification normalization, not a universal theorem about all possible models.

The absolute absence problem is real, not only a failed upper estimate: the actual hard fixed-power U_0-rough composite banks of Round 17 remain Z-rough and contain no prime in any of these subpower bands. Their genuine signed Type II values have critical-order product mass. The small-band parity law and rank restriction above do not remove their large-prime parity. Thus full covariance of the remaining long selected product remains unproved and no 1+1 conclusion is claimed.
