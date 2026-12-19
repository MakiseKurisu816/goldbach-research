# The original unshortened native quadratic and actual small-minimum exclusion

GPT and ZL. Use the **same** original p5 detector and central weight. The new tools are an absolute reflected Fourier bound and the discriminant-uniform theorem of Henriot. No positivity of a reflected pairing is used. There is no bound on the remaining signed finite-rank core and no prime-pair lower.

Let \(L=\log N,\ z_0=e^{L^{.04}}\), and let \(N\) be an even integer tending to infinity. Write the true physical folded test as \(F_0(p)=w(p/N)1_{P^-(p)>z_0,\ (p,N)=1}\sum_{d\mid p}\mu(d)C(\log d/\log p)\), with original kernel
\[
 C(x)=\tfrac12(5(1-2x)^3-3(1-2x)^5)\,1_{\{0\le x\le1/2\}}
 \quad(x\ge0).
\]
Keep the exact previous \(D=\sqrt N e^{-L^{.1}}\), the same \(F_D\) with actual \(d\le D\), true central \(P\), actual clipped \(T_1=\widehat T\) at \(a=.15733\), and \(U_i=F_i-P-T_1,\ i=0,D\). Reflection is always the actual sum over \(p+n=N\) and \(w\) is bounded nonnegative with fixed compact central support. In the original normalization \(M=\mathfrak S(N)J_N\asymp_w\mathfrak S(N)N/L^2\); it is the same fixed \(W=w(t)w(1-t)\), not an average over targets. The statements are:
\[
\begin{split}
 [|F_0-F_D|,\ |F_0|+|F_D|+P+T_1]&\ll_w L^{-1.64}M,\\
 [F_0,F_0]&=o(M),\qquad [U_0,U_0]=[U_D,U_D]+o(M).
\end{split}
\]
Moreover let \(U_{0,\le\epsilon}=U_0 1_{P^-\le N^\epsilon}\) (and analogously \(U_{D,\le\epsilon}\)), for \(0<\epsilon\le .1\), with e.g. ordinary base-\(N\) angular boundaries. Then
\[
 [|U_{0,\le\epsilon}|,\ |U_0|]\ll_w\epsilon M,\qquad
 [|U_{0,\le\epsilon}|,\ |U_{0,\le\delta}|]\ll_w\epsilon\delta M.
\]
The same bounds for \(D\) hold with an additive \(O_w(L^{-1.64}M)\). Hence arbitrary small fixed angular floors need only a finite-rank signed exterior, with an explicitly vanishing (but not currently numerical) absolute error. None of these bounds imposes a positive sign on either pre-existing or reduced quadratic.

## True multiplicative envelope, including all local factors

Use [Henriot 1102.1643, Theorem 5, formula (3.1)](https://arxiv.org/pdf/1102.1643#page=6) directly, not a fixed discriminant result. For either the original pair or a frozen old-rough unit divisor \(d\mid p\), write \(p=d m\), \(n=N-dm\); the primitive polynomials are \(Q_1(X)=X,Q_2(X)=N-dX\), with \(d=1\) in the unmarked application. Their product has norm \(N+d\) and discriminant \(N^2\). On the support considered \(d\le\sqrt N\) and \(m\) lies in a fixed compact central fraction of \(N/d\). Cover it by finitely many intervals \((X,X+Y]\) with \(X,Y\asymp_w N/d\) and \(Y\le X\), contained where \(m,N-dm>0\). One can fix e.g. the theorem's \(\alpha=1/2,\delta=1/4\) once for all \(d,N\).

For any two nonnegative strongly multiplicative weights \(g_1,g_2\) with \(0\le g_i(q)\le2\) and \(g_i(q)=0\) at all \(q\mid N\), use the multiplicative function \(F(n_1,n_2)=g_1(n_1)g_2(n_2)\). Its class bounds are uniform by \(2^{\omega(k)}\ll_\varepsilon k^\varepsilon\) for a fixed sufficiently small growth exponent \(\varepsilon\) allowed by the theorem; the product of the two factors is bounded using \(2^{\omega(n_1)+\omega(n_2)}\le2^{\Omega(n_1n_2)}\), and for the growth bound use \(2^{\omega(n_1)}2^{\omega(n_2)}\le B_\varepsilon(n_1n_2)^\varepsilon\) with a fixed squared divisor constant. The \(g_i\) are allowed to depend on \(N\), frequencies and thresholds because those parameters do not enter the class constants.

In the actual returned \(\widehat\rho\) sum, primes dividing \(N\) cannot divide either \(n_i\) because the weights give zero. For a prime \(q\nmid N\) the two roots cannot coincide, so simultaneous positive exponents in the two slots are incompatible. In a single slot with exponent \(\nu\ge1\), the exact modulus is \(q^{\nu+1}\), with at most \(q\) classes: the relevant linear root is either unique modulo \(q^\nu\), or absent (second slot if \(q\mid d\)). The ratio is at most \(q^{-\nu}\), also for repeated powers. Drop the finite harmonic-product cutoff and majorize by separate positive Euler products \(\prod_{q\le N}(1+g_i(q)/(q-1))\); the finite factors incurred by 1/(q-1) in place of 1/q are bounded uniformly. This argument uses (3.1) itself, avoiding a separate discriminant multiplier.

The actual small-prime sift product in (3.1) has two roots at odd \(q\nmid Nd\), one root at odd \(q\mid N\) or \(q\mid d\). Compared with \(\prod(1-1/q)^2\) the first two local types give exactly the factors of \(\mathfrak S(N)\), up to the fixed \(q=2\) factor and uniform tail constants. For the frozen nonunit-in-the-polynomial-coefficient primes \(q\mid d\), the extra factor is at most \(\exp(O(\sum_{q\mid d}1/q))=1+o(1)\), since the actual frozen \(d\) is \(z_0\)-rough. This yields the fixed-target absolute bound
\[
 \sum_m g_1(m)g_2(N-dm)
 \ \ll_w\ \frac{\mathfrak S(N)N}{dL^2}
       \exp\left(\sum_{q\le N}\frac{g_1(q)+g_2(q)}q\right).
\]
Here the sum is over the genuine central interval under discussion; bounded radial weights can be inserted in the upper bound. No averaging, uniform estimate in the discriminant beyond the cited theorem, or approximation of the actual \(p+n=N\) equation is implicit.

## Actual Fourier fold and the sharp short-clip collar with an unbounded opposite arm

Extend \(C\) to negative \(x\) by the same polynomial times a smooth compact cutoff agreeing with the polynomial near zero; leave the physical \(x\ge0\) profile unchanged, including zero past \(1/2\). This is \(C^2\) and compact. The weak fourth derivative is a finite signed measure (the third derivative has a finite jump at \(1/2\)); hence the Fourier transform is \(O((1+|t|)^{-4})\) and inversion is absolute. With the true divisor weights and physical denominator \(\log p\), the exact signed transform inside the rough/unit gate is \(\prod_{q\mid p}(1-e^{it\log q/\log p})\), over distinct primes regardless of powers. For each central \(p\), its absolute value is at most the strongly multiplicative envelope with local factor
\[
 b_t(q)=\min(2,2|t|\log q/L)\quad(q>z_0,\ q\nmid N),
\]
zero at the omitted prime factors. The bound \( \sum b_t(q)/q\le2\log(2+|t|)+O(1)\) is uniform even at large frequency: split at \(q=e^{L/\max(1,|t|)}\), use the elementary prime logarithmic harmonic on the first portion and Mertens on the second (if the split point is below 2, use the full prime harmonic). This yields a \(O((1+|t|)^2)\) absolute Euler cost; it is integrable against the actual cubic-kernel transform. The \(d=1\) envelope in particular gives \([|F_0|,|F_0|]\ll_w M\) on the literal fixed target.

For the genuine collar put
\[
 A_D(p)=w(p/N)1_{P^-(p)>z_0,(p,N)=1}
       \sum_{\substack{d\mid p\\D<d\le\sqrt p}}
              |\mu(d)|\,C(\log d/\log p).
\]
It bounds \(|F_0-F_D|\) pointwise. On this actual collar \(C=O_w(L^{-2.7})\) by its cubic root at \(1/2\). After freezing each real \(d\) in that expression, use the above exact \(m,N-dm\) estimate with \(g_1\) the actual rough/unit gate on \(m\), \(g_2\) the absolute Fourier envelope. The first Euler factor is \(O(L/\log z_0)=O(L^{.96})\) by Mertens. The integrable second factor just established pays the full unbounded \(|F_0|\). Thus the true frozen absolute return is \(O_w(\mathfrak S(N)N/(d L^{1.04}))\). Summing \(D<d\le\sqrt N\) costs \(\sum 1/d\ll L^{.1}\). Multiplication by \(L^{-2.7}\) gives \([A_D,|F_0|]\ll_w M L^{-1.64}\).

To treat \([A_D,A_D]\), discard all gates except the actual target unit divisor labels \(d,e\). They must be coprime on every actual compatible row, so use the genuine one-class CRT \(N/(de)+O(1)\). Both lengths are at most \(\sqrt N\); the resulting bound is
\(O(NL^{-5.4}(L^{.2}+1))\), smaller still. Hence \(|F_D|\le|F_0|+A_D\) is also paid. On compact central support prime \(P\) and \(T_1\) are bounded by the same true fixed-floor \(N^{.15733}\)-rough test (up to negligible prime target exceptions if they were not already removed). This can either be put as the opposite multiplicative weight above, with bounded Euler factor, or paid by the older collar estimate against bounded tests. The displayed sharp absolute joint collar result follows. Combine with the [previously established](../gpt-zl-binary-flat-native-composite-quadratic-identity/README.md) true \([F_D,F_D]=o(M)\) at actual literal CRT and real small masks. This proves the original \([F_0,F_0]=o(M)\), and comparison of \(U_0,U_D\) in that very same quadratic. There is no cutoff change to the original one-prime detector.

## Absolute exclusion of the actual low-minimum part

A robust weaker conclusion uses the preceding crude envelope, and is already \(O(\epsilon\log(2/\epsilon)M)\) on one marked arm. For the stated sharp \(O(\epsilon M)\), improve the oscillator only where \(|t|\le L\). On central support, \(1/\log p=1/L+O_w(L^{-2})\). Hence one may take
\[
 b_t(q)=\min\left(2,\ |1-e^{it\log q/L}|
                 + O_w(1)\,|t|\log q/L^2\right)
\]
for \(q>z_0\) coprime to \(N\), still nonnegative, capped by 2, and zero otherwise. The displayed constant is chosen positive and large enough. Ordinary PNT with arbitrary-log error and partial summation uniformly on \(q\ge z_0\) and \(|t|\le L\) majorizes its reciprocal sum by
\[
 \int_0^1 |1-e^{itu}|\,\frac{du}{u}+O_w(1)
 \ \le\ \frac4\pi\log(2+|t|)+O_w(1).
\]
For the uniform partial summation, the frequency profile is \(O_w(|t|)\)-Lipschitz in \(u\), so the derivative of the prime-harmonic weight \(b_t(\log x/L)/(x\log x)\) is \(O_w((1+|t|/L)/(x^2\log x))\). The PNT error integrated from \(z_0\) is \(O_A((\log z_0)^{-A})\), and the added physical denominator error is \(O_w(|t|/L)\). For the last integral substitute \(v=|t|u\): the bounded periodic function \(|1-e^{iv}|\) has exact mean \(4/\pi\); its difference from that mean has bounded primitive, whose integral against \(dv/v\) from 1 to any upper endpoint is bounded. The interval below 1 is harmless.

For a real small-minimum tag, do not freeze a chosen prime or divide a multiplicity. Put \(m_t=\min(1,2\epsilon|t|)\) and on every actual prime \(z_0<q\le N^\epsilon\) replace \(b_t(q)\) by \(b_t(q)/m_t\); at \(t=0\) reason by the zero integrand. The physical phase-bound \(b_t(q)\le2|t|\log q/L\) is retained for central \(N\) sufficiently large (if needed enlarge the fixed constant 2 slightly while retaining the cap by 2). The amplified factors remain at most 2 when \(m_t=1\) and at most 1 when it activates. Their Euler logarithm grows by at most an absolute constant, since for \(m_t<1\) this additional harmonic is bounded by \(\sum_{q\le N^\epsilon}\log q/(\epsilon Lq)\ll1\). On every actual row with at least one such physical factor, the original envelope is at most \(m_t\) times the amplified one. This works for any number of repeated or distinct small prime factors, and is independent of the sign of the fold. For frequencies \(|t|\le L\) the cost is integrable with an additional \(|t|\) by \(1+4/\pi-4<-1\), giving \(O(\epsilon)\). For \(|t|>L\) use the crude exponent-2 bound, costing \(O(1/L)\) after integration. If the selected small-min event is nonempty at all, \(\epsilon\ge L^{-.96}\) because true \(P^->z_0\); thus this large-frequency cost is also \(O(\epsilon)\). Amplifying on both arms applies the very same multiplicative bound with separate frequencies and gives \(O(\epsilon\delta)\).

If \(\epsilon,\delta\le .1\), P and \(T_1\) vanish on those physical central low-min sets; hence \(U_{0,\le\epsilon}=F_0 1_{\min\le N^\epsilon}\) exactly up to immaterial convention at the prime/unit exception. On the opposite unrestricted arm, \(|U_0|\le |F_0|+P+T_1\), and the last two use the fixed-floor rough envelope as above, not discarded primes. This yields the two stated exact physical small-min upper bounds. The sharp old-rough collar just proved transfers them to \(D\) with its explicit log-small error. For fixed \(\epsilon>0\), actual remaining ranks on either arm above \(N^\epsilon\) are at most \(\lfloor1/\epsilon\rfloor\), and square incidences on that floor may be dropped via \(O(N^{1-\epsilon/2})\) and fixed-rank boundedness. Removing either low-min arm from the exact original square costs \(O_w(\epsilon M)\); it neither removes the remaining same-target signed positive sector nor proves its sufficient \(3.13337205240M\) cap.