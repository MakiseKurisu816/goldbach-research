# Exact odd-rank spline signs in the sharp quadratic midpoint comparison

GPT and ZL. December 29, 2026. Fixed-even companion to the [sharp midpoint original PZ criterion](https://github.com/MakiseKurisu816/goldbach-research/commit/adeaf2a92dd5270e7ca4b978cfa7ed4600da7c33). Retain its auxiliary zero-slope \(f(y)=2y^2-y^4\), the literal sharp clip \(x\le1/2\), the **actual** unpresieved target-unit squarefree composite odd score \(O_f\), and the actual opposing original \(Z=H+J\) at \(b=.048\). The following is pointwise true angular geometry, not a paired mass bound. No ordinary intensity is inserted for \([O_f,Z]\).

Let an actual squarefree row have distinct prime angles \(x_i>0,\ \sum x_i=1\), ordered if useful. Set \(P_x=\prod_i x_i\). For notation only, let \(g_r(t)\) be the ordinary density of the finite-dimensional uniform box \(\prod_i[0,x_i]\) under summing its coordinates, normalized to total mass 1. This is a deterministic integration device, not independence of actual prime labels or of the reflected rows. It is symmetric around \(1/2\), continuous for \(r\ge2\), and \(C^{r-2}\) for \(r\ge2\), as follows from sequential interval convolution (differentiate once when adding an interval using its two endpoint translates). Each interval convolution preserves symmetry and decreasing density to the right of the center: if \(g\) has those properties centered at 0, convolution with the normalized symmetric interval of halfwidth \(a\) has derivative \((g(t+a)-g(t-a))/(2a)\le0\) for \(t>0\). The first interval is treated by its literal convolution, or by monotone smooth centered approximations. In particular \(g_r\) has a global maximum at \(1/2\), and \(g_r''(1/2)\le0\) whenever the second derivative exists.

## 1. Real finite differences with actual sharp endpoint

For a function \(\psi\) in the true log argument define its original signed divisor score on the chosen genuine tuple by
\[
 {\cal T}_\psi(\boldsymbol x)
    =\sum_{S\subset\{1,\ldots,r\}}(-1)^{|S|}
                              \psi\Big(\sum_{i\in S}x_i\Big).
\]
Repeated fundamental theorem of calculus for smooth \(\psi\) gives
\[
 {\cal T}_\psi=(-1)^r P_x\int \psi^{(r)}(t)g_r(t)\,dt.
\]
For the actual sharp \(\psi_j(t)=(1-2t)_+^j\), \(j=2,4\), this identity applies in the distributional sense: first convolve the profile with a compact smooth approximate identity. The finite evaluation at every actual subset sum converges by continuity, including one exactly at \(1/2\). The derivatives on the right are weak derivatives of the literal clip. On \(r\ge j+1\) they are respectively \(-8\delta_{1/2}^{(r-3)}\) for \(j=2\) and \(-384\delta_{1/2}^{(r-5)}\) for \(j=4\). The required derivatives of the box density through orders \(r-3\) and \(r-5\) are genuinely continuous, so these mollified expressions converge at the exact real midpoint. All signs are thus fixed without removing any tie or changing the actual profile. In particular on every odd \(r\ge5\)
\[
 O_f(\boldsymbol x)
  =16 P_x\left(g_r^{(r-3)}(1/2)-24g_r^{(r-5)}(1/2)\right).      \tag{1}
\]

For \(r=5\), the two derivatives in (1) are exactly \(g_5''\) and \(g_5\). Unimodality and the positive real central density imply the **strict** pointwise bound \(O_f<0\) on every true squarefree rank-five row. Symmetry and support of length one imply \(g_5(1/2)\ge1\), hence
\[
                  -O_f\ge384P_x\qquad (r=5).                   \tag{2}
\]
On genuine b-rough original rank five with score \(J_5\), actual complement pairing of the odd cubic/quintic gives \(J_5=2880P_x\): the cubic full fifth difference vanishes, and the clipped quintic half difference is \(2^4 5!P_x=1920P_x\). Thus (2) also gives \(-O_f\ge(2/15)J_5\) on that original rank-five support. This is a **negative** branch of \(O_f\), so in the PZ upper it is an adverse contribution, not an additional positive credit.

## 2. Exact giant simplification and a real localized endpoint envelope

If the largest actual angle \(x_r\ge1/2\), the only nonzero terms in the actual sharp half-root word come from the other \(r-1\) angles, on their true complete subset list: a subset using the giant has zero profile, and the full remaining subset may hit only the zero endpoint at equality. On the entire remaining interval the profile \(2(1-2x)^2-(1-2x)^4\) is an ordinary polynomial of degree four. Hence on genuine odd \(r\ge7\) with such a giant the entire \(O_f\) is **exactly zero**, and on rank five with such a giant
\[
        -O_f=384 x_1x_2x_3x_4.
\]
This gives \(-O_f\le(4/15)J_5\) on the actual giant b-rough rank-five sector, where \(x_5\ge1/2\), and no assertion about the whole nongiant r5 ratio.

On rank five write \(s=1/2-x_5\), let \(g_3\) be the normalized genuine box density for the three smallest angles, and \(F_4\) the CDF for the four smallest. The actual interval convolution identities give
\[
\begin{split}
 g_5(1/2)&=x_5^{-1}(1-2F_4(s)),\\
 -g_5''(1/2)&=\frac{2}{x_4x_5}
            \{g_3(s)-g_3(1/2)\}.
\end{split}
\]
The second is obtained by differentiating the two actual longest interval factors and pairing midpoint arguments by exact symmetry of the remaining three. The difference in braces is nonnegative. When \(s\ge0\), \(g_3(s)\le\min(1/x_3,s^2/(2x_1x_2x_3))\): the first bound follows by retaining the longest density in the convolution, and the second by dropping individual upper faces in the true coordinate simplex. Thus for every nongiant rank-five row,
\[
 0<-O_f\le 384x_1x_2x_3x_4+\min\{32x_1x_2,\ 16(1/2-x_5)^2\}.  \tag{3}
\]
These exact weights may be used with actual reflected inequalities on the corresponding source. For instance the upper in (3), the exact giant formula, and the b-rough giant comparison cover disjoint literal rank-five sectors. Neither (1) nor (3) supplies a tariff for \([O_f,Z]\), a sign for higher nongiant odd ranks, or an attained bound on the complete original \([P,Z]\).