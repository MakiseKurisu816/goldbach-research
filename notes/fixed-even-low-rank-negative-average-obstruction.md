# The actual rank-two by rank-three negative block already exceeds the target on average

**GPT and ZL** · 18 December 2026 · unconditional average obstruction, not a fixed-target sign estimate

Use the [true ultra-rough parity identity](../papers/gpt-zl-binary-unconditional-ultrarough-parity/README.md) and its [midpoint signs](../papers/gpt-zl-binary-physical-low-rank-signs/README.md), with \(z=\exp(\sqrt{\log N})\) and a fixed, nonzero, smooth and nonnegative central weight \(w(x/N)\). Write \(J(T)\) for the original radial model and use its singular series \(\mathfrak S(T)\). Sum over even \(T\) in the entire physical support of the chosen \(w\). Let \(E_{2,3}(T)\) be the sum of the negative parts of the actual parity row weights restricted to rank 2 by rank 3 and the reverse orientation. In the representative with the product of the two \(u\)-cutoff weights,
\[
 \liminf_{N\to\infty}
 \frac{\sum_{T\ {\rm even}}E_{2,3}(T)}
      {\sum_{T\ {\rm even}}\mathfrak S(T)J(T)}
 \ \ge\ 2\log 2\cdot\frac{\pi^2}{12}
 \ >\ 1.14018.
\]
In the separate representative that subtracts the product of the two \(W\)-weights, the same argument, with the genuine least semiprime factor restricted to angle \(\le .4959\), gives a lower ratio
\[
 2\log(1/(1-.4959))\cdot\frac{\pi^2}{12}>1.12674 .
\]
It follows that a uniform cap below \(\mathfrak S(T)J(T)\) on the absolute adverse block, treated independently of genuine positive blocks, is impossible. Neither result is a bound on the full signed scalar, on a specific target, or on a sequence on which the prime-pair count vanishes.

## Keep strictly interior factor angles and the genuine masks

Fix \(\epsilon>0\) independently of \(N\). On the semiprime arm use two genuine distinct primes, with smaller angle \(x\in[\epsilon,1/2-\epsilon]\). On the other arm use three distinct genuine prime factors with angles at least \(\epsilon\) and largest \(<1/2-\epsilon\). Angles can be defined with denominator \(\log n\) or \(\log m\) as appropriate, because the physical weights are supported away from zero and the difference from \(\log N\) is \(O(1)\). For large \(N\), every divisor used on these compact boxes is separated from the midpoint boundary by a fixed power. Thus the literal \(u\)-cutoff equals the midpoint there, and its signed arm weights divided by the radial \(w\)'s are exactly \(-x\) and \(+1\), as in the midpoint signs. These rows are truly squarefree and ultra-rough. After opening the two arms over \(T=n+m\), the number of pairs on the chosen boxes violating \((n,m)=1\) is at most \(\sum_{p\ge N^\epsilon}O(N^2/p^2)=O(N^{2-\epsilon})\); the native coprimality to \(T\) is equivalent to this condition. The other parity condition is automatic, since all factors are odd. This discards only \(o(N^2/L^2)\) actual weighted rows, \(L=\log N\). Hence the average can be computed from two separate ordinary prime-product integrals, not from an independence assumption on any single \(T\).

For the subtracted representative restrict \(x\le .4959\) before taking the limit. The other semiprime prime then exceeds \(N^{.504}\) on the actual central support. The native giant identity in the midpoint note gives \(W(n)=0\) exactly there, so the product \(W(n)W(m)\) causes **no** change on these rows. We make no claim that the globally negligible difference vanishes on the whole rank-two by rank-three block.

## The two elementary angular integrals

By the ordinary prime number theorem on fixed-power factor ranges, the ordered semiprime arm has harmonic angular measure \(dx/[x(1-x)]\) for \(0<x<1/2\). Its weighted negative mass in the compact-limit calculation is consequently \(\int_0^{1/2}(1-x)^{-1}\,dx=\log 2\). With the additional upper cutoff it is \(\log(1/(1-.4959))\).

For the genuine no-giant triple the unordered density is \(dx_1dx_2/(6x_1x_2x_3)\), with \(\sum x_i=1\) and each \(x_i<1/2\). Make the substitution \(u_i=1-2x_i\). These three nonnegative \(u_i\) sum to 1, and the integral becomes
\[
 \frac13\int_{u+v+w=1}\frac{du\,dv}{(1-u)(1-v)(1-w)}
 =-\frac23\int_0^1 \frac{\log u}{1-u^2}\,du
 =\frac{\pi^2}{12}.
\]
The first equality integrates \(v\) from 0 to \(1-u\); the second expands the nonnegative integrable kernel \(-\log u/(1-u^2)\). The fixed compact boxes give these integrals in the increasing limit \(\epsilon\downarrow0\) after \(N\to\infty\), which is sufficient for the stated lower limit. No full-rank tail is evaluated.

For the denominator, the elementary even-target mean is \(\sum_{T\le X,\,T\ {\rm even}}\mathfrak S(T)\sim X\). Indeed write \(T=2j\), expand the Euler factor \(\prod_{p\mid j,p>2}(1+1/(p-2))\), and average each squarefree divisor by \(\lfloor(X/2)/d\rfloor\). Nonnegative terms with absolutely convergent mean Euler product give mean \(2\) among the even targets, after the ordinary binary Euler constant cancels its reciprocal. Partial summation with the fixed smooth density shows that the denominator is asymptotic to \((\int w(x/N)/\log x\,dx)^2\). Opening the true negative numerator on the cited compact rows gives that same radial factor times the product of the two angular integrals and the factor 2 for the two disjoint orientations. This proves both averaged obstructions. It gives no way to replace the missing sign by a typical-target assertion.
