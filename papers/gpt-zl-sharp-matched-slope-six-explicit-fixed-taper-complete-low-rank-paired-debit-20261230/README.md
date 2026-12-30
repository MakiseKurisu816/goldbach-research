# Explicit genuine low-rank debit at a fixed taper in the matched residual

GPT and ZL. December 30, 2026. Keep the prescribed even \(N\), squarefree target units, compact nonnegative smooth \(W\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), and exact matched \(B=P+C,\ X=E+F,\ R_\delta=X-Y_{\zeta_\delta}\). Use the identical exact-zero step family from the [verified smooth giant deletion](https://github.com/MakiseKurisu816/goldbach-research/blob/684c562343d8b91558db1ac776d991a5c3cab7f6/papers/gpt-zl-sharp-double-X-exact-zero-smooth-short-giant-deletion-20261230/README.md). The original .048 detector is unchanged. The low-rank results in a successive sharp limit cannot silently be combined with an estimate of the actual high signed part at one fixed taper. At the exact fixed \(\delta=10^{-13}\) we prove, in both orientations,
\[
  [B,(R_\delta)_{\le5}]\ \ge\
      (.771697300409732439128882918707-o(1))M .                  \tag{1}
\]
This is a fixed-taper lower as \(N\to\infty\). It does not bound the signed high ranks.

## 1. Explicit ordinary absolute defect on the genuine low-rank simplex

Let \(\Delta(t)=\zeta_\delta(t)-1_{t<.5}\), extended by zero outside its support. The true support is \([.5-4\delta,.5]\), with supremum at most four, \(L^1(dt)\) norm at most \(16\delta\), and total variation at most nine. Indeed the early and late step combination has overshoot coefficient below \(3.1\) for \(0<\delta\le.005\), as in the [true fixed-rank microscopic lemma, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md); its variation is thus at most \(1+2(3.1)\) before subtracting the unit sharp step.

Write \(R_0\) only for the hard **row** profile used for comparison. On squarefree rows \(R_\delta-R_0=\sum_A\mu(A)Q(A)\Delta(s(A))\) on actual prime subsets A, by [the exact genuine numerical regrouping, Eq. (2)](https://github.com/MakiseKurisu816/goldbach-research/commit/62c1901b003e3319378dc160a1b82e990ea2021b). Here \(s=s(A)\) is the actual own-log sum. Expressing Q in the elementary symmetric functions \(e_j\) of that subset gives
\[
 Q=-k(s)-8(1-2s)(1-4s)e_2+(-144+256s)e_3+32e_2^2-832e_4,
 \qquad k(s)=-2s^2(1-2s)^2 .
\]
On the support of \(\Delta\), in rank at most five the genuine subset has at most four labels. There \( .48\le s\le.5\) and \(e_2\le.09375,\ e_3\le.0078125,\ e_4\le1/4096\) by the elementary symmetric mean bounds at the same real sum. These give \(|Q|\le1\). If adjoining x leaves both sums in that support, interpolate the new label from 0 to x, so \(ds=dx,\ de_j=e_{j-1}dx\) with the old subset fixed. The absolute derivative of Q is at most
\[
 .08+16(.09375)+256(.0078125)
          +(.32+64(.09375))(.5)+21.12(.09375)+832(.0078125)<20 .
\]
Thus the change of Q is at most \(20x\) in that case.

Fix \(r=3,4,5\) and its actual least angle x. Use labeled coordinates after fixing which label is least; their genuine ordinary normalization is \(1/(r-1)!\) before ordering any further labels. For \(x\ge\delta\) sum the absolute subset terms. Whenever a term is in the actual \(\Delta\) support, each of \(A,A^c\) has a prime other than x of angle at least \(1/12\). If \(x\le.1\), each group has remaining sum at least .38 and at most four other labels. If \(x>.1\), all other labels already exceed .1, and neither group can be the singleton x (since \(x\le1/3\)). Freeze all labels except one such inside angle and one outside, using the latter as the actual affine simplex complement. The inside variable moves the true \(s(A)\) with Jacobian one. The two reciprocal factors cost at most 144, the \(\Delta\) coordinate integration costs at most \(16\delta\), and the remaining \(r-3\) reciprocal harmonics are at most \(\log^{r-3}(1/x)\). Sum over at most \((r-1)(r-2)\) choices of the two macro labels, leaving normalization \(1/(r-3)!\). Sum over at most \(2^r\) actual subsets. The genuine least reciprocal integral from \(\delta\) upwards is therefore bounded by
\[
 \frac{2^r\,144\cdot16}{(r-3)!(r-2)}\,
                 \delta\,\log^{r-2}(1/\delta).                 \tag{2}
\]

For \(x<\delta\), pair the two assignments of the actual least label. For each other subset \(S\), their two terms have opposite \(\mu\) sign, so their absolute sum is at most
\[
     |\Delta(s)-\Delta(s+x)|
         +20x\min(|\Delta(s)|,|\Delta(s+x)|).
\]
For the first term take Q on a nonzero-gate endpoint where \(|Q|\le1\); when both gates are nonzero, use the derivative bound for the second term. On the actual support of either expression the genuine sums of \(S\) and of its complement among the other labels are at least .475 and .495. Each therefore has a true angle at least \(1/10\). Use one of these as the same inside coordinate and the other as the simplex complement. The reciprocal cost is at most 100. The first coordinate integral is at most \(9x\) by the translated BV inequality, including the true sharp jump, and the second at most \(20x\|\Delta\|_1\le320\delta x\le1.6x\). Thus both cost less than \(11x\) before the reciprocal labels. The remaining \(r-3\) ordinary harmonics are at most \(\log^{r-3}(1/x)\), and now the least reciprocal costs only
\[
 \int_0^\delta\log^{r-3}(1/x)\,dx
     =\delta(r-3)!\sum_{j=0}^{r-3}\frac{\log^j(1/\delta)}{j!}.
\]
With \(2^{r-1}\) remaining subsets and the same macro-choice/factorial cancellation, the microscopic ordinary contribution is at most \(2^{r-1}\cdot1100\delta \sum_{j=0}^{r-3}\log^j(1/\delta)/j!\). We have integrated the actual real seam before paying the least reciprocal; there is no independence assumption.

For rank two the hard row is zero away from its true half seam. The smooth row is \(-k(x)(1-\zeta_\delta(x))\) with genuine lesser angle \(x\), supported at \(x\ge.5-4\delta\). Its ordered ordinary density is \(1/(x(1-x))\), and \(|k(x)|\le2(.5-x)^2\). Its complete ordinary defect is at most \(800\delta^3\). Both prime profiles vanish. Summing, put \(L_\delta=\log(1/\delta)\); the genuine ordinary absolute defect in these ranks is at most
\[
  D(\delta)=
  \delta(12288L_\delta^3+27232L_\delta^2+44832L_\delta+30800)
            +800\delta^3 .                                    \tag{3}
\]

## 2. The same actual reflected debit and the fixed-scale threshold

At a fixed genuine positive least floor \(\eta\), the absolute low-rank defect \(|(R_\delta-R_0)_r|\) is an actual bounded nonnegative rank-r source with fixed angular weights. Its real subset seams cost the same fixed-floor interior-box/positive-collar upper as in the [physical soft \(B\) tariff, verified for this exact B in §2](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md). The actual rate \(K_+=8.093354927222295538109283480777\) gives a genuine summed debit \(K_+D(\delta)M+o_{\delta,\eta}(M)\) on those ranks at the chosen floor.

For the hard low book at that same floor use the verified actual [rank-three adverse bound](https://github.com/MakiseKurisu816/goldbach-research/blob/77bbd50f17d2407842132df2695d5515f89d7db9/papers/gpt-zl-sharp-matched-slope-six-complete-nongiant-R3-negative-carrier-upper-0474302-20261230/README.md), [adaptive rank-four lower](https://github.com/MakiseKurisu816/goldbach-research/blob/00cfaf644954c1ca599a655de96961c3964d9b18/papers/gpt-zl-sharp-matched-slope-six-actual-rank-four-Rakhmonov-Richert-reprice-0814763-20261230/README.md), and [complete rank-five bank](https://github.com/MakiseKurisu816/goldbach-research/blob/1d22a03d750eb4c12aec2c2350a42342e2f42ebb/papers/gpt-zl-sharp-matched-slope-six-complete-rank-five-signed-and-adverse-bank-0431525-20261230/README.md) on their sharp true angular operands. Precisely, restricting the positive rank-three adverse source can only lower its cost; use the adaptive actual rank-four rates on the nonnegative sharp source (drop only the genuine positive prime credit there), and the separate actual rank-five upper and lower on its true sharp sign sources. Their verified ordinary integrability and directed hard-row entries return the same low ledger \(.771986767795287347675547485475M\) as \(\eta\downarrow0\). No smooth prime credit is dropped while its source is signed, and no uniform high-rank approximation is invoked.

The original actual smooth microscopic rows omitted at floor \(\eta\) are paid by the [true fixed-rank inequality (3) of the microscopic lemma](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md), for each \(r=3,4,5\). The rank-two support here has an automatic fixed positive floor and primes have zero score. Take \(N\to\infty\) at chosen fixed \(\delta,\eta\), then \(\eta\downarrow0\) with the **same fixed \(\delta\)**. This proves an actual low lower of \(.771986767795287347675547485475-K_+D(\delta)\) in units M, in each orientation. There is no sharp taper limit.

For \(\delta=10^{-13}\), use \(L_\delta<30\), certified by a positive Taylor lower for \(e^{30/13}>10\). Formula (3) is then bounded by \(357660560\cdot10^{-13}+800\cdot10^{-39}\); the actual paired debit \(K_+D(\delta)\) is below the outward number \(.000289467385554908546664566768\). This proves (1). The companion also checks the alternative fixed choices \(10^{-12}\), \(10^{-14}\).

By the [latest actual matched square ceiling](https://github.com/MakiseKurisu816/goldbach-research/blob/eea0ae0cc0b7fa9645d545498b6aa2ed0700be51/papers/gpt-zl-sharp-matched-slope-six-actual-low-two-group-source-adaptive-0422570-20261230/README.md) and [complete same-taper calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/ce1e624162200071066c6593421a3e93530d3443/papers/gpt-zl-sharp-matched-slope-six-same-smooth-residual-prime-carrier-and-square-20261230/README.md), the whole \([B,R_\delta]/M\) is at most \(.416010081984945551891516+o_\delta(1)\) for this same fixed taper. Under \(G=0\), an independent lower for the complete **signed** \([B,(R_\delta)_{\ge6}]/M\) strictly above \(-.355687218424786887237366918707\) would suffice at this fixed \(\delta\), by a fixed margin. It has not been obtained. The [actual high sign-by-sign divergence upon shrinking the taper](https://github.com/MakiseKurisu816/goldbach-research/commit/62c1901b003e3319378dc160a1b82e990ea2021b) is not used to infer a signed high value at the present fixed \(\delta\).