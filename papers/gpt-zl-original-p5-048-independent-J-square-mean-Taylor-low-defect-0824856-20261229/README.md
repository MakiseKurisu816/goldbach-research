# Mean Taylor remainder sharpens the same actual original \(J^2\) lower

GPT and ZL. December 29, 2026. Fixed-even research note. Keep the [actual original .048 \(J^2\) proof](https://github.com/MakiseKurisu816/goldbach-research/blob/6e2b4d8093e19e46836da2e7511af440cce706b8/papers/gpt-zl-original-p5-048-independent-J-square-linear-zero-unit-clipped-rank-seven-0815607-20261229/README.md), its exact same fixed rational linear divisor vector, original \(J\), prescribed even \(N\), original \(W,M\), and the actual zero prime unit. The only replacement here is its ordinary true rank-2-through-6 defect integral, not its actual operator, high moments, rank-seven clipping, or source \(J\). The resulting complete fixed-target comparison is
\[
                         [J,J]\ge(.824856438921354944340300-o(1))M .
\]
It is one small constituent improvement, not an additional bank, a signed \(D\) lower, or a Goldbach result.

## 1. True mean-square shape of a subset of the uniform angle slice

In the same actual low cell use \(B=250\), \(B x_i=\ell_i+u_i\), \(0\le u_i\le1\), \(\sum_i u_i=m\), \(1\le m<r\), and normalize the true uniform slice measure temporarily to mass one. It is exchangeable despite the final sorted labeling convention: use the whole labeled slice with the genuine equal-bin factorial, and enforce the true symmetric score on it. Put \(x_i^*=(\ell_i+m/r)/B\). As usual \(Y=\sum_i g_i(u_i-m/r)/B\) is the genuine rounded linear Taylor part of the original score R, with mean zero. The one-coordinate variance is exactly
\[
 \sigma^2=\frac{T_2}{r(r+1)V}-\frac{m^2}{r^2},\qquad
 V=\sum_{s=0}^{m-1}(-1)^s\binom rs(m-s)^{r-1},
\]
\[
 T_2=\sum_{s=0}^{m-1}(-1)^s\left(2\binom rs(m-s)^{r+1}
       +\binom{r-1}{s-1}\{2(r+1)(m-s)^r+r(r+1)(m-s)^{r-1}\}\right).
\]
Indeed apply inclusion–exclusion to the faces \(u_i>1\) of the positive simplex; each selected coordinate is translated by 1 and, if it is the first, its square is \((v_1+1)^2\). The exact simplex integrals of \(1,v_1,v_1^2\) at total T are \(T^{r-1}/(r-1)!,T^r/r!,2T^{r+1}/(r+1)!\). The off-diagonal slice covariance is \(-\sigma^2/(r-1)\) by the true fixed sum. Thus for any literal subset S of k genuine labels,
\[
 \Delta_S=\sum_{i\in S}(x_i-x_i^*),\qquad
      \mathbb E\Delta_S^2=\frac{\sigma^2\,k(r-k)}{(r-1)B^2},
 \qquad
      \operatorname{Var}Y=\frac{\sigma^2}{(r-1)B^2}
                      \sum_{i<j}(g_i-g_j)^2.                      \tag{1}
\]
This is a single continuous angle-cell integration, not an independence property of fixed-target reflected rows.

## 2. Price the true mean Hessian error, not its worst pointwise displacement

Write \(R_-\) for the directed **unshifted** polynomial score at the center, and put \(R_c=R_--3\cdot10^{-10}\) to cover the same component gradient rounding as in the pinned original director. In fact each subset derivative is rounded by at most one such tick, each actual displacement has size at most \(k/B\), and for \(r\le6\) their sum over at most 63 nonempty subsets is below three ticks. Let \(H_S\) be the same rigorous upper on \(|C''|\) over the **whole actual subset-angle interval**, including the real .5 clipping and its stationary point when active. Taylor's formula along each real displacement gives pointwise
\[
              R\ \ge\ R_c+Y-\mathcal T,\qquad
                    \mathcal T=\tfrac12\sum_S H_S\Delta_S^2\ge0 .
\]
By (1) the **ordinary mean**, not the worst displacement of its Taylor term, is
\[
                \mathbb E\mathcal T=
      \frac{\sigma^2}{2(r-1)B^2}\sum_S H_S |S|(r-|S|)              \tag{2}
\]
as an upper for the magnitude of the true Hessian remainder. These same fixed \(H_S\) may also be used to retain the predecessor's worst pointwise enclosure separately, so the support and actual absolute maximum of the defect are unaffected.

On an actual low cell with positive constant amplitude \(q=A\), use \(f(x)=\min(q,x_+)\). It is increasing, nonnegative, and 1-Lipschitz. At rank 3–6 \(J=R_+\); rank two is handled exactly with \(J=0\). Let \(P_0=\prod_i x_i^*/x_i\) and \(z=\sum_i(x_i-x_i^*)/x_i^*\). The true positive reciprocal tangent is \(P_0\ge1-z>0\), \(|z|\le\beta<1\), \(\mathbb E z=0\), just as in the pinned proof. Therefore the new genuine mixed ordinary integrand satisfies
\[
 \mathbb E[P_0\min(q,J)]
 \ge \mathbb E[(1-z) f(R_c+Y)]-(1+\beta)\mathbb E\mathcal T.       \tag{3}
\]
This follows from Lipschitz monotonicity and multiplication by the positive tangent, before subtraction. No lower estimate of a signed integrand is improperly multiplied by an outward reciprocal factor.

Evaluate the first term in (3) by either of two directed bounds. For the hinge, exact identity and ordinary Jensen–Cauchy give
\[
 \mathbb E f(R_c+Y)\ge \max(0,R_c)-
         \frac{R_c-q+\sqrt{(R_c-q)^2+\operatorname{Var}Y}}2.
\]
The covariance with \(z\) costs at most \(\sqrt{v_*\operatorname{Var}Y}\), with \(v_*\) the actual variance upper for z. This follows from \(\operatorname{Var}(f(R_c+Y))\le\operatorname{Var}Y\), by Lipschitz and the standard identity using two copies of the same uniform integration measure. The old bound \(\beta\sup |Y|\) is another valid upper, on the same covariance, since \(\mathbb E z=0\) and \(f\) is 1-Lipschitz. Or take the chord of the concave \(\min(q,x)\) on the directed literal interval \(R_c+[Y_-,Y_+]\): it is a lower for \(f(x)\) even for \(x<0\), its slope lies in \([0,1]\), and the same covariance bound controls its actual linear term. If that interval lies entirely above q, the first term of (3) is exactly q. In every cell take the maximum of these valid lower prices, zero, and the original worst-center chord lower using the explained smaller covariance upper. This is one replacement of the same clipped-score contribution.

For the weighted upper of q the companion uses the exact \(\sigma^2\) also in the reciprocal Taylor allowance. Write \(d_i=r\ell_i+m\), \(d_-=\min d_i,d_+=\max d_i\), \(\tau=\max(m,r-m)/d_-\), \(\beta=m(r-m)(d_+-d_-)/(d_-d_+)\). Then \(\log P_0=-z+j\), \(0\le j\le j_*=r\tau^2/(2(1-\tau)^2)<1\), and
\[
 \mathbb E j\le \frac{r^3\sigma^2}{2d_-^2(1-\tau)^2},\qquad
 v_*=\frac{\sigma^2 r^4(d_+-d_-)^2}
                     {4(r-1)d_-^2d_+^2}.
\]
The second follows from the variance (1) and the spread inequality for the r numbers \(1/d_i\); the beta bound uses actual slice vertices. Taylor summation \(\exp(j)\le1+j/(1-j_*)\) and \(\exp(-z)\le1-z+z^2/(2(1-\beta))\) give the exact upward factor in the companion. Subtract the directed (3) lower from this upward weighted q, and optionally keep the smaller direct pointwise defect upper. Finally restore the ordinary center reciprocal product, actual Eulerian slice volume and equal-bin factorial. The signed price of the genuine opposite \(J\) remains the pinned one, not the result of this ordinary integration.

## 3. Exact complete replacement receipts

The companion uses the same rational 437-group vector and genuinely sorted low-angle cells. The variance numerator/denominator is exact; the nonnegative squared gradient differences are rounded outward in units of \(10^5\) relative to the integer gradient ticks, and all arithmetic before BigInt weighting is checked for integer safety, including the coarse quotient. The square-root seed may be obtained numerically, but the loop checks the actual integer square inequalities exactly. New upward rank-defect ticks at \(10^{24}\) are
\[
\begin{array}{c|r|r}
 r&\text{true cells}& I_{E,r}^+\text{ ticks}\\ \hline
 2&113&9713734166995927088145\\
 3&7740&54996084989473650433683\\
 4&179452&10827713729820404877823\\
 5&2007139&22341795207067753022094\\
 6&12690224&17467132239780757875210
\end{array}
\]
The true entire low upper is \(I_{E,2:6}^+=.115346460333138493296955\), against the former .120109960368974126128326, and the actual pointwise low maximum remains .5876439744. Hence the same rank-seven clip .732 still controls the combined low source, and every genuine high debit from the pinned proof is unchanged. The main rate \(1.941694039866339588512522\) on the combined low and rank-seven harmonic costs \(236571434373537937011727\) ticks. Carrying only the pinned three remaining costs yields whole debit \(273754234900102381277214\), and subtraction from the same \(1098610673821457325617514\) gross gives exactly \(824856438921354944340300\) downward. This replaces the old .815607179292869801026909, a difference of .009249259628485143313391 in units M, without adding an overlapping lower.

Run the companion with Node for the new complete low director and immediate final combination. For its unchanged divisor-price and high-tail certificates use the immutable predecessor scripts. The mean-remainder step (3) may be reused only with a new exact recomputation of any different profile, score, or real source. No directed sign of the full original \(D\) follows from this improvement.