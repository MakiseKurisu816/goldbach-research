# Ordinary parity defect floor for sharp half-root auxiliary profiles

GPT and ZL, December 29, 2026. Research diagnostic. Let the moving prescribed even integer be \(N\), \(L=\log N\), and fix the original smooth compact nonnegative central weight \(W\). Let \(f\) be any fixed even polynomial with \(f(0)=0,\ f(1)=1\). Write
\[
 \Phi(x)=
 \begin{cases}f(1-2x),&0\le x\le1/2,\\0,&x>1/2,\end{cases}
 \qquad
 T(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\Phi(\log d/\log n),
 \quad c=2f'(1).
\]
These are the auxiliary unpresieved profiles of the [sharp quadratic midpoint work](https://github.com/MakiseKurisu816/goldbach-research/blob/adeaf2a92dd5270e7ca4b978cfa7ed4600da7c33/papers/gpt-zl-original-p5-sharp-quadratic-midpoint-kink-tail-exact-PZ-20261229/README.md); the original \(b=.048\) \(Z=H+J\) on the opposing arm is unchanged. In this note we prove a strictly **one-row ordinary** statement about unavoidable composite signed mass. It is not a binary distribution hypothesis or an obstruction to all actual arithmetic methods.

## 1. Exact ordinary calibrations with the moving target blocker

For ordinary sums use normalization \(N L^{-1}\int W\), not the paired \(M\). We claim
\[
 \sum_n W(n/N)T(n)=(c+o(1))\,N L^{-1}\int W,
 \qquad
 \sum_n W(n/N)\lambda(n)T(n)=o(N/L),                         \tag{1}
\]
where \(\lambda\) is the ordinary Liouville function. We give the uniform blocker argument, rather than assuming fixed \(N\)-coprimality in an asymptotic theorem.

The actual \(d\) support is \(d\le O(\sqrt N)\) on the central region. For fixed \(d\) unit modulo \(N\), write \(n=dr\). The true weight \(W(dr/N)\Phi(\log d/\log(dr))\) has uniformly bounded variation in \(r\), including its actual half-root endpoint; \(\Phi\) is zero there and has bounded weak first and second derivatives. Literal inclusion over \(h\mid\operatorname{rad}N\) in the \(r\) progression gives ordinary main factor \(\varphi(N)/N\) with \(O(\tau(N))\) floor/variation error per \(d\). The sum of these errors is \(O(N^{1/2+o(1)})\). Hence the first sum equals
\[
 \frac{\varphi(N)}N\,N\int W(x)
  \sum_{(d,N)=1}\frac{\mu(d)}d
                        \Phi(\log d/\log(Nx))\,dx
         +o(N/L).                                           \tag{2}
\]

Let \(M_0(y)=\sum_{d\le y}\mu(d)/d\). Ordinary Möbius PNT gives
\(\int_1^\infty |M_0(y)|(1+\log y)\,dy/y<\infty\).
Also \(\int_1^\infty M_0(y)\,dy/y=1\): Abel's identity
\(1/\zeta(1+s)=s\int_1^\infty M_0(y)y^{-s}\,dy/y\) and its simple zero of slope one at \(s=0\) prove this by dominated convergence. For the genuinely blocked signed prefix
\[
 M_N(y)=\sum_{\substack{d\le y\\(d,N)=1}}\mu(d)/d
       =\sum_{\substack{a\le y\\p\mid a\Rightarrow p\mid N}}
                         a^{-1}M_0(y/a),
\]
the exact inverse Euler factor gives
\[
 \int_1^\infty M_N(y)\,dy/y=N/\varphi(N),\quad
 \int_1^\infty |M_N(y)|\log y\,dy/y
 \ll\frac{N}{\varphi(N)}
           \left(1+\sum_{p\mid N}\frac{\log p}{p-1}\right).     \tag{3}
\]
All absolute integrals converge by the same genuine geometric reciprocal sums. The final target-prime sum is \(O(\log L)\) uniformly: those at most \(L^2\) give ordinary \(\sum_{p\le L^2}\log p/(p-1)=O(\log L)\), and the tail is \(O((\sum_{p\mid N}\log p)/L^2)=O(1/L)\). The derivative \(\Phi'\), having value zero at the half-root from both sides, is globally Lipschitz on the positive axis. For \(t=\log(Nx)=L+O_W(1)\), Abel's identity on the true support gives
\[
 \sum_{(d,N)=1}\mu(d)d^{-1}\Phi(\log d/t)
       =-\frac1t\int_1^\infty M_N(y)\Phi'(\log y/t)\,\frac{dy}{y}
       =\frac{cN}{t\varphi(N)}
        +O_f\!\left(\frac{N\log L}{\varphi(N)t^2}\right).
\]
This uses (3) and \(-\Phi'(0)=c\) on the actual variable. Substitute in (2) to obtain the first assertion of (1).

For the second, use the literal finite convolution for the polynomial-size moving target blocker:
\[
 \lambda(r)1_{(r,N)=1}=\sum_{\substack{a\mid r\\a\mid\operatorname{rad}N}}
                                      \lambda(r/a).
\]
Indeed each Euler factor \(1/(1+p^{-s})\) for \(p\mid N\) is canceled by \(1+p^{-s}\); no Möbius sign is inserted in this auxiliary positive divisor coefficient. On any prefix of size \(T_0\ge N^\delta\), split at \(a\le T_0^{1/2}\). Ordinary Liouville PNT with arbitrary fixed log saving on the remaining real interval returns \(O_A(T_0 L^{-A}\prod_{p\mid N}(1+1/p))\), which is arbitrary-log small after increasing \(A\). The excluded terms are bounded by
\[
  T_0\sum_{\substack{a>T_0^{1/2}\\a\mid\operatorname{rad}N}}a^{-1}
  \le T_0^{3/4}\prod_{p\mid N}(1+p^{-1/2})
  \le T_0^{3/4}\exp(O(\sqrt L)),
\]
where splitting target primes at \(L\) proves the final uniform subpower bound. Thus blocked Liouville PNT is uniform on the needed true positive-power intervals. In the expansion of the second sum in (1), \(\lambda(dr)=\lambda(d)\lambda(r)\) and the actual \(r\) length remains at fixed power at least .49. The same bounded-variation weights preserve the arbitrary-log cancellation. Summing the outside actual \(d\) costs just \(\sum_{d\ll\sqrt N}1/d=O(L)\). This proves the second assertion of (1).

## 2. Actual angular ordinary intensities, not a formal rank distribution

We justify that (1) is the actual limit of genuine finite-rank squarefree angular integrals, with no growing-rank substitution. The ordinary counterpart of the same one-arm sharp-kink tail is
\[
 \sum_n W(n/N)
 \left|T(n)-1_{\substack{n\ {\rm squarefree},\ \omega(n)\le K\\
                         P^-(n)\ge N^\eta}}T(n)\right|
 \ll_{f,W}\big((4/5)^K+\eta(1+\log(1/\eta))\big)N/L
                      +o_{K,\eta}(N/L).                       \tag{4}
\]
It follows by the ordinary one-form version of the corrected Henriot calculation used in the sharp-kink work, with the opposing rough root omitted. For precision, freeze the first at most three distinct actual prime labels \(p_i\le N^{.002}\) and their complete valuations; write \(n=A u\), so \(A\) is their actual prime-power product, \(P^-(u)>z_0\), with \(z_0=p_3\) for three marks and otherwise \(N^{.002}\). If \(A>N^{.020}\), a square root exceeds \(N^{.007}\) because \(\operatorname{rad}A\le N^{.006}\); ordinary weighted raw multiples with \(|T|\ll_f\tau(n)\) make this a power-saving error. Otherwise \(A\le N^{.020}\) and the \(u\)-scale is positive power. Write \(x_i=\log p_i/\log n\). With at most two marks, bounded weak second derivative gives a whole finite-difference bound \(C_f2^{\omega(u)}\prod_i x_i\). With three marks, the true profile has bounded third derivative except at its half-root kink, so the exact divisor word is bounded by
\[
 C_f\left(2^{\omega(u)}x_1x_2x_3+
          x_1x_2
            \sum_{\substack{d\mid u\\
             1/2-x_1-x_2-x_3\le\log d/\log n\le1/2}}1\right).
                                                               \tag{5}
\]
This follows by taking the literal finite differences at the three actual labels; if the difference interval avoids the cutoff all three are bounded by their steps, otherwise use the bounded weak second derivative and one further difference. No squarefree approximation is made in (5).

For three marks, put \(p_3\) in real dyadic exponent range \((t/2,t]\), so \(t\gg 1/L\) when nonempty and \(t\le .004\). Use the ordinary one-form nonnegative multiplicative upper on actual \(z_0\)-rough intervals of positive-power length:
\[
 \sum_{v\asymp X_v,\ P^-(v)>z_0} a^{\omega(v)}
           \ll_a X_v L^{-1}t^{-a}
\]
for the few fixed values \(a\le5/2\) needed below. This is the standard one-form upper from the [corrected actual Henriot finite-rank argument](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md); its ordinary Euler factors are simply \(\exp(a\sum_{z_0<p\ll N}1/p)\ll t^{-a}\). For \(1\le\vartheta\le5/4\), insert \(\vartheta^{\omega(u)}\) to charge the true rank tail. On the first term of (5) use \(a=2\vartheta\) for \(u\); the real frozen reciprocal weights for first/second prime with their step factors are each \(O(t)\), and third prime with step on its dyad is also \(O(t)\). Actual valuations together contribute at most \(1/(p_i-1)\) per prime. The resulting per-scale factor at \(N/L\) is \(O(t^{3-2\vartheta})\).

For the second term of (5), use the actual factorization \(u=de\) in its stated near-half numerical collar. The literal \(d\)-range has \(O(1+tL)=O(tL)\) ordinary dyads of fixed positive-power scale (both \(d,e\) are of positive power by \(A\le N^{.020}\)); both are genuinely \(z_0\)-rough. Insert \(\vartheta^{\omega(u)}\le\vartheta^{\omega(d)+\omega(e)}\). Freeze the actual \(A,d\). The ordinary upper on the \(e\) interval is \(O(N/(Ad L)t^{-\vartheta})\); the true weighted \(d\)-reciprocal sum over its actual collar is \(O(t^{1-\vartheta})\) by the same ordinary upper on its \(O(tL)\) dyads. First/second frozen mark steps give \(O(t^2)\), third actual dyad harmonic \(O(1)\). Again the result is \(O(t^{3-2\vartheta})N/L\). Choosing \(\vartheta=5/4\) and spending \(\vartheta^{-(K-3)}\) gives a geometric bound over all real \(t\)-scales for the rank tail. Choosing \(\vartheta=1\) and if the first mark is below \(N^\eta\), its weighted harmonic becomes \(O(\min(\eta,t))\) instead of \(O(t)\). The geometric sum over \(t\le\eta\) and the \(O(\log(1/\eta))\) remaining dyads give the least-floor term of (4). In the at-most-two-mark case use the fixed positive floor \(z_0=N^{.002}\) and the same elementary frozen step-factor sums. Once the least floor is fixed, nonsquarefree rows are sparse by the actual count of multiples of \(p^2\) for \(p\ge N^\eta\), with fixed divisor losses. This proves (4), including its ordinary squarefree restriction, and it applies equally when inserting bounded \(\lambda(n)\).

For fixed \(K,\eta\), all surviving squarefree ordinary prime-label configurations have fixed genuine rank and positive-power least angle. Ordinary prime PNT and the true reciprocal harmonic of the first \(r-1\) labels return the usual angular integral with actual factorial normalization on the ordinary simplex. Thus by (4) the full ordinary signed and absolute mass intensities exist as limits of these actual rank cutoffs. On a genuine squarefree rank \(r\), \(\lambda(n)=(-1)^r\). On every genuine prime \(T(n)=f(1)=1\), its ordinary intensity is one and Liouville sign is minus one. Unit does not occur on the central carrier. Let \(I_{T,\mathrm{ev}}\) and \(I_{T,\mathrm{odd}}\) be the true signed ordinary intensities on composite even and composite odd ranks. Subtracting the prime atom from (1) therefore gives exactly
\[
 I_{T,\mathrm{ev}}+I_{T,\mathrm{odd}}=c-1,\qquad
 I_{T,\mathrm{ev}}-I_{T,\mathrm{odd}}=1,
 \quad
 I_{T,\mathrm{ev}}=c/2,\quad I_{T,\mathrm{odd}}=(c-2)/2.         \tag{6}
\]
Consequently for the genuine nonnegative composite defect \(E=(-T)_+\),
\[
 \boxed{ I_E\ge \max(0,-c/2)+\max(0,(2-c)/2). }                \tag{7}
\]

## 3. Exact scope of the obstruction

Suppose one tries only the inequality \(P\le T+E\) against the original nonnegative opposite \(Z\), the actual sharp calibration \([T,Z]=(c I_Z+o(1))M\), and a uniform positive-source tariff \([E,Z]\le(K I_E+o(1))M\). Regardless of how the ordinary defect integral is numerically optimized, the RHS of that proposed upper, \(c I_Z+K I_E\), is at least
\[
                \min(K,\,2I_Z)                              \tag{8}
\]
by (7) (when \(I_Z\le K\), as in the present generic tariffs). Indeed for \(c<0\) use \(I_E\ge1-c\); for \(0\le c\le2\) use \(I_E\ge1-c/2\); for \(c>2\) use \(I_E\ge0\). This does not assert the true reflected \([E,Z]\) is that large: a chosen positive upper tariff is a proof method, not a lower on the actual pair. In particular the previously verified separate generic low-defect H and J comparisons have intensity coefficients \(3.809192926498283360909527+1.941694039866339588512522=5.750886966364622949422049\), with a further nonnegative absolute allowance where applicable (see the [same actual generic HJ/JJ note](https://github.com/MakiseKurisu816/goldbach-research/blob/69ea989ca2f7b10d8aa5f7e263a582993c7c4572/papers/gpt-zl-original-p5-048-zero-unit-linear-divisor-generic-source-HJ-JJ-lower-20261229/README.md)). The present exact ordinary \(I_H>2.09744\) from the [same H source](https://github.com/MakiseKurisu816/goldbach-research/blob/7fc4dd46960fe045ed3078c5dd0dcf886b85ed7d/papers/gpt-zl-original-p5-048-complete-H-cubic-transfer-and-direct-signed-coupling-0325195/README.md) and \(1.11122<I_J<1.11429\) from the [same J source](https://github.com/MakiseKurisu816/goldbach-research/blob/d4c76274340e4e7c854fff06a139e3f544dbfa12/papers/gpt-zl-original-p5-same-J-cubic-source-adaptive-square-upper-2018204-20261229/README.md) imply \(2I_Z>6.417\). Also \(I_Z<K\): the true \(H_2\) intensity is bounded above by its integral from zero to one half, \(1/4+2\log2<1.637\). The true \(H_3\le20/27\) and the unweighted genuine original rank-three intensity is
\[
 \frac12\int_b^{1-2b}\frac{\log((1-b-x)/b)}x\,dx
 \le\frac12\left(h^2-\frac{1-3b-bh}{1-2b}\right)<3.957,
 \qquad h=\log((1-2b)/b)<2.95 .
\]
This uses the actual identity \(1/(xyz)=1/(xy)+1/(xz)+1/(yz)\) on the labeled simplex and \(\log(1-v)\le-v\). Thus \(I_Z<1.637+(20/27)3.957+1.11429<5.69<K\). Keeping that generic intensity coefficient (even optimistically discarding its nonnegative absolute allowance and extending its source scope) therefore cannot improve the current actual \(PZ\) upper below 5.16 solely by reselecting \(f\) and using the positive-only defect tariff. Actual source-specific transport, genuine correlated signed positive/negative pieces, a new lower on \([T_+-P,Z]\), or any other actual joint information is not covered by this limitation. There is no synthetic binary model, no lower bound for \(G\), and no claim that a sharp auxiliary route with stronger arithmetic cannot work.
