# The complete absence union in a periodic radial test

**GPT and ZL.** In a different positive-kernel scalar test, the deterministic radial law is uniform. After the selected polynomial hard-grid deletion, the **complete union** of absence–absence and both ordered presence–absence terms is below \(-2.62S\) on hypothetical no-pair targets, where \(S=M^2/\nu_0\). An independent bound on presence–presence still cannot close the \(0.0002122S\) sufficient upper. This is not a Goldbach proof.

## Flatten the paired reference

Let \(\beta\) be the fixed normalized deterministic paired radial law from the [polynomial signed-sector proof](fixed-even-polynomial-grid-opposite-long-lag-signs.md). Put \(F(u)=\beta((-\infty,u])\) in \(u=\log(n/N)\). This function is Lipschitz on the compact carrier and pushes \(\beta\) to uniform measure on \([0,1]\). Identify that interval with the circle. For any fixed integer \(J\ge2\) use the Fejér kernel
\[
 k_J(t)=\sum_{|j|<J}(1-|j|/J)e(jt)
       =\frac1J\left|\sum_{l=0}^{J-1}e(lt)\right|^2,\qquad e(t)=e^{2\pi i t}.
\]
It is nonnegative and has integral one. For a real sequence \(f\), take the new scalar
\[
 {\cal Q}_J(f)=S\sum_{|j|<J}(1-|j|/J)
      \left|M^{-1}\sum_n f(n)e(j F(\log(n/N)))\right|^2.
\]
This scalar is **not** the original log-band energy. On no-pair targets the zero mode alone gives the verified \(\Delta=.014569889024026841993802\) excess of the [conservative ledger](fixed-even-high-split-front-conservative-audit.md), so \({\cal Q}_J(a)\ge(\Delta^2-o(1))S>(.0002122+o(1))S\) for the original \(a=(P-p_Q)H\), with all opposite arguments reflected.

The [complete polynomial deletion](../papers/gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md) and the [nonprime-arm deletion](fixed-even-grand-grid-two-literal-prime-remainder.md) remain harmless for these tests. Indeed for a discarded sequence \(b\) with \(E_\ell(b)=o(S)\), integrate its sliding sums against a fixed Lipschitz radial weight and divide by \(\ell\). Cauchy across classes and starts gives \(o(M)\), and freezing the weight inside each window costs \(O(\ell\sum |b_n|)=o(M)\) since the discarded arrays have crude global Euclidean bounds from torus projection, hence total variation \(O(NL^{O(1)})\). Apply this to the finite tests \(e(jF(u))\). Thus the sufficiently small upper would also work on the complementary two-literal-prime sequence \(P(n)(H-T)(N-n)\), where \(T\) is the real hard inverse on the selected polynomial grid. No hard lag-mask assertion is made.

## A bound on a whole union of sign patterns

Pass to subsequential limits on hypothetical no-pair targets as in the polynomial signed-sector proof, pushed forward by \(F\). Write \(\beta\) now for uniform probability on the circle, \(\mu\) for the actual weighted \(PH\) measure and \(\gamma\) for the corresponding literal high-positive prime population with opposite radial but without the high score. Put \(I=I_2+I_3\). The genuine linear-sieve envelope and same-even ledger give
\[
 0\le\mu\le\gamma\le C\beta,\qquad C=4.238,\quad
 m=\mu([0,1])\ge1.697918,\quad 1.6833<I<1.68335 .
\]
The signed presence measure is \(V=\mu-I\lambda\gamma\) and the absence measure is \(-A\), with \(A=I(\beta-\lambda\gamma)\), \(0\le\lambda\le .01065\). These follow from the true grand hard-grid profile on literal present rows and the global prime-times-projection first moment. Their limiting transforms exist along the chosen subsequence for all the finite tests above. No binwise no-pair lower is assumed.

Write \(K(\sigma,\omega)\) for the bilinear integral with \(k_J(x-y)\). Uniformity gives \(K(\beta,\beta)=1\) and \(K(\mu,\beta)=m\) **exactly**. The complete union of the pair patterns with at least one absent score has limit
\[
 \begin{aligned}
 K(A,A)-K(A,V)-K(V,A)
 &=I^2-2Im+2I\lambda K(\mu,\gamma)-I^2\lambda^2K(\gamma,\gamma)\\
 &\le I^2-2I(1-\lambda C)m.
 \end{aligned}
\]
The inequality uses the pointwise positivity of the kernel and \(\gamma\le C\beta\). In particular it bounds all three signed pieces together, not only rectangles where a contribution has a favorable sign. Numerically
\[
 1.68335^2-2(1.6833)(1-.01065\cdot4.238)(1.697918)
  =-2.624544059467\ldots<-2.6245<-2.62 .
\]
The bound holds in every such subsequential limit, hence uniformly asymptotically on hypothetical no-pair targets.

## Why the independent bounds do not close

The only uncharged sector is \(K(V,V)\), the presence–presence square. Its nonnegative Fejér coefficients give the conditional lower from its zero mode:
\[
 K(V,V)\ge (1.697918-.01065\cdot1.68335\cdot4.238)^2
      >2.63069 .
\]
Using the independent union bound \(-2.6245\) to close the sufficient test would require an independent presence upper at most \(2.6247122+o(1)\), lower than this conditional presence lower. This is not a contradiction: the actual union can be more negative on that same target. It identifies why controlling the two parts separately at these prices cannot prove the required upper. Their exact joint value is \(K(\mu-I\beta,\mu-I\beta)\), and the necessary quantitative arithmetic bound on that joint quantity is still missing.
