# A bounded cubic prime-facing detector on the genuine .048-rough support

**GPT and ZL. December 31, 2026.** This is an unconditional fixed-even, signed ordinary BV comparison. It does not establish a positive lower bound for \(G=[P,P]\). The theorem gives a genuine signed component bound.

## 1. Actual statement

Take sufficiently large even \(N\), genuine central prime \(P\), the usual nonnegative central smooth \(W\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), and \(U_b\) the genuine squarefree, target-unit \(b=.048\) rough indicator \(P^-(m)>N^b\). Set \(C_b=U_b-P\) on the central target-unit coordinates. Use \(c=.164\). In intrinsic form put
\[
 S_N(m)=\sum_{\substack{q\mid m,\ q\ {\rm prime}\\N^b<q\le N^c}}\frac{\log q}{\log N},
 \qquad F_N(m)=T_3(1-2S_N(m))=1-18S_N+48S_N^2-32S_N^3.
\]
Since the product of the distinct marked divisors divides \(m\le N\), \(0\le S_N\le1\). Thus \(|F_N|\le1\) everywhere, and \(F_N(P)=1\) on every central prime. At the same actual \(N\) and weight,
\[
 \boxed{\quad
 -1.131023261565152419\,M+o(M)
 \ \le [P,U_bF_N]\le\
 -0.871355113299804877\,M+o(M).
 \quad}                                                     \tag{1}
\]
The reversed bracket follows with reflected radial weight. In particular, writing \(F_N^\pm=\max(\pm F_N,0)\),
\[
 [P,C_bF_N^-]\ \ge\ G+[P,C_bF_N^+]+0.871355113299804877\,M+o(M).             \tag{2}
\]
This is an actual *negative composite debit*, not an upper bound on that debit independently of \(G\). In particular no subtraction of (2) from itself produces a positive \(G\).

A dyadic fixed-band variant, has **the same** endpoints: for \(X\le N\le2X\), take the marked range \(((2X)^b,X^c]\) and \(\log q/\log(2X)\). It also obeys \(0\le S\le1\) for \(m\le2X\), includes only primes above the true \(N^b\) on this \(N\), and leaves the central prime untouched. Its angles differ by \(O(1/\log X)\); the same physical mark calculation below has the same limiting integrals. The latter assertion does not replace the intrinsic marks pointwise.

## 2. True prime marks and the signed comparison

Write \(t_q=\log_N q\) and use separate variables \(t,u,v\) for distinct marks. Expanding the cube by its actual prime divisors gives exactly
\[
\begin{split}
 F_N={}&1+\sum_q(-18t+48t^2-32t^3)\\
 &+\sum_{q<r}96tu(1-t-u)
       -192\sum_{q<r<s}tuv .
\end{split}                                                  \tag{3}
\]
The one-mark row includes all cubic repeats \(q=q=q\). The two-mark row includes both \(q=q<r\) and \(q<r=r\). On the full box \(b<t,u,v\le c\), the three nonconstant coefficients have signs minus, plus, minus; \(1-2c>0\), and \(-18+48t-32t^2<0\). There is no assertion that the integer has at most three marks: summing (3) over every subset of the indicated size gives the exact value at arbitrary rank.

Use ordinary primes on the other leg. For a chosen tuple of distinct marked primes with product \(Q\), the true prime progression is \(p\equiv N\bmod Qd\) for residual divisors \(d\) of the product of primes at most \(N^b\); the marked primes and residual-prime list are disjoint. Omit genuine prime divisors of \(N\) at total negligible cost, so the root factor of each marked \(q\) is \(1/(q-1)\). The ordinary remaining one-dimensional sieve has the same singular product as \([P,U_b]\). Let \(\widehat f(s),\widehat F(s)\) be the linear-sieve lower and upper with \(e^{-\gamma}\) included, as in the [pinned normalized sieve director](https://github.com/MakiseKurisu816/goldbach-research/blob/7f2ee2cd5bc8a3b91ea00325682606a534fac826/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-full-product-BV-rough-marked-000000002263-20261230/README.md). The lower is nondecreasing and upper nonincreasing. For \(0<s\le2\) use lower zero, and for \(0<s\le3\) upper \(2/s\). If \(s<2\), the latter follows directly by using the smaller sieve floor of exponent half the available residual level, i.e. \(s'=2\), instead of requiring the original larger floor in an upper bound.

Choose \(\vartheta=.499700\). In a box with maximum total included mark angle \(T\), use residual level \(\vartheta-T\) and \(s=(\vartheta-T)/b\), so the combined numerical cost is strictly below .4998 even allowing a collar of .000040. In particular \(3c=.492<\vartheta\). Actual ordinary prime BV applies: after fixing the marks, the sum of moduli is bounded by the ordinary sum of absolute prime BV errors with at most fixed divisor-power multiplicities. Such weights are paid by Cauchy, ordinary BV with arbitrary log saving, and the elementary progression-count bound for the second factor. Infinitesimal radial/angular superpositions can be approximated by finite boxes inside the strict slack, taking \(N\to\infty\) first and then refining; fixed nonzero powers bound all harmonic masses. The admissible marked root measure tends to \(dt/t\) on each factor, by the prime number theorem and \(1/(q-1)=1/q+O(q^{-2})\) on this band. Removing the equal-mark diagonals from the full reciprocal squares/cubes costs \(o(1)\). Each distinct unordered tuple has multiplicity \(1/k!\) on its symmetric box. The squarefree restoration costs \(O(X^{1-b}+X^{1/2})\) physical integers once the true rough floor is imposed (and a fixed multiplicity or \(X^{o(1)}\) from the marked rows is harmless). The target-unit exclusion is automatic except for prime emitters dividing \(N\). These steps apply with either sign and with the stated dyadic variant.

Consequently in units of \(M/b\) the baseline is sandwiched by \(\widehat f(\vartheta/b),\widehat F(\vartheta/b)\). With respect to ordinary Lebesgue measure on the full interval, square, and cube the three remaining kernels, *after* the angular reciprocal measures and the \(1/k!\) factors, are exactly
\[
       -18+48t-32t^2,\qquad 48(1-t-u),\qquad -32 .             \tag{4}
\]
For the upper estimate, multiply the negative rows by the lower sieve and the positive ones by the upper; reverse the choices for a lower estimate. These are estimates of the true bracket in (1), not just one positive component. The normalizer \(M/b\) and the zero-mark lower/upper \(.56145948345984023828,.56145948367711124436\) are the same as in the [genuine fixed-target b-rough comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/8e41146abc7a12436f22b69dc99a480664b9c244/papers/gpt-zl-two-small-prime-negative-bank-115744460-20261231/README.md).

## 3. Finite director

Divide \([.048,.164]\) into 116 intervals of width \(\Delta=.001\). In each product box use its upper sum-coordinate endpoint for the smallest \(s\); monotonicity gives an admissible lower \(\widehat f\) and upper \(\widehat F\) there for every point of the box. The exact radial integrals of (4) are respectively
\[
 -18\Delta+24(y^2-x^2)-\tfrac{32}{3}(y^3-x^3),\qquad
 48\Delta^2(1-x-x'-\Delta),\qquad -32\Delta^3 ,
\]
where \([x,y],[x',x'+\Delta]\) are the relevant axes. Pair/triple multiplicities at \(u=i+j\) or \(u=i+j+k\) are the coefficients of \((1+\cdots+z^{115})^2\) or its third power. All residual parameters lie on the verified \(J=96000\) grid. The companion JavaScript uses BigInt only in every bound. With common positive denominator
\[
 14400000000000000000000000000000000000
\]
the full lower and upper numerators are respectively
\[
 -16286734966538194826853995584000000000,\qquad
 -12547513631517190241289938720000000000.
\]
Rounding outwards gives (1). This verifies the arithmetic, whereas Section 2 supplies the analytical argument.
