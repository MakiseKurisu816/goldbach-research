# Completed-hyperbola AP comparison for both actual real-character rough scores

GPT and ZL · 1 January 2027. **Unconditional proxy AP lemma, not a prime AP theorem or a Goldbach proof.** This supplies a direct proof of the negative-gate and adaptive-cutoff extension of the [positive proxy AP](../papers/gpt-zl-all-alignment-small-conductor-exceptional-macro-floor-20270101/positive-rough-proxy-AP.md). It independently checks the AP component of the earlier [all-target exceptional analysis](fixed-even-exceptional-all-target-b-to-zero-20270101.md), not priority over it. The original fixed-even two-arm correlation is a separate necessary input.

Let \(L=\log N\), \(0<a\le1/2\) fixed, and
\[
D=\max(\sqrt L,\log r)\le C L^{1-a},\qquad z=\exp(AD),\quad A>1
\]
with \(A,C\) fixed. Let \(\chi\bmod r\) be a primitive nonprincipal real character. Put
\[
V_z=\prod_{p\le z}(1-1/p),\qquad
F_z(s)=L(s,\chi)\prod_{p\le z}(1-\chi(p)p^{-s}).
\]
For \(i=\pm1\) define the actual nonnegative score
\[
A_i(n)=1_{\chi(n)=i}\,1_{P^-(n)>z}\,\frac{(\chi*\log)(n)}{\log n}\quad(n>1).
\]
Positivity follows from \(\chi*\log=(1*\chi)*\Lambda\), and \(1*\chi\ge0\) on all integers.

Fix a nonnegative smooth central test \(w\), \(N^c\le Y\le N\), \(c>0\) fixed. For any fixed \(\eta>0,H\ge0\), for \(Q\le Y^{2/3-\eta}\), we prove
\[
\sum_{\substack{d\le Q\\(d,r)=1}}\tau(d)^H
\max_{\substack{(b,d)=1\\\mathcal A\subset\{a_0\bmod r:\chi(a_0)=i\}}}
\left|
\sum_{\substack{n\equiv b(d)\\n\bmod r\in\mathcal A}}A_i(n)w(n/Y)
-\frac{|\mathcal A|Y}{\varphi(r)\varphi(d)}
 V_z\int w(t)\left(F_z(1)+1_{i=-1}\frac{2F_z'(1)}{\log(Yt)}\right)dt
\right|
\ll Y e^{-c_1 L/D}. \tag{1}
\]
The constant \(c_1>0\) may depend on the fixed parameters. This estimate needs no exceptional zero. For a real zero \(\beta=1-b/L\), if \(\log(1/b)=o(L/D)\), the error is \(o(b^B Y L^{-B'})\) for any fixed \(B,B'\). No such relative statement is needed for the unconditional AP itself.

## 1. Exact gate on an imposed sign class

Take a fixed nonnegative smooth \(g\), with \(g(x)+g(1/x)=1\), equal to one below \(1/2\), zero above 2. Put
\[
h_+(u,v)=1,\qquad h_-(u,v)=1-\frac{2\log u}{\log(uv)}.
\]
On a unit with \(\chi(n)=i\),
\[
\frac{(\chi*\log)(n)}{\log n}=\sum_{uv=n}\chi(u)g(u/v)h_i(u,v).
\]
Indeed \(\chi(v)=i\chi(u)\) and exchanging \(u,v\) preserves the positive gate or negates the negative one; the positive score is \(\frac12\sum_{u\mid n}\chi(u)\), and the negative score follows by averaging the two exchanged representations. At \(u=v\) the negative sign is impossible. The complete original score is nonnegative even when an individual summand is signed.

In particular, **there is no factor two per prescribed sign class** in this representation. The factor \((1+i\chi(a_0))/2\) implicit in a two-character orientation selector is exactly one on that class.

Open the rough indicator on the original product \(uv=n\) by even/odd Bonferroni polynomials of adjacent degrees \(K,K-1\), where \(K\asymp L/(D\log L)\), with fixed implied constants. This is a pointwise sandwich after multiplication by the nonnegative original score and \(w\). At a selected prime the event is
\[
1_{p\mid uv}=1_{p\mid u}+1_{p\mid v}-1_{p\mid u,\ p\mid v}.
\]
Thus the opened terms have \(\alpha\mid u,\gamma\mid v\), with \(\alpha,\gamma\le z^K=N^{o(1)}\). The number of terms is at most \(z^K3^K=N^{o(1)}\), since the radical of all selected primes is at most \(z^K\). Selected primes dividing \(dr\) are already excluded by the original prescribed unit classes.

## 2. Physical completion with the original gate retained

Fix a class \(a_0\bmod r\) of sign \(i\), a selected pair \(\alpha,\gamma\), and a reduced class \(b\bmod d\). Replace \(u=\alpha x,v=\gamma y\), so the actual residues of \(xy\) are multiplied by \((\alpha\gamma)^{-1}\). All attached factors are units at both moduli. Let \(x\asymp U,y\asymp V\) in smooth dyadic boxes. Then
\[
UV\asymp Y/(\alpha\gamma),\qquad U/V\ll\gamma/\alpha=N^{o(1)}.
\]
In the original coordinates the gate forces \(u\ll v\); after the substitution it is important not to assume the same strict short/long order without the displayed harmless factor. The scaled derivatives of \(w(\alpha\gamma xy/Y)g(\alpha x/(\gamma y))h_i(\alpha x,\gamma y)\) are bounded for any fixed order; this uses \(Y\ge N^c\) and keeps the denominator \(\log n\) on the central support.

Poisson in \(y\bmod dr\), then completion of the \(x\)-sum in every nonzero frequency, gives precisely the usual Weil Kloosterman bound for the \(d\)-factor, with reduced inverse numerator, and the trivial \(r\)-factor. At frequency \(k\ne0\) of the first Poisson sum the complete coefficient is at most
\[
r\tau(d)\sqrt d\,(k,d)^{1/2}.
\]
The double transform decays as \(UV(1+V|k|/(dr))^{-B}(1+U|j|/(dr))^{-B}\). If \(H_0=dr/V\), summing \(k\ne0\) costs \(O_B(\tau(d)\min(H_0,H_0^B))\) by the divisor bound on the gcd, and summing \(j\) costs \(O_B(1+dr/U)\). Including both Poisson factors gives at most
\[
O_B\!\left(\tau(d)^2\sqrt d\ (U/d+r)\min(1,H_0^{B-1})\right)=N^{o(1)}\sqrt d.
\]
For the last step, \(U/d\ll N^{o(1)}r/H_0\), and \(B>3\) suffices. This permits either parity, arbitrary selected numerical pair, and every individual imposed class. Summing all pairs, boxes and classes (at most \(r=N^{o(1)}\)) and the fixed divisor weights gives \(N^{o(1)}Q^{3/2}\), which is power-small relative to \(Y\) by the strict \(2/3-\eta\) level.

The only external exponential-sum input is the classical Estermann–Weil Kloosterman estimate; e.g. [Maynard, Primes in arithmetic progressions to large moduli III, Lemma 13.3](https://ora.ox.ac.uk/objects/uuid%3A39a52f47-3770-4ddd-b7a2-b2a4f7300931/files/srj4305733).

## 3. Zero mode and exact derivative of the rough factors

Put \(s=1\) only after forming the reciprocal moment. Define
\[
L_d(s)=L(s,\chi)\prod_{p\mid d}(1-\chi(p)p^{-s}),\qquad
J_{\alpha,\gamma}(s)=\frac{\chi(\alpha)}{\alpha^s\gamma}L_d(s).
\]
The zero mode per selected pair and prescribed class is, up to power-small summed error,
\[
\frac{Y}{rd}\int w(t)\left[
J_{\alpha,\gamma}(1)+1_{i=-1}\frac{2J_{\alpha,\gamma}'(1)}{\log(Yt)}
\right]dt. \tag{2}
\]
To see this directly, integrate in the long variable and set \(t=\alpha\gamma xy/Y\). The remaining short harmonic has the factor \(g((\alpha x)^2/(Yt))\), reciprocal \(\chi(x)/x\), and, for sign \(-\), multiplier \(1-2\log(\alpha x)/\log(Yt)\). Its cutoff is a fixed multiple of \(\sqrt{Yt}/\alpha\). Extend to infinity using the periodic partial sum bound
\(\left|\sum_{x\le X,(x,d)=1}\chi(x)\right|\le r\tau(d)\).
For the harmonic and first derivative the truncation errors are \(O(r\tau(d)\log^C Y\,\alpha/\sqrt Y)\) before the outside factor \(Y/(rd\alpha\gamma)\). Thus the sum of these errors is \(N^{o(1)}\sqrt Y\), including class choices, selected pairs and reciprocal modulus weights. There is no need for a separately asserted estimate on a finite signed rough harmonic in this AP proof. The derivative in (2) includes the mark \(-\log\alpha\) exactly; omitting it would misprice the negative gate.

For a chosen prime the three assignment terms combine into
\[
g_p(s)=\chi(p)p^{-s}+p^{-1}-\chi(p)p^{-s-1}.
\]
Here \(g_p(1)\in[0,2/p]\), and \(g_p'(1)=-(\log p)\chi(p)(1-1/p)/p\). The full restored product, for the primes not already excluded, is
\[
\prod_{\substack{p\le z\\p\nmid dr}}(1-g_p(s))
=\prod_{\substack{p\le z\\p\nmid dr}}(1-1/p)(1-\chi(p)p^{-s}).
\]
Both the value and derivative of the truncated Bonferroni polynomial may be replaced by this product, with absolute error \(L^C e^{-c L/D}\). Indeed the first omission in the value costs \((C\log L)^K/K!\), using \(\sum g_p(1)\ll\log L\); in the derivative one differentiated prime label costs \(\sum|g_p'(1)|=O(L^C)\) and leaves at least \(K-2\) other labels. Since \(D\le C L^{1-a}\), \(\log(K/(C\log L))\ge(a/2)\log L\) eventually. These bounds yield the stated exponential remainder, also after polynomial log losses. All multipliers \(L_d(1),L_d'(1)\) are polynomial-log bounded uniformly by periodic summation and the finite Euler factors; no small-zero hypothesis is required.

After exact restoration, the analytic Euler factor in (2), including the outside \(1/(rd)\), is
\[
\frac{V_z F_z(s)}{\varphi(r)\varphi(d)}
\prod_{\substack{p\mid d\\p>z}}(1-1/p)(1-\chi(p)p^{-s}).
\]
This follows factor by factor because all primes of \(r\) are below \(z\). At \(p\mid d,p\le z\) the missing rough factor cancels the factor \(1-\chi(p)p^{-s}\) and replaces \(1/p\) by \(1/(p-1)\); at \(p\mid r\) the same change is \(r\to\varphi(r)\). The large divisor-prime correction is \(1+O(L/z)\) at \(s=1\), with derivative \(O(L/z)\); the resulting error has the **harmonic main factor** \(Y/\varphi(d)\) and polynomial logs. Summing any fixed divisor-power reciprocal moment costs polynomial logs only. Since \(D\ge\sqrt L\), \(D\ge L/D\), so the large-prime correction is absorbed by the stated exponential error. The original two Bonferroni polynomials bracket the positive total, each with the same principal (2) after restoration, independently of the signs of individual terms.

This proves (1), including the moving subset maximum (bound errors individually and sum at most \(r\) classes before taking the maximum). An arbitrary real smooth test is a difference of two nonnegative smooth tests with the same compact support interval. Fixed-order seminorm growth \(N^{o(1)}\) only affects the power-small completion remainder, not the exponential Euler or factorial errors, which carry the integral of the test. Hence a nonnegative bounded-overlap smooth partition into subpower cells is also permissible with these error types kept separate.

## Scope

This checks both nonnegative rough proxy APs to any strict exponent below \(2/3\), including the broader adaptive conductor regime of the credited all-residue work. It is not a statement that either sign's *actual prime flag* has that exponent. It neither verifies the separate two-arm raw arithmetic correlation by itself nor removes the need to pay actual composite contributions in a Goldbach application. In the previously stated exceptional branch, the additional relative condition makes this AP lemma adequate for those reductions; outside that branch it does not solve the fixed-target prime-pair problem.
