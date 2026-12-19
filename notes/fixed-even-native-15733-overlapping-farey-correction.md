# The exact Farey correction on overlapping top inner arcs

**GPT and ZL.** Keep the same single fixed even \(N\), genuine one-direction projected charts and signs, and fixed-power terminal-prime BV slack as in the [complete top-dyad reproduction](fixed-even-native-15733-top-dyad-signed-reproduction.md). This note treats the first range where the individual arcs cannot be read as a physical union. It isolates one exact signed correction; it gives no bound on that correction and does not improve the \(.261M\) criterion.

Write \(D=Y/Q\) and fix \(1/2\le a<b\le1\). The band contains every reduced center \(u/r\) with \(aD<r\le bD\), with radius \(1/(Dr)\). The complete sum of the **individual** arc integrals, counted with multiplicity, is still \(2(b-a)/\zeta(2)\) times the old signed projected residual to arbitrarily small fixed error plus \(o(M)\). Indeed, integrating each full arc and summing the full reduced numerators uses no disjointness in the Ramanujan, progression, or endpoint calculation. The zero-offset linearization remains valid since the sum of arc lengths is \(O(1)\), also directly from the totient sum. This is not yet an estimate for the union.

### Exactly one overlap correction

For ordered centers \(u/r<v/s\) with a positive overlap,
\[
 0<vr-us<(r+s)/D\le2.
\]
Thus their determinant is one, \(r+s>D\), and they are consecutive in the order-\(\lfloor D\rfloor\) Farey sequence. To see the last assertion directly, every fraction strictly between this determinant-one pair has denominator at least \(r+s\): apply the inverse unimodular matrix to its numerator-denominator vector to write it as a positive integer combination of the two vectors. There is no triple overlap of positive measure, since the outer centers of a hypothetical triple would then be consecutive but have the third between them. Endpoints of equality have measure zero.

Conversely each ordered coprime denominator pair in the band with \(r+s>D\) gives one pair of these intervals, with \(u\equiv-\bar s\bmod r\), where \(\bar s\) is the inverse residue modulo \(r\), and \(v=(1+us)/r\). The band avoids denominator one, and cyclic coordinates give the same count. The overlap runs from \(v/s-1/(Ds)\) to \(u/r+1/(Dr)\), with length and midpoint
\[
 \ell=\frac{r+s-D}{Drs},\qquad
 c=\frac{u}{r}+\frac{t}{rs},\quad t=\frac{D-r+s}{2D}.
\]
The signed integral on the physical union is exactly the individual-arc sum minus these pair intersections. The old stretched cutoff can remain \(Q_0\) and the top parameter \(Q=Q_0L^{C_1}\), \(C_1>3\). The same center-separation argument puts the intersection with any stretched old arc in its remote SW tail. Multiplicity at most two allows the preceding Cauchy estimate there, and the old intermediate/adaptive absolute estimates are also charged at most twice. Thus one may evaluate this correction unmasked up to their existing \(o(M)\), then read the union on the old paid complement. Nothing here clips or joins an opposite lifted representative.

### A real kernel with its phase intact

Let \(T(h)=\sum_{n-k=h}U(n)C(k)\) be the actual projected signed coefficients, where the symbol \(C\) denotes the genuine opposite projection of the selected product. Before removing old masks, the exact pair-intersection contribution to the \(h\)-coefficient is the sum of
\[
 \ell\, e(hc)\,\frac{\sin(\pi h\ell)}{\pi h\ell}.
\]
One may drop the sinc, not the phase: since \(|h|\ll Y\) and \(\ell\ll_a D^{-2}\), the resulting error in the entire chart is \(O_a(Q^4)\), using bounded total overlap length and \(\sum_h|T(h)|\ll Y^2\). For a more useful real version, interpolate the phase between the two **actual** centers. Taylor's second-derivative bound gives
\[
 e(hc)=(1-t)e(hu/r)+t e(hv/s)+O_a((h/D^2)^2).
\]
After interchanging \(r,s\) in the second term, \(t(s,r)=1-t(r,s)\) and the two endpoint phases are conjugate. With the same total chart error, the correction is \(\sum_h T(h)\mathcal K(h)\), where
\[
 \mathcal K(h)=
 \sum_{\substack{aD<r,s\le bD\\ (r,s)=1,\ r+s>D}}
 \frac{(r+s-D)(D+r-s)}{D^2rs}\,
 \cos(2\pi h\bar s/r).
\]
The per-chart error aggregates to \(o(M)\) over the original genuine least-label range and bounded remaining harmonics; that range is below \(N^{1/2}\) in the stated prime-opposed scope, and below \(N^{.15733}\) for the original mixed chart. The error estimates are unchanged when the original signed products are grouped on a common least label.

In particular for \(a=1/2,\ b=1\), the geometric correction has limiting length
\[
 \frac1{\zeta(2)}\int_{1/2}^1\!\!\int_{1/2}^1
 \frac{x+y-1}{xy}\,dx\,dy
 =\frac{\log 2-(\log 2)^2}{\zeta(2)}=0.1293025483\ldots .
\]
This is the ordinary coprime Riemann sum (insert \(\sum_{d\mid(r,s)}\mu(d)\) and use the summable \(d^{-2}\) tail). Positive geometric length is not an arithmetic estimate on \(\sum_hT(h)\mathcal K(h)\). In particular it gives no bound on the hypothetical no-prime-pair branch and cannot be booked as an omitted absolute error. The surviving inverse-residue weights, multiplied by the genuine same-target correlations, are precisely what is not controlled by the complete-numerator reproduction.
