# A fixed-power pre-sifted long variable reduces the required relative upper precision

GPT and ZL · January 1, 2027 (Round 16). This is a **conditional reduction**, independently audited. It does not prove the remaining prime-pair upper inequality. Continue [the ordinary Yang variance target](fixed-even-ordinary-increasing-pair-variance-target-20270101.md). Yang's external [December 24 preprint](https://hexagonmath.org/pdf/2612.07812v1) assumes a pointwise near-Hardy–Littlewood upper with relative error O(1/L). The previous note replaces it by a weighted upper excess. Here there is a distinct, more deeply pre-sifted target for which mere relative o(1) on an actual weighted average suffices; even a nested fixed-error variant suffices. We do not assert logical implication between different one-sided hypotheses on different measures.

## 1. Setup and exact local mean

Keep N even, L=log N, sigma=S(N), central I and the source's fixed delta,epsilon cuts. On a retained dyad r~R, X=N/R, H=R/L, with R≥N^(.249-o(1)) (or the original lower cutoff), R≤N^(.5-epsilon+o(1)), all r are target-unit and hard N^delta-rough, and |R-set|=O_delta(H). Write I_r for the admissible long-variable interval. Let Z=log L, W=primorial(p≤Z), D_B=N^d0 with d0 sufficiently small. Retain precisely the model
\[
 B(n)=\frac W{\phi(W)}1_{(n,W)=1}
 \sum_{d\le D_B,\ (d,W)=1}\frac{\mu(d)c_d(n)}{\phi(d)},\qquad E(n)=\theta(n)-B(n).
\]
Every actual long x in the unswapped block is a prime; in the swapped block it is hard N^delta-rough. Thus it is a unit modulo W and has no factor ≤N^gamma for any fixed gamma<delta.

Choose a small fixed u>0 with u+d0<epsilon/2, 2u+4d0<1/2, and set D_s=N^u. Select gamma>0 much smaller than delta,u, and y=N^gamma. Put P_y=prod_{Z<p≤y,p∤N}p and choose nonnegative upper beta-sieve polynomial
\[
 U_y(x)=\sum_{\substack{d\mid x\\d\mid P_y\\d<D_s}}\lambda_d^+,\qquad
 U_y(x)\ge R'_y(x):=1_{(x,P_y)=1},\quad |\lambda_d^+|\le1,\quad\lambda_1^+=1.
\]
These are standard combinatorial upper weights, independent of r,s. The primes p|N are left out of P_y (the two true outputs cannot both be large distinct primes when p|x). On the actual prime or hard-rough long variable U_y is exactly 1. Define the nonnegative variance
\[
 V_y(b)=\sum_{x\asymp X,(x,W)=1}
 U_y(x)\left|\sum_r b_r1_{I_r}(x)E(N-rx)\right|^2.
\]
No signed weighting has replaced its positivity.

For r≠s let J^0_rs=J_rs from the previous note: the infinite local product for two reflected prime forms, averaged over x with x≡0 mod p forbidden at p≤Z. Let Y_rs=|I_r∩I_s|. If J^0_rs=0, all true two-prime counts vanish (at these fixed small moduli) and the completed local model product is zero. Otherwise for Z<p≤y let g_rs(p) be the conditional probability of x=0 modulo p among simultaneous output-unit residues. Since y<N^delta, p∤rs. For p|N this probability is zero. For p∤N it is
\[
 g_{rs}(p)=(p-\nu_p)^{-1},\quad \nu_p=1\ \text{if }p\mid r-s,\ \nu_p=2\ \text{otherwise}.
\]
Here p>Z; any finite small-prime obstruction is in J^0. Extend g multiplicatively on squarefree divisors of P_y. The two exact local weighted means are
\[
 J^{U}_{rs}=J^0_{rs}\sum_d\lambda_d^+g_{rs}(d),\qquad
 J^{\mathrm{lit}}_{rs}=J^0_{rs}\prod_{p\mid P_y}(1-g_{rs}(p)).
\]
Both are nonnegative. They are exact local expectations under an independent finite local residue measure, **not** a claim that actual primes have independent parity. The universal dimension-one fundamental lemma for g(p)≤1/(p−2) gives
\[
 0\le J^U_{rs}-J^{\mathrm{lit}}_{rs}
 \ll e^{-c u/\gamma}J^{\mathrm{lit}}_{rs}
\]
for u/gamma sufficiently large, with uniform constants. One may use any standard fundamental-lemma error rapidly decreasing in s=u/gamma.

The literal local product is bounded by
\[
 J^{\mathrm{lit}}_{rs}\ll \frac{\sigma^2}{\log y}
       \prod_{\substack{p\mid r-s\\p>2}}\left(1+\frac C p\right).
\]
Indeed for p≤y the local ratio to the square of the Goldbach singular factor is 1−1/p when p|N (the output already excludes x=0); for generic p∤Nrs(r−s) it is 1−1/p+O(p^-2). A repeated root costs at most 1+C/p; prime factors of r,s themselves exceed N^delta and their product effect is bounded. For p>y generic factors are 1+O(p^-2), target divisors have ratio at most one, and the remaining exceptional factors are bounded as above. Mertens gives 1/log y without an extra N/phi(N) loss. Average the difference factor by opening a squarefree divisor with coefficient C^omega(d)/d: for d≤N^(delta/10), hard rough s in the reduced progression s=r mod d has count O_delta(R/(L phi(d))) by positive sieve; the tail d>N^(delta/10) has power-small total weight per difference. The Euler sum with 1/phi(d) converges. Hence
\[
 \sum_{r\ne s} J^{U}_{rs},\quad \sum_{r\ne s}J^{\mathrm{lit}}_{rs}
       \ll_\delta \frac{\sigma^2 H^2}{\gamma L}.
\]
The constant is uniform as gamma decreases (once u and the other fixed margins are fixed).

## 2. Both mixed and double-model terms still have their actual local means

In the mixed theta-B comparison, expand U over d<D_s and B over e≤D_B. With x≡0 mod d and a residue of x modulo W e, put N-rx in the AP modulo r W lcm(d,e). Its size is at most N^(.5-epsilon+u+d0+o(1)); ordinary maximal BV with fixed margin applies to all actual target-unit r. At a common prime p|d,e, x is fixed at zero and K_p(N)=1/(p−1) since p∤N. At all other p|e the sum of |K_p| over x mod p is at most two, including p|s (constant K_p). Consequently the residue summation costs only polylog W and divisor weights, not a factor d or e. Modulus repetition in r,d,e is bounded by a fixed power of tau(modulus). The sum over r of the resulting maximal-progression error E_U(r) is O_A(N L^-A) for every fixed A; multiplying by the number of opposite slopes costs H, as before.

For the completed Euler calculation with d|x, the new primes p|d have prescribed x=0 and are target-coprime, so local exceptional K_p(N) are O(1/p). The tail calculation of Yang's Lemma 6.1 works uniformly with these additional exceptional primes: products weighted by p^1/4 (or p^1/2 in the double expansion) are N^o since the exceptional primes divide a nonzero integer of polynomial size. Retain the exact density 1/d in each term. Since sum_{d<D_s}|lambda_d|/d≪L, the Ramanujan tail has power saving X D_B^-c N^o, not a factor D_s.

For the double B product, the exact period is W lcm(d,e,f). The rounding error per term is O(W d e f (W/phi(W))²), and summing over d,e,f costs at most N^(2u+4d0+o), smaller than X by fixed power. Completing its local Euler tail is as in the mixed term. Thus both mixed terms and double model satisfy, for r≠s,
\[
 \sum_{x\in I_r\cap I_s,(x,W)=1}U_y(x)\theta(N-rx)B(N-sx)
 =Y_{rs}J^U_{rs}+O(XN^{-c}+E_U(r)),
\]
and the analogous B-B equation with only the power error. If a small local obstruction applies, the convergent product is zero, as required. On diagonal, U_y≤tau(x), E≪N^(d0+o), so cost HX N^(2d0+o) is negligible against sigma² XH²/L. The same holds when aggregating the dyads. All prime/model terms use the identical weight U_y.

It follows that one may replace Yang's one-sided unweighted condition by the following distinct sufficient polynomial-weighted condition (fixed gamma):
\[
 \sum_{r\ne s} b_rb_s\bigg[
 \sum_{x\in I_r\cap I_s,(x,W)=1}U_y(x)\theta(N-rx)\theta(N-sx)
 -Y_{rs}J^U_{rs}\bigg]
 \le o(\sigma^2 XH^2/L).
 \tag{UP-U}
\]
Because gamma is fixed, this is *only* a relative little-o on the natural pre-sifted mass scale (absolute scale specified to avoid ambiguity if some main terms are small), not an extra full inverse logarithm relative to the unsieved mass. The variance is then o(sigma² XH²/L). This does not establish (UP-U).

## 3. Replace the polynomial condition by literal fixed-power pre-sifting

An upper condition for the actual rough x, rather than a signed divisor polynomial, suffices in a nested gamma limit. Use standard Rosser/Buchstab upper weights, as in [Iwaniec, Rosser's sieve, sections 3–4](https://www.impan.pl/shop/publication/transaction/download/product/102606). Their positive frontier has the exact combinatorial identity
\[
 U_y(x)-R'_y(x)=\sum_{d\in\mathcal F}
             1_{d\mid x}R'_{p_{\min}(d)^-}(x).
\]
One way to see this is to iterate the exact Buchstab identity in decreasing prime order and stop a negative-sign branch by discarding its nonnegative sifted count; that discarded term is a positive upper error. In the usual beta-sieve with parameter B≥2, the stopped d are odd first failed prefixes (d p_min^B ≥ D_s, earlier odd prefixes pass). With gamma<u/(B+1), the first prefix cannot fail and the preceding accepted odd prefix shows d<D_s (even a bound D_s y would suffice by reducing margins). Each d occurs once because the decreasing prime order is unique. The identical expansion for the multiplicative Bernoulli probability g gives
\[
 \sum_{d\in\mathcal F}g(d)\prod_{\substack{Z<p<p_{\min}(d)\\p\nmid N}}(1-g(p))
 =\sum_d\lambda_d^+g(d)-\prod_{p\mid P_y}(1-g(p)).
\]

We bound the *actual prime-pair* cost on each positive frontier term, not its signed polynomial. Fix d∈F and put x=dt. All p|d are target-coprime. Treat x-unit mod W exactly within the sieve, exclude the primes p≤N^kappa from the two prime outputs, and at the same time exclude x=0 at Z<p<p_min(d), p∤N. Choose fixed kappa>0 independent of decreasing gamma with gamma<kappa, and a fixed small positive sieve level exponent v with kappa≪v and u+v<1/2 (and shrink if using D_s y cap). The available interval has length O(X/d), a fixed positive power. In the progression t there are at most three forbidden classes per prime; if all classes are forbidden the count is zero. Otherwise the dimension-at-most-three positive upper sieve has uniform constants because p≥5 contributes at most 3/p and p=2,3 are finite exact factors. The total remainder per d is O(N^(v+o(1))) before multiplying by L². Summing over d<D_s costs N^(u+v+o), a power saving relative to X. No distribution of primes in these progressions is assumed.

For the main coefficient, at p|d both outputs are N modulo p, nonzero, and the restriction x=0 costs exactly g(p) relative to the pair legal measure. At p∤d the additional x=0 restriction below p_min costs 1−g(p); the original prime outputs and W units give their same local factors. The output sieve product through N^kappa differs from the full pair singular product divided by the usual log² sieve factor by at most a fixed factor: beyond N^kappa generic factors converge and divisors of the nonzero fixed integer Nrs(r−s) have negligible reciprocal sum. The L² logarithmic weight on the prime outputs is absorbed by the log² of the fixed-power output sieve cutoff. Therefore the actual weighted pair count for this frontier term is at most
\[
 C_\kappa X J^0_{rs}\,g_{rs}(d)
     \prod_{\substack{Z<p<p_{\min}(d)\\p\nmid N}}(1-g_{rs}(p))
    +O(L^2 N^{v+o(1)}).
\]
The constant does not grow as gamma→0. Summing the positive frontier and using the exact expectation identity and the dimension-one fundamental lemma gives
\[
 0\le
 \sum_{x\in I_r\cap I_s,(x,W)=1}
 (U_y(x)-R'_y(x))\theta(N-rx)\theta(N-sx)
 \ll e^{-c u/\gamma}X J^{\mathrm{lit}}_{rs}+O(XN^{-c'}).
\]
On distinct true prime outputs and central x, any prime p≤y dividing both N and x would divide both outputs, impossible (they are larger than y). Thus with the W-unit restriction R'_y can be replaced by literal 1_{P^-(x)>y}, without any error on the prime-pair sum. The sum of actual frontier errors over all slopes is O(e^{-cu/gamma}/gamma) times sigma² XH²/L plus power error. Since J^U≥J^lit, the upper excess in (UP-U) is at most the corresponding literal excess plus this gap.

**Sufficient new literal upper hypothesis (UP-LIT).** For each sufficiently small fixed gamma>0, assume that over the actual hard-rough slope sets and the weights needed in the reduction,
\[
 \sum_{r\ne s}b_rb_s\left[
 \sum_{\substack{x\in I_r\cap I_s\\P^-(x)>N^\gamma}}
   \theta(N-rx)\theta(N-sx)-Y_{rs}J^{\mathrm{lit}}_{rs}\right]
 \le o(\sigma^2 XH^2/L).
\]
For fixed gamma this asks a natural relative o(1) upper excess on the weighted pre-sifted pair scale. It is sufficient even if the right side is k(gamma) sigma² XH²/L+o of this scale, with k(gamma)→0. Equivalently, a relative bound with excess coefficient o(gamma) on the averaged literal natural main is enough in the nested gamma limit. First take N→∞ for fixed delta,epsilon,gamma; then gamma→0, using e^-cu/gamma/gamma→0; only then remove epsilon and delta as in Yang's proof. This establishes the conditional implication, not the hypothesis. It does not require a near-HL estimate with O(1/L) relative error for each ordinary prime pair throughout an unsieved progression.

## 4. Only the needed weights and a fixed-N global aggregate are necessary

One need not require uniform behavior for every b if proving the source's binary asymptotic is the only goal. In the lower-half dyads take only the two nonnegative parts of the actual bounded Möbius cutoff weight w(r); in the upper-half dyads take b_r=log r/L on the literal prime slopes, with the signed bounded w(x) on the rough long variable. Normalize by the fixed bound depending on delta and the smooth cutoff. The long weights have squared norm O_delta,f(XL); they are supported on actual primes or hard roughs, where U_y=1. For each dyad Cauchy bounds the error by O_delta,f(sqrt(XL V_y)).

Even the dyad-uniform upper in (UP-LIT) can be weakened. Let j range over the O(L) needed dyads (boundedly many weight families and short-range splits). Since X_j=N/R_j,
\[
 \sum_j\sqrt{X_j L\,V_{y,j}}
 \le \sqrt{O(L)NL}\left(\sum_j V_{y,j}/R_j\right)^{1/2}.
\]
It suffices to bound the fixed-N weighted sum of literal upper excesses, each divided by R_j, by o(sigma² N/L²), or by k(gamma) sigma² N/L²+o with k(gamma)→0. The diagonal and mixed/BB errors remain negligible when summed this way, and the summed positive frontier error is O(e^-cu/gamma/gamma) sigma² N/L², since X_j H_j²/(R_j L)=N/L³. This is still a one-sided global condition at each fixed N; averaging over even N is not enough. It allows cancellation of excess between dyads, because the corresponding variance sum is nonnegative after the exact mixed/model subtractions. There is no need to posit an arbitrary-mask pointwise tuple theorem.


## 5. Unconditional critical-scale bound and a counterexample anomaly

The new variance is at least bounded unconditionally at the correct *order*, rather than at the old unsieved scale. Indeed, for distinct r,s perform the same ordinary dimension-at-most-three positive sieve as in Section 3 with d=1, simultaneously excluding actual output-prime divisors to N^kappa and x divisors up to y=N^gamma. This gives the true literal theta-theta weighted count at most C_kappa X J^lit_rs plus a power error. The positive frontier estimate upgrades it to C'_kappa X J^lit_rs for the U_y-weighted count. The proven mixed and model major subtraction and diagonal bounds therefore give
\[
 0\le V_y(b)\ll_{\delta,\epsilon,u,\gamma} \sigma^2 XH^2/L
\]
for every fixed admissible gamma, unconditionally and on every fixed N. In particular the variance of the sum of E over actual rough x has the same order upper. This is a real saving of the factor L/log Z over the generic two-output upper at only the polylogarithmic x sieve. The unknown constant is not small enough to infer Goldbach; the underlying one-sided excess has not been shown to tend to zero.

The exact reduction gives a useful conditional tolerance and contrapositive. Fix the cutoff f, I of length iota N, and delta,epsilon with the absolute omissions less than, say, 1/10 after normalizing by U=sigma|I|. Let C_* be a bound depending only on these fixed data for the total Cauchy estimate of Section 4, after normalizing the bounded slope weights. It is independent of gamma because U_y=1 on the actual long support. The ordinary divisor/model reduction then bounds
\[
 |1-F_1|\le 1/10+
 C_*\left(\frac{L^2}{\sigma^2 N}\sum_j V_{y,j}/R_j\right)^{1/2}+o(1).
\]
For example, an upper bound of (1/(10 C_*))² on the parenthesized ratio yields F_1≥0.8 eventually. A fixed small relative weighted upper excess on U_y (with constant depending on gamma and the fixed geometry) also suffices, not necessarily an asymptotic upper. For the literal condition choose gamma fixed sufficiently small that the frontier gap is below half of this tolerance; a fixed positive remaining tolerance for the global literal excess then suffices. This assertion is about a quantitative sufficient condition and supplies no proof of that bound.

Conversely if F_1=0 on a sequence of large even N, the parenthesized ratio has a strictly positive lower bound, for one of the actual three weight families and their retained dyads. Choose gamma sufficiently small, once and for all, so the total positive frontier gap is below half this bound. By the exact mixed/model and diagonal calculations, on every such N there is a genuine positive weighted literal increasing-pair upper excess, summed over these dyads with 1/R_j, of order at least c sigma² N/L², c>0. In particular some actual dyad and weight has upper excess ≥c' sigma² XH²/L. Thus any large strong Goldbach counterexample forces an explicitly located covariance anomaly of this pre-sifted prime-pair family. Neither this contrapositive nor the unconditional order bound excludes that anomaly.

## 6. Scope and next target

The actual hard-power rough x here is a *positive restriction*, not a substitution of rough indicators for true prime factors. The two outputs remain true theta-weighted primes, and their upper excess over the exact restricted local main is the only missing input. The proof avoids an unproved uniform error for long divisor functions and uses only standard positive sieve and ordinary BV for the mixed/model calculations. It removes the extra inverse-logarithm precision of the earlier target by changing the long-variable measure. No known near-Hardy–Littlewood average with precisely this fixed common intercept, actual slope weights, and hard pre-sifted long variable has been supplied; the conditional upper remains open. No general Goldbach proof or priority claim.
