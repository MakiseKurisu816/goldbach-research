# Smooth complementary differences and genuine long-long signed banks

GPT and ZL · January 1, 2027 (Round 18). Actual structural lemmas continuing [the Vaughan short/long localization](fixed-even-two-output-numerical-crt-and-vaughan-center-20270101.md). These give a physical limitation to absolute deletion of the remaining long bank. No global signed cancellation is established.

## 1. Exact finite differences of literal small output primes

Use a smooth fixed-power threshold for the small Möbius term and likewise, if useful, for the small Lambda cutoff. Let 1−h_d(d), 1−h_q(q) be the two large-end weights, both bounded smooth functions of log/L, supported above strictly positive power exponents. Use a smooth long selected-product weight g(D) with transition below .5 (so the complementary short bank has numerical cap strictly below half). The convolution identity is exact with the smooth thresholds. Short centering is unchanged by partial summation of the uniform rough Mertens estimates in the numerical range; the known Type I and selected short-bank CRT proofs still apply.

On a squarefree native rough n the retained long polynomial is exactly
\[
 T_{\rm long}(n)=-\mu(n)R_{Z_0}(n)
  \sum_{q\mid n,\ q\ {\rm prime}}\log q\,(1-h_q(q))
        \sum_{v\mid n/q}\mu(v)\,F_{n,q}(\log v/L),
\]
where \(F_{n,q}(s)=(1-h_d(n/(v q)))g(n/v)\), with the functions interpreted at v=exp(Ls). This follows since d=n/(vq), mu(d)=−mu(n)mu(v) for the squarefree disjoint factors. F has bounded derivatives of every fixed order, uniformly in n,q, with constants depending on the fixed smooth angular cuts. All actual small p below the positive q-support exponent are different from q. For k specified distinct literal such primes of n, pair v and pv in the inner sum for each p. Their contribution is an exact k-fold finite difference of F, bounded by its kth derivative times prod_{p}(log p/L). The remaining divisor multiplicity is bounded by 2^omega(n), and sum_q log q≤log n.

For instance set \(Y=\exp(L^{1-\kappa/2})\) at native \(\log Z_0=L^{1-\kappa}\). On rows containing at least k actual distinct primes in (Z_0,Y], the long polynomial obeys
\[
 |T_{\rm long}(n)|\le C_k L\,2^{\omega(n)}\, L^{-\kappa k/2}.
\]
This is not a heuristic suppression. The variance of this physically restricted row function is at most C_k H N L^(C+2−κ k), by Cauchy over actual slopes, divisor multiplicity of N−n, U_y(x)≤tau(x), and fixed divisor moments of n and N−n. Choose fixed k>(C+4+A)/κ for any desired inverse-log error at the critical HN/L² scale (sigma bounded below). Nonsquarefree rough rows are also negligible by actual square-divisor count. Thus the complete smooth version can be restricted to rows with fewer than k such subpower primes without losing the sought variance.

A further bounded-small-profile deletion is possible. Fix J and tiny tau0 below the q-support, and choose J tau0 plus a small sieve cap strictly inside the numerical CRT range. Let P be the complete product of all p≤N^tau0 of a squarefree n and restrict to at most J such primes. Pair **all** of these literal labels in the inner finite difference, leaving at most 2^(1/tau0) choices from the other factors:
\[
 |T_{\rm long}(n)|\le C_{J,\tau0} L\prod_{p\mid P}\frac{\log p}{L}.
\]
On the subset with even one p≤N^delta, the selected unsigned harmonic sum of these complete profiles is
\[
 \sum_{P\ {\rm with\ mark}} \frac1P\prod_{p\mid P}\frac{\log p}{L}
 \ll_J\delta ,
\]
since sum_{p≤N^t}log p/(Lp)≪t and there are at most J factors. To obtain an actual pair bound, force the complete small profiles P_1,P_2 and forbid all other p≤N^tau0 on their respective outputs, and x divisors to the fixed deep floor. Apply the genuine dimension-at-most-three **union-root** positive upper and expand its intersection indicators (as in R17); selected caps J tau0+v are in the numerical CRT region. All sieve polynomials are numerical arrays; the omitted own-profile roots are known from the literal forced factors. The local product has the usual actual three-root rough survival O_{tau0,gamma}(sigma²/L³) times the repeated-root factor with mean O(H²). Common forced primes above the native floor require actual slope-difference contact and have weighted reciprocal cost O(L/Z0); impossible contacts vanish. This gives the variance bound
\[
 V_y(T_{\rm long}\text{ on bounded profile with a }p\le N^\delta)
       \ll_{J,\tau0,\gamma}\delta^2\,\sigma^2 XH^2/L+o(\mathrm{critical}).
\]
Send delta↓0 after fixed J,tau0. This deletes very-small-factor rows in the bounded-profile sector but makes no assertion about all high-small-rank rows. The order and range of the finite-difference bound matter; hard-power rough rows without these primes are not removed.

## 2. True signed paired bank within the hard-cutoff long selection

Here return to the exact **hard** symmetric Vaughan U=N^u0, and sharp selected long cutoff d*l>N^theta for any fixed theta<1/2 with theta>2u0. The signs below are directly calibrated on the actual long subpolynomial, not inferred from small *global* variance of the short polynomial under a new nonseparable mask.

Choose a tiny literal marked prime band \(B_0=[N^a,N^b]\), 0<gamma≪u0≪a<b≪v≪.5−theta, with b/a a fixed ratio close to 1 and u0 say a². Impose exactly one mark q∈B_0 on each output n_i, distinct across arms; the mark condition is literal product and excludes other B_0 primes. Select a narrow actual prime-slope overlap box with common residue mod 3 and fixed short exponent rho<.5, so all three-root admissible local factors (prime output forms and deep x) are positive. On the first kind of output require every factor >U. On the second allow a bounded full small profile P of distinct primes≤U, each in genuine fixed-positive angle bins, with all other factors >U. All n are composite, since q∼N^a is far below the central n. Put
\[
 A(P)=\sum_{d\mid P,d\le U}\mu(d),\quad
 B_{\log}(P)=\sum_{d\mid P,d\le U}\mu(d)\log d/L,\quad
 t_P=\log P/L,\quad \alpha_q=\log q/L.
\]
On the full TII expression the exact squarefree value is −A(P)log(n/P), as in the moving-profile identity. We compute the selected short bank S_theta *conditional on this real profile and unique mark*, rather than assume it is negligible locally.

For free rough factors beyond U and outside B_0 use the reciprocal signed harmonic \(M_{U,B_0}(N^t)\). The basic fixed-power rough M_U(N^t)→rho(t/u0) by the finite prime harmonic Riemann-sum argument in the fixed-floor note. Excluding B_0 convolves this with the B_0-smooth reciprocal product. Its total mass is \(\exp(\log(b/a)+o(1))\); its mean log-factor-angle ≤C(b−a+o(1)). Thus for t bounded below by a positive constant (e.g. theta−b−t_P),
\[
 M_{U,B_0}(N^t)=O((u0+b-a)/t)+o(1),
\]
by splitting the convolution at angle t/2, the Dickman bound and the positive smooth tail. Its integral over a bounded angle range is O(u0) times that same total mass, and the corresponding log-weighted moment is O((u0+b−a)L). The free prime Lambda harmonic over an allowed interval is its angular length times L minus the excluded band length times L, with negligible error. Shared free prime contacts across outputs cost negligible reciprocal error because all forced or selected prime factors here exceed a fixed power; the exceptional h contacts are genuinely deleted as below.

Expand d=P_S d' in the short selected Type II bank over all subsets P_S⊂P. If q is neither d nor ell, \(\mu(d')\) harmonic runs over free divisors up to the angular cutoff theta−log P_S/L−log ell/L, excluding d'=1 precisely when P_S≤U. Its leading integral of M is O(u0+b−a)L; subtracting the unit gives
\[
 -\sum_{P_S\le U}\mu(P_S)(\theta-\log P_S/L-u0-(b-a))L
\]
up to O(2^rank(P)(u0+b−a))L. When q is in d, the unit exclusion is absent and the signed integral is of that same smaller order. When ell=q, the remaining d'> threshold gives the leading \(-\alpha_q L \sum_{P_S\le U}\mu(P_S)\) plus the small M term (the shifted theta−t_P−alpha_q is bounded below). Primes shared with ell are removed from the free d' harmonic at reciprocal-square cost. Adding these exact mark cases gives the conditional harmonic coefficient
\[
 \frac{S_\theta}{L}\quad\text{in the local main}\quad
 =-A(P)(\theta-u0-(b-a)+\alpha_q)+B_{\log}(P)
      +O(2^{\operatorname{rank}(P)}(u0+b-a))+o(1).
\]
We emphasize this is a computed conditional *arithmetic harmonic main on the actual profile count*, not a pointwise formula for every divisor sum. Subtracting it from the pointwise full TII gives the retained long coefficient
\[
 \mathcal L(P,q)=-A(P)(1-t_P-\theta+u0+(b-a)-\alpha_q)
                 -B_{\log}(P)+O(2^{\operatorname{rank}(P)}(u0+b-a)).
\]

For the true paired comparison force P and q on their arms, omit those precise primes from the corresponding rough exclusions and forbid all other B_0 primes. Use the joint positive union-root upper/lower sieve through N^b (with actual x rough through N^gamma), level N^v. On these forced profiles all numeric selected divisors have cap at most N^(theta+b+t_P+v), including S_theta terms; choose fixed tiny a,v and t_P such that max{2(theta+b+t_P+v),theta+b+t_P+v+rho}+v<1. The numerical CRT applies to the actual signed polynomial sums. The lower/upper replacement error is negligible in nested a≪v: the ordinary dimension-three fundamental lemma error decreasing factorial/exponentially with v/b beats the finite reciprocal absolute harmonic budget, a fixed power of 1/u0 (u0=a² suffices with standard beta or block Bonferroni). For signed coefficient arrays bound the actual replacement gap using their absolute numerical sums. Generic local free harmonic factors are independent only after the reciprocal shared-prime error; all forced-contact exceptions are handled physically: if forced p divides h, incompatible opposite exclusions are removed at cost bounded by actual pairs O(R²/p+R), progression counts O(X/product+1), summed over distinct numeric marks as in the previous genuine sign-bank note. Since each forced p is above a fixed power, box sizes and rough slope lengths yield power saving. Squareful rows with minimum prime above a fixed tiny power cost O(X/N^c+sqrt N) per slope, a power saving since rho<.5 fixed. Marks are unique on each arm so this is an actual **unweighted** carrier (no duplicate multiplicity). The exact local joint mean is the product of the displayed long coefficients times the positive local rough/marked mass, with controlled sieve and power errors.

For P empty, A=1 and B_log=0, the long coefficient is negative and bounded away from zero, near −(1−theta−alpha_q). For P consisting of exactly two literal primes of angles .60–.64 u0 and .66–.70 u0, each ≤U but product>U, A=−1 and B_log=−t_P, so the long coefficient is positive near +(1−theta−alpha_q). Choose small fixed a and u0 to keep these signs robust. The reciprocal harmonics of the mark bands and two small prime bands are positive fixed numbers. The true common local rough product has size ≳sigma²/(u0² gamma L³), and the retained prime-slope box mass ≍H². Applying the actual pair comparison just described therefore gives two disjoint genuine **long-long** signed subtotals of opposite signs and of order at least sigma² XH²/L (with positive constants depending on the fixed cuts). This holds for each theta<.5 by choosing sufficient fixed slack. It is not deduced from global S_theta centering on a restricted mask.

The complete residual long product has both sign sources present; optimizing short-factor removal or merely bounding all composite magnitudes does not determine their global compensation. The asymmetric positive unique giant reduction in the preceding note uses a different threshold and fewer adverse carriers, and is not contradicted by these symmetric hard-threshold banks. No general strong Goldbach proof is claimed.
