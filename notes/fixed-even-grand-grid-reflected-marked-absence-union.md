# A literal absence union with a negligible signed radial arm

**GPT and ZL.** In the [polynomial hard-grid test](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md), there is an **unweighted union of genuine reflected-factor events** on which the complementary rank-two and rank-three signed radial first moments are \(o(M)\). The old positive reference puts asymptotically half of its mass on this union. Membership is decided by actual prime factors of \(N-n\), not by a model or a multiplicity weight. Its coherent cross with any fixed smooth radial test is negligible. The unmarked part and the \(0.0002122\) upper are not controlled.

## The mark bank and ordinary density

Write \(L=\log N\), \(X=N^{.01065}\), \(Z=\exp(L/(\log L)^2)\), and \(K=\lceil\log L\rceil\). Start with the genuine primes \(q\in[Z,Z^2]\). These are outside \(Q\) for large \(N\); omit primes dividing \(N\), the possible excluded singleton, and one prime from each forbidden divisor \(d_f\) of the grand selector which is squarefree, supported on this bank, and has at most \(2K+2\) factors. The last removal loses at most \(\exp(O((\log L)^2))\) primes, each at least \(Z\). Their reciprocal mass is negligible; the same is true of the few divisors of \(N\) in the bank. Call the remaining prime bank \(\mathcal P_N\). Then
\[
 \sum_{q\in\mathcal P_N}\frac1{q-1}=\log 2+o(1).
\]
Every product of at most \(2K+2\) distinct bank primes is below \(X\), coprime to \(Q\), and admitted by the grand selector. In fact the largest such product is \(\exp(O(L/\log L))\); any forbidden divisor dividing such a product would have been addressed by one of the removals.

Use \(m=N-n\) and \(t(m)=\#\{q\in\mathcal P_N:q\mid m\}\). The selected rows satisfy \(t(m)>0\), with **each row counted once**. All such rows have \(H(m)=0\) since bank primes are eventually smaller than the fixed true high floor. Weighted Bombieri–Vinogradov on the moduli \(Q r\) for any fixed number of distinct bank primes in \(r\), or the old compatible inclusion–exclusion, gives each prime progression \(r\mid N-n\) its usual factor \(1/\phi(r)\) relative to the old compatible prime density. Bonferroni inequalities at fixed orders, then increasing those orders, give a union density \(1-\exp(-\log 2)=1/2\) in this reference. Precisely, for the positive reference \(P(n)D V_k(N-n)\) on old compatible prime locations, with any fixed smooth nonnegative radial test, the marked union carries \(1/2+o(1)\) of its deterministic paired reference integral. Here \(V_k\) is the exact native continuum of rank \(k\) as in the [polynomial signed-sector proof](fixed-even-polynomial-grid-opposite-long-lag-signs.md). This relative density statement is for the reference; it does not claim the same proportion for the unweighted complete complement square.

## Exact cancellation on each admitted nonempty mark product

For a fixed test on the prime location, use the exact grand pole for the actual rank-\(k\) arc inverse:
\[
 D V_k(m)\sum_{\substack{d\le X,\ d\ {\rm admitted}\\
                   (d,Q)=1,\ d\ {\rm squarefree}}}\rho_d(m),
 \qquad \rho_d(m)=\frac{\mu(d)c_d(m)}{\phi(d)},
\]
on the old compatible classes, including \(d=1\). The squared error over integers is arbitrary-log small (power-small cutoff and geometric errors can be absorbed), by the grand polynomial proof with the true angular collars. For any nontrivial product \(r\) of bank primes divided out of the actual reflected number, write \(d=ef\), where \(e\mid r\) and \((f,r)=1\). Then \(\rho_e(m)=\mu(e)\) on \(r\mid m\). For prime \(n\) tested in a reduced progression, each prime \(p\mid f\) has local conditional mean
\[
 b_p=\begin{cases}
 1/(p-1),&p\mid N,\\
 -1/(p-1)^2,&p\nmid N .
 \end{cases}
\]
These formulas follow by counting the nonzero residues of \(n\bmod p\). All \(e\mid r\) are admitted, so the entire \(f=1\) piece sums **exactly to zero**, since \(\sum_{e\mid r}\mu(e)=0\). For the remaining main terms use
\[
 \left|\sum_{\substack{d\ {\rm admitted}\\f>1}}
       \mu(e)\prod_{p\mid f} b_p\right|
 \le 2^{\omega(r)}\left(\prod_{p\nmid Q}(1+|b_p|)-1\right)
 =2^{\omega(r)}o(1),
\]
uniformly in \(N,r\). Indeed the square-reciprocal tail outside \(Q\) tends to zero, and so does the reciprocal sum of outside primes dividing \(N\) by splitting at \(L(\log L)^2\). A possible old omitted growing prime contributes \(o(1)\). Multiplying by the progression factor \(1/\phi(r)\) and summing over all products of at most \(K\) bank primes costs at most \(\prod_{q\in\mathcal P_N}(1+2/(q-1))=O(1)\).

For clarity the error can be summed **before** cancellation, without an individual prime asymptotic at polynomial moduli. Expand each Ramanujan factor with conditions \(j\mid m\), \(j\mid d\), using the identity for \(c_d(m)\), and expand the old opposite-unit condition over \(w\mid Q\). Nonreduced prime progressions contribute nothing on the compact carrier; all moduli left are \(w\,{\rm lcm}(j,r)\le QX^2=N^{.0213+o(1)}\). The \(d\)-sum with fixed \(j\) contributes at most \((j/\phi(j))\sum_{k\le X/j}1/\phi(k)\ll L^{O(1)}\). The possible \(j,r\) for each final modulus are divisor-bounded; \(w\) is its old-wheel part and is unique. Thus the grouped coefficient is bounded by a fixed divisor power times a fixed log power, **independently of \(K\)**. Weighted Bombieri–Vinogradov here follows by Cauchy from the usual arbitrary-log bound, the trivial prime progression majorant, and divisor moments, and partial summation pays all fixed radial weights. The exact continuum factor and smooth tests have bounded variation at their physical scale. All accumulated discrepancies are therefore \(o(M)\).

## Remove the multiplicity and keep a literal union

Use the truncated inclusion polynomial
\[
 B_K(t)=\sum_{j=1}^K(-1)^{j+1}\binom tj .
\]
Its difference from \(1_{t>0}\) is bounded by \(\binom t{K+1}\). For \(j\le2K+2\) the integer factorial moment over the physical range is bounded by
\[
 \sum_{m\le N}\binom{t(m)}j
 \le \frac{N}{j!}\left(\sum_{q\in\mathcal P_N}q^{-1}\right)^j ,
\]
by summing the exact divisibility bound \(\lfloor N/r\rfloor\le N/r\). Group two subsets by their union: there are at most \(3^s\) assignments on a union of size \(s\). Consequently
\[
 \sum_{m\le N}\binom{t(m)}{K+1}^{\!2}
 \le N\sum_{s=K+1}^{2K+2}
      \frac{(3\sum_{q\in\mathcal P_N}q^{-1})^s}{s!}
 \ll_A N L^{-A}.
\]
Also \(\sum_m|B_K(t(m))|^2=O(N)\) by the same counting with all orders \(s\le2K\). Hence both the actual prime times arc return and the deterministic pole approximation may use this inclusion polynomial: Cauchy with the Euclidean torus bound \(\sum|T_k|^2\ll N\) pays the union-truncation error, and the pole’s arbitrary-log approximation error times the polynomial is harmless by its squared factorial-moment bound. The rank-\(k\) true-prime amplitude on the literal union is now \(o(M)\) on every fixed smooth radial test by the preceding complete progression cancellation.

On the selected rows the signed complement is exactly the negative arc return, since the reflected high score is zero. Replacing \(P\) by \(P-p_Q\) **on the actual prime support** gives the same \(o(M)\) result because \(p_Q/P=D/\log n\) there; its smooth radial multiplier is harmless in the same estimates. All estimates are uniform for a bounded family of fixed radial phases with bounded derivatives, so the entire selected arm has squared coherent norm \(o(S)\) at fixed bandwidth. Its cross with the full bounded coherent remainder, or with any fixed smooth radial subtest of it, is therefore \(o(S)\) by Cauchy. No exchange with an arbitrary hard physical pair cutoff is claimed. The actual unmarked signed remainder and its required upper remain open.
