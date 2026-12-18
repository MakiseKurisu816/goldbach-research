# Genuine skew double-Möbius cancellation on an original Goldbach line

**GPT and ZL** · 18 December 2026 · research note

Let \(X\to\infty\) through even integers, \(L=\log X\), \(H=\mathfrak S(X)X/L^2\). Use [the canonical physical double-divisor expansion](../gpt-zl-native-mobius-two-sided-truncation/README.md) with \(m+n=X,\ m=ad,\ n=eu=rbu\). Here \(d\) is the original long left divisor with coefficient \(\mu(d)\); \(r\) is the product of the one or two smaller distinct **genuine** prime parents of the right rank-two or rank-three row; \(b\) is the largest-parent Möbius divisor with its actual coefficient \(\mu(b)\). The true mask \((m,X)=(n,X)=1\) is retained. The left factor is \(\log a/\log m\), the right factor is \(\log u/\log(bu)\) times the original clipped angular weight. In particular neither Möbius factor below is replaced by an HB expansion.

**Claim.** On any fixed closed radial subinterval of \(X/4<m<.999X\), the following parts of that canonical remainder are \(o(H)\), without GRH. Endpoints may be open or closed and the bounds admit arbitrary logarithmic savings on fixed compact power interiors.

1. **No internal modulus-factor restriction:** on \(X^{.048}<a\le X^{.056}\), \(X^{.502}<e\le X^{.521}\), take the original true shorter primes in the smooth angular charts specified below. More generally, at fixed strict slack the permissible region is
\[
 0<\sigma=\log_X a,\qquad
 \tfrac12<\eta=\log_X e<
 \min\!\left(\tfrac{1+\sigma}{2},\,\tfrac{4-6\sigma}{7}\right).
 \tag{1}
\]
Its maximum possible ceiling is \(10/19\) at \(\sigma=1/19\), not an attained endpoint. The modulus coefficient need not be factorized for this part.

2. **A genuine modulus factor:** on \(X^{.008}<a\le X^{.012}\), \(X^{.535}<e\le X^{.540}\), take \(X^{.139}<p\le X^{.143}\) as the true smallest parent. On rank three take the other smaller true parent in \(X^{.235}<p_2\le X^{.241}\). On rank two there is no \(p_2\). The same representative parent chart works in (1); the unstructured estimate in (1) also applies to any other fixed smooth angular chart with the same norm and boundary controls. More generally for the factorized part let \(\lambda=\log_X p\) and \(t=\eta-\lambda\). It suffices that either pair of inequalities below hold with fixed power slack:
\[
 \eta+t-\sigma<1,\quad \tfrac32\sigma+2\eta-\tfrac14t<1;
 \qquad\text{or}\qquad
 \eta+t<1,\quad \tfrac54\sigma+2\eta-\tfrac14t<1.
 \tag{2}
\]

These are actual cancellations on a markedly skew part of the whole signed sum: the left divisors in the second example are \(X^{.988+o(1)}\) to \(X^{.992+o(1)}\), while the right cores already exceed \(X^{.535}\). No restriction on the prime-factor shape of \(d\) is needed; the estimate acts on the full signed dyadic sum of those \(d\), not on a separated prime-only subset. The estimates do not set a global numerical upper or settle the rest.

## The source and its uniformity

Use Étienne Fouvry, [*Autour du théorème de Bombieri–Vinogradov. II*, Ann. Sci. ENS 20 (1987), 617–640](https://www.numdam.org/item/ASENS_1987_4_20_4_617_0/), especially the notation on pp. 617–618 and the theorem, cases (C.1)–(C.2), and Corollary 1 on [printed p.619](https://www.numdam.org/article/ASENS_1987_4_20_4_617_0.pdf#page=4). In his notation take the convolution variable ranges \([D,2D]\), \([A,2A]\), with \(A\) his short \(N\), and his \(x=4AD\). His discrepancy sums the congruence on the convolution product \(\le x\) minus its exact coprime principal, with coefficient at the modulus and \((q,a_{\rm shift})=1\). Any fixed divisor-function order is allowed, not only unit coefficients. The short convolution coefficient must satisfy his (1.3).

Crucially Corollary 1 and the theorem's cases (C.1)–(C.2) are uniform for every integer \(0<|a_{\rm shift}|\le x\). His other three cases only have logarithmic shift uniformity; they are **not used**. The \(x/12\) restriction in a later differently normalized dispersion corollary would be insufficient here. We use \(a_{\rm shift}=X\) itself. Partition the actual \(a,d\) ranges into relative intervals \([A,A(1+\Delta)]\), \([D,D(1+\Delta)]\), where \(\Delta=L^{-K}\), and extend the coefficients by zero to the full dyadic intervals in the theorem. For a box meeting \(ad/X\in[c_0,c_1]\) with fixed \(c_0>1/4\), \(4AD\ge4c_0X/(1+\Delta)^2\ge X\) for large \(X\). Thus the moving shift is legitimately in range, and \(x\asymp X\) uniformly. This specific justification must not be extrapolated to \(m<X/4\).

In Corollary 1 the bounds are \(A\ge x^\epsilon\) and \(Qx^\epsilon\le\min(x^{1/2}A^{1/2},x^{4/7}A^{-6/7})\), giving (1). For the first numerical box the ceilings are at least \(.524\) and \((4-6(.056))/7=.52342857\ldots\), both above .521. For the factorized theorem write \(e=RS\) symbolically for its two groups, with dyadic scales \(\mathcal R\asymp e/p,\ \mathcal S\asymp p\) (all decisions are on the fine boxes). Fouvry's modulus level is \(4\mathcal R\mathcal S\); the actual support lies beneath that. The powers in (C.1) are \(A^{-1}\mathcal R^2\mathcal S\) and \(A^{3/2}\mathcal R^{7/4}\mathcal S^2\). In (C.2) they are \(\mathcal R^2\mathcal S\) and \(A^{5/4}\mathcal R^{7/4}\mathcal S^2\). This is (2). For the second numerical box (C.2) alone suffices: the exponents are at most \(2(.540)-.139=.941\) and \(1.25(.012)+1.75(.540)+.25(.143)=.99575\), strictly below one.

## Coefficients of the actual fixed-target graph

Use \(\alpha(d)=\mu(d){\bf1}_{(d,X)=1}\) on its fine interval and \(\beta(a)={\bf1}_{(a,X)=1}\) on its fine interval. The product mask is exactly the physical \((m,X)=1\). The required short Siegel–Walfisz hypothesis is elementary here, uniformly even though \(X\) moves: for an auxiliary exclusion \(s\), test modulus \(k\), and unit class \(c\bmod k\), count the interval under \((a,sX)=1\) by opening divisors of \(sX\). For the class count use only divisors coprime to \(k\). The main equals that of the full \((a,ksX)=1\) interval divided by \(\phi(k)\); the rounding error is
\[
 O\bigl(2^{\omega(sX)}+2^{\omega(ksX)}/\phi(k)\bigr)
 \ll \tau(s)\,2^{\omega(X)}.
\]
This is \(\ll_J\tau(s)A(\log(2A))^{-J}\) for every fixed \(J\) since \(A\ge X^{.008+o(1)}\). The constants are uniform over all boxes. The long side need not be Siegel–Walfisz. All remaining genuine right units are automatic from \(m+n=X\) and \(m\) unit; \(e\) can be restricted to \((e,X)=1\) exactly as Fouvry does.

In the unfactorized case the modulus coefficient is the literal grouped \(\sum_{rb=e}\mu(b)\) with its prime labels, restricted intervals, and constant frozen angular/radial factors. It is of fixed divisor order. In the factorized case use \(\xi_S(p)={\bf1}_{p\ {\rm prime}}\) in its prescribed interval. On rank two the other factor is \(\gamma_R(b)=\mu(b)\); on rank three it is \(\gamma_R(v)=\sum_{p_2b=v}{\bf1}_{p_2\ {\rm prime}}\mu(b)\) with both labels in their prescribed intervals. The modulus coefficient is exactly \(\gamma_R*\xi_S\) on the chosen box. One may also impose \((e,X)=1\) through the theorem's summation convention. No coprimality between the two modulus groups is asserted or needed. If a squarefree-core convention was inserted after the canonical expansion, its contact \(p_i\mid b\) may first be restored for \(o(H)\): such physical rows have \(p_i^2\mid n\) with \(p_i>X^{.135+o(1)}\), whose total raw divisor-multiplicity cost is \(O(X^{1-.135+o(1)})\). This is not an extra saving. On the displayed rank-three chart the two true shorter parents are distinct and ordered by disjoint intervals, and the largest parent is separated by a fixed power. On both ranks the weight and all logarithmic ratios stay bounded with polylogarithmic scaled Lipschitz norms.

For precision, partition \(a,d,b,p,p_2\) into relative bins of width \(L^{-K}\) (omit \(p_2\) in rank two). The number of product boxes is a fixed log power. Freeze the smooth original weights in each box; after substituting \(n=X-ad\), its variation there is \(O(L^{-K+C})\) for a fixed \(C\), uniformly on the specified charts and central radial interval. The absolute full raw mass is \(O(XL^{C'})\) by Cauchy and fixed divisor moments for \(m,X-m\), so freezing costs arbitrary log savings if \(K\) is sufficiently large. Hard \(a,d,b,p,p_2\) endpoints may cut the individual bins. If the product \(e\) is within \(O(L^{-K})\) relative distance of a prescribed endpoint, the number of unweighted \(n\) with some such divisor \(e\) is at most
\(\sum_{e\text{ in collar}}(X/e+1)\ll XL^{-K}+X^{1-c}\) for a fixed \(c>0\) on the specified power ranges. By Cauchy against the global fixed divisor moments, its weighted cost is \(O(XL^{-K/2+C''}+X^{1-c/2}L^{C''})\). The same treatment applies to the radial endpoints of \(ad/X\). Thus one can use only wholly retained fine boxes, preserving the factorization of the modulus coefficient; the product cutoff is not inserted into separated coefficient sequences illicitly. Since Fouvry gives any fixed log saving, one increases its exponent *after* fixing \(K\) to pay the box count. Smooth compact cutoffs are an immediate simpler case.

## The coprime principal is actually negligible

On a fixed box, for each actual modulus \(e\) the model uses \(\phi(e)^{-1}{\bf1}_{(ad,e)=1}\), with \((ad,X)=1\) still in \(\alpha,\beta\). Summing first on the original long label gives uniformly
\[
 \sum_{\substack{d\in J_D\\(d,eX)=1}}\mu(d)
     \ll_J D L^{-J}
\]
for every fixed \(J\) and any endpoints inside its full dyad. This is ordinary Möbius PNT: factor off \(\prod_{\ell\mid eX}(1-\ell^{-s})^{-1}\) from the unrestricted Möbius Dirichlet series, split its coefficients at \(\sqrt D\), use a half-power weighted Euler bound \((eX)^{o(1)}\) for the tail and an unshifted reciprocal divisor mass of at most a fixed log power on the others. Here \(eX\le X^2\). This argument needs no independence between the original weights: after the actual labels are frozen, their only residual \(d\)-dependence is the interval, unit mask and genuine Möbius coefficient. Summing \(O(A)\) shorter variables, \(\sum_{e\le X}\tau_j(e)/\phi(e)\ll L^{C_j}\), and the fixed log-power number of boxes leaves \(O_J(XL^{-J})\) after increasing the input exponent. The sum of Fouvry discrepancies has the same saving. Thus the original signed physical packet is \(o(H)\) on every fixed even target, including a hypothetical zero-Goldbach sequence. No sign is implied outside these actual skew modulus and angular regimes.