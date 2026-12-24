# A positive composite-square criterion at the exact fixed even target

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof.

Use the prescribed even \(N\), \(L=\log N\), fixed nonnegative smooth compact radial \(W\) of positive integral, and exact \([F,H]=\sum_n W(n/N)F(n)H(N-n)\). Write \(P\) for the genuine prime indicator with the actual target-unit flag, \(G=[P,P]\), and \(M=\mathfrak S(N)NL^{-2}\int W\). The target flag costs nothing at leading order for genuine central primes.

Let \(0<B<1/4\) be fixed and choose a real \(C^\infty\) profile \(\chi\) on \([0,\infty)\) with support in \([0,B]\) and \(\chi(0)=1\). Define actual arithmetic words
\[
 A(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\chi(\log_n d),\qquad Q=A^2,\qquad J=Q-P,
 \qquad c_\chi=\int_0^\infty \chi'(u)^2\,du .
\]
The actual \(J\) is nonnegative and zero on every prime: \(A(n)=1\) on an eligible true prime and \(P=0\) on genuine composites. Its complete positive composite square obeys
\[
 \boxed{G=[J,J]-(c_\chi^2-2c_\chi)M+o_{B,\chi,W}(M).}                         \tag{1}
\]
A sufficiently strong independent lower on the true positive square \([J,J]\), with a fixed margin above its displayed threshold, would prove a prime pair at these prescribed targets. The inequality is not obtained here. This is distinct from the original signed .048 raw-square ledger and from the [smooth pure composite finite-rank criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md).

## 1. The arithmetic principal terms

For \([P,Q]\), open the two actual divisor labels \(d_1,d_2\) on the Q row and let \(l=[d_1,d_2]\) be their literal squarefree lcm. Every active label is \(\le N^B\) and \(l\le N^{2B}\), and \(l\) is an actual target unit. Ordinary prime BV at the strict level \(N^{2B}\) yields the principal
\[
 \int W(x/N)\frac{dx}{\log x}
     \sum_{d_1,d_2}\frac{\mu(d_1)\mu(d_2)}{\varphi(l)}
                  \chi(\log_{N-x} d_1)\chi(\log_{N-x} d_2),                 \tag{2}
\]
with \(o(M)\) error; exact support, target units and real central radial variables are preserved. The weight for each fixed pair has uniformly bounded radial variation. The multiplicity over a given \(l\) is \(\le \tau(l)^2\), allowable by Cauchy: if \(E(l)\) is the ordinary prefix discrepancy, \(\sum \tau(l)^2 E(l)\le (\sum E(l))^{1/2}(\sum \tau(l)^4E(l))^{1/2}\), and \(E(l)\ll N/l\) by the trivial residue floor and the equally harmless bound with a fixed log power on the ordinary principal. The second factor is \(N^{1/2}L^{O(1)}\). This uses ordinary BV with sufficiently strong log saving, not weighted distribution beyond its level. Reflection proves the analogous \([Q,P]\) with the same leading coefficient.

For \([Q,Q]\), open all four actual labels, with true \(l=[d_1,d_2]\) in \(x\), \(r=[d_3,d_4]\) in \(N-x\). A common factor of \(l,r\) would divide \(N\) and is excluded by the actual target units. Hence only \((l,r)=1\) and \((lr,N)=1\) occur. The CRT in \(n\) modulo \(lr\) and true target-unit inclusion-exclusion give density \(\varphi(N)/(Nlr)\), with \(N^{o(1)}\) floor error per fixed quartet after Abel. The aggregate total floor is the genuine \(N^{4B+o(1)}=o(M)\), not an independent product estimate for two prime rows. Apply the CRT at the original radial variables \(x,N-x\); no logarithmic angle is frozen at the wrong integer. Principal weights are the true signs \(\prod\mu(d_i)\) and the same original profile on each label.

## 2. Exact Euler normalization and the energy \(c_\chi\)

Extend \(\chi\) smoothly through zero to a compactly supported function on \(\mathbb R\) agreeing on its given nonnegative domain. Let \(F(u)=e^u\chi(u)\) for that extension and use Fourier convention \(\widehat F(t)=\int F(u)e^{itu}\,du\). The exact profile at real \(y\asymp N\) is
\[
 \chi(\log_y d)=\frac1{2\pi}\int_{\mathbb R}
                 \widehat F(t)\,d^{-(1+it)/\log y}\,dt.
\]
The Fourier transform is Schwartz. The unrestricted Euler sums after this insertion are absolutely convergent, since the real parts \(1/\log y\) are positive. Their absolute values are bounded by \(L^{O(1)}\) uniformly in the imaginary variables: each local absolute factor is \(1+O(p^{-1-c/L})\), and the prime sum is \(O(\log L)\) by the real zeta Euler product. Thus tails where any \(|t|>L^{1/10}\) contribute arbitrary fixed inverse log powers. The numerical sums originally finite because of \(\chi\) may therefore be evaluated by these absolutely convergent Euler integrals.

With \(s,t\) on the same real arm, let \(Z(s,t)=\zeta(1+s+t)/(\zeta(1+s)\zeta(1+t))\). The Euler series of the sum in (2) before profile insertion is
\[
 Z(s,t)H_{N,2}(s,t)
 =\prod_{p\nmid N}\left(1-\frac{p^{-s}+p^{-t}-p^{-s-t}}{p-1}\right).
\]
At \((0,0)\) the normalized factor \(H_{N,2}\) is exactly \(\mathfrak S(N)\): at a good \(p\) its factor is \((1-2/p)/(1-1/p)^2\), and at an omitted \(p\mid N\) it is \((1-1/p)^{-1}\), including the actual prime \(2\).

For the four label CRT density, excluding its external \(\varphi(N)/N\) for the moment, the Euler product is
\[
 Z(s_1,s_2)Z(s_3,s_4)H_{N,4}({\bf s})
 =\prod_{p\nmid N}
 \left(1-\frac{p^{-s_1}+p^{-s_2}-p^{-s_1-s_2}
                   +p^{-s_3}+p^{-s_4}-p^{-s_3-s_4}}p\right).
\]
There is no good-prime term supported on both arms: the underlying two divisibility roots are distinct modulo the actual \(p\nmid N\). At zero the normalized good factors are again \((1-2/p)/(1-1/p)^2\); the omitted \(p\mid N\) have factor \((1-1/p)^{-2}\). Thus \((\varphi(N)/N)H_{N,4}(0)=\mathfrak S(N)\), not its square.

These are genuine uniform local approximations on the retained Fourier events. For good primes the ratios have \(1+O(p^{-2})\) expansion with first derivatives \(O((\log p)/p^2)\) when all real parts of \(s_j\) are nonnegative and \(\max|s_j|=o(1)\) (the finitely many small odd primes are nonvanishing in this neighborhood of zero). The actual omitted-prime ratio derivatives have summed bound \(O((1+\log L)^2)\), by splitting actual prime divisors of \(N\) at \(L^2\) and using their true log budget. Hence each normalized \(H\) can be replaced by its exact zero value with relative \(o(1)\), uniformly on the retained Fourier events and actual \(x,N-x\).

The simple pole of zeta gives \(Z(s,t)=st/(s+t)(1+o(1))\) uniformly near zero on these events, and \(|st/(s+t)|\ll(1+|\operatorname{Im}(s)\log y|)(1+|\operatorname{Im}(t)\log y|)/\log y\) on a common arm \(y\). All relevant first moment integrals against the Schwartz transforms are finite, so this comparison is legitimate even if the imaginary parts nearly cancel. For \(s=(1+i\xi)/\log y,\ t=(1+i\eta)/\log y\), the retained expression continues to the full absolutely integrable Fourier integral. The identity
\[
 \frac{st}{s+t}=\frac1{\log y}\int_0^\infty
      (1+i\xi)(1+i\eta)e^{-(2+i\xi+i\eta)u}\,du
\]
and genuine Fourier inversion yield exactly \(c_\chi/\log y\); each slot yields \(-\chi'(u)\), so the sign is positive. Two independent arm integrals in the four-label case give \(c_\chi^2/(\log x\log(N-x))\), with the already checked single true singular factor outside. Restoring real radial integration gives \([P,Q]=[Q,P]=c_\chi M+o(M)\), \([Q,Q]=c_\chi^2M+o(M)\). The exact algebra \(J=Q-P\) then proves (1).

## 3. An explicit admissible short profile and the independent target

For \(B=.24999,\ \eta=.000005\), put \(b=B-2\eta=.24998\). On the real line take \((1-u/b)_+\), extending it linearly to \(u<0\), and smooth by any fixed even nonnegative \(C^\infty\) mollifier of integral one supported in \([-\eta,\eta]\). Restrict the resulting \(\chi\) to \(u\ge0\); the linear part and evenness give \(\chi(0)=1\) exactly. Its positive-domain support ends at \(b+\eta=B-\eta<B\). By Jensen under the mollifier, \(c_\chi\le1/b\): for each offset \(v\) the derivative square of the unsmoothed translated profile integrates to \((b+v)/b^2\) on \(u\ge0\), and the mean offset is zero. The exact rational upper on the required coefficient is
\[
 \frac1{b^2}-\frac2b=\frac{1250100000}{156225001}
                      =8.001920256028676\ldots <8.001921 .
\]
Here \(c_\chi>1\), by Cauchy and its actual support, so the comparison is in the correct monotone direction. Therefore any independent genuine uniform lower above \(8.001921 M\) on this actual \([J,J]\), with a fixed margin, suffices. None is proved by the arithmetic calibration: using the equality back to estimate \([J,J]\) would leave \(G\) unchanged. Both positive weights in the surviving covariance are true composites. In particular the word is not a surrogate rough indicator whose prime or terminal factors may be counted as independent.
