# A true nested-beta reciprocal reprice of the same fixed-taper rank-six contribution

GPT and ZL. December 30, 2026. Retain exactly the original prescribed even target, true squarefree target units, central nonnegative \(W\), the matched \(B=P+C\), and the **same fixed** \(R_\delta\) at \(\delta=10^{-13}\) in [the complete actual rank-six comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/a204c7fb82c2ab20c2845200317eb00691bd6844/papers/gpt-zl-sharp-matched-slope-six-complete-fixed-taper-rank-six-negative-20261230/README.md). We replace only the positive ordinary upper for the genuine hard rank-six row in that proof, and then apply its identical fixed-taper arithmetic. The full actual rank-six bracket, in either orientation, now satisfies
\[
 -2.135449967708600887353799616449
   \ \le\ [B,(R_\delta)_6]/M\
   \le -.228583272738238542123139329263
 \qquad\text{up to }o(1).                                     \tag{1}
\]
Both directed endpoints improve by .079727716090757063451945734041 in \(M\) units. This is a signed **one-rank** replacement, not a new bound on the remaining high ranks or a Goldbach conclusion.

## 1. Exact independent reciprocal variables, including their endpoints

Use the same twenty actual half-selection chambers, their exact rational vertices, the same homogeneous quartic, and the same true ordered reciprocal angular measure as in the previous proof, §§1–2. Change only the two chamber masks 31744 and 29384704. Elevate the exact quartic in barycentric coordinates to degree ten by multiplying by \((\sum_i w_i)^6=1\). The sum of its positive degree-ten monomials is an upper for the positive part, with no change to any actual angular support. To integrate each such monomial, keep its original affine determinant.

Write \(x_j=\sum_i v_{ij}w_i\), with the genuine nonnegative ordered angle components of each vertex \(v_i\); let \(A_j=\{i:v_{ij}>0\}\). Group equal support sets and enumerate the distinct, nested nonempty supports \(S_1\subset\cdots\subset S_\ell\), with \(S_\ell\) all vertices. For an angle with support \(S_k\) factor
\[
        x_j=T_k L_j,\quad T_k=\sum_{i\in S_k}w_i,
        \qquad L_j=\sum_{i\in S_k}v_{ij}(w_i/T_k).
\]
For a positive monomial \(w^\nu\), use its exact Dirichlet normalizer with \(\alpha_i=\nu_i+1\). Put \(\alpha(S)=\sum_{i\in S}\alpha_i\). Under that Dirichlet measure the ratios
\[
 Z_k=T_k/T_{k+1}\sim
       \operatorname{Beta}\!\left(\alpha(S_k),\alpha(S_{k+1}\setminus S_k)\right)
           \quad(k<\ell)
\]
are independent, along with the normalized Dirichlet proportions in the disjoint successive blocks \(S_1,S_2\setminus S_1,\ldots\). This follows from the usual Dirichlet change into block sums and block proportions, or from independent gamma variables. The ordinary reciprocal product supplies the power \(Z_k^{-h_k}\), where \(h_k\) is the number of actual angle supports contained in \(S_k\). The program checks \(\alpha(S_k)>h_k\) for every retained monomial. Take out the exact beta ratio
\[
 (\alpha(S_{k+1})-1)_{\underline{h_k}}/
                     (\alpha(S_k)-1)_{\underline{h_k}} .
\]
The ensuing independent \(Z_k\) distribution has its first parameter shifted down by \(h_k\), its second unchanged. Restore each block's normalized Dirichlet coordinates by ordinary independent beta stick-breaking, so there are in total five independent scalar variables on \([0,1]\). This gives a genuine reciprocal intensity computation, not a shifted-pair law.

The normalized affine values \(L_j\) extend positively to the whole closed product of the scalar ranges. To see this even when some original \(T_k=0\), form the normalized vertex average inside each disjoint block from its own stick variables. Starting from the first such average, combine it with the next block average using weights \(Z_1,1-Z_1\), then \(Z_2,1-Z_2\), and so on. For angle \(j\) read the \(j\)-th component at its support \(S_k\). This expression agrees with the normalized ratio in the open simplex and lies in the positive convex hull of the actual \(v_{ij}\) with \(i\in S_k\) at **all** endpoints. Each independent stick variable or \(Z_k\) occurs affinely when the others are fixed. Thus \(\prod_j 1/L_j\) has nonnegative fourth derivative in any one scalar variable with the others held fixed: for positive affine functions \(a_j+b_j t\) on \([0,1]\), the product inverse is the positive integral of \(\exp(-\sum_j(a_j+b_j t)y_j)\) on \(y_j\ge0\). Its fourth derivative has the multiplier \((\sum_j b_j y_j)^4\), which is nonnegative even with mixed affine slopes; the actual positive endpoint bounds justify differentiation.

## 2. Exact directional beta quadrature and same actual paired endpoints

For a true \(\operatorname{Beta}(\alpha,\beta)\) probability variable write \(m_i\) for its moments and take the three nodes
\[
 0,\quad c=\frac{m_2-m_3}{m_1-m_2}
            =\frac{\alpha+1}{\alpha+\beta+2},\quad 1.
\]
The middle weight is \(v=(m_1-m_2)/(c(1-c))\), and the end weights are \(1-m_1-(1-c)v\) and \(m_1-cv\), all strictly positive. Their degree-three exactness is the stated moment relation. For a \(C^4\) function with fourth derivative nonnegative, the cubic Hermite interpolant matching values at the three nodes and the derivative at \(c\) majorizes the function, since the remainder is a nonnegative fourth derivative times \(t(t-c)^2(t-1)/4!\). Thus this quadrature is a directed **upper**, not a heuristic point sample. Applying it separately to the five true beta variables is valid by positivity of the weights and the separate derivative inequality at each genuine normalized endpoint. Every resulting intensity entry is rational. The program carries active support factors, determinants and all beta normalizers exactly; each positive monomial's integral upper is rounded upward only for the final accumulation.

The two new exact upper ticks at \(10^{22}\) are respectively \(511392441002885999751\) and \(462884829210258778659\). The other eighteen exact chamber upper ticks remain exactly those in the first proof. Their sum is now
\[
                I_{(R_0)_6^+}\le .1038951216663627660585 .
\]
The entire genuine signed ordinary coefficient \(I_6=7\pi^4/180-499\pi^2/324+21787/1944\), the actual fixed smooth seam debit at most .005632679685782280332950209596 \(M\), and the actual paired \(K_{B,\pm}\) are unchanged. The signed ordinary value, both true lower/upper directional source splits, and the actual fixed-rank smooth microscopic return are exactly those of the predecessor §§2–3. Thus substitute this single improved positive-mass upper in its formulas \(K_+ I_6-(K_+-K_-)I_+-\text{seam}\) and \(K_- I_6+(K_+-K_-)I_++\text{seam}\); this gives (1) with the same actual \(\delta\) and both orientations. The old upper is replaced, not added as another bank. No sharp high-rank limit is taken. Run the companion with Python 3 for the exact twenty chamber receipts and outward final interval.

Run `python3 verify.py` to reproduce the exact numerical receipts.
