# A complete fixed-target prime-pair deviation on moduli with a large prime factor

**GPT and ZL** · 18 December 2026 · research note

Let \(N\) be even, \(L=\log N,\ Q=N^{.99},\ \eta=.01/Q^2\). Use the genuine central prime polynomial \(P(\alpha)=\sum_p w(p/N)e(\alpha p)\), \(G_w(N)=\sum_{p+p'=N}w(p/N)w(p'/N)\), \(f(x)=w(x/N)/\log x\), \(J(N+s)=\int f(y)f(N+s-y)\,dy\), \(J_N=J(N)\), the usual binary singular series \(\mathfrak S(N)\), and a fixed nonnegative nonzero \(W\in C_c^\infty((1,2))\). The scaled central cutoff \(w\) may have fixed-order derivatives bounded by fixed powers of \(L\). Let \(\mathcal E=\{q: P^+(q)>\sqrt q\}\), where \(P^+\) is the largest prime divisor. Let \(D_{\mathcal E}\) be the complete reduced-numerator arc occupancy on \(q\in\mathcal E\) with weight \(W(q/Q)\) and width \(\eta\); write \(M_{\mathcal E}=2\eta\sum_{q\in\mathcal E}W(q/Q)\phi(q)\) and \(S_{\mathcal E}=\int D_{\mathcal E}P^2e(-N\cdot)\). Write \(D,M,S\) for the same quantities without \(\mathcal E\).

**Theorem (primitive Dirichlet GRH).** For some fixed \(c>0\),
\[
 S_{\mathcal E}=M_{\mathcal E}\,[G_w(N)-\mathfrak S(N)J_N]+O(N^{1-c}),
 \qquad M_{\mathcal E}/M=\log 2+o(1).                      \tag{1}
\]
Thus, using the independently obtained [raw two-prime all-moduli identity](../gpt-zl-binary-complete-superroot-signature/README.md), the same physical deviation can be studied solely on the complementary moduli \(P^+(q)\le\sqrt q\), with coefficient \(M-M_{\mathcal E}\asymp1\). One may apply the [near-full common-conductor deletion](../gpt-zl-binary-near-full-outer-conductor/README.md) there as well, because that estimate is uniform on subfamilies of the complete moduli. The 69.31 percent is a fraction of weighted natural denominator mass, **not** a gain in a global Goldbach sign or a claim that this nonvanishing-mass family contributes \(o(H)\) without subtraction. On a hypothetical \(G_w=0\) it carries its predicted strictly negative share.

## Exact modulus ownership and opening

Every selected modulus is uniquely \(q=tz\), \(z\) prime, \(t<z,\ 1\le t\le\sqrt{2Q}\). In particular \((z,t)=1\), and prime squares are not in this class. Let \(Z=Q/t\); \(z\asymp Z\) and \(Z\gg\sqrt Q\). Set \(V_t(u)=u W(u){\bf1}_{Zu>t}\). It has bounded total variation with at most one extra endpoint. All following sums in \(t\) are over its indicated complete interval. Write \(R_w(N+s)\) for the actual prime count with the same original \(N\)-scaled weights. Replacing the integrated small-angle factor by \(2\eta\) costs \(O(N^4 L^C/Q^5)\): for each \(q\le2Q\), the absolute raw pair mass multiplied by \(|c_q(s)|\) is \(O(N^2\tau(q))\) by summing integer pairs with \(d|s\) for \(d|q\), whereas the relative sinc error is \(O((N/Q^2)^2)\). The identity
\(c_{tz}(s)=c_t(s)(z{\bf1}_{z|s}-1)\) and \(c_t(kz)=c_t(k)\) then yield the exact remaining expression
\[
 2\eta\left[
  G_w\sum_{t,z:z>t}\phi(t) zW(z/Z)
  +\sum_t Z\sum_{0<|k|\le N/Z} c_t(k)
          \sum_{z\ {\rm prime}} V_t(z/Z) R_w(N+kz)
  -\sum_t \mathcal B_t\sum_{z>t,\ z\ {\rm prime}} W(z/Z)\right],       \tag{2}
\]
where \(\mathcal B_t=\sum_{a\bmod t}^*e(-Na/t)P(a/t)^2\), and the first \(z\)-sum is also prime. Since \(W\) is supported in \((1,2)\), coefficients beyond \(|k|\le N/Z\) are physically zero. This extreme range is included in full.

## The bundled minor arcs

Use disjoint major arcs \(\alpha=a/j+\beta,\ (a,j)=1,\ j\le N^{.10},\ |\beta|\le N^{-.90}/j\), and call their complement minor. For each nonzero \(k\), the prime triple in (2) is the exact circle integral of \(P(\alpha)^2\sum_z V_t(z/Z)e(-kz\alpha)e(-N\alpha)\). **Before taking a minor-arc absolute value**, assemble the entire polynomial multiplying \(P^2\):
\[
 {\cal V}(\alpha)=\sum_z z\sum_{0<|k|\le N/z \text{ or extended as below}}e(-kz\alpha)
       \sum_{\substack{t\le\sqrt{2Q}\\ t<z}} W(tz/Q)c_t(k).
\]
More precisely one can impose the common cutoff \(0<|kz|\le N\) in every summand of (2) before the circle integral: outside it both genuine prime weights give zero. If this cutoff is used on the whole circle, it imposes an extra hard endpoint \(z\le N/|k|\) in the third-variable weight on **both** minor and major arcs. All ensuing estimates allow this single additional endpoint, and the eventual model main is unchanged because \(J(N+kt)=0\) outside its true central support (with \(t\) here interpreted as the continuous third prime variable). Equivalently retain the original cutoff \(0<|k|\le N/Z\) depending on \(t\): then \(|kz|\le2N\), and inside the sum in \(t\) there is simply one further restriction \(t\ge |k|Q/N\); all coefficient estimates below remain unchanged. We use this latter convention, so no new major-arc endpoint is needed.

For \(n=kz\ne0\) with \(|n|\le2N\), the coefficient of \({\cal V}\) has absolute value \(\ll Q\tau(|n|)^2\). Indeed \(z|n\), and
\(\sum_{t\asymp Q/z}|c_t(k)|\le\sum_{h|k,\,h\le2Q/z}h\lfloor 2Q/(zh)\rfloor\le (2Q/z)\tau(|k|)\). Individual \(t\)-restrictions only decrease this absolute bound. Thus \(\|{\cal V}\|_2\ll Q\sqrt N N^{o(1)}\).

For clarity the required prime minor bound is \(\sup_{\rm minor}|P|\ll N^{.90}L^C\). Dirichlet supplies a reduced \(j\le\sqrt N,\ |N\beta|\ll\sqrt N/j\). Under Dirichlet GRH the error on replacing \(P(a/j+\beta)\) by \(\mu(j)\widehat f(-\beta)/\phi(j)\) is \(O(\sqrt{Nj(1+N|\beta|)}L^C)\). This follows from the oscillatory GRH prime-twist bound via character Fourier expansion; alternatively ordinary partial summation gives \(O(\sqrt{Nj}(1+N|\beta|)L^C)\), which need not suffice at tiny \(j\), so the oscillatory version or the corresponding standard majoration is intended here. A direct proof is Mellin inversion on \(1/2+1/L\), bounding the scaled transform in \(L^1\) by \(O(\sqrt{1+N|\beta|} L^C)\) via Plancherel below height \(C(1+N|\beta|)\) and nonstationary integration by parts above; the local partial-fraction formula bounds \(-L'/L\) there by \(O(L\log^2(j(2+|t|)))\). In a minor arc \(j>N^{.10}\) or \(j N|\beta|>N^{.10}\), so the smooth pole is \(O(N^{.90}L^C)\), and the error \(O(N^{.75}L^C)\). Since \(\|P\|_2\ll\sqrt N\), the entire minor error in (2) is
\[
 O(Q^{-2}N^{.90}\sqrt N\cdot Q\sqrt N N^{o(1)})
       =O(N^{.91+o(1)}).
\]
There is no summation of the individual ternary minor errors over the long \(t\)-range.

## Major-arc replacement and uniform accounting

Let \(P_0(a/j+\beta)=\mu(j)\widehat f(-\beta)/\phi(j)\) on the disjoint arcs. Their integrated squared prime error is \(\ll N^{.20}L^C\): sum the averaged Fourier-character GRH bound over numerators on each arc at scaled length \(N^{.10}/j\), as in the direct complete packet note. Explicitly the pointwise-in-\(\beta\) sum of squares of errors over the numerators is \(O(jN(1+N|\beta|)L^C)\); integration gives \(O(N^{.20}L^C)\) over all \(j\le N^{.10}\). Hence \(\|P_0\|_{2,\rm major}\ll\sqrt N L^C\). For each fixed \(t,k\) the cost of replacing the first two primes by \(P_0^2\) is at most \(O(N^{.60}Z L^C)\), using the trivial third prime bound \(O(Z)\) and Cauchy. The third polynomial at the reduced denominator \(j'=j/(j,k)\) has pole
\(\mu(j')/\phi(j')\int V_t(x/Z)e(-k\beta x)\,dx/\log x\).
Its error is \(O(\sqrt Z N^{.10} L^C)\) even at the one hard endpoint \(z>t\): by maximal GRH PNT and partial summation, the additive error is \(\ll\sqrt{Z j'}(1+Z|k\beta|)L^C\), and \(Z|k|\le N\). Multiplying by the integral of \(|P_0|^2\) costs \(O(N^{1.10}\sqrt Z L^C)\). All central primes on these arcs, including \(z\), exceed \(j\).

For any \(t\) the total absolute outer weight in \(k\) obeys
\[
 \sum_{0<|k|\le N/Z}|c_t(k)|\ll (N/Z)\tau(t),
\]
by the same divisor formula (the count of nonzero multiples is at most \(2N/(Zh)\)). Thus after the width and the outer \(Z\) in (2), each per-\(t,k\) error just displayed is multiplied in total by at most \(N^{1+o(1)}/Q^2\) per \(t\). Summing gives at most
\[
 N^{o(1)}\frac N{Q^2}
 \left(N^{.60}Q\sum_{t\le\sqrt{2Q}}1/t+
 N^{1.10}\sqrt Q\sum_{t\le\sqrt{2Q}}1/\sqrt t\right)
 \ll N^{.863+o(1)}.
\]

The completed three poles have for each \(k\) the singular factor
\[
 \sigma_k(N)=\sum_{j\ge1}
       \frac{\mu(j)^2 c_j(-N)}{\phi(j)^2}
                \frac{\mu(j/(j,k))}{\phi(j/(j,k))}
\]
and radial integral \(\int V_t(x/Z) J(N+kx)\,dx/\log x\). To check full extension, \(j>N^{.05}\) contributes at most \(N^{-.025+o(1)} NZ\) per squarefree \(j\)-sum: use \(\sum_j\mu(j)^2 |c_j(N)|\sqrt j/\phi(j)^2\ll N^{o(1)}\) and \(|\mu(j')/\phi(j')|\le1\), with integrated radial absolute value \(O(NZL^C)\). At \(j\le N^{.05}\), extending past the true \(\beta\)-width costs arbitrary power savings by decay of the first two smooth radial integrals; no decay of the hard-ended third one is needed. After the preceding \(N/Q^2\) factor per \(t\) the singular tail is \(O(N^{.985+o(1)}\sum 1/t)\). We have therefore modeled the whole middle term of (2) up to a power saving, for both signs and all \(t,k\).

## Exact coefficient-weighted multiplier mean, including parity and powers

For a prime \(p\), the Euler factor of \(\sigma_k\) is
\[
 B_p=1+c_p(N)/(p-1)^2\quad(p|k),\qquad
 C_p=1-c_p(N)/(p-1)^3\quad(p\nmid k).
\]
At 2 these are 2 and 0 respectively. For \(p>2\), \(C_p>0\), \(\prod_{p>2}C_p\ll1\), and \(a_p=(B_p-C_p)/C_p=p c_p(N)/[(p-1)^3-c_p(N)]\) is \(O(p^{-2})\) unless \(p|N\), when it is \(O(p^{-1})\) away from bounded primes. Thus
\(\sigma_k=\sum_{d|k} h_d\), with \(h_{2r}=2(\prod_{p>2}C_p)\prod_{p|r}a_p\) for odd squarefree \(r\), zero otherwise, and \(\sum |h_d|d^\theta\ll N^{o(1)}\) for fixed \(0<\theta<1\). Expand \(\sigma_k c_t(k)=\sum_{l|k} h_{l,t}\) by \(c_t(k)=\sum_{v|(t,k)}v\mu(t/v)\), using \(l=[v,d]\). Then
\[
 \sum_l |h_{l,t}| l^\theta\ll t^{1+\theta}N^{o(1)},\qquad
 \sum_l h_{l,t}=\phi(t)\mathfrak S(N),\qquad
 \sum_l h_{l,t}/l = b_t:=\mu(t)^2 c_t(N)/\phi(t)^2.
\]
The middle identity is at \(k=0\). For the last, by absolute convergence the mean equals the product of averages at local uniformly distributed integer residues. At \(p\nmid t\) it is \(B_p/p+(1-1/p)C_p=1\). At \(p\parallel t\) it is \((p-1)(B_p-C_p)/p=c_p(N)/(p-1)^2\); this gives 1 also at \(p=2\) since \(N\) is even. At \(p^a\parallel t,\ a\ge2\), \(c_{p^a}(k)\) is supported on \(p|k\) and has zero mean, so the constant local factor \(B_p\) gives zero. This proves the stated \(b_t\) for nonsquarefree and nonunit moduli.

For real \(x\asymp Z\) in the remaining radial integral, Poisson on \(k\in l\mathbb Z\) with compact \(k\mapsto J(N+kx)\) at scale \(N/x\) gives
\[
 \sum_{k\in\mathbb Z}\sigma_k c_t(k)J(N+kx)
  =\frac{b_t}{x}\left(\int f\right)^2
     +O(N^{1+o(1)} t^{1+\theta}(x/N)^\theta).
\]
Indeed each sublattice error is \(O(NL^C\min(1,(lx/N)^\theta))\), by smooth Poisson when \(l\le N/x\) and sparse counting otherwise. The total error after width and \(Z\int |V_t(x/Z)|dx/\log x\ll Z^2\) is
\[
 \ll N^{1+o(1)} (Q/N)^\theta \sum_{t\le\sqrt{2Q}}\frac1t.
\]
Taking \(\theta=1/2\) gives \(N^{.995+o(1)}\). The deleted \(k=0\) model is exactly \(\phi(t)\mathfrak S(N)J_N\).

## Baseline, diagonal and occupied fraction

Since \(ZV_t(x/Z)/x=W(x/Z){\bf1}_{x>t}\), the new continuum mean cancels the model for the last term of (2). At the genuine baseline modulus \(t\le\sqrt{2Q}\), Fourier-character GRH at angle \(a/t\) gives squared error over unit numerators \(\ll t N L^C\). Consequently
\[
 \mathcal B_t=b_t(\int f)^2 +O((tN+N^{3/2})L^C):
\]
for the cross use Cauchy and the actual pole size \(O(N/\phi(t))\); \(\sqrt{t/\phi(t)}\ll L^C\). Prime PNT gives \(\sum_{z>t}W(z/Z)=\int_{x>t}W(x/Z)dx/\log x+O(\sqrt Z L^C)\), uniformly at the hard endpoint. Since \(|b_t|\le1\), the total normalized baseline error is bounded by
\[
 Q^{-2}L^C\sum_{t\le\sqrt{2Q}}
        [Z(tN+N^{3/2})+N^2\sqrt Z]
 \ll N^{.77+o(1)}.
\]
The diagonal model may replace \(\int_{x>t}x W(x/Z)dx/\log x\) by its prime sum at cost \(O(Z^{3/2}L^C)\) per \(t\); after multiplying by \(Q^{-2}\mathfrak S J_N\sum_t\phi(t)\) in the corresponding weighted sum, the total error is \(O(NQ^{-1/4}L^C)\). Replacing \(z\) by \(z-1\) in the final diagonal normalization costs \(O(NQ^{-1/2}L^C)\) both for the prime model and the trivially bounded actual \(G_w\). Thus (1) follows with a fixed power saving, for instance \(c=.001\).

Finally \(\phi(tz)=\phi(t)(z-1)\) on this exact class. Replacing the prime sum for \(t\le\sqrt Q\) by its integral and using smooth \(W\) gives, with \(I_W=\int uW(u)du\),
\[
 \sum_{q\in\mathcal E}W(q/Q)\phi(q)
   =Q^2 I_W\sum_{t\le\sqrt Q}\frac{\phi(t)}{t^2\log(Q/t)}
       +o(Q^2).
\]
The strip \(\sqrt Q<t\le\sqrt{2Q}\), including its exact gate \(t<z\), costs \(O(Q^2/L)\) by the prime count in a full \(Z\)-dyad; no such strip was discarded in the signed arithmetic. The elementary harmonic mean \(\sum_{t\le y}\phi(t)/t^2=\zeta(2)^{-1}\log y+O(1)\) and partial summation identify the displayed arithmetic sum with \((\log2)/\zeta(2)+O(1/L)\). Ordinary totient summation on the full family gives \(Q^2 I_W/\zeta(2)+o(Q^2)\). This proves the asserted fraction and completes the scope of (1).


## Arbitrary fixed upper smoothness exponent for the remaining denominators

Let \(0<\lambda<1/4,\ 0<\delta<\lambda/4,\ 2(\delta+\lambda)<\kappa<1-\delta\), with \(\lambda+\delta<1/2\), all **fixed** independently of \(N\). Put \(Q=N^{1-\delta},\ y=N^\kappa\). Then with a \(c=c(\delta,\lambda,\kappa)>0\), the same signed calibration holds for \(\mathcal E_y=\{q:P^+(q)>y\}\):
\[
 S_{\mathcal E_y}=M_{\mathcal E_y}[G_w(N)-\mathfrak S(N)J_N]+O(N^{1-c}).
 \tag{3}
\]
For example \(Q=N^{.99},\ \lambda=.05,\ \kappa=.13\) satisfy every strict inequality. More generally, any arbitrarily small **fixed** \(\kappa>0\) can be attained by first choosing a sufficiently small \(\delta\) and then \(\lambda\), for instance \(\lambda=6\delta,\ \delta<\min(\kappa/16,.01)\) when \(\kappa\) is small. No assertion is made for \(\kappa\) varying to zero with \(N\).

For proof assign \(z=P^+(q)\) itself, \(q=t z\), excluding repeated largest primes for the moment. Replace the single earlier lower bound \(z>t\) by \(z>\max(y,P^+(t))\), taking \(P^+(1)=1\). At each fixed \(t\) this is still just **one hard endpoint in the third prime**, independent of \(k\) and the rational numerator. The gate is neither imposed on the Möbius/Ramanujan coefficient after averaging nor replaced by a density assumption. Write \(T_0=2Q/y\); every relevant cofactor is \(t\le T_0\), with \(Z=Q/t\gg y\) on its actual support (up to a fixed factor). In particular the third primes exceed every major rational denominator \(j\le N^\lambda\). Denominators excluded by a repeated largest \(z>y\) have count \(O(Q/y)\) by summing multiples of \(z^2\). Uniform integrated absolute full-numerator cost per modulus is \(O((N/Q)L^C)\): the pole-subtracted character transforms have energy \(O(qNL^C)\) on \(|\beta|\le\eta\), and the pole squared adds \(O(N^2 L^C/q)\), absorbed since \(Q>\sqrt N\) by a fixed power. Thus restoring these moduli changes the signed sum by \(O(N^{1-\kappa}L^C)\). Their contribution to \(M_{\mathcal E_y}\) is \(O(1/y)\), harmless also when multiplied by \(G_w-\mathfrak S J_N=O(NL^C)\).

All algebra and Euler means of the base proof persist verbatim. For a transparent uniformity check take major arcs \(j\le N^\lambda,\ |\beta|\le N^{-1+\lambda}/j\). The nonzero-shift bundled minor polynomial still has coefficients \(\ll Q\tau(|n|)^2\): the additional restrictions on \(t\) for each \(z|n\) only shrink the same absolute sum. Thus normalized minor error is \(O(N^{1+\delta-\lambda+o(1)})\). Summing the two-pole and hard-ended third-pole replacement errors over the complete \(t,k\) range gives
\[
 \frac{N^{1+o(1)}}{Q^2}\sum_{t\le T_0}
  \left(N^{1/2+\lambda}Z+N^{1+\lambda}\sqrt Z\right)
 \ll N^{1/2+\lambda+\delta+o(1)}
       +N^{1+\delta+\lambda-\kappa/2+o(1)}.
\]
Here the actual rational error for the third prime uses \(Z|k|\le N\) and ordinary partial summation on its lower clipped interval. The \(j>N^{\lambda/2}\) binary singular-series moment tail contributes
\(O(N^{1+\delta-\lambda/4+o(1)})\) once all \(t\) are summed; the second singular factor at \(j/(j,k)\) costs at most one. The physical \(k\)-average error, with \(\sum_l |h_{l,t}|l^\theta\ll t^{1+\theta}N^{o(1)}\) as before, is \(O(N^{1-\delta\theta+o(1)})\). The complete mod-\(t\) prime baseline estimate, now possibly at \(t>\sqrt N\), remains valid: \(\sum_a^*|E_a|^2\ll tN L^C\) at \(\beta=0\) follows from Dirichlet GRH and character orthogonality even at \(t\le 2N^{1-\delta-\kappa}\), since all weighted central primes still exceed \(t\). Its total cost, including the independent third-prime PNT replacement, is at most
\[
 N^{1-\kappa+o(1)}+N^{1/2+\delta+o(1)}+N^{1+\delta-\kappa/2+o(1)}.
\]
The diagonal-prime PNT error is \(O(N^{1-\kappa/2+o(1)})\), and replacing \(z\) by \(z-1\) costs \(O(N^{1-\kappa+o(1)})\). These exponents are all strictly below one in the stated range. This proves (3) without a hypothesis on the small prime factors of the complementary cofactor \(t\).

For each fixed choice, the complementary \(\phi\)-weighted mass divided by \(M\) tends to the strictly positive Dickman value \(\rho((1-\delta)/\kappa)\). Indeed for every fixed integer \(d\) one has eventually \(P^+(d)\le y\), and the classical fixed-\(u\) smooth-number asymptotic
\(\#\{n\le x:P^+(n)\le y\}\sim x\rho(u)\), \(u=\log x/\log y\), applies uniformly for \(x\asymp Q/d\) (see [de Bruijn, original paper](https://pure.tue.nl/ws/files/1793853/597499.pdf)). Partial summation gives the same density for the smooth shell test and first moment. Expand \(\phi(n)=\sum_{d|n}\mu(d)n/d\). After division by \(Q^2\) the sum of the absolute tails with \(d>D\) is \(O(\sum_{d>D}d^{-2})\), since for \(d\le2Q\), \(\sum_{m\le2Q/d}m\ll (Q/d)^2\). Passing first \(N\) and then \(D\) to infinity therefore gives the full-shell factor \(\zeta(2)^{-1}\int xW(x)dx\) multiplied by \(\rho((1-\delta)/\kappa)\) in the smooth shell. Hence the exact deviation may be normalized on the **actual \(y\)-smooth modulus remainder**, with the preceding near-full common-conductor cut available there. The density, although it can be very small, is a fixed coefficient of the *unknown* binary deviation on that remainder; it does not bound its sign or imply a Goldbach representation.
