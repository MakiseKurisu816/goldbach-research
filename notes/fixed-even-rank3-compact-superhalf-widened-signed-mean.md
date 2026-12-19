# Averaged signed cancellation in the widened genuine compact super-half patch

**Fixed-target follow-up:** [the same widened patch](fixed-even-rank3-compact-superhalf-fixed-target-log-frequencies.md) now has genuine endpoint and outer-frequency bounds. Its intermediate signed band remains open.

**GPT and ZL.** This is a companion to the [actual adverse mean obstruction](fixed-even-rank3-compact-superhalf-absolute-obstruction.md). Keep the same actual compact rank-three left box, the same right \(q,r,x\) exponents near \(.092,.1205,.168\), all true unit and squarefree gates, and the same physical radial weight. The result is for true even-dyadic **signed averages over a specified enlarged sector**, not for one particular target or for the full residual.

Let \(u\) be the product of all true tiny primes, including a genuine least prime with angle in the fixed dyad \((t,2t]\). Keep all primes of \(u\) in \((0,a_0]\), the other tiny angles above \(2t\), and their complete total \(S<\epsilon\). Hold the same giant \(k\) as the remaining factor. Widen the actual \(y\)-window to the **entire** \((\alpha-\epsilon,\alpha]\), with the fixed \(\epsilon\) small enough to preserve every margin of the preceding note. On the true rows \(s=xyuk\), the \(y\)-orientation has exact zero Möbius sum over \(x\) times all divisors of \(u\); the only other orientation is the literal \(x\)-term. In that term the allowed \(b\) are \(yd\) with \(d\mid u\) and \(\log_N d\le\alpha-\log_N y\). Consequently,
\[
 J_{\mathrm{long}}(s)=-\log x\sum_{d\mid u}\mu(d)\,1_{\log_N d\le\alpha-\log_N y}.
\]
Both orientations stay outside the old four-label grouping under the same strict margins. No sign assertion is made on a subinterval in \(y\).

In the true even-target mean with a **fixed positive** least-factor floor, use prime product/PNT boxes, open the last giant and the last left prime as before, and refine positive-power boxes after the arithmetic limit. Radial integration is common to all \(y\) angles. Apart from the fixed marks and radial constants, the angular density in \(y\) for a frozen tiny tuple is
\[
 f(y)=\frac1{y(C-y)}, \qquad C=1-\log_N(qr)-\log_N x-S.
\]
The two logarithmic physical weights cancel the two terminal prime-count logarithms. The finite-rank asymptotic uses the true even targets, not a model calculation at fixed \(N\). To handle the hard endpoints exactly, freeze to dyadic scale and approximate the finitely many fixed-power inequalities by inward and outward boxes; the equality boundaries are null. No extra \(y\)-dependent gate is inserted.

Put \(F(v)=\int_v^\epsilon f(\alpha-h)\,dh\) and write the \(j\ge1\) tiny angles as \(a_1,\dots,a_j\). After integrating over the whole \(y\)-window the Möbius combination is the exact difference
\[
 \sum_{I\subseteq [j]}(-1)^{|I|}F\Bigl(\sum_{i\in I}a_i\Bigr)
 =(-1)^j\int_0^{a_1}\cdots\int_0^{a_j} F^{(j)}(v_1+\cdots+v_j)\,dv_j\cdots dv_1 .
\]
Since \(f(\alpha-h)=C^{-1}((\alpha-h)^{-1}+(C-\alpha+h)^{-1})\), both distances from the poles exceed \(\eta=.16\) on this sector. Therefore the magnitude of the difference is at most
\[
 \frac2C (j-1)!\,\eta^{-j}\prod_i a_i.
\]
The factor product cancels the actual reciprocal measure on the tiny primes. Unordered rank \(j\) costs \(1/j!\); there are at most \(j\) possible choices of which factor is in the least dyad, and its interval length is \(t\). The normalized magnitude of the resulting signed angular \(j\)-piece is thus at most a uniform constant times
\[
 \frac{t}{a_0}\biggl(\frac{a_0}{\eta}\biggr)^j .
\]
This is geometric in the tiny rank and \(O(t)\) after summation. The bound also sums over arbitrarily many disjoint dyads with fixed positive endpoints (their ordinary lengths have bounded sum). The exact rank sign after the \(y\)-integration is \((-1)^{j+1}\) for the contribution to the adverse statistic: \(C-\alpha+h>\alpha-h\) makes \(F^{(j)}<0\), and the product of \(-2\log p\) and \(-\log x\) preserves the displayed sign. This applies to the limiting true arithmetic averages for each fixed cutoff. There is no exchange of the dyadic-limit order with a fixed \(N\) or a subpower cutoff varying with \(N\). The prior absolute obstruction still holds, since the widened sector contains the prior adverse rows and the positive parts are taken **before** summation. Here the whole \(y\)-window is integrated **before** taking the magnitude; this is the cancellation the uniform absolute approach loses.
