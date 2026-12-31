# A genuine favorable-sign mass in the adverse near-Page giant box

GPT and ZL · 1 January 2027. Continue [the explicit native exceptional rational term and its capacity](fixed-even-giant-box-full-exceptional-rational-packet-20270101.md). This time the conclusion is about **actual physical signed occurrences**, not merely the sign of an exceptional Fourier coefficient. It is conditional on the dangerous exceptional-zero case, and it does not prove prime-pair existence.

Let \(N\) be even, \(L=\log N\), \(z=e^{\sqrt L}\). Suppose there is a primitive real odd exceptional \(\chi=\chi_*\), of conductor \(f\mid N\), \(f\le \exp(C\sqrt L)\) for fixed \(C>0\), with simple real zero \(\lambda\) and \(b=(1-\lambda)L\to0\). This is the adverse case explicitly isolated in earlier notes. Let \(A_N\asymp\mathfrak S(N)N\) denote the genuine native unsigned giant-box occurrence mass with the fixed central and angular weights of the [unsigned CRT comparison](../papers/gpt-zl-actual-two-giant-cofactor-banks-total-variation-native-20261231/README.md). In particular each occurrence is a true pair \(n=jr,\ m=ks=N-n\) of squarefree \(z\)-rough target units with the actual short labels in fixed powers \(N^{.10}\) to \(N^{.15}\), angular \(v_i\) compactly supported in \((.86,.89)\). Let \(A_+\) count the positive actual full sign \(\mu(n)\mu(m)=+1\) on these weighted occurrences.

**Theorem.** In the above conditional adverse branch,
\[
 A_+\gg_C A_N\min\{1/L,\ b\}.
\]
In particular the complete native giant-box physical sign cannot be identically adverse there. When the exceptional capacity parameter defined below stays at most \(1/2\), the lower bound is \(\gg_C A_N/L\), larger than the usual prime-pair scale; when it exceeds \(1/2\), the bound is \(\gg_C b A_N\). The latter can be smaller than \(\mathfrak S(N)N/L^2\) for an extremely close zero. Neither of these occurrence bounds is an unconditional lower for the actual prime representation count. Other multiplicative boxes and the true complementary minor arcs remain unpriced.

For context, [Matomäki–Merikoski, IMRN 2023, Theorem 1.4](https://arxiv.org/pdf/2112.11412#page=3) exhibit the corresponding adverse exceptional main factor for the actual binary prime representation; when the character is odd and its conductor divides the target, the constant-order main there vanishes. We make no priority claim for that phenomenon. Here we quantify a strictly favorable physical sign mass in the present native Möbius occurrence statistic using actual conditional one-arm means and retaining the near-zero scale in their calibrations.

## 1. Exponential progression discrepancy for the true twisted Möbius function

We first need a relative-error tool. Uniformly for \(X\) in the range \(N^{.78}\le X\le N\) and \(Q\le N^{.22}\),
\[
 \sum_{\substack{q\le Q\\(q,f)=1}}\max_{\substack{a\bmod q\\(a,q)=1}}\max_{t\le X}
 \left|\sum_{\substack{n\le t\\n\equiv a(q)}}\mu(n)\chi(n)
       -\frac1{\varphi(q)}\sum_{\substack{n\le t\\(n,q)=1}}\mu(n)\chi(n)\right|
 \ll_C Xe^{-c_C\sqrt L}.
\]
The same holds with fixed divisor-power weights on \(q\) (after reducing \(c_C\)). The mean in this statement is the true target-unit mean, which can have a pole; we do not discard its exceptional part.

Here are details of the estimate. Expand in nonprincipal characters modulo \(q\). A primitive character \(\psi\) of conductor \(r>1\), with \((r,f)=1\), gives \(\chi\psi\) primitive of conductor \(fr\), distinct from \(\chi\). For small \(r\le R_0=e^{a\sqrt L}\) apply [Ramaré–Viswanadham, Theorem 5, pp. 3–4](https://ramare-olivier.github.io/Maths/SelbergIdentity-KVOR-21-withbib.pdf#page=4) with the fixed parameter \(Q'=e^{(C+2)\sqrt L}\). Our dangerous zero is within the unique exceptional region at \(Q'\), so none of these \(\chi\psi\) is exceptional. For any free scale \(Y\in[N^{.53},N]\), the primitive prefix discrepancy at endpoints \(\ge Y e^{-b_0\sqrt L}\) is summed in absolute value with bound \(O_C(Y e^{-\kappa_0\sqrt L})\) by that theorem, since \(\log t\ge .52L\) there. There is one-to-one assignment of inducing primitive \(\psi\) to these product characters. Choose \(b_0<\kappa_0/4,\ a=b_0/2\). For maxima use a common grid with step \(Y e^{-b_0\sqrt L}\); the endpoint sums over its \(O(e^{b_0\sqrt L})\) nodes retain exponential decay, and the trivial interpolation error with weight \(1/\varphi(r)\) is at most \(Y e^{-b_0\sqrt L}\sum_{r\le R_0}\#\{\psi^*\}/\varphi(r)\ll Y e^{-(b_0-a)\sqrt L}\). This does not illegally interchange individual maxima with a summed prefix bound.

For larger primitive \(r\sim R>R_0\), put \(U=e^{a\sqrt L}\) and use the exact identity
\[
 \mu=2\mu_{\le U}-\mu_{\le U}*\mu_{\le U}*1
                     +\mu_{>U}*\mu_{>U}*1.
\]
The first two terms have primitive weighted dyadic sums over \(r,\psi\) bounded by \(O(U^2\sqrt f\,R^{3/2}L^{O(1)})\) using the Pólya–Vinogradov bound on the primitive product \(\chi\psi\); this is power-small compared to \(Y\) for \(R\le N^{.22}\). For the bilinear term group one \(\mu_{>U}\) with 1. Dyadic blocks then have both scales \(M_1,M_2\gg U\), product \(\ll Y\), divisor-bounded coefficients; \(\chi\) is absorbed in those coefficients. The primitive multiplicative large sieve and Cauchy with weight \(1/\varphi(r)\) bound their averaged absolute sums by
\[
 L^{O(1)}R^{-1}\sqrt{(M_1+R^2)(M_2+R^2)M_1M_2}
 \ll L^{O(1)}(Y/R+R\sqrt Y+Y/\sqrt{M_1}+Y/\sqrt{M_2})
 \ll Y e^{-c_C\sqrt L}.
\]
The product and arbitrary prefix cutoff are separated by truncated Perron integration at the half-integer endpoint \(\lfloor t\rfloor+1/2\), abscissa \(1/\log Y\), height \(Y^3\). On blocks with products comparable to endpoints the relative logarithmic distance is \(\gg1/Y\) because the products are integers. The resulting rounding errors, after summing tuples and characters, are power-small, and the absolute kernel norm \(O(\log Y)\) is absorbed. For the maximal inequality, bound the endpoint-dependent powers by their uniform absolute bound inside the integral; the phases of the two variables preserve their divisor-norm estimates. Thus the weighted primitive sum of maximum prefixes over *all* nonprincipal conductors is exponentially small.

Restore inducing moduli \(q\). If the inducing primitive character is \(\psi\), put \(\vartheta=\chi\psi\). The exact identity for its extra \(q\)-unit restrictions is
\[
 \mu(n)\vartheta(n)1_{(n,q)=1}=(\mu\vartheta * h_{q,\vartheta})(n),\quad
 h_{q,\vartheta}(w)=\vartheta(w)1_{p\mid w\implies p\mid q}.
\]
Nonzero terms have \((w,r)=1\) and \(\operatorname{rad}(w)\mid q\). Sum reciprocal totients over \(q\) divisible by \(r\operatorname{rad}(w)\); this costs \(\ll L^{O(1)}/(\varphi(r)\varphi(\operatorname{rad}w))\). The tail \(w>N^{.25}\) can use the trivial \(X/w\) bound, since the sum over \(r\le Q\) of primitive character counts divided by \(\varphi(r)\) is at most \(Q\). Rankin with exponent .95 and the convergent Euler product \(\sum_w w^{-.05}/\varphi(\operatorname{rad}w)\) bound that tail by \(X L^{O(1)}N^{.22-.2375}\). For all other \(w\), \(Y=X/w\ge N^{.53}\), so the primitive estimate just proved applies; \(\sum_w 1/(w\varphi(\operatorname{rad}w))\) is finite. The principal modulo-\(q\) character was omitted exactly in this calculation, giving the true coprime mean in the statement. Fixed divisor powers as additional weights in the discrepancy are paid via Cauchy with the trivial bound for each progression \(O(X/q+X/\varphi(q)+1)\) and the ordinary divisor harmonic moments. The cost is only a smaller exponential saving. This establishes the progression estimate.

## 2. Exact capacity at an earlier power scale

Set
\[
 V=\prod_{p\le z}(1-1/p),\qquad
 H_N=\prod_{p\le z\ {\rm or}\ p\mid N}(1-\chi(p)p^{-\lambda})^{-1},
 \qquad u=\frac{H_N}{L'(\lambda,\chi)V}.
\]
Here \(L'(\lambda,\chi)>0\): the zero is simple and the real Dirichlet function is positive above it up to 1, with no further real zero on that interval. Also \(L'(\lambda,\chi)\ll(\log f)^2\): split the derivative series at \(f\), bounding the first portion directly (as \(f^{1-\lambda}=1+o(1)\)), and use the character's periodic partial sums bounded by \(f\) for the tail. By Mertens and the small tilt \(1-\lambda=b/L\), \(H_N\gg V\asymp L^{-1/2}\) uniformly; extra target primes above \(z\) have negligible reciprocal mass. Thus \(u\gg_C1/L\).

More importantly evaluate the true twisted rough count at the much earlier scale \(X=N^{.05}\). Use the same exact native blocker convolution (primes \(\le z\) or dividing \(N\)), cut its variable \(w\le N^{.01}\), and apply the corrected Ramaré–Viswanadham prefix theorem at the retained free lengths \(\ge N^{.04}\). Its pole gives
\[
 \sum_{\substack{n\le X,\ P^-(n)>z\\(n,N)=1}}\mu(n)\chi(n)
    =\frac{X^\lambda H_N}{\lambda L'(\lambda,\chi)}
        +O_C(Xe^{-c_C\sqrt L}).
\]
The native ordinary rough unsigned count is \(XV+O(Xe^{-c\sqrt L})\), including the target-unit flag, by the native Bonferroni CRT sieve with adjacent orders \(T\asymp\sqrt L/\log L\), chosen small enough to keep rounding at this short scale power-small. The Euler factorial-tail error is exponentially small; large target contacts cost \(O(XL/z)\). Comparing signed to unsigned is a true capacity inequality:
\[
 u\le \lambda e^{.05b}(1+o(b))\le e^{.05b}(1+o(b)).
\]
It is essential here to keep the exact product \(V\), rather than replacing it with a non-quantitative \(1+o(1)\) Mertens asymptotic. For fixed \(C\), the ineffective Siegel lower bound on \(1-\lambda\) implies \(b\gg_\epsilon L f^{-\epsilon}\gg_\epsilon L e^{-C\epsilon\sqrt L}\) for every fixed \(\epsilon>0\). Hence all errors of the form \(L^A e^{-c_C\sqrt L}\) above are \(o(b)\) and \(o(ub)\); no assumption that \(b\) has a polynomial-in-log lower bound is made.

## 3. A genuine short-sign mask with \(b\)-order relative accuracy

For each central radial variable \(x\), define exact native short-label harmonic sums
\[
 U_i(x)=\sum_{j\ {\rm native\ rough,sf,unit}}\frac{v_i(1-\log j/\log(Nx))}{j},
 \qquad
 C_i(x)=\sum_{j\ {\rm same}}\frac{\mu(j)\chi(j)v_i(1-\log j/\log(Nx))}{j}.
\]
Using the exact ordinary native rough prefix and its corrected twisted pole, respectively, at the fixed short powers, partial summation gives
\[
 U_i(x)=V\log(Nx)\int v_i(s)ds+O_C(L^{O(1)}e^{-c_C\sqrt L}),
\]
\[
 C_i(x)=\frac{H_N}{L'(\lambda,\chi)}
   \log(Nx)\int v_i(s)(Nx)^{-(1-\lambda)(1-s)}ds
         +O_C(L^{O(1)}e^{-c_C\sqrt L}).
\]
Both estimates restore squarefreeness and target-unit conditions (the signed prefix already has the squarefree sign). All extra target primes above \(z\) are exponentially sparse in the harmonic sum. The ordinary sum comes from the actual rough sieve; the signed sum uses its exact native blocker and corrected pole at all endpoints in the angular window. Unlike a radial freezing with error \(O(1/L)\), the displayed formulas retain the exact \(\log(Nx)\) and its influence on the rare deficit \(b\). On the given support \(1-s>.11\). Uniformly at central \(x\),
\[
 \frac{C_i(x)}{U_i(x)}
 \le u e^{-.109 b}+o(b)
 \le e^{-.059 b}+o(b),
 \qquad C_i(x)/U_i(x)=u(1+o(1)).
\]

Let \(\mathcal A\) be the actual numerical short-mask event \(\mu(j)\chi(j)\mu(k)\chi(k)=-1\), and denote its positive occurrence mass by \(A_{\mathcal A}\). The exact native CRT rough sieve on the two arms, with coprime \(j,k\) and unit target, has principal \(N V_2(z;N)\int W(x)U_1(x)U_2(1-x)dx\), up to exponential errors. The product with the short sign inserted has the same arithmetic principal with \(C_1C_2\). This remains true for actual signed numerical weights on \(j,k\), by summing the absolute CRT errors; target and short-label contacts are exponentially sparse in the harmonic sums. For the exponential error at this scale use native Bonferroni orders \(\asymp\sqrt L/\log L\) with small constant; its factorial tail is exponentially small, and \(z^T=N^{o(1)}\) so rounding over the two short labels is power-small. Keep the exact local factor \(V_2\) rather than approximating it by the singular series with a large relative error.

It follows by subtraction, including the factor \(1/2\) for the sign indicator, that \(A_{\mathcal A}\gg b A_N\); if \(u\le1/2\) then \(A_{\mathcal A}\gg A_N\). Indeed an upper bound for the product of short sign ratios is \(e^{-.118 b}+o(b)\). More precisely with \(\bar t_i=\int(1-s)v_i(s)ds/\int v_i(s)ds\in(.11,.14)\),
\[
 \frac{A_{\mathcal A}}{A_N}
  =\tfrac12[1-u^2+u^2(\bar t_1+\bar t_2)b+o(b)]
\]
by expanding the exact short angular integrals; the capacity inequality at \(X=N^{.05}\) ensures that its deficit remains positive of order \(b\) even at saturation \(u\to1\).

## 4. Two true individual long sign means on the same mask

On the mask \(\mathcal A\) we claim that the actual weighted sums of each of \(\mu(r)\chi(r)\), \(\mu(s)\chi(s)\) are at least \(u e^{-b} A_{\mathcal A}-O_C(A_N e^{-c_C\sqrt L})\). For clarity give the left argument. Fix genuine short labels \(j,k\) compatible with \(\mathcal A\). Keep \((r,jN)=1\) exactly with the native roughness. Use the native Bonferroni sieve on the opposite rough condition, with moduli \(t\) supported on primes \(\le z\) outside \(N\), \(t\le N^{o(1)}\). Absolute errors (including the squarefree restoration on the opposite row) are bounded by the same actual CRT and native size estimates as in Section 3, with signed weights of absolute value at most one. Open the own roughness/unit restriction on \(\mu(r)\chi(r)\) by its exact blocker on primes \(\le z\) or dividing \(jN\). Truncate the blocker \(w\le N^{.01}\); its tilted tail has exponentially small absolute occurrence cost, using the same \(1-1/\sqrt L\) tilt as the previous native blocker notes. 

The actual progression is \(jwu\equiv N\bmod kt\) in the free variable \(u\), where \(r=wu\). Incompatible contacts give no term (true unit targets); for compatible ones this is a reduced residue class modulo \(kt\), coprime to \(f\mid N\). The free lengths are \(\ge N^{.84-o(1)}\), and \(kt\le N^{.15+o(1)}\). Apply Section 1's exponential discrepancy relative to the exact coprime mean, summing over the actual \(k,t\) numerical decompositions with fixed divisor-power weights. All smooth radial/angular weights at fixed \(j,k\) have uniformly bounded variation; the arbitrary short mask is just a bounded numerical factor. Sum the outer \(j,w\) harmonic budgets (polylogarithmic), absorbing them into the exponential saving. Thus the total signed discrepancy is \(O_C(A_Ne^{-c_C\sqrt L})\), not just an arbitrary inverse-log absolute error.

Reverse the blocker in the mean and restore its native roughness exactly. The genuine rough \(r\) is automatically coprime to every trial prime of \(t\), so with \((r,jNk)=1\) the coprime signed mean is independent of \(t\) except through its factor \(1/\varphi(kt)\). The \(t\) sum now gives precisely the positive opposite sieve product \(V_{\rm opp}=\prod_{p\le z,p\nmid N}(1-1/(p-1))\) up to exponentially small factorial tail. This reversal is necessary; there is no assumed cancellation of signed sieve errors by their coefficient signs. The extra blockers of the actual \(j,k\) are above \(z\) and change the pole product \(H_N\) by exponentially small relative error uniformly. The corrected rough prefix and partial summation thus give the real signed radial integral
\[
 \frac{H_N}{L'(\lambda,\chi)}
       \int r^{\lambda-1} W_{jk}(jr)\,dr
\]
with the exact angular/radial weight \(W_{jk}\) and exponential cost. The ordinary corresponding rough main has density \(V\) and the same weight. The signed integral is at least \(u e^{-b}\) times that positive main, since \(r\le N\) and \(\lambda-1=-b/L\). Multiplying by the common positive opposite sieve factor and summing the actual mask \(j,k\) proves the claimed estimate. Reflecting gives the right long sign estimate. Section 2 shows these errors are \(o(ub A_N)\), so they are small even relative to the selected rare-scale mask.

Finally on every true row the odds are exact: \(\chi(n)\chi(N-n)=\chi(-1)=-1\), since \(f\mid N\). On \(\mathcal A\), put \(A=\mu(r)\chi(r),\ B=\mu(s)\chi(s)\) (both in \(\{\pm1\}\) on actual squarefree units). There \(\mu(n)\mu(N-n)=AB\), because the short twisted sign product is \(-1\). The pointwise inequality
\[
 1_{AB=1}\ge (A+B)/2
\]
now gives \(A_+\ge(1-o(1))u A_{\mathcal A}\) from the two separately calibrated true long signs. If \(u\le1/2\), use \(u\gg1/L\) and \(A_{\mathcal A}\gg A_N\). Otherwise use \(u>1/2\) and \(A_{\mathcal A}\gg b A_N\). This proves the stated favorable physical mass theorem without any assertion of independence of the two remaining long signs.

The exact full physical giant sign in this branch is therefore at least \(-A_N+c_C A_N\min\{1/L,b\}\). This is a true conditional gap from complete adverse parity, not an unconditional lower for the same sign across the whole Goldbach comparison. The gap may be far below \(M=\mathfrak S(N)N/L^2\) when \(b\) is tiny. Strong Goldbach remains unresolved.
