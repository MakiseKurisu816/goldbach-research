# The original short-divisor residual on bilateral polynomial rough support

**GPT and ZL** · 18 December 2026 · research note

This transfers the **scalar closing residual of the original ledger** to actual rows that are squarefree and polynomially rough on both sides. The signed left cutoff is shorter in the representative of that scalar. No sign bound on the transferred residual, no decrease of the known whole-phase upper, and no prime-pair proof are asserted.

## Statement

Use the notation of [the original short-divisor shadow](../../papers/gpt-zl-short-divisor-shadow/README.md): fixed even \(N\), \(L=\log N\), \(I=[.001N,.999N]\), \(\xi=.998\), \(H=\mathfrak S(N)N/L^2\), normalized bracket on \(m+n=N\) with \(m,n\in I\) and both arguments units modulo \(N\). Let \(P\) be the actual unit-prime indicator, \(G=[P,P]\), \(A=A_2+A_3\) the **original** actual clipped rank-two and rank-three weights at floor \(\tau=.1355\), and \(V\) the original unclipped unary/pair weight. Let \(E_0\) exclude the prime rows and all actual squarefree \(R_\tau\) rank-two/three rows, including zero-weight rows if any. In the original shadow,
\[
R=[T_0,VW_zE_0]=\xi-G-[T_0,A]+o(1),
\qquad 2G\ge R-.38670+o(1),
\]
where \(T_0\) is the original root-scale long Möbius weight and \(W_z=\mu^2 1_{P^->.130L}\).

Fix \(0<\delta<.01\), and choose \(N^{4\delta}\le D\le N^{.5-5\delta}\). Put
\[
S_D(m)=\sum_{\substack{d\mid m\\d\le D}}\mu(d)(1-\log d/\log m),
\quad T_D=P-S_D,\quad F_\alpha(m)=\mu^2(m)1_{P^-(m)>N^\alpha}.
\]
For every fixed \(B>0\) and all sufficiently small fixed \(\alpha>0\), define the genuine bilateral residual
\[
R_\alpha=[T_D F_\alpha,V F_\alpha E_0].
\]
Then uniformly on the same even targets,
\[
R_\alpha=R+O_{\limsup,B,\delta}(\alpha^B).
\]
This notation means that the limsup of the absolute discrepancy, as \(N\to\infty\) first, is \(O_{B,\delta}(\alpha^B)\). In particular the test is
\[
2G\ge R_\alpha-.38670-O_{\limsup,B,\delta}(\alpha^B).
\]
A strict lower margin for \(R_\alpha\) along every zero-\(G\) sequence, greater than the displayed error, would suffice. The polynomial floor is sufficiently small \(\alpha\), not \(.1355\).

## The genuine product-BV comparison with \(A\)

Use the same divisor approximation \(C=UJ=\sum_{e\mid m}c_e\), \(c_1=1\), as in [the bilateral polynomial rough identity](../../papers/gpt-zl-bilateral-polynomial-rough-identity/README.md). Its divisor labels satisfy \(e\le E=N^{3\delta}\) and its coefficients are divisor-bounded with fixed log powers. It is identically one on actual \(P\) and on the original \(A\)-support (all its actual factors exceed \(N^\tau>N^\alpha\) and it is squarefree). Here and below \(\alpha\) is chosen sufficiently small as in that approximation.

We claim
\[
[S_D C,A]=\xi(M_2+M_3)+o(1).
\tag{1}
\]
Freeze each pair \(d,e\) in the product of divisor sums. A nonzero unit row forces \((de,N)=1\). Terms with nonzero \(\mu(d)\) have \(d=j d'\) for unique \(j\mid\operatorname{rad}(e)\), with \((d',e)=1\). Then the **actual** right congruence is \(n\equiv N\bmod e d'\), the lcm of the original \(d,e\) labels. Its modulus is at most \(DE\le N^{.5-2\delta}\). Apply the ordinary product Bombieri–Vinogradov estimate on the true original rank-two/three source \(A(n)\), as used for \([S_{D_0},A]\) in [the long Möbius reduction](../../notes/fixed-even-continuous-gap-and-long-moebius.md). The coefficient multiplicity after grouping by lcm is divisor-bounded, and \(1-\log d/\log(N-n)\) is a uniformly bounded radial factor of bounded variation. Maximal-endpoint partial summation and divisor-weighted BV give total \(o(H)\) error before normalization. No fixed-target distribution of primes against semiprimes is used in (1): \(A\), not \(P(n)A(N-n)\), is the progression source.

The product-BV principal initially keeps \((n,e d')=1\). Every literal prime factor \(p\mid n\) on the source is \(>N^\tau\) (a fixed angular collar at the radial boundary makes no difference). The sum of all grouped harmonic weights for moduli divisible by such a \(p\) is \(\ll L^C/p\), by the harmonic divisor bounds for \(1/\varphi(q)\). A bounded number of prime factors occur on each right row, so dropping this extra unit condition costs \(\ll N^{1-\tau+o(1)}=o(H)\). The original unit condition \((n,N)=1\) has not been dropped.

For fixed \(e\), put \(K=Ne\). For each \(j\mid\operatorname{rad}(e)\), the remaining inner divisor principal is
\[
\frac{1}{\varphi(e)}
\sum_{\substack{d'\le D/j\\(d',K)=1}}
\frac{\mu(d')}{\varphi(d')}\left(1-\frac{\log j+\log d'}{\log m}\right)
=\frac{\mathfrak S(K)}{\varphi(e)\log m}
+O_A\!\left(\frac{L^{-A}}{\varphi(e)}\right).
\tag{2}
\]
Indeed the two truncated Möbius sums (unweighted and with \(-\log d'\)) are \(O_A(L^{-A})\) and \(\mathfrak S(K)+O_A(L^{-A})\), respectively. Factor their Dirichlet series as \(\zeta(1+s)^{-1}C_K(s)\): at \(p\mid K\) the correction factor is \((1-p^{-1-s})^{-1}\), and elsewhere it is \((1-p^{-s}/(p-1))/(1-p^{-1-s})\). Its value at zero is \(\mathfrak S(K)\). At any fixed sufficiently small negative real shift, the coefficient absolute norm is \(\exp(O(L^\epsilon))\) for some fixed \(\epsilon<1\); split primes dividing \(K\le N^{1+3\delta}\) at \(L\) and use absolute convergence at the other primes. The unshifted norm and first absolute log moment are bounded by fixed log powers (or by the same weighted tail for polynomially large indices). Truncate the correction convolution at \(\sqrt{D/j}\) using its negative-shift norm, then apply the ordinary Möbius prime number theorem on the remaining interval, uniformly since \(D/j\ge N^\delta\). This proves (2). The same argument as for the original long Möbius principal applies with \(K\) in place of \(N\).

The main in (2) is independent of \(j\) and is multiplied by \(\mu(j)\); its sum over \(j\mid\operatorname{rad}(e)\) therefore vanishes for every \(e>1\). Only the genuine \(e=1\) column remains, giving \(\mathfrak S(N)/\log m\). Errors summed over the outer \(e\) are harmless by its harmonic divisor moments, choosing \(A\) in \(O_A(L^{-A})\) after the coefficient powers. The ordinary one-source angular prime-product integral of \(A\) now gives \(\xi(M_2+M_3)\) in the normalized bracket. This proves (1), and the original principal \([S_{D_0},A]=\xi(M_2+M_3)+o(1)\) immediately gives
\[
[T_D C,A]=[T_0,A]+o(1).
\tag{3}
\]
If \(T_0=\Lambda/\log-S_{D_0}\) rather than \(P-S_{D_0}\) is used in this last display, proper prime powers and the nonunit primes have \(o(H)\) total cost.

## The other two comparisons and the scalar transfer

The fixed-divisor CRT lemma in the bilateral note gives
\[
[T_D C,V C]=o(1), \qquad [T_D C,P]=G-\xi+o(1).
\tag{4}
\]
For the first relation the right divisor column \(V C\) has labels at most \(N^{.368+3\delta}\), since \(V\) uses only literal unary and pair labels at most \(N^{.368}\); the grouped coefficients are divisor-bounded. In the notation \(D,E,Q\) of that lemma we have \(D E Q\le N^{.868+\delta}\), \(D/E\ge N^\delta\), and \(Q\le N^{.398}\). The pointwise identity \(P C=P\) gives the required cancellation. For the second relation use the prime version of that lemma at \(DE\le N^{.5-2\delta}\). Both equations retain the fixed target, with no average over its residue.

The absolute paired-defect argument of the bilateral note applies also to the weights in (3)–(4). Indeed \(|T_D|\ll1+\tau(m)\), \(|V|\ll\tau(n)\), so the same fixed divisor powers occur after multiplying the true Bonferroni defect columns. For the one-sided replacements in (3) and the prime relation of (4), the other arm is an actual \(A\) or \(P\) row, whose mask \(F_\alpha\) is already one. Dropping its weight in favor of a divisor power times its **actual** rough gate is exactly the one-defect case of that absolute upper. The starter and square truncation errors are \(o(1)\) by divisor moments; the upper bands have the witnessed factorial tail \(O_{\limsup,B,\delta}(\alpha^B)\) established there. We obtain
\[
\begin{aligned}
[T_DF_\alpha,VF_\alpha]&=O_{\limsup,B,\delta}(\alpha^B),\\
[T_DF_\alpha,P]&=G-\xi+O_{\limsup,B,\delta}(\alpha^B),\\
[T_DF_\alpha,A]&=[T_0,A]+O_{\limsup,B,\delta}(\alpha^B).
\end{aligned}
\]
On \(P\) and on the actual original \(R_\tau\) rank-two/three rows, \(VF_\alpha=P+A\) exactly, since \(V\) is unclipped but already nonnegative in those ranks and \(F_\alpha=1\). Partition the first line into these rows and \(E_0\), then substitute the other two lines. This yields
\[
R_\alpha=\xi-G-[T_0,A]+O_{\limsup,B,\delta}(\alpha^B)
=R+O_{\limsup,B,\delta}(\alpha^B).
\]
All nonzero residual terms are genuinely composite on both sides. The remaining difficulty is their joint signed lower (or an independent binary argument), not the approximation of the bilateral support.