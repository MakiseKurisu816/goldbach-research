# A genuine paired native bank with at least one rank above three

**GPT and ZL.** Keep the [flat midpoint detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md), its original native gates, weights, and one fixed even target \(N\). Put \(L=\log N\), \(z=e^{\sqrt L}\), \(\theta=L^{-1/10}\) and \(Z=N^\theta\). Fix \(\alpha,\beta>1\). On the first arm retain the actual rows having exactly one literal prime \(q\in(z,z^\alpha]\) and all remaining primes \(>Z\); on the second use \(r\in(z,z^\beta]\) and the same free floor. Let these restrictions of \(R\) be \(U_\alpha,U_\beta\). Their full joint signed mass is \((3600+o(1))(\alpha-1)(\beta-1)M/L\). We prove that the **actual signed population in which at least one arm has four or more prime factors** has lower
\[
 (4440-2880\log2+o(1))(\alpha-1)(\beta-1)M/L.
 \tag{1}
\]
All remaining signs, including possibly adverse high even ranks, are retained in (1). This is a subpopulation of the two-arm detector, not an addition to the complete singleton square, not a one-prime debit, and not Goldbach positivity.

## 1. The exact singleton square with the higher free floor

The [literal two-arm singleton calibration](fixed-even-flat-literal-singleton-law.md) applies with the free floor \(Z\) in place of \(z^\alpha,z^\beta\), **keeping the tag intervals unchanged**. Here are the changes needed to justify the different floors. For a true single tag \(q\), the divisor weight is the negative difference of \(C(v)\) and \(C(v+x)\), \(x=\log q/\log n\), on actual opened free divisors. Its derivative at zero is \(60x+O(x^2)\). In the actual two-root masks, \(q\) on its own arm is removable at the physical squareful cost, and the opposite root is impossible off the target; zero-mode restoration costs \(O(N L^C/z)\). Both mask products are at most \(Z^{K\log L+O(1)}=N^{o(1)}\). The true clipped edges and the smooth radial cell treatment give Poisson–Bettin–Chandee power saving with the same .975 exponent before small losses; no prime BV at this edge is assumed. The Bonferroni gap pays arbitrary log precision even on the absolute coefficients. Reciprocal harmonics now shift at \(-c/\log Z\), with height \(\exp(c_0\log Z)\), inside the standard zero-free region; the shifted-side decay is \(\exp(-c' L/\log Z)\), beating all fixed log powers. The reciprocal harmonic linear derivative and true two-root density cancel the two factors \(e^{\gamma_{\rm E}}\log Z\); higher derivatives lose a factor \(O(\log Z/L)=o(1)\). Thus the real paired main is
\[
 (3600+o(1))M
 \left(\sum_{z<q\le z^\alpha}\frac{\log q}{Lq}\right)
 \left(\sum_{z<r\le z^\beta}\frac{\log r}{Lr}\right)
      =(3600+o(1))(\alpha-1)(\beta-1)M/L .
 \tag{2}
\]
The true row units are kept; the negligible \(q,r\mid N\) harmonic terms in this display are restored only in the reciprocal main. Rank one gives \(R=0\) and can be omitted.

## 2. Absolute payment of the small negative-weight products

Set \(x=\log q/L,\ y=\log r/L\). For rank two the exact coefficient is \(O(x^2)\) since the smallest factor is the true tag \(q\). On rank three \(n=qpt\), \(p\le t\) primes. With the exact physical angles \(x',u',v'\) the flat coefficient is \(60x'u'v'(2(x'^2+u'^2+v'^2)-1)\). Since \(u'+v'=1-x'\) its negative part is \(O(x'^2)\); its absolute value is \(O(x')\). All central log ratios differ from their ordinary analogues by \(1+O_w(1/L)\), uniformly. Thus if both rows have ranks at most three and one is rank two or has negative rank-three coefficient, the product is bounded in absolute value by \(O(x^2y+xy^2)\).

Freeze \(q,r\) and, if using a rank-three factor on the small coefficient arm, also its actual smaller free prime \(p\). Leave the actual terminal prime of that arm and the opposite \(Z\)-rough integer cofactor for the two-form sieve. The coprime affine forms have central length \(\gg N^{.49}\): the smallest free prime is at most \(N^{.5+o(1)}\), and both tags are subpower. Sieve the rough cofactor to \(Z\) and the prime to a sufficiently small power of the progression length. This gives \(O_w(M/(\theta qr))\) without the medium factor, and \(O_w(M/(\theta qrp))\) with it. The usual short mixed Selberg upper follows by the positive two-root Euler normalization, now of size \(1/(\log Z\log N)\), with power-small rounding on those actual progressions. A shared prime among opposite frozen factors is impossible because it would divide the target. The \(p\) harmonic sum is \(O(1+\log(1/\theta))\), and the tag harmonic sums are bounded for fixed \(\alpha,\beta\). Thus this cost is \(O_{\alpha,\beta,w}(M L^{-3/2}\theta^{-1}(1+\log(1/\theta)))=o(M/L)\).

## 3. Both rank three and both coefficients positive

Write \(u=\log p/L,\ v=\log s/L\) for the two smaller true free primes. Put \(\delta=L^{-1/20}\). In the curved corner \(u+v>1-\delta\), both \(u,v\) are within \(O(\delta)\) of \(1/2\). The true positive product is \(O(xy\delta^4)\): with \(x'\) the tag angle, \(2\sum x_i^2-1=(1-2u')^2-4x'(1-u'-x')\le(1-2u')^2\). Freeze only \(q,r,p\), as above, so leaving \(s\) unmarked costs merely roughness. The \(p\) harmonic in this thin band is \(O(\delta)\), giving \(O(M L^{-1}\delta^5/\theta)=o(M/L)\) from the actual fixed-length sieve.

Outside the corner freeze all four literal factors \(q,p,r,s\), with \(D=qp,E=rs\). They are coprime across the two arms. The remaining primes are on \(Dt+Ew=N\), an affine integer line of scale \(X=N/(DE)\). Then \(\log X=(1+o(1))(1-u-v)L\gg L^{.95}\). The exact two-prime Selberg upper gives leading \((8+o(1))\mathfrak S(N)X\int W/(\log X)^2\), uniformly in these marks. To check uniformity, the affine sieve has two forbidden roots except at target or coefficient primes, where it has one. The latter coefficient factors change the singular product by \(1+O(L/z)\). The Selberg normalizer at \(R_0=\sqrt X/L^C\) is \((1+o(1))(\log R_0)^2/(2\mathfrak S_{\rm affine})\): remove the two zeta poles from its Euler product \(\prod_\ell(1+\nu(\ell)\ell^{-s}/(\ell-\nu(\ell)))\) and convolve with the reciprocal divisor main. The exceptional primes divide \(DEN\), of log size \(O(L)\); their fixed log moments cost only powers of \(\log L\) by splitting at \(L\), and the absolute norm at \(\Re s=-.1\) is \(\exp(O(L^{.1}))\), harmless against the length here. The true radial weight has bounded variation and Selberg rounding is \(O(R_0^2L^{O(1)})\), absorbed by large fixed \(C\). Both remaining primes exceed the sieve support in the real central range. No hypothetical factor counts replace this affine estimate.

Multiply by the true positive weight upper
\[
 (3600+o(1))xy\,u(1-u)v(1-v)(1-2u)^2(1-2v)^2
\]
before summing reciprocal labels. This can be used with an additive \(o(M/L)\): physical-to-ordinary variations are \(O_w(1/L)\) in each angle and relative \(O_w(1/L)\) in the native tag factors. On this noncorner region \(1-u-v\ge\delta\), so the inverse-square loss in that error is only \(O(\delta^{-2})\). Prime Mertens for the actual marked products absorbs all disjointness/ordering restrictions by a positive upper. After cancelling the reciprocal \(u,v\) angle factors, keep the exact terminal integral
\[
 I=\int_0^{1/2}\!\int_0^{1/2}
 \frac{(1-u)(1-v)(1-2u)^2(1-2v)^2}{(1-u-v)^2}\,du\,dv .
\]
It extends continuously by zero at the corner. For any fixed cutoff away from that corner ordinary prime Mertens evaluates the harmonic integral; the untruncated integral is a valid upper uniformly in the moving cutoff. For the latter observation use \(4a^2b^2/(a+b)^2\le ab\) in the residual small corner, with \(a=1-2u,\ b=1-2v\), and the bounded prime harmonics near \(u=v=1/2\). The lower moving bounds \(u,v\ge\theta\) cause no difficulty at zero after cancellation: the actual log-weighted harmonic primes converge to Lebesgue measure there, with uniformly bounded small-end mass. In variables \(a,b\), by symmetry and \(b=at\),
\[
 I=\frac14\int_0^1\!\int_0^1\frac{(1+a)(1+b)a^2b^2}{(a+b)^2}\,da\,db
   =\frac12\int_0^1\frac{t^2(1/4+(1+t)/5+t/6)}{(1+t)^2}\,dt
   =\frac{\log 2}{10}-\frac7{240}.
\]
Thus the complete signed both-low block has upper \((2880\log2-840+o(1))(\alpha-1)(\beta-1)M/L\), since its relative cost in the leading 3600 is \(8I\). Subtract it once from (2). This gives (1), with coefficient \(4440-2880\log2>2443.73\).

## 4. A separate positive bank strictly above the previous high cutoff

There is a disjoint implementation inside the actual high–high remainder of the [earlier two-arm calibration](fixed-even-flat-two-arm-native-calibration.md). Put \(Y_*=\exp(L^{3/4})\), and move the tag intervals to
\[
 \exp(L^{7/8})<q\le\exp(\alpha L^{7/8}),\qquad
 \exp(L^{7/8})<r\le\exp(\beta L^{7/8}),
\]
requiring every other prime in each arm to exceed \(Z'=\exp(L^{19/20})\). These are still literal unique tags, but both whole rows now lie strictly above \(Y_*\). The proof is the same with \(x,y\asymp L^{-1/8}\), \(\theta=L^{-1/20}\), and \(\delta=L^{-1/40}\). To detail the scale changes, both mask products are still \(N^{o(1)}\), and the reciprocal harmonic contour shifts by \(-c/L^{19/20}\) with gain \(\exp(-c'L^{1/20})\). Each tag-weighted harmonic is \((\alpha-1+o(1))L^{-1/8}\) or \((\beta-1+o(1))L^{-1/8}\). The small-coefficient error remains relatively \(O(L^{-1/8}\theta^{-1}(1+\log(1/\theta)))=o(1)\). For the corner, the tag size is \(o(\delta)\) and \(\delta^5/\theta=o(1)\); outside it the affine length has \(\log X\gg L^{39/40}\), sufficient for the same uniform Selberg upper and the same exact integral. Thus the actual paired high-rank bank lying inside high–high has lower
\[
 (4440-2880\log2+o(1))(\alpha-1)(\beta-1)M L^{-1/4}.
\]
For \(\alpha=\beta=2\), the high–high total is \(G_w-(120+o(1))M L^{-1/4}\) by the earlier calibration. Therefore its **exterior** after removing this known positive bank is at most
\[
 G_w-(4560-2880\log2+o(1))M L^{-1/4}.
\]
This last statement is an **upper**, not the required lower: a hypothetical zero Goldbach count must place still more negative signed mass in that exterior. No positivity of the exterior or of the complete high–high total follows. This two-arm result does not enter the separate one-prime ledger.
