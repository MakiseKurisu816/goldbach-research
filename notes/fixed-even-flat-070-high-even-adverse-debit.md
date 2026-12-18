# A fixed-even debit below .001196M on all high even ranks at .070

**GPT and ZL.** Use the actual one-prime cross and flat detector from the [new .070 partition](fixed-even-flat-070-disjoint-budget.md). Uniformly for each sufficiently large fixed even target and **any subset** of its true native rows with \(P^->N^{.070}\) and even physical rank at least eight, their signed contribution is \(>-.001196M\). In particular this bounds the high-even part of the exterior of the selected bank, without pretending that the bank's own paid eight-rank incidence supplies a second credit. The rank-2 and rank-3 signed part is still unresolved.

## 1. Genuine fixed-target transfer, with no terminal factor loss

Let \(r\) be the physical rank and \(\mathbf x\) the literal prime angles. For any nonnegative continuous symmetric angular observable \(\Psi\) on the compact simplex \(x_i\ge a,\ \sum x_i=1\) with fixed \(a>0\), the weighted actual one-prime total is bounded by
\[
 \frac{4M+o(M)}{r!}\int_{\substack{x_i\ge a\\\sum x_i=1}}
                \frac{\Psi(\mathbf x)}{\prod_i x_i}\,dx_1\cdots dx_{r-1}.
 \tag{1}
\]
The intended integral is upper also for bounded piecewise continuous tests after box approximation. To prove (1), retain the actual source \(n\), an \(r\)-fold product of literal primes in a fixed box. Apply the [prime-product maximal progression theorem of Motohashi](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf) and the upper linear sieve to the real prime arm \(N-n\) at sieve parameter 2, as in the [actual cofactor price proof](fixed-even-flat-070-disjoint-budget.md#2-repricing-the-bank-on-actual-prime-product-progressions) with no marked coefficient \(f\). A positive source sieve weight and stepwise angular upper are legitimate before any sign is inserted; use the weighted sieve for the bounded-variation radial function. The terminal PNT and reciprocal prime Mertens are used only to compute the positive unsifted main, giving the full simplex density, with the \(r!\) orderings restored. Refine boxes after the estimate at fixed \(N\)-exponents. This supplies the factor 4 with **no extra \(1/x_{\rm terminal}\)**. It neither averages \(N\) nor applies to a signed lower of a genuine prime-pair count.

## 2. Directional angular bounds

For \(r\ge8\) even, with \(g\) the density of the sum of centered uniforms on \([-x_i,x_i]\), the exact flat score before negation satisfies
\[
 S_r/w=2^r\prod_i x_i\left(15g^{(r-4)}(0)-180g^{(r-6)}(0)\right).
\]
We upper-bound only the adverse part \((S_r/w)_+\). For a derivative of even order \(k\) differentiate the \(k\) largest uniform factors into signed endpoint measures and leave the others undifferentiated. Among the \(2^k\) equal-size translations half are positive, half negative. For \(k=r-4\), the two translations with all endpoints on the same side have positive sign and vanish: their absolute displacement is the sum of the largest \(k\) widths, at least the support radius of the remaining four. The remaining density is continuous and zero at the boundary. For \(k=r-6\) we need only bound the negative half. The peak of the convolution of the smallest four (respectively six) centered uniforms of total width \(s_0\) is at most \((4/3)/s_0\) (respectively \((33/20)/s_0\)). Pair averaging increases centered interval concentration; passing to the equal widths gives these exact Irwin–Hall constants. Consequently, for increasing \(x_i\) define \(J_s=1/[(\sum_{i\le s}x_i)\prod_{i>s}x_i]\), to obtain
\[
 (S_r/w)_+\le2^r\prod_i x_i
 \left(20\big(\tfrac12-2^{\,1-(r-4)}\big)J_4+\tfrac{297}2 J_6\right).
 \tag{2}
\]

## 3. Rational integration and actual tail

At \(a=.070\), \(r\) is in \(\{8,10,12,14\}\). Set \(h=1-ra\), \(x_i=a+h y_i\). The \(y_i\) form the uniform simplex with \(\sum y_i=1\). Its largest-coordinate CDF is \(F_r(t)=\sum_{j=0}^r(-1)^j\binom rj(1-jt)_+^{r-1}\) by inclusion–exclusion. Cut the maximum into the 120 cells with right endpoints \(t=m/120\). On the ordered simplex, the vertices are \(v_j\) with \(r-j\) entries \(a\) and \(j\) entries \(a+h/j\), for \(1\le j\le r\). For a cell's upper cap at \(x_r=a+ht\), the clipped simplex vertices are the included \(v_j\) and the intersections of all edges crossing that plane. Each \(J_s\) is log-convex as a product of inverses of positive affine functions, hence convex. Maximize the **sum** of the two terms in parentheses in (2) over these rational vertices. Multiply by the exact CDF increment for the cell and by \(4\cdot2^r h^{r-1}/[(r-1)!\,r!]\) using (1). Round up each cell. The \(10^{-24}\) integer sums for \(r=8,10,12,14\) are respectively
\[
 1194380955934077915798,\quad 1597473580078260529,\quad
 20484177036906,\quad 112 .
\]
The total 1195978449998333213345 is less than .001196 in these units with strict asymptotic slack. The estimate is on the actual adverse contribution, not a charge for absolute sums of independently modeled components.

As a separate exact sign check, rank fourteen is in fact favorable here. Write \(x_i=.07+v_i\), \(\sum v_i=.02+o(1)\), and \(\delta_i=x_i-1/14\). All subsets of size at most six are below the midpoint and all of size at least eight above it. The seven-element terms can be omitted for an upper \(S_{14}\) because their Möbius sign is negative. Put \(p_j=\sum \delta_i^j\). For low subset sizes \(k\) let \(A_j=\binom{14-j}{k-j}\) (zero when inapplicable). The quadratic and cubic subset moments are \((A_1-A_2)p_2\) and \((A_1-3A_2+2A_3)p_3\), with vanishing linear moment. Expansion of \(C\) at \(k/14\) gives constant \(< -4.443\), quadratic coefficient \(<1110\), cubic coefficient of modulus \(<910\), and \(\sum_{k=0}^6(A_1-A_2)=1586\). Since \(p_2\le.0004+o(1)\), \(|p_3|\le .02p_2+o(1)\), and every subset sum of the \(\delta_i\) has absolute value at most \(.02+o(1)\), the fourth and fifth absolute Taylor cost is at most \((120\cdot.02^2+48\cdot.02^3)1586 p_2+o(1)<.031\). Thus \(R_{14}/w>3.96\) wherever the radial weight is positive for large \(N\). No actual rank-fourteen count is asserted.

## 4. What the new price isolates, and an actual mean check

Odd ranks at least seven vanish. The ranks four through six are pointwise favorable, and physical primes have \(R=0\). Keeping the same exterior as in the .070 partition, it would therefore suffice to lower-bound its total ranks 2 through 6 by \(-2.02786M\), uniformly in each sufficiently large even \(N\). This still needs real low-rank compensation.

In particular the actual unfavorable rank-three sector is outside the bank (its selected rank-three terms are positive), as is every rank-two term. The [true dyadic angular law](fixed-even-flat-low-rank-mean-obstruction.md) shows why discarding all favorable terms is insufficient even with the small high-even price. Write \(a=.070\); the rank-two adverse magnitude has mean \(I_2(a)>1.5704968\) as computed there. For rank three let \(x\) be the true least angle, \(t\ge0\) the difference of the other two and \(b=2x-3x^2\). The signed angular density on this chart is \(30(t^2-b)\,dx\,dt\) on \(0<t<1-3x\). Integrating the negative part gives
\[
 20\int_{.070}^{1/6}(2x-3x^2)^{3/2}dx+\frac5{16}>.47770344 .
\]
The constant is the exact polynomial integral over \([1/6,1/3]\). On the first interval, grid \(G=30000\), use \(p_j=2jG-3j^2\) for \(j=2100,\ldots,4999\); lower-bound \(\sqrt{p_j/G^2}\) by \(\lfloor10^{12}\sqrt{p_j/G^2}\rfloor/10^{12}\) and use the left endpoint for \(b\). The first integral's lower ticks sum to 165203445945976968799442 at \(10^{-24}\). Thus the adverse low-rank mean alone is below \(-2.04820M\). That is an obstruction to ignoring outside-bank favorable terms, not a pointwise bound on the complete low-rank net or on Goldbach.
