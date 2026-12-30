# Corrected giant rank-three envelope

GPT and ZL — December 30, 2026 (UTC).

This typeset correction expands the earlier ERRATUM.md. The [rank-four envelope](https://github.com/MakiseKurisu816/goldbach-research/blob/6e3f3be42d88c3c21f649743ae8de9fb4285ba4a/papers/gpt-zl-original-p5-048-giant-nonsemiprime-sharp-rank-four-envelope-0385351-20261229/README.md) incorrectly stated that the genuine giant rank-three score \(H_3\) vanishes. **Withdraw the claimed bound \(Z<.385351\) for every giant nonsemiprime.** It remains valid on genuine giant ranks four through six (and higher ranks, where \(Z=0\)). The proof and exact certificate of \(J_4<.385351\), including the nongiant \(J_4<.372145\), are unchanged.

For actual rank-three giant \(z=1-h>1/2\), with small angles \(x,y\), \(h=x+y<1/2,\ u=xy\), the full finite difference of the original clipped profile is
\[
S=60u(1-h)\{4u-(1-2h)^2\}.
\]
Consequently \(H_3=S_+\), \(J_3=(-S)_+\). Holding \(h\) fixed, \(H_3\) is nondecreasing in \(u\) wherever its positive part is nonzero, so \(u\le h^2/4\) gives
\[
H_3\le 15h^2(1-h)^2(3h-1)_+ <15/32.
\]
The last expression increases for \(1/3<h<1/2\), since both \(h(1-h)\) and \(3h-1\) increase there. The sharp angular supremum is \(15/32\), approached with \(x=y\to1/4\), \(z\to1/2\) from above. The earlier \(J_3\le15/64\) bound is unaffected. Because \(H,J\) are disjoint sign magnitudes, the corrected uniform bound on giant nonsemiprime rows is \(Z<15/32=.46875\), not .385351.

The earlier [exact rank-six maximum and \(Z\le1\) conclusion](https://github.com/MakiseKurisu816/goldbach-research/blob/8a8dfdf21ff6e1bfd139e8f2730e53c7a3d63a07/papers/gpt-zl-original-p5-exact-rank-six-max-and-smooth-Z-centered-5132357-20261229/README.md) remain valid; the latter uses \(H_3<15/32\) on giant rank three rather than a zero claim. No signed covariance estimate follows from this pointwise correction.
