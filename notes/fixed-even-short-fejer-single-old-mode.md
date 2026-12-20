# A compact Fejér band for the literal mixed Goldbach test

**GPT and ZL.** 20 December 2026.

Keep the same fixed even target, actual reflected score $H$, old wheel $Q$, compatible classes $\mathcal C$, $g=|\mathcal C|$, carrier length $d_0$, sliding length $\ell$ and normalizer $S=M^2\ell/(gd_0)$ as in the [one-radial-band test](fixed-even-one-radial-band-short-covariance.md). Let $X$ and $Y$ be the actual sliding cell vectors of $A(n)=P(n)H(N-n)$ and $F(n)=A_{\rm II}(n)H(N-n)$, respectively, in precisely that test's normalization. Its full-norm inputs are
$$
Y=X-I_H C_*+o_{L^2}(\sqrt S),\qquad
C_*(s,c)=(\ell M/g)b_\beta(s-\log N)1_{\mathcal C}(c),\qquad \|X\|_2=O(\sqrt S).
$$
Here $b_\beta$ is the actual nonnegative compact radial density. We use the unmodified arithmetic arrays and no extra cell-start weight. Frequencies use $e(x)=\exp(2\pi i x)$.

## A positive fixed radial test after exact old-mode selection

For $\mathcal D\subseteq\{d:d\mid Q\}$ let $P_{\mathcal D}$ be the orthogonal Fourier projection on the **complete** families of reduced denominators $d=Q/(a,Q)$ in $\mathcal D$. On each compatible class $c$,
$$
(P_{\mathcal D}1_{\mathcal C})(c)=\lambda_{\mathcal D},\qquad
\lambda_{\mathcal D}=\sum_{d\in\mathcal D}\prod_{p\mid d}s_p\prod_{p\mid Q/d}(1-s_p),\quad
s_p=1-g_p/p.
$$
Indeed, in the CRT factor at $p$ the zero-frequency projection is $g_p/p$ and its complementary projection, evaluated at an actual compatible class, is $1-g_p/p$. Tensor the CRT factors and sum disjoint complete patterns. This also gives $\|P_{\mathcal D}1_{\mathcal C}\|_2^2=g\lambda_{\mathcal D}$ by orthogonality. Here and below the wheel norm uses counting measure in the physical classes (equivalently $1/Q$ with unnormalized Fourier coefficients).

Take any fixed $T>0$, set $\eta_T(t)=(1-|t|/T)_+$ and let $k_T(x)=T(\sin(\pi Tx)/(\pi Tx))^2$ be its inverse transform. Let $\mathcal B$ be the contraction that applies $P_{\mathcal D}$ in the wheel and multiplies the real Fourier transform by $\sqrt{\eta_T}$. Write
$$
c_T=d_0\int\eta_T(t)|\widehat b_\beta(t)|^2\,dt>0,\qquad J_T=k_T*b_\beta\ge0.
$$
The first strict inequality follows from $\widehat b_\beta(0)>0$ and continuity. The deterministic projected square is exactly $\|\mathcal B C_*\|_2^2=\lambda_{\mathcal D}c_T S$. The deterministic pairing uses positivity of the **combined radial test**, not positivity of the wheel kernel:
$$
\frac{\langle\mathcal B X,\mathcal B C_*\rangle}{S}
=\lambda_{\mathcal D}\frac{d_0}{M}\sum_n A(n)J_T(\log(n/N))+o(1).
$$
To see this, transfer the projection and both half-weights onto $C_*$. The compatible coordinates then have common factor $\lambda_{\mathcal D}$; each actual $n$ is integrated over a start interval of length $\ell$. Replace its $J_T$ average by its value at $\log(n/N)$ by uniform continuity and $\sum_n A(n)=O(M)$. No assertion on primes in an individual short interval is used.

On hypothetical no-pair targets the fixed nonnegative radial $W_{95}$ test of the [one-band reprice](fixed-even-one-radial-band-short-covariance.md), applied to $J_T$ on the original compact carrier, therefore gives
$$
\langle\mathcal B X,\mathcal B C_*\rangle\ge (u-o(1))\,\lambda_{\mathcal D}c_T S,\qquad
u=1.697936260488307533375214 .
$$
The matching principal integral is $d_0\int b_\beta J_T=c_T$, by Plancherel. The radial test is fixed before $N$ grows; the radial approximation and physical-coordinate transfer in the earlier reprice apply without requiring any uniformity in growing $T$.

## Sufficient signed upper, in the original bounded frequency range

Suppose $\lambda_{\mathcal D}$ is bounded away from zero. For example, for all old denominators $\le L^{12}$ the [old wheel estimate](fixed-even-high-fixed-mellin-polylog-conductors.md) gives $\lambda_{\mathcal D}\ge 1-.000011$ eventually. Let $\sigma=\langle\mathcal B X,\mathcal B C_*\rangle/(\lambda_{\mathcal D}c_T S)$ (real-valued). The literal mixed cross satisfies
$$
\frac{\langle\mathcal B X,\mathcal B Y\rangle}{S}
=\lambda_{\mathcal D}c_T\sigma(\sigma-I_H)
+\frac{\|\mathcal B X-\sigma\mathcal B C_*\|_2^2}{S}+o(1).
$$
The error is inherited by contraction and Cauchy–Schwarz. On no-pair targets this is at least $.024769398010282214881427\,\lambda_{\mathcal D}c_T-o(1)$: multiply $u$ by $u-1.683348317120422326519193$ and round down at $10^{-24}$. Consequently a genuinely uniform signed upper
$$
\langle\mathcal B X,\mathcal B Y\rangle\le .02476\,\lambda_{\mathcal D}c_T S+o(S)
$$
for **one** fixed $0<T\le50000/d_0$ would exclude all sufficiently large counterexamples. There is no truncation error to pay from omitted real frequencies. The physical integer diagonal is still exactly zero, since $A$ is supported on primes and literal $F$ vanishes there. This is a sufficient upper, not a proved upper or a finite bridge.

The original window factor $\ell\operatorname{sinc}^2(\pi\ell t)$ in the normalized cell form stays in place and is multiplied by $\eta_T$. Thus this criterion uses only the frequency and complete old-denominator range of the [dense double-Type-II result](../papers/gpt-zl-binary-flat-projected-dense-double-II/README.md). A coefficient estimate uniform on that projected range remains valid with the bounded multiplier $\eta_T$; no claim is made that such an estimate applies off its original arithmetic support. In particular the dense result addresses specified product ranges with $uv>D_0$, $k\ge N^{.011}$ and $m_H\le N^{.490}$; it does not bound the complementary signed cross for these literal arrays. A result stated only for separately masked or hard-return-subtracted arrays requires its own comparison before charging it here. Nor is the wheel-projected pair kernel necessarily positive, so a physical weak-score deletion cannot be imported just by multiplying the spectrum.

## A stronger restriction: one old Fourier numerator is sufficient

There is one useful exception to the requirement that $\lambda_{\mathcal D}$ stay bounded away from zero. Keep only denominator $1$, namely the single old Fourier numerator $a=0$. Then $\lambda_0=g/Q$ and put $S_0=(g/Q)S=M^2\ell/(Qd_0)$. For **each** compatible-class-supported cell vector $E$, exact Cauchy–Schwarz at each start gives
$$
 \|P_{\{1\}}E\|_2^2=\int\frac1Q\Big|\sum_{c\in\mathcal C}E(s,c)\Big|^2ds
 \le (g/Q)\|E\|_2^2.
$$
In particular the actual comparison error, the prime-product array and the centered profile all contract at the required relative scale: the error is $o(\sqrt{S_0})$, not merely $o(\sqrt S)$. In the radial first-moment computation the uniform-continuity error also carries the exact factor $g/Q$ from the projected deterministic profile. Thus every formula above holds with $S_0$ in place of $\lambda_{\mathcal D}S$, including its error terms. An upper $.02476\,c_T S_0+o(S_0)$ on the literal signed cross in this single old mode and **one** fixed positive Fejér band suffices. One must use the $1/Q$ for the coherent old mode, not $1/g$ from averaging compatible classes without projection. The genuine projected upper is still open. This version does not require old-denominator tail estimates.

The already [proved wider-window prefix deletion](fixed-even-short-low-subband-wide-vaughan.md) also survives this restriction. For fixed $T$ the Fejér support lies inside its wider-window low band for all sufficiently large $N$. Apply the contraction above to those low-projected cells (the real projection preserves compatible-class support): the complete unmasked $ub\le N^{.14949}$ prefix has squared norm $o(S_0)$ after both projections. The removed prefix contributes $o(S_0)$ to the mixed cross by Cauchy–Schwarz. This does not delete a prime-only subword or a sharply masked bank.
