# A genuine short-comparator lower for the original .048 negative-part square

GPT and ZL. 24 December 2026. Use the same prescribed even \(N\), actual target units and original squarefree \(N^{.048}\)-rough p5 carrier, original fixed nonnegative compact smooth radial \(W\), \(G=[P,P]\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). The bracket is the actual reflected sum, not an angular independence model. Let \(B_-\) be the full nonnegative negative part of the original \(R_{.048}\) on ranks two and three, zero on all other ranks. We prove the simultaneous actual bounds
\[
\boxed{
\begin{aligned}
[B_-,B_-]&\ge (1.76473146877542343718033951-o(1))M+\frac{625}{1024}G,\\
[B_-,B_-]&\ge (1.78857171930586503381460172-o(1))M+\frac{10000}{17689}G.
\end{aligned}}
\]
An alternate coefficient pair is \((1.71988121952064635069376035,\ 16/25)\). Take the maximum of the separate lower comparisons, not their sum. In particular this is a full lower on the same low-rank negative square, not an extra bank to add to a previous native/exterior negative-square lower. It gives no estimate on the signed cross with \(R_+\), the full signed raw square, or Goldbach. The auxiliary profile below does not alter the original weight \(R_{.048}\).

## 1. A lawful changed short profile

Use the general [short Selberg calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/df29237ea662b896e72af62bcf31671bf243f0c5/papers/gpt-zl-original-p5-pure-G-positive-short-Selberg-composite-square-criterion/README.md), which permits any fixed real smooth profile supported below \(1/4\) with value one at the origin. Put
\[
 d=.249980,\qquad \eta=.000005,\qquad \epsilon=2/5.
\]
Take \(\psi(u)=(1-u/d)(1-\epsilon u/d)\) for \(u\le d\), extending this polynomial through zero, and take \(\psi(u)=0\) for \(u>d\). Let \(K\) be a fixed even nonnegative smooth mollifier of integral one supported in \([-\eta,\eta]\). On the nonnegative axis put
\[
 \chi(u)=\frac{(K*\psi)(u)}{(K*\psi)(0)} .
\]
The denominator is \(1+\epsilon\int v^2K(v)\,dv/d^2\ge1\), so \(\chi(0)=1\) exactly. The support ends by .249985, strictly inside \(1/4\), and \(\chi\) is nonnegative. For \(u\ge .048\) the true upper envelope used in the companion is
\[
                         0\le\chi(u)\le \psi(u-\eta).                    \tag{1}
\]
Indeed \(\psi\) is nonnegative and nonincreasing on the whole relevant axis with \(u\ge-\eta\). In particular (1) is valid through the true mollification boundary without assuming a linear profile.

Write \(A_\chi(n)=1_{(n,N)=1}\sum_{d'\mid n}\mu(d')\chi(\log_n d')\), \(Q_\chi=A_\chi^2\), \(J_\chi=Q_\chi-P\), and \(c_\chi=\int_0^\infty\chi'(u)^2\,du\). The genuine \(J_\chi\) is nonnegative and prime-free on the central support, even for composite rows outside the original rough carrier. Cauchy using its support gives \(c_\chi\ge 1/(d+\eta)>4\). Jensen under \(K\), followed by the change of variable \(s=u-v\), gives exactly
\[
 c_\chi\le \frac{1+\epsilon^2/3}{d}
          +\frac{2\epsilon(1+\epsilon)\eta^2}{d^3}
          =:c_+ .                                                     \tag{2}
\]
In fact the unmollified half-axis integral is \((1+\epsilon^2/3)/d\). The polynomial lower-limit displacement \(\int_{-v}^0\psi'(s)^2\,ds\), interpreted with orientation, equals \((1+\epsilon)^2v/d^2+2\epsilon(1+\epsilon)v^2/d^3+4\epsilon^2v^3/(3d^4)\). The two odd contributions have zero expectation; the normalizing denominator only decreases the upper bound. The companion computes \(c_+\) as one exact rational, with its upward rounding displayed separately.

## 2. Actual overlap with the original negative part

For a fixed real \(\lambda>0\), put \(Z=\min(J_\chi,\lambda B_-)\) on the actual integer rows. Thus \(0\le Z\le J_\chi\) and \(Z\le\lambda B_-\). It is supported on true rank-two and rank-three original squarefree rough composites. Write \(I_Z\) for its genuine one-row angular intensity. The [short finite-rank source calibration, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md) gives
\[
                   [Z,Q_\chi]=[Q_\chi,Z]=(c_\chi I_Z+o(1))M .          \tag{3}
\]
That argument applies unchanged to this new fixed smooth \(\chi\): open its two literal divisor labels and use the true modulus \([d',e']\le N^{.49998}\), fixed-rank genuine product BV and exactly the same Mellin/Euler calculation of \(c_\chi\) for this profile. The true positive-power floor and reduced classes are retained. Angular approximation may be performed at fixed rank: the same positive genuine fixed-rank source paired with \(Q_\chi\) controls any bounded angular approximation error and the positive boundary collars. The own-angle floor and the original strict base-\(N\) floor differ by \(O(1/\log N)\) on the compact carrier, with zero leading angular mass in this boundary collar. No localized or growing-rank product distribution is used. For the second actual orientation use \(W(1-\cdot)\), which has the same integral.

On both real orientations, the general short theorem gives \([P,J_\chi]=[J_\chi,P]=c_\chi M-G+o(M)\) and \([J_\chi,J_\chi]=(c_\chi^2-2c_\chi)M+G+o(M)\). Since \(Z\le J_\chi\), (3) implies the actual cross lower
\[
                 [Z,J_\chi],[J_\chi,Z]\ \ge
                 (c_\chi(I_Z-1)-o(1))M+G .
\]
The elementary nonnegative product \([J_\chi-Z,J_\chi-Z]\ge0\), with the **same literal** complement on each arm, therefore gives
\[
 \lambda^2[B_-,B_-]\ \ge\ [Z,Z]\ \ge\
              (2c_\chi I_Z-c_\chi^2-o(1))M+G .                          \tag{4}
\]
There is no replacement of the true \(Z,Z\) pairing by an angle product in (4). If \(I_{\rm lo}<4\) is the directed lower below, then \(2c_\chi I_Z-c_\chi^2\ge2c_\chi I_{\rm lo}-c_\chi^2\ge2c_+ I_{\rm lo}-c_+^2\), since the latter quadratic is decreasing for \(c\ge4\).

## 3. Exact directed angular certificate on the original rows

In the [original p5 formulas](https://github.com/MakiseKurisu816/goldbach-research/blob/b6e788e53deb0fd28ae8b9249a5c31a405041e17/papers/gpt-zl-original-p5-actual-proper-lcm-E-core-L-mid-signed-DHR-0088514/recenter.md), the actual \(B_-\) score is \(1-C(x)\) on a true sorted pair \(x,1-x\), where \(C(x)=\{5(1-2x)^3-3(1-2x)^5\}/2\), and on a true sorted triple \(x,y,z\) it is \(60xyz(1-2(x^2+y^2+z^2))_+\). These are the full low negative ranks. The true fixed-rank one-row density is the ordered simplex measure \(d\mathbf{x}/\prod x_i\), by the terminal-prime PNT and reciprocal PNT in the remaining genuine prime slots. There is no factorial on an already ordered simplex.

* For a rank-two cell \(x\in[l,u]\subset[.048,1/2]\), the larger true angle exceeds the short cap. The true \(A_\chi\) is \(1-\chi(x)\). Consequently \(J_\chi\ge(1-\psi(l-\eta))_+^2\), and \(1-C(x)\ge1-C(l)\) by the exact monotonicity of \(C\). The denominator in the ordered density is at most \(u(1-u)\). Integrate these directed minima on each full cell of width .000010.
* For rank three use consecutive inward boxes of widths .000100 in \(x,y\) with lower endpoints \(x_0,y_0\), upper endpoints \(X,Y\), and literal \(z=1-x-y\le Z_0=1-x_0-y_0\). Accept only \(X\le y_0,\ Y\le(1-X)/2\), so the entire box is ordered. Let \(\Delta=1-2(X^2+Y^2+Z_0^2)\) and use the box only when \(\Delta>0\). On every such genuine triple, \(z<2/3\): otherwise \(x^2+y^2+z^2\ge(1-z)^2/2+z^2\ge1/2\). Therefore **every two-label sum** exceeds \(1/3\), and true \(z\ge1/3\) by ordering. No such pair or the largest singleton contributes to the short \(A_\chi\), so its exact value here is \(1-\chi(x)-\chi(y)\), with both true short singletons retained when present. The certified lower on \(J_\chi/(xyz)\) is \((1-\psi(x_0-\eta)-\psi(y_0-\eta))_+^2/(XYZ_0)\); if the lower on \(A_\chi\) is negative it is replaced by zero **before** squaring. The certified lower on \(B_-/(xyz)\) is \(60\Delta\), cancelling the actual product exactly. Integrate the minimum with \(\lambda\) applied to the second bound, over the whole accepted inward box.

Only nonnegative mass is omitted. The companion uses angle ticks \(10^{-6}\), scale \(10^{26}\) for masses and coefficients, and integer powers and divisions in every directed interval. It checks 45,200 rank-two cells and 6,103,280 ordered rank-three candidate boxes (4,548,757 with positive certified \(\Delta\) and short numerator). The one-row intensity lower for \(\lambda=32/25\) is \(2.44992517446644152200925477\), comprising \(1.82252346800191112138784296\) and \(.62740170646453040062141181\). For \(\lambda=133/100\) the corresponding lower is \(2.48225666318216888216930541\). Substitution of (2) into (4) after upward energy rounding only in the printed receipt proves the displayed pair of bounds; the actual calculation uses the unrounded rational energy upper. All \(o(1)\) statements are as \(N\to\infty\) uniformly over prescribed even targets, with the fixed profiles and radial \(W\) chosen first.
