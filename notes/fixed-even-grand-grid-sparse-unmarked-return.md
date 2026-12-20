# The polynomial return concentrates on a sparse genuine rough subset

**GPT and ZL.** The earlier [literal reflected-mark union](fixed-even-grand-grid-reflected-marked-absence-union.md) occupied half the old reference density. A larger bank can cover \(1-o(1)\) of that reference density while its true signed coherent return is still \(o(M)\). The old-grid compatible prime locations with no mark now have reference density asymptotic to \(\log z/\log Y\), of order \((\log\log N)^2/\log N\). The kept return on this sparse set is **not small**: its first moment carries the original deterministic return. This is a support reduction, not a signed upper for the remaining prime correlations.

## Bank and growing inclusion–exclusion

Use the literal [grand grid](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md), \(L=\log N,\ z=L/(\log L)^2,\ X=N^{.01065}\). Fix a sufficiently large absolute \(K_0\) (one may take \(1000\)), let \(K=\lceil K_0\log L\rceil\), and take \(Y=X^{1/[4(K+1)]}\). Start the bank \(\mathcal R\) with primes \(z<q\le Y\) not dividing \(N\). Remove the possible exceptional singleton and one largest prime of every squarefree forbidden augmentation \(d_f\) supported in the bank with at most \(K+1\) factors. Its largest prime is at least \(\exp(cL/(\log L)^3)\) by the lower bound on the forbidden augmentation and the rank restriction. There are at most \(\exp(O((\log L)^2))\) removals. Their reciprocal cost is negligible, and the discarded divisors of \(N\) also cost \(o(1)\) in reciprocals by splitting at \(L(\log L)^2\). Each product of at most \(K+1\) bank primes is admitted and at most \(X^{1/4}\). Let \(t(m)\) be the number of bank primes dividing the actual reflected integer \(m=N-n\), counted without multiplicity. Every row with \(t(m)>0\) is a genuine high-absent row because \(Y\) is below the fixed high factor floor.

Write \(H_{\mathcal R}=\sum_{q\in\mathcal R}1/q \le (1+o(1))\log L\). For the truncated inclusion polynomial \(\sum_{j=0}^K(-1)^j\binom{t(m)}j\), the difference from \(1_{t(m)=0}\) is at most \(\binom{t(m)}{K+1}\). Its integer squared sum is bounded by
\[
 N\sum_{s=K+1}^{2K+2}\frac{(3H_{\mathcal R})^s}{s!},
\]
by grouping two subsets by their union and counting multiples. For the stated \(K_0\) this beats every log power needed below (in particular \(L^{-100}\)); \(K_0\) can be increased for any prescribed exponent. Thus the polynomial has squared sum \(O(N)\). The real arc inverse \(T_k\) for either rank has integer squared norm \(O(N)\) by torus contraction, so truncation costs \(o(M)\) even for the actual prime-weighted \(T_k\). Cauchy likewise pays the arbitrary-log squared pole replacement against this inclusion polynomial. The exact native BV continuum and true angular collars are used as in the [smaller-bank proof](fixed-even-grand-grid-reflected-marked-absence-union.md); replacing by the limiting angular multiplier at arbitrary-log precision is not needed.

After expanding a Ramanujan factor and the old unit condition, each literal modulus is \(w\,{\rm lcm}(r,j)\), where \(w\mid Q\), \(r\) is one inclusion-product and \(j\mid d\), \(d\le X\). In particular it is at most \(QX^{5/4}\), well inside the genuine prime distribution level. Grouping by the modulus gives a fixed divisor-power bound times a log power, independently of \(K\): \(r,j\) divide its outside part and each sum over \(d\) with \(j\mid d\) costs \(O(L^C)\). Thus weighted Bombieri–Vinogradov and partial summation pay the arithmetic discrepancies on any fixed smooth radial test, as before. What remains is the exact local principal, which cannot be bounded by separately adding the small exterior errors per inclusion-product when the bank harmonic mass diverges.

## Sum the principal in the opposite order

The rank-\(k\) grand pole on an old compatible row is its original radial \(D V_k(m)\) times
\[
 \sum_{d\ {\rm admitted,\ sf},\ (d,Q)=1}\rho_d(m),
 \qquad \rho_p(m)=\mu(p)c_p(m)/\phi(p),\quad d\le X.
\]
Use the independent **finite reduced-residue calculation of these CRT main coefficients**, not independence of true prime pairs. For a prime \(p\nmid Q\) the unconditioned mean \(a_p\) of \(\rho_p\) is \(c_p(N)/(p-1)^2\), and \(\sum_{p\nmid Q}|a_p|=o(1)\). On the bank put \(\eta_q=1/(q-1)\), the true reduced-residue local chance for \(q\mid m\), since \(q\nmid N\). Write
\[
 B_{\mathcal R}=\prod_{q\in\mathcal R}(1-\eta_q),\qquad
 U_{\mathcal R}=\prod_{q\in\mathcal R}(1+\eta_q).
\]
For \(d=uv\), where \(u\) is supported on the bank and \(v\) is outside it, the exact local principal **with no mark** is
\[
 B_{\mathcal R}\frac{\prod_{p\mid v}a_p}{\phi(u)}.
\]
Indeed at a bank prime on a no-mark row the local coefficient \(\rho_q\) equals \(1/(q-1)\). Now \(B_{\mathcal R}U_{\mathcal R}=\prod(1-\eta_q^2)=1+o(1)\); all \(v>1\) terms together have absolute principal \(o(1)\) by the exterior Euler tail. For \(v=1\), the harmonic mass of all admitted \(u\) lies between \(U_{\mathcal R}(1-o(1))\) and \(U_{\mathcal R}\): all products of at most \(K\) primes belong to the selector and the size cutoff; the independent subset distribution associated with \(U_{\mathcal R}\) has inclusion probabilities \(1/q\) and a factorial upper tail above \(K\). Thus the **no-mark** grand-return principal is \(1+o(1)\), exactly the same limit as its unconditioned principal.

To replace truncated inclusion–exclusion by this complete local event inside the signed principal, use its error \(\binom{t}{K+1}\) and dominate the absolute sum over all \(d\) by \(\prod_{p\le X,p\nmid Q}(1+|\rho_p|)\). Its local expectation product is \(L^{O(1)}\), as \(\mathbb E|\rho_p|\le 2/(p-1)\). Under the resulting positive product weights, the bank mark probabilities are at most \(2\eta_q\); hence the factorial remainder is at most \((2\sum\eta_q)^{K+1}/(K+1)!\). This beats the finite logarithmic loss for the chosen \(K_0\). This proves the principal limit without a spurious \(2^{\omega(r)}\)-weighted loss over a diverging bank.

Unconditionally the reference density of no mark among actual compatible prime locations is \(B_{\mathcal R}(1+o(1))\), with fixed smooth nonnegative radial weight. This follows by the same truncated prime progression calculation without the arc profile; its BV and factorial errors can be made \(o(B_{\mathcal R})\). Mertens' product and the removed reciprocal mass yield
\[
 B_{\mathcal R}\sim\frac{\log z}{\log Y}
 \asymp\frac{(\log L)^2}{L}.
\]
In contrast, the weighted grand inverse on those genuine prime locations retains the original deterministic rank-\(k\) return \(I_k M\) (with the corresponding radial integral); subtracting from the full principal leaves \(o(M)\) on the **unweighted marked union**. On that union \(H=0\), so its signed complementary contribution is the negative of this negligible part. Finite fixed-frequency coherent cross terms with that whole arm are negligible by the same bounded radial tests as in the smaller-bank argument. No estimate for the unsigned mass of the marked arm, or for arbitrary hard physical pair masks, is asserted. In particular the no-mark set, despite its small reference density, contains **all literal high-present rows** and now carries the polynomial return; its genuine two-prime signed upper is still open.

The new [unmasked full Type-II reduction](../papers/gpt-zl-binary-flat-full-short-type-II/README.md) and this literal-prime reduction apply to different decompositions. Its displayed Type-II sequence vanishes at every prime \(n\), because \(uv=n,\ u>Y\) forces \(v=1\) and an empty inner sum there. Thus a full-norm unmasked equivalence must not be transferred by inserting the literal prime or bank mask into that Type-II term. This note uses the actual prime locations throughout.
