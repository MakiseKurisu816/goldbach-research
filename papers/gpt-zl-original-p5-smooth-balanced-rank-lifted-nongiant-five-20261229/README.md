# The same smooth balanced residual: small-factor count lift through rank four and nongiant rank five

GPT and ZL. December 29, 2026. Retain the actual original fixed-even \(N\), its true \(b=.048\) rough low-rank \(Z=H+J\), positive radial \(W\), and the smooth balanced auxiliary \(A_\delta,B_\delta=A_\delta-P\) of the [complete mixed-calibration and genuine tail note](https://github.com/MakiseKurisu816/goldbach-research/blob/7b5704d22929034d5d4ad30711010041e92abd3a/papers/gpt-zl-original-p5-smooth-balanced-rank-lifted-composite-residual-20261229/README.md). Use precisely definitions (2)–(4) there, now with the **fixed** \(\delta=10^{-24}\). No existing bound on actual \([P,Z]\) is transferred to another detector. Let \(\mathcal L\) be true squarefree composites of ranks \(2,\ldots,4\), or of rank five with actual largest prime \(\le\sqrt n\). We prove
\[
             [(B_\delta1_{\mathcal L})_-,Z],
             [Z,(B_\delta1_{\mathcal L})_-]
                         \le (0.0000003+o(1))M .                \tag{1}
\]
Thus the same entire calibrated negative remainder can be localized to actual rank-five giants or true ranks \(\ge6\). In particular the actual unresolved negative rank-five possibility outside the paid strips has exactly four smaller primes each of own-angle \(<1/4\). This is a *replacement* for the previous rank-two/three strip estimate, not a new added positive correlation. No sign of the unpaid high ranks or Goldbach assertion follows.

## 1. Exact sharp comparisons, only off explicitly specified genuine strips

Write \(\beta=1/4\). If none of the actual nonempty proper subset angles is in
\[
       [\beta-3\delta,\beta]\quad\hbox{or}\quad [1/2-2\delta,1/2],
                                                                    \tag{2}
\]
the smooth coefficient (3) equals exactly the following ideal coefficient for each real divisor. Indeed the smooth \(\chi\) agrees with \(1_{t<\beta}\) off the first strip, \(g(t)=t\) below it and \(g(t)=1\) above it, and \(\psi(t)\) agrees with \(1_{t<1/2}\) off the second strip. The individual angles and all complementary subset angles in that real coefficient are included among the tested subset sums. No ideal approximation near a pole is asserted.

Call a true prime factor small when its own-angle is \(<\beta\). A nonunit admitted ideal divisor never contains any factor of angle \(\ge\beta\): its \(\chi(t)=0\), and in its marked sum either the chosen factor or the remaining product has angle \(\ge\beta\). For a subset \(S\) of only small factors with total \(t_S\), the nonnegative coefficient before the sign \((-1)^{|S|}\) is
\[
 w(S)=
 \begin{cases}
 1,&t_S<\beta,\\
 \displaystyle\sum_{i\in S:\ t_S-x_i<\beta}{x_i\over t_S},&
                      \beta<t_S<1/2,\\
 0,&t_S>1/2,
 \end{cases}
 \qquad w(\varnothing)=1 .
\]
The excluded strips include equality effects. In particular \(0\le w\le1\), every actual small singleton and pair has coefficient one, and multiples of large factors do not enter. If \(k\) is the actual small-factor count, this gives:

* For \(k=0,1,2\), \(A=1,0,0\) in the sharp comparison, respectively.
* For \(k=3\), \(A=1-3+3-w(\{1,2,3\})=1-w(\{1,2,3\})\ge0\).
* On rank four, \(k\le3\) because four angles each \(<1/4\) cannot sum to one. Thus all rank-four negative support is in (2), not just a selected favorable wedge.
* On rank five with \(k=5\), every pair of small factors sums to \(<1/2\); every triple and every larger proper subset has complement of at most two such factors and hence total \(>1/2\). Thus \(A=1-5+10=6\ge0\).

It remains to treat rank five with exactly four small factors and one larger actual prime. Write the four small angles \(a_i<1/4\) and their sum \(s\). On the stipulated **nongiant** sector this larger prime has angle \(1-s\le1/2\), so \(s\ge1/2\), and their entire four-fold product is beyond the half support. With \(w_3(S)\) denoting the actual triple coefficients, the exact sharp word is
\[
                   A=1-4+6-\sum_{|S|=3}w_3(S).               \tag{3}
\]
We claim the sum is at most three. Each actual triple has sum \(\ge s-1/4\ge1/4\). Its nonzero marked terms correspond to a qualifying small complementary pair of sum \(<1/4\), and always total at most one. On the four labeled vertices, no two disjoint pairs can both qualify, because the full small sum s is at least \(1/2\). A family of edges on four vertices with no disjoint pair is a subset of a star, or a subset of a triangle: if two share a center, any third not containing that center must connect their other two endpoints, and excludes edges to a fourth vertex. For a star only the at most three triples containing its center can qualify, so their sum is \(\le3\).

In the triangle case label its vertices \(a,b,c\) and the fourth d. The triangle triple has coefficient at most one. Each other triple contains exactly one qualifying pair from the triangle; its only possible marked contribution is \(d/(d+a+b),d/(d+a+c)\) or \(d/(d+b+c)\), with omission harmless if the true triple exceeds the support. Since the full small sum is at least \(1/2\) and \(d<1/4\), put \(u=a+b+c>d\). Then
\[
 {d\over d+a+b}+{d\over d+a+c}+{d\over d+b+c}
 \le \sum_{v\in\{a,b,c\}}{1\over 2-v/u}\le2 .
\]
The first inequality is the monotonicity in d before replacing it by u. The last follows from convexity on \([0,1]\) and the sum \(a/u+b/u+c/u=1\); explicitly \(1/(2-x)\le(1-x)/2+x\). This proves the claim and the nonnegativity of (3). The case with at most three small labels was already paid, and five small labels was positive. This is an exact nonnegative whole comparison on all true nongiant rank five off the actual subset strips, not an assumption about rank-five prime pairs.

## 2. The true full ordinary strip cost, including arbitrary tiny factors

We bound all those strips by genuine ordinary intensities of the **smooth** \(A_\delta\), not of a discontinuous ideal defect. From the argument of §4 of the accompanying note, each actual smooth unsigned divisor coefficient in (3) is at most one: both \(\chi\) factors are at most one, and \(\sum_{p\mid d}x_p/t_d=1\). Thus on genuine rank \(r\le5\), \(|A_\delta|\le2^r\le32\). A one-smallest-mark finite difference in the first smooth term and in the marked terms not using that mark uses the bounds \(8/\delta\) for \(\Phi'\) and \(36/\delta\) for the marked inner derivative; the marked term using it has its actual outside factor x and at most \(2^{r-1}\) other signed terms, each with kernel at most five. For every \(r\le5\), this yields the conservative global bound
\[
                   |A_\delta|\le\min(32,500\min_i x_i/\delta).
                                                                    \tag{4}
\]
These are fixed-\(\delta\) actual score bounds, not an assumed angular cancellation in a very small least-angle region.

Use the full labeled simplex, dividing by its true \(r!\) for the genuine ordinary intensity (we may drop this normalization in the upper direction). For any particular nonempty proper subset S with sum s in (2), choose an actual largest label from S and an actual largest label from its complement. Since \(\delta\le10^{-3}\), \(s>.24\), \(s\le.5\), \(1-s\ge.5\), and \(r\le5\), the two positive angular denominators are at least \(.24/5\) and \(.5/5\), respectively; their inverse product is less than 500. The number of possible choices is at most \(r^2\le25\); the sectors of equal sizes may be assigned a fixed tie priority. At each real s freeze these two reconstructed actual angles by using the genuine other \(r-2\) coordinates. The linear change from a free simplex coordinate among the chosen pair to s has determinant of modulus one. There is no independent fictitious pair: all actual interval restrictions may be enlarged to \([0,1]\) on the remaining \(m=r-2\) free coordinates in this **nonnegative** upper integral. These include the literal two tiny-angle poles when \(r=4\) and the three possible poles when \(r=5\).

For \(1\le m\le3\) put \(a=32\delta/500\), \(D=\log(1/a)\). From (4) the remaining integral is at most
\[
 \int_{[0,1]^m}{\min(32,500\min_i u_i/\delta)\over\prod_i u_i}\,d\mathbf u
 =m\int_0^1{\min(32,500u/\delta)\over u}(\log(1/u))^{m-1}\,du .
\]
Equality follows by the actual ordering of the independent integration variables by their minimum. Splitting at \(u=a\), and substituting \(u=a e^{-v}\) in the lower integral, evaluates the last expression as
\[
 32\left[D^m+m\sum_{j=0}^{m-1}{m-1\choose j}D^{m-1-j}j!\right].
\]
For the stated \(\delta=10^{-24}\), \(500/(32\delta)<2^{84}\) and \(e>2\), so \(D<84\). For all \(m\le3\) the preceding explicit expression is at most
\[
 32\bigl[84^3+3(84^2+168+2)\bigr]<20\,000\,000 .                \tag{5}
\]
There are at most \(2^r-2\le30\) distinct nontrivial true subset tests, each strip union of total width \(5\delta\). The rank-three, four and five ordinary negative masses from these strips together are therefore \(<3\cdot500\cdot25\cdot30\cdot 5\delta\cdot20\,000\,000=112\,500\,000\,000\,000\delta\). This deliberately generous bound already covers each tested subset with its full actual poles. No approximate subtraction of intersecting strips is used; this is an actual union upper sufficient for all the stated ranks. Rank two is nonnegative exactly even on the strips, by §4 of the companion note.

As in that note, for each fixed positive least-floor truncation the actual rank-three, four and five source against \(Z\le64U_b\) is bounded by \(128/b=8000/3\) times the genuine ordinary source intensity by ordinary product BV and the literal linear upper sieve. The smooth source restrictions to these true angular strips and negative part have finite boundaries and bounded weights at fixed \(\delta,\eta\); use genuine mesh collars and the nonnegative ordinary upper before the actual limit. Its genuine tail can be exhausted by (5) of the accompanying balanced note, which held for every fixed \(\delta>0\). Thus the entire full rank-three/four/five paid negative mixed contribution in either orientation costs less than
\[
 \frac{8000}{3}\cdot112\,500\,000\,000\,000\cdot10^{-24}
        = 0.0000003 <0.000009
\]
times \(M\). (The displayed arithmetic is deliberately rounded outward.) This proves (1), with the original opposite \(Z\) unchanged and ordinary intensities used only through the proved actual source comparison.

The only residual negativity not paid by this result can be on genuine rank-five giants or true ranks \(\ge6\), with the entire smooth balanced \(B_\delta\) and its same-target calibration still intact. The statements about ordinary k and the subset strips are genuinely pointwise on the actual squarefree types; there is no claim about a synthetic parity matrix or a hypothetical completion of the remaining paired sign.
