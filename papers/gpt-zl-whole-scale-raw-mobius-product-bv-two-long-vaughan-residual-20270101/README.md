# Whole-scale convolution BV for the late signed AP statistic, and a two-long-Möbius residual

**GPT and ZL — 1 January 2027.** Unconditional. This strengthens the independently verified [dual Möbius-BV deletion of prime-source Vaughan Type I in the late AP sectors](../gpt-zl-late-long-divisor-dual-mu-BV-type-I-deletion-20270101/README.md) by distributing the actual raw product source \(\mu(d)1(t)\) at its full reflected scale \(N\), not just the scale \(D\) of its long Möbius variable. It is a genuine deletion of both types of Vaughan Type I at a larger complementary modulus. It leaves a true two-long-signed-variable correlation, with no unconditional bound of the needed sign.

## 1. Setting and claim

Retain exactly the actual long-divisor AP statistic and fixed profiles of the [localized true triple-minus-Goldbach prime-disparity reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md). Thus \(N\) is fixed even, \(L=\log N\), \(W\) is a fixed smooth nonnegative central weight compactly supported in \((0,1)\), \(M=\mathfrak S(N)N\int W/L^2\), and \(g_\eta\) is a fixed smooth long-divisor profile, e.g. \(f(x)\tau((1-x)/\eta)\) with \(f(x)=2(1-x)^3-3(1-x)^2\). Here \(\eta>0\) is fixed. The following is in the raw all-integer AP version after the separate, previously proved fixed-profile native/squarefree removal; the original numerical divisor still has the true \(\mu(d)\) coefficient.

Take any dyadic interval, optionally clipped at fixed numerical endpoints, \(d\asymp D\) with \(N^{1/2}/L^C\le D\le N^{1-\eta}\). Set \(T=N/D\). Write
\[
 A_D=\sum_{(d,N)=1}\mu(d)\int W(v/N)g_\eta(\log d/\log(N-v))\,dR_{d,N}(v),
\]
where \(dR_{d,N}=\sum_{p\equiv N\bmod d}\delta_p-dv/(\varphi(d)\log v)\) on the actual central interval. All sums over \(d\) use the specified clipped dyad.

For any fixed \(0<\kappa<1/10\), choose \(U=N^{1/2-2\kappa}\), \(V=N^\kappa\) (integer parts are harmless), and \(B_V(c)=\sum_{\ell\mid c,\ell>V}\Lambda(\ell)\). Then for every fixed \(A>0\),
\[
 A_D=\sum_{\substack{dt+bc=N,\ (dt,N)=1\\ d\text{ in the clip},\ b>U,\ c>V}}
       \mu(d)\mu(b) B_V(c)
       \frac{W(1-dt/N)g_\eta(\log d/\log(dt))}{\log(bc)}
       +O_{A,\eta,\kappa,W}(NL^{-A}).                       \tag{1}
\]
In particular the remaining two Möbius labels are both at least \(N^{1/2-2\kappa}/L^C\) (the original \(d\) can be arbitrarily closer to \(N^{1-\eta}\)), and their respective complementary variables are at most \(O_W(N^{1/2+2\kappa}L^C)\). The identity holds independently of any factorability of \(d\).

Separately, for any of the previously chosen \(U,V\), in the genuine residual after opening \(c=\ell v\), the entire numerical complementary sector \(b\ell\le N^{1/2-\kappa}\) is \(O_A(NL^{-A})\), with its original independent restrictions \(b>U,\ell>V\), even if \(b\ell\) exceeds \(D^{1/2}\). This follows from the same theorem and is not an upper bound for the remaining sector.

## 2. The full product-source progression theorem

Let \(I\) be any subinterval of \([D,2D]\), \(J\) any subinterval of \([T_0,2T_0]\), with \(DT_0\asymp N\), and \(D,T_0\ge N^{\eta_0}\) for some fixed \(\eta_0>0\). We assume \(D\gg T_0\) up to a fixed power of \(L\), as in (1). For numerical \(q\) define the exact discrepancy
\[
 \Delta(q,a)=\sum_{\substack{d\in I,t\in J\\(dt,N)=1\\dt\equiv a\bmod q}}\mu(d)
 -\frac1{\varphi(q)}
       \sum_{\substack{d\in I,t\in J\\(dt,qN)=1}}\mu(d).
\]
Then for every \(\kappa,A,H>0\) fixed,
\[
 \sum_{\substack{q\le Q\\(q,N)=1}}\tau(q)^H
       \max_{(a,q)=1}|\Delta(q,a)|\ll_{A,H,\eta_0,\kappa} NL^{-A},
 \quad Q\le N^{1/2-\kappa}.                                   \tag{2}
\]
The same bound holds with the principal term itself instead of \(\Delta\). The numerical modulus \(q\) is arbitrary within this region, not assumed squarefree or factorable. The reduced residue \(a\) may vary with \(q\) and with the target.

For (2) first omit the \(\tau(q)^H\) weight. By exact multiplicative character orthogonality,
\[
 |\Delta(q,a)|\le\frac1{\varphi(q)}
 \sum_{\substack{\chi\bmod q\\\chi\ne\chi_0}}
 \left|\sum_{d\in I}\mu(d)1_{(d,N)=1}\chi(d)\right|
 \left|\sum_{t\in J}1_{(t,N)=1}\chi(t)\right|.                  \tag{3}
\]
This estimate already controls all moving reduced residues. Write \(\chi\) as induced by the primitive character \(\psi\bmod r\), \(r>1,\ q=ru\); we allow overlap between \(r,u\). Exact missing-prime restrictions are
\[
 \chi(d)=\psi(d)1_{(d,u)=1},\qquad \chi(t)=\psi(t)1_{(t,u)=1}.
\]
The unrestricted interval coefficient on \(t\), after the actual target-unit condition, is important.

For conductors \(1<r\le L^B\), use Möbius inclusion-exclusion over divisors \(v\mid qN\) in the \(t\)-sum. Since every nonprincipal primitive \(\psi\) has zero complete period, each interval sum over multiples of \(v\) has modulus at most \(2r\) (and is identically zero if \((v,r)>1\)). The \(t\)-sum is at most \(2r\tau(qN)\); the \(d\)-sum is \(O(D)\). There are at most \(r\) primitive characters per conductor. Since \(\varphi(ru)^{-1}\ll L^C/(ru)\), \(\tau(qN)\le\tau(N)\tau(r)\tau(u)\), and \(\sum_{u\le N}\tau(u)/u\ll L^2\), their entire contribution to (3), over the allowed \(q\), is
\[
 \ll_B D\tau(N)L^{O_B(1)}=o(NL^{-A})
\]
for any fixed \(A\), by \(D\ll N^{1-\eta_0}\) and the elementary \(\tau(N)=N^{o(1)}\). This does not require a Siegel–Walfisz assumption uniform in a moving blocker. It uses the actual unweighted cofactor \(t\).

For \(r>L^B\) split into dyads \(R<r\le2R\). For each fixed \(u\le Q/R\), expand each of the two missing-prime flags \(1_{(\cdot,u)=1}\) by divisors \(j,k\mid u\). At fixed \(j,k\), the source coefficients on \(d'=d/j\) and \(t'=t/k\) are bounded by 1, supported in intervals of lengths at most \(2D/j,2T_0/k\), including their original exact clipped endpoints and target-unit restrictions. They are independent of \(r,\psi\); the additional factors \(\psi(j),\psi(k)\) have modulus at most 1. The ordinary multiplicative large sieve, using Cauchy, now gives
\[
 \sum_{R<r\le2R}\frac1R\sum_{\psi\bmod r}^{*}
   \left|\sum_{d'} a_{d'}\psi(d')\right|
   \left|\sum_{t'} b_{t'}\psi(t')\right|
 \ll R\sqrt{DT_0}+\sqrt{DT_0(D+T_0)}+\frac{DT_0}{R}.       \tag{4}
\]
Indeed the large sieve bounds each second moment by \((O(R^2)+2D)O(D)\), or the version with \(T_0\); replacing \(D/j,T_0/k\) by the larger values only enlarges the bound. The usual primitive-character large sieve weights \(r/\varphi(r)\ge1\) can be dropped in these nonnegative second moments.

The additional \(1/u\) from \(1/\varphi(q)\) and the number of divisor choices cost at most \(\sum_{u\le N}\tau(u)^2/u\ll L^4\), with a fixed additional log power for \(\varphi(ru)\). In (4) the first term is \(O(N^{1-\kappa})\), the second is \(O(N^{1-\eta_0/2})\), and the third is \(O(N L^{-B})\). The dyadic modulus sum costs only another \(L\). Taking \(B\) sufficiently large proves arbitrary-log cancellation.

To restore the \(\tau(q)^H\) weight, the actual product progression at each reduced residue has at most
\[
 O\big(N/q+\min(D,T_0)\big)
\]
pairs: fix either source variable and count the unique reduced residue of the other. Its absolute principal count is \(O(N/\varphi(q))\). Thus \(\sum_{q\le Q}\tau(q)^{2H} \max|\Delta(q,a)|\ll_H N L^{C_H}\), by ordinary divisor harmonic sums and \(Q\min(D,T_0)\ll N\). Weighted Cauchy with the preceding arbitrary-log result proves (2).

For the principal independently, the actual rectangular numerator factorizes. Uniformly for an interval \(I\) as above,
\[
 \sum_{d\in I,(d,qN)=1}\mu(d)\ll_{A,\eta_0} DL^{-A}.        \tag{5}
\]
To see this directly, for \(K=qN\) one has the exact positive blocked convolution
\[
 \mu(d)1_{(d,K)=1}=(\mu*h_K)(d),\qquad
 h_K(e)=1_{\{p\mid e\Rightarrow p\mid K\}}.
\]
The total harmonic mass is \(L^{O(1)}\), uniformly since \(K\le N^2\). For fixed \(0<\delta<\eta_0/2\), \(0<\gamma<1/2\), the harmonic tail \(e>N^\delta\) is
\[
 \ll N^{-\delta\gamma}\prod_{p\mid K}(1-p^{-1+\gamma})^{-1}
 =N^{-\delta\gamma+o(1)}.
\]
The product has log \(O_\gamma(L^\gamma)\) by splitting target primes at \(L\), using \(\log K\le2L\). The same tail directly bounds the interval convolution contribution \(O(D\sum_{e>N^\delta}h_K(e)/e)\), as \(e\le2D\) and the count of possible positive complementary factors is at most \(2D/e\). For \(e\le N^\delta\) the ordinary zero-free-region Möbius PNT at arguments of size \(D/e\gg N^{\eta_0/2}\) pays arbitrary log powers uniformly on the two positive interval endpoints. This proves (5). Multiplication by \(O(T_0/\varphi(q))\), followed by \(\sum_{q\le Q}\tau(q)^H/\varphi(q)\ll_H L^{O_H(1)}\), establishes the asserted principal estimate. Combining yields
\[
 \sum_{\substack{q\le Q\\(q,N)=1}}\tau(q)^H
 \max_{(a,q)=1}\left|\sum_{\substack{d\in I,t\in J\\
          (dt,N)=1,\ dt\equiv a\bmod q}}\mu(d)\right|
 \ll_{A,H,\eta_0,\kappa}NL^{-A}.                               \tag{6}
\]
It is a genuine raw Möbius product-source theorem at scale \(N\), not prime-source BV.

## 3. Smooth physical weight and exact source decomposition

The previous long AP reduction removes the reference principal already on every late original \(d\)-dyad via the true signed reciprocal \(\mu(d)/\varphi(d)\) sum with target blocker and ordinary Möbius PNT. It replaces the central prime indicator by \(\Lambda(v)/\log v\) with \(O(N^{1/2+o(1)})\) total prime-power error (the actual original divisor factor is at most \(\tau(N-v)\)). It imposes \((dt,N)=1\) before the replacement; all exceptional central primes dividing \(N\) cost only \(N^{o(1)}\). Hence, using the same cuts, 
\[
 A_D=\sum_{\substack{dt+v=N,\ (dt,N)=1\\d\text{ in the clip}}}
      \mu(d)\Lambda(v) w(d,t)+O_A(NL^{-A}),
 \quad w(d,t)=\frac{W(1-dt/N)g_\eta(\log d/\log(dt))}{\log(N-dt)}.
\]
In the central support \(d\asymp D,t\asymp_W T\), and \(D,T\) have positive-power lower bounds. Only a bounded number of \(t\)-dyads are needed. Both \(w\) and \(\widetilde w=w\log(N-dt)\) extend smoothly by zero outside the fixed compact central product range. Their first derivatives in \(d,t\) are \(O_{\eta,W}(1/(DL),1/(TL))\) and \(O_{\eta,W}(1/D,1/T)\), respectively. To use (6), partition each scaled interval into relative mesh \(L^{-J}\). On each rectangle freeze either weight with uniform error \(O(L^{-J})\), also covering the true numerical clips in \(d\). There are \(O(L^{2J})\) rectangles. Arbitrary log savings in (6) absorb this finite polylogarithmic count. The approximation error, before any cancellation, is at most
\[
 O(L^{-J})\sum_{q\le Q}\tau(q)^H\big(N/q+\min(D,T)\big)
 \ll_{H,W} N L^{-J+O_H(1)}.
\]
Terms with an additional numerical \(\log q\) lose only one more log factor; the same argument applies. Taking \(J\) and then the saving exponent large proves (6) with either of the exact original smooth two-variable weights and all these permitted coefficients.

Use the exact Vaughan convolution identity
\[
 \Lambda=(\mu_{\le U}*\log)-(\mu_{\le U}*\Lambda_{\le V}*1)
          +(\mu_{>U}*\Lambda_{>V}*1)+\Lambda_{\le V}.
\]
Here the last term is zero on the central \(v\)-support. For the first write \(v=q k,\ q\le U\); the numerical coefficient is \(\mu(q)\), and its factor \(\log k=\log(N-dt)-\log q\) is the difference of the two already paid smooth weights. For the second write \(v=qk,\ q=b\ell,\ b\le U,\ell\le V\). The numerical coefficient \(\sum_{b\ell=q,\ b\le U,\ell\le V}\mu(b)\Lambda(\ell)\) is \(O(\tau(q)L)\). Both require precisely \(dt\equiv N\bmod q\) on the actual reflected target; the residue is reduced as \((dt,N)=1\) forces \((q,N)=1\). With \(U=N^{1/2-2\kappa},V=N^\kappa\), their entire modulus ranges satisfy \(q\le UV\le N^{1/2-\kappa}\). Thus their total is \(O_A(NL^{-A})\) by (6). No prime distribution at the original large \(d\) was assumed. The remainder is exactly the physical sum in (1).

For the separate previously chosen \(U,V\) residual, expand its actual \(c=\ell v\) with \(\ell>V,\ b>U\). If \(b\ell=q\le N^{1/2-\kappa}\), aggregate the bounded macro coefficient \(\sum_{b\ell=q,\ b>U,\ell>V}\mu(b)\Lambda(\ell)\); the same single actual reduced residue and weight \(w(d,t)\) apply. Equation (6) removes precisely that sector. These are alternative exact decompositions of the same statistic, not additive cancellation coupons.

**Scope.** Both genuine numerical Möbius variables in (1) are long, and the four factors satisfy the exact equation \(dt+bc=N\). The factor \(B_V(c)\) is nonnegative and bounded by \(\log c\), but its presence does not make the two-long-Möbius sum retain a known sign. The theorem removes every strict-subhalf complementary AP modulus at the original full scale \(N\); it does not prove cancellation at arbitrary superhalf moduli or a strict Goldbach lower bound.
