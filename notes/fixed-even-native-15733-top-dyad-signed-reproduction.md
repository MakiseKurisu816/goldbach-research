# A fixed-target signed reproduction identity on complete top inner dyads

**GPT and ZL.** On the genuine one-direction fixed-even charts of the [measured route](fixed-even-native-15733-wider-inner-cores-and-overlap.md), a complete top dyad reproduces a fixed fraction of the signed residual on that chart. It cannot be treated as an \(o(M)\) deletion. The fraction scales down the sufficient threshold by the same factor as the residual, so this does **not** improve the .261M inequality or prove Goldbach.

Use the actual common least label \(m\) and a fixed independent physical box, with the same scores and target-unit flags, \(Y=N/m\) and \(L=\log N\). We assert the formula on the boxes where the opposite terminal-prime BV wall has fixed-power slack for \(m\): in particular for the \(L_\epsilon\) least against any retained \(H\) terminal, or for prime-opposed least labels bounded by \(N^{1/2-\delta}\) with fixed \(\delta>0\). The prime-opposed rank-two boxes all the way up to the moving balanced edge are not needed for the scoped identity here. Write \(U(n),C(k)\) for the real projected sequences with \(C(k)=B(N-mk)\) and opposite Fourier signs. Let \(a,c\) denote their genuine continuum densities in \(n,k\), including \(m/\varphi(m)\) in the opposite progression, and put \(F(h)=\int a(k+h)c(k)\,dk\). If opposite factors are frozen, take this formula for each actual conforming label, then sum. The profile bounds scale as \(O(1/L)\) in sup and total variation, after the appropriate reciprocal factors for any additionally frozen labels. In particular
\[
 \|F\|_\infty+\operatorname{Var}(F)\ll Y/L^2,\qquad
 \|F''\|_{\rm TV}\ll 1/L^2
\]
by convolution of the two bounded-variation measures in the second bound. Physical terms with shared true labels are excluded from the outset by the target-unit rule; in the continuum their total is negligible by the fixed-power squared reciprocal prime harmonic. All statements below about analytic errors are after summing the actual physical charts, not BV for every individual \(m\).

Fix \(0<\alpha_1<\alpha_2<1/2\), \(D_i=\alpha_iY/Q\), \(Q=L^B\). Take all reduced centers with \(D_1<r\le D_2\), half-width \(Q/(rY)\). They are disjoint since at distinct centers \(1/(rr')\) exceeds the sum of the widths. Denote the union by \(\mathcal T\), and set \(\lambda=2(\alpha_2-\alpha_1)/\zeta(2)\). Let
\[
 T(h)=\sum_{n-k=h}U(n)C(k).
\]
Integrating the oscillations in the symmetric half-width replaces the sinc by its zero-offset value \(2Q/(rY)\) with relative kernel error \(O(Q^4/Y^2)\), uniformly for \(|h|\ll Y\). The total absolute error is negligible even with the trivial bound on summed weights and with \(|c_r(h)|\le r\). More explicitly the loss per chart is at most \(O(Q^4)\), negligible versus \(Y/L^A\) for any fixed \(A\). The exact Ramanujan expansion after this replacement is
\[
 \frac{2Q}{Y}\sum_s\frac{\mu(s)}s
     \sum_{D_1<ds\le D_2}\sum_{j\in\mathbb Z}T(dj).
\]
The diagonal is \((\lambda+o(1))T(0)\) by the mean of \(\varphi(r)/r\). The true two-form upper sieve on each actual progression gives the corresponding diagonal upper of order \(\mathfrak S(N)Y/L^2\); bounded angular scores and bounded genuine frozen harmonics preserve this scale.

For \(j\ne0\), choose \(S=\exp(C_0(\log L)^2)\) with \(C_0\) sufficiently large. At \(s>S\), freeze \(d,j\). The ordinary Möbius prime number theorem by partial summation gives \(O(\exp(-c\sqrt{\log S}))\) on the exact \(s\)-interval. The remaining absolute sum is \(O(Y^2 L)\), from the divisor sum over nonzero literal differences \(h\) and \(O(Y)\) possible pairs per difference. This error is negligible for any required fixed log power by choosing \(C_0\).

For \(s\le S\), \(|j|\ll QS\). At fixed actual \(k\), the \(d\) sum is exactly an interval in \(n\) with \(n\equiv k\bmod |j|\) and offsets \(D_1j/s,D_2j/s\). Use prime BV for the largest actual terminal of \(U\) after freezing its other factors; the moduli in this step are the subpower integers \(|j|\). Next smooth only by integration: the returned weight in \(k\) is an integral of \(a\) over the moving interval, with sup and variation \(O(Y/L)\). Apply terminal BV to the actual opposite residue at modulus \(m|j|\), freezing any other real opposite labels. Both steps keep the original radial and interval weights by partial summation. For the first error summed over the actual \(k\), use the real positive count \(O(Y/L)\) (or its fixed-label version) and maximal BV summed over \(j\), times at most \(Q\sum_{s\le S}1/s\) before division by the radial scale. For the second, the \(1/\varphi(|j|)\) from the first step cancels the number of unit \(k\)-residues; the same log prefactor suffices. Each modulus \(m|j|\) determines the genuine least prime \(m\) uniquely since \(|j|\) is subpower; for a declared fixed-power multi-label chart its bounded literal presentations suffice as well. Thus no subpower factor is lost by paying the same BV error once for every possible \(s\) or residue. The fixed-power terminal margins in the stated scope absorb the moduli, and the weighted summation of the remaining real reciprocal labels is bounded.

At a prime \(p\mid j\), the actual excluded \(k\)-residues are \(0,Nm^{-1}\pmod p\) (the latter rescaled by a unit if opposite factors were frozen). They coincide exactly when \(p\mid N\). None of the fixed-power labels can divide \(j\). Therefore the returned density factor is \(G_N(|j|)/|j|\), where \(G_N\) is multiplicative and
\[
 G_N(p^\ell)=\frac{p(p-\nu_N(p))}{(p-1)^2},\qquad
 \nu_N(p)=1\ (p\mid N),\quad 2\ (p\nmid N).
\]
After \(h=xj\), summing both signs, the off-diagonal expression is
\[
 \frac{2Q}{Y}\sum_{s\le S}\frac{\mu(s)}s \int_{D_1/s}^{D_2/s}
    \sum_{j\ge1}G_N(j)\{F(xj)+F(-xj)\}\,dx .
\]
Writing \(G_N=1*g_N\), its squarefree Euler factor is \(g_N(p)=G_N(p)-1\); \(\sum_d g_N(d)=\mathfrak S(N)\). For a lattice of spacing \(\Delta\), the two-sided sum without zero is \(\Delta^{-1}\int F-F(0)\), with error \(O(\min(\Delta\|F''\|_{\rm TV},\operatorname{Var}F))\). Apply this with \(\Delta=xd\) and split \(d\le\sqrt Q\) versus larger \(d\). The tail bound \(\sum_{d>\sqrt Q}|g_N(d)|\ll e^{-B/2}\mathfrak S(N)\) follows by tilting with exponent \(1/\log L\); the Euler ratio is bounded by the sum of \((p^{1/\log L}-1)/p\) over \(p\mid N\), splitting at \(L^2\), with the good-prime absolute factors convergent. This gives total error \(O_{\alpha_1,\alpha_2}(e^{-B/2}M)+o(M)\), with fixed-weight constants. The integral part is multiplied by \(\sum_{s\le S}\mu(s)/s\) and is negligible. The endpoint gives \(-\lambda \mathfrak S(N)F(0)\). Thus the complete dyad reproduces \(\lambda(T(0)-\mathfrak S(N)F(0))\), with the small aggregated error just stated.

### Removing the old paid masks

Use separate fixed logarithmic parameters: \(Q_0\) for the old stretched cutoff (including the fixed logarithmic enlargement if used), and \(Q=Q_0 L^{C_1}\), with \(C_1>3\), for this top dyad. This changes neither the Ramanujan calculation nor the terminal prime BV slack on the actual boxes. Distinct old and top rational centers are separated by at least \(1/(r q)\gg L^{C_1}/Y\), because \(q\le Q_0\) and \(r\le \alpha_2Y/Q\). The top radii \(Q/(rY)\ll Q^2/Y^2\) are negligible compared with this separation. Therefore the intersection is entirely in the remote tail \(|Y\beta|\gg L^{C_1}\) of the old stretched arcs, where \(\beta\) is inner offset from the old center. On those arcs the genuine inner SW principal decays as
\[
 \ll \frac{|\mu(q)|}{\varphi(q)}\,\frac{Y}{L(1+Y|\beta|)} .
\]
Its squared tail over all old arcs is \(O((Y/L^2)L^{-C_1}\log Q_0)\); the SW error on the entire stretched range is negligible at the original sufficiently small stretched exponent. Cauchy with the real projected \(C\) energy \(O(Y/L)\) pays the intersection at \(o(M)\) after the genuine frozen harmonics. This proof does not replace \(C\) by a principal on an individually clipped arc. The intersections with the two existing absolutely paid higher-core families also cost \(o(M)\) by absolute domination on those families, in the one-direction representative only.

For completeness, on the stated chart and after summing the actual labels, the old full stretched principal is \(\mathfrak S(N)F(0)\) to adjustable fixed error and \(o(M)\): on \(|Y\beta|\le L^A\) use both genuine principals, with opposite BV at \(mq\) and all \(b\) summed as \(c_q(Nm^{-1})=c_q(N)\). The tail \(|Y\beta|>L^A\) is paid by the same inner SW squared-tail and Cauchy for any fixed \(A>1\); the continuum tail has both decays, and restoring the \(q\)-tail uses the same tilted Euler bound for \(\mu(q)^2|c_q(N)|/\varphi(q)^2\), now at \(Q_0\). This identifies the bracket-minus-principal on these genuine boxes with their old projected signed minor expression. In particular the part of \(\mathcal T\) outside the paid masks equals \(\lambda\) times that expression, to adjustable fixed error and \(o(M)\). The factor can approach \(1/\zeta(2)\), but removing it scales the corresponding criterion too. This is not signed cancellation against the rest of the fixed-even integral and does not settle the overlapping higher top arcs or give a prime-pair lower bound.
