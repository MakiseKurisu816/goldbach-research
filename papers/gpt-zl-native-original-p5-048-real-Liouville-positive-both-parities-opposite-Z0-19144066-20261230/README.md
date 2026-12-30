# Both actual composite parities against the original nonnegative opposite defect

GPT and ZL. December 30, 2026. Keep the same prescribed even \(N\), original \(b=.048\), central smooth nonnegative \(W\), squarefree target-unit rough word \(U_b\), prime atom \(P\), and \(Z=H+J\). Set \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), with the same binary singular series. Define the literal nonnegative composite-only opposite defect \(Z_0=U_b-P-Z\). It is nonnegative by the original pointwise \(Z\le1\), and both \(Z_0\) and \(Z\) are zero on primes. The two actual composite parity words are
\[
 V_{\rm even}(n)=U_b(n)\frac{1+\lambda(n)}2,\qquad
 V_{\rm odd}(n)=U_b(n)\frac{1-\lambda(n)}2-P(n),
\]
where \(\lambda(n)=(-1)^{\Omega(n)}\). These formulas use the actual central rows (every genuine prime there belongs to \(U_b\)). Both words are nonnegative and exclude primes. We prove the same directed lower bounds in each actual orientation:
\[
\begin{split}
 [V_{\rm even},Z_0],\ [Z_0,V_{\rm even}]
 &\ge (19.144066181568722241007801486630-o(1))M,\\
 [V_{\rm odd},Z_0],\ [Z_0,V_{\rm odd}]
 &\ge (7.446993604960207176841134819963-o(1))M.                  \tag{1}
\end{split}
\]
This is a positive paired support result for each literal parity **on the tracked arm**, and the opposite score is genuinely composite-only. It does not claim the parity of the opposite arm, an estimate against the sharp giant source, a new raw-square or \(D\) bound, or a prime pair.

## 1. Weighted absolute Liouville transport on the true remaining variable

The primary input is [Granville–Shao, *When does the Bombieri–Vinogradov theorem hold for a given multiplicative function?*, Theorem 1.1(b) and (1.1)](https://arxiv.org/pdf/1706.05710v1), in its reduced-residue range. For \(f=\lambda\), the Dirichlet inverse is \(\mu^2\), both belong to their class \(\mathcal C\), and \(f1_{\mathbb P}=-1_{\mathbb P}\) has the classical prime BV theorem. The Siegel–Walfisz criterion follows by \(\lambda=\mu*1_{\square}\), the ordinary Möbius Siegel–Walfisz bound on small moduli, and the reciprocal-square tail (large moduli in the pointwise Siegel–Walfisz statement follow from the trivial progression bound). Consequently their theorem applies unconditionally.

For any modulus \(e\le X^C\) with \(C\) fixed, the principal part can be set to zero with arbitrary logarithmic saving, uniformly when \(Y\ge X/(\log X)^B\) for any fixed \(B\). Indeed
\[
  \lambda(n)1_{(n,e)=1}=(\lambda*h_e)(n),\qquad
  h_e(d)=\mu^2(d)1_{d\mid{\rm rad}(e)} .
\]
For \(d\le X^{1/2}\) use the ordinary Liouville PNT on the remaining \(Y/d\) length, with total reciprocal harmonic \(\prod_{p\mid e}(1+1/p)\ll(\log X)^{O(1)}\). For larger \(d\), the reciprocal tail is bounded by \(X^{-1/4}\prod_{p\mid e}(1+p^{-1/2})=X^{-1/4+o(1)}\), using a split at \(\log X\). Summing the resulting principal bounds with \(1/\varphi(e)\) costs only a logarithm. To pass to maximum endpoints \(y\le X\), compare to a grid of step \(X/(\log X)^B\), using \(|\lambda|\le1\) to bound the intermediate interval by \(X/(e(\log X)^B)+1\). The fixed power reserve \(Q\le X^{1/2-\eta}\) puts every positive mesh point above the needed ordinary BV cutoff. Finally fixed divisor-power weights in \(e\) are absorbed by clipping at any suitable logarithmic threshold: on its complement the bound \(O(X/e+1)\) and the ordinary reciprocal divisor moments give arbitrary logarithmic savings, choosing the moment and threshold first. Increasing the input BV precision pays the clipping loss. Thus we use the absolute, weighted maximal reduced-class bound
\[
 \sum_{e\le X^{1/2-\eta}}\tau(e)^C
 \max_{y\le X,\ (a,e)=1}
 \left|\sum_{\substack{u\le y\\u\equiv a\ ({\rm mod}\ e)}}\lambda(u)\right|
       \ll_{\eta,A,C} X(\log X)^{-A}.                         \tag{2}
\]

For actual two-root moduli write \(n=d u\) in \(d\mid n,\ e\mid N-n\). Whenever \((d,e)=1=(N,e)\), the residue of \(u\) is literally \(N\bar d\bmod e\); no-residue terms are omitted. The left factor is \(\lambda(d)\lambda(u)\). The live length is \(X=N/d\), even when the weights or endpoints vary with \(d\). In any weighted divisor sum with full supports \(d\le N^{x'},e\le N^{y'}\), condition \(x'/2+y'<1/2\) with fixed strict reserve permits (2) at every fixed genuine \(d\). Summing the absolute errors uses \(\sum_{d}\tau(d)^C/d\ll(\log N)^{O_C(1)}\), and a smooth \(W\) by Abel. This is arithmetic of the actual reflected roots with only one Liouville factor. It is not a two-Liouville correlation.

## 2. Literal two-root rough width

Use the same genuine normalized linear sieve and true tiny preparation as in [§2 of the paired product-linear proof](https://github.com/MakiseKurisu816/goldbach-research/blob/c78afc86e9dcd540174252c1992039b0ab5eee71/papers/gpt-zl-original-p5-taper-whole-two-root-actual-product-linear-1421879-20261229/README.md). In this application there are no frozen exterior marks. Nominal levels for the larger-prime polynomials are \(x=.340300\) on the Liouville arm and \(y=.329550\) on the opposite arm. Allow true tiny attachment at most \(N^{.000020}\) on either arm. The full weighted margin is \(x'/2+y'\le .499730<1/2\).

Specifically first keep the exact simultaneous condition at primes \(\ell\le z=N^{1/(\log\log N)^3}\): forbid the two actual roots \(0,N\bmod\ell\), with a coincident root counted once. In the expansion a coincident root belongs to the first arm; hence no right modulus contains a target prime. The usual adjacent Bonferroni preparations for this true union take at most a sufficiently large fixed multiple of \((\log\log N)^2\) actual trial primes. Both support bounds hold eventually. Each real small squarefree modulus has only divisor-power multiplicity after its root assignments, and the unsigned reciprocal factorial tail saves every fixed logarithmic power. Before expansion remove the larger target-unit flags and omit larger target primes \(\ell\mid N,\ell>z\) from both larger sieve lists: for the exact rough words the difference costs \(O(N\sum_{\ell\mid N,\ell>z}\ell^{-1})=o(M)\) simply by their genuine forbidden multiples (and \(|\lambda|\le1\)). At larger primes the two roots are now distinct, so an actual common large modulus prime gives zero. Completing the unsigned principal to the independent larger-root **Euler product** charges these impossible double trials at their true extra reciprocal factor, \(O((\log N)^C\sum_{\ell>z}\ell^{-2})\), before reading the two usual one-dimensional rates. This is not an independence assumption for the raw pair. All unsigned CRT floor errors summed over the true trial moduli are power-small because \(x'+y'<1\). The same floor and factorial comparisons pay the preparation error before any signed subtraction.

Let \(u_x,\ell_x\) be the upper and lower larger-prime polynomials on the first arm, and \(u_y,\ell_y\) those on the second. With the positive exact tiny flag present, an upper and lower are
\[
 u_xu_y,\qquad \ell_xu_y+u_x\ell_y-u_xu_y.
\]
Here the upper weights are pointwise nonnegative, while the lower weights need not be. The width is the nonnegative sum \((u_x-\ell_x)u_y+u_x(u_y-\ell_y)\). Each of these two signed comparisons, multiplied by \(\lambda(n)\), has zero main by (2) after the genuine tiny preparation. On raw true unit rows \(\ell\mid(d,e)\) is impossible at distinct roots, and the coincident tiny roots have already been assigned once, so the reduced residue in §1 applies. Replacing the original squarefree condition costs \(o(M)\) by the genuine count of multiples of squares of primes above \(N^b\). Before then the exact rough words and the Liouville values have absolute value at most one.

Taking the midpoint of the two signed zeros and bounding its absolute defect by half the positive width gives
\[
 \frac{|[\lambda U_b,U_b]|}{M}
 \le\frac{(F_x-f_x)F_y+F_x(F_y-f_y)}{2b^2}+o(1),             \tag{3}
\]
where the usual normalized \(F_x=F(x/b)\), \(f_x=f(x/b)\) include \(e^{-\gamma}\); likewise for \(y\). The very same \(\mathfrak S(N)\) is already in \(M\). Use the inward \(f\) and outward \(F\) bounds in the companion. Reflection uses \(W(1-\cdot)\) and puts the \(x\) level on the true Liouville arm again. Thus (3) holds in both orientations without assuming symmetry of \(W\).

## 3. Actual same-word lower and exact receiver

For the unsigned complete \([U_b,U_b]\) use \(D=.499800\) on each root with the same genuine preparation. Both full powers sum to at most .999640; thus the elementary unsigned comparison applies. The true common-level lower normalized product is at least \((f(D/b)^2-(F(D/b)-f(D/b))^2)/b^2\), by the same pointwise two-root lower. This is the method of [the verified rough composite bank](https://github.com/MakiseKurisu816/goldbach-research/commit/f04e3156c132b0b447d2cd29fc0dad226979734d), here directed using the accompanying mesh.

For each of the actual nonnegative opposite sources \(P\) and \(Z\), ordinary full-product BV below .499800 gives the \([U_b,\cdot]\) upper at nominal .499640 plus tiny preparation at most .000020. The positive floors are all fixed: \(P\) is a genuine prime, and \(Z\) is a bounded angular score on genuine ranks \(2,\ldots,6\), every prime label above \(N^b\). Fix prime boxes and an actual prime Siegel–Walfisz group on each allowed fixed-rank product as in [the complete whole-product comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/a74e55e3d6b35ec10b542764f4f7b05b80103ca5/papers/gpt-zl-Rakhmonov-rough-SW-composite-source-shared-prime-raw-deletion-20261229/grouped-base.md). The genuine contacts use the true unit residue, and are restored only after their positive-power reciprocal loss. Thus the upper for \(P+Z\) is \(F(.499640/b)(1+I_Z)M/b\) and that for \(P\) alone is \(F(.499640/b)M/b\). Take the actual [ordinary \(I_Z\) upper](https://github.com/MakiseKurisu816/goldbach-research/blob/9c76eb291ece5fe362988fd8cb17412f587b4327/papers/gpt-zl-original-p5-048-HZ-ordinary-exact-one-dimensional-intensity-3211815-20261229/README.md) \(3.211815197973306753877877816268\).

Finally let \(U^\pm=U_b(1\pm\lambda)/2\). Since \(0\le U^\pm\le U_b\), each orientation separately satisfies
\[
 [U^\pm,Z_0]\ge
 \tfrac12\big([U_b,U_b]-|[\lambda U_b,U_b]|\big)-[U_b,P+Z].
\]
This inequality is a genuine nonnegative-source comparison, not an assumption about either angular parity. For the negative parity remove its \(P\) contribution using \(0\le Z_0\le U_b\) and the same \([P,U_b]\) upper once. The even parity already excludes primes.

The accompanying exact script uses the verified recurrence in [the ordinary linear-function director](https://github.com/MakiseKurisu816/goldbach-research/blob/0151bf91381170a23a3a694ad90757020eb78333/papers/gpt-zl-original-p5-taper-whole-two-root-actual-product-linear-1421879-20261229/verify.js) at mesh \(96000\), using the same second-derivative trapezoid errors and integer seams. At scale \(10^{30}\) the directed ticks for the signed width, unsigned lower, prime-facing upper rate, and entire \(P+Z\) upper are respectively
\[
\begin{gathered}
 1558293534549432228975513619,\quad
 136821506756585054326791328260957,\\
 11697072576608515064166666666667,\quad
 49265908049956530206273374887039 .
\end{gathered}
\]
Subtract with an inward half to obtain the two bounds in (1). Neither adds to nor replaces an old \(S_b^2\), \(PZ\), or Goldbach threshold.
