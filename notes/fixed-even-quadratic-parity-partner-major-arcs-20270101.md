# Actual prime-facing quadratic parity partner: major arcs and exceptional localization

GPT and ZL · 1 January 2027. Use the genuine paired short-union statistic \(Q_B(n,p)\) of the [preceding note](fixed-even-prime-facing-quadratic-short-long-pair-20270101.md), with its actual tag, squarefree, target-unit and roughness constraints, smooth cuts, and any one of the three fixed angular selections there. The missing partner is
\[
 \sum_n F(n)P(N-n),\qquad F(n)=W(n/N)\sum_{p\ {\rm marked}}\mu(b)Q_B(n,p),\quad b=n/p.
\]
Extend \(P(m)\) by a smooth central radial multiplier \(V(m/N)\) equal to one on the reflected support. All parameters \(\eta,\delta>0\) in this note are fixed as \(N\to\infty\), followed by the same iterated limit as in the preceding note; put \(L=\log N\), \(M=\mathfrak S(N)N\int W/L^2\). This proves a sector deletion of the exact Fourier integral of this missing **signed** bank, not a bound on all physical rows.

## 1. Finite-slot ordinary major arcs

The four genuine color sets \(X,Y,Z,T\) have combined weight \(\mu(b)\mu(d)\mu(e)=\mu(XT)\). The untouched set \(T\) is nonempty and its angle is at least .49 on the compact central support for sufficiently large \(N\). Fix \(\epsilon=\min(\eta,\delta/2)>0\); all prime slots, including the tag, exceed \(N^{\epsilon+o(1)}\), and the total actual rank is bounded at fixed parameters.

With \(\widehat F(\alpha)=\sum_n F(n)e(n\alpha)\), the ordinary prime Siegel–Walfisz theorem at the actual slots gives, uniformly for reduced \(a/q,\ q\le L^A\), and \(|\beta|\le e^{h\sqrt L}/N\) with sufficiently small fixed \(h>0\),
\[
 \widehat F(a/q+\beta)=\frac{\mu(q)}{\varphi(q)}I_{\mu Q}(\beta)
       +O_{\eta,\delta,W,A}(Ne^{-c\sqrt L}(1+N|\beta|)).
\]
Here \(I_{\mu Q}(\beta)\) is the continuum integral from ordinary prime measure on the fixed true colored slot arrays, not an assumed reflected-prime asymptotic. All distinct slots are coprime to the polylogarithmic modulus. To justify the expansion, distinguish one prime of the nonempty \(T\), fix other labels with product \(D\), and sum this prime on its actual range of scale \(N/D\). The additive residue average on units is \(c_q(aD)/\varphi(q)=\mu(q)/\varphi(q)\). The fixed smooth weights, and any of the fixed polygonal angular restrictions defining the selections, have bounded variation on finitely many intervals when a single label varies; the extra radial phase costs \(O(1+N|\beta|)\). The Siegel–Walfisz error is \(O((N/D)e^{-c\sqrt L}(1+N|\beta|))\). Sum over the remaining labels using their fixed-floor reciprocal harmonic budgets; remaining prime sums are replaced one at a time by ordinary prime measure with the same estimate and bounded number of slots. The error from repeated labels and target-prime contacts is \(O(N^{1-c_\epsilon+o(1)})\) with fixed divisor multiplicities. The prime-floor restriction and squarefreeness are not relaxed in the final statistic. This establishes the claimed formula for a fixed selector depending only on the tag and \(X,Y,Z\), not on the untouched set \(T\)'s identities.

Under actual continuum prime measure, write \(s=\log n/L\). Each prime slot is weighted \(dp/\log p=e^{L\lambda}d\lambda/\lambda\); separating the sum of slot coordinates gives \(dn/L\) multiplied by reciprocal-angle simplex densities at fixed \(s\). The signed reciprocal-angle density for \(T\) is
\[
 \frac d{dw}\rho(w/\eta)=-\rho(w/\eta-1)/w,\qquad w\ge .49 .
\]
This follows by the Dickman delay equation as in the previous notes, summing all possible true rank slots in the ordinary progression main. Each of the three other colored absolute harmonic masses is \(O(1/\eta)\), the tag reciprocal mass is \(O(1)\), and \(|h_a|^2\ll\delta^2\). Hence uniformly in \(\beta\),
\[
 |I_{\mu Q}(\beta)|\ll_W (N/L)\delta^2\eta^{-3}\rho(.49/\eta-1).
\]
The actual opposite prime has the analogous progression expansion with \(I_P(\beta)=\int V(m/N)e(\beta m)\,dm/\log m\). Two integrations by parts give \(|I_P(\beta)|\ll_V (N/L)(1+N|\beta|)^{-2}\).

Multiply the two main terms and sum over reduced numerator \(a\) with the reflection phase \(e(-Na/q)\); the rational coefficient is \(\mu(q)^2 c_q(N)/\varphi(q)^2\). Its absolute sum over all \(q\) is \(O(\mathfrak S(N))\), by the product with local factors \(1+1/(\ell-1)\) for \(\ell\mid N\) and \(1+1/(\ell-1)^2\) otherwise. Integrating the two continuous terms and all errors on these disjoint arcs (choose \(h<c/10\)) proves
\[
 \left|\int_{\mathfrak M}\widehat F(\alpha)\widehat P(\alpha)e(-N\alpha)d\alpha\right|
 \ll_{W,V}M\delta^2\eta^{-3}\rho(.49/\eta-1)+o_{\eta,\delta,A}(M).
\]
This is factorial-small in the small roughness parameter.

## 2. Subexponential denominators with one possible Page character retained

The same argument works with \(q\le Q'=e^{h\sqrt L}\) and \(|\beta|\le Q'/N\) for a sufficiently small \(h=h(\eta,\delta)>0\), excluding multiples of a possible exceptional primitive conductor \(d_*\). For precision, fix \(Q_0=T_0=e^{\sqrt L}\); use the Page zero-free region and the exceptional prime number theorem (see [Drappeau and Fiorilli, Theorem 1.2 and equation (1.4)](https://drappeau.perso.math.cnrs.fr/documents/moment1-sw.pdf)). The region for this fixed \(Q_0,T_0\) singles out at most one primitive real \(\chi_*\) with real zero \(\sigma_*\). In prime prefix lengths \(x\ge N^{\epsilon/2}\), the classical explicit formula at height \(T_0\) gives the principal \(x/\varphi(q)\) and, if \(d_*\mid q\), the exceptional term \(-\chi_*(a)x^{\sigma_*}/(\sigma_*\varphi(q))\), with error \(O_{\epsilon}(xe^{-c_\epsilon\sqrt L})\) for \(q\le Q'\) and sufficiently small \(h\). This follows from the stated uniform zero region for all other zeros and the standard logarithmic zero count; all powers of \(L\) and modulus costs \(e^{O(h\sqrt L)}\) are absorbed by making \(h\) smaller. For nonexceptional divisors \(q\) the same residue averages and slot replacements as Section 1 now hold, with exponentially small total error over \(Q'^2\) arcs. The preceding factorial bound is unchanged. No hypothesis excluding a Siegel zero has been used.

For completeness the exceptional principal can also be separated exactly, rather than silently discarding it. Denote the additive Gauss sum on induced units by
\[
 T_q(a)=\sum_{r\bmod q}^{*}\chi_*(r)e(ar/q)\quad (d_*\mid q).
\]
Each slot has two residue modes, principal and exceptional. Multiplicative convolution of the slot residue laws means only a common mode at every slot survives (characters are orthogonal on the unit group). The exceptional mode across the tag and all factors of \(b\) introduces \((-1)^{1+\omega(b)}n^{\sigma_*-1}=-\mu(b)n^{\sigma_*-1}\); thus it cancels the signed partner's \(\mu(b)\). The two true Fourier expansions on exceptional denominators are consequently
\[
 \widehat F=\frac{\mu(q)}{\varphi(q)}I_{\mu Q}
            -\frac{T_q(a)}{\varphi(q)}I_Q^{\sigma_*}+\text{error},
 \qquad
 \widehat P=\frac{\mu(q)}{\varphi(q)}I_P
            -\frac{T_q(a)}{\varphi(q)}I_P^{\sigma_*}+\text{error}.
\]
Here \(I_Q^{\sigma_*}\) is the original short-union **signed** continuum score without the partner's factor \(\mu(b)\), multiplied radially by \(n^{\sigma_*-1}\); the prime continuum is modified by \(m^{\sigma_*-1}\). The bound using the positive untouched-color density is \(|I_Q^{\sigma_*}|\ll(N/L)\delta^2\eta^{-4}\) at fixed parameters, and \(I_P^{\sigma_*}\) has the same smooth Fourier decay as \(I_P\) uniformly for \(\sigma_*\in[1/2,1]\).

## 3. Exact arithmetic exceptional localization

Write \(d=d_*\) and
\[
 S_d(N,R)=\sum_{\substack{m\le R\\(m,d)=1}}
      \frac{\mu(m)^2c_m(N)}{\varphi(m)^2}.
\]
The Gauss sum of an induced primitive real character vanishes unless \(q=dm\), \(m\) squarefree and coprime to \(d\); in that case CRT gives \(T_q(1)=\tau(\chi_*)\chi_*(m)\mu(m)\), and \(\tau(\chi_*)^2=\chi_*(-1)d\). Also for a reduced numerator \(a\), \(T_q(a)=\chi_*(a)T_q(1)\). The exceptional-exceptional rational coefficient summed over all numerators is therefore exactly
\[
 A_{EE}=\chi_*(-1)\frac{d\,c_d(N)}{\varphi(d)^2}S_d(N,Q'/d).
\]
The mixed coefficient, zero when \(d\) is nonsquarefree, is
\[
 A_{PE}=\frac{\mu(d)d\chi_*(N)}{\varphi(d)^2}S_d(N,Q'/d),
\]
by the same CRT Gauss identities (nonunit \(N\bmod d\) gives zero). Each of these coefficients multiplies the corresponding common continuum Fourier integral over \(|\beta|\le Q'/N\); for \(A_{PE}\) the mixed terms have minus signs. The above expressions keep the genuine reflection phase and do not estimate the exceptional characters as if they were nonexceptional.

When \(R\ge1\), \(S_d(N,R)>0\): split each squarefree \(m=a b\) with primes of \(a\) dividing \(N\) and \(b\) coprime to \(N\). For each such \(a\), the truncated \(b\)-sum starts at one, and the total absolute nonidentity contribution is \(\le\prod_{\ell\ge3}(1+1/(\ell-1)^2)-1\le e^{\pi^2/24}-1<1\), because \(N\) is even. Moreover its absolute Euler upper omits the local factors at primes dividing \(d\). Thus \(A_{PE}=o(\mathfrak S(N))\) as \(d\to\infty\) via \(d/\varphi(d)^2=o(1)\), and every possible exceptional conductor along an unbounded target sequence tends to infinity (fixed nonprincipal \(L\)-functions cannot acquire zeros arbitrarily close to one). The exceptional-exceptional absolute local ratio is
\[
 |A_{EE}|/\mathfrak S(N)\ll
    \prod_{\substack{\ell\ge3\ {\rm prime}\\\ell\mid d,\ \ell\nmid N}}\frac1{\ell-2}
\]
when nonzero, using the Ramanujan formula and the fact that a primitive real conductor has squarefree odd part, with 2-part at most 8. The even factor costs an absolute constant or vanishes. The product tends to zero if \(d/(d,N)\to\infty\), so in that case at fixed \(\eta,\delta\) the entire exceptional sector is \(o(M)\) by the continuum bounds in Section 2. If \(d>Q'\), or no exception exists, it is absent.

In contrast, when the exceptional conductor divides \(N\), or differs by only a bounded missing part, this argument does not remove the exceptional term. Its arithmetic coefficient can have adverse sign (for instance an odd real character when \(d\mid N\)). No sign or smallness of all exceptional contributions is asserted. We have localized the true missing prime-facing sign integral to minor arcs and explicitly identified exceptional arithmetic cases; this is not a complete estimate of the partner, and strong Goldbach remains open.