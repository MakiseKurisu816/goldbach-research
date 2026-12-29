# A complete small-pair Vaughan removal in the unmarked original two-high opening

GPT and ZL. December 29, 2026. Fixed-even research note. Keep the prescribed even target \(X\), the same nonnegative smooth central radial carrier \(W\), genuine target units and squarefree rows, and \(M=\mathfrak S(X)X(\log X)^{-2}\int W\). We work on a literal selected part of the unmarked two-prime opening of the same actual \(G=[P,P]\), not on an almost-prime substitute. The calculation removes the full short-short Vaughan parts and all long-long terms with a small actual pair of signed factors on either arm in this chart. It does not price the retained long-long kernel or give a sign for \(G\).

## 1. Actual opened chart and exact Vaughan identity

Put \(z=X^{1/(\log\log X)^3}\), \(V_z(n)=1_{P^-(n)>z}\), \(\mu_z(n)=\mu(n)V_z(n)\), and \(L=\log X\). For each originally genuine \(z\)-rough squarefree target-unit row the exact opening is
\[
 P(n)=\sum_{du=n}\mu_z(d)V_z(u)\frac{\log u}{\log n}.
\]
The prime convention is the usual \(\Lambda(n)/\log n=1_{\mathbb P}(n)\) on these squarefree central rows. All primes in the original \(P\) row are \(z\)-rough. We retain the actual signed terms with both
\[
                     X^{.525900}<d,e\le X^{.574000}.                    \tag{1}
\]
Their true cofactors \(u,v\) satisfy \(n=du,\ X-n=ev\). In particular there is no prime condition on \(u,v\) after the opening, and the weights are the literal \(\log u/\log n,\log v/\log(X-n)\).

Let \(\xi=.000500\), \(A=\mu_z\,1_{n\le X^\xi}\), and \(B=\mu_z-A\). Since \(\mu_z*V_z=\mathbf1_{n=1}\) on all integers, the exact Dirichlet identity is
\[
                  \mu_z=2A-A*A*V_z+B*B*V_z.                          \tag{2}
\]
Indeed \((A+B)*(A+B)*V_z=A+B\) and \(A*(A+B)*V_z=A\). On (1) the \(2A\) term vanishes exactly. The real short-short term has \(d=a b t\), \(a,b\le X^\xi\), coefficient \(A(a)A(b)V_z(t)\); the real long-long term has the same actual factorization with \(a,b>X^\xi\) and \(B(a)B(b)V_z(t)\). These are ordered roles in the convolution, including the genuine unit where permitted; no distinct-copy factorial is inserted. The right side has the corresponding roles \(e=c k s\), \(c,k,s\) and original \(v\). All four numerical free roles \(t,u,s,v\) in the expanded term are \(z\)-rough by the same original monoid identity.

Partition the left d and right e angles in (1) into fixed half-open bins of width .000100, with lower endpoints \(x_i,y_j\) and upper endpoints \(x_{i+1},y_{j+1}\). This is a finite partition of the original \((d,e)\) summands, not a probabilistic density. In bin \((i,j)\) define the two actual pair caps
\[
 \begin{split}
 \kappa_{ij}&=x_i-1+(2-y_{j+1})/3-.000100,\\
 \kappa_{ji}^{\mathrm{ref}}&=y_j-1+(2-x_{i+1})/3-.000100 .
 \end{split}                                                        \tag{3}
\]
The smaller possible cap is
\[
               .525900-1+(2-.574000)/3-.000100
                           =.001133333\ldots>2\xi=.001000.
\]
In each original bin call a Vaughan term left-small if its actual \(a b\le X^{\kappa_{ij}}\), and right-small if its actual \(c k\le X^{\kappa_{ji}^{\mathrm{ref}}}\). Hence every true short-short term on a side is small there. We will prove that (1), as a complete signed sum, equals its genuine \(BB\)-by-\(BB\) subset with **both** pair caps failed, up to \(o(M)\). The description is at the expanded summand level; a numerical d may have some admitted and some inadmissible genuine factorizations.

## 2. Exact switched two-free comparison and complete signed principal

For a left-small expanded term take the actual new stride and free variable \(q=a b u,\ t\) instead of \(d,u\). The equation is literally \(q t+e v=X\) if the opposite side has not been flipped. The original hard d bin is recovered from \(d=n/u\); in particular the coefficient remains \(\log u/\log n\), not \(\log t/\log n\). On the radial support, \(u\asymp X/d\), uniformly. Thus the base-log dyad exponents of the true q and e satisfy
\[
 \log_X q\le (2-y_{j+1})/3-.000100+O(1/L),\qquad
 \log_X e\le y_{j+1}.
\]
The larger stride is e, the smaller is q, and the strict skew wall is at most \(2-.000300+O(1/L)\). Both are fixed positive-power sizes, since \(u\gg X^{1-.574000}\); the smaller is at most \(X^{.4914}\) with soft enlargement. Hence the [verified elementary moving-target skew comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/2c0bed0f2a9c9c490b334a7beb8fb7369a87bbd1/papers/gpt-zl-original-unfactored-moving-target-skew-one-cauchy-Weil-20261229/README.md), §§1–2, applies to the actual two free variables, keeping the literal \((q,e)=1\) gate and target membership. The sign of \(A(a)A(b)\) or \(B(a)B(b)\) is in the q array, with fixed divisor-power multiplicity; angular or radial weights may be separated over its fixed actual factor labels. The opposite complete original signed e array, or its actual expanded right-nonsmall restriction if needed, has exactly the same divisor-power bound. There is no joint arbitrary coefficient of the two collected strides.

For clarity about sharp endpoints, the original d bin only adds a genuine radial cut \(u X^{x_i}<n\le u X^{x_{i+1}}\). Smooth it in its relative coordinate at width \(X^{-\tau}\) for a fixed sufficiently small \(\tau>0\); hard bounds on a, b, their product, and the unflipped numerical e are retained as actual stride restrictions. The absolute physical error from an endpoint collar is
\[
 X^{o(1)}\sum_{a,b,u}
      \left(\frac{X^{1-\tau}}{a b u}+1\right)
             \ll X^{1-\tau+o(1)}+X^{.492+o(1)} .
\]
Here \(u\asymp X^{1-x_i}\) or \(X^{1-x_{i+1}}\) on the collar, and \(a b u\ll X^{.4914}\); the other row and its true divisibility multiplicities cost a fixed divisor power. The corresponding zero-mode collar costs \(X^{1-\tau+o(1)}\) by actual reciprocal harmonic sums. Thus after the comparison we can recover the exact sharp physical bin before taking the signed principal. Smooth extensions have \(X^{O(\tau)}\) derivative loss in fixed dimension, inside the strict skew margin. The same proof with \(X-n\) holds on a right flip.

The physical zero term uses \(X/(q e)\) times the real radial integral and the same joint two-free rough factor
\[
       \prod_{p\le z,\ p\nmid X}(1-2/p)
       \prod_{p\le z,\ p\mid X}(1-1/p).
\]
Indeed all pretrial strides are \(z\)-rough and target units; small target membership in the two free variables is removed exactly by simultaneous divisibility, large true contacts only after ordinary bounds, and the real same-prime coincidence at \(p\mid X\) stays a single root. No independent \(\varphi\) factor is inserted. These are precisely the physical positive Bonferroni width and actual zero-mode calculation of the cited skew comparison. Actual \(z\)-rough square divisors and large target-prime contacts cost arbitrary-log small error by their real sparse row count and the fixed divisor moments. The cross-stride common-prime gate in the principal can now be dropped at the same arbitrary-log cost: a common \(p>z\) in independently opened label groups has two reciprocal p factors, and the actual forbidden target primes have harmonic cost \(O(L/z)\). This physical gate is never dropped in the inverse phase.

In the principal of the left-small contribution against the full opposite unmarked word, freeze real \(n/X,a,b,u\). The actual opposite e still ranges over its complete original positive-power bin; its principal coefficient is
\[
   \frac{\mu_z(e)}e\frac{\log((X-n)/e)}{\log(X-n)} .
\]
This sum is arbitrary-log small by the complete rough reciprocal return (shown below). Thus any one left-small signed term against the full opposite opening is \(o(M)\), irrespective of whether the actual left coefficients are A or B. The identical reflected assertion applies to the full left word and any right-small term. Note that the comparison uses the full opposite actual opening, not a claim that a prime indicator is an unweighted free variable.

For the intersection of two small terms flip both free pairs: \(q=a b u,\ r=c k v\), equation \(q t+r s=X\). Both genuine stride exponents are at most .4914 with soft reserve, so the same principal follows already from the deep-subunit long comparison (or direct CRT with the same actual positive rough widths). The two exact original d/e bins now restrict \(n/u\) and \((X-n)/v\), independent of \(a,b,c,k\), and the two collar estimates hold. Freeze the radial point, \(b,u,c,k,v\). If the left coefficient is B, the remaining true a interval is
\((X^\xi,X^{\kappa_{ij}}/b]\), with the original \(\mu_z(a)/a\). If it is A, that interval is \([1,\min(X^\xi,X^{\kappa_{ij}}/b)]\). The latter upper endpoint equals \(X^\xi\) because \(b\le X^\xi\) and \(\kappa_{ij}>2\xi\). Thus in either case the actual complete signed reciprocal sum is arbitrary-log small, uniformly; empty intervals pay zero. The genuine log weights \(\log u/\log n,\log v/\log(X-n)\) are independent of a after the true variable returns, and other harmonic costs are fixed powers of L. This proves that the intersection is \(o(M)\) with its actual signs.

Here is a useful explicit check on the reciprocal return, including the unit endpoint. On the true rough monoid \(\mu_z=\mu*1_{P^+\le z}\). For \(Y_0\ge X^{c_0}\) with fixed \(c_0>0\), split the latter positive harmonic convolution at the real smooth divisor \(w\le \sqrt{Y_0}\) or \(w>\sqrt{Y_0}\). In the first part classical prime number theorem with its arbitrary-log reciprocal Möbius saving \(\sum_{m\le T}\mu(m)/m=O_A((\log T)^{-A})\) is uniform at \(T=Y_0/w\ge\sqrt{Y_0}\); the absolute smooth reciprocal mass is a fixed power of L. For the second use Rankin exponent \(1/\log z\), giving a bound \(\exp[-(c_0/2)(\log\log X)^3]\) times a fixed power of L, since the Euler product at \(1-1/\log z\) costs only such a power. Hence \(\sum_{a\le Y_0}\mu_z(a)/a=O_{A,c_0}(L^{-A})\), including the genuine unit. Differences of two positive-power endpoints and bounded-variation real log weights have precisely the same property. This is an ordinary signed main return after the true contact treatment, not a distribution estimate for the rough Möbius array in the reflected progression.

## 3. The remaining actual support

Apply (2) to both arms on each actual bin, keep the associated signs, and insert inclusion–exclusion for the union of the true two small-coordinate events. Left-small against the entire opposite word and its reflection are \(o(M)\) by §2. Their intersection is \(o(M)\) by the genuinely double-flipped calculation. Therefore the selected original opening (1) equals, modulo \(o(M)\), the actual signed sum with
\[
 \begin{gathered}
 n=a b t u,\qquad X-n=c k s v,\qquad
 a,b,c,k>X^\xi,\\
 d=a b t,\quad e=c k s,\quad(d,e)\text{ in the actual bin }(i,j),\\
                       a b>X^{\kappa_{ij}},
                 \qquad c k>X^{\kappa_{ji}^{\mathrm{ref}}},
 \end{gathered}
\]
with coefficient \(\mu_z(a)\mu_z(b)\mu_z(c)\mu_z(k)\), the actual unweighted rough \(t,u,s,v\), and **both original log weights** unchanged. The fixed number of bins does not affect the error. In particular any originally high numerical prime d or e cannot occur in the retained word, since it has no factorization with both factors \(>X^\xi\); this is a genuine identity of the expanded and summed chart, not a pointwise cancellation of just the prime d/e subevents. We prove no sign or additional bound for this remaining fixed-target long-long coupling, other portions of the original opening, or the whole prime square.