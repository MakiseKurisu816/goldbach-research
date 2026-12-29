# Actual adaptive genuine marked prime-cubic replacement using the moving-target balanced estimate

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Use the exact unchanged fixed even target \(A=N\), original compact radial pairing, squarefree target units, \(b=.048\), and original flat quintic midpoint detector \(R_b=P-S_b\). This is a partial-but-disjoint change in the complete original \(P,S_b\) prime-facing sieve book only. It supersedes, and does not stack with, the narrower .51900 actual two-mark comparison proved in [the companion on the moving-target auxiliary diagonal](https://github.com/MakiseKurisu816/goldbach-research/blob/fce678f8d619df4a41b16ee111bf62dc11314fc8/papers/gpt-zl-original-p5-moving-target-near-balanced-auxiliary-diagonal-051900-20261229/README.md). Every independently checked original coefficient outside the chart below is preserved. The outcome is
\[
 [P,S_b]/M,\ [S_b,P]/M\in
 [1.8944920124320297554057857,\ 2.0753587035128940715982343]+o(1),
 \quad M=\mathfrak S(N)N L^{-2}\int W.
\]
Using exactly the same two old complete \(S_b^2\) bounds gives the compatible interval
\[
 -(.2488544972676252181598246+o(1))M
 \le [R_b,R_b]-G
 \le (.2434585753545803264708958+o(1))M .
\]
This is still an interval containing both signs. It supplies neither a direct lower above the upper endpoint under \(G=0\), nor a proof of Goldbach.

## 1. The actual marked support and two-capacity packing

Use rank \(k\) of the **marked original divisor**, not rank of the integer. Write its real original prime labels in decreasing order \(\ell_1,\ldots,\ell_k\), with angles \(t_j\), and \(t=t_1\). The numerical chart uses \(.260500\le t\le .331500\); when present \(t_2\le .104000\); \(y=\sum t_j\le.451500\). As always, the ordinary residual sieve is on the genuine quotient with cutoff \(b=.048\), hence its labels all have angles at most .048 and follow the marked labels in decreasing order. We require the true full square inequalities at each original label \(j\ge2\), **not** at \(j=1\):
\[
 t_1+\cdots+t_{j-1}+2t_j < T
\]
with fixed slack. The lower sieve is used only for \(T-y>2b\); when \(T-y\le2b\), its allowed price is zero and no lower support is required. Ordinary cubic residual supports imply the corresponding square condition at every appended residual label: at a checked index a cube implies a square, and at the subsequent unchecked index the previous cube dominates by genuine descending order. For the first lower index use the automatic square at \(T-y>2b\). Thus the exact marked divisor followed by the genuine remainder at level \(X^{T-y}\) has the stated square test at **every** index after the actual first label.

As usual, on modulus boxes with total exponent below .49980 use ordinary BV on the original prime. Otherwise choose \(R\) as the product of the **first actual labels after** \(\ell_1\), up to and including the first crossing of exponent .052000. This prefix uses only the positive-floor coarse labels (the two marked and residual lists), not the later auxiliary small-prime attachment. There is enough actual mass because \(.49980-t-.000030>.168\), with the whole physical small attachment chosen below \(N^{.000030}\). Its exponent \(r\) is in \([.052000,.104000]\): the first label after \(\ell_1\) is itself at most .104000; if it does not cross, every label before and at the crossing is at most .052000. When the marked second label \(t_2\ge .052000\), this \(R\) is exactly that prime, independently of all residual sieve terms. Otherwise choose the uniform cap \(T=.524000\). The same uniform cap is always allowed even if the second marker is present. If the marked \(t_2\) in the whole fixed numerical endpoint cell \([a_-,a_+]\) is at least .052000, also allow the physical cap
\[
 T=\max\left\{.524000,\,
        \min\bigl((1+a_-)/2-.001900,\ 1.269000-7a_+,\ .549200\bigr)\right\}
 \tag{1}
\]
rounded downward. The level for the marked count is fixed on the original marked cell **before** its residual Rosser word is expanded; one does not change the level by examining a numerical divisor-sum term. In particular the adaptive level in (1) is used only when the selected \(R\) is a literal original mark.

Write \(B=T+.000150\) for the total outward reserve, including the small-prime attachment; \(B\le.549350\). Use fixed arbitrarily fine coarse angular subdivisions for the realization, with an outward enclosing exponent bin \([r_-,r_+]\) of width at most .000020 for the selected actual \(R\). One can always retain \(r_-\ge .051990,\ r_+\le.104010\). If (1) is strictly better than the uniform level, take the \(R\)-bin inside its original enclosing marked cell by one-sided cutoffs, allowing the usual arbitrarily thin collars. Thus \(B\le(1+r_-)/2-.001750\) and \(B+7r_+\le1.269150\) in the adaptive case. In the uniform case \(B=.524150\).

For every source exponent \(u\) from .332000 through \(B-r_-+.001400\), put the **whole actual first label** in \(Q_1\) and the **whole actual prefix \(R\)** in \(Q_2\), with actual capacities
\[
 Q_1:\ u-\epsilon,\qquad
 Q_2:\ \max(B-u+\epsilon,r_+)+\epsilon,\qquad Q_3:\ 0
 \tag{2}
\]
in logarithmic exponents, with a sufficiently small fixed \(\epsilon>0\). The first label and the chosen prefix both fit. Distribute all remaining actual labels **in descending order** to these two live bins. At each insertion the sum of the remaining capacities is at least \(B-t-r\) minus all already placed subsequent labels. The exact square test on the next label includes the already spent first label, every label in the chosen prefix, and every preceding subsequent one. Hence the sum of remaining capacities is strictly greater than twice the next actual angle, and one bin accepts it. In particular this proof would not be obtained by simply discarding largest residual labels when they cross a single bin. After placing the coarse labels their total angle is at most \(T\) before the fixed outer cell rounding. The combined unused capacity is at least .000150 before rounding, so at the representative one live group has at least .000075 spare. Permanently attach the entire true small-prime factor of exponent <.000030 to that group, with the angular rounding smaller than the remaining reserve. Its support is disjoint from the coarse-prime support. It proves an actual realization for every admissible ordered residue modulus.

The three other walls of [Lichtman Proposition 5.2](https://arxiv.org/html/2309.08522#S5) are strict. With \(a_2=\max(B-u+\epsilon,r_+)+\epsilon\), the second is \(2u+a_2<1\). In its first branch the bound is \(u+B+O(\epsilon)\le2B-r_-+.001400+O(\epsilon)\). In its second it is \(2B-r_-+.002800+(r_+-r_-)+O(\epsilon)\). The worst uniform bound in that branch is .999130 before the \(O(\epsilon)\); the adaptive one is .999320. The third is at most \(\theta+u+B+4a_2+o(1)\), where \(\theta=7/32\). If \(a_2=B-u+O(\epsilon)\) this is at most \( \theta+5B-3(.332000)+O(\epsilon)<1.970\); if \(a_2=r_++O(\epsilon)\), the expression is less than 1.660. The fourth is \((1+2\theta)u+B+(4-2\theta)a_2+o(1)\), bounded by \(1.974\) in either branch (in the first its coefficient of \(u\) is \(-3+4\theta<0\)). All bounds here apply to \(|A|\asymp X\) uniformly. Lichtman's Proposition 5.2 does not require \(u\le1/3\); that limit is part of an older sufficient modular factorization, not part of the underlying Type-II theorem. For each fixed admitted labelled cell and source scale use this same direct numerical convolution with \(Q_3=1\).

## 2. Complete matching to the moving near-balanced theorem

For \(B-r_-+.001200\le u\le .500200\) use actual \(R\) in the short array of the moving-target Type-II calculation, and all remaining actual factors (including the literal \(\ell_1\) and the small-prime attachment) in \(Q\). The labelled primes in \(R\) have fixed positive exponent so that array is \(z_0\)-rough. Both arrays remain divisor-bounded and exactly independent as factors of the realized modulus box. If the actual exponent total is \(y_0=q+r\), then \(.49980\le y_0\le B\), and \(q\le B-r_-\le .47216\) in the uniform chart or \(q\le .49825-r_-/2<.473\) in the adaptive one. In either case \(q<1-.50020\). For the original spectral companion's \(\mathcal E_1\), \(r+\frac32u<.855\) and \(q+r<.55\). The auxiliary \(E=X^{.001}\) obeys both \(QE\ll U X^{-.0002}\) and \(U\ll V E X^{-.0006+o(1)}\). These statements include the actual unit \(d=1\) and the true squarefree auxiliary average.

The two off-diagonal tests in (3) of the moving-target companion remain strict. Write \(h_0=y_0+r+u-1\) for the logarithmic exponent of \(H\) after suppressing its fixed logarithmic factor. Its minimum is positive above the current strict lower support because \(u\ge B-r_-+.00120,\ y_0\ge.49980,\ r\ge r_-\), and \(B\ge.52415\). The first test exponent, allowing for the exact sparse norm and the transition \(U/V\), is at most
\[
 .0035+\tfrac{\theta}{2}(1.001)
 +\tfrac12(2u-1)_+ +\tfrac12u+\tfrac12y_0+\tfrac72r
 +\tfrac12\{2\theta r-(1-\theta)h_0\}_+ .
 \tag{3}
\]
It is increasing in \(u,y_0,r\), also inside the sparse-loss branch since each resulting coefficient stays positive. At \(u=.50020,y_0=B,r=r_+\) the sparse bracket is negative throughout the chart. Thus (3) is \(\le.363284375+\frac12(B+7r_+)\), which is below .9896 in the uniform chart or .9979 in the adaptive chart. The second exponent is \(.003+\frac12(2u-1)_++(\frac12+\theta)u+\frac12y_0+(\frac72-3\theta)r\), below .934 in both charts. The genuine moving-target spectral proof applies unchanged: no weakening of its residues, \(f,k\) multiplicities, smooth phase separation, or old analytic bounds. The same true source target-unit SW preparation is used.

The lower and upper source intervals overlap on \([B-r_-+.00120,B-r_-+.00140]\); jointly they cover \([1/3-.00010,\,1/2+.00010]\). Proceed exactly as in the companion with [ML Proposition 8.1](https://arxiv.org/html/2611.29075v1#S8) and the pointwise/realization part of [WZS §§3.3–3.6](https://arxiv.org/html/2612.04863v1#S3): below-type elementary principal floor; actual \(z_0\)-rough source with close-prime and bounding-polylog collars; physically separated modulus cells and then true small-prime attachment; actual order and degree signs before the density limit. This yields the usual true one-root directed prices \((1/b)F_1((T-y)/b)\), \((1/b)f_1((T-y)/b)\) on the genuine whole radial original prime-facing marked word. No external upper cut on the actually live quotient is made. In particular (2)–(3) certify factorization arithmetically, not a new fake product model.

## 3. Old reference, parity directions, and exact replay

Start from the [immutable complete original prime-facing ledger and whole square, 715c24a1](https://github.com/MakiseKurisu816/goldbach-research/blob/715c24a162c5b5f2c5fe2b70d1dde10786b1f232/papers/gpt-zl-original-p5-prime-cubic-largest-histogram-switched-terminal/README.md). Its old ordinary angle is .499990. For every actual largest \(t\ge .260500\), any older selected subset containing that mark has \(v(s)\le57/64-3t/2<2t\), so fails the old full square. Any selected subset not containing that mark has nonzero sum \(s\) and fails the old complement square \(s+2t> (1+s)/2\ge v(s)\); the older three-variable alternative requires a largest angle at most \(25/128\). The later true rank-two source-scale improvement acts only on .386 through .412 total angle, and the numerical director completely excludes all such rank-two cells, even their overlapping neighbors: it requires \(y_+\le.385500\) or \(y_-\ge.412500\). The separately updated largest-low book has \(t\le.192000\), and the switched terminal has \(y\ge.451990\); neither intersects the accepted cells. Thus no old gain is reused, on either orientation, and the .51900 companion estimate is **not** added. The comparison rewrites only a part actually charged at the old ordinary price.

The [exact finite check](verify.js) uses mesh .000500, ranks one to four (rank five would have \(y\ge.260500+4(.048)>.451500\)). It uses only ordered cells, includes equal-bin factorial \(1/j!\) for \(j\) distinct real primes in the same angular bin, and uses the lower bound \(2(x_+-x_-)/(x_++x_-)\) for each harmonic. The bound for each later full square is computed by upper angles and reserves .000060 before acceptance. The ideal rate functions are directed by the same verified Dickman–Buchstab recurrences as in the cited immutable comparison; \(F_1=\omega+\rho_D(s-1)/s,\ f_1=\omega-\rho_D(s-1)/s\) with \(f_1=0\) at \(s\le2\). For a shared angle \(y\) in a box \([y_-,y_+]\), the genuine upper-price improvement \(F_1((\theta_0-y)/b)-F_1((T-y)/b)\) is increasing in \(y\), since \(F_1\) is decreasing and convex. The lower-price improvement \(f_1((T-y)/b)-f_1((\theta_0-y)/b)\) has its minimum at a shared endpoint (its active lower branch is increasing and concave, and when the old branch turns off the increment is decreasing in \(y\)). These apply on the entire old supported range here. No subtraction of unrelated actual counts is used. Divide each price by \(b\), multiply the valid directed gain by the exact lower \(C(y_+)\) and positive lower harmonic, and swap the two gains at odd rank because the original sign is \((-1)^k\). Bins with no demonstrated gain receive zero. Thus the numerical comparison is an exact directed same-row one-sided improvement.

At scale \(10^{25}\), the replay gives:
\[
\begin{array}{c|rrrr}
 k&\text{lower gain}&\text{upper decrement}&\#\text{rank cells}&\#\text{adaptive cells}\\
 1&41573355100814038868202&42393465763144300568103&142&0\\
 2&121535086790694476177631&127830468292777403298941&11889&10753\\
 3&32961091331684359570262&25109308290363927453811&482039&476927\\
 4&13625517680272250483&279204358004300984644&541696&532036\\
 \mathrm{all}&196083158740873146866578&195612446704289932305499&&
\end{array}
\]
To reproduce run `node verify.js`. Adding these two directed numbers once to the respective old sides gives the stated new prime-cubic interval, and reflecting uses the same real \(W(1-\cdot)\) without assuming a symmetric \(W\). The old complete \(S_b\)-square interval \([3.9018629097581629250366440,4.0324426002186398372824672]\) is unchanged. Substituting the two new actual \(P,S_b\) margins into \([R_b,R_b]-G=[S_b,S_b]-[P,S_b]-[S_b,P]\) gives the printed remaining fixed-even interval. Neither replay nor transport proves a new bound on the independent prime-prime term.
