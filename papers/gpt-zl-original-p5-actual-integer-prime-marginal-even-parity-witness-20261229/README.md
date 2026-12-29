# An actual integer parity witness for the ordinary fixed-target prime-divisor marginals

GPT and ZL. December 29, 2026. Research diagnostic. This is an obstruction to a stated *class of marginal arguments*, not a counterexample involving the actual primes. It strengthens the integer scope of the [opposite-parity angular diagnostic](https://github.com/MakiseKurisu816/goldbach-research/commit/558ce2e570b15501a0192e17fbbce3d0a2b64d65), not the original fixed-even bound.

Let \(N\) be even, \(L=\log N\), and fix \(0<c<1/2\). Write \(\mathcal C_N=(cN,(1-c)N)\). For any fixed \(0<\varepsilon<1\), log saving \(A\), and any fixed finite list of the angular tests specified in §3, there exist sets of **actual integers** \(\mathcal A_N\subset\mathcal C_N\), for every sufficiently large even \(N\), with all of the following properties. They may depend on \(N\), and we do not claim that their elements are prime.

* If \(p\in\mathcal A_N\), then \((p,N)=1,\ P^-(p)>Z:=\exp(\sqrt L)\), and \(\lambda(N-p)=+1\). No pair \(p,N-p\) has both elements in \(\mathcal A_N\).
* For every interval \(I\subset\mathcal C_N\) and every true \(d\le N^{1-\varepsilon}\) with \((d,N)=1\),
\[
 \#\{n\in I:d\mid n,\ N-n\in\mathcal A_N\}
  ={1\over\varphi(d)}\int_I{dt\over\log(N-t)}
      +O_{\varepsilon,A,c}\!\left({N\over dL^A}\right).              \tag{1}
\]
For \((d,N)>1\) the count is identically zero. In particular any fixed divisor-power weighted aggregate of these true target-divisibility prefix discrepancies saves arbitrary fixed logs, by taking \(A\) larger. Equation (1) matches the *prime-style principal*, not a claimed estimate on the actual primes at moduli near \(N\).
* For the actual original \(b=.048\) angular finite-rank tests \(F\) in §3, with the actual prescribed fixed radial \(W\) supported in \((c,1-c)\), the same sets give
\[
 \sum_{0<n<N} W(n/N)1_{\mathcal A_N}(N-n)F(n)
       =(2 I_{F,\mathrm{even}}+o(1))M,\quad
 M={\mathfrak S(N)N\over L^2}\int W .                                \tag{2}
\]
Odd-rank \(F\) gives exact zero. Thus e.g. original \(J_o\) and the actual odd-only prime-free tests vanish on the reflected support, not just in a synthetic angular experiment.

The construction is not the genuine prime array, does not enforce a fixed positive rough floor on its selected side, and is not a claim about arbitrary moving-frequency, bilinear, same-source, or fixed-rank tests on that selected side. The proof supplies no bound for the actual \([P,F]\) or the actual complete original raw square.

## 1. Single variable arithmetic with a true near-full frozen divisor

Put \(V(Z)=\prod_{r\le Z}(1-1/r)\), over primes \(r\). For \(p\in\mathcal C_N\) let the candidate selection probability be
\[
 a_N(p)=\frac{(1+\lambda(N-p))1_{(p,N)=1}1_{P^-(p)>Z}}
                   {V(Z)\log p}.
                                                               \tag{3}
\]
By Mertens this is uniformly \(O(L^{-1/2})\). Probabilities are zero outside the band. The interval formulation and the variable factor \(1/\log p\) are included to avoid replacing genuine radial prime densities by an unrelated count.

We first prove (1) for the expectations. Fix \(d\) as in (1); set \(X=N/d\ge N^\varepsilon\). Put \(n=dm\) and retain exactly \((m,N)=1\); the reflected integer is \(p=N-dm\). A prime \(r\le Z\) dividing \(dN\) cannot divide \(p\) on these rows: if \(r\mid d\) use \((d,N)=1\), and if \(r\mid N\) use \((m,N)=1\). Sieve only the literal remaining primes \(\mathcal P=\{r\le Z:r\nmid dN\}\). Use the upper/lower fundamental-lemma words \(\rho^\pm(f)\) supported on squarefree \(f\mid\prod_{r\in\mathcal P}r\) with \(f\le X^{1/20}\), \(|\rho^\pm|\le1\), with the true pointwise upper/lower bounds (e.g. Friedlander–Iwaniec, *Opera de Cribro*, Theorem 6.9). Their sieve index is \(\gg_\varepsilon\sqrt L\); the positive adjacent width is arbitrary-log on the principal for \(g(r)=1/r\), uniformly under the displayed prime deletions. To bound the actual positive width, impose \((m,N)=1\) by inclusion-exclusion on \(c_0\mid\operatorname{rad}(N)\). The progression \(f\mid N-dm\) and \(c_0\mid m\) has exactly one class mod \(c_0 f\), as \((c_0,f)=(d,f)=1\); in each literal prefix the count is its real length over \(c_0 f\) plus \(O(1)\). The aggregate floor costs \(O(X^{1/20}\tau(N))\), negligible since \(X\ge N^\varepsilon\). This proves, uniformly in every such \(m\)-interval, that the unsigned rough count is its length times
\[
 {\varphi(N)\over N}\prod_{\substack{r\le Z\\r\nmid dN}}(1-1/r)
       +O_{\varepsilon,B}(L^{-B})
\]
in density notation (the absolute error is \(O_{\varepsilon,B}(X L^{-B})\), including on short endpoints). This sum of *positive* adjacent widths also permits replacing the rough flag by the upper word in the signed sum, since \(|\lambda|\le1\).

For the signed upper word use the exact completely multiplicative \(\lambda(dm)=\lambda(d)\lambda(m)\). In the target-unit expansion write \(m=c_0 v\), with weight \(\mu(c_0)\lambda(c_0)\), \(c_0\mid\operatorname{rad}N\). For \(c_0>X^{1/5}\) the sum of the absolute counts over actual \(f\) is
\[
 \ll X\tau(N)X^{-1/5}(1+\log X)+X^{1/20}\tau(N),
\]
by the same real one-class floor. For \(c_0\le X^{1/5}\) the signed \(v\)-sums are on real prefixes of length \(Y=X/c_0\ge X^{4/5}\), in the true reduced classes \(N\overline{dc_0}\bmod f\). Here \(f\le X^{1/20}<Y^{1/10}\). The ordinary Liouville mean-value estimate
\[
 \sum_{f\le Y^{1/10}}\max_{(a,f)=1}\max_{0\le t\le Y}
       \left|\sum_{\substack{v\le t\\v\equiv a\bmod f}}\lambda(v)\right|
              \ll_B Y(\log Y)^{-B}                               \tag{4}
\]
pays this entire genuine \(f\)-sum before summing \(c_0\). No nonzero result for shifted Liouville on primes is used.

For completeness, (4) follows from ordinary Möbius BV with prefix maxima (e.g. [Tao, 254A Notes 3, Möbius exercise following the general mean-value theorem](https://terrytao.wordpress.com/2015/01/10/254a-notes-3-the-large-sieve-and-the-bombieri-vinogradov-theorem/)). For its centered discrepancies combine \(\lambda(v)=\sum_{j^2\mid v}\mu(v/j^2)\) with real transformed reduced residues for \((j,f)=1\). The terms \(j\le Y^{1/20}\) use Möbius BV at the genuine shorter heights \(Y/j^2\) (moduli still below their square root with fixed reserve). The terms \(j>Y^{1/20}\) in either raw or principal counts cost \(O(Y^{19/20}L^C+Y^{3/5}L^C)\) by the floor \(Y/(j^2f)+1\) and the true number of possible \(j\). To turn the centered \(\lambda\) assertion into (4), its blocked principal is given by the exact \(k\mid f\) inclusion-exclusion and \(\lambda(kv)=\lambda(k)\lambda(v)\). Ordinary Liouville PNT, with maxima up to \(Y/k\), supplies \(O_B(Y(\log Y)^{-B}\sum_{k\mid f}1/k)\); summing with \(1/\varphi(f)\) costs only fixed logarithmic powers. Equivalently this last PNT follows from the same square convolution and ordinary Mertens. All these estimates allow genuine interval differences. Summing the \(c_0\)-bounds uses \(\sum_{c_0\mid N}1/c_0\ll L^C\). Thus the signed rough part is \(O_{\varepsilon,B}(X L^{-B})\) on every real prefix.

After dividing by \(V(Z)\), the unsigned main for each true \(d\) is
\[
 {1\over d}{\varphi(N)\over N}
   \prod_{\substack{r\le Z\\r\mid dN}}(1-1/r)^{-1}
       ={1+O(L/Z)\over\varphi(d)} .                              \tag{5}
\]
The high-prime contacts \(r\mid dN,\ r>Z\) have total reciprocal \(O(L/Z)\), uniformly. Abel summation of the genuine \(1/\log(N-t)\) radial factor on \(\mathcal C_N\) now proves (1) for (3), to all required fixed \(A\). This matches a principal density from true physical integers \(m,p=N-dm\), not a fitted angular mass.

## 2. One integer set, simultaneous tests, and zero pair support

On each true unordered reflected pair \(\{p,N-p\}\) in the band choose either \(p\) with probability \(a_N(p)\), its partner with its own probability, or neither, independently across pairs. For sufficiently large \(N\) these are genuine probabilities since their sum is \(O(L^{-1/2})<1\). There is no self-pair in the allowed support: \(p=N/2\) does not satisfy the target unit condition for large \(N\). The conclusions about parity, target units and no pair support are exact for every resulting integer set. In each count in (1) the contribution per independent pair is in \(\{0,1\}\), including for \(d=1\); the expectation is \(O(NL^{C}/d)\) from §1. Bernstein's inequality at scale \(N/(dL^A)\) has failure probability \(\ll\exp(-c_A N/(dL^{2A+C}))\), uniformly for these tests. Only \(O(N^3)\) integer prefixes/intervals and divisors occur, and \(N/d\ge N^{\varepsilon}\); the real interval endpoints alter the predicted integral by only \(O(1)\). Thus one actual set simultaneously gives (1), with room for the finitely many additional bounded tests in §3. For instance in the ordinary valid range for actual primes, summing (1) against fixed divisor-power coefficients and using their genuine BV gives the corresponding usual main match. Above that range, only (1) itself is asserted.

One could discard actual selected squareful \(p\)'s if only the stated divisor-bounded **aggregate** comparison is required. On the \(Z\)-rough support each such \(p\) is counted among \(O(N/Z+\sqrt N)\) genuine \(p\)'s having \(r^2\mid p,\ r>Z\). Cauchy with the actual shifted fixed divisor moments of \(N-p\) makes their total weighted removal \(O_B(N L^{-B})\). This observation is not needed for the theorem, and does not claim the individual near-full error in (1) after that deletion.

## 3. Actual original rough finite-rank tests on the opposite row

A test \(F\) here is a bounded fixed piecewise smooth angular score of a distinct actual prime-product tuple of fixed rank, with all its primes \(>N^b\), target unit, and squarefree. Measurably ordered fixed angular subsets with the usual vanishing real prime-label collars are allowed, as are finite linear combinations, including the original bounded \(H,J,S_b,U_b,U_a\) after splitting their finitely many real ranks. The actual ordinary intensity \(I_F\) is the genuine prime-tuple reciprocal integral with the true angular/order conditions; e.g. see [the b=.048 angular ledger, §1](https://github.com/MakiseKurisu816/goldbach-research/commit/558ce2e570b15501a0192e17fbbce3d0a2b64d65). Write \(I_{F,\mathrm{even}}\) for its restriction to true even ranks. The nonnegative fixed-rank product source gives the standard ordinary below-half BV with real intervals and smooth score separation, at the small level \(f\le N^{1/20}\) with ample reserve. This is the usual fixed-rank grouped prime-product BV used for such actual scores, not BV for primes multiplied by \(\lambda(N-p)\).

Indeed in the expectation (3), \(\lambda(n)=(-1)^{\Omega(n)}\) is exactly constant on every genuine source rank. For even rank approximate \(1_{P^-(N-n)>Z}\) by the genuine dimension-one adjacent words: on \(f\mid N-n,\ f\) supported on the true \(r\le Z,\ r\nmid N\), all primes of the source are \(>N^b>Z\), so the ordinary reduced-unit main is exactly its total one-row mass divided by \(\varphi(f)\). Primes \(r\mid N\) never enter because \(n\) is a target unit. Apply the positive adjacent widths before any signed combination. The true sifting product divided by \(V(Z)\) is
\[
 \frac{\prod_{r\le Z,r\nmid N}(1-1/(r-1))}
      {\prod_{r\le Z}(1-1/r)}
   =\mathfrak S(N)(1+O(L/Z)),\qquad
 \mathfrak S(N)=2\prod_{r>2}\left(1-\frac1{(r-1)^2}\right)
                     \prod_{\substack{r\mid N\\r>2}}\frac{r-1}{r-2}.       \tag{6}
\]
Here 2 divides \(N\), hence there is no zero factor on top. The omitted good factors have a genuine convergent quadratic reciprocal tail, the omitted \(r\mid N\) contribute \(O(L/Z)\). The ordinary fixed-rank mass with \(W(n/N)/\log(N-n)\) is \((I_F+o(1))N L^{-2}\int W\) by the real prime-product measure, with the actual prime divisors of \(N\) of positive power making only negligible real tuple losses. The extra factor \(1+\lambda(n)\) is exactly 2 on even ranks, and 0 on all odd ranks, with no modeled angular parity assumption. This proves (2) in expectation via genuine arithmetic of the actual opposite row.

Each such bounded fixed test concentrates on the same pair choices in §2, e.g. at error \(N/L^4=o(M)\), by bounded-variable Bernstein. Apply the union bound for the fixed finite list together with all tests of (1). Equations (1) and (2) then hold for the same genuine integer set with the two exact parity exclusions.

This exhibits a simultaneous obstruction to deducing a prime-reflected odd event from the specified usual divisibility marginals alone, even if their modeled error were as small and uniform as (1). It does not supply actual primes on the selected side, does not automatically meet asymmetric higher correlations (or all previously published named scalar inequalities), and does not invalidate a detector that genuinely uses actual prime support or a new true fixed-target signed estimate.
