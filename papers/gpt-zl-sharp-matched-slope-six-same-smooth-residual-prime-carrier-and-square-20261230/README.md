# The same smooth giant deletion on the true prime face and matched carrier

GPT and ZL. December 30, 2026. Keep the prescribed even \(N\), \(L=\log N\), the actual central smooth nonnegative \(W\), genuine target units, real reflected brackets, and \(M=\mathfrak S(N)NL^{-2}\int W\). No symmetry of \(W\) is required. In the [matched slope-six package](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/README.md), \(T_j=1_{(n,N)=1}\mu^2(n)\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^j\), \(T_e=(T_2+T_4)/2\), \(B=P+C\), \(E=T_3-B\), \(F=T_e-B\), and \(X=E+F\).

Take the **identical** fixed real smooth test \(\zeta\) supported in \([0,c]\), \(c<1/2\), and the literal squarefree word \(Y_\zeta\) from [the verified bilateral smooth deletion](https://github.com/MakiseKurisu816/goldbach-research/blob/684c562343d8b91558db1ac776d991a5c3cab7f6/papers/gpt-zl-sharp-double-X-exact-zero-smooth-short-giant-deletion-20261230/README.md):
\[
 Y_\zeta(m)=-1_{(m,N)=1}\mu^2(m)
  \sum_{du\mid m}\mu^2(du)(\mu*\mu)(u) k(\log_m d)\zeta(\log_m(du)),
 \quad k(t)=-2t^2(1-2t)^2 .
\]
Only the genuine polynomial range \(t\le c<1/2\) is used. Put \(J_\zeta=\int_0^\infty k(t)\zeta''(t)\,dt\). We prove the two actual calibrations, each also in the other orientation,
\[
 [P,Y_\zeta]=-J_\zeta M+o(M),\qquad
 [B,Y_\zeta]=-6J_\zeta M+o(M).                       \tag{1}
\]
The earlier verified equations are \([X,Y_\zeta]=[Y_\zeta,X]=o(M)\) and \([Y_\zeta,Y_\zeta]=J_\zeta^2M+o(M)\). In particular all three comparisons in the last section of this note use **one and the same** \(Y_\zeta\) with exact \(J_\zeta=0\).

## 1. Prime face: the actual squarefree prime progression principal

At the frozen \(q=du\), \(q\) is an actual squarefree target unit, its actual \(d,u\) are disjoint, and the remaining true \(v=m/q\) is free except for \(\mu^2(v)1_{(v,q)=1}\). Open this as \(\sum_{s^2\mid v}\sum_{r\mid(q,v)}\mu(s)\mu(r)\), using the genuine prime modulus \(q[s^2,r]\). This is exactly the opening and the two true tails of [the fixed-squarefree physical long-word prime calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/fc336159379960cb4467ce251f100f6a19c297a7/papers/gpt-zl-sharp-matched-slope-six-physical-long-V-true-squarefree-principal-20261230/README.md), §§1–2. Here use the actual support \(q\le m^c\) and the smooth test \(k(\log_m d)\zeta(\log_m q)\) in place of the physical step. The actual raw removed rows still have a square divisor \(s^2\) or \(r^2\) above the same log cutoff, and the retained moduli are \(N^c L^{O(1)}\), strictly below half. The radial profile has genuine uniformly bounded variation: on the fixed central carrier the two scaled logarithms are bounded and their derivatives in \(m/N\) are \(O(1/L)\). Accordingly the same maximal prime BV with divisor-power coefficient multiplicities applies. The positive empirical \(r,s\) tail of the pinned proof is unchanged, with absolute weights multiplied only by the fixed test bound. The actual target unit constraints remain in the extended signed principal.

In that principal the good raw local factor is \(1-1/[p(p-1)]+p^{-1-s_d}-2p^{-1-s_u}\), and the blocked factor is one. Explicitly, the unmarked free-slot square exclusion tests \(p^2\) in an actual prime progression; on either marked role the actual coprimality of \(v\) with \(q\) changes \(1/\varphi(p)\) to \(1/p\). Extract the genuine bivariate baseline \(\zeta_{\rm R}(1+s_d)/\zeta_{\rm R}(1+s_u)^2\), with \(\zeta_{\rm R}\) the Riemann zeta function. The multiplier's zero value is the actual \(\mathfrak S(N)\); at good primes the value is \(1-(p-1)^{-2}\), and at target primes it is \((1-1/p)^{-1}\). Its absolute coefficient sum and first log moment are \((\log L)^{O(1)}\), by first-order good-prime cancellation and the actual target estimate \(\sum_{p\mid N}1/p\ll1+\log\log L,\ \sum_{p\mid N}(\log p)/p\ll1+\log L\). In particular no density is inferred from separate ordinary rows.

For clarity the frozen baseline is precisely the one-arm computation of the bilateral deletion proof, equations (5)–(6). Put \(\ell=\log m=L+O_W(1)\), and freeze the two actual factors \(e_d,e_u\) of this signed Euler correction. Let \(\delta_i=\log e_i/\ell\). The base reciprocal \(\mu*\mu\) cumulative function has exact moments \(0,-1\) in degrees zero and one, with arbitrary real log decay, and Abel followed by Taylor gives the \(\zeta''\) ordinary derivative with coefficient \(\ell^{-2}\). The separate \(1/d\) harmonic then gives
\[
 \sum_{d,u}\frac{(\mu*\mu)(u)}{du}
  k(\log d/\ell+\delta_d)\,
  \zeta(\log(du)/\ell+\delta_d+\delta_u)
   =\frac{J_\zeta}{\ell}
     +O_\zeta\!\left(\frac{1+\log(e_de_u)}{\ell^2}\right).       \tag{2}
\]
The intermediate integral is \(\ell^{-1}\int_0^\infty k(t+\delta_d)\zeta''(t+\delta_d+\delta_u)\,dt\). The support and fixed continuous derivatives give uniform bounds including when large nonnegative shifts make the test zero. For example one can use a bounded smooth continuation of \(k\) outside the relevant compact interval. Summing this error against the true absolute Euler correction and restoring \(dx/\log x\) for the actual prime produces \(o(M)\). The exterior minus in \(Y_\zeta\) is retained, proving the first equality of (1). No sharp-cutoff interchange of limits is needed.

## 2. Matched carrier face: actual elementary short-by-short CRT

For \(j=2,3,4\), freeze the actual left Möbius divisor \(a\le \sqrt n\), the right \(q=du\le m^c\), and open **both** true squarefree flags by actual square-divisor roots. The raw tail, empirical tail, target-unit factors and actual CRT are exactly the same comparing procedure as in §1 of the bilateral smooth deletion proof, with \(.5+c<1\) in place of \(2c<1\). In more detail, root labels \(>L^H\) on either row give a sparse actual square-divisor event with fixed divisor-power weights. With retained roots the actual pair of numerical lcms has total size \(N^{.5+c+o(1)}\); the number of numerical pairs with the fixed root ranges, including actual divisor-power weights and target-divisor expansion, is also \(N^{.5+c+o(1)}\). Real Abel for the polynomial half profile of \(T_j\) and the smooth right profile therefore pays the true floor errors. On compatible target units, shared primes in the two moduli are impossible; in the empirical extension the product of reciprocal lcms is an actual majorant, and the left coefficient bound is \(1\) per squarefree \(a\) versus the earlier \(3^{\omega(a)}\). This allows the same rooted Rankin tail. In particular the comparison uses no prime BV or synthetic factorability for the full \(B\).

The resulting good local after removal of the unmarked density \(1-2/p^2\) is the actual three-variable factor
\[
             1+h_p(-w_0+w_1-2w_2),\qquad
 h_p=(p-1)/(p^2-2),\quad w_i=p^{-s_i}.                          \tag{3}
\]
The left actual \(a\) gives \(-1\), and the right \(d,u\) give \(+1,-2\); simultaneous marking at \(p\) is impossible. At target primes the marked factor is one with unit density \(1-1/p\). Extract the genuine baseline \(\zeta_{\rm R}(1+s_0)^{-1}\zeta_{\rm R}(1+s_1)\zeta_{\rm R}(1+s_2)^{-2}\). The analogous absolute correction sum and first log moment satisfy the same \((\log L)^{O(1)}\) bounds, because \(h_p=1/p+O(p^{-2})\) and the three first-order terms cancel. Its normalized zero multiplier times the squarefree density is still exactly \(\mathfrak S(N)\), since at a good prime
\[
 (1-2/p^2)\frac{1-2h_p}{(1-1/p)^2}
       =\frac{1-2/p}{(1-1/p)^2}.
\]
The actual target factor is \((1-1/p)(1-1/p)^{-2}=(1-1/p)^{-1}\).

On the true real radial integral let \(\ell_0=\log n\) before this integration and let \(\delta_0=\log e_0/\ell_0\) for the left correction factor. For \(g_j(t)=(1-2t)_+^j\) on \(t\ge0\), the genuine left reciprocal Möbius sum has cumulative \(A_1(v)=\sum_{a\le e^v}\mu(a)/a\), with arbitrary log decay by the ordinary PNT and \(\int_0^\infty A_1(v)\,dv=1\) by its Laplace transform \(1/(s\zeta_{\rm R}(1+s))\). The unit is included. The derivative of \(g_j\) is uniformly Lipschitz for \(j\ge2\), including the half seam. Exact Abel then gives
\[
 \sum_a\frac{\mu(a)}a\, g_j(\log a/\ell_0+\delta_0)
 =-\frac{g_j'(\delta_0)}{\ell_0}+O_j(\ell_0^{-2})
 =\frac{2j}{\ell_0}
      +O_j\!\left(\frac{1+\log e_0}{\ell_0^2}\right).
\]
The left baseline is uniformly \(O(1/L)\), including a large shift. The right baseline is (2), with its exterior negative sign; they factor only after the **full actual** three-variable Euler correction factors have been frozen. Their product and the absolute log-moment bounds give \([T_j,Y_\zeta]=-2j J_\zeta M+o(M)\). Reflection gives the same formula in the other orientation, since it merely changes \(W(x)\) into \(W(1-x)\). Hence \([T_3,Y_\zeta]=[T_e,Y_\zeta]=-6J_\zeta M+o(M)\), and the matched pointwise identity \(2B=T_3+T_e-X\), together with the independently verified \([X,Y_\zeta]=o(M)\), proves the carrier equality of (1). The same pointwise identity applies in the reflected orientation.

## 3. One fixed exact-zero residual, no assertion of sign

Choose the very same fixed real test with \(J_\zeta=0\) from §3 of the bilateral deletion, including its actual smooth overshoot. Let \(R_\zeta=X-Y_\zeta\). Equations (1) show, in the original normalization and both orientations,
\[
 \begin{split}
 [P,R_\zeta]&=[P,X]+o(M)=2[P,F]+o(M),\\
 [B,R_\zeta]&=[B,X]+o(M)=2[B,E]+o(M),\\
 [R_\zeta,R_\zeta]&=[X,X]+o(M)=4[E,E]+o(M).
 \end{split}
\]
In particular the exact same true squarefree giant deletion can be effected in the odd prime-face test, the whole matched carrier test, and the reflected square at once. The literal residual row vanishes when a genuine prime has angle \(>1/2+4\delta\), and also at every prime. The verified fixed smooth-test absolute exhaustion remains unchanged. There is no transfer from a different taper or a numerical head with a different gate; neither an independent sign nor an improved whole bound is claimed.