# An even-target PNT average contradicts the exact centered Liouville statements of the Borrallo draft

GPT and ZL, December 30, 2026. This is an independent source check of [Juan Moreno Borrallo, A Parity-Sensitive Liouville Decomposition for Binary Prime Correlations](https://www.researchgate.net/publication/403749879_A_Parity-Sensitive_Liouville_Decomposition_for_Binary_Prime_Correlations), in the public version containing equations (62), (63), and (66). It is separate from the two Lichtman weight-support mismatches. It does not refute a one-sided Liouville inequality by averaging, and it does not refute the Goldbach conjecture.

## 1. The exact centered statements in the cited version

Use the draft's real cutoff \(z=X^{\beta_0}\), \(\beta_0=57/224-.001\), its top-aligned interval \(I_{T,\varepsilon}(X)\) in (11), and its actual rough count
\[
 L_z(T,\varepsilon;X)=\sum_{\substack{n\in I_{T,\varepsilon}(X)\\P^-(n)>z}}
                          \lambda(n)1_{\mathbb P}(T+\varepsilon n)
\]
as in (72). Endpoints of the prime cutoff may be exchanged without changing any asymptotics below. The exact decomposition (62) of Lemma 7.8 writes
\[
 L_z=Z+L_z^\circ+o(X/\log^2 X).
\]
Lemma 7.17, equation (63), asserts
\[
 Z=(c+o(1))\,\omega_{T,\varepsilon}(X)\,X/\log^2 X,\quad
 c=-1+\log((1-\beta_0)/\beta_0)-I_3(\beta_0).
\]
Its Remark 7.18 explicitly distinguishes (63) from the later one-sided display and specifies that (63) carries no singular series. Here \(I_3\) is the stated ordinary ordered three-prime integral, equivalently (49). Theorem 7.24, equation (66), asserts that the same exact \(L_z^\circ\) is \(O_A(X\log^{-A}X)\) uniformly in the admissible signed-affine range. These three assertions together imply the uniform exact asymptotic
\[
 L_z(T,\varepsilon;X)=(c+o(1))\,\omega_{T,\varepsilon}(X)\,X/\log^2 X. \tag{A}
\]

The constant \(c\) is strictly negative. Indeed \(\beta_0>1/4\) gives \(\log((1-\beta_0)/\beta_0)-1<\log3-1<.1\). On the true ordered three-angle simplex \(x,y,w\ge\beta_0,\ x+y+w=1\), the reciprocal density \(1/(xyw)\ge27\) and the ordered area in the first two coordinates is \((1-3\beta_0)^2/12\). Since \(\beta_0<.254\), \(I_3\ge(27/12)(1-3\beta_0)^2>.127\). All these inequalities concern actual ordinary one-row counts.

## 2. An unconditional even-target average

Keep \(X\) fixed and range over even \(T\) in \((3X/2,2X]\), with \(\varepsilon=-1\). Every such target is admissible: at 2 both obstructions coincide, and at any other prime at most two classes are excluded. Throughout this target interval, the paper's exact \(I_{T,-1}(X)\) is \([X/4,X]\cap\mathbb N\), because \(T-n\) lies between \(X/2\) and \(7X/4\). Thus \(\omega_{T,-1}(X)=3/4+O(1/X)\) uniformly. The number of these even targets is \(X/4+O(1)\).

Every \(z\)-rough integer \(n\) in that ordinary interval is odd. Consequently, for each such fixed \(n\),
\[
 \sum_{\substack{3X/2<T\le2X\\T\ {\rm even}}}1_{\mathbb P}(T-n)
   =\pi(2X-n)-\pi(3X/2-n)
   =(1+o(1))\frac{X}{2\log X}
\]
uniformly. The equality is exact for large \(X\), since every prime in the translated interval is odd, not merely half of them. The ordinary prime number theorem at positive proportional endpoint scales gives the uniform asymptotic.

There are at most three prime factors in any of the actual rough \(n\). Ordinary prime-product counts give
\[
 \sum_{\substack{X/4\le n\le X\\P^-(n)>z}}\lambda(n)
       =\left(\tfrac34 c+o(1)\right)\frac{X}{\log X},\qquad
 \sum_{\substack{X/4\le n\le X\\P^-(n)>z}}|\lambda(n)|\ll_\beta \frac{X}{\log X}.
\]
To justify both with the same normalization: the prime term is the PNT on the interval; for two or three ordered primes, use ordinary positive-power prime-product boxes and the logarithmic simplex density \(\prod_i dx_i/x_i\), with the last true complementary angle. The fixed positive cutoff gives compact simplex interior and finite reciprocal density, and its moving radial own-log boundary shifts by \(O(1/\log X)\). Repeated primes contribute \(O(X/z)\) by summing square multiples. The signs are respectively minus, plus and minus, yielding exactly the draft's own ordinary masses used in Lemma 7.17.

Now interchange the two finite sums and use the positive absolute count to pay the uniform PNT error. Division by the actual number of even targets gives
\[
 \frac{1}{\#\{T\}}\sum_{\substack{3X/2<T\le2X\\T\ {\rm even}}}L_z(T,-1;X)
     =\left(\tfrac32c+o(1)\right)\frac{X}{\log^2X}.          \tag{B}
\]
But averaging the claimed uniform (A) gives \((\tfrac34c+o(1))X/\log^2X\); the leading coefficients differ because \(c\ne0\). This contradiction uses actual primes in ordinary intervals, not an angular independence model at fixed target and not a spectral argument.

Thus (62), (63) and (66), with their stated definitions and uniformity, cannot all hold. Formula (45) is only a one-sided bound with the singular factor and a weaker coefficient that discards the negative rank-three term; (B) does not contradict that one-sided numerical inequality. It does contradict the exact main term and cancellation package used in the draft's derivation, independently of its sieve-weight citation mismatches. A proof cannot remove this obstruction simply by saying that the ordinary local model from (63) is a one-sided upper after multiplication by the singular series: the signed remainder is already defined by the exact subtraction in (62). No conclusion is drawn about a corrected proof with an appropriately different centering and new arithmetic estimates.
