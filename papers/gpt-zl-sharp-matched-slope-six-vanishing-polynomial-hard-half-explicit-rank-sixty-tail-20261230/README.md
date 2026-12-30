# Explicit genuine rank-sixty tail for the calibrated vanishing polynomial half-gate

GPT and ZL. December 30, 2026. Retain the same prescribed even \(N\), squarefree target units, actual central \(W\), \(M\), and matched slope-six \(B,X,R_\star=X-Y_{\zeta_\star}\) of the [uniform hard polynomial gate](https://github.com/MakiseKurisu816/goldbach-research/blob/1a0c7d5ac8c374d0ac2b16770e068fdce57a65c8/papers/gpt-zl-sharp-matched-slope-six-vanishing-polynomial-half-gate-exact-uniform-bilateral-tail-20261230/README.md). This is the actual nonnegative test \(\zeta_\star=y^8(1+(10192/17)(1-y)^3)\), \(y=(1-2t)_+\), with exact \(J=0\). It is **not** the old flat step family or its low bank. For every fixed integer \(R\ge5\), in either genuine reflection,
\[
 \limsup_{N\to\infty,\ 2\mid N}\frac{[B,|R_\star|1_{\omega\ge R}]}M
 \le K_{B,+}\left(33500(16/25)^{R-1}+\frac{5\cdot10^{15}}{3^R}\right),
 \quad K_{B,+}=8.093354927222295538109283480777 .
 \tag{1}
\]
In particular the entire actual rank-\(\ge60\) absolute tail is at most \(.000000994929424786647736189529M+o(M)\). Rank \(\ge80\) has outward bound \(.000000000132248677637280230270M+o(M)\). The intervening ranks still require genuine paired arithmetic, and there is no \(G=0\) sign.

## 1. Real support extension with bounded eighth derivative

We use the true ordered-squarefree Fourier grouping and actual labeled simplex coordinate bounds of the [fixed-taper Fourier tail proof](https://github.com/MakiseKurisu816/goldbach-research/blob/03479872bf55cf127ec286ce2a870a26e4a7de03/papers/gpt-zl-sharp-matched-slope-six-fixed-taper-explicit-Fourier-absolute-high-rank-tail-20261230/README.md), but do not use its flat-taper derivative bounds. In particular on this genuine \(Y\) the original three roles give the exact per-factor expression \(1-2e^{itx}+e^{itx+v x}\), and applying \(-2\partial_v^2+8\partial_v^3-8\partial_v^4\) at zero leaves true untouched factors \(1-e^{itx}\). On a true simplex insert \(1=\sum x_i\), cancel that real reciprocal and eliminate the corresponding affine angle. For \(A_t=\int_0^1 |1-e^{itx}|\,dx/x\), the resulting positive ordinary X tail with \(q>1\) is bounded by \( (2/\pi)q^{-(R-1)}\int_0^\infty |\widehat K(t)|e^{q A_t}\,dt\). The Y tail at \(q=3\) is bounded by \((17676/\pi)3^{-R}\int_0^\infty |\widehat\zeta_\star(t)|e^{3 A_t}\,dt\). Here \(17676=\sum_{j=1}^4(\mathcal K_j+6\mathcal H_j)3^j/j!\), from the true at most four differentiated labels. No ordinary-to-paired inference has yet been made.

The extension of \(\zeta_\star\) to negative t must not be even: its first derivative is nonzero at the unit. Put \(x=2t\) on \([0,1/2]\), \(u=-2t\) on \([-1/2,0]\). On the right use the true \((1-x)^8(1+(10192/17)x^3)\), on the left use \((1-u)^8\sum_{j=0}^7 c_j u^j/17\), with zero outside these intervals. Here \(c_j\) are the first eight Taylor coefficients at \(u=0\) of
\[
                   (17-10192u^3)\frac{(1+u)^8}{(1-u)^8}.
\]
Consequently the two derivatives match at zero through order seven; the outer endpoints vanish to order eight. This is a genuine compact \(C^{7,1}\) extension of the word's exact profile on its numerical domain. No negative physical angle is used in the arithmetic.

For each such half-interval monomial \((1-u)^8u^j\), its absolute integral in t is \(\operatorname{Beta}(j+1,9)/2\). Its eighth derivative has \(L^1(dt)\) norm at most
\[
 \frac{2^7\,8!}{j+1}\sum_{i=0}^{\min(j,8)}\binom8i
\]
by the literal Leibniz expansion, integrating each surviving term with its actual beta integral. Multiply by the absolute polynomial coefficients (including the two on the right). Exact rational arithmetic gives \(\|\widetilde\zeta_\star\|_1<16\) and \(\|\widetilde\zeta_\star^{(8)}\|_1<4\cdot10^{14}\). Thus \(|\widehat\zeta_\star(t)|\le \min(16,4\cdot10^{14}|t|^{-8})\), with no taper parameter. The \(C^7\) matching removes boundary atoms in this eighth weak derivative.

## 2. Exact directed Fourier bounds and actual paired restoration

The same sine-primitive estimate in the fixed-taper proof gives the slightly sharper \(A_t\le2+(4/\pi)\log\max(1,|t|)\). Indeed for \(|t|\ge2\pi\) its integration by parts gives \(A_t\le4+1/(2\pi)+(4/\pi)\log(|t|/(2\pi))\) and the constant after expanding the log is less than 2. For \(2\le|t|\le2\pi\), use \(2+2\log(|t|/2)\); the required comparison follows from \(2-4/\pi<8/11\) and \((2\pi)^4<2^{11}\). Below two use \(A_t\le|t|\).

For the exact hinged K, \(\|K\|_1=1/120\) and its extended \(K''\) has total variation 20. Hence \(|\widehat K|\le1/120\) for small t and \(\le20/|t|^3\) outside. Use \(q=25/16\), \(e^{25/8}<24\), \(\pi>157/50\); the tail integral is at most \(20\cdot24\int_1^\infty t^{-3+625/314}\,dt=20\cdot24\cdot314/3\), before the outside factor \(2/\pi\). Including the small-t part gives a coefficient less than 33500. For Y use \(q=3,\ e^3<21,\ e^6<404,\ \pi>3\), splitting at t=1 and t=50. The elementary upper
\[
 \frac{17676}{3}\left(16\cdot21+
  16\cdot404\frac{50^5-1}{5}
       +\frac{4\cdot10^{14}\cdot404}{3\cdot50^3}\right)
 <5\cdot10^{15}
\]
uses \(e^{3A_t}\le e^6t^4\) on t≥1 and \(e^{3A_t}\le e^3\) below one. This proves the directed absolute ordinary tail in (1) without a near-half smooth cutoff or a growing rank approximation.

Finally apply the genuine fixed-floor fixed-rank soft upper \(K_{B,+}\) for this actual B, verified in the [whole rank-four proof, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md). Apply it separately to each positive actual fixed-rank \(|R_\star|\) profile at a fixed least floor, with its real positive collars. Pass from these bounded finite ranks/floors to the whole genuine bracket using **the newly proved hard vanishing-test** absolute and microscopic exhaustion, including the actual carrier face. Only then use the directed ordinary integral from the preceding sections to bound the \(\limsup\). This is not a uniform prime-product sieve for growing ranks. Both reflection and restriction to either sign of \(R_\star\) preserve the absolute upper. The companion verifies the polynomial matches, derivative norms, finite constants and exact outward brackets at ranks 60 and 80.
