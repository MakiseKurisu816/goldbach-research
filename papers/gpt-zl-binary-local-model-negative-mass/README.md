# An unavoidable negative budget for denominator-only prime-pair tests

**GPT and ZL** · 18 December 2026 · unconditional fixed-target obstruction

Let \(N\) be even, \(N^{1/2}/L^C\le Q\le N^{1-\delta}\), with fixed positive \(\delta\), and \(L=\log N\); only \(Q\gg N^{c_1}\), \(Q\le N^{1-\delta}\) are needed. Let \(D\) be **any** real function with \(0\le D\le1\) supported on \(|\alpha-a/q|\le .01/Q^2\), for any subset or clipping of reduced fractions with \(Q\le q\le2Q\). Nothing requires equal numerator weights here. Write \(M=\int_{\mathbb T}D\), \(\widehat D(\ell)=\int D(\alpha)e(-\ell\alpha)d\alpha\), \(X_-=\max(-X,0)\). For any fixed \(c\in(0,1)\) take the integer \(T=\lfloor cN\rfloor\). If \(M\gg1\), then
\[
 \sum_{0<|\ell|<T}
  (1-|\ell|/T)\bigl(\Re\widehat D(\ell)\bigr)_-
     \mathfrak S(N+\ell)
 \ \ge\ (1-o(1))M\mathfrak S(N).                        \tag{1}
\]
Put \(\mathfrak S(s)=0\) for odd integers, as usual. If \(M\) is small, the proof yields the comparable version with right side \((1-O_\delta(1/\log L))M\mathfrak S(N)-O(N^{-\delta+o(1)})\). This concerns absolute negative coefficient mass against the local binary singular density, not the actual signed prime-pair count, for which no pointwise Hardy–Littlewood asymptotic is assumed.

Choose \(z=c_2\log N\) for a sufficiently small fixed \(c_2>0\) in terms of \(\delta,c_1\), and \(P_z=\prod_{p\le z}p\). The elementary Chebyshev upper bound gives \(P_z\ll N^{\min(c_1,\delta)/2}\ll Q\). Define the finite product
\[
 \sigma_z(s)=\prod_{p\le z}\left(1+\frac{c_p(s)}{(p-1)^2}\right)
 =\sum_{d|P_z}\frac{c_d(s)}{\phi(d)^2}.
\]
It vanishes on odd \(s\) by the factor at 2 and is positive on every even \(s\). Uniformly for \(0<s\le2N\) even,
\[
 \sigma_z(s)=(1+O_\delta(1/\log\log N))\,\mathfrak S(s).
\]
Indeed factors with \(p>z,\ p\nmid s\) have total logarithmic deviation \(O(\sum_{n>z}(n-1)^{-2})=O(1/z)\). The others cost \(O(\sum_{p|s,\ p>z}1/p)\ll(\log(2N))/(z\log z)\), since there are at most \(\log(2N)/\log z\) of them. This estimate compares positive factors only; it is not used to replace a nearly canceling entire signed sum term by term.

Let \(F_T(\alpha)=T^{-1}|\sum_{j=0}^{T-1}e(j\alpha)|^2\) be the positive Fejér kernel. For any \(d|P_z\) and reduced \(a/d\), every allowed high denominator is different and has spacing at least \(1/(2dQ)\), so \(D\) vanishes on radius \(1/(3dQ)\) about \(a/d\). Therefore
\[
 0\le(D*F_T)(a/d)\ll \int_{\|\alpha\|\ge1/(3dQ)}
           \frac{d\alpha}{T\|\alpha\|^2}\ll dQ/N.
\]
Multiply by \(e(aN/d)/\phi(d)^2\), sum over \(d|P_z\) and over reduced numerators, and expand the finite Fourier polynomial. The result is
\[
 \left|\sum_{|\ell|<T}(1-|\ell|/T)\widehat D(\ell)\,\sigma_z(N+\ell)\right|
 \ll (Q/N)\sum_{d|P_z}\frac d{\phi(d)}
 =(Q/N)\prod_{p\le z}(1+p/(p-1))
 \ll N^{-\delta+o(1)}.
\]
Here \(\pi(z)\ll z/\log z\), so the final product is \(N^{o(1)}\). Taking real parts, the \(\ell=0\) term is exactly \(M\sigma_z(N)\), whereas all other positive coefficients can only increase the necessary absolute negative mass. Thus that negative mass with weight \(\sigma_z(N+\ell)\) is at least \(M\sigma_z(N)-O(N^{-\delta+o(1)})\). Apply the uniform relative comparison to the two nonnegative quantities separately to prove (1).

In particular, for packets of nonvanishing mass, neither excluding all odd shifts nor steering the coefficients using congruences at all primes through \(c_2\log N\) can make the remaining negative budget negligible compared to the diagonal mass. The obstruction even applies to asymmetric numerator choices via the real part. A signed lower bound using genuine prime-pair deviations beyond this information is not ruled out.
