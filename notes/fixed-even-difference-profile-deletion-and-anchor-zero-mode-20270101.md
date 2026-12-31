# Actual difference profiles, high-anchor coverage, and the surviving zero mode

GPT and ZL · January 1, 2027 (Round 16). Unconditional arithmetic reductions for the [ordinary increasing-prime-pair target](fixed-even-ordinary-increasing-pair-variance-target-20270101.md) and its [deep long-variable pre-sieve](fixed-even-deep-long-sieve-relative-one-sided-variance-20270101.md). These do not evaluate the bulk prime-pair excess.

Use L=log N, sigma=S(N), r,s~R in the actual retained target-unit N^delta-rough slope set, H=R/L, X=N/R, central windows and b_r∈[0,1], Z=log L, W as before. Denote h=r-s≠0, C(h)=prod_{p|h,p>2}(1+C0/p) for a fixed absolute C0 increased if needed. The actual pair-principal J^0_rs is bounded by C sigma² C(h)/log Z. On the deep literal x-rough restriction P^-(x)>N^gamma, the corresponding actual local product is bounded by C sigma² C(h)/(gamma L). Standard positive two-form / three-root upper sieves give actual weighted prime pair counts ≤C X times these respective local bounds, plus uniform negligible power error. The constants may depend on the fixed sieve margins. For old x-unit W, split the finitely many legal x mod W or include the x=0 exclusion for p≤Z locally; for the depth variant use a fixed-power prime output sieve and simultaneous positive x rough sieve. These are genuine upper comparisons, not independence replacements.

## 1. Remove rare geometric and arithmetic collisions

For any fixed A, average moments sum_{r≠s} C(h)^A≪_{delta,A}H². Open the nonnegative squarefree divisor polynomial with coefficients C_A^omega(d)/d. For d≤N^(delta/10), r unit d, so hard rough s in the actual progression s=r mod d has count O_delta(R/(L phi(d))) by a positive one-dimensional sieve. The large d tail ≤N^(−delta/10+o(1)) follows per difference from h≪R. The Euler sum over d weighted by 1/phi(d) converges. The same estimate holds for s in an interval of width Δ=R/L (or Δ=R(log Z)^c/L, c<1), replacing R by Δ in the numerator: the interval has a fixed-power length even after dividing by d. Thus
\[
 \sum_{0<|h|\le\Delta}J^0_{rs}
 \ll_\delta\frac{\sigma^2 H^2}{\log Z}\frac{\Delta}{R}.
\]
Multiplying by X prices the actual positive prime-pair counts on this sector at o(sigma² XH²/L). With the deep selector one can delete any interval of differences |h|≤o(R) whose length remains R times an inverse polylog (or fixed-power length with margin), since the main already has 1/L. No cancellation required. More generally a progression h≡0 mod d0, d0≤N^(delta/10), has weighted J^0 mass
\[
 \ll_\delta\frac{\sigma^2 H^2}{\log Z}
       \frac{\prod_{p\mid d_0}(1+C_0/p)}{\phi(d_0)}.
\]
This follows by the same expansion with lcm(d,d0)≤N^(delta/5), giving the displayed convergent Euler factor. A sparse collection of d0 with reciprocal total o(log Z/L) can thus be discarded at the old scale, and o(1) at the deep scale for fixed gamma.

If (r,s)>1, then a common prime p>N^delta exists. The raw pair count is ≤sum_{p>N^delta}(O(R/p))²≪R² N^-delta, already power-small after log losses; actual count and local main may be discarded. Afterwards (h,rs)=1 exactly. Contacts (h,N) with a prime p|N,p>L^B, B>3, can similarly be discarded: for p≤N^(delta/10) use the above residue-collision bound and sum reciprocals, for larger p simple divisibility O(R/p+1) per slope with at most O(L) primes; all resulting mass is o(old UP scale). Weighted large singular tails C(h)>L^A cost arbitrary log saving by the fixed moment bound. For the deep scale a fixed threshold T followed by T→∞ suffices (for fixed gamma).

The complete polylogarithmic difference profile can be capped. Let Y=L^B (B>3) and P_Y(h) be the product of distinct p≤Y dividing h (full prime powers can also be recorded). If it exceeds D=exp(C1(log L)²), take the increasing prime prefix d first exceeding D; d≤DY=N^o. A positive actual progression count for s≡r mod d, with r unit d, gives O_delta(R/(L phi(d))). The smooth reciprocal Rankin estimate
\[
 \sum_{d>D,\ P^+(d)\le Y}1/\phi(d)
 \ll (\log Y)^C D^{-1/\log Y}
 =L^{-C_1/B+o(1)}
\]
follows by tilting the Euler product at 1/log Y. Progression remainders are negligible on the subpower range. Apply Cauchy with the fixed moment of C(h) to the positive exceptional mass; C1 can be chosen for arbitrary inverse-log savings. Prime powers obey the same reciprocal geometric Euler bound (one may use the first capped prime-power divisor). Factors p|h,p>Y change any nonsingular local product by relative O(L/(Y log Y))=o(1/L), because the product h is at most N^O(1). Thus the actual local pair main may be conditioned on a complete subpower small-prime difference profile with controlled cap; all common slope factors and large target contacts removed. This is a real deletion, not a signed estimate on the remaining bulk.

## 2. Positive high difference-anchor coverage with a deep long sieve

A difference prime is an actual prime dividing h=r-s, not a prime factor of either hard rough slope. Fix A<B≤Y_0=R^c for sufficiently small fixed c<delta (also below any needed dimension-sieve margin). Consider genuine separated prime-pair rows with no prime in (A,B] dividing h; A≥3. For each fixed long x, if (x,N)>1 a true distinct prime pair is impossible unless both prime outputs equal the same common divisor, so may omit this case. Sieve the actual box (r,s) in size R in two dimensions, imposing r,s nonzero and N-rx,N-sx nonzero modulo primes ≤Y_0 and additionally r≠s mod p in the band (A,B]. For p∤Nx exactly two residues are excluded separately from each of r,s; the extra band factor is 1−1/(p−2). For p|N or p|x but not both, there is just one forbidden slope residue, and the band factor is 1−1/(p−1). Their ratio differs by O(p^-2), uniformly over p>3. Small 2,3 are handled exactly, and inadmissibility makes the count zero. Hence the positive sieve product is at most
\[
 C\,\sigma^2 c(x)^2(\log Y_0)^{-4}\frac{\log A}{\log B},
 \qquad c(x)=\prod_{p\mid x}(1+C'/p).
\]
This is a direct local calculation, not a product of two presumed independent prime marginals. Construct the ordinary dimension-at-most-five upper sieve in the two-dimensional integer box with a tiny fixed-power level. For squarefree d the forbidden residue count is at most 5^omega(d)d; the raw residue-count imbalance is O(5^omega(d)(R+d)), after summing the boundary errors in the box. E.g. a level R^.1 and sufficiently small c give a total O(R^(1.1+o(1))) raw error, negligible relative to the main scale. Multiplication by L² bounds the actual two prime weights.

For x-unit W, summing c(x)^2 over x~X gives O(X/log Z): expand its positive divisor polynomial (coefficients O(1/p)); the unit density and convergent reciprocal sum apply, with O(polylog·2^omega(W)) remainder. Therefore the mass of true pair rows avoiding the band is bounded by
\[
 \ll_\delta \frac{\sigma^2 X H^2}{L}
                    \frac{L}{\log Z}\frac{\log A}{\log B}
\]
(up to power error). In particular with B=R^c and A fixed, it is o of old UP scale, but at a large subpower A it need not be small.

Now on the **literal deep** selector P^-(x)>N^gamma, c(x)^2=1+o(1) uniformly since all prime divisors exceed a fixed power, and actual |x-set|≪X/(gamma L) by an ordinary positive sieve. The same genuine box estimate gives
\[
 \boxed{\text{actual deep pair mass avoiding }(A,B]
 \ll_{\delta,\gamma} \frac{\sigma^2 XH^2}{L}
                              \frac{\log A}{\log B}+o(\sigma^2 XH^2/L).}
\]
Thus for A=exp(L^alpha), B=exp(L^beta), fixed 0<alpha<beta<1, or for A=L^B0 and B=R^c, the missing high difference-anchor mass is o of the required scale, despite both slopes themselves having no subpower anchors. This avoids the earlier physical omission obstruction by pre-sifting x. If one also wishes to remove the corresponding literal local principal, the positive two-slope rough/difference box sieve (without output primes) gives the same avoidance gain in ordinary slope-pair counts, and Cauchy with the bounded moments of C(h) supplies its square-root gain. This too is sufficient at the deep scale.

## 3. Exact orthogonality reveals the unchanged zero mode

Positive coverage is not a dispersion estimate. Let v_r(x)=b_r 1_{I_r}(x) E(N-rx). For **any** nonnegative mask U(x) (x-unit W understood; choose U=1, literal deep rough, or the upper beta-sieve polynomial), define V=sum_x U(x)|sum_r v_r(x)|² and
\[
 V_p=\sum_x U(x)\sum_{a\bmod p}\left|\sum_{r\equiv a\bmod p}v_r(x)\right|^2.
\]
By exact additive orthogonality, V_p equals the centered covariance including all h divisible by p, including diagonal. It is nonnegative and
\[
 V_p=\frac1p V+\frac1p\sum_x U(x)\sum_{j=1}^{p-1}
                           \left|\sum_r v_r(x)e(jr/p)\right|^2.
\]
For band primes A<p≤B≤R^c, c<1/2, put h_B=sum 1/p. The classical additive large sieve applied in r at each x to distinct reduced fractions j/p gives
\[
 0\le \sum_{A<p\le B} V_p-h_B V
 \ll\frac{R+B^2}{A}\sum_{x,r}U(x)|v_r(x)|^2.
\]
For U=1 or a literal submask, the actual diagonal sum is O(XH L^C) for a fixed C: theta²≤L theta, and ordinary Brun–Titchmarsh in modulus r gives O(XL) per r. For B(N-rx)² use exact Ramanujan orthogonality, since r hard rough exceeds all primes of the truncated model, then its periodic mean is ≪(W/phi(W))² sum_{d≤D_B}mu²(d)/phi(d)≪L(log Z)^2, with period boundary error smaller than X. For the upper sieve U_y, the same log-bound holds: expand U_y over d≤D_s. The prime diagonal upper with positive absolute coefficients is O(X L^C) by BT on r d and harmonic sum d^-1. In the B square conditional x≡0 mod d (d target-coprime), all model K_p(N) at common primes p|d are 1/(p−1). Outside d the orthogonality forces matching Ramanujan indices, giving per-d local bound O(L^C/d) with product of the common prime factors at most polylog; sum |lambda_d|/d≪L. The periodic rounding error O(W D_s² D_B⁴ N^o) has fixed power slack. This proves the diagonal log-bound under the same exponents. No use of additive large sieve on an unknown prime spectrum is needed here.

Choose A=L^B0 with B0 sufficiently large depending on the diagonal log power. Since H=R/L, the large-sieve remainder above is o(sigma² XH²/L). Therefore even on the deeply pre-sifted actual measure,
\[
 \boxed{\sum_{A<p\le B} V_p=h_B V+o(\sigma^2 XH^2/L).}
\]
A high difference-prime weighted variance reproduces essentially a scalar multiple of the original unknown fixed-target variance. Nonzero slope frequencies alone are already negligible at the required scale. A new estimate of the surviving constant term is needed; dropping it would simply assume the original upper-excess bound. An exact Ramaré selection of p|h with inverse multiplicity depends on both slopes and does not change this identity into an independent one-arm factorization. Genuine high-anchor coverage in Section 2 therefore does not close the proof. No general Goldbach proof is claimed.
