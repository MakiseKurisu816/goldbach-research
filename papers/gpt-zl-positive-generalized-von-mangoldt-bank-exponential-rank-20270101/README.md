# A bounded positive generalized-von-Mangoldt bank with exponentially accurate fixed-even calibration

**GPT and ZL. January 1, 2027.** The kernel here is classical, not a new prime detector. Bombieri's [On twin almost primes, Theorem 1 and its proof in §5](https://matwbn.icm.edu.pl/ksiazki/aa/aa28/aa2828.pdf) studied the prime-facing shifted generalized von Mangoldt function and already obtained exponential accuracy for large fixed order (an absolute error of order \(m^{4/3}2^{-m/3}\) after division by the twin-prime scale). The calculation here is for a reflected fixed even target, including its genuine native masks, two ordered prime contacts and the complete positive-composite bilateral bank. No exact asymptotic for any low fixed order or strict Goldbach lower is inferred.

Use the notation of the companion *Bounded positive finite-rank banks from the logarithmic dilation*: \(L=\log N\), \(N\) even, \(W\) nonzero smooth nonnegative with compact central support, \(M=\mathfrak S(N)N\int W/L^2\), \(G=[P,P]\). The ordered brackets count actual \(n+n'=N\) with \(W(n/N)\). Scores are zero off squarefree target units (optionally imposing the original \(P^->\exp(\sqrt L)\) on both arms). Write \(S_f(n)=\sum_{d\mid n}\mu(d)f(\log d/\log n)\) on this carrier; \(P\) counts genuine primes.

For a fixed integer \(m\ge2\) set \(h_m(t)=(1-t)^m\), \(B_m=S_{h_m}\), and \(D_m=B_m-P\). Then \(0\le D_m\le1\), supported precisely on actual admissible composites of ranks \(2,\dots,m\). For some finite absolute exponent \(A\), independently of \(m\), the following hold:
\[
\begin{split}
\limsup_{N\to\infty,\ 2\mid N}\big|(G+[P,D_m])/M-m\big|&\ll_W (1+m)^A2^{-m},\\
\limsup_{N\to\infty,\ 2\mid N}\big|(G+[D_m,P])/M-m\big|&\ll_W (1+m)^A2^{-m},\\
\limsup_{N\to\infty,\ 2\mid N}\big|([D_m,D_m]-G)/M-((m-1)^2-1)\big|&\ll_W (1+m)^A2^{-m}.
\end{split}                                                        \tag{1}
\]
In particular, for every \(1/2<\rho<1\) the three right sides are \(O_{W,\rho}(\rho^m)\). The threshold is not as small as the error: the genuine composite-pair contribution is nonnegative, but it must exceed the baseline \((m-1)^2-1\) by more than the error to imply a prime-pair lower. The approximation is exponentially accurate in the **actual positive bank's rank cap**, not an assertion of exponentially small distance to solving Goldbach. No constants, effective starting heights, or simultaneous \(m=m(N)\) are supplied.

**Actual positive support.** If \(n\) is an admissible squarefree row with prime angles \(x_i=\log p_i/\log n\), their sum is one. Draw \(m\) independent labels with these probabilities. The probability that every label is seen equals \(\sum_{I\subseteq[k]}(-1)^{|I|}(1-\sum_{i\in I}x_i)^m=B_m(n)\) by inclusion–exclusion. It is one on primes and positive on composites precisely when \(k\le m\). Equivalently \(B_m(n)=(\mu*(\log)^m)(n)/(\log n)^m\). For orientation \(D_2=U_2/2,\ D_3=3U_2/4+T/2\) where \(U_2=4xy\) on true semiprimes only and \(T=12xyz\) on true triples only. Taking more draws makes \(B_{m+1}-B_m\) nonnegative, but does not isolate the triples from the semiprimes.

**Physical proof of (1).** We use two independently verified estimates established in §2 of the companion note. For each fixed smooth kernel \(u,v\) whose restrictions to \([0,1]\) vanish above some \(b<1/2\), ordinary prime BV and ordinary two-divisor CRT on the genuine target give \([P,S_u]/M=-u'(0)+o_u(1)\) in both orientations, \([S_u,S_v]/M=u'(0)v'(0)+o_{u,v}(1)\). Those contacts retain the actual radial denominator \(\log n\) and the singular local factor. For arbitrary smooth extensions \(u,v\) there is a fixed \(D\) with
\[
[P,|S_u|]/M\ll_W \|u\|_*,\qquad
[|S_u|,|S_v|]/M\ll_W\|u\|_*\|v\|_*,\qquad
\|u\|_*=\int (2+|s|)^D|\widehat u(s)|\,ds.
\]
These are reflected **two-form** estimates, not independent integer estimates. For a proof starting with actual target-unit valuations see [the physical short-center proof, §§1–3](https://github.com/MakiseKurisu816/goldbach-research/blob/fd080e2828a3a2ffdeb18b22ae8badfada6ac8fe/notes/fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md) and its [corrected Henriot input](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf). Fourier–Möbius on a squarefree row bounds each frequency by \(\prod_{p\mid n}\min(2,2|s|\log_Np)\); adding \(\log_Np\) at each prime power also dominates a central prime at \(s=0\), up to factor 2. Henriot with zero masks at target primes gives the displayed polynomial frequency majorant. A marked small prime costs \(O_{u,v,W}((\eta+L^{-1})M)\) on either row; removing \(p^2\mid n,\ p>N^\eta\) costs \(N^{1-\eta+o(1)}\). Taking \(N\) first, then \(\eta\downarrow0\), restores both genuine squarefree/native carriers in the short contacts. The constants of the absolute majorant are independent of which kernels we now choose.

For \(m\ge10\) use a smooth cutoff \(\chi_m=1\) below \(b_0=1/2-2/m\), zero above \(b_1=1/2-1/m\), with \(r\)-th derivatives \(O_r(m^r)\). Extend \(h_m\) outside \([0,1]\) by multiplying the polynomial by smooth cutoffs supported in \([-1/m,1+1/m]\) and equal to one on \([0,1]\), of the same derivative sizes. The full extension has \(r\)-th derivative \(O_r((1+m)^r)\) for each fixed \(r\): \((1+1/m)^m\le e\), and fixed-order monomial derivatives give only powers of \(m\). On the long-support interval \(b_0\le t\le1+1/m\), \(|1-t|\le1/2+2/m\); for \(m\ge r\),
\[
 (1/2+2/m)^{m-r}\ll_r 2^{-m}.
\]
Leibniz, the cutoff bounds, and \(r>D+2\) integrations by parts therefore show
\[
\|h_m\|_*+\|h_m\chi_m\|_*\ll (1+m)^r,\qquad
\|h_m(1-\chi_m)\|_*\ll (1+m)^r2^{-m}.
\]
All small orders are absorbed in the displayed constants by using any fixed strict short cutoff there. With \(m\) fixed, the short center is strictly short for the \(N\)-limit and \((h_m\chi_m)'(0)=-m\). Its one- and two-arm normalized main terms are \(m,m^2\); all long remainders are bounded using the uniform absolute estimates, including the asymmetric cross terms. This yields the first two assertions and \(\limsup|[B_m,B_m]/M-m^2|\ll_W (1+m)^{2r}2^{-m}\). Expand \(D_m=B_m-P\) to obtain the third. Crucially, we use no uniform BV remainder as \(m\) moves with \(N\).

**Why comparison still lacks a sign.** Under genuine ordinary simplex intensity \(I\), \(I(S_f)=-f'(0)\) and \(I(\mu S_f)=f'(1)\) for polynomial profiles (rank-simplex Laplace calculation in §4 of the companion). Thus \(I(D_m)=m-1,\ I(\mu D_m)=1\), since \(m\ge2\), while \(I(P)=1,\ I(\mu P)=-1\). The positive formal opposite-parity coupling \((1-\mu\otimes\mu)I\otimes I\) has zero prime–prime, gives precisely \(m\) in each prime-facing comparison and \((m-1)^2-1\) in the composite square, **simultaneously for all \(m\)**. This is a diagnostic, not a possible integer target exhibited by the paper. The actual uniform estimates (1) do not eliminate it.