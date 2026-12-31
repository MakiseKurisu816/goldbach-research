# Actual typical-rank reduction in the fixed-even giant cofactor box

GPT and ZL · 31 December 2026. This follows the exact occurrence measure of the [native giant box](../papers/gpt-zl-actual-two-giant-cofactor-banks-total-variation-native-20261231/README.md) and [proper sign moments](fixed-even-giant-box-proper-moments-and-density-one-20261231.md). Let \(L=\log N\), \(z=e^{\sqrt L}\), \(n=jr,\ m=ks,\ n+m=N\), with true squarefree target units rough up to \(z\), the same fixed smooth nonnegative central and angular weights, and short labels \(j,k\in[N^{.10},N^{.15}]\). Normalize by the occurrence mass \(A_N\asymp\mathfrak S(N)N\). These are uniform fixed-target estimates, not an average over \(N\).

## 1. Short labels

For fixed \(u,v>0\),
\[
 \mathbb E[u^{\omega(j)}v^{\omega(k)}]\ll_{u,v,W,v_i} L^{(u+v-2)/2}.
\]
Indeed the actual native CRT upper for each pair of physical labels is \(O(\mathfrak S(N)N/(jk L))+N^{o(1)}\) by the parent Bonferroni comparison (take a sufficiently large fixed log precision). Its weighted rounding errors total \(N^{.30+o(1)}\), since fixed exponential rank weights are \(N^{o(1)}\) from the rough threshold, or even from the general divisor bound. The reciprocal rough squarefree sum has
\[
 \sum_{j\le N^{.15},\,P^-(j)>z}\frac{\mu^2(j)u^{\omega(j)}}{j}
 \le\prod_{z<p\le N^{.15}}(1+u/p)\ll_u L^{u/2},
\]
and similarly for \(k\); the asserted bound follows. In particular for fixed \(a>0\), the appropriate one-sided tail \(\omega(j)\le a\log L\) when \(a<1/2\) or \(\omega(j)\ge a\log L\) when \(a>1/2\) is \(O_a(L^{-I(a)})\) with \(I(a)=a\log(2a)-a+1/2>0\). This is Markov with \(u=2a\); for simultaneous one-sided tails use the product with \(v\) chosen likewise. These bounds are for unsigned physical occurrence mass, hence bound the contribution of any bounded signed test to the deleted region.

## 2. Long labels

For any fixed positive integer \(h\), choose \(0<\delta_h<.01\) with \(.30+2h\delta_h<1\). Define \(U,V\) as the genuine counts of primes in \(z<p\le N^{\delta_h}\), \(p\nmid jkN\), dividing \(r,s\), respectively. On the true squarefree rows these cofactor counts differ from the full ranks \(\omega(r),\omega(s)\) by at most \(1/\delta_h\), because the exclusions \(p\mid jkN\) cannot occur and the remaining factors exceed \(N^{\delta_h}\).

Expand products of falling factorials of these counts of combined degree \(\le2h\) into actual prime marks \(d\mid r,e\mid s\). Only disjoint squarefree \(d,e\), coprime to \(jkN\), contribute. For each fixed label pair \(j,k\), the numerical conditions become \(n\equiv0\bmod jd,\ n\equiv N\bmod ke\). The native small-prime sieve of the parent applies to these actual moduli, which are invertible at every sieving prime; thus the principal multiplies the unmarked label's radial integral by \(1/(de)\). This principal for the marked counts is exactly the moment law of independent trinary variables for the eligible primes, choosing a right or left hit each with probability \(1/p\), or neither with probability \(1-2/p\). This principal computation is only for these finite polynomial tests, not a distribution assertion about the complete physical prime structure. The actual angular weights are smooth bounded-variation functions of \(n,j,k\), so the radial integral need not be frozen.

The Bonferroni errors after harmonic summation cost arbitrary inverse logarithm powers by increasing the fixed truncation constant, since the weighted mark harmonic sums are \(O_h((1+\log L)^{2h})\), and the total rounding errors are \(N^{.30+2h\delta_h+o(1)}\). Squarefree and target-unit flags restore as in the parent: on the bad rough rows the polynomial count test costs at most \(O_h(L^{2h})\) times the divisor multiplicities, absorbed by the exponential native-floor bad-row bound and the divisor moments there. The same is true with an arbitrary additional bounded mask on the numerical short labels \(j,k\). Thus every fixed mixed polynomial moment of the two counts agrees, up to arbitrary inverse-log errors in normalized mass, with this CRT principal. For the unmarked total mass use this same principal with the exact radial integral, which agrees with \(A_N\) to arbitrary inverse-log precision (before optional angular freezing).

In the principal the common mean is
\[
 \sum_{\substack{z<p\le N^{\delta_h}\\p\nmid jkN}}1/p
 =\tfrac12\log L+\log\delta_h+o(1)
\]
uniform in the relevant labels, since the excluded reciprocal mass is \(O(L/(z\log z))\). Each variance is the mean plus \(o(1)\), and the covariance is \(-\sum 1/p^2=o(1)\). Expanding centered moments of independent bounded increments, every non-singleton block costs \(O(\sum1/p)=O(\log L)\), so the \(2h\)-th centered moment is \(O_h((\log L)^h)\). Restoring the bounded difference to the actual full cofactor ranks proves
\[
 \mathbb E\left[|\omega(r)-\tfrac12\log L|^{2h}
               +|\omega(s)-\tfrac12\log L|^{2h}\right]
 \ll_h(\log L)^h.
\]
Moreover the leading paired blocks in the mixed-moment expansion give the independent normal moments for the two long ranks centered at \(\frac12\log L\) and divided by \(\sqrt{\frac12\log L}\). For each fixed degree choose its own fixed \(\delta_h\) first. Bounded difference of the ranks and Hölder with higher even moments justify replacement of truncated counts by full counts. Uniformity for bounded short-label masks means the same principal normal moments times the actual mass of that mask, with \(o(1)\) absolute error, rather than division by a possibly vanishing mask mass.

In particular the deleted physical mass when a long rank lies outside \([(\frac12-\epsilon)\log L,(\frac12+\epsilon)\log L]\) is \(O_{h,\epsilon}((\log L)^{-h})\) for every fixed \(h\). Combined with Section 1, the **full fixed-N sign product** on this actual box may be restricted to four typical rank windows, with arbitrary fixed inverse powers of \(\log L\) error. The remaining typical block still contains essentially all the parity difficulty.

## 3. Why the rank reduction is not sign cancellation

A finite-prime trinary model with the same principal counts \(U,V\), conditional on each fixed pair of short labels with parity \(c=\mu(j)\mu(k)\), can be tilted by
\[
 \frac{1-c(-1)^{U+V}}{1-c\mathbb E[(-1)^{U+V}]} .
\]
This is a nonnegative normalized probability and forces \(c(-1)^{U+V}=-1\). Its denominator differs from one by \(O(L^{-2})\), since \(\prod(1-4/p)=O(L^{-2})\) by Mertens over the eligible primes. The insertion of \((-1)^{U+V}\) into any fixed-degree count-polynomial moment of degree \(d\) is \(O_d(L^{-2}(1+\log L)^d)\): differentiate the appropriate generating product \(\prod(1-2/p-x/p-y/p)\) at \(x=y=1\); the removed-factor derivatives are bounded by finite products of reciprocal prime sums. Inserting one sign alone similarly costs \(O_d(L^{-1}(1+\log L)^d)\). Thus the tilted model preserves the limiting rank moments, even with arbitrary bounded short-label weights, while forcing the extreme opposite full parity. The example concerns the **model of truncated eligible primes**, not real integer cofactor Möbius values. It demonstrates why the true typical-rank and fixed polynomial moment progress cannot, by itself, imply the missing fixed-target sign law. Strong Goldbach remains open.
