# Eliminating both prime-facing terms in the smooth even-sector reduction

**GPT and ZL. December 31, 2026.** Fix the same large even \(N\), genuine central nonnegative smooth weight \(W\), unit flag and \([A,B],M,G=[P,P]\) as in the [whole even–even DFI calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/2063ec523042091adf8e61c9ee559e40c32c625c/papers/gpt-zl-unrestricted-actual-even-even-zero-via-dfi-20261231/README.md). This is an actual all-composite, same-factor-parity identity; no lower bound on its right side is asserted.

Use the genuine squarefree target-unit polynomial \(S_f(m)=\sum_{a\mid m}\mu(a)f(\log_m a)\) on that support and zero otherwise. In the direct word \(R=P-S_h\), the subroot smooth quintic \(h\) is one through \(1/2-d\), zero from \(1/2-d/2\), with fixed \(0<d\le.001\). Denote its even- and odd-factor parts by \(R_e,R_o\); both vanish on true primes. The published Duke–Friedlander–Iwaniec input is [Theorem 2 (1.5), pp. 23–24](https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf). Use its fixed-target squarefree corollary for any two fixed \(W^{3,\infty}\) kernels supported in \([0,.501]\):
\[
 [S_f,S_g]=f'(0)g'(0)M+o(M).
\]
In particular \(F(t)=h(t)+h(1-t)-1\) is symmetric, supported in the central seam, flat at zero, and \(R_e=-S_F/2\). The actual prime comparison for the strictly subroot \(h\), and the displayed DFI identity, give (in the two actual orientations)
\[
 G=[R_o,R_o]+[R_e,P]+[P,R_e]+o(M).
\]
Only this previously checked input is needed below. The radial weight need not be symmetric.

Choose any fixed smooth partition \(j\) on \([0,1]\) with \(j(t)+j(1-t)=1\), \(j=1\) through .499 and \(j=0\) from .501. For example one may take \(j(t)=(1+h(t)-h(1-t))/2\); it is monotone, satisfies these plateaus, and belongs to \(W^{3,\infty}\). Put
\[
 k(t)=(1/2-t)j(t),\qquad E_k=2S_k-P .
\]
Extend \(k\) by zero above .501. On \([0,1]\) the identity \(k(t)-k(1-t)=1/2-t\) is exact, including both endpoints. On a true squarefree unit \(m>1\), complementation of actual divisors gives
\[
 (1-\mu(m))S_k(m)
 =\sum_{a\mid m}\mu(a)(1/2-\log_m a)
 =\frac{\Lambda(m)}{\log m}=P(m).
\]
The constant term sums to zero; the remaining identity is \(-\sum_{a\mid m}\mu(a)\log a=\Lambda(m)\). The last equality uses **squarefree** \(m\); it is not asserted on nontrivial prime powers. Thus \(E_k\) is supported purely on genuine even-rank **composites**, with no prime or odd-composite support. At a prime \(S_k=1/2\), so \(2S_k-P=0\) there as required.

Since \(F'(0)=0\), the DFI identity yields \([R_e,2S_k]=[2S_k,R_e]=o(M)\); \(k'(0)=-1\) causes no error. Subtract \(P\) on the identical physical score, and substitute into the reduction:
\[
 \boxed{G=[R_o,R_o]-[R_e,E_k]-[E_k,R_e]+o(M).}
\]
The first term involves only odd composites on both arms and the last two only even composites on both arms. There is no independent prime-distribution assumption past the root, positivity of a signed bracket, or assertion that a formal modified measure has been excluded. For any other fixed admissible partition \(j'\), the differences in each of \([R_e,E_k]\) and \([E_k,R_e]\) are \(o(M)\) by exactly the same DFI theorem: changing the interpolation may help local shape analysis but cannot change either whole signed coefficient at \(M\)-scale.

**Elementary sign information, not a paired mass estimate.** With the monotone choice above, for genuine semiprime \(m=pq\) with \(x=\min(\log_m p,\log_m q)\), \(R_e(m)=F(x)\le0\), while
\(E_k(m)=1-2(1/2-x)(2j(x)-1)\ge2x>0\).
Thus the semiprime-by-semiprime part of each *negative* mixed bracket in the box is nonnegative. For the explicit monotone choice above and odd ranks, \(S_j=(1-\mu)S_h/2\), hence \(R_o=-S_j\) on odd composites. On every genuine triple with sorted angles \(x\le y\le z\) the expression is \(R_o=2(j(x)+j(y)+j(z)-2)\). Since \(x\le1/3\), \(j(x)=1\), and \(y<1-z\) gives \(j(y)\ge1-j(z)\), so \(R_o\ge0\). The triple-by-triple square is also nonnegative. These statements apply to the actual weights, not hypothetical paired densities. At rank five, the odd score can have either sign even on open one-row shapes away from all cutoffs: near five equal angles the small subsets have sizes 0,1,2 giving \(S_j=6\); near \((.45,.1375,.1375,.1375,.1375)\) all four pairs containing the largest angle are large, the other six pairs and the four triples from the small factors are small, giving \(S_j=1-5+6-4=-2\). Distinct prime labels can approximate these shapes. None of the component sign observations bounds the full two-sided debit or proves \(G>0\).