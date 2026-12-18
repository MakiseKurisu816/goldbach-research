# Native flat midpoint: the signed least-factor band is carried by one literal tag

**GPT and ZL.** Use the exact [flat degree-five detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md) and its original squarefree target-unit support, central weights and fixed even target. Write \(L=\log N\), \(z=e^{\sqrt L}\), \(M=\mathfrak S(N)J_N\), fix \(\alpha>1\), and put \(Y=z^\alpha\). For each true row \(n\) let \(A(n)\) be the product of **all** its primes in \((z,Y]\). Uniformly over all bounded tests \(|F|\le1\) of the literal product \(A(n)\), including tests depending on \(N\),
\[
 \frac{[P,R\,1_{A>1}F(A)]}{M}
 =
 60\sum_{z<q\le Y}\frac{\log q}{Lq} F(q)+o_{\alpha,w}(L^{-1/2}).
 \tag{1}
\]
In particular, the signed sum of true rows with exactly one such tag is \((60(\alpha-1)+o(1))M/\sqrt L\); the signed sum over rows with two or more is \(o(M/\sqrt L)\) even with arbitrary bounded tests of their literal tags. This is a same-target distribution of signed contributions, not a statement about the absolute multiple-tag mass or about the remaining high rows.

## 1. Small changes on the actual rows

Put \(t=L^{-2/5}\). Multiply \(C(v)\) by a smooth cutoff in \((1/2-v)/t\) that equals zero for argument at most \(1/2\) and one for argument at least 1, and call the result \(C_t\). The difference is a linear combination of compact rescaled profiles \(t^3 f_3((1/2-v)/t)\) and \(t^5 f_5((1/2-v)/t)\), with \(f_j(s)=s_+^j(1-\chi(s))\). Their fourth derivatives are finite measures with uniformly bounded scaled norms. In particular the Fourier bound for the difference is \(O(t^4(1+t|\xi|)^{-4})\). The positive actual arithmetic Fourier envelope in the [native rank-reduction proof](fixed-even-flat-native-rank-reduction.md), with rank absorption parameter \(\lambda'=1.05\), bounds its absolute prime cross by
\[
 O\bigl(M(t^{\,3-4\lambda'/\pi}+L^{\lambda'-3})\bigr)=o(M/\sqrt L).
\]
Here integrate the envelope \((2+|\xi|)^{4\lambda'/\pi}\) up to \(L\), and \(O(L^{\lambda'})\) above \(L\). This is an upper before multiplying by any chosen test.

Restrict the actual medium product to \(\log A/L\le t/8\). If it fails, choose a literal subproduct \(f\mid A\) whose exponent first crosses \(t/8\), so it is at most \(t/8+\alpha/\sqrt L\). The number of affected integers is at most \(N\sum_f1/f\ll_\alpha N e^{-c_\alpha L^{1/10}}\): use Rankin at \(1/\log Y\), with \(\sum_{z<q\le Y}1/q=O_\alpha(1)\) in the positive Euler product. Divisor moments and Cauchy–Schwarz make the effect of the discarded true rows \(o(M/\sqrt L)\) with the original and modified detector. The squarefree and target-unit gates can be relaxed only on the actual rough physical rows while counting, with the standard \(O(NL^C e^{-c\sqrt L})\) divisor-weighted error: an offending squared prime or target prime exceeds \(z\). Keep \(A,D\) squarefree and target units in the genuine progression argument. Central opposite primes dividing \(N\) likewise cost \(N^{o(1)}\).

## 2. Actual progression and weighted main

The genuine row is \(n=A c\) with \(c\) \(Y\)-rough, so \(A\) is unique; the actual logarithmic divisor weight on these composite rows is
\[
 R_t(n)/w(n/N)=-\sum_{D\mid c}\mu(D)\sum_{U\mid A}\mu(U)
                       C_t(\log(UD)/\log n).
\]
Since \(C_t\) vanishes above \(1/2-t/2\), every possible term has \(D\le N^{1/2-t/2}\). Use genuine \(p=N-ADk\) prime progressions to sift the free \(k=c/D\) to \(Y\). A finite even/odd Bonferroni comparison with orders around \(K\log L\) has squarefree label \(\ell\le Y^{K\log L+O(1)}\le N^{t/8}\). It is disjoint from \(D\). At primes dividing \(A\) the local density for \(\ell\) is \(1/q\), as follows from the exact \(\phi(AD\ell)/\phi(AD)\); at all other primes not dividing the target it is \(1/(q-1)\), and target roots contribute no central prime. The actual prime moduli \(AD\ell\le N^{1/2-t/4}\) are safely inside the weighted Bombieri–Vinogradov range. The Bonferroni inequalities can be used for each signed term after splitting signs. Coefficients, the number of assignments to \(A,D,\ell,U\), and all radial weight variation are fixed divisor powers times bounded smooth constants. In particular the radial derivative from \(C_t\) is uniformly bounded, because its transition occurs at a cubic zero. The bounded test \(F(A)\) does not depend on the radial coordinate once \(A\) is fixed. Weighted maximal BV therefore pays the complete progression discrepancy with arbitrary log precision. In the numerical local model the gap is bounded by the next elementary symmetric sum \((\sum_{q\le Y}2/q)^r/r!\) at \(r\asymp K\log L\), enough after all unsigned reciprocal divisor weights. It is not an independence assumption on arithmetic candidate rows.

Dropping contacts at the forced primes \(q\mid A\) in the *main* costs \(O(L^C/z)\), as does replacing \(\phi(AD)\) by \(AD\): all their primes exceed \(z\) and there are \(O(\sqrt L)\) actual possible marks. The free sieve density is \(V_N(Y)=(1+o(1))e^{-\gamma_{\rm E}}\mathfrak S(N)/\log Y\). After division by \(AD\), the prime density is \(1/\log(N-n)\); the original physical weight is \(W(n/N)\). The remaining sums in \(D\) are signed reciprocals of the genuine \(Y\)-rough integers.

## 3. Signed harmonic and literal singleton law

For \(D\) squarefree, \(Y\)-rough and coprime to \(N\), the reciprocal Dirichlet series is \(B(s)=H(s)/\zeta(1+s)\), where
\[
 H(s)=\prod_{q\le Y\ {\rm or}\ q\mid N}(1-q^{-1-s})^{-1}.
\]
The \(q\mid N\) factors above \(Y\) have negligible effect in the small contour and at zero. The [native calibration Perron contour](../papers/gpt-zl-binary-flat-positive-native-calibration/README.md) applies with height \(\exp(c_0\sqrt L)\), shift \(-c/\sqrt L\), and arbitrary log precision uniformly over reciprocal partial sums at any hard reference \(X\in[N^{.48},N^{.51}]\). This uses the same standard zeta zero-free region; \(\alpha\) is fixed and \(H(s)\) is bounded by a fixed log power there. The zero at 0 gives \(B(0)=0\); \(B'(0)=H(0)\sim e^{\gamma_{\rm E}}\log Y\) and \(B^{(j)}(0)\ll_\alpha H(0)(\log Y)^{j-1}\) for \(1\le j\le5\).

Apply the log-moment formula initially at \(N^{.48}\), where the cutoff is identically one for every capped \(U\) on the central support. Below this point \(C_t\) is the uncut polynomial \(C_0(v)=1-30v^2+100v^3-120v^4+48v^5\). Above the reference, the zero of \(B(0)\) and uniform partial summation make the \(C_t\)-weighted tail negligible to arbitrary log order; its variation as a function of \(\log D/\log n\) is bounded uniformly. Thus the moment expansion at the genuine radial logarithm \(\log n\) uses \((-1)^j B^{(j)}(0)/(\log n)^j\) times \(C_0^{(j)}(\log U/\log n)/j!\). The \(j=0\) term vanishes. All these errors remain uniform after the absolutely summed \(A,U\) labels.

The \(j=1\) term has positive factor \(B'(0)\) for \(R_t=-S_t\). Its main normalization is \((1+o(1))\mathfrak S(N)W(n/N)/(\log n\log(N-n))\). For \(A=q\), the literal difference \(C_0'(0)-C_0'(\log q/\log n)\) equals \(60\log q/\log n+O_\alpha(L^{-1})\). More generally, for every nonempty true \(A\), the alternating difference of any \(C_0^{(j)}\) is bounded by a constant times \(\prod_{q\mid A}\log q/\log n\), and vanishes if \(\omega(A)>5-j\). This is the iterated fundamental theorem of calculus on the capped interval. Since
\[
 \sum_{z<q\le Y}\frac{\log q}{Lq}=O_\alpha(L^{-1/2}),
\]
all \(j=1\) terms with multiple tags have absolute reciprocal main \(O_\alpha(L^{-1})\). Higher derivatives each carry a further factor \(O_\alpha((\log Y/L)^{j-1})\), so even including the singleton terms they are \(O_\alpha(L^{-1})\). The literal tag \(q\) dividing \(N\) can be restored in the resulting sum at \(O(L^C/z)\) cost. All singletons eventually satisfy the cap; replace the physical \(\log n\) in their last angle by \(L\) at negligible relative cost. The remaining genuine radial integral is exactly \(J_N\), which completes (1).

Subtracting the strip from the [native full cross](../papers/gpt-zl-binary-flat-positive-native-calibration/README.md) gives \([P,R\,1_{P^->Y}]=G_w-(60\alpha+o(1))M/\sqrt L\). In particular the multiple-tag negligible net cannot serve as a separate debit elsewhere, and the remaining one-target sign lower is still unproved.


## 4. Two literal configurations at the same target

For fixed \(\alpha,\beta>1\), put \(A_\alpha(n)=\prod_{z<p\le z^\alpha,p\mid n}p\), and let \(U_{\alpha,F}=R\,1_{A_\alpha>1}F(A_\alpha)\). Define \(\mathcal Q_\alpha(F)=\sum_{z<q\le z^\alpha}F(q)\log q/q\). The two-arm version is
\[
 [U_{\alpha,F},U_{\beta,G}]
  =\frac{3600M}{L^2}\,\mathcal Q_\alpha(F)\mathcal Q_\beta(G)+o_{\alpha,\beta,w}(M/L),
 \tag{2}
\]
uniformly over both arbitrary bounded tests. In particular, the entire signed leading two-sided band comes from literal singleton against literal singleton, with no assertion of arithmetic independence.

Here the larger error of separate one-arm smoothing must **not** be used. Keep the true \(C\) on both sides. Restrict both literal medium products by the same \(t/8\) cap from Section 1; the discarded physical pairs have a divisor-weighted power-log negligible cost by the integer support estimate and fourth divisor moments on the line. Apply the genuine [two-arm native calibration](fixed-even-flat-two-arm-native-calibration.md) with moduli \(AD\ell\) and \(BE\ell'\), where \(A,B\) are the two literal tags (now products), \(D,E\) the opened free divisors, and the disjoint low labels \(\ell,\ell'\) are as there. The caps make both moduli at most \(N^{1/2+o(1)}\) even with the exact clipped edges. A shared true prime of the two fixed divisibility products on actual rows would divide \(N\), impossible for target-unit marks. At primes of the tags, low mask roots on the opposite arm are impossible off the target; on their own arm the repeated cofactor prime can be discarded by the negligible genuine square count before expanding. Remove these local contacts only in the reciprocal main, with error \(N L^C/z\); a shared prime between marks pays \(1/p^2\), and a changed low root at a fixed tag pays \(O(1/p)\) uniformly \(p>z\). Radial freezing on log-fine cells uses uniform Lipschitz \(C\), bounded actual divisor moments, and then Poisson/BC with the exact tag coefficients. Separate signs before comparing the upper and lower joint masks. The absolute harmonic norms are fixed log powers, so the Bonferroni gap and the nonzero modes have precision \(o(M/L)\).

In the zero mode use the signed independent \(/D,/E\) harmonics only there. Tail partial summation above \(N^{.48}\) now uses the clipped polynomial itself, with bounded variation and the same uniform Perron prefix. The calculation in Section 3 is unchanged for each radial argument. The local joint density has main \(e^{-2\gamma_{\rm E}}\mathfrak S(N)/(\log z^\alpha\log z^\beta)\). Each tested arm's harmonic is carried by its linear derivative singleton term, with multi-tag and higher-derivative sums smaller by \(O_{\alpha,\beta}(L^{-1/2})\); the leads are \(60e^{\gamma_{\rm E}}\log z^\alpha\,\mathcal Q_\alpha(F)/(\log n)^2\) and the corresponding term for the other arm. Restoring the physical radial integral gives (2). The comparison does not cover two high rows or sign their complement.
