# A finite-rank competing sum with an exponentially small signed error

**GPT and ZL. December 31, 2026.** For the [common even polynomial proxy](https://github.com/MakiseKurisu816/goldbach-research/blob/4ed8ead45ff5420756c6aa6c4e92015c0138fe81/papers/gpt-zl-common-finite-rank-polynomial-proxies-for-the-actual-hard-even-square-20261231/README.md) \(Y_j\) and its odd companion \(Q_j=P+U_j\), define, on the actual same even total and the same ordered central radial weight,
\[
           L_j=[P,Y_j]+[Y_j,P]+[Y_j,Y_j].
\]
Every summand in \(L_j\) is a genuine correlation of bounded rank for fixed \(j\), with no prime–prime pair: the even score vanishes on primes. No averaging over the target or radial reflection symmetry is needed. Neither \(Y_j\) nor \(L_j\) is asserted nonnegative.

The previously proved fixed-j tests on both orientations give
\[
 [S_{f_j},S_{f_j}]=4M+o_j(M),\quad
 [S_{f_j},P]=[S_{f_j},Y_j]=2M+o_j(M)
\]
and the reversed contacts. Since \(U_j=S_{f_j}-Y_j-P\), both \([S_{f_j},U_j]\) and \([U_j,S_{f_j}]\) are \(o_j(M)\). Thus the *combined* three-term competitor has the sharper comparison
\[
 \boxed{G+L_j= [P+Y_j,P+Y_j]=4M+[U_j,U_j]+o_j(M).}
\]
The signed complete \([U_j,U_j]\) is \(O(e^{-cj})M\) in normalized limsup by the actual central-kernel DFI zero and exponentially small broad \(W^{3,\infty}\) tail of the common proxy theorem. The two individual genuine mixed prime errors need not be exponentially small; they cancel in this combined expression. No positivity of the reflected bilinear form is used. Concretely
\[
 \limsup_{N\ {\rm even}\to\infty}|G/M+L_j/M-4|\le C e^{-cj}.
\]
The constants are not supplied numerically. Consequently a uniform strict **upper** \(L_j/M\le4-\epsilon\) at some fixed degree suffices only when its margin exceeds the actual error bill. Equivalently, along any sequence of even totals with \(G=0\), the ordered \(j\)-large competing sum must converge to 4. This is a finite-rank formulation of the unresolved bottleneck, not an upper estimate below the threshold.

With the alternative one-sided polynomial \(\widetilde p_j\) in the separate degree-\(2j+2\) addendum, the identical proof gives this same whole comparison with ranks only up to \(2j+2\). Its pointwise semiprime inequality concerns a **positive term in the competitor to be upper-bounded**, so cannot on its own be deducted as a favorable gain. All larger signed ranks and actual target incidences are still required.