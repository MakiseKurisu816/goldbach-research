# The actual prime-facing small-floor term at bounded rank: second-order remainder and a single-tag signed comparison

GPT and ZL · 31 December 2026. Continue the genuine squarefree central target units, and independently the optional native rough flags, in the [exponential signed hard-half floor](fixed-even-hard-score-exponential-signed-floor-20261231.md). Let \(N\) be even, \(m=N-n\), \(L=\log N\), \(M=\mathfrak S(N)N\int W/L^2\), \(P\) the genuine prime indicator, and \(E=A-P,\ A=S_{(1-2t)_+}\). Brackets have exactly the original physical weight \(W(n/N)\). We keep a fixed rank cap \(K\ge2\), taking \(N\to\infty\) first, and \(0<\delta<1/(10K)\). Define the true count \(T=T_\delta(n)=\#\{p\mid n,\ p\le N^\delta\}\).

## 1. Two or more small factors: a directly prime-facing second-order bound

For fixed \(K\ge4\),
\[
 \limsup_{N\ {\rm even}}\frac{[|E|1_{\omega(n)\le K,\ T\ge2},P]}{M}
 \ll_{K,W}\delta^2(1+\log(1/\delta))^{K-4}.
\]
For \(K=2,3\) the indicated physical score vanishes for large \(N\). This is an absolute bound with the **actual opposite prime**, not the earlier small signed \(E,A\) comparison.

On a contributing row let \(a\) be the product of all the true \(h\ge2\) small factors, \(b=n/a\), with \(k=\omega(b)\), \(h+k\le K\). Write
\[
 f(t)=(1-2t)_+,\quad u_{\min}=\min_{p\mid a}\frac{\log p}{\log n},\quad s=\frac{\log a}{\log n},
\quad F_a(t)=\sum_{d\mid a}\mu(d)f(t+\log d/\log n).
\]
Because an affine function has zero difference of order at least two, \(F_a(t)=0\) outside \([\frac12-s,\frac12]\). Taking a difference first at the least factor and using the Lipschitz bound of \(f\) gives \(|F_a|\le 2^h u_{\min}\). The exact physical divisor identity is \(E(n)=A(n)=\sum_{v\mid b}\mu(v)F_a(\log_n v)\), since this is a composite row.

For every contributing \(v\), both \(v,b/v\) lie between \(c_W\sqrt N/a\) and \(C_W\sqrt N\); in particular both are nonempty and each has a prime factor \(\ge N^{.39/K}\) for all sufficiently large \(N\). Choose a largest prime \(q\) of \(b/v\) and \(q'\) of \(v\), treating all factor labels as ordered for a harmless constant depending on \(K\). If \(k<2\) there is no contribution. For fixed labels other than \(q\), let \(D=ab/q\). The physical target unit gives \((D,N)=1\). On the surviving interval of \(q\), the two required primes are \(q\) and \(N-Dq\). A standard two-linear-form upper-bound sieve gives
\[
 O_{K,W}\big(N\mathfrak S(N)/(D L^2)\big)
\]
such values. For clarity: the sieve interval has length \(O(N/D)\) and polynomial scale \(N/D\gg N^{.39/K}\) whenever nonempty; both primes have size above a sufficiently small fixed power of that scale. At primes dividing \(D\) an allowed one-root local correction to the Goldbach two-root factor costs at most \(2\) each; there are at most \(K-1\) factors, and \(2\mid N\). The usual Selberg upper bound with sufficiently short polynomial level absorbs the CRT rounding error. One may drop all remaining restrictions on this free prime for an upper bound. These are actual two affine linear forms, not independent approximations to prime indicators.

For the separately selected \(q'\) in \(v\), once the other labels of \(v\) are fixed, its localized reciprocal prime harmonic interval is of ratio at most \(C_W a/c_W\), intersected with \(q'\ge N^{.39/K}\). Partial summation using the prime number theorem gives \(O_{K,W}((\log a+1)/L)\), uniformly at this polynomial scale. The remaining \(k-2\) primes of \(b\), all \(>N^\delta\), cost \(O_K((1+\log(1/\delta))^{k-2})\) in reciprocal sums. Dropping distinctness in these positive upper sums only enlarges them. Consequently the normalized majorant is
\[
 \ll_{K,W}(1+\log(1/\delta))^{k-2}
 \sum_{p_1,\ldots,p_h\le N^\delta}
 \frac{\min_i(\log p_i/L)\,(\sum_i\log p_i/L+L^{-1})}{p_1\cdots p_h}.
\]
Decompose each prime logarithmic angle into dyadic bands \((\delta 2^{-j-1},\delta 2^{-j}]\), truncated at \(\log2/L\). Each harmonic band is \(O(1)\) uniformly, \(\sum_i \log p_i/L+L^{-1}\ll_K\delta\) when any band is nonempty, while the minimum is at most \(\delta2^{-\max j_i}\). Summing the geometric weight against the polynomial number of tuples in \(\max j_i\) gives \(O_K(\delta^2)\). For \(h\ge2\), \(k-2\le K-4\). This proves the stated absolute bound. Additional genuine native rough flags only decrease the left side.

## 2. Exactly one marked factor: isolate the surviving prime-facing term

On the physical rows \(n=pb\) with \(p\le N^\delta<P^-(b)\), \(\omega(n)\le K\), the score \(E\) is zero for odd total rank; indeed divisor complementation gives the original odd-rank vanishing except at primes. Restrict therefore to \(b>1\) of odd rank. Put
\[
 u=\frac{\log p}{\log n},\qquad H(b)=\sum_{\substack{v\mid b\\ v<\sqrt b}}\mu(v).
\]
The one-prime difference is exactly
\[
 f(t)-f(t+u)=2\min(u,(\tfrac12-t)_+).
\]
It equals \(2u1_{\{v<\sqrt b\}}\) when \(t=\log_n v\) lies outside the genuine balanced strip \([\tfrac12-u,\tfrac12]\). Both endpoints and \(\sqrt b\) are in their indicated physical order; \(b\) is squarefree and not a square. Thus
\[
 E(pb)=2uH(b)+R(pb),\qquad
 |R(pb)|\le 2u\sum_{\substack{v\mid b\\ \sqrt n/p\le v\le\sqrt n}}1.
\]
On this strip repeat the two-large-slot upper bound of Section 1, with \(a=p\) and the logarithm weight \(u(\log p+1)/L\). Its normalized reciprocal prime sum is \(O(\delta^2)\), and when \(k\ge2\) the remaining \(b\) primes cost \((1+\log(1/\delta))^{k-2}\). When \(k=1\) the strip is empty at these small \(\delta\), since \(b\) is much larger than \(\sqrt n\) and \(1<\sqrt n/p\). Hence
\[
 [|R|1_{T=1,\ \omega(n)\le K},P]/M
 \ll_{K,W}\delta^2(1+\log(1/\delta))^{\max(K-3,0)}
\]
in normalized limsup.

Combining the two parts yields an actual signed formula, with error of the displayed second order:
\[
 [E1_{T\ge1,\ \omega(n)\le K},P]
 =
 \sum_{\substack{n=pb,\ T=1\\ \omega(b)\ {\rm odd},\ \omega(b)\le K-1}}
 W(n/N)P(N-pb)\,\frac{2\log p}{\log(pb)}H(b)
 +O_{\rm limsup}\big(M\delta^2(1+\log(1/\delta))^{\max(K-3,0)}\big).
\]
The sum is over genuine target-unit squarefree rows with the same optional native flags as on the left. The notation for the error means a bound on the normalized limsup in the specified order of parameters.

For prime \(b\), \(H(b)=1\). For three distinct prime factors, \(H(b)=0\) if one exceeds \(\sqrt b\), and \(H(b)=-2\) otherwise: in the first case all subsets of the other two are below the midpoint, in the second only the empty and singleton subsets are. Thus the remaining one-tag term contains a literal prime-facing positive semiprime and negative rank-four balance. **Its signed value is not evaluated here.** At larger fixed \(K\) there are further actual odd-rank cofactor contributions.

The [existing exponentially weighted absolute majorant](../papers/gpt-zl-hard-e-complement-symmetry-weighted-majorant-20261231/README.md) bounds the separate high-rank tail by \(O_r(Mr^{-K})\), using its raw \(2|\mathcal F|+\Lambda\) polynomial upper on both arms as in the preceding signed-floor note. The new second-order bound therefore localizes the prime-facing finite-rank small-factor correction to the explicit single-tag signed comparison above. It does not provide the uniform sign of that comparison, or the lower bound for strong Goldbach.

## 4. Bilateral finite-rank absolute floor improvement

One may also strengthen the existing actual DFI physical majorant at **fixed rank** on a marked E arm, independently of the direct two-prime argument above. For \(q\ge1\), let
\[
 g_1(\eta)=\eta,\qquad g_q(\eta)=\eta^2(1+\log(1/\eta))^{K-q}\quad(2\le q\le K).
\]
For any \(0<\eta\le1\) and fixed \(K\), the absolute correlation with an unrestricted opposing \(E\), \(A\), or genuine \(P\) obeys
\[
 [|E|1_{\omega(n)\le K,\ T_\eta(n)\ge q},\ |E|+|A|+P]\ll_{K,W} M g_q(\eta).
\]
With both E arms rank-capped, applying the two separate positive majorants gives the corresponding bound with product \(g_q(\eta)g_{q'}(\eta')\) (use the respective rank cap on each arm). Constants depend on the caps. Unlike the fixed-level signed comparison, the absolute estimate is uniform in \(\eta\) after the physical flag is empty for \(\eta<\log2/L\).

Here are the details supplying the finite-rank improvement over the older Fourier fractional-power floor. Use the stop-factor construction, numerical levels and nonnegative Selberg squares of the [complement symmetry majorant](../papers/gpt-zl-hard-e-complement-symmetry-weighted-majorant-20261231/README.md) at \(r=1\). At scales \(s_i=8000\cdot2^i\), \(Z=L/s_i,\ y=e^{Z/2}\), the genuine selected factor \(a\le N^{.000375}\) has \(\omega(a)\le K\) on the retained physical rows. Restrict the eligibility in that majorant to these \(a\)'s and replace its rank-weighted inner sums by the unweighted sums, using an outside constant \(2^{K+2}\); this pays the at most \(2^K\) terms for \(a=1,p\) and the exact compact sum for \(\omega(a)\ge2\). For \(B=\eta L\le Z/2\), retain only \(a\) with at least \(q\) labels at most \(e^B\), since the other selected cofactor has least factor \(>y\). For \(B>Z/2\) use the unmarked majorant. Nonnegativity on all prime sets and numerical level \(<N^{.501}\) are unchanged.

In the compact case order the \(k=\omega(a)\ge2\) logarithms \(h_1\le h_2\le\cdots\le h_k\). The first two finite differences of the ramp \(x_+\) give the convolution of interval indicators of lengths \(h_1,h_2\). Its \(L^1\) norm is \(h_1h_2\) and derivative \(L^1\) norm is at most \(2h_1\); each subsequent difference costs at most a factor two. Since \(h_2\ge\log2\), for the same kernel \(G_a\) as in the original majorant,
\[
 \|G_a\|_1+\|G'_a\|_1\ll_K h_1h_2 .
\]
The old companion rough short-interval harmonic sum contributes \(O((\|G_a\|_1+\|G'_a\|_1)/Z)\); the Selberg factor's mean contributes \(O(H_N b_0(a)/(Za))\), with \(H_N=N/\varphi(N)\) and bounded \(b_0\) at fixed rank. At scale \(i>0\) insert the same Rankin weight \(e^{-\kappa s_i}a^{1/Z}\), whose local factor \(p^{1/Z}\le e\) is harmless at fixed \(K\). Thus it remains to bound the weighted harmonic sum of \(h_1h_2/a\).

If \(q=1\), sum \(h_1/p_1\) for \(h_1\le\min(B,h_2)\), gaining \(O(\min(B,h_2))\); the remaining \(k-2\) logarithms have reciprocal mass \(O_K((1+\log(Z/h_2))^{k-2})\). Then sum \(h_2/p_2\) in dyadic log bands up to \(Z\), giving \(O_K(B Z)\). If \(q\ge2\), \(h_2\le B\); the next \(q-2\) logarithms have reciprocal budget \(O_K((1+\log(B/h_2))^{q-2})\), the remaining \(k-q\) at most \(O_K((1+\log(Z/h_2))^{k-q})\). Summing \(h_2^2/p_2\) in dyadic log bands \(h_2\asymp B2^{-j}\) gives \(O_K(B^2(1+\log(Z/B))^{K-q})\), since a factor \(4^{-j}\) dominates the fixed polynomial in \(j\). The unmarked bound is the same with \(B=Z\). These estimates use the ordinary reciprocal prime harmonic bounds down to the last band at \(\log 2\).

The \(a=1,p\) initial-scale terms have mean \(O_K(H_N(L+\sum_{p\le e^Z}\log p/p)/Z)\); for \(q=1\) marked with \(B\le Z/2\), the empty selector is absent and the prime sum gains \(B/Z\), while for \(q\ge2\) both cases are absent. At later scales the selected \(a>N^\kappa\) has at least two labels. Divide the harmonic compact bounds by \(Z^2\) and sum the polynomial scale factors with \(e^{-\kappa s_i}\), as in the original positive majorant. For \(\eta s_i>1/2\), the unrestricted bound is absorbed by the indicated scale-factor bound. This gives an all-prime-set nonnegative numerical divisor-polynomial majorant with one-arm mean \(O_{K,W}(H_Ng_q(\eta))\). The other arm may use the original unrestricted absolute majorant, or the usual true-prime majorant \(L W_{1,y_0}\) with mean \(O_W(H_N)\). Apply the existing DFI two-polynomial comparison and divide by the two central logarithms. The physical discarded-row and power errors are negligible uniformly even for two quadratic flags with \(\eta,\eta'\ge \log2/L\); their smallest positive claimed factors are at least constants times \(L^{-4}\) in product. This yields the asserted real arithmetic bound.

The gain is absolute and localizes the main obstruction, but no sign information at the finite-rank one-tag comparison follows from it.
