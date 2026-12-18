# A strictly binary cubic midpoint representative with zero model deficit

**GPT and ZL.** This is a genuine fixed-even physical normalization, not a sign proof. It removes all odd ranks at least seven, and all giant rows of total rank at least seven, from the actual signed sum. It also changes the numerical target: the new signed remainder has no nonzero model offset. The remaining even and low-rank terms are not known to have a positive lower bound.

Let \(N\) be sufficiently large even, \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), and \(J=\int w(x/N)w((N-x)/N)/(\log x\log(N-x))\,dx\) for the fixed smooth central weight. Keep the native squarefree, target-unit, \(z\)-rough gate with \(z=\exp(\sqrt L)\). Put
\[
 C(x)=\begin{cases}2(1-2x)^3-(1-2x)^5,&0\le x\le1/2,\\0,&x\ge1/2,\end{cases}\qquad
 S_\circ(n)=w(n/N)\sum_{d\mid n}\mu(d) C(\log d/\log n)
\]
on those genuine native rows, and set \(S_\circ=0\) otherwise. Let \(P\) be the usual weighted prime array, with the irrelevant nonunit central primes omitted. Then at the specified \(N\),
\[
 (P*S_\circ)(N)=2\mathfrak S(N)J+o(H),\qquad
 (S_\circ*S_\circ)(N)=4\mathfrak S(N)J+o(H).
 \tag{1}
\]
Thus with \(R_\circ=P-S_\circ\) one has the actual identity
\[
                    (P*P)(N)=(R_\circ*R_\circ)(N)+o(H). \tag{2}
\]
In particular there is no main-model term to beat by a fixed numerical coefficient, but one still needs a positive lower bound that dominates the \(o(H)\) at every sufficiently large fixed target.

## 1. Calibration below the safe range and the forced residues

Use the original finite masks and \(Y=z^{\lceil K\log L\rceil}\), \(u=\sqrt N/Y^5\), with \(K\) sufficiently large. Let \(S_0\) be the literal finite short-divisor kernel above with the additional true restriction \(d\le u\) before the native gate is opened. On the central support \(u<\sqrt n\) for large \(N\); its coefficient is therefore a fixed polynomial in \(\log d/\log n\) with constant coefficient 1 and linear coefficient \(-2\).

For the prime cross \(P*S_0\), the actual finite-mask moduli are \([r^2,v,l,d]\le Y^4u\), so the same weighted Bombieri–Vinogradov estimate as in the [unconditional ultra-rough proof](../gpt-zl-binary-unconditional-ultrarough-parity/README.md) applies. The arithmetic weight and its radial variation still have fixed log-power bounds. For \(S_0*S_0\), the same true Poisson and Bettin–Chandee estimate, the gcd split, and the signed harmonic Möbius change to the small smooth reference at \(D_0=N^{.06}\) apply without modification of their exponents. Indeed one only inserts a finite number of normalized powers of \(\log d,\log e\); each can be split from the original radial coefficient or treated by bounded-variation partial summation in the legitimate true free divisor. The signed harmonic errors and their Euler density denominator remain exactly those of the unconditional companion. These steps have arbitrary fixed log precision.

At the small smooth reference, expand \(C(x)=\sum_{j=0}^5 c_j x^j\) on \([0,1/2]\), with \(c_0=1,c_1=-2\). A term \((\log d)^j\) acts by \((-\partial_s)^j\) on the actual CRT Euler series, with coefficient \(c_j/(\log n)^j\) in the physical volume. It does not differentiate the Mellin kernel for the smooth reference cutoff. In the prime cross the series is \(G_b(s)/\zeta(1+s)\) for the true forced mask \(b\); in the short-short product it is \(G_{b,b'}(s,t)/(\zeta(1+s)\zeta(1+t))\). Their normalized zero values in the entirely unforced tuple are the binary singular series. The zero of the reciprocal zeta at the origin forces at least one derivative on each short arm. The leading derivative in the unforced tuple is therefore precisely \(2/(\log n)\) times the standard Euler value. The main coefficients in (1) are 2 and 4 respectively, with the killed nontrivial mask tuples at the first derivative identical to those of the original companion.

The **higher derivatives cannot be dropped tuplewise**: they can open forced zeros. Their entire contribution is nevertheless relative \(o(1)\). Here is the density-sensitive argument. At every prime \(p|b\) the exact local CRT factor contains a factor \(1-p^{-s}\), and at every \(p|b'\) it contains \(1-p^{-t}\); if the two force conditions are incompatible the factor is zero identically. A nonzero residue with \(j,k\) derivatives thus has at most \(j-1\) forced primes in \(b\) and \(k-1\) in \(b'\), because one derivative on each arm is spent on the reciprocal zeta zero. Each distinct forced prime must receive at least one log derivative of \(\log p\) on its forced arm. The local density at such a prime is at most \(C p^{-\max(\nu_p(b),\nu_p(b'))}\); the prime-cross bound is \(C p^{-\nu_p(b)}\). Other local derivative costs are powers of \(\log p\).

At any forced prime the local exponent in a finite tag is at most two, and there are boundedly many local tag arrangements. For a prime \(p\le z\), the density-weighted derivatives sum by \(\sum_{p\le z}(\log p)^a/p\ll_a(\log z)^a\) for \(a\ge1\). At a square tag of exponent two the sum of \((\log p)^a/p^2\) converges, and at a target-unit tag \(p|N\), \(\sum_{p|N}(\log p)^a/p\ll_a(1+\log L)^a\), splitting at \(L\). A prime forced on both arms uses the same denominator \(p^{\max}\) and its combined log exponent; it is not treated as two independent primes. The unforced Euler product and its required derivatives relative to \(\mathfrak S(N)\) have size \(O((1+\log L)^{a})\) at derivative order \(a\), by absolute convergence at primes not dividing N and the same split at target primes. Removing finitely many forced local baseline factors only changes absolute constants at these bounded orders. Summing the placements of the bounded forced primes and the remaining derivatives therefore costs at most a constant times \((\log z+\log L)^{j-1}\) in one arm, or \((\log z+\log L)^{j+k-2}\) in both arms, times the singular series. Division by the true log factors shows that all terms beyond the displayed leading derivatives are \(O((\log z+\log L)/L)\) relative to \(H\). The displaced contour and radial residue errors retain the original arbitrary log precision; they use the original density denominator and unchanged cutoff. This proves (1) for \(S_0\).

## 2. Paying the true cubic collar

Set \(E=S_\circ-S_0\), \(\theta=\log Y/L\), and \(b_z=\log z/L\). Pointwise on native central rows,
\[
       |E(n)|\ll_w \theta^3\sum_{\substack{d\mid n\\u<d\le\sqrt n}}1,
       \qquad \frac{\theta^3}{b_z}\frac{\log Y}{\log z}
                     \ll b_z^2(K\log L+1)^4=o(1).
\]
This uses the cubic endpoint vanishing, not a shifted cutoff asymptotic. We show \(|P*E|=o(H)\), \(\sum |E(n)S_\circ(N-n)|=o(H)\), and \(\sum |E(n)E(N-n)|=o(H)\).

For the middle estimate, write \(x=\log d/L\) and extend the kernel \(C(xL/\log m)\) smoothly and compactly to negative \(x\), matching its polynomial near zero. Uniformly over the central \(m\), its Fourier transform is \(O((1+|\xi|)^{-4})\): it is piecewise smooth with a cubic endpoint and its third derivative has bounded variation. Fourier factorization on genuine squarefree \(m\) bounds \(|S_\circ(m)|\) by a constant times \(\int(1+|\xi|)^{-4}\prod_{p|m}g_\xi(p)\,d\xi\), where \(g_\xi\le\min(2,2\pi|\xi|\log p/L)\).

Put \(\beta=\min(.001,1/(4(1+2\pi|\xi|)))\), \(y=N^\beta\). For \(p\le y\) use an independent random veto on the \(m\)-arm with survival \(g_\xi(p)\le1/4\). At active \(p>y\) compress \(2^{\omega(m_{\rm active})}\) to actual divisors \(e|m\), \(e\le N^{.46}\), with coefficient \(1.02^{\omega(e)}\). Indeed choosing uniformly a \(\lfloor .45r\rfloor\) subset of \(r\) active primes of \(m\) gives mean log product \(\le .45L\), so a fixed fraction lie below \(N^{.46}\); the entropy comparison \(H_{\rm ent}(.45)+.45\log(1.02)>\log2\) and Stirling give the bound. There is only one such arm, so there is no second \(2^{\omega(e)}\) assignment cost.

For each literal marked \(d\) in the root collar and this \(e\), use the upper Selberg sieve on the actual central progression \(d c+e l=N\) of length \(O(N/(de))\), where \(c\) must be \(z\)-rough and the right arm has the random veto to \(y\). The coefficients are coprime by native target units. The dimension is at most two, with root coincidence at target primes. At primes dividing either coefficient the root reduction changes the upper main product by \(1+o(1)\), since the coefficients are native rough and their prime harmonic mass is \(O(L/z)\). In each deterministic veto realization a coefficient radius \(N^{.01}\) gives the Selberg upper on the appropriate root set, with rounding \(N^{.02+o(1)}\) uniformly absorbed by the length scale \(N/(de)\ge N^{.04}\) and its local product. Averaging the veto, compare its true product to the ordinary two-form product up to \(\min(z,y)\) and the one-root product thereafter. The rare admitted weights cost \(\exp(O((1+|\xi|)\log(2y)/L))=O(1)\) when \(y\ge2\) by the chosen \(\beta\); when \(y<2\) there are no such primes. Thus the per-pair bound is
\[
              \ll \frac{\mathfrak S(N)N}{de\,\log z\,\log(2y)} .
\]
The genuine \(z\)-rough harmonic sum of \(d\) in this collar is \(O(\log Y/\log z)\), by the ordinary upper sieve for rough integers and partial summation. The \(e\)-sum costs at most \(\prod_{y<p\le N^{.46}}(1+1.02/p)\ll(L/\log(2y))^{1.02}\). The remaining frequency factor is therefore at most \((1+|\xi|)^{2.02}\), integrable against the uniform cubic Fourier decay. This proves the middle estimate with the displayed little-oh.

For \(P*E\) the same simpler lattice with \(d\) alone sieves the free \(c\) to \(z\) and the genuine opposite prime to \(N^{.001}\); its cost is \(O(\mathfrak S(N)N/(dL\log z))\). For \(E*E\), use the pointwise crude \(|E(n)|\ll\theta^3\tau(n)\). On the native additive line \(r=\omega(nm)\) satisfies \(2^r=\tau(n)\tau(m)\). The same entropy compression at active fraction .46 with weight 1.02 and cutoff \(N^{.94}\), now with both \(z\)-rough arms and \(2^{\omega(d)}\) genuine placements of the compressed divisor, bounds the total \(2^r\) by \(O(H b_z^{-4.04})\). For detail, the Selberg weight radius \(N^{.02}\) leaves \(N^{.98+o(1)}\) rounding after summing all placements; the main costs \(b_z^{-2}\prod_{p>z}(1+2.04/p)\ll b_z^{-4.04}\). The entropy inequality is \(\mathcal H(.46)+.46\log(1.02)>\log2\). Thus \(\theta^6 b_z^{-4.04}=o(1)\), as needed. Combining these estimates yields (1) for the true midpoint on the actual line.

## 3. Exact eliminated rows and remaining quantitative sign

Write \(x_i=\log p_i/\log n\) for the true factor angles of a native composite \(n\). Their sum is one and no subset is exactly \(1/2\) by squarefreeness. Let \(x_S=\sum_{i\in S}x_i\). In the sum clipped at \(1/2\), one term of each complementary pair is retained. The underlying polynomial \(p(y)=2y^3-y^5\) is odd in \(y=1-2x\); the factor \((-1)^{|S|}\) changes across complements if the total rank is odd. Thus at odd rank the clipped sum is half the full alternating polynomial sum, which vanishes if the rank exceeds five. If there is a giant prime \(x_i>1/2\), exactly all subsets that omit it are retained, and the full polynomial in the remaining rank vanishes when that rank exceeds five. In particular \(R_\circ(n)=0\) on all primes, all odd ranks at least seven, and all giant rows of total rank at least seven.

The low odd ranks are exact too. The generating identity
\[
 \sum_S(-1)^{|S|}e^{s(1-2x_S)}
              =2^r\prod_i\sinh(sx_i)
\]
shows at rank 3 that \(S_\circ(n)/w(n/N)=(48-80\sum_i x_i^2)\prod_i x_i\), and at rank 5 that it is \(-1920\prod_i x_i\). On giant rows the analogous generating identity on the retained subsets has an extra factor \(e^{s x_{\rm giant}}\). The remaining actual signed fixed-target sum still contains contributions of both signs. No lower bound for that signed net is asserted here.


## 4. Absolute either-low and high-rank deletion on the same cubic representative

In the exact cubic midpoint identity, without introducing any smoothed-cutoff mixture, one has
\[
 \sum_{n+m=N}^{\rm native} (5/4)^{\omega(nm)}|R_\circ(n)R_\circ(m)|
                  \ll_w H,
 \qquad
 \sum_{\substack{n+m=N\\P^-(nm)\le N^b}}^{\rm native}
                  |R_\circ(n)R_\circ(m)|\ll_w b^{.9}H             \tag{3}
\]
for \(0<b\le .001\); an empty low-prime event has zero contribution. This uses the two Fourier envelopes of Section 2, separately on the two actual arms. In particular the genuine sign question in (2) can be restricted to a bounded rank and a fixed-power both-large core to arbitrary prescribed absolute error. The exact vanishings of Section 3 persist on that core.

For clarity fix the two real frequencies \(\xi_1,\xi_2\), and write \(g_i(p)=|1-e(\xi_i\log p/L)|\). To bound the tilted product, use a fixed \(T\ge1\) as appropriate below, and set
\[
         \beta_i=\min\left(.001,\frac{1}{4T(1+2\pi|\xi_i|)}\right),
               \qquad y_i=N^{\beta_i}.
\]
At each small prime \(p\le y_i\), the factor \(T g_i(p)\le1/4\) is retained as the survival probability of an independent random veto on arm \(i\). For the other prime factors of that same arm, use \((2T)^{r_i}\), where \(r_i\) is the active count. Select uniformly \(j_i=\lfloor .46r_i\rfloor\) active factors of that arm alone. Since its integer is at most \(N\), the mean log product is at most \(.46L\) and a fixed fraction have divisor \(d_i\le N^{.47}\). Hence
\[
  (2T)^{r_i}\ll \sum_{\substack{d_i\mid n_i,\ d_i\le N^{.47}\\
                                           P^-(d_i)>y_i}}
                                       \lambda^{\omega(d_i)}
        \quad\text{if}\quad
          {\cal H}(.46)+.46\log\lambda>\log(2T).                 \tag{4}
\]
This follows by Stirling with an absolute adjustment for bounded \(r_i\); \({\cal H}\) is the binary entropy. Use \((T,\lambda)=(5/4,1.7)\) for the rank moment and \((T,\lambda)=(1,1.02)\) for the low-prime estimate. Both inequalities in (4) are strict. The separate divisor assignments are important; there is no \(2^{\omega(d_1d_2)}\) choice cost because each \(d_i\) is on its specified arm.

The true lattice after fixing the two divisors has interval length comparable to \(N/(d_1d_2)\), at least \(N^{.06}\). On it apply the actual Selberg upper sieve to each realization of the two random arm vetoes, with coefficient radius \(N^{.01}\); \(y_i\le N^{.001}\), and the arbitrary-veto volume estimate, including its rounding, is uniform as in Section 2. When \(p|d_i\), the same-arm sieve cannot use that prime by construction. If that prime occurs in the opposite sieve, its forced root is absent, but this costs a product \(1+o(1)\) because both \(d_i\) are native \(z\)-rough and prime to N. The expected sieve product is
\(\ll \mathfrak S(N)/(\log(2y_1)\log(2y_2))\): comparison with the ordinary two-root product up to the smaller cutoff, and the one-root product thereafter, gives it for the hard veto; the survival change costs at most
\(\exp(O(\sum_i T(1+|\xi_i|)\log y_i/L))=O(1)\)
whenever the prime ranges are nonempty. No independence is asserted for actual divisibility. These are independent choices of auxiliary veto sets on an exact deterministic lattice.

In each arm the reciprocal divisor sum in (4) costs \((L/\log(2y_i))^\lambda\) by its positive Euler majorant. Thus the true arithmetic moment at the frequencies is at most
\[
                    C_w H\prod_{i=1}^2(1+|\xi_i|)^{1+\lambda}.
\]
Both exponents \(1+\lambda\) are strictly less than 3. Integrating against the two independent \((1+|\xi_i|)^{-4}\) bounds proves the \(5/4\) moment in (3).

For the absolute low cut, take \(T=1,\lambda=1.02\), and first force the event on a specified arm \(i\). If \(b\le\beta_i\), mark any one eligible actual \(p\le N^b\) on that arm, sum positively over it, and remove it from its veto set. It is prime to both admitted big labels for every true placement (to the same by \(p\le y_i\), and to the opposite by target units). The new progression costs exactly the denominator p; its length remains at least \(N^{.059}\). The change in the local survivor product has bounded ratio, and the retained small factor costs \(g_i(p)\). Thus the same total bound gains a factor at most \(\sum_{p\le N^b}g_i(p)/p\ll b(1+|\xi_i|)\), unless the range is empty. One may also use the unforced bound. If \(\beta_i<b\), the unforced bound already corresponds to the frequency range \(b(1+|\xi_i|)\gg1\). In both cases the gain is therefore bounded above by \(C(b(1+|\xi_i|))^{.9}\). The relevant frequency power becomes \(1+1.02+.9=2.92<3\) on that arm, still integrable. Union bound on the two genuine low events proves the second estimate of (3).

For any prescribed \(\epsilon>0\), choose \(b\) fixed sufficiently small and \(R\) fixed sufficiently large so that (3) and \( (5/4)^{-R}\) cost at most \(\epsilon H\). The unpriced signed question is then on actual reflected pairs of native integers with both least factors \(>N^b\), total rank \(<R\), and no row identically annihilated by the exact midpoint algebra. This is a finite list of angular rank patterns, not a finite list of integer targets and not a proof of positive signed mass on that list.

## 5. Absolute very-far-giant contribution

For any fixed \(0<\delta\le.1\), the true absolute product of the cubic weights from rows on which at least one arm has a prime with normalized angle \(>1-\delta\) is \(O_w(\delta H)\). If that same arm has rank at least three, its contribution is \(O_w(\delta^2H)\). No sign is used. To see this, write the marked arm as \(n=p r\), \(r\le N^\delta\), \(p\) the unique such prime. Its actual midpoint sum is the full polynomial Möbius sum over \(r\), since every divisor of \(r\) is below the midpoint and every divisor containing \(p\) is above. It vanishes when \(\omega(r)>5\); if \(r=1\) the original remainder is zero. Otherwise a repeated finite difference of the underlying polynomial gives the absolute majorant \(O(\prod_{q|r}\log q/L)\) on that arm.

For the opposite Fourier frequency, use the one-arm active divisor compression and random veto of Section 2. Fixing \(r,e\) gives the actual progression \(r p+e l=N\) with length \(N/(re)\gg N^{.44}\). Sieve \(p\) as an actual prime to \(N^{.001}\) and sieve the opposite veto to \(y=N^\beta\). The true nonnegative upper sieve volume is \(\ll \mathfrak S(N)N/(re L\log(2y))\) by the same local root argument and absorbing rounding. The \(e\)-Euler sum gives only the integrable \((1+|\xi|)^{2.02}\) factor. The remaining \(r\) harmonic sum is bounded by
\[
  \sum_{h=1}^5\frac{1}{h!}
    \left(\sum_{q\le N^\delta}\frac{\log q}{qL}\right)^h \ll\delta
\]
by prime Mertens, or \(O(\delta^2)\) if \(h\ge2\). This proves the assertion on actual weighted rows, and remains true on any further genuine subset.