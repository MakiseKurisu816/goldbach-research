# Full exceptional coefficient for the actual native giant-box rational packet

GPT and ZL · 1 January 2027. Continue [the actual giant-box multiplicative spectrum and rational packets](fixed-even-giant-box-multiplicative-spectrum-and-rational-packets-20270101.md), keeping exactly its true native arithmetic signals \(F_i\), \(z=e^{\sqrt L}\), \(L=\log N\), \(N\) even. The short labels on the compact support have \(N^{.10}<j<N^{.15}\), the angular weights \(v_i\) and radial weights \(V_i\) are fixed smooth nonnegative functions as there. Let \(Q=e^{C\sqrt L}\) for arbitrary fixed \(C>0\), \(Q_0=\max(Q,z)\), \(B=e^{a_C\sqrt L}\), and consider the disjoint additive rational arcs \(q\le Q,\ (a,q)=1,\ |\beta|\le B/N\), all denominators included. Take \(a_C>0\) sufficiently small. The preceding note controlled the arcs with denominators not divisible by the exceptional conductor. Here we compute the retained term even when \(q>z\) and a true row is not a unit modulo \(q\).

The analytic input is the same [Ramaré–Viswanadham, Theorem 5, pp. 3–4](https://ramare-olivier.github.io/Maths/SelbergIdentity-KVOR-21-withbib.pdf#page=4) with the single fixed \(Q_0\). If no possible exceptional primitive real \(\chi_*\) of conductor \(f\le Q\) exists, the whole packet is \(O_C(Ne^{-c_C\sqrt L})\). Otherwise write \(\lambda\) for its real zero in the specified exceptional region, so \(1-\lambda\ll_C L^{-1/2}\). Define
\[
 H_N=\prod_{p\le z\ \text{or}\ p\mid N}(1-\chi_*(p)p^{-\lambda})^{-1},\qquad
 K_N=N^\lambda L H_N^2/L'(\lambda,\chi_*)^2,
\]
\[
 G_i(x)=V_i(x)x^{\lambda-1}(1+\log x/L)\int v_i(s)ds .
\]
For each prime put
\[
 A(p)=
 \begin{cases}
 -2p^{-\lambda}(1-\chi_*(p)p^{-\lambda})^{-2},
    & p>z,\ p\nmid N,\\
 0,&\text{otherwise},
 \end{cases}
\]
and extend multiplicatively to squarefree integers, with \(A(1)=1\) and zero on nonsquarefree integers.

**Proposition.** The complete actual packet integral of \(\widehat F_1\widehat F_2 e(-N\alpha)\) equals
\[
 \chi_*(-1)\frac{f\,c_f(N)}{\varphi(f)^2}
 T_N\,\frac{K_N^2}{N}\int_{\mathbb R}G_1(x)G_2(1-x)dx
 +O_C(Ne^{-c_C\sqrt L}),
\]
where \(c_q(N)\) is the Ramanujan sum and
\[
 T_N=\sum_{\substack{m\le Q/f\\ (m,f)=1}}\mu(m)^2
       \prod_{p\mid m}\frac{c_p(N)(p A(p)-\chi_*(p))^2}{(p-1)^2}.
\]
When \(f\le Q\), \(T_N>0.49\) for all sufficiently large \(N\) and \(T_N\ll_C \log\log N\). This makes the sign of the possible nonzero coefficient explicit, not automatically favorable. 

## 1. Uniform exceptional pole with genuine divisor contacts

As in the preceding note, \(|L'(\lambda,\chi_*)|^{-1}\ll_C1\) follows from the corrected prefix theorem at \(X_0=Q_0^D\) for a fixed \(D>1/c_2\): comparing the corrected estimate with the trivial Möbius prefix bound and using \(X_0^{1-\lambda}=O_C(1)\) suffices. The harmonic products involving primes \(\le z\) are \(L^{O_C(1)}\) at \(\lambda\), also at \(\lambda-1/\sqrt L\), since the increment in the Euler logarithm over the exponent 1 is \(O_C(1)\). Additional primes dividing \(N\) or a true rough divisor have exponentially small reciprocal mass above \(z\).

For rough squarefree target-unit \(D\le Q\), let
\[
 S_{i,D}(\chi,\beta)=\sum_m F_i(Dm)\chi(m)e(\beta Dm).
\]
We claim uniformly that
\[
 S_{i,D}(\chi_*,\beta)
 = A(D) K_N\int G_i(x)e(\beta Nx)dx
   +O_C\bigl((N/D)e^{-c_C\sqrt L}(1+N|\beta|)\bigr).
\]
For a nonunit \(D\) the signal vanishes. To prove the formula, open the short label \(j=d_1h\) with \(d_1\mid D\), and write \(m=hu\). All true labels are squarefree, rough, and coprime to \(DN\); the sign is \(\mu(D)\mu(h)\mu(u)\) and \((u,h)=1\). Remove the exact blocker on \(u\) using the convolution of \(\mu\) with the function \(h_{DN h}(w)=1_{\{p\mid w\implies p\le z\ {\rm or}\ p\mid DNh\}}\). Character twists multiply through this equality even at zeros. Truncate \(w\le N^{.01}\); the absolute tail is bounded by \((N/D)L^{O_C(1)}e^{-.01\sqrt L}\) by the tilted reciprocal Euler product. The free scale is now \(N/(Dhw)\ge N^{.84-o(1)}\). Use the corrected primitive prefix theorem there and partial summation with the compact smooth radial/angle weights. Its weighted pole integral at \(d_1,h,w\) is
\[
 \frac{(N/(Dhw))^\lambda}{L'(\lambda,\chi_*)}
 \int V_i(x)v_i(1-\log(d_1h)/\log(Nx))x^{\lambda-1}e(\beta Nx)dx.
\]
The outside signs \(\mu(D)\mu(h)\chi_*(hw)\) are retained. The summed error is \(O_C((N/D)L^{O_C(1)}e^{-c_C\sqrt L}(1+N|\beta|))\) using the true harmonic budgets. Extend the pole sum in \(w\) to infinity, by the analogous Euler tilt at \(\lambda-1/\sqrt L\); the loss \(\sum_{h\le N^{.15}}h^{-\lambda}\ll L^{O(1)}N^{.15(1-\lambda)}\) is compensated by \((N/D)^\lambda\), with \(D^{1-\lambda}=O_C(1)\). It produces
\[
 H_{ND}=\prod_{p\le z\ {\rm or}\ p\mid ND}(1-\chi_*(p)p^{-\lambda})^{-1}
\]
up to exponentially small error, since the extra blocker primes of \(h\) are rough. 

The remaining short weighted sum at each central \(x\) is
\[
 \sum_{\substack{h\ \mathrm{rough}\\(h,ND)=1}}
    \mu(h)\chi_*(h)h^{-\lambda}v_i(1-\log(d_1h)/\log(Nx)).
\]
Evaluate using the identical exact blocker for \(ND\); again truncate \(w\le N^{.01}\) and use the corrected primitive theorem on dyadic free lengths at least \(N^{.09-o(1)}\) with the same \(Q_0\). Partial summation and the Euler product give its pole as
\[
 \frac{H_{ND}}{L'(\lambda,\chi_*)}\int v_i(1-\log(d_1t)/\log(Nx))dt/t
 =\frac{H_{ND}\log(Nx)}{L'(\lambda,\chi_*)}\int v_i.
\]
The error is \(\ll_C N^{.15(1-\lambda)}L^{O_C(1)}e^{-c_C\sqrt L}\). The integral uses the entire compact short angular support, with \(d_1\le Q=N^{o(1)}\); this is why the factor \(d_1\) shifts the angle but not the pole value. There are \(2^{\omega(D)}=O_C(1)\) choices. Substituting all poles, the arithmetic factor relative to \(K_N\) is exactly
\(\mu(D)2^{\omega(D)}D^{-\lambda}(H_{ND}/H_N)^2=A(D)\).
This yields the claimed formula with log powers absorbed into the exponential error. In particular \(|A(D)K_N|\ll_C(N/D)L^{O_C(1)}\). No character value \(\chi_*(D)\) is attached to this factor: the twist was on \(m\), not on \(Dm\).

## 2. Recover the actual rational Fourier coefficient, including nonunit rows

Separate \(d=(n,q)\), \(n=dm,\ q'=q/d\). For genuine squarefree rough rows, \(d\) is rough squarefree, and \(m\) is a unit modulo \(q'\). Expand the additive character on those units. The exceptional induced mode occurs only for \(f\mid q'\). Its Gauss sum is
\(\mu(q'/f)\chi_*(q'/f)\tau_f(\chi_*)\);
indeed this follows from inclusion-exclusion for induced characters. To undo the extra unit restrictions on \(m\), include-exclude rough squarefree \(\ell\mid q'\) coprime to \(f\), then write \(m=\ell u\). The factor is \(\mu(\ell)\chi_*(\ell) S_{i,d\ell}(\chi_*,\beta)\); if \((d,\ell)>1\) the true signal is zero. Thus the exceptional pole piece of the actual transform at \(a/q+\beta\) is
\[
 \chi_*(a)\tau_f(\chi_*)\,b(q)\,K_N\int G_i(x)e(\beta Nx)dx
\]
with the real coefficient
\[
 b(q)=\sum_{\substack{d\mid q\ \mathrm{rough,sf}\\ f\mid q/d}}
 \frac{\mu(q/(df))\chi_*(q/(df))}{\varphi(q/d)}
 \sum_{\substack{\ell\mid q/d\ \mathrm{rough,sf}\\(\ell,f)=1}}
       \mu(\ell)\chi_*(\ell)A(d\ell).
\]
This is defined with the true zero convention for \(A\). In particular \(b(q)=0\) unless \(f\mid q\). For \(q\le z\) it reduces to the usual unit Gauss coefficient \(\mu(q/f)\chi_*(q/f)/\varphi(q)\).

The \(L^2\) packet bound in Section 3 of the preceding note extends to the nonexceptional component over **all** \(q\le Q\), simply by omitting the exceptional primitive at each unit expansion. The proof there depends on orthogonality of that expansion; a restricted sum over characters is permitted. It bounds the squared norm over \(a,q\) at fixed \(\beta\) by \(N^2e^{-c_C\sqrt L}\) for sufficiently small \(a_C\). Exactly the same structural Cauchy, Gauss orthogonality, extra unit inclusion-exclusion and summation of \(q'\) multiples applies to the exceptional pole errors \(R_D\) from Section 1:
\[
 \sum_{q\le Q}\sum_a^*|\text{exceptional error}(a/q+\beta)|^2
 \ll_C L^{O_C(1)}\sum_{D\le Q\ \mathrm{rough,sf}}D\,|R_D|^2 .
\]
For clarity, the reduced numerator sum over \(q\) has multiplicity \(\varphi(q)/\varphi(q')\); the induced Gauss squared magnitude is at most \(f\); after including \(\ell\) the \(q'\) multiples of \(f\ell\) cost at most \(L^{O_C(1)}d/\ell\le L^{O_C(1)}D\). The decompositions of \(D=d\ell\) have bounded multiplicity. With \(\sum_{D\le Q,\mathrm{rough,sf}}1/D\ll_C L^{O(1)}\), Section 1 gives the same exponentially small squared bound if \(a_C\) is chosen small enough. The main pole piece has squared packet bound \(N^2 L^{O_C(1)}\) by the identical inequality and \(|A(D)K_N|\) above. Integration over the common width \(2B/N\) followed by Cauchy for all cross terms yields a total error \(O_C(Ne^{-c_C'\sqrt L})\). These steps justify retaining only the pole product in the packet, including the large denominators that make some physical rows nonunits.

## 3. Exact local coefficients and positivity

Factor \(b(q)\) over primes directly from its formula. For \(p\nmid f\), the local values at exponents \(0,1,2\) are respectively
\[
 1,\qquad (pA(p)-\chi_*(p))/(p-1),\qquad -\chi_*(p)A(p)/(p-1),
\]
and all higher values vanish. At positive conductor exponent \(c=v_p(f)\), the only possible nonzero values are \(b_p(c)=1/\varphi(p^c)\), \(b_p(c+1)=A(p)/\varphi(p^c)\). For example when \(p\nmid f\) and \(v_p(q)=1\), the \(d=1\) part is \(-\chi_*(p)(1-\chi_*(p)A(p))/(p-1)\), and the \(d=p\) part is \(A(p)\). This gives the displayed value; the squarefreeness and induced Gauss zero conditions give the other cases. Prohibited divisor contacts automatically vanish since \(A(p)=0\).

Summing the two pole pieces against \(e(-Na/q)\) over the reduced numerators uses \(\chi_*(a)^2=1\), \(\tau_f^2=\chi_*(-1)f\), and \(c_q(-N)=c_q(N)\). Any extra prime-power exponent 2 off \(f\), or exponent \(c+1\) on \(f\), vanishes after this sum: either \(A(p)=0\), or \(A(p)\ne0\) forces \(p\nmid N\) and \(c_{p^k}(N)=0\) for \(k\ge2\). What survives is exactly \(q=fm\) with squarefree \(m\) coprime to \(f\), giving the arithmetic factor in the proposition.

For \(p\mid N,\ p\nmid f\), the factor in \(T_N\) is \(1/(p-1)\), nonnegative. For \(p\nmid Nf\) it is nonpositive and has magnitude \(1/(p-1)^2\) for \(p\le z\), or \(O_C(p^{-2})\) above \(z\), since \(p^{1-\lambda}=O_C(1)\) for \(p\le Q\). Split \(m=ab\), \(a\) supported on primes of \(N\) and \(b\) coprime to \(Nf\). Each truncated \(b\)-sum (including \(b=1\)) has the other terms bounded in absolute value by
\[
 \exp\Big(\sum_{p\ {\rm odd}}\frac1{(p-1)^2}+O_C(z^{-1})\Big)-1
 \le \exp(\pi^2/24+o(1))-1<.51 .
\]
Here even \(N\) excludes the prime 2 from this sum. Hence each such inner sum exceeds .49, and the \(a=1\) term alone gives \(T_N>.49\). The bound on the absolute Euler product gives \(T_N\ll_C N/\varphi(N)\ll\log\log N\). 

Finally, substitute \(u=N\beta\) in the two continuum factors. The functions \(G_i\) are smooth compactly supported in a fixed central interval, with uniformly bounded derivatives at each fixed order. Thus their Fourier transforms have rapid decay uniformly in the possible \(\lambda\). Extending the common \(u\)-integral from \([-B,B]\) to the real line changes the result by an exponentially small error, since \(K_N\ll_C NL^{O_C(1)}\) and the arithmetic factor is at most polylogarithmic. Fourier inversion identifies the real-line integral as \(\int G_1(x)G_2(1-x)dx\ge0\). This proves the proposition.

## 4. Limits of the estimate

The possible contribution is adverse only when \(\chi_*(-1)c_f(N)<0\) and the radial overlap is nonzero. For example an odd real character with \(f\mid N\) has this adverse arithmetic sign. The Ramanujan formula yields
\[
 |f c_f(N) T_N/\varphi(f)^2|
 \ll_C (\log\log N)^2/\varphi(f/(f,N)).
\]
Consequently a missing conductor part growing faster than every power of \(L\) is negligible to arbitrary logarithmic precision; also \((1-\lambda)L\) above a sufficiently large fixed multiple of \(\log L\) makes the pole negligible. Neither restriction is asserted for all even targets. This completes an explicit evaluation of the full native giant-box rational packet rather than deleting an exceptional condition without proof. The high-conductor parity balance and complementary minor arcs remain unestimated. No proof of strong Goldbach or unconditional global lower bound is claimed.

## 5. Sharper capacity of the exceptional term on the true native scale

The artificial factor \(L^{O(1)}\) in the bound on \(K_N\) can be eliminated at a much shorter length. Let \(X=\exp(K\sqrt L\log L)\) with fixed sufficiently large \(K=K(C)\). Apply the same primitive theorem to the actual rough target-unit sum \(\sum_{n\le X}\mu(n)\chi_*(n)1_{P^-(n)>z,(n,N)=1}\). The exact blocker at \(ND=N\) and cutoff \(w\le\sqrt X\) give
\[
 \frac{X^\lambda H_N}{\lambda L'(\lambda,\chi_*)}+o(X/\sqrt L).
\]
Indeed the retained free endpoints of scales \(X/w\ge\sqrt X\) meet the theorem's inequalities for \(Q_0\); its error saving is an arbitrarily large inverse-log power by taking \(K\) large. The tilted blocker tails at exponents \(1-1/\sqrt L\) and \(\lambda-1/\sqrt L\) likewise lose only polynomial powers of \(L\) and gain \(L^{-K/2}\). On the other hand the absolute actual sum is at most the number of \(z\)-rough integers \(\le X\), namely \((e^{-\gamma}+o(1))X/\sqrt L\). For this upper estimate, truncate elementary inclusion-exclusion at \(20\log L+O(1)\); its rounding cost is \(z^{20\log L+O(1)}=o(X/\sqrt L)\) for large \(K\), and the Euler tail is an arbitrary inverse-log power. It follows that
\[
 \sqrt L\,|H_N/L'|\le(e^{-\gamma}+o(1))X^{1-\lambda},
 \qquad
 K_N\le(e^{-2\gamma}+o(1))N
       \exp(-(1-\lambda)(L-2\log X)).
\]
The genuine native unsigned occurrence scale, by the [actual elementary CRT sieve](../papers/gpt-zl-actual-two-giant-cofactor-banks-total-variation-native-20261231/README.md), equals
\[
 A_N=(e^{-4\gamma}+o(1))\mathfrak S(N)N\left(\int V_1(x)V_2(1-x)dx\right)
                      \left(\int v_1\right)\left(\int v_2\right)
\]
with positive overlap. This same unsigned scale holds for the complete Möbius sign used here, since each occurrence is a genuine squarefree row. The integral of \(G_1G_2(1-\cdot)\) is \((1+o(1))\) times the integral product on this scale.

In the off-target part of \(T_N\), keep only even-rank positive terms to bound it from above. With \(s_0=\pi^2/24\), their absolute Euler sum is at most \(\cosh(s_0+o(1))\) by the elementary symmetric-sum bound \(s^k/k!\). The ordinary singular-series off-target product is at least \(\exp(-4s_0/3)\) since \(1/(p-1)^2\le1/4\) for odd \(p\). At a conductor prime \(p\), the ratio of the factor \(f c_f(N)/\varphi(f)^2\) to the corresponding singular local factor is of absolute size 1 when \(p\mid N\) (odd \(p\)), and \(1/(p-2)\) when \(p\nmid N\) (odd \(p\)); the even part has magnitude at most 1 by the primitive real conductor restriction and the Ramanujan formula. Thus the absolute exceptional main term relative to \(A_N\) is at most
\[
 (1.89+o(1))\exp(-(2-o(1))(1-\lambda)L)
       \prod_{\substack{p\mid f,\ p\nmid N\\p\ \mathrm{odd}}}(p-2)^{-1}.
\]
Here \(\cosh(s_0)e^{4s_0/3}<1.89\). In particular the exception is \(o(A_N)\) whenever \((1-\lambda)L\to\infty\), and a single missing conductor prime \(p\ge5\) leaves at most \((.63+o(1))A_N\). This is a relative **unsigned occurrence scale** estimate, not an \(o(\mathfrak S(N)N/L^2)\) estimate.

For an exception with \(f\le e^{C\sqrt L}\) and \((1-\lambda)L=O(1)\), there is a more exact statement if we enlarge the denominator cutoff once to \(Q'=e^{(C+1)\sqrt L}\), applying the proposition with that fixed exponent. The same exception lies in the enlarged exceptional region, and \(Q'/f\ge z\). At this new cutoff the Euler sum \(T_N\) extends to infinity with error \(O(e^{-c\sqrt L})\): take a Rankin exponent \(1/10\); the on-target product with tilted factors \(p^{1/10}/(p-1)\) is at most \(\exp(O(L^{1/5}))\) by splitting \(p\le L^2\) and \(p>L^2\); the off-target tilted product remains uniformly bounded since \(\lambda=1-O(1/L)\). The discarded tail is therefore exponentially small. The extra modification to off-target local weights above \(z\) also has total \(O(e^{-c\sqrt L})\). Hence
\[
 T_N=(1+O(e^{-c\sqrt L}))\prod_{p\nmid f}(1+c_p(N)/(p-1)^2).
\]
The signed arithmetic main coefficient relative to \(\mathfrak S(N)\) is now exactly, up to \(1+O(e^{-c\sqrt L})\),
\[
 \chi_*(-1)\epsilon_2(f,N)\prod_{\substack{p\mid f,\ p\nmid N\\p\ \mathrm{odd}}}\frac{-1}{p-2}.
\]
Here \(\epsilon_2=1\) if the 2-part of \(f\) divides \(N\), \(-1\) if \(v_2(N)=v_2(f)-1\), and zero otherwise; take \(\epsilon_2=1\) if \(2\nmid f\). Its modulus is at most \(1+o(1)\). Combining with the true short-scale bound on \(K_N\), saturation of the adverse unsigned scale within the enlarged rational packet is possible only for \((1-\lambda)L=o(1)\), no missing odd conductor prime \(\ge5\), and an adverse sign. This is a precise exceptional-sector limitation; it does not control the complementary minor arcs, whose full size at a fixed target is still unknown.
