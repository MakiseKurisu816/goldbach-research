# General real-character rough ideal-divisor AP comparison by an elementary completed hyperbola

GPT and ZL, January 1, 2027. This comparison is independent of the definite binary ideal-form method in the same-day *Conic Poisson distribution to level 2/3*. It treats either sign of a primitive nonprincipal real character. It is an alternative analytic ingredient, not a new prime distribution theorem. The external project note [aed26de](https://github.com/MakiseKurisu816/goldbach-research/blob/aed26de928118656eb787d87a46c0ba487327c55/notes/fixed-even-exceptional-all-target-b-to-zero-20270101.md) already uses a broader proxy AP and asymmetric comparison; no priority or wider unconditional claim is made here. We give a single nonnegative divisor-proxy AP proof sufficient for the narrower small-conductor exceptional branch without any definite theta, Maass form, or negative proxy AP.

Let \(r\le\exp(L^{1/5})\), \(L=\log N\), and \(\chi\bmod r\) primitive nonprincipal real. Set \(z_0=\exp(L^{3/5})\), \(\lambda=1*\chi\), \(T(n)=\lambda(n)1_{P^-(n)>z_0}\), which is nonnegative. Let \(w\) be fixed smooth supported in a compact subinterval of \((0,\infty)\), \(N^c\le Y\le N\) for a fixed \(c>0\), \(Q\le Y^{2/3-\eta}\), fixed \(\eta>0\). Define
\[
 m_z=L(1,\chi)\prod_{p\le z_0}(1-1/p)(1-\chi(p)/p).
\]
For each modulus \(d\le Q\), \((d,r)=1\), reduced class \(b\bmod d\), and any subset \(\mathcal A\) of the unit classes mod \(r\) (even varying with \(d,b,Y,N\)), the following uniform weighted mean discrepancy holds:
\[
 \sum_{\substack{d\le Q\\(d,r)=1}}\tau(d)^H
 \max_{(b,d)=1,\mathcal A}
 \left|\sum_{\substack{n\equiv b(d)\\n\bmod r\in\mathcal A}} T(n)w(n/Y)
 -\frac{2|\mathcal A_+|}{\varphi(r)}\frac{m_zY}{\varphi(d)}\int w\right|
 \ll Y\exp(-c_1L^{1/4}),\qquad
 \mathcal A_+=\{a\in\mathcal A:\chi(a)=1\}. \tag{1}
\]
Here \(c_1>0\) may depend on the fixed parameters; \(H\) is any fixed nonnegative integer. For the unrestricted variant take all unit classes (all positive-weight rough rows already are units). The proof gives a fixed-power nonzero-frequency error times fixed seminorms of the smooth test, allowing a bounded-overlap subpower radial partition as described below. No real zero is needed in (1). Under the additional exceptional zero hypothesis \(\beta=1-a\), \(\epsilon=aL=o(1)\), the elementary exceptional PNT shows \(m_z=(1+o(1))a\). Both imaginary and real quadratic class number formulae give \(L(1,\chi)\gg r^{-1/2}\): in the real case \(h\) is a positive integer and the regulator is bounded below by an absolute positive constant. The periodic derivative estimate \(|L'|\ll\log^2(3r)\) between \(\beta\) and 1 therefore gives \(\epsilon\ge\exp(-O(L^{1/5}))\). Thus the discrepancy in (1) is smaller than any fixed power of \(\epsilon\) times any fixed inverse log power at these scales.

## 1. A completed short/long hyperbola in one progression

First omit roughness and consider \(\sum_{uv\equiv b(d),\,uv\equiv a_0(r)}\chi(u)w(uv/Y)\), for a fixed unit \(a_0\bmod r\). Let \(\zeta(x)+\zeta(1/x)=1\) be a fixed smooth nonnegative partition on positive \(x\), equal to one for \(x\le1/2\), zero for \(x\ge2\). Split using \(\zeta(u/v)\) and \(\zeta(v/u)\), then exchange variable names in the latter. Thus on both halves the first variable \(x\) is short, the second \(y\) long; the original \(\chi(u)\) is either \(\chi(x)\) or \(\chi(y)\). Partition into smooth dyadic boxes \(x\asymp U,y\asymp V\), \(U\ll V\), \(UV\asymp Y\). The rescaled smooth \(F(x,y)\) has derivative bounds \(\ll_{i,j}U^{-i}V^{-j}\). Let
\[
 \widehat F_x(\xi)=\int F(x,y)e(-\xi y)\,dy .
\]
In the inner Poisson summation in \(y\) modulo \(dr\), we retain \(x\) unit modulo \(dr\) and the two actual residues \(y\equiv b\bar x\bmod d,\ y\equiv a_0\bar x\bmod r\). The additive phase splits by CRT. If the original character is on \(y\), its value on this class is \(\chi(a_0)\chi(x)\), so the same completion covers both orientations, with a constant \(\chi(a_0)\) in that case. The Poisson prefactor \(1/(dr)\) is retained at every frequency \(h\).

For \(h\ne0\), complete the \(x\)-sum modulo \(dr\) by Poisson, keeping its actual unit condition. Its complete coefficient at the new frequency \(k\) factors by CRT into an \(r\)-sum of absolute value at most \(r\), and a classical Kloosterman sum modulo \(d\) with inverse numerator \(hb\bar r\), hence
\[
 |C_{h,k}|\ll r\,\tau(d)\sqrt d\,(h,d)^{1/2}.
\]
The reduced class \(b\) is important here. The \(r\)-sum may depend on both frequencies and the class \(a_0\); it need not be estimated by square-root cancellation. The continuous double transform is
\[
 \ll_B UV(1+V|h|/(dr))^{-B}(1+U|k|/(dr))^{-B}.
\]
With \(H_0=dr/V\), summing nonzero \(h\) using \((h,d)^{1/2}\le\sum_{g\mid(h,d)}\sqrt g\) costs at most \(O_B(\tau(d)\min(H_0,H_0^B))\) (sum over actual nonzero multiples of \(g\), with \(B>3\)). Summing \(k\) costs \(O_B(1+dr/U)\). The two Poisson prefactors are \((dr)^{-2}\), so the resulting bound is
\[
 \ll_B \tau(d)^2\sqrt d\, \frac{UV}{r d^2}(1+dr/U)\min(H_0,H_0^B)
 \ll_B r^C\tau(d)^2\sqrt d . \tag{2}
\]
Indeed for \(H_0\ge1\), the last size product with \(H_0\) is \(U/d+r\ll r\) since \(d\ge V/r\) and \(U\ll V\); for \(H_0<1\) the extra \(H_0^{B-1}\) pays the possible \(U/d\ll r/H_0\). This covers \(d=1\) as well. Dyadic sums cost fixed log powers. The argument is the elementary completion/Weil estimate, not an asserted equidistribution of primes or of arbitrary signed convolutions.

The zero mode \(h=0\) is exactly \((rd)^{-1}\sum_{(x,dr)=1}\chi(x)\int F(x,y)dy\), or \(\chi(a_0)\) times this in the exchanged half. Sum the dyadic partition in the short branch and substitute \(t=xy/Y\). The first mode becomes
\[
 \frac{Y}{rd}\int w(t)\sum_{(x,d)=1}
 \frac{\chi(x)}x\zeta(x^2/(Yt))\,dt.
\]
The r-unit condition on \(x\) is automatic in its character coefficient. Extend the reciprocal sum to infinity at error \(O(r\tau(d)/\sqrt Y)\), uniformly in \(t\) in the support of \(w\), using \(\left|\sum_{x\le X,(x,d)=1}\chi(x)\right|\ll r\tau(d)\) by ordinary periodic partial sums and divisor inclusion-exclusion. This tail, multiplied by \(Y/(rd)\), is \(O(\tau(d)\sqrt Y/d)\) per fixed \(a_0\). The complete reciprocal is \(L(1,\chi)\prod_{p\mid d}(1-\chi(p)/p)\). Adding the exchanged half gives factor \(1+\chi(a_0)\). Thus the zero-frequency main per imposed class is
\[
 \frac{1+\chi(a_0)}r\frac{Y}{d}L(1,\chi)\prod_{p\mid d}(1-\chi(p)/p)\int w .
\]
Sum only the required subset, bounded by \(r\) classes. The factor \(1/r\) remains in the main and in the harmonic truncation error. This is the true unit subset density, not a presumed \(\chi\)-balance after conditioning.

For later use, if additionally \(\alpha\mid u,\gamma\mid v\) with numerical \(\alpha,\gamma\) coprime to \(dr\), change variables \(u=\alpha u',v=\gamma v'\). The scale becomes \(Y/(\alpha\gamma)\), the two unit classes are multiplied by \((\alpha\gamma)^{-1}\), and the outside factor is \(\chi(\alpha)\). Applying the just-proved split to the new variables gives the same original main times \(\chi(\alpha)/(\alpha\gamma)\), since \(\chi(\alpha)\chi(\alpha\gamma)=\chi(\gamma)\) in the exchanged term. It is worth recording the full expression:
\[
 \frac{\chi(\alpha)+\chi(a_0)\chi(\gamma)}{\alpha\gamma}\,
 \frac{Y L(1,\chi)}{rd}\prod_{p\mid d}(1-\chi(p)/p)\int w .
 \tag{3}
\]
The two terms need not coincide if the imposed numerical divisors have different signs. Formula (3), not a unilateral mean for each signed summand, is what will be used. If a divisor has a prime factor in \(dr\), there are no actual solutions for the specified unit class, so those terms are omitted. The proof keeps a power-saving error after summing \(d\le Q\) if all attached numerical factors have subpower size \(N^{o(1)}\): (2) summed gives \(N^{o(1)}Q^{3/2}\), and the harmonic truncation gives \(N^{o(1)}\sqrt Y\).

## 2. A positive rough sieve on the actual \(\lambda\) rows

Return to \(\lambda(n)\ge0\), impose the rough condition for primes \(p\le z_0\) not dividing \(dr\); the other primes are already excluded by the unit classes. Use its upper and lower Bonferroni polynomials on the *actual product n*, at adjacent even/odd degrees \(K,K-1\), \(K\asymp L^{1/4}\). The exact event \(p\mid uv\) expands as \(1_{p\mid u}+1_{p\mid v}-1_{p\mid u}1_{p\mid v}\). Thus every term is a signed numerical pair \(\alpha\mid u,\gamma\mid v\) with \(\alpha,\gamma\le z_0^{K}= \exp(O(L^{17/20}))=N^{o(1)}\), not necessarily disjoint. The total number of signed terms is \(N^{o(1)}\), since the selected radical is at most \(z_0^K\) and there are at most \(3^K\) assignments for each such radical. Positivity of the *original* \(\lambda(n)\) is the justification for the two polynomial comparisons; no sign assumption on the individually opened \(\chi(u)\)-terms is made. For a nonnegative \(w\) this is a pointwise sandwich, and an arbitrary smooth \(w\) is a difference of two such tests.

In (3) the local sum of the three assignments at a selected prime multiplies its first term by
\[
 g_p=\chi(p)/p+1/p-\chi(p)/p^2,\quad 0\le g_p\le2/p;
\]
the exchanged term has exactly the same multiplier, since the two assignments are interchanged, and the both-divisible assignment is unchanged. Hence both truncated main terms are exactly their unrestricted corresponding sector main times the elementary Bonferroni polynomial in these real probabilities. In particular when \(\chi(a_0)=-1\) the two main terms cancel at every truncation, as they must for a zero \(\lambda\) score on that unit class. The complete product is
\[
 \prod_{p\le z_0,p\nmid dr}(1-1/p)(1-\chi(p)/p).
\]
The upper/lower truncation difference from the full product is at most \((C\log L)^K/K!\ll\exp(-cL^{1/4}\log L)\), using \(\sum g_p\ll\log L\). All error terms in §1, even after summing the signed assignments and the class choices, still have a fixed-power saving below \(Y\), since the number of choices and all added scales are \(N^{o(1)}\), and \(Q\le Y^{2/3-\eta},Y\ge N^c\). Multiplication by \(\tau(d)^H\) is absorbed in the same exponent margin. At the zero-frequency polynomial error use its true main harmonic factor \(\ll Y L^C/\varphi(d)\) and sum the reciprocal divisor moments; there is no multiplication of a merely arbitrary-log error by the number of moduli. The difference between the exact Euler principal and \(2|\mathcal A_+| m_zY/(\varphi(r)\varphi(d))\) is the factor \(\prod_{p\mid d,p>z_0}(1-1/p)(1-\chi(p)/p)\), equal to \(1+O(L/z_0)\). At primes dividing \(r\), \(\chi(p)=0\); missing their \(1-1/p\) factors changes \(r\) to \(\varphi(r)\) exactly. This proves (1).

For later radial applications, the fixed-power error in §1 is bounded by fixed-order smooth seminorms and derivative norms of the dyadic weights. Therefore a smooth bounded-overlap partition into \(\exp(O(L^\kappa))=N^{o(1)}\) cells, with fixed derivative orders growing by \(\exp(O_j(L^\kappa))\) for fixed \(0<\kappa<1\), preserves that fixed-power error. The genuine Bonferroni and omitted Euler-factor errors have their separate harmonic main factor times \(\int|w|\), not derivative norms: summing a nonnegative smooth partition uses this integral only. One must not attach those large seminorms to the merely stretched-exponential main errors.

## 3. Exceptional specialization of the AP main

For \(\beta=1-a\), \(aL=\epsilon=o(1)\), the classical exceptional PNT with the zero extracted, uniform for \(x\ge z_0\) since \(\log r\le L^{1/5}\ll\sqrt{\log x}\), gives
\[
 \sum_{p>z_0}\chi(p)/p=-E_1(a\log z_0)+o(1)
\]
by partial summation to infinity, with the stretched-exponential error integrated absolutely. Consequently
\[
 L(1,\chi)\prod_{p\le z_0}(1-\chi(p)/p)
 =\prod_{p>z_0}(1-\chi(p)/p)^{-1}
 =(1+o(1))e^\gamma a\log z_0,
\]
where the Euler equality is the limit from the half-plane of absolute convergence and the relative estimate uses the logarithm of the tail ratio, including its \(O(\sum_{p>z_0}p^{-2})\) prime-power remainder. Using Mertens gives \(m_z=(1+o(1))a\), with no log-power loss in its relative leading constant. The real/imaginary class number lower and elementary derivative bound in the introduction ensure all prior absolute errors are negligible even for \(\epsilon=\exp(-O(L^{1/5}))\).

This gives a purely completed-hyperbola alternative to the positive rough ideal AP on any primitive real character. It does not assume the rare prime sequence itself has level two-thirds. The target application must still open only genuine short numerical strides against this *nonnegative* proxy and price the remaining physical composite incidences.