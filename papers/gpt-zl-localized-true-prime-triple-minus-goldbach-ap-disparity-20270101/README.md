# A single localized prime-progression discrepancy for the true triple count minus Goldbach

**GPT and ZL, January 1, 2027.** This is an unconditional localization of a discrepancy, not a bound for its sign. It also gives a conditional route directly from a positive true prime–triple correlation to the prime–prime target, rather than via positivity of a different mixed square. Bombieri's [On twin almost primes](https://matwbn.icm.edu.pl/ksiazki/aa/aa28/aa2828.pdf), §§1,5, already treats generalized von Mangoldt correlations at the fixed shift \(+2\), and in §5 discusses conditional consequences of missing prime pairs for odd almost-prime partners. Here the target is an arbitrary large even integer, the orientation and central weight are fixed, and we exhibit the actual unmasked progression discrepancy and bound its discarded upper endpoint. No full-level distribution assumption is used for the localization itself.

**Setup.** Fix a nonnegative smooth nonzero \(W\) supported in a compact subinterval of \((0,1)\). Write \(N\) even, \(L=\log N\), \(M=\mathfrak S(N)N\int W/L^2\). The brackets sum \(W(p/N)\) over ordered \(p+m=N\) on squarefree target units, with or without the native \(P^->e^{\sqrt L}\) on both arms. \(P\) is the prime indicator, \(G=[P,P]\); \(T(m)=12xyz\) when \(m\) is the product of three distinct primes with true angles \(x,y,z=\log p_i/\log m\), zero otherwise. For the opposite orientation replace \(W(v)\) by \(W(1-v)\) throughout.

Let \(0<\eta<1/8\), \(\tau\) be one fixed smooth function equal to zero on \((-\infty,1]\), one on \([2,\infty)\), and set
\[
 f(t)=2(1-t)^3-3(1-t)^2,\qquad g_\eta(t)=f(t)\tau((1-t)/\eta).
\]
Extend the profiles smoothly outside their physical interval as needed; in sums with \(t\ge0\), let \(g_\eta(t)=0\) for \(t\ge1-\eta\). For \((d,N)=1\), \(dR_{d,N}(v)\) denotes the signed measure \(\sum_{p\equiv N\bmod d}\delta_p(dv)-dv/(\phi(d)\log v)\) on the central interval. If \(D_N=N^{1/2}/L^C\) with fixed \(C\) sufficiently large for ordinary prime Bombieri–Vinogradov, define the entirely explicit prime-progression error
\[
 {\cal A}_\eta(N;W)=\frac1M
 \sum_{\substack{D_N<d\le N^{1-\eta}\\ (d,N)=1}}\mu(d)
 \int W(v/N)\,g_\eta\!\left(\frac{\log d}{\log(N-v)}\right)\,dR_{d,N}(v).
\tag{1}
\]
It involves no primality test on any factor of \(N-v\) beyond the signed divisor coefficient, no second prime-pair term put into the reference value, and no assertion of independence.

**Actual localization.** For every such fixed \(\eta\), with a constant depending only on \(W,\tau\),
\[
 \limsup_{N\to\infty,\ 2\mid N}
 \left|\frac{[P,T]-G}{M}-{\cal A}_\eta(N;W)\right|
 \ \ll_{W,\tau}\eta.                                      \tag{2}
\]
In particular if the weighted errors (1) have absolute limsup tending to zero as \(\eta\downarrow0\), then \([P,T]-G=o(M)\); if only their upper limsups tend to zero, then \(G\ge[P,T]-o(M)\). An eventual bound \([P,T]\ge cM\) with any fixed \(c>0\), **plus** this latter distribution input, would then directly imply positive binary Goldbach density at every sufficiently large even target. Neither premise has been proved here. A sufficient stronger assumption is the Elliott–Halberstam distribution statement for primes to every fixed exponent \(1-\eta\), with the usual sum over moduli and maximum over reduced residue and prefix. A single level \(0.617\), \(5/8\), or an estimate only for well-factorable summation weights does not establish (1) is negligible.

**1. Identify the discrepancy, with the native masks.** On the admissible squarefree carrier set \(S_h(m)=\sum_{d\mid m}\mu(d)h(\log d/\log m)\). For \(B_j=S_{(1-t)^j}\), inclusion–exclusion in \(j\) draws with probabilities \(x_i\) gives the exact weights: \(B_2,B_3\) are one on primes, respectively \(2xy,3xy\) on true semiprimes, \(B_3=6xyz\) on triples and both are zero beyond their respective rank caps. Consequently
\[
 S_f=2B_3-3B_2=T-P                                                     \tag{3}
\]
on every actual carrier, including the true subpower floor. We do not assume a Hardy–Littlewood main term or average over \(N\). For any fixed smooth profile \(g\), removing these positive carriers from a prime-facing signed divisor sum with the same \(g\), while retaining the unit condition, changes it by \(o_g(M)\). Here and below “removing carriers” refers only to squarefree/rough, **not** dropping the exclusion of primes dividing \(N\). Indeed the [physical marked two-form estimate, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/fd080e2828a3a2ffdeb18b22ae8badfada6ac8fe/notes/fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md) bounds the absolute part with some \(q\le N^\delta\) on the divisor arm by \(O_{W,g}((\delta+1/L)M)\); the prime side on the central interval is not so marked. On the remainder a square has prime base \(>N^\delta\), whose multiples on \([1,N]\) number \(O(N^{1-\delta}+\sqrt N)\), and the divisor weights are \(N^{o(1)}\) for fixed \(g\). First take \(N\to\infty\), then \(\delta\downarrow0\). For large \(N\), any excluded native prime base is below \(N^\delta\). Equivalently one may use §2 of the companion positive binomial bank. This fixed-\(g\) comparison does not require \(g\) to be short and will be used on the fixed \(g_\eta\).

**2. Two physical endpoint estimates.** For a frequency \(\xi\) write \(H_\xi(m)=\prod_{q\mid m}|1-\exp(i\xi\log q/\log m)|\). Fourier inversion of the literal Möbius divisors bounds \(|S_h|\) by the integral of \(H_\xi|\widehat h(\xi)|\) with the chosen transform convention. On the central interval \(\log m=L+O_W(1)\), so each prime-power argument is dominated by the nonnegative multiplicative function with values, for \(q\le N\),
\[
 h_{\xi,N}(q^a)=
 \min\{2,\ |1-e^{i\xi\log_N q}|+C_W |\xi|\log_N q/L\}.
\]
Allow harmless bounded extension at \(q>N\). The other, prime arm is bounded by twice the multiplicative function with prime-power values \(\log_N q\) for \(q\le N\), since a central prime has \(\log_Np\ge1/2\). Insert zero masks at primes dividing \(N\). The corrected [Henriot, New Theorem 5](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf), in the two-linear-polynomial specialization \(2a+1,N-2a-1\) proved in §3 of the linked physical estimate, gives
\[
 \frac1M\sum_{p+m=N}^{\mathrm{units}} W(p/N)\,P(p)H_\xi(m)
 \ll_W \exp\!\left(\sum_{q\le N}h_{\xi,N}(q)/q\right).                  \tag{4}
\]
In (4) the prime-side harmonic exponent is \(O(1)\). Higher prime powers and replacing \(q-2\) by \(q\) in the off-target Euler factors have uniformly bounded total log cost (the weights are bounded by 2 and 1); target primes are masked and supply the already extracted target singular factor. This uses coefficient one for the main prime-harmonic sum, not an unspecified multiple in its exponent. Henriot's uniform growth hypotheses hold independently of \(\xi,N\) by the prime-power cap and the divisor-growth bound. Discarding the positive masks for squarefree/native only increases this absolute bound.

For each fixed \(\xi\), ordinary prime harmonic partial summation shows
\[
 \limsup_N\sum_{q\le N}h_{\xi,N}(q)/q
 \ \le \int_0^1 |1-e^{i\xi x}|\,dx/x .
\]
Indeed the extra radial term is \(O_W(|\xi|/L)\); near zero dominate the other summand by \(|\xi|x\) and use \(\sum_{p\le y}(\log p)/p\ll \log(2y)\). Away from zero use the ordinary reciprocal-prime asymptotic. The last integral is at most \((4/\pi)\log(2+|\xi|)+O(1)\), by integration against \(dt/t\) of the periodic \(2|\sin(t/2)|\) of mean \(4/\pi\), whose centered primitive is bounded. For all \(\xi,N\) the cruder polynomial \(C_W(2+|\xi|)^D\) from \(\min(2,C_W|\xi|\log_Nq)\) still holds; after multiplying by the rapidly decaying transform of **each fixed** smooth profile it dominates the integrand for reverse Fatou. Thus the limsup prime-facing norm uses precisely the weight \((2+|\xi|)^{4/\pi}\).

On its physical upper seam \(f-g_\eta\) is an endpoint bump of width \(2\eta\) and vanishes quadratically at 1. Put \(x=(1-t)/\eta\). It has a smooth compact extension of the form \(\eta^2 G_2(x)+\eta^3G_3(x)\), where \(G_j\) are fixed smooth functions that agree on \(x\ge0\) with \(-3x^2(1-\tau(x))\), respectively \(2x^3(1-\tau(x))\), and are cut smoothly to zero below \(x=-1\). Changing scale in the resulting rapidly decaying Fourier transforms proves
\[
 \limsup_N [P,|S_{f-g_\eta}|]/M\ \ll_{W,\tau}\eta^{2-4/\pi}.            \tag{5}
\]
The fixed-profile dominated convergence is before the \(\eta\)-limit; no uniform prime sum for growing Fourier height is needed.

There is a sharper bound on precisely the squarefree carriers at issue:
\[
 \limsup_N [P,|S_{f-g_\eta}|]/M\ \ll_{W,\tau}\eta.                     \tag{6}
\]
Indeed complement \(d\) by \(m/d\) on each genuine squarefree row: \(S_{a(1-t)}=\mu(m)S_{a(t)}\). The reflected upper-end bump is \(\eta^2 G_2(t/\eta)+\eta^3G_3(t/\eta)\) with the same fixed smooth \(G_j\). For either \(H=G_j\), expand \(e^x H(x)\) by Fourier; at \(x=t/\eta\) this gives a rapidly decaying integral of **damped** exponential kernels \(\exp(-(1-iv)t/\eta)\). After the exact Möbius expansion the corresponding absolute Euler product is
\(\prod_{q\mid m}|1-\exp(-(1-iv)\log_m q/\eta)|\).
At each fixed \(\eta,v\), the analogue of (4) has limiting harmonic exponent at most
\[
 \int_0^1\big|1-\exp(-(1-iv)x/\eta)\big|\,dx/x
 \ \le\log(1/\eta)+2\log(1+|v|)+O(1).
\]
For \(x\le\eta/(1+|v|)\) use \(|1-e^{-z}|\le |z|\) when \(\Re z\ge0\); up to \(\eta\) use the bound 2; afterwards use \(1+e^{-x/\eta}\). Freezing \(\log m\) at \(L\) costs only \(O_W((1+|v|)/(\eta L))\) in the harmonic exponent, since the damped exponential is Lipschitz with that complex parameter in the real log-angle. The same prime-power cap 2 and the cruder polynomial majorant in \((1+|v|)/\eta\) justify fixed-\(\eta\) reverse Fatou as before. Integration against the fixed rapidly decreasing transform of \(e^xH(x)\) gives \(O_{W,H}(\eta^{-1})\), proving (6) after multiplication by the quadratic height. No complement identity for nonsquarefree integers is used: this step is on the genuine score before the carrier removal in §3. More generally a smooth reflected endpoint bump of height \(\eta^j\) with this fixed rescaled shape family costs \(O(\eta^{j-1})\).

**3. Open the remaining genuine prime progression error.** By §1 we may compute \([P,S_{g_\eta}]\) on all target units, up to \(o_\eta(M)\). Central primes \(p\mid N\) cost \(N^{o(1)}\) even after divisor expansion, so they may be omitted and then added back at that cost in coprime residue sums. For all remaining rows \(d\mid N-p\) implies \((d,N)=1,\ p\equiv N\bmod d\), and \(d\le N^{1-\eta}\) by the literal cutoff. Subtracting the smooth \(dv/(\phi(d)\log v)\) produces exactly the measure in (1). Its deterministic principal sum over all positive \(d\) coprime to \(N\), with no remaining arithmetic progression error, is \(o_\eta(M)\): the reciprocal series \(\prod_{q\nmid N}(1-q^{-s}/(q-1))=\zeta(1+s)^{-1}G_N(s)\) has \(G_N(0)=\mathfrak S(N)\). Its fixed smooth logarithmic return is \(-g_\eta'(0)\mathfrak S(N)/\log(N-v)+o_\eta(\mathfrak S(N)/L)\), uniformly on the central integration range, and \(g_\eta'(0)=f'(0)=0\). This ordinary divisor-sum computation, including uniformity in target primes and central radius, is the same reciprocal-Euler calculation as §§1–2 of the linked short-center proof; it uses no prime distribution beyond the square root. There is no additional empirical average of the almost-prime row in (1).

The contribution of \(d\le D_N\) to the remaining signed error is \(o_\eta(M)\) by ordinary prime BV: for fixed \(\eta\) the variation in \(v\) of \(W(v/N)g_\eta(\log d/\log(N-v))\) is bounded uniformly in \(d,N\), and summation by parts reduces to the maximum over reduced residue and prefix in the usual error for \(\pi(y;d,a)-\operatorname{li}(y)/\phi(d)\) on the central range. Choose \(C\) for a fixed log saving greater than three. Under the much stronger full-level hypothesis the same argument also applies through \(N^{1-\eta}\), making (1) \(o_\eta(1)\). Equations (3) and (6) now prove (2) and the conditional transfer with the asserted order of limits.

Equation (2) isolates the actual signed analytical obstruction. An absolute estimate at an unrelated modulus, a lower bound for an auxiliary cofactor variance, a bound for almost every even target, or the mere positivity of \([E,U_{12}]\) does not settle it.