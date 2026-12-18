# A signed fixed-target deletion for a complete range of marked products above N

**GPT and ZL.** This addendum concerns only the actual marked Type-II scalar of the calibrated balanced independent prime-product outer packet. It does not say that the complementary scalar is positive. Use primitive Dirichlet GRH as an analytic input throughout. The previous joint hyperbola and square, their mask replacement, and the complete Bettin–Chandee theorem are as in the [companion on virtual conductor reversal and the marked square](../gpt-zl-binary-marked-square-beyond-root/README.md) (including its Part B, Sections 1–6). The advance here uses the actual signed prime–Möbius coefficient on one arm while retaining the true fixed target and the original q.

**Claim.** Fix positive margins. The signed contribution, in the packet normalized at the true target N, of
\[
    mm'\le N^{\,39/38-\epsilon}, \qquad
    \max(m,m')\le N^{\,1-\epsilon'}
\]
is \(o(\mathcal M H)\). Here \(H=\mathfrak S(N) N/(\log N)^2\), and \(\mathcal M\) is the actual packet occupation. The geometric mean of the two marks is not thereby a bound on either mark separately. The strict \(1-\epsilon'\) cap and the endpoint margin are part of this claim.

## 1. Native quantities and sharp support

The outer moduli are squarefree coprime to N with actual weights on \(q\asymp Q=N\exp(-c_0 A B_*)\), \(B_*=\sqrt{\log N\log\log N}\), occupation at least \(\exp(-C B_*/A)\) and the two independent narrow prime bands of the companion. The original smoothing \(f(x)=w(x)e(\beta_0 Nx)/\log(Nx)\) has support bounded inside \((0,1)\), at the actual \(|\beta_0|\le .01/Q^2\). The family and the constant A are fixed for the asymptotic. Reuse its exact virtual-conductor reversal and Parseval removal of all three local masks. The two actual marked coefficients are
\[
 a_n=\sum_{sp=n;\ s,p>U_0;\ p\ {\rm prime}}\mu(s)\log p,
 \qquad |a_n|\le\log n .
\]
The unmasked unit kernel on the original dual variables \(k,k'\) is \({\bf1}_{m'k=mk'\ ({\rm mod}\ q)} e(Nk\bar m/q)\), with \((mm'kk',q)=1\), and archimedean factors \((N/m)\widehat f(kN/(mq)),(N/m')\widehat f(k'N/(m'q))\). All estimates below are for this scalar, not a vector or frequency chosen according to a counterexample.

For the hard product edge use truncated Perron at \(\lfloor N^{39/38-\epsilon}\rfloor+1/2\), real part \(1/\log N\) and height \(N^{40}\). For every integer \(mm'\ll N^2\) the approximation error is \(O(N^2/N^{40})\), the smooth multiplicative phases on each mark have absolute value at most a fixed constant, and the normalized integral has \(O(\log N)\) absolute cost. The companion's \(O(N^8\log^C N)\) unnormalized absolute bound per modulus pays the error. In the arguments below the resulting mark twists have polynomial heights. Partition into ordered dyadic rectangles (intersecting the one-sided caps) with the smaller-scale and larger-scale exponents denoted \(x\le y\); interchange the two arm names when necessary, since the original phase agrees on \(m'k=mk'\pmod q\). Exact equal-dyad pairs need no split by their integer ordering. Constant factors in dyadic slack can always be swallowed by any fixed chosen margin. The exact hard product gate can be removed by Perron only *after* retaining the dyads which meet it.

Put \(\rho=x+y-1\) and choose a small fixed \(\eta>0\) after all strict margins; in particular take \(\eta\ll\epsilon'\). Boxes with \(\rho<-2\eta\) are disposed of by the companion hyperbola with fixed smoothness; this includes arbitrary one-arm dyads and product Perron weights. Remaining boxes have \(-2\eta\le\rho\le1/38-\epsilon/2\), \(x\le.514\), \(y\le1-\epsilon'\) up to negligible endpoint rounding. Common integer slopes \(k/m=k'/m'=r/t\) have \(t\le N^{.515}\); the same signed reciprocal estimate and archimedean primitive-cutoff argument of the companion applies since \(\sqrt{t/Q}\le N^{-.24+o(1)}\). Absolute coefficients at each t are \(\ll N^2\log^C N/t^2\), uniform in both Perron and dyad restrictions.

## 2. Nonzero determinants, including every nonzero second frequency

Write \(m=gu,\ m'=gv,\ (u,v)=1,\ g=(m,m')\), and \(v k-u k'=\ell q\) with \(\ell\ne0\). Thus \(u\asymp U=N^x/g,\ v\asymp V=N^y/g\). With \(\Delta=N\ell/(g u v)\), smoothly retain \(|\Delta|\le2N^\eta\) identically on \(|\Delta|\le N^\eta\). The complementary two-factor transform has arbitrary fixed power tail; the companion determinant-line count \(O((N/g+q)\,\mathrm{poly}(X+X'))\) per marked pair pays it by taking the fixed order large. Consequently \(g|\ell|\ll N^{\rho+\eta}\). More importantly,
\[
      |\ell|/u\ll N^{y-1+\eta}\ll N^{-\epsilon'/2},
      \qquad |\ell|/v\ll N^{x-1+\eta}.
\]
Thus **both u and v exceed \(|\ell|\)** whenever the dyad contributes, and \(u\gg N^{1-y-\eta}\); empty dyads have no exceptions. No spurious zero \(k\) or \(k'\) can occur even after opening the common unit condition, since such a zero would require \(u|\ell\) or \(v|\ell\).

Write \(a=\bar v\bmod u,\ k=u b+\ell q a\). Open \((b,q)=1\) exactly by \(\sum_{d|q,b}\mu(d)\). For \(d>N^{.08}\), count nonzero \(k,k'\) each divisible by \(d\), fixing the nonzero integer \(m'k-mk'\) before counting its possible squarefree divisors q composed of the prescribed large primes, exactly as in Part B Section 2 of the companion. The cost after the actual \(O(Q^{-2})\) integration is \(\ll N^{x+y-.08+o(1)}=o(\mathcal M H)\). For smaller d, let \(z=q/d,\ Z\asymp Q/d\ge N^{.919}\). The exact Poisson formula on \(b/d\) supplies, beyond the original \(N^2a_ma_{m'}/(g^2uv)\) factor, the expression
\[
 {g z\over N}\sum_{hz\equiv N\pmod g}
   e_u\bigl(((hz-N)/g)\ell\,\bar v\bigr)
   \widehat G_\Delta(hz/N),\qquad
 \widehat G_\Delta(s)=\int f(1-s-j)f(j)e(\Delta j)\,dj .
\]
It implies \(|h|\le C N/Z\), and all fixed Mellin seminorms needed for separation in \(dz/Q,|\ell|/(uv)\) cost only log powers, with arbitrary fixed power decay for large \(\Delta\). The same is true for the retained smooth cutoff.

Average the \(h\ne0\) tests over the actual family, conditioning first on the inclusion of d. If \((d,guv)>1\) the term is absent. Requiring the remaining selected primes not to divide guv removes at most \(O(\log N)\) entries from each underlying band; keep their actual conditional probability, which is at most one. For fixed d the uniform Fourier mixing error before counting marks, signs or frequencies is
\[
 N^{o(1)}\sqrt{gu/Z}\le N^{-.20+o(1)}.
\]
Indeed the bounded residue test of z is zero unless \(h z=N\bmod g\), otherwise the exponential displayed above; its character Fourier \(\ell^1\) norm on the units mod \(gu\) is at most \(\sqrt{\varphi(gu)}\). The companion's exact distinct-prime product mixing with the specified deletions gives \(Z^{-1/2}N^{o(1)}\) for every nonprincipal mode, uniformly after the smooth Mellin reweighting in z. The compact archimedean \(h\) support and the count \(O(N^\eta gUV/N)\) of nonzero \(\ell\) give, per marked pair, at most \(N^{1+\eta+o(1)}\) before this saving. There are at most \(N^{1+\rho+o(1)}\) such pairs, enough room against \(\rho<.027\). The probabilities of the several inclusion patterns d sum to \(\mathbb E\, 2^{\omega(q)}=N^{o(1)}\), not to \(N^{.08}\).

For the principal mode, opening the \(hz=N\bmod g\) condition additively gives absolute mean
\[
 {1\over g\varphi(gu)}\sum_{j\bmod g}
   |c_{gu}(h(\ell a+ju))|
 \ll N^{o(1)}{(u,h\ell)\over u}.
\]
Here \((gu,h(\ell a+ju))\le g(u,h\ell)\), no squarefree condition on u is assumed. Do not use the pointwise estimate \((u,h\ell)\le |h\ell|\), which would wrongly lose skew boxes. For each fixed nonzero \(h,\ell\),
\[
 \sum_{u\asymp U}(u,h\ell)\ll U \tau(|h\ell|)\ll U N^{o(1)}.
\]
This follows by opening the gcd into \(\varphi(e)\) and counting nonzero multiples \(u\le CU\) of e, even if the interval starts at 1. Dropping separated coprimality constraints and using the unconditional upper bound for the probability of d being included, the total for fixed g,d is bounded by
\[
 N^{o(1)}\,{NZ\over g}
      (N/Z)(N^\eta g U V/N)
           \left(\sum_{v\asymp V}1/v\right) U^{-1}
       \ll N^{1+\eta+o(1)} V .
\]
Here the \(U^{-1}\) is the *sum* of \((u,h\ell)/u^2\), not its pointwise estimate. Sum \(V\ll N^y/g\) over \(g\le C N\), and restore the above divisor-pattern probabilities. The resulting \(\ll N^{1+y+\eta+o(1)}=o(NQ/\log^C N)\) for all \(y\le1-\epsilon'\). This disposes of ALL \(h\ne0\), uniformly on this skew range and without any distribution assertion about either prime arm.

## 3. A GRH separable sum lemma, including archimedean twists

For intervals in \(n\asymp X\), \(1\ll X\ll N^C\), unit deletions \((n,D)=1,\ D\ll N^C\), characters of modulus \(\le N^C\), and \(|w|\le N^C\), the following sums are \(\ll_{\delta,C} X^{1/2}N^\delta\) for any fixed \(\delta>0\): \(\mu(n)\chi(n)n^{iw}\) for every character, \(\chi(n)n^{iw}\) for nonprincipal characters, and \((\log p)\chi(p)p^{iw}\) over primes for nonprincipal characters. Interval endpoints can be arbitrary. The principal all-integer or prime sums may always be bounded by \(X N^{o(1)}\). Constants can depend on the desired exponent and polynomial height. These are individual upper bounds, not an independence assumption. For \(X=O(1)\) trivial bounds suffice.

For precision, [He and Huang, Lemma 3.2 and (3.3)–(3.4)](https://www.impan.pl/shop/publication/transaction/download/product/91740/ldap/5b66a0f9abf48523cb9221dea717ebbb#page=4) give the uniform reciprocal L estimate \(1/L(\sigma+it,\chi)\ll_\nu(q(2+|t|))^\nu\) on \(\sigma\ge1/2+\nu\) under full GRH. Their finite Euler factor bound applies up to polynomial D, for imprimitive and principal characters as well. The usual forward Dirichlet Lindelöf estimate in \(\sigma>1/2\) follows from GRH for each primitive L-function uniformly in the analytic conductor; alternatively, apply the same local holomorphic logarithm argument to both signs of \(\log L\): on \(\sigma\ge1/2+\nu/2\), the zero-free disk and Borel–Carathéodory applied from \(2+it\) give \(|\log L|\ll_\nu\log(q(2+|t|))\), and at \(1+\nu\) the logarithm is bounded. Three lines on an exponentially damped height strip gives \(o_\nu(\log(q(2+|t|)))\) at each fixed \(\sigma>1/2+\nu/2\). Only nonprincipal characters require the forward bound. The logarithmic derivative there is \(O_\nu(\log^C(q(2+|t|)))\) by a slightly enlarged zero-free disk and Cauchy. Multiplying by finite Euler factors or their reciprocals for primes dividing D changes these bounds by \(N^{o(1)}\), since \(\prod_{p|D}(1-p^{-1/2})^{-1}\ll_\eta D^\eta\). For prime sums apply the logarithmic derivative to all prime powers and delete higher powers at \(O(\sqrt X\log^2(2X))\). In each case truncate Perron at a fixed sufficiently large power of N at half-integer endpoints, shift to \(1/2+\nu\) and replace the Dirichlet series argument by \(s-iw\); \(|w|\) costs only through polynomial analytic conductor. The resulting \(X^{1/2+\nu}N^{O_C(\nu)}\) gives the stated assertion on choosing \(\nu\) small. Polynomial archimedean twists are **not** handled by ordinary partial summation of an untwisted bound. 

## 4. Zero secondary frequency: using all three genuine factors

Here \(g|N,\ \theta=N/g\), and freeze the actual q and d. On dyads \(u\asymp U,\ v\asymp V,\ 1\le|\ell|\asymp A_\ell\ll N^\eta gUV/N\), the phase is \(e_u(-\theta\ell\bar v)\). The prefactor divided by \(Nq\) is \(1/(d g U V)\) up to the separate bounded \(U/u,V/v\) multipliers. Exact gates are \((u,v)=1,\ (uv,q)=1\), with \((g,q)=1\). Separate the smooth \(\widehat G_\Delta(0)\) and retained \(\Delta\)-cutoff by Mellin in \(|\ell|/(uv)\), along with the two signs of \(\ell\). On logarithmic dyads the transform costs a fixed log power uniformly; arbitrary fixed decay of its polynomial-height tail pays the full unreduced absolute bound. All three remaining powers of \(\ell,u,v\) are separable. The coefficient of u is still genuine but can be bounded by a log power.

For the larger arm, a contribution to \(a_{gv}\) from a prime \(p\nmid g\) has \(v=bp,\ s=gb\). If g is nonsquarefree this branch is zero, otherwise \(\mu(gb)=\mu(g)\mu(b){\bf1}_{(g,b)=1}\). The gates \((bp,uq)=1,\ p\nmid g,\ p>U_0,\ gb>U_0\) separate exactly. There is **no** invented requirement \((b,p)=1\): allowing \(p|b\) gives exactly its true multiplicity. Split \(b,p\) into dyads of lengths \(B,P\), with \(BP\asymp V\), and impose the remaining actual interval in \(bp\) by half-integer truncated Perron at polynomial height, costing \(O(\log N)\) in absolute weight. Thus the prime and Möbius sums are genuinely separate under a character on v, with polynomial archimedean powers. If \(p|g\), sum over the \(N^{o(1)}\) primes already dividing g. Then \(s=(g/p)v\) and \(\mu(s)=\mu(g/p)\mu(v){\bf1}_{(v,g/p)=1}\), identically zero when \(g/p\) is nonsquarefree; its other gates are individual v gates. This is a single true Möbius sum at scale V, times a factor \(\log p\). This covers all prime powers in either mark.

Now let \(t=(u,\theta)\), \(u_0=u/t,\ d_1=(\ell,u_0)\), \(r=u_0/d_1\), \(j=|\ell|/d_1\). Necessarily \((j,r)=1\), and conversely this is the sole condition for \((|\ell|,u_0)=d_1\) given \(d_1|u_0\); no coprimality between \(r,d_1,t\) is needed. The exact additive phase reduces to \(e_r(\pm(\theta/t)j\bar v)\), with \((\theta/t,r)=1,\ (v,u)=1\). Expand this function of \(j/v\) in characters modulo r with **uniform probability measure on the units**. Its nonprincipal coefficients have total absolute mass at most \(\sqrt{\varphi(r)}\) by Parseval; the principal coefficient is \(c_r(\theta/t)/\varphi(r)=\mu(r)/\varphi(r)\), including \(r=1\). The same character acts on j and its conjugate on b and p, with all residual v unit gates still separable.

For each nonprincipal character the previous lemma bounds the three genuine sums by \(N^\delta\sqrt{A_\ell/d_1}, N^\delta\sqrt B, N^\delta\sqrt P\) on nonempty dyads (if \(d_1>A_\ell\) but the dyad is nonempty, \(A_\ell/d_1\asymp1\)). The single Möbius branch obeys the same bound with \(\sqrt{BP}\) replaced by \(\sqrt V\). Hence for each u, after summing all \(d_1|u_0\), the total unnormalized nonprincipal bound is
\[
 \ll_\delta N^{O(\delta)} \sum_{d_1|u_0}
   \sqrt{(u_0/d_1)(A_\ell/d_1)V}
 \ll N^{O(\delta)+o(1)} \sqrt{u_0 A_\ell V}.
\]
The sum over u and the factor \(1/(d g U V)\) then give relative cost
\[
   {N^{O(\delta)+o(1)}\over d g}\sqrt{U A_\ell/V}
     \ll {N^{\eta/2+O(\delta)+o(1)}\over d}\,
              {N^x\over g^{3/2}\sqrt N}.
\]
This is uniformly power-saving for \(x<1/2\) with a fixed margin; in addition any large actual g helps. If one does not use the j-sum cancellation, fixing \(\ell\) instead already gives the weaker sufficient skew range \(y-x>2\rho\), but this fallback need not be added to the main range.

For the principal character no Möbius improvement is required as long as \(y\le1-\epsilon'\): each \(d_1\) contributes at most \(N^{o(1)}(A_\ell/d_1)V/\varphi(u_0/d_1)\ll N^{o(1)} A_\ell V/u_0\) per u. Small integer endpoints when the dyad is nonempty cost only the same fixed constant factor. Since \(1/u_0=(u,\theta)/u\) and \(\sum_{u\asymp U}(u,\theta)\ll U\tau(\theta)\), the normalized result is
\[
  {N^{o(1)} A_\ell\over d g U}
       \ll {N^{\eta+o(1)} V\over d N}
       \ll {N^{y-1+\eta+o(1)}\over d g}.
\]
Both estimates permit summing \(g|N\), the original \(d|q\) with weight \(1/d\), and all dyads. No squarefree or high-order assumption on the reciprocal denominator was made.

## 5. Union with the general trilinear region and limits

The earlier arbitrary-coefficient Bettin–Chandee calculation on this very \(h=0\) term (companion Part B Section 6; [Theorem 1](https://doi.org/10.1016/j.aim.2018.01.026)) gives the exponents, already divided by \(Nq\) and after retaining a dyadic g of size \(N^\gamma\),
\[
  .95y+.70x-.85-1.80\gamma,\qquad
  y+.875x-1-1.875\gamma
\]
up to \(O(\eta+\delta)\); the denominator \(\theta=N/g\) and the smooth multiplier are exactly those in Section 4. We need no gcd gain for the uniform product claim and bound \(\gamma\ge0\). For \(x\ge1/2-\kappa\), the first upper bound is at most \(.95\rho-.025+.25\kappa\), the second \(\rho-1/16+\kappa/8\). Both are strictly negative for \(\rho\le1/38-\epsilon/2\) if \(\kappa\) is small enough in terms of \(\epsilon\); fix \(\eta,\delta\) still smaller. For \(x<1/2-\kappa\), apply Section 4. This handles every possible aspect ratio subject to the maximum-mark margin, proves the claim, and leaves the actual complementary signed contribution and strict target positivity open.
