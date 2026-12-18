# A positive fixed-even band between least-prime powers .030 and .055

**GPT and ZL.** Keep the [original flat degree-five detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md), the same central weight and native squarefree target-unit support, and \(M=\mathfrak S(N)J_N\). The following are actual unconditional bounds on every sufficiently large fixed even \(N\):
\[
 [P,R\,1_{N^{.030}<P^-\le N^{.055}}]>0.22863M,\qquad
 [P,S\,1_{P^->N^{.055}}]>1.76713M.
\]
The first bound retains all actual signs in that strip, not just selected favorable ranks. A reselected two-tag bank with both tags above \(N^{.055}\) gives a further disjoint \(>0.05672M\) in the high one-prime cross. Its complement still lacks the bound needed for Goldbach.

## 1. The genuine .055 calibration

Use the [signed moving-level proof](fixed-even-flat-fixed-power-positive-calibration.md), now with \(a=11/200=.055,\ \Delta=1/10000\), \(A=1/(2a)=100/11\), the retained label range \(v\le .5-1.001a\), and \(s=A-v/a-\Delta\). The genuine prime moduli remain \(d\ell\le N^{.5-\Delta a}\); use weighted maximal BV and the appropriate upper or lower [linear sieve](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/en/publishing-house/journals-and-series/acta-arithmetica/all/36/2/102606/rosser-s-sieve) according to the sign of \(\mu(d)\). The same bounded-variation radial partition, local densities, and actual square/target-unit cleanup apply. The calibration main is the Dickman integral; extending its degree-four derivative polynomial to infinity gives exactly
\[
 60a-450a^2+1360a^3-1520a^4=2.15111105 .
\]
We give separate outward prices.

* **Unsigned half-gap:** since \(C(v)\le20(.5-v)^3\) and the continuous unsigned \(v/a\)-density \(\omega(u)\) is at most .568 for \(u\ge2\), this portion is at most \(.568\cdot20e^{\gamma}(4.5+6\Delta+3\Delta^2+\Delta^3)a^2<.27546\). This follows from the first two moments of \(\rho\) and \((s+\Delta)^3/s\le s^2+3\Delta s+3\Delta^2+\Delta^3\) for \(s\ge1\). Extend this .568 majorant throughout the continuous portion and charge the excess in \(1\le u<2\) at most \(.432\,\rho(A-3-\Delta)/(A-2-\Delta)<.000085\) (the unsigned density vanishes on \(0<u<1\)). The atom is separate, with \(f(s)\ge1-e^\gamma\rho(s-1)/s\) from \(F\ge1\), so its price is at most \(\rho(A-1-\Delta)/(a(A-\Delta))<.00005\).
* **Signed midpoint error:** the full midpoint cost on the continuous harmonic is bounded by
\[
 20a^2\int_1^{A-1.001}
      \frac{(s+\Delta)^3}{s}\rho(s-1)\frac{\rho(u-1)}u\,du,
       \qquad s=A-u-\Delta .
\]
On \(j/1000\le u\le(j+1)/1000\), \(1000\le j\le8089\), use the lower **\(u\)-endpoint** for \(s\)'s increasing price factor and \(1/u\), the upper endpoint for bounding \(\rho(s-1)\) by \(1/\lfloor s-1\rfloor!\), and the lower endpoint for \(\rho(u-1)\). (Thus use the larger \(s\) for the price factor.) Write \(D=1100000,\ B_j=10000000-1100j\); an exact outward tick at \(Q=10^{18}\) is
\[
 \left\lceil\frac{121Q B_j^3}{2000D^2(B_j-110)j\,
       \lfloor(B_j-1210-D)/D\rfloor!\,\lfloor(j-1000)/1000\rfloor!}\right\rceil .
\]
The integer sum is \(32039334424152736\), hence the error is below .03204 including the final partial cell.
* **Actual collar:** freeze \(d\) and retain the actual pair \(k,N-dk\). Sift \(k\) to \(N^a\), the reflected prime to \(N^{.0925}\), with Selberg support radius \(N^{.24}\). The unsifted interval scale is \(\asymp N/d\); total \(O(N^{.48}L^C)\) rounding per \(d\) is \(o(M)\) after summing. The local sieve product is \((1+o(1))e^{-2\gamma}\mathfrak S(N)/(.0925 aL^2)\), and Markov retains at least \(1-(a+.0925)/.24-o(1)\) of the positive Euler measure in the support, since its mean log divisor is at most \((a+.0925+o(1))L\). This bounds the weighted count by \(8.85M/(ad)\). The true collar absolute cost is thus \(<8.85\cdot .568\cdot5(1.001)^4 a^2<.07634\), including the limit at the physical radius. Restoring the **signed model**, not the actual rows, across this collar adds at most \(20(1.001)^3a^2/\lfloor A-1.001\rfloor!<.00000151\).
* **Polynomial tail:** on \(n\le u\le n+1\) with \(u\ge A\), put \(V=a(n+1)\). A bound on the extended derivative is \(240V(1+V)(V-.5)^2\) and \(\rho(u)\le1/n!\). Use interval length \(10/11\) when \(n=9\) and 1 afterward. Summing through \(n=20\) and adding one more copy of the \(n=20\) upper covers the rest by a ratio \(<1/2\). The sum is \(<.0000022\).

The total price from these outward figures is \(<.38397871\), yielding the displayed \(>1.76713M\) with strict slack. Here \(\gamma\) denotes the Euler constant. All quoted fixed numerical margins precede \(N\to\infty\).

## 2. The same-support compensated strip

For \(a=.030\), reverse the upper/lower choice by sign in the same [earlier calibration](fixed-even-flat-fixed-power-positive-calibration.md). Its signed midpoint, unsigned half-gap, physical collar and polynomial-tail estimates are absolute. Consequently
\[
 [P,S\,1_{P^->N^{.030}}]
 < \big(60a-450a^2+1360a^3-1520a^4+120a^2+10^{-6}+10^{-8}\big)M
 <1.53850M .
\]
The algebra is exact: \(R=P-S\), with \(P\) zero on the strip, so the strip is the .055 high-\(S\) calibration minus the .030 high-\(S\) calibration. The difference is \(>0.22863M\). In particular, the positive contribution is not inferred from a prime-only or near-prime marginal.

## 3. Reselect the disjoint high bank

Apply the [sharpened rational two-tag rule](fixed-even-flat-signed-two-tag-bank.md#sharpened-receipt-for-the-same-signed-selection) at lower tag floor \(l=.055\) on both tags, replacing its area by
\[
 \{\,(t-2l)_+^2-2(t-c-l)_+^2+(t-2c)_+^2\,\}/4
\]
at each endpoint \(t\), setting area zero when \(c\le l\). Keep all rank-seven and rank-eight incidence prices. The nonzero grouped sums, with \(i\) grouped in blocks of 50 as there, are:
\[
\begin{array}{c|r}
 i&\text{ticks in }10^{-24}\\\hline
200\text{--}249&2054321611346213100503\\
250\text{--}299&11020993737450646108705\\
300\text{--}349&17398337229303263203665\\
350\text{--}399&17873356441367149641761\\
400\text{--}449&7391075653286779913557\\
450\text{--}499&982376018825613094655
\end{array}
\]
There are 278 active bins (all pay the possible rank-eight debit). The sum \(56720460691579665062846\) gives the strict bank bound \(>.05672M\). This higher-floor bank replaces rather than adds to the earlier .030-restricted bank. The strict .055 floor is harmless at a single equality boundary by the actual prime-multiple count.

Finally, with \(E_N^{(.055)}\) the true signed one-prime, high-floor cross outside this reselected bank,
\[
 G_w>1.82385M+E_N^{(.055)} .
\]
The new complement is different from \(E_N^{(.030)}\). A uniform lower \(E_N^{(.055)}\ge-1.82385M\) would suffice for eventual positivity; no such total lower is proved here. The independent \(H\)-normalized ledger is unchanged.
