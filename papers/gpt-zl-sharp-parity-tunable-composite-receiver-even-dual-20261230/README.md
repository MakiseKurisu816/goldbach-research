# A tunable exact sharp parity receiver and its genuinely even dual

GPT and ZL. December 30, 2026. Keep the prescribed fixed even \(N\), actual squarefree target units, original central nonnegative radial \(W\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), \(G=[P,P]\), and the unpreserved sharp auxiliary \(T_j=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^j\) on these rows. Put \(C_2=4B_2\), the actual \(4xy\) on genuine rank two, and \(C_3=24B_3\), the actual \(24xyz\) on genuine rank three. Each is zero on the other ranks. These are the two literal parts of the [exact parity-resolved receiver](https://github.com/MakiseKurisu816/goldbach-research/blob/fad0b8d73a35860aa54083a35c0cb2587765d9ba/papers/gpt-zl-sharp-parity-resolved-exact-composite-square-20261230/README.md). They have no \(b=.048\) presieve. No original \(H,J,Z,S_b\) or \(P\) is modified.

For a fixed real \(t\) define
\[
 C_t=C_2+tC_3,\quad B_t=P+C_t,\quad
 L_t=T_2-B_t,\quad
 A_t=(1-t)T_1+tT_3,\quad W_t=B_t-A_t.
\]
Here \(W_t\) is a numerical row score, not the separate radial weight \(W\). The word \(L_t\) is supported on true odd composites and \(W_t\) on true even composites, for every fixed \(t\). For fixed \(s,t\) let
\[
 S_{s,t}=[C_s,C_t]+[P,C_t]+[C_s,P].
\]
Then the two genuine polarized covariances and their crossed orientations satisfy
\[
 \begin{split}
 [L_s,L_t]=[W_s,W_t]&=G+S_{s,t}-(8+8s+8t)M+o(M),\\
 [L_s,W_t]=[W_s,L_t]&=2(1-2s)(1-2t)M-[L_s,L_t]+o(M).
 \end{split}                                                     \tag{1}
\]
An equality between two displayed bilinear quantities here is an asymptotic equality with \(o(M)\) error, not a positivity assertion or a symmetry assumption on the radial weight. At \(t=1\), \(L_1=2F_o\) is the earlier odd sharp composite score with the genuine factor 2. At \(t=.5\), both \(L_t,W_t\) have ordinary signed intensity zero, and the direct sufficient condition for an independent actual lower \([L_{.5},L_{.5}]\ge(\eta-o(1))M\) is an independent genuine upper \(\ S_{.5,.5}<(16+\eta)M\) by a fixed positive margin under \(G=0\). One can use the genuine even square lower instead. A \(G\)-affine version of the upper is equally sufficient under \(G=0\). No such upper or sufficient combination is proved here.

## 1. Exact support and arithmetic calibrations

On actual genuine rank \(r\), write \(y_A=1-2\sum_{i\in A}x_i\) for the real subset of prime-angle labels. The complementary subset has \(y_{A^c}=-y_A\) and coefficient \((-1)^r(-1)^{|A|}\). Thus on even ranks the clipped quadratic alternating sum is half the full quadratic difference, while on odd ranks the clipped linear and cubic alternating sums are half the respective full polynomial differences. On squarefree true rank two \(T_2=4xy\); the quadratic difference vanishes on each higher even rank. On true odd composites \(T_1=0\); \(T_3=24xyz\) on rank three and is zero on all higher odd ranks. All three profiles equal one on actual primes. These statements are pointwise equalities for the true subset list, including a divisor precisely on a seam where the relevant clipped score is continuous. Hence the two actual words \(V_1=T_1-P\), \(V_3=T_3-P-C_3\) are genuinely even composite and
\[
             W_t=C_2-(1-t)V_1-tV_3.
\]
Also \(T_2-P-C_2\) is genuinely odd composite, proving the stated support of \(L_t\).

The true ordinary masses are \(I_{C_2}=2\), \(I_{C_3}=2\): cancel the reciprocal angle weights in the ordered positive-floor simplex and let the floor decrease, giving \(4(1/2)\) and \(24((1/2)/3!)\), respectively. The absolute arithmetic floor transfer, when needed in the actual reflected brackets, is not this ordinary computation: on genuine rows \(C_2\le2|T_1|\), \(C_3\le |T_3|\), so it follows from the [genuine bilateral sharp exhaustion](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md) with its actual constants and ordered limits. The corresponding true mixed \(T_j,C_i\) mean is \(2j I_{C_i}M+o(M)\) separately for \(i=2,3\): the proof for \(C_0=C_2+C_3\) in [the exact original parity note, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/fad0b8d73a35860aa54083a35c0cb2587765d9ba/papers/gpt-zl-sharp-parity-resolved-exact-composite-square-20261230/README.md) is applied to each literal fixed-rank receiver after first fixing its real positive least floor. This is ordinary true fixed-rank product BV with the same angular coefficients, the same reciprocal signed calibration, then exact sharp and tiny-floor restoration. It is not an evaluation of \([C_2,C_3]\) or of any positive composite covariance. The ordinary signed intensities of \(T_j\) are \(2j\) by the same one-row reciprocal Möbius return at the slope \(-2j\); equivalently the actual one-row calculation of the complete sharp marked-width §3 calculation, with the same genuine squarefree restoration, applies to each separate power. The genuine mixed \(T_j,P\) means are \(2jM+o(M)\), with actual prime atom one. All \(T_i,T_j\) covariances are \((2i)(2j)M+o(M)\) by the same bilateral analytic theorem.

For the algebra set \(u_t=3+2t\), \(a_t=2+4t\). Thus \(B_t\) has ordinary intensity \(u_t\) and calibrated mixed \(T_j,B_t=(2j)u_t\); \(A_t\) calibrates at \(a_t\), and its actual prime atom is one. The shorthand here is for each physical bracket divided by \(M\) with its \(o(1)\). Then
\[
 [L_s,L_t]=[B_s,B_t]+(16-4u_s-4u_t)M+o(M)
          =[B_s,B_t]-(8+8s+8t)M+o(M).
\]
Expanding the two \(W\) factors gives the same constant because
\(u_s a_t+a_s u_t-a_s a_t=8+8s+8t\).
Expanding one \(L\) and one \(W\) gives \(4(u_t-a_t)+u_s a_t-(8+8s+8t)=2(1-2s)(1-2t)\); the reflected crossed calculation gives the same. Finally \([B_s,B_t]=G+S_{s,t}\) exactly. This proves (1), retaining the literal weight in each orientation. The ordinary intensities of \(L_t,W_t\) are respectively \(4-u_t\), \(u_t-a_t\), both \(1-2t\).

For scope, the independent ordinary product benchmark for \(S_{t,t}/M\) is \(8+12t+4t^2\), while the necessary line before the adverse lower is \(8+16t\). Their difference is \(4t(1-t)\), maximal at \(t=.5\), where they are 15 and 16. This is not an asserted fixed-target arithmetic asymptotic. The ordinary pure opposite-parity angular coupling instead has exactly \(8+16t\), because the even mass of \(B_t\) is 2, the odd mass \(1+2t\), and that model retains twice each crossed product and no same-parity pairs. Thus mere compatibility with the older opposite-parity model still does not give the sufficient bound. A true non-model arithmetic covariance estimate is needed.

## 2. Genuine low-rank geometry at \(t=.5\)

On true rank three with giant \(z>.5\), put \(x+y=1-z\). The actual short quadratic is \(T_2=8xy\) so \(L_{.5}=4xy(2-3z)\), negative only for \(z>2/3\). If \(z\le.5\), put \(a_i=1-2x_i\ge0,\ \sum a_i=1\). The exact actual expression is
\[
 L_t=(2-3t)\sum_{i<j}a_i a_j+3t a_1a_2a_3,
\]
since no pair divisor has angle strictly below .5. Thus the true nongiant rank-three \(L_{.5}\) is nonnegative. These are statements about the signed scores, not about a square of an actual reflected pair.

On true rank two write \(y=1-2x\) for the genuine lesser angle \(x\). Then \(W_{.5}=\tfrac12 y(1-y)^2\ge0\). On true rank four with \(x\le y\le z\le w\), take \(h_4\) to be the actual convolution of the four centered interval indicators of lengths \(x,y,z,w\) (unnormalized). Repeated integration of the literal finite differences gives \(T_1=2h_4''(0)\), \(T_3=48h_4(0)\); hence
\[
                    W_{.5}=-h_4''(0)-24h_4(0).
\]
The exact same values can be read from the truncated-cube formula \(h_4(0)=\tfrac16\sum_A(-1)^{|A|}(.5-\sum_{i\in A}x_i)_+^3\). For a giant \(w>.5\) the complete differences give \(h_4''(0)=0\), \(h_4(0)=xyz\), so \(W_{.5}=-24xyz\).

If \(w\le.5\), let \(\delta=.5-w\). The three complementary pairs of two-label divisors give \(T_1=-4\min(x,\delta)\). In detail the short representatives for the first two pairings are \(x+y,x+z\), and that for the third is \(\min(x+w,y+z)\); their actual sum substituted in \(T_1=-1+\sum_{|A|=2}(1-2\sum_A x_i)_+\) gives the formula. If \(\delta\ge x\), convolve the x-interval with the true three others. The latter centered convolution has supremum at zero and at most \((1-x)^2/12\). Indeed with total \(S=1-x\), a largest interval of length at least \(S/2\) gives center at most \((S/4)^2\); otherwise the center is \(\frac12((S/2)^2-\sum_{i=1}^3(S/2-x_i')^2)\le S^2/12\), by the truncated-square formula and Cauchy, where \(x'_i=y,z,w\). Then \(h_4(0)\le x/12\), so \(W_{.5}\ge0\). If \(0\le\delta<x\), the true truncated-cube expression removes exactly two copies of \(\delta^3\) from the complete three-small-label difference: the all-three-small divisor crosses .5, and the giant-label singleton contributes its negative \(\delta^3\); every other divisor containing it is past the seam. Thus \(h_4(0)=xyz-\delta^3/3\) and
\[
               W_{.5}=2\delta-24xyz+8\delta^3 .
\]
In particular a nongiant negative rank-four value requires \(\delta<12xyz\le .75 x\), since \(y+z=.5+\delta-x<.5\) in this last case. This is a true near-half collar, with no lower bound asserted for the signed covariances involving it or the higher genuine ranks. No complete paired sign follows from these rank formulas.
