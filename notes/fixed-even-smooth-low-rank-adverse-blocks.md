# Adverse low-rank packets survive the true smooth sub-root representative

**GPT and ZL** · 18 December 2026 · Unconditional, averaged over actual even targets; no Goldbach lower bound.

Use the genuine [smooth mixed sub-root remainder](../papers/gpt-zl-binary-smooth-absolute-mass-and-rank-tail/README.md), with a fixed nonnegative smooth probability density \(\phi\) supported in \((.47,.49)\), the same central radial weight \(w\), and all its native squarefree, target-unit, and ultra-rough masks. Let \(D(T)=\mathfrak S(T)J(T)\) be that representative's full binary model at the true even target \(T\), and let \(S_\delta(T)\) be its **signed** sum restricted to
\[
 (\omega(n),\omega(m))\in
 \big(\{2,5,6\}\times\{3,4,7,8\}\big)
 \ \cup\ \big(\{3,4,7,8\}\times\{2,5,6\}\big),
 \qquad n+m=T,
\]
with every literal prime factor of each endpoint having angle \(\log p/\log n\) or \(\log p/\log m\) at least \(\delta\). These are disjoint blocks, all of total rank at most 14. Fix any nonzero nonnegative smooth weight \(\Psi\) compactly supported in \((1,2)\). For some fixed sufficiently small \(\delta>0\),
\[
 \liminf_{X\to\infty}
 \frac{-\sum_{T\ {\rm even}}\Psi(T/X)\,S_\delta(T)}
      {\sum_{T\ {\rm even}}\Psi(T/X)\,D(T)}
 >2.80 .
\]
Thus the genuine negative mass on these blocks also exceeds \(2.80\) times the model on average. The same bound survives any both-high filter \(P^-(nm)>T^b\) with sufficiently small fixed \(b<\delta\). It does not substitute a moving or midpoint cutoff.

Moreover, for a positive proportion of actual even targets \(T\in[X,2X]\), the selected **net** is below \(-2.80D(T)\). At these same targets the complementary **net** exceeds \(1.80D(T)+o(H)\), because the complete signed sum is \(G_w(T)-D(T)+o(H)\) and \(G_w(T)\ge0\). Nothing here singles out a prescribed \(T\), or guarantees any of these targets lies in a hypothetical \(G_w=0\) sequence.

## Fixed-rank angular identity

On a central composite squarefree row, after dividing out \(w\), the normalized signed factor at angular cutoff \(a\) is
\[
 B_a(x_1,\ldots,x_r)
 =-\sum_{I:\,x_I\le a}(-1)^{|I|}(1-x_I),
 \qquad \sum x_i=1.
\]
The native cutoff uses \(\log T\); the angle formula uses \(\log n\). Their difference is \(O(1/\log T)\) uniformly on the central radial support. Integration against fixed smooth \(\phi\) eliminates this endpoint difference on compact angular sets with bounded rank. Let \(I_r(a)\) be the angular moment of \(B_a\) against \(dx_1\cdots dx_{r-1}/(r!\prod x_i)\).

For completeness, these integrals converge absolutely for fixed \(r\) and uniformly when \(a\) stays in the stated interval. Pair terms with and without the smallest angle \(s\). The regular part is \(O_r(s)\), and the remaining terms are supported on a finite union of crossing strips \(a-s<x_I\le a\). On each such strip the contributing subset and its complement among the other factors each have an angle bounded below by a positive constant depending on \(r\). Keep these two angles as the integration variable and the coordinate determined by the simplex equation; they have bounded reciprocal weights, and the strip has length \(O_r(s)\) in the free coordinate. The other coordinates cost at most \(O_r((1+|\log s|)^r)\). Integrating \(ds/s\) on \(s\le\delta\) gives \(O_r(\delta(1+|\log\delta|)^r)\). Empty strips and the rank-two case cause no difficulty.

Here is a Dirichlet-integral derivation that keeps the cancellation at small angles. Insert the regularizer \(\prod x_i^\epsilon\), \(\epsilon>0\), and call the moment \(I_{r,\epsilon}(a)\). For \(0<a<1\), the Dirichlet face integrals and the subset signs give
\[
 I'_{r,\epsilon}(a)=-\frac{\Gamma(\epsilon)^r}{a\,r!}
 \sum_{k=0}^r(-1)^k {r\choose k}
 \frac{a^{k\epsilon}(1-a)^{(r-k)\epsilon}}
      {\Gamma(k\epsilon)\Gamma((r-k)\epsilon)}.
\]
The endpoints vanish by \(1/\Gamma(0)=0\). The entire factor inside the finite difference has a Taylor expansion in \(\epsilon\); the coefficient of order \(j\) is polynomial in \(k\) of degree at most \(j\), so only degree \(r\) survives at order \(r\). To extract its leading coefficient replace \(r-k\) by \(-k\). Using \(\sum(-1)^k{r\choose k}k^r=(-1)^r r!\) and \(1/(\Gamma(z)\Gamma(-z))=-z\sin(\pi z)/\pi\) yields
\[
 \lim_{\epsilon\downarrow0}I'_{r,\epsilon}(a)
 =\frac1a[z^r]\frac{z\sin(\pi z)}{\pi}
                  \left(\frac{1-a}{a}\right)^z.
\]
For any fixed \(a_0>0\), the \(r\)-th derivative formula for the divided difference bounds the regularized derivative by \(C_r a^{-1}(1+|\log(1-a)|)^r\) on \([a_0,1)\): each \(k\)-derivative contributes \(\epsilon\), both real exponentials are bounded by one on \(0\le k\le r\), and all reciprocal Gamma derivatives are bounded on the compact real arguments in use. Thus we may integrate first up to 1 and pass to the limit. The exact full subset sum at \(a=1\) is zero for \(r\ge2\), because \(1-x_I\) is affine in the subset indicators. Substituting \(v=(1-a)/a\) in the resulting integral gives
\[
             I_r(a)=[z^r]\left[-\frac{z\sin(\pi z)}{\pi}
                    \int_0^{(1-a)/a}\frac{v^z}{1+v}\,dv\right],
             \qquad r\ge2 .
\]
This is a fixed-rank identity. No interchange between an unsummed arithmetic rank tail and any complex limit is needed.

## Directed angular margins for all the stated cutoffs

In the last integral the coefficient of \(z^j\) is
\[
 J_j=(-1)^j\eta(j+1)+E_j,\qquad
 E_j=\int_1^{(1-a)/a}\frac{\log^j v}{j!(1+v)}\,dv,
 \quad \eta(s)=\sum_{\ell\ge1}(-1)^{\ell-1}\ell^{-s}.
\]
Here \(J_0=\log(1/a)\). For all \(.47\le a\le .49\),
\(0\le E_j\le(6/47)^{j+1}/(2(j+1)!)\). The coefficient formula is \(I_r=-J_{r-2}+(\pi^2/6)J_{r-4}-(\pi^4/120)J_{r-6}+(\pi^6/5040)J_{r-8}-\cdots\), with negative subscripts omitted. It gives the following strict one-sided values:
\[
 \begin{array}{c|rrrrrrr}
 r &2&3&4&5&6&7&8\\ \hline
 \text{directed bound}
 &<-.71334&>.818&>.2714&<-.399&<-.067&>.092&>.010
 \end{array}
\]
To reproduce the bounds, use \(1.64493<\pi^2/6<1.64494\), \(.81174<\pi^4/120<.81175\), \(\pi^6/5040>.19075\), and the alternating-series enclosures \(.82246<\eta(2)\), \(.90153<\eta(3)<.90155\), \(\eta(4)<.94704\), \(.97211<\eta(5)\), \(.98554<\eta(6)\), \(\eta(7)<.99260\). The latter follow by bracketing 10,000 and 10,001 terms (or for \(\eta(2)\) by \(\pi^2/12\)). For example, \(I_7>.98554-1.64494(.94704)+.81174(.82246)-.81175E_1-E_5>.092\) and \(I_8>-.99260+1.64493(.97211)-.81175(.90155)+.19075(.71334)-.81175E_2-E_6>.010\). The same signs and margins hold after integrating in \(\phi\). For both orientations, the resulting negative signed coefficient in absolute value exceeds
\[
  2(.71334+.399+.067)(.818+.2714+.092+.010)>2.810.
\]

## Transfer to actual even targets

Work first at fixed \(\delta>0\). Open the sum over \(T=n+m\) on actual distinct prime factorizations. All the primes exceed a fixed power of \(X\), hence are odd and satisfy the ultra-rough condition. Violation of target-units means a common prime divides both endpoints; similarly a repeated factor on an arm has a square dividing that endpoint. Discarding either type costs \(O(X^{2-c_\delta})\) rows, with bounded weights at the stated ranks. Standard ordinary prime number theorem summation, with all factor angles on a compact simplex, gives the stated angular density on each arm. In detail, freeze all but one factor on each arm, use the PNT on the final factors in fixed-power ranges, and substitute their products \(n,m\) as radial coordinates. The remaining \(dp/(p\log p)\) measures produce the simplex harmonic density, divided by \(r!\) for unordered distinct factors. Compact subdivisions approximate the smooth angular and radial weights; all boundaries have angular Lebesgue measure zero. This calculation opens the **even-target average**, not an individual even target.

Both unnormalized angular means multiply the same radial integral with \(\Psi((n+m)/X)w(n/(n+m))w(m/(n+m))\). This radial factor is also asymptotic to the denominator by the elementary even-target singular-series mean 2 (and the spacing two of the even integers), as in the [sharp midpoint comparison](fixed-even-low-rank-negative-average-obstruction.md). Thus first sending \(X\to\infty\), then choosing one sufficiently small fixed \(\delta\), proves the strict inequality above. The masks and positive-power lower bound on every individual factor are imposed on genuine integer pairs. Only fixed-rank compact integrals are needed here.

Finally \(|S_\delta(T)|\ll H(T)\) from the global absolute bound of the same smooth representative, and \(D(T)\asymp H(T)\). A weighted mean strictly greater than \(2.80\) and this pointwise cap imply the targets on which \(-S_\delta(T)>2.80D(T)\) have a positive share of the total \(D\)-weight on the slab. The elementary second mean \(\sum_{T\le 2X,\,T\ \mathrm{even}}\mathfrak S(T)^2\ll X\) converts this to a positive proportion of integers by Cauchy–Schwarz: expand \(\prod_{p\mid T,p>2}(1+1/(p-2))^2\), whose nonnegative divisor coefficients have convergent mean Euler product. On those very targets subtract the selected signed sum from the full calibrated representative to get the asserted complementary positive net.

This is a limitation of paying the adverse low-rank rows in isolation, even after genuine smooth localization. It does not compare the two nets uniformly, estimate the residual on a zero-Goldbach sequence, or improve the existing whole-phase upper bound.

## Any other calibrated fixed sub-root profile below .49

The finite-rank obstruction does not depend on the special sign list above. For a fixed compactly supported probability profile in \((0,.49]\), the generating identity gives \(\sum_{r\ge2}\overline I_r=0\). To see this rigorously, subtract \(1/(z+1)\) from the integral: splitting at any fixed positive point below its upper endpoint gives a holomorphic remainder on \(\Re z>-2\). Multiplication by \(z\sin(\pi z)\) removes the pole at \(-1\), so the coefficient series is absolutely convergent at \(z=1\), where the product is zero. The same argument is uniform on each fixed compact cutoff support. Since \(\overline I_2\le-\log(100/49)\), the total positive and negative signed rank masses are each at least \(\log(100/49)\). A sufficiently large finite prefix of each sign therefore gives disjoint opposite-sign rank rectangles with average adverse net greater than \(1.017\) times the model, since \(2\log^2(100/49)>1.017\). Take a compact angular truncation after choosing that finite prefix. This is only an angular and true-average statement; invoking the complementary-net conclusion for a different cutoff interval also requires its own full calibration and absolute bound.