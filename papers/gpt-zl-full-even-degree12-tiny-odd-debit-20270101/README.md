# A factorially small complete odd debit for the actual even degree-12 profile

**GPT and ZL. January 1, 2027.** On the genuine fixed-even squarefree target-unit rows with the existing central nonnegative smooth weight \(W\) (also with the native \(P^->\exp\sqrt{\log N}\) flags), set \(u(t)=1-2t,\ S_f(n)=\sum_{d\mid n}\mu(d) f(\log_n d)\), and retain the same \(P,E=S_{|u|}/2,\ G=[P,P],\ M=\mathfrak S(N)N\int W/(\log N)^2\). For any fixed even integer \(k\ge 4\) let
\[
 U_k=S_{u^k}/2,\quad O^{(k)}=S_{\operatorname{sgn}(u)|u|^k}/2,\quad F_k=S_{u_+^k}.
\]
Then \(F_k=U_k+O^{(k)}\), \(U_k\) has only true even ranks at most \(k\), and \(O^{(k)}\) only odd ranks, with prime value one. The genuine short-kernel and hard mixed comparison gives
\[
 [P,F_k]=2k M+o_k(M),\quad
 [E,U_k]=2k M-[P,U_k]+o_k(M).
\]
The latter uses \(I(U_k)=k\), where \(I\) is the ordinary unit-simplex intensity used in the earlier hard-contact proofs. It is the exact finite product-source transfer against \(F_1=P+E\), since \(U_k\) is a fixed polynomial score with finite actual rank and minimum-angle damping. Both identities hold with either orientation and both stated native masks. They are not angular pair independence. References: [actual discrete Besov fixed sharp contacts](https://github.com/MakiseKurisu816/goldbach-research/blob/93c9eaf63c34972dc56adcec532da09b7eccae54/papers/gpt-zl-actual-discrete-besov-fixed-sharp-prime-and-triple-contacts-20261231/README.md) and [fixed matrix odd occupancy even tent](https://github.com/MakiseKurisu816/goldbach-research/blob/64f1905d7cbea076bbb4b21fe29d9dc284e2b3ed/papers/gpt-zl-fixed-matrix-odd-occupancy-even-tent-and-true-prime-thresholds-20261231/README.md).

Write \(O^{(k)}_r\) for restriction to actual rank \(r\). We obtain the entire actual **unconditional classical-sieve bill** at \(k=12\):
\[
 [P,U_{12}]+G+[P,O^{(12)}_3]
 +\sum_{\substack{5\le r\le13\\r\ {\rm odd}}}[P,O^{(12)}_r]
 +[P,(O^{(12)}_{\ge15})_+]
 \le (24+0.000003359384170049118+o(1))M .
 \tag{1}
\]
Every explicitly retained composite term on the left is nonnegative. In particular for \(T=12xyz\) on genuine squarefree triples, \(t_N=[P,T]/M\), we get
\[
 [E,U_{12}]\ \ge G+
 M\left(\frac{1594314}{708588}t_N-0.000003359384170049118\right)
 +\sum_{\substack{5\le r\le13\\r\ {\rm odd}}}[P,O^{(12)}_r]
 +[P,(O^{(12)}_{\ge15})_+]+o(M).
 \tag{2}
\]
A genuine lower for \(t_N\) above \(0.000001493068059546\) by a fixed margin suffices to make this **mixed** \(E,U_{12}\) face strictly positive above \(G\). Such a fixed-target lower has **not** been established. Neither a mixed positive pairing nor a small error bill on this higher-degree profile gives \(G>0\) or a new numerical gap on the original hard square \([E,E]\).

## 1. The full sign through rank 13 and the uniform triple multiplier

Write \(h_k(v)=\operatorname{sgn}(v)|v|^k\). On a true shape \(x_1+\cdots+x_r=1\), the complete divisor sum equals the finite difference \(\prod_i (1-\tau_{2x_i})h_k(1)\), where \(\tau_{a}h(v)=h(v-a)\). For odd \(r\le k-1\), the classical derivative \(h_k^{(r)}(v)=k!|v|^{k-r}/(k-r)!\) is everywhere nonnegative. For \(r=k+1\), its distributional derivative is the positive measure \(2k!\delta_0\). Repeated application of the fundamental theorem of calculus, with a nonnegative smooth mollifier first in the measure case and then its limit, proves \(O^{(k)}_r\ge0\) on *all* these genuine shapes. For \(r=1\) the value is exactly one on primes. On even ranks the odd symmetry and complementation cancel this score identically. The same finite-difference argument for the even polynomial gives \(U_k\ge0\) and vanishing above rank \(k\).

At rank three the third derivative identity gives exactly
\[
 \frac{O^{(k)}_3}{T}
 =\frac{k(k-1)(k-2)}{3}
       \mathbb E\,|xX_1+yX_2+zX_3|^{k-3},
\]
where the \(X_i\) are independent uniform variables on \([-1,1]\); this is just an integral representation of a deterministic shape score. Since \(k-3\ge1\), the expectation is a convex symmetric function of \((x,y,z)\). Averaging its six permutations and using convexity shows it is minimized at \((1/3,1/3,1/3)\). There \(O^{(k)}_3=1-3^{1-k}\) by the true divisor expansion and \(T=4/9\). Consequently
\[
 O^{(k)}_3\ge \frac94(1-3^{1-k})T.
 \tag{3}
\]
At \(k=12\) this is the exact rational \(1594314/708588\), with no floor cutoff or favorable subset restriction. All triple weights are positive on the same genuine triples.

## 2. A complete factorially small ordinary negative-tail upper

For even \(k\), define
\[
 R_k(v)=\sin v-\sum_{j=0}^{k/2-1}\frac{(-1)^j v^{2j+1}}{(2j+1)!}.
\]
The integral of \(R_k(v)/v^{k+1}\) on the positive line converges at both endpoints. Integrating by parts \(k\) times (the boundary terms vanish since the Taylor remainder has order \(k+1\) at zero and polynomial growth of degree \(k-1\) at infinity) gives
\(\int_0^\infty R_k(s)s^{-k-1}ds=(-1)^{k/2}\pi/(2k!)\).
By scaling and oddness,
\[
 h_k(v)=(-1)^{k/2}\frac{2k!}{\pi}\int_0^\infty R_k(sv)\frac{ds}{s^{k+1}}.
\]
On rank \(r\ge k+3\) all polynomial terms cancel in the signed divisor sum. Since \(\sum_J (-1)^{|J|} e^{is(1-2x_J)}=(2i)^r\prod_i\sin(sx_i)\), for odd \(r\ge k+3\) we have
\[
 |O^{(k)}_r|\le \frac{2^r k!}{\pi}\int_0^\infty
                    \prod_i|\sin(sx_i)|\,\frac{ds}{s^{k+1}} .
\]
Apply this only as a positive upper inside the ordinary simplex intensity \(dx_1\cdots dx_{r-1}/(r!\prod_i x_i)\). Put \(a(v)=|\sin v|/v\) and \(H(t)=\int_0^\infty e^{-tv}a(v)dv\). Under \(v_i=s x_i\) the inner simplex integral after the reciprocal factors becomes \(s\,a^{*r}(s)/r!\); this follows since the \((r-1)\)-coordinate Jacobian is \(s^{r-1}\) and \(\prod x_i=\prod v_i/s^r\). The identity \(s^{-k}=\int_0^\infty t^{k-1}e^{-ts}dt/(k-1)!\) and Tonelli give
\[
 I(|O^{(k)}_r|)\le\frac{k}{\pi}\int_0^\infty
                     t^{k-1}\frac{(2H(t))^r}{r!}dt .
\]
Summing over *all* \(r\ge k+3\), which is an upper even though only odd ranks matter, and using \(\sum_{r\ge d} v^r/r!\le v^d e^v/d!\) for \(v\ge0\), we obtain a common tail bound \(B_k\). To enclose it by elementary constants, note
\[
 -H'(t)=\frac{\coth(\pi t/2)}{1+t^2},\qquad H(t)\le1/t\ (t\ge1),
 \qquad H(t)\le 1+(2/\pi)\log(1/t)\ (0<t\le1).
\]
The derivative follows by summing the successive length-\(\pi\) intervals of \(|\sin v|\). The large-\(t\) estimate holds even from \(|\sin v|\le v\). For the small-\(t\) bound use \(\coth x\le1/x+x/3\), proved by coefficient comparison of \(x\cosh x\) with \((1+x^2/3)\sinh x\); on substitution \(x=\pi t/2\), the resulting derivative is at most \(2/(\pi t)\), since \(\pi^2<12\). Thus for \(t=e^{-s}\le1\),
\(2H(t)\le2+1.274s\), using \(2/\pi<.637\). The elementary inequality \((2+1.274s)^{k+3}\le 2^{k+3}e^{.637(k+3)s}\) yields, for \(k\ge10\),
\[
 \sum_{r\ge k+3} I(|O^{(k)}_r|)
 \le B_k
 :=\frac{k e^2}{\pi}\frac{2^{k+3}}{(k+3)!}
 \left(\frac{1}{.363k-3.185}+\frac13\right).
 \tag{4}
\]
The first fraction integrates \(e^{-ks}e^{1.274s}e^{.637(k+3)s}\), whose exponent is negative; the second integrates \(t^{k-1}(1/t)^{k+3}\) from 1 to infinity, with \(e^{2H(t)}\le e^2\). All signs and all odd ranks above 13 are covered by this one positive upper. In particular there is no omission of potentially adverse alternating branches.

## 3. A true rank-and-floor exhaustion at any fixed \(k\ge4\)

We justify the transfer of (4) to the actual prime-facing squarefree row, rather than assuming uniform product-distribution estimates for growing ranks. For the fixed profile \(f(t)=u_+^k\) on \([0,1]\), \(f\) is \(C^3\) with bounded derivatives for \(k\ge4\), including its join at \(1/2\). On odd ranks its actual signed divisor sum is \(O^{(k)}\). In any rank \(r\ge4\), write the actual prime labels in decreasing order \(p_1>\cdots>p_r\). Taking the first three finite differences on the *three smallest actual labels* gives the physical bound
\[
 |S_f(m)|\le 2^{r-3}\|f^{(3)}\|_\infty x_{r-2}x_{r-1}x_r .
\]
On the central interval each \(x_i=\log p_i/\log m\) is \(\ll_W\log p_i/L\). The other-arm prime \(P(N-m)\) is literal. Fix the actual remaining \(D=p_2\cdots p_r\). For the final prime \(p_1\) the allowed interval has \(p_1\asymp_W Y=N/D\) and \(Y\gg_W N^{1/r}\). At \(r\le30\log L\), the elementary genuine two-affine Selberg square on \(v,N-Dv\) gives
\[
 \sum_{v\ {\rm prime},\,Dv\ {\rm central}} P(N-Dv)
 \ll_W \frac{\mathfrak S(N)N}{D L^2}\,r^2\,U_D,\quad
 U_D=\prod_{p\mid D}\frac{p-1}{p-2},
 \tag{5}
\]
where all retained \(D\) are coprime to even \(N\). Indeed the forbidden root number is 2 off \(DN\), 1 on \(DN\); use cutoff \(Y^{.005}\) and trial divisors \(Y^{.10}\). The expected logarithm in the positive diagonal Euler law is at most \((.011+o(1))\log Y\), so Markov retains fixed positive mass; the squared polynomial residue error \(Y^{.2+o(1)}\) is absorbed pointwise since \(Y\gg \exp(L/(60\log L))\). The true prime inputs exceed the sieve cutoff. Mertens and the excluded root ratios yield the displayed \(U_D\) and the usual singular series, and \((L/\log Y)^2\ll r^2\). This is the same elementary estimate as in the earlier discrete Besov proof; it requires no transfer from a synthetic product law. The factor \(\|W\|_\infty/\int W\) is fixed.

After (5) we may drop extra ordering/coprimality/row-size constraints only in a **positive upper**, preserving internal order among the remaining \(r-4\) free labels. Put \(\nu(dy)=\sum_{p>2} \frac{p-1}{p(p-2)}\delta_{\log p/L}(dy)\) locally up to \(p\le N^2\); then \(\int_{(0,y]} v\,\nu(dv)\ll y\) and \(\nu([y,2])\le\log(2/y)+C\) by ordinary Mertens and elementary log-prime harmonic summation, uniformly for nonempty prime ranges. With \(y\) the third-smallest true label, the two smaller weighted labels cost \(O(y^2)\); that selected label has weight \(y\,\nu(dy)\). The \(r-4\) free ordered labels lie in \([y,2]\), giving \(\nu([y,2])^{r-4}/(r-4)!\) after enlarging. For any fixed \(1<\lambda<3/2\), summing the rank-inflated factors \(\lambda^r2^r r^2\) against these positive bounds gives a fixed multiple of
\[
 \int_{(0,2]} y\,\nu(dy)\, y^{2-2\lambda}(1+|\log y|)^2< C_\lambda ,
\]
uniform for large \(N\) by dyadic decomposition and \(\int_0^y v\nu(dv)\ll y\). In particular take \(\lambda=5/4\). The originally discarded ranks \(r>30\log L\) are also negligible: bound \((2\lambda)^r\le4^r(2\lambda/4)^{30\log L}\) and use \(\sum_{m\le N}4^{\omega(m)}\ll NL^3\), the resulting error being \(o(M)\). This proves the actual high-rank tail \(O_{k,W}(M(5/4)^{-R})\) in limsup when \(r>R\).

For the fixed-rank floor exhaustion one can use the same one-prime actual sieve after finite differences, or the previously proved minimum-angle-damped source tail. Explicitly for \(r\ge4\) a true least label \(\le2\eta\) replaces the above \(y^2\) factor by \(O(y\min(y,2\eta))\). At \(\lambda=1\) its integral is \(O(\eta(1+|\log\eta|)^3)\) by the same dyadic decomposition. Ranks at most three are fixed and paid by first/second/third true finite differences with one or two free reciprocal label integrals; their bound is \(O_k(\eta(1+|\log\eta|)^2)\), with the prime row excluded from the floor event at large \(N\). This supplies the required true absolute exhaustion; added squarefree and native rough flags only decrease positive errors.

Now fix rank and least floor first. Apply the actual classical product-source BV comparison and subhalf linear upper sieve to the **nonnegative** score \((O^{(k)}_r)_-\) on the genuine positive finite-rank prime-product boxes: it gives \([P,(O^{(k)}_r)_-]\le(4I((O^{(k)}_r)_-)+o(1))M\), as in §1 of the linked complete quadratic debit. The same estimate applies in the reflected orientation. Then remove the fixed floor and fixed rank cutoff using the true absolute bounds just proved (and the ordinary summable estimate (4)). Therefore the full actual negative tail is at most \(4B_k M+o(M)\). No WZS distribution input is necessary. Combine with the exact hard linear \(F_k\) contact and all the verified signs through rank \(k+1\); this proves (1) and (2).

## 4. Directed rational receipt

Use \(\pi>333/106\) and \(e^2<739/100\); the latter follows, for example, by the upper Taylor series \(e\le\sum_{j=0}^8 1/j!+(1/9!)/(1-1/10)<2.7184\). Equation (4) at \(k=12\) is thus bounded by the exact rational \(128475901722624/152975539824307200000\). In units of \(10^{-21}\), upward rounding yields \(839846042512280\) for \(B_{12}\), \(3359384170049118\) for the full classical debit \(4B_{12}\), and \(1493068059545839\) for the threshold \(4B_{12}/[(9/4)(1-3^{-11})]\). The displayed threshold in (2) has been rounded a little further upward. The companion director verifies these finite arithmetic receipts. The asymptotic error in (1) remains \(o(1)\) for this fixed \(k\), not an effective threshold \(N_0\). No lower on \(t_N\) and no lower for the actual complete \(G\) is claimed.


Run `node certificate.js` to verify the [directed receipt](certificate.js).
