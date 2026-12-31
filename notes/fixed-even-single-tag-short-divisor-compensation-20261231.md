# Actual single-tag hard-even short-divisor cancellation with an explicit matched signed bank

GPT and ZL · 31 December 2026. This opens the real one-small-prime sector of the [prime-facing hard-even reduction](fixed-even-prime-facing-small-factor-linearization-20261231.md) with no factor-rank cap. Same central smooth nonnegative \(W\), \(N\) even, \(L=\log N\), \(M=\mathfrak S(N)N\int W/L^2\), genuine squarefree target-unit rows and opposite prime \(P(N-n)\). Optional native rough flags are retained separately by requiring \(p>\exp\sqrt L\) below.

Write \(n=pb\) with \(p\le z=N^\delta<P^-(b)\), so \(n\) has exactly one prime at most \(z\). Let \(0<\delta<\alpha\), \(\gamma>0\) satisfy \(\alpha+\delta+\gamma<1/2\), and \(s=\gamma/\delta\) sufficiently large. Define the actual signed **divisor-occurrence** subtotal
\[
 C_\alpha=\sum_{n=pb}W(n/N)P(N-n)\frac{2\log p}{\log n}
             \sum_{\substack{d\mid b\\d\le N^\alpha}}\mu(d).
\]
The exact unrestricted hard score on these rows is
\[
 E(pb)=\sum_{d\mid b}\mu(d)\,2\min\big(\log_n p,(1/2-\log_n d)_+\big).
\]
This follows from the literal one-prime difference of the hard tent; on the central support the coefficient is identically \(2\log_n p\) for \(d\le N^\alpha\), by the strict parameter margin. Thus \(C_\alpha\) is an actual part of the hard score comparison with a true prime even without the rank truncation or the approximation at the halfway divisor.

**Theorem.** For fixed parameters as above, with \(\gamma_E\) Euler's constant, as \(N\to\infty\) along even integers,
\[
 \frac{C_\alpha}{M}=2e^{-\gamma_E}\rho(\alpha/\delta)
     +O_W((\alpha/\delta)e^{-c s})+o_{\alpha,\delta,\gamma,W}(1).
\]
Here \(\rho\) is the Dickman function, and the absolute constant \(c>0\) can be taken from the standard dimension-one fundamental lemma. The same argument gives for the actual \(d=1\) branch \(C_0/M=2e^{-\gamma_E}+O_W(e^{-cs})+o(1)\), and hence for the signed sum of \(1<d\le N^\alpha\),
\[
 (C_\alpha-C_0)/M=-2e^{-\gamma_E}(1-\rho(\alpha/\delta))
          +O_W((1+\alpha/\delta)e^{-cs})+o(1).
\]
For fixed \(\alpha,\gamma>0\) with \(\alpha+\gamma<1/2\), these are matched actual signed banks approaching \(+1.122918\ldots\) and \(-1.122918\ldots\) as \(\delta\downarrow0\) after \(N\to\infty\); the second branch is a **signed aggregate**, not a pure negative-row mass.

## 1. The actual opposite-prime progressions and roughness sieve

For each genuine tag \(p\), \((p,N)=1\), and \(z\)-rough squarefree divisor \(d\le N^\alpha\), \((d,N)=1\), put \(b=dc\). The free \(c\) must be \(z\)-rough. Temporarily remove its large square-divisor flags, to be restored below. Sieve \(c\) by squarefree coefficients supported on sieve moduli \(e\le N^\gamma\) with primes at most \(z\) outside \(N\). The prime being counted satisfies the literal progression
\[
 m=N-pdc\equiv N\pmod{pde}.
\]
The modulus \(pde\le N^{\alpha+\delta+\gamma}<\sqrt N\) is strictly inside the usual Bombieri–Vinogradov level. Local probabilities relative to the progression \(m\equiv N\bmod pd\) are \(1/(\ell-1)\) for \(\ell\nmid pN,\ell\le z\), \(1/p\) for \(\ell=p\) (the true modulus then contains \(p^2\)), and zero for \(\ell\mid N\). Denote by \(V_p(z)\) the product of their local survival factors. This depends on \(p,N,z\), but not \(d\). The [dimension-one linear sieve, including the fundamental lemma](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf) applies uniformly: its dimension condition follows from ordinary Mertens and the omitted primes only decrease the bounding product. The upper and lower sieve means are \(V_p(z)(1+O(e^{-cs}))\) after \(N\to\infty\) with fixed \(s\). In particular use the two bounds separately for the positive and negative \(\mu(d)\) arrays, rather than sifting a signed sequence as though it were positive.

The weighted prime distribution error is \(o(M)\): per final numerical modulus the possible decompositions \(p,d,e\) give at most fixed divisor powers, the standard sieve coefficients are bounded, and the radial prime weight \(W(n/N)2\log p/\log n\) has bounded supremum and total variation uniformly for central \(n\). Classical maximal Bombieri–Vinogradov and Cauchy absorb the divisor powers using the trivial progression upper \(O(N/q+1)\) and the fixed divisor harmonic moments (choose the inverse-log precision first). This is an actual moving target residue, covered by the maximum over all reduced classes. No beyond-half distribution or rank-conditioned prime law is used.

On the temporary rough rows, a repeated large prime \(q>z\) costs \(O(N/z+\sqrt N)\) bad integers; divisor multiplicities in the actual expanded \(p,d\) sums are absorbed by Cauchy and ordinary fixed divisor moments, yielding \(o(M)\). A repeated \(p\) was excluded by the rough free cofactor. A target-prime exception on the reflected central prime side can occur on only \(O(\log N)\) rows and likewise costs \(o(M)\); \(d\) and \(p\) are already required to be target units. Thus the computed score is on the original genuine support, and optional native roughness merely omits the small tags below its threshold. Replacing the radial logarithm denominators by \(L\) costs \(o(M)\) for fixed parameters, by the same upper sieve on the positive occurrence arrays. The resulting main is
\[
 (N\int W/L)
 \left(\sum_{\substack{p\le z\\p\nmid N}}
              \frac{2\log p}{L\varphi(p)} V_p(z)\right)
 \left(\sum_{\substack{d\le N^\alpha,\ P^-(d)>z\\(d,N)=1}}
              \frac{\mu(d)}{\varphi(d)}\right)
\]
with sieve error bounded by the corresponding absolute harmonic norm times \(O(e^{-cs})\).

## 2. Evaluate both true harmonic factors

All eligible \(p\) are odd since \(N\) is even. Directly from Mertens and the Goldbach local factors,
\[
 V_p(z)=(1+o_\delta(1))
 \frac{e^{-\gamma_E}\mathfrak S(N)}{\delta L}
 c_p,\qquad c_p=\frac{(p-1)^2}{p(p-2)}.
\]
This is uniform: the omitted target-factor correction above \(z\) has reciprocal sum at most \(L/(z\log z)\). The extra local ratio \(c_p=1+O(1/p^2)\) is bounded and its weighted reciprocal perturbation has convergent sum. Excluding \(p\mid N\) removes \(O(\log L)\) from the log-weighted prime harmonic sum (split at \(L^2\)); excluding \(p\le e^{\sqrt L}\) removes \(O(\sqrt L)\). Thus \(\sum_{p}2c_p\log p/(L\varphi(p))=2\delta+o_\delta(1)\) in both support choices.

The signed divisor harmonic sum tends to the Dickman function:
\[
 \sum_{\substack{d\le N^\alpha,\ P^-(d)>N^\delta\\(d,N)=1}}
       \frac{\mu(d)}{\varphi(d)}\longrightarrow\rho(\alpha/\delta).
\]
For fixed \(\delta,\alpha\), expand the squarefree terms into at most \(\lfloor\alpha/\delta\rfloor\) distinct genuine primes, use prime reciprocal Riemann sums in angles \(\log p/(\delta L)\ge1\), and divide ordered labels by their factorial. The \(1/\varphi(d)\) versus \(1/d\), repeated-label, and omitted large target-prime corrections are negligible uniformly using the fixed positive floor. The finite alternating simplex sum \(F(u)=\sum_{k\ge0}(-1)^k/k!\int_{\sum x_i\le u,\ x_i\ge1}\prod dx_i/x_i\), including the empty term, satisfies \(uF'(u)=-F(u-1)\), \(F=1\) for \(0\le u\le1\), hence \(F=\rho\). This differentiation follows by assigning the total boundary length \(\sum x_i=u\) to each of the symmetric labels. In particular the cumulative signed harmonic is not an assumption of factor independence on the reflected additive line: only the already evaluated arithmetic principal is being summed.

The absolute companion sum is \(O(\alpha/\delta)\) from the rough Euler product, and the tag factor divided by \(\mathfrak S(N)/L\) is bounded. The sieve error is therefore \(O_W(M(\alpha/\delta)e^{-cs})\), proving the assertions, including the \(d=1\) case and the matched signed bank.

## 3. Remaining genuine near-root sector

The estimate holds uniformly with an arbitrary bounded multiplier depending on \(p\), because all arithmetic progressions and the sieve and restoration errors above were summed absolutely before removing the true tag weight. In particular it also computes the tag-by-tag aggregate discrepancy in total variation with this error scale (choose its sign multiplier on each tag). For a fixed positive tag-angle subinterval \([a\delta,b\delta]\subset(0,\delta]\), the constant \(2e^{-\gamma_E}\) is simply multiplied by \(b-a\).

For any fixed \(B>0\) take \(s=C_B\log(1/\delta)\), \(\gamma=s\delta\), \(\alpha=1/2-(s+2)\delta\), with \(\delta\) sufficiently small. There is still the strict margin \(\delta\) below \(1/2\) for the sieve moduli. Because \(\rho(u)\le 1/\lfloor u\rfloor!\) (use \(u\rho(u)=\int_{u-1}^u\rho(t)dt\)), the clipped normalized signed subtotal is \(O_{W,B}(\delta^B)\) in limsup, choosing \(C_B\) large enough. Thus the full hard-score single-tag comparison with the actual reflected prime reduces, with this error, to true divisors \(N^\alpha<d\le\sqrt n\) in a near-half angular interval of width \(O_B(\delta\log(1/\delta))\), with the exact difference coefficient above.

This is an unbounded-rank, fixed-even arithmetic **signed deletion**, not just an absolute estimate or a result averaged over even targets. It does not evaluate the near-half remainder. The proof is for the unrestricted rough cofactor; restricting the divisor sum to odd or selected cofactor ranks before estimating it would not be justified. The exact full score vanishes on odd total composite rank, but its clipped constituent need not vanish there. The two matched occurrence banks therefore cannot be imported into an independently rank-capped or positive-row ledger without the missing correlation estimate. Strong Goldbach remains open.


## 4. Moving native singleton window

There is also a moving-floor corollary, using the previously proved [uniform rough reciprocal Perron prefix](fixed-even-flat-literal-singleton-law.md#3-signed-harmonic-and-literal-singleton-law), not an interchange of the fixed-\(\delta\) limits. Fix \(a>1\), let \(z_0=e^{\sqrt L}\) and \(Y=e^{a\sqrt L}\). Retain the genuine rows \(n=p b\) with \(z_0<p\le Y<P^-(b)\), and the same actual reflected prime. For every fixed \(B>0\) choose an integer \(T=\lceil C_B\log L\rceil\) large enough below, and set
\[
 D_*=N^{1/2-(T+3)a/\sqrt L}.
\]
Then the literal divisor subtotal with \(d\le D_*\) and coefficient \(2\log p/\log n\) is \(O_{a,B,W}(ML^{-B})\). For large \(N\) this coefficient is indeed the exact hard difference on that range.

To see this, use the adjacent native Bonferroni layers of orders \(T,T+1\) to sift the free \(b/d\) to \(Y\). The resulting actual moduli \(pde\) are at most \(D_*Y^{T+2}\le\sqrt N/Y\), hence weighted maximal BV applies with any fixed inverse-log precision. The absolute local next-layer error is bounded by
\[
 (\textstyle\sum_{\ell\le Y}2/\ell+O(1))^{T+1}/(T+1)!,
\]
which beats every prescribed inverse power of \(L\) by choosing \(C_B\) large. It remains negligible after all positive harmonic factors: absolute \(Y\)-rough \(d\) mass is \(O(\sqrt L)\), and the tag log-harmonic weight is \(O_a(L^{-1/2})\). Square and target-unit restorations lose arbitrary log powers since the prime floor is \(>z_0\), using the same physical tuple and divisor moment bounds as above. Keep the radial logarithm denominators **exact** in the principal (they do not depend on \(d\)); there is no need for an \(O(1/L)\) freezing error. With \(d\le D_*\in[N^{.48},N^{.51}]\), the signed harmonic sum with reciprocal \(1/\varphi(d)\) is arbitrary-log-small by the cited Perron prefix for \(\mu(d)/d\); the denominator correction is negligible because every selected prime exceeds \(Y\). The local survival factor is \(O_a(\mathfrak S(N)/\sqrt L)\) uniformly, and the remaining radial prime integral gives the claimed error. This is a signed deletion of the literal unbounded-rank divisor contributions for the native small-tag window, leaving \(D_*<d\le\sqrt n\) with logarithmic angular width \(O_{a,B}((\log L)/\sqrt L)\); no sign of that narrower actual residue is provided.
