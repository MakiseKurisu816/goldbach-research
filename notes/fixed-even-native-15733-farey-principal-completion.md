# The principal completion mode of the Farey overlap reproduces the same signed residual

**GPT and ZL.** Use the same fixed even target, genuine one-direction chart \(Y=N/m\), fixed-power terminal BV slack, and signed original pairing as the [top-dyad reproduction](fixed-even-native-15733-top-dyad-signed-reproduction.md) and [Farey near-shift comparison](fixed-even-native-15733-farey-near-shift-payment.md). There are two different uses of “zero”: zero physical shift \(h=0\) in the projected correlation, and zero **completion** frequency in the denominator variable. This note evaluates the latter **including every physical shift**. No upper on the remaining nonzero completion modes is asserted.

Put \(D=Y/Q\), and use the band \(aD<r,s\le bD\) with fixed \(1/2\le a<b\le1\). For \(a\le x\le b\) put
\[
 B(x,y)=\frac{(x+y-1)(1+x-y)}{xy}\,1_{\{a<y\le b,\ x+y>1\}},\qquad
 W(x)=\int_a^b B(x,y)\,dy.
\]
This is the dimensionless weight of the real kernel in the [overlap calculation](fixed-even-native-15733-overlapping-farey-correction.md). It is bounded and uniformly of bounded variation in \(y\), and \(W\) is of bounded variation in \(x\). Since the \(s\)-interval has length at most \(r\), its zero discrete Fourier coefficient modulo \(r\) is
\[
 \overline B_r=\frac1r\sum_s B(r/D,s/D)=\frac{W(r/D)}{r/D}+O_a(D^{-1}).
\]
The exact zero completion term is \(D^{-2}\sum_r \overline B_r c_r(h)\), with \(c_r\) the Ramanujan sum. Replacing \(\overline B_r\) by its real integral gives
\[
 K_{\rm pr}(h)=\sum_{aD<r\le bD} \frac{2}{Dr}\frac{W(r/D)}{2}\,c_r(h).
\]
For \(h\ne0\) the replacement error is \(O_a(D^{-2}\tau(|h|))\), by \(\sum_{r\asymp D}|c_r(h)|\le\sum_{r\asymp D}(r,h)\ll D\tau(|h|)\); at zero it is \(O_a(D^{-1})\). Combining \(|T(h)|\ll_\epsilon Y\) with the elementary divisor sum over \(|h|\ll Y\), the true summed error is \(O_{a,\epsilon}(Q^2L+Q)\) per chart, negligible after summing actual least labels and after the usual real harmonic costs.

The last expression is exactly the complete centered arc kernel (with its negligible sinc linearization) on this band with denominator weight \(W(r/D)/2\). Apply the earlier full-numerator reproduction to this weighted kernel by partial summation in the upper endpoint. The required endpoint uniformity follows from the original proof: the diagonal totient sum is uniform for endpoints in \([aD,bD]\); the large-\(s\) Möbius intervals and the small-\(s\) prime progression intervals are bounded by the same maximal bounds; and the trapezoid error integrates over intervals contained in \([aD/s,bD/s]\). These bounds are uniform in the endpoints, including when their difference tends to zero (no division by interval length). In the weighted continuum calculation the integral part contains \(\int W(xs/D)\,dx/x=\int_a^b W(v)\,dv/v\), independent of \(s\), so its Möbius cancellation is unchanged. The lattice endpoint is multiplied by \(\int W(xs/D)\,dx=(D/s)\int_a^b W(v)\,dv\); with the outside \(1/D\), the remaining \(s\) sum is \(\sum_s\mu(s)/s^2\). The diagonal multiplier is the same weighted mean of \(\varphi(r)/r\). Thus if \(R_m=T(0)-\mathfrak S(N)F(0)\) denotes the same bracket-minus-principal expression on this chart, the principal completion term returns \(\lambda_{\rm pair}R_m\), with arbitrarily small fixed-scale error and \(o(M)\) after physical summation. The multiplier is
\[
 \lambda_{\rm pair}=\frac1{\zeta(2)}\int_a^b W(x)\,dx
 =\frac1{\zeta(2)}\int_a^b\int_a^b
       \frac{(x+y-1)_+}{xy}\,dy\,dx.
\]
The second identity follows from interchanging \(x,y\) and averaging the two weights. It is the geometric pair-overlap measure in the limit. For \(a=1/2,\ b=1\), it is \((\log2-(\log2)^2)/\zeta(2)\). Therefore the Ramanujan part of the overlap reproduces a proportion of the **whole signed residual**, not just its geometric diagonal.

Let \(K_{\rm np}\) denote the remaining, nonzero completion modes of the exact linearized kernel. For a precise statement about what is left, its zero **physical** shift may also be dropped at negligible cost: \(|K_{\rm np}(0)|\ll_a D^{-1/2}L^4\) by the same completion estimate for \(k\ne0\), with \(h=0\), and \(|T(0)|\ll_\epsilon Y\). In fact the terms at \(h=0\) there are ordinary Ramanujan sums in the other variable, but this improvement is unnecessary. The earlier short-shift bound applies to the nonprincipal part separately. In fact the cut can be widened as follows. 
### Enlarging the nonprincipal short-shift cut

The completion bound in the previous note improves to \(|K_{\rm np}(h)|\ll_a D^{-1/2}L^2\), uniformly in \(h\). Indeed the Fourier divisor sum over \(k\ne0\) costs \(O_a(L\sum_{d\mid r}d^{-1/2})\). Instead of majorizing the inner divisor sum by \(\tau(r)\), use
\[
 \sum_{r\ll D}\tau(r)\sum_{d\mid r}d^{-1/2}
 \le\sum_{d\ll D}d^{-1/2}\tau(d)\sum_{\ell\ll D/d}\tau(\ell)
 \ll DL \sum_{d\ge1}\frac{\tau(d)}{d^{3/2}}\ll DL .
\]
This gives the claimed bound after restoring \(D^{-2}\) and the Weil square root.

For an actual projected coefficient, the true two linear forms \(k+h,N-mk\) are both rough to a sufficiently small fixed power on the original chart. An ordinary dimension-two upper sieve on the actual \(O(Y)\) interval gives
\[
 |T(h)|\ll_\epsilon \frac{Y}{L^2}
    \prod_{\substack{p\mid N+mh\\p>2,\,p\nmid m}}\left(1+\frac1{p-2}\right).
\]
Here \(h\) is in the short range below; \(N+mh\asymp N\) is a positive integer. For primes not dividing \(m\) the two roots coincide exactly when \(p\mid N+mh\); the frozen \(m\) consists of fixed-power labels, so at the small sieve primes there are no further large factors or root collisions. The parity local factor is either bounded or the actual attendance is zero. Bounded signed scores are estimated in absolute value; one does not split the opposite sequence into unrelated marginals.

For \(0<|h|\le V\) this product has sum \(O(V+L^{C_2})\) uniformly over the actual \(m,N\): expand its squarefree factors and count \(N+mh=0\bmod d\) in \(O(V/d+1)\) possibilities for \((d,m)=1\). The weighted \(1/d\) sum converges, and the other terms are bounded by the Euler product up to \(O(N)\), at most a fixed log power. For \(V=\sqrt D/L^{2+\eta}\) with fixed \(\eta>0\) this yields total nonprincipal short-shift cost \(O_{a,\epsilon}(Y/L^{2+\eta})+o(Y/L^2)\), summable to \(o(M)\) over the same genuine frozen labels.

The stretched old-mask intersections remain negligible on the total overlap as already proved with separate \(Q,Q_0\); this representation uses the unmasked kernels only after that error has been paid.

Consequently the physical union on each stated chart is the complete-individual multiplier \(2(b-a)/\zeta(2)\) **minus** \(\lambda_{\rm pair}\), times the same \(R_m\), minus the arithmetic correction
\[
 \sum_{|h|>\sqrt D/L^{2+\eta}} T(h) K_{\rm np}(h)
\]
up to the stated errors in the full physical sum. This correction is still open. Dropping the principal completion part without scaling the criterion, or treating the remaining nonprincipal large shifts as negligible, would not be justified. In particular this is a structural localization, not a stronger \(.261M\) upper or a prime-pair lower bound.
