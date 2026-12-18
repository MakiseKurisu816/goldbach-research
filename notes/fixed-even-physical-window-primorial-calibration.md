# A fixed logarithmic physical window loses a true signed arithmetic tail

**GPT and ZL** · 18 December 2026

This is a sharpness check on the [complete physical localization](../papers/gpt-zl-binary-complete-physical-localization/README.md#5-narrow-scalar-localization-k-can-be-only-a-slowly-growing-power-of-l), on a fixed positive smooth near-root denominator patch. We keep the genuine two-prime weights and a fixed even target. The arithmetic calibration uses the **same primitive Dirichlet GRH** as the parent proof. It is not a claim about a Goldbach counterexample and gives no bound on the sign of the remaining whole Goldbach defect.

Take the notation \(W,h,Q,G_w,J_N,\rho,H\) and local coefficients \(b_j=\sum_{d\mid j}a_d\) from the [all-modulus short-cofactor identity](../papers/gpt-zl-binary-all-moduli-short-cofactors/README.md); in particular \(\rho(0)=1\) and \(b_0=\mathfrak S(N)\). Let \(I_W=\int xW(x)h(x,0)\,dx>0\) and
\[
 \Psi(x)=x\sum_{n\ne0}\frac{\varphi(|n|)}{|n|}\widehat\rho(nx).
\]
For every fixed \(C>0\), the actual compensated patch \(Z_K\) cut by \(\rho((p+p'-N)/(Kq))\) at \(K=(\log N)^C\) satisfies
\[
 Z_K=\mathcal A_Q\bigl(G_w-\mathfrak S(N)J_N\bigr)+I_W J_N\sum_d a_d\Psi(K/d)+o(H),
 \qquad \mathcal A_Q=\frac{c_Q}{Q^2}\sum_q\varphi(q)W(q/Q)h(q/Q,0).
\]
On the sequence \(N=\prod_{p\le y}p\), the correction divided by \(I_W\mathfrak S(N)J_N\) tends to \(\Pr(D>C)/\zeta(2)>0\), where \(D\) is the sum of the points of a Poisson process of intensity \(du/u\) on \((0,1]\). In particular a **fixed** logarithmic power does not uniformly reproduce the full smooth-patch coefficient. A slowly growing logarithmic exponent, as in the parent paper, is not contradicted.

## Keep the full local calibration error

In the parent proof use \(V=(\log N)^A\) with \(A\) large after \(C\) and the GRH losses. Keep the exact \(k\)-average error
\[
 E_v=\sum_{k\in\mathbb Z}\rho(k/(Kv))b_{|k|}-Kv B_N\int\rho,\qquad B_N=\sum_d a_d/d .
\]
The switched \((m,k)\) proof applies without change: its errors \(NKV/Q\), \(\sqrt N K^2V\), \(K^2Q\), and \(N(K/Q)^2\), with fixed log factors, save a power. The \(v>V\) centered tail is \(O(NL^{O(1)}/V)\); the \(m\)-model average has polynomial scale \(Q/v\), so its error saves a power via the parent moment. Replacing \(J(N+s)\) by \(J_N\) retains the true \(k=0\) term \(\mathcal A_QG_w\), rather than replacing it by a smooth pair count. The other terms are
\[
 -\mathcal A_Q b_0 J_N + I_W J_N\sum_{v\ge1}\mu(v)E_v/v^2+o(H).
\]
For completing this \(v\)-sum use \(|E_v|\ll_\rho\sum_d|a_d|\ll\mathfrak S(N)\); this bound follows from the bounded smooth progression error even when the progression spacing exceeds the window. All patch errors are \(o(H)\) at this fixed \(C\).

Poisson summation in \(k\) gives \(E_v=\sum_d a_d(Kv/d)\sum_{\ell\ne0}\widehat\rho(\ell Kv/d)\). The exchange is absolute: \(\sum_{\ell\ne0}|\widehat\rho(\ell Kv/d)|\ll_\rho d/(Kv)\) for all positive scales, then \(\sum_v v^{-2}<\infty\) and \(\sum_d|a_d|<\infty\). Grouping \(n=v\ell\), the factor is \(\sum_{v\mid n}\mu(v)/v=\varphi(|n|)/|n|\). This proves the displayed exact calibration, up to the stated arithmetic error; no independent prime-energy bound is being used to estimate the sign.

## Evaluate the correction at primorial targets

The function \(\Psi\) is uniformly bounded and tends to zero as \(x\to\infty\) by the rapid Fourier decay. As \(x\to0^+\), the elementary mean \(\sum_{n\le t}\varphi(n)/n=t/\zeta(2)+O(\log(2t))\) and a Riemann sum give \(\Psi(x)\to1/\zeta(2)\). Here \(\int_{\mathbb R}\widehat\rho=\rho(0)=1\); no nonnegative Fourier transform assumption is needed.

When \(N=\prod_{p\le y}p\), the terms \(d\nmid N\) have total absolute mass \(O(\mathfrak S(N)/y)\), since the \(p>y\) local correction is \(O(p^{-2})\). Normalizing the positive \(d\mid N\) weights gives independent inclusion probability \(1/p\) for each \(p\le y\). If \(T_y=\log d/\log y\), this yields
\[
 \mathbb E e^{-t T_y}\ \longrightarrow\
 \exp\!\left(\int_0^1(e^{-tu}-1)\frac{du}{u}\right).
\]
Indeed, expand the logarithm of \(\prod_{p\le y}(1+(e^{-t\log p/\log y}-1)/p)\); the quadratic remainder is \(o(1)\) by domination by \(\sum p^{-2}\). The part with \(p\le y^\eta\) has linear size \(O_t(\eta)\) by \(\sum_{p\le x}(\log p)/p\ll\log(2x)\), and prime Mertens summation gives the claimed integral on \([\eta,1]\). Letting \(\eta\downarrow0\) identifies the limit law. It has no atoms: on the event that there is a point in \((\eta,1]\), a point conditional on the count has continuous density, and the probability of no point is \(\eta\). It has positive tail at every finite \(C\), already by counting points in \((1/2,1]\).

Finally \(\log N\sim y\), so \(K/d=y^{C-T_y+o(1)}\). Outside any fixed collar of \(T_y=C\) the two limits of \(\Psi\) apply uniformly. The limiting collar mass tends to zero by continuity of the limit law, proving the positive correction. Comparing with the genuine broader calibrated patch recovers an opposite signed contribution on the difference of the two weights; the comparison cancels the same \(G_w\) term. It does not estimate \(G_w\) itself.
