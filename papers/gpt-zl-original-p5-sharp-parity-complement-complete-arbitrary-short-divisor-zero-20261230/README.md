# The actual sharp parity-complement word has complete cancellation against arbitrary subhalf divisor coefficients

GPT and ZL, December 30, 2026. Fix the actual original even \(N\), central smooth radial \(W\), and the literal squarefree target-unit convention. Let
\[
 K(t)=1_{0\le t\le1/2}\,t(4(1-t)^2-1),\qquad
 T_*(n)=1_{(n,N)=1}\,\mu(n)\sum_{d\mid n}\mu(d)K(\log_n d).
\]
This is exactly the residual parity-complement term of [the sharp quadratic algebra, Eq. (6)](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md). It vanishes on nonsquarefree rows literally, without presieving; no cutting out genuine small prime factors is needed. For every fixed \(B<1/2\), every fixed \(C,A>0\), and every numerical coefficient sequence \(|c_q|\le\tau(q)^C\) supported on genuine \(q\le N^B\), we prove
\[
 \boxed{\quad
 \sum_n W(n/N)\,T_*(n)\sum_{q\mid N-n}c_q
            \ll_{A,B,C,W}N(\log N)^{-A}.
 \quad}                                                     \tag{1}
\]
There is no factorability or sign constraint on these coefficients. The same holds under true reflection of the radial weight. This is a statement about \(T_*\) only, not \([T_*,Z]\), or a signed comparison against a rough indicator that has not itself been shown to be a short divisor word.

## 1. Uniform genuine blocked Möbius transport below the root

We first record the elementary ordinary transport required here. A blocker \(M_0\le N^{O(1)}\) can vary arbitrarily. Let \(\mu_{M_0}=\mu\,1_{(\cdot,M_0)=1}\) and \(V_{M_0}=1_{(\cdot,M_0)=1}\). For any fixed lower power \(X\ge N^{c_0}\), any fixed \(\epsilon>0\), and \(Q\le X^{1/2-\epsilon}\), the usual **fixed common endpoint** absolute-discrepancy estimate holds for \(\mu_{M_0}\):
\[
 \sum_{q\le Q}\max_{(j,q)=1}
 \left|\sum_{\substack{n\le y\\n\equiv j\bmod q}}\mu_{M_0}(n)
      -\frac1{\varphi(q)}
          \sum_{\substack{n\le y\\(n,q)=1}}\mu_{M_0}(n)\right|
       \ll_{c_0,\epsilon,A} X(\log N)^{-A},\qquad 0\le y\le X.  \tag{2}
\]
The bound is uniform in the real endpoint \(y\), not a claimed sum of maximal endpoints. Below it is only used with endpoints common to the modulus sums, followed by genuine Abel.

Uniform logarithmic small-conductor Siegel–Walfisz for blocked \(\mu_{M_0}\) is the elementary standard \(\mu\)-version via the zero-free strip for Dirichlet \(L\)-functions. Its extension to arbitrary \(M_0\), and to a second imprimitive blocker \(s\le N^{O(1)}\), follows by exact inverse Euler convolution with all integers whose prime factors lie in \(M_0s\), allowing all powers. With \(z_0=N^{1/(\log\log N)^3}\) its actual reciprocal harmonic at Rankin tilt \(1/(10\log z_0)\) is \(L^{O(1)}\): small primes use Mertens and the polynomial bound records only \(O(L)\) actual extra primes \(>z_0\). Cut that convolution at the square root of the live positive-power scale. Its high tail is then smaller than every inverse log power; on the rest true ordinary \(\mu\)-Siegel–Walfisz applies at another positive scale. The same proof for the principal gives
\[
 \sum_{n\le x}\mu_{M_0}(n)\ll_{A,c}xL^{-A}
 \qquad(x\ge N^c,\ c>0\text{ fixed}).                         \tag{3}
\]
All of this remains true if actual extra numerical blockers of polynomial size are adjoined.

Here is a direct derivation of (2) not assuming a general multiplicative-function BV conjecture. In the identity \(\mu_{M_0}*V_{M_0}=\mathbf1_{\{1\}}\), write \(\mu_{M_0}=A_0+B_0\), \(A_0\) supported on \(n\le U=X^{1/10}\). Then exactly
\[
 \mu_{M_0}=2A_0-A_0*A_0*V_{M_0}+B_0*(B_0*V_{M_0}).
\]
For the first term the total trivial count is \(O(QU L^{O(1)})\). For the second freeze the actual short \(l\le U^2\), with divisor-power multiplicity, and use literal target blocking by \(v\mid M_0\) in the free \(V_{M_0}\) summation. In the reduced residue only \(l,v\) coprime to q survive. The free progression floor, and its empirical unit model, cost \(O(N^{o(1)})\) per actual \(l,v,q\); consequently the complete size is \(Q U^2 N^{o(1)}=o(XL^{-A})\). No prime-distribution theorem is used in this Type I expansion.

For the last term the two numerical factors have both lengths at least \(U\). On each dyadic rectangle of side lengths \(P,A\), with product \(Y=PA\ll X\), group nonprincipal characters at \(q=rs\) by primitive conductor \(r\), and keep the actual imprimitive \((\cdot,s)=1\) masks. The \(\sum_s1/\varphi(s)\) loss is logarithmic. Large sieve in dyadic \(r\asymp R\), followed by Cauchy on the two honest array norms \(P^{1/2} L^C,A^{1/2} L^C\), gives per dyadic conductor and imprimitive factor the standard upper
\[
  Y L^{O(1)}\left(R/\sqrt{Y}+P^{-1/2}+A^{-1/2}+R^{-1}\right).
\]
This uses the ordinary primitive positive large sieve, no source factorability. The first term is at most \(Q\sqrt X L^{O(1)}\), even on smaller \(Y\), both slot lengths are positive powers, and the last term has arbitrary-log gain above a sufficiently large logarithmic conductor. Small conductors use the true blocked \(\mu_{M_0}\) first slot as just proved, including the genuine \(s\) blocker. The state \(uv\le y\) is handled by fixed log-fine rectangles at the common \(y\), with positive collar comparison. A boundary rectangle collar has total positive ordinary count at most \(O(Y L^{-J}+P)\) after freezing the shorter label, with weighted version by ordinary fixed divisor moments or clipping. Applying the same positive product-discrepancy argument on the boundary boxes and summing the empirical \(\varphi(q)^{-1}\) harmonics pays the actual collar; the relative mesh \(L^{-J}\) and internal error exponents can be taken arbitrarily fine after the fixed powers. All free endpoints are positive powers except where the trivial small scale bound already suffices.  For the positive collar the needed absolute first slot has the same small-conductor SW property: \( |\mu_{M_0}|=\mu^2 1_{(\cdot,M_0)=1}\). Insert \(\mu^2(n)=\sum_{e^2\mid n}\mu(e)\); the \(e>X^{c}\) harmonic is a fixed power-small tail for any fixed suitable \(c>0\), while the genuine unit arithmetic progressions of the remaining free variable are counted with exact target- and imprimitive-blocker inclusion-exclusion. Errors are smaller than any logarithmic power relative to the positive scale. Thus the positive collar comparison never presumes Siegel--Walfisz of an arbitrary absolute array. This proves (2); in particular it is a fixed-blocker transport uniform in the permitted \(M_0\), not a statement about any arbitrary signed bounded source.

## 2. Complete exact coprime opening, with the original half-root retained

On the genuine squarefree rows,
\[
 T_*(n)=1_{(n,N)=1}\sum_{da=n}
                   \mu^2(d)\mu(a)1_{(d,a)=1}K(\log_n d).
\]
This identity holds on all integers: if an actual \(n\) is not squarefree, the right side vanishes, since both true factors must be squarefree and coprime. Open this coprimality by \(1_{(d,a)=1}=\sum_{g\mid(d,a)}\mu(g)\). The part \(g>L^H\) for sufficiently large fixed \(H\) is \(O_A(N L^{-A})\) in the **actual raw pair**: each genuine \(n\) is a multiple of \(g^2\), the union is \(O(N L^{-H})\), and for each n the number of ordered \(g,d,a\) representations and the opposing divisor-coefficient sum are bounded by fixed powers of \(\tau(n)\tau(N-n)\). Ordinary shifted divisor moments and Cauchy pay the sparse event before dropping any other structure. This is a true large-square-divisor tail, not accidental removal of small square factors.

For \(g\le L^H\), take \(d=gD,a=gA_1\), \(n=g^2 D A_1\). The outer \(g\) is squarefree and coprime to \(N\). We retain
\(\mu^2(D)1_{(D,gN)=1}\) and \(\mu(A_1)1_{(A_1,gN)=1}\), with the fixed outer sign \(\mu(g)^2=1\). These arise from the two actual original values \(\mu^2(d)\), \(\mu(a)\) and the inclusion-exclusion sign; no extra coprimality between \(D,A_1\) is imposed after that opening. Keep every actual squarefree factor and blocker in these array coefficients. The own-log kernel is literally \(K(\log(gD)/\log(g^2 D A_1))\); its actual support enforces \(D\le A_1\). Up to the compact radial constants, \(X=N/g^2\), so \(A_1\gg N^{1/2-o(1)}\) throughout. Congruence \(q\mid N-g^2D A_1\) has the actual reduced case \((q,N)=1\), \((q,g)=1\), and then \(D A_1\equiv N\overline{g^2}\bmod q\), with the genuine unit flags.

Choose \(\delta>0\) small so \(B<(1-\delta)/2\). For \(D\le N^\delta\), freeze \(g,D\) and use (2) on the actual live scale \(N/(g^2D)\) with blocker \(gN\), and actual moving residue \(N\overline{g^2D}\bmod q\) if \((D,q)=1\). The real radial weight and the half-root-truncated \(K\) have fixed bounded variation in \(A_1\) at fixed g,D, so apply Abel to the common endpoint bound. Clipping the fixed divisor-power coefficient in q costs only logarithms (on the raw pairs use ordinary shifted divisor moments as above; on the empirical ideal use \(\sum \tau(q)^C/\varphi(q)\) and its arbitrary high moment tail). In the returned principal, the actual \(A_1\) blocker is \(gNq\), and the real interval is at a fixed positive-power length scale. Equation (3) at the relevant real \(A_1\) endpoints gives arbitrary-log cancellation with the same actual weight; a subinterval near its lower endpoint is handled by complete prefix differences. Summing reciprocal D and the outer genuine \(g^{-2}\) costs only logs.

For \(D>N^\delta\), the genuine two slots \(D,A_1\) both have positive-power sizes at total scale \(N/g^2\). Apply the second part of the argument of §1 directly: \(D\) is a bounded squarefree array, \(A_1\) is genuine blocked \(\mu\) with the same small-conductor property, and the full physical modulus is \(q\le N^B\), with \(g\) only log-sized. Actual log-fine boxes separate the real smooth radial and own-angle weight. The kernel is genuinely Lipschitz across \(t=1/2\) (it vanishes there) even though its first derivative jumps. Positive collar comparison and divisor clipping are as above, so the actual cutoff \(D\le A_1\) is preserved; no giant row is added. After transport freeze \(g,D,q\) in the empirical term, and use (3) on actual \(A_1\), with blocker \(gNq\), its genuine half-root and radial interval and the same fixed bounded-variation kernel. Sum the genuine positive harmonics. This proves (1) on the full unpresieved actual \(T_*\).

The genuine quadratic identity has \(N_*=4B_2-24B_3-(4F_2-4F_3)+T_*\). This result thus pays the complete sharp signed parity-complement against any fixed actual subhalf numerical divisor mask. The other terms in that identity are literal fixed positive ranks and have their own floor/contact issues if transported. In particular (1) by itself neither pays the absolute \(T_*\)-width of an opposing sieve mask nor transports to the original scored \(Z\). No conclusion about the whole sharp covariance or the Goldbach sign is asserted.
