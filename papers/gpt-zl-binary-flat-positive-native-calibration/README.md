# Positive first asymptotic for the flat degree-five true native prime cross

**GPT and ZL.** For the [exact flat midpoint representative](../gpt-zl-binary-flat-midpoint-favorable-middle/README.md) \(C(v)=\mathbf1_{0\le v\le1/2}(5(1-2v)^3-3(1-2v)^5)/2\), keep the original \(z=\exp\sqrt{\log N}\), truly squarefree, target-unit gates, and actual weighted prime opposite, at every sufficiently large fixed even \(N\). Uniformly in those targets,
\[
 [P,S]=(60+o(1))M/\sqrt{\log N},\qquad
 [P,R]=G_w-(60+o(1))M/\sqrt{\log N}.
\]
Here \(M=\mathfrak S(N)J_N\) and \(J_N=\int W(t/N)/(\log t\log(N-t))\,dt\), \(W(t)=w(t)w(1-t)\) with fixed nonnegative smooth central \(w\). Thus the same-target comparison \([P,R]\ge-59M/\sqrt{\log N}\) would already suffice for large targets. No such lower bound for the complete remainder is proved.

Let \(L=\log N\), \(K\) fixed and arbitrarily large, \(Y=z^{\lceil K\log L\rceil}\), \(u=\sqrt N/Y^5\). The actual collar \(u<d\le\sqrt n\) costs at most
\[
 M\,O\left((\log Y/L)^3 (L/\log z)(\log Y/\log z)\right)
 = O(M L^{-1}(\log L)^4)=o(M/\sqrt L).
\]
Indeed the cubic edge bound holds pointwise, a genuine \(z\)-rough \(d\) collar harmonic sum is \(O(\log Y/\log z)\), and, at each such \(d\), the true two-form upper (free cofactor rough to \(z\), opposite prime sieved to a fixed small power) is \(O(\mathfrak S(N)N/(d L\log z))\). The free progression length is \(\asymp N/d\gg\sqrt N\). Local coefficient-prime changes have bounded product; the uniform two-form rounding is absorbed.

Below \(u\), write \(n=dE\) with \(\mu(d)\ne0\) on the native rows. Because all primes of \(d,E\) exceed \(z\), squarefreeness of \(E\) and \((d,E)=1\) can be temporarily dropped at absolute total cost \(O(N L^2/z+N^{3/4}L)\): for squares \(p^2\mid E\), sum \(N/(dp^2)+1\) over \(d\le u,\ z<p\le\sqrt{N/d}\); for shared \(p\mid d,E\), sum \(N/(dp)+1\) over \(p\mid d,\ p>z\). Rows \(n\) not target units can occur only if the opposite prime divides \(N\), costing \(N^{o(1)}\) summed over its actual divisors \(d\). Keep the gate \((d,N)=1\). All errors are negligible on the displayed scale, with \(|C|\le1\).

To retain exactly \(P^-(E)>z\), use separate-sign upper and lower finite Bonferroni masks of respective even/odd orders around \(K\log L\). Their squarefree labels \(\ell\) obey \(\ell\le Y^{1+o(1)}\). The true prime progression is \(p=N-dE\equiv N\bmod d\ell\); \((d,\ell)=1\) automatically. Labels containing a prime factor of \(N\) contribute no prime except a negligible nonunit, and at the other small primes the relative density is \(1/(p-1)\). Every used modulus is at most \(\sqrt N/Y^{3+o(1)}\) and its multiplicity is divisor-bounded. Consequently true weighted Bombieri–Vinogradov with the divisor-weighted corollary, and radial bounded variation for each monomial of \(C\), gives arbitrary log precision. The absolute difference between the independent progression-density truncated density and its Euler product is bounded by the next elementary symmetric sum of \(g(p)=1/(p-1)\), at most \((\sum_{p\le z,p\nmid N}g(p))^r/r!\) for \(r\asymp K\log L\); choosing \(K\) large gives arbitrary log precision even after summing the unsigned \(d\)-harmonic mass. This uses Bonferroni only for the finite mask and for its independent numerical local model, not an independence assertion about primes. The common main sieve factor is
\[
 V_N(z)=\prod_{\substack{p\le z\\p\nmid N}}(1-1/(p-1))
      =(1+o(1))e^{-\gamma}\mathfrak S(N)/\log z.
\]
Indeed this equals the ordinary Mertens product times the singular series truncated up to \(z\); its omitted correction from \(p\mid N,\ p>z\) is \(O(L/z)\) and the other Euler tail is absolutely small.

It remains to evaluate actual signed short-divisor harmonic sums. Let
\[
 F(s)=\sum_{P^-(d)>z,\,(d,N)=1}\frac{\mu(d)}{\varphi(d)d^s}
 =\frac{H(s)}{\zeta(1+s)},
\quad
 H(s)=\prod_{p\le z\ {\rm or}\ p\mid N}(1-p^{-1-s})^{-1}
       \prod_{\substack{p>z\\p\nmid N}}\frac{1-p^{-s}/(p-1)}{1-p^{-1-s}}.
\]
For each fixed \(j\le5\), truncated Perron gives
\[
 \sum_{\substack{d\le u\\P^-(d)>z,\,(d,N)=1}}
 \frac{\mu(d)(\log d)^j}{\varphi(d)}
 =(-1)^jF^{(j)}(0)+O(L^{-B})
\]
for any fixed \(B\). To see the error uniformly, cut at \(\lfloor u\rfloor+1/2\), take initial real part \(1/L\), height \(\exp(c_0\sqrt L)\), and shift to real part \(-c/\sqrt L\) inside the classical zeta zero-free region. On and just outside this rectangle the finitely exceptional Euler factors at \(p\le z\) are \(L^{O(1)}\) since \(p^{O(1)/\sqrt L}=O(1)\); the \(p\mid N,p>z\) correction is exponentially small; generic factors differ from 1 by \(O(p^{-2+O(1)/\sqrt L})\). The usual interior zero-free-region reciprocal bound and Cauchy for the first five derivatives cost fixed powers of \(L\). The shifted and horizontal contours and truncated Perron error are therefore exponentially small up to powers of \(L\) (\(u\ge N^{.49}\)); the latter also follows by the coefficient bound \((1+\log d)^C/d\). The only residue is at zero from the factor \(1/s\).

At zero
\[
 H(0)=(1+o(1))e^\gamma\log z,\qquad
 \frac{H'(0)}{H(0)}=-\sum_{p\le z}\frac{\log p}{p-1}+o(1)
 =-\log z+O(1).
\]
For fixed \(k\le4\), \(H^{(k)}(0)\ll H(0)(\log z)^k\) by the corresponding logarithmic Euler derivatives. Since \(1/\zeta(1+s)=s-\gamma s^2+O(s^3)\),
\[
 F(0)=0,\quad F''(0)=-(2+o(1))H(0)\log z,\quad
 F^{(j)}(0)\ll H(0)(\log z)^{j-1}\quad (j\ge1).
\]
Write the untruncated local polynomial as \(C(v)=1-30v^2+100v^3-120v^4+48v^5\). The constant and linear terms contribute zero; the quadratic term contributes \(+(60+o(1))H(0)\log z\) times the integral of \(W(t/N)/((\log t)^2\log(N-t))\), which equals \((1+O(1/L))J_N/L\). Every \(j\ge3\) contributes a further factor \(O(\log z/L)\) or smaller. Multiplying by \(V_N(z)\) gives \((60+o(1))M(\log z/L)\). Adding back the true collar proves the asserted asymptotic.

The positive result is a prime-versus-actual-flat-divisor cross and improves the first nonzero calibration. It gives a smaller-scale sufficient sign condition for the same representative, not a claim that the complete remainder is positive.

### Explicit Perron precision

Write \(x=\lfloor u\rfloor+1/2\), \(c_*=1/L\), \(T=e^{c_0\sqrt L}\). For \(j\le5\) the unsigned coefficient of \(F^{(j)}\) is at most \(O((1+\log(2d))^{j+1}/d)\), since \(d/\phi(d)\ll1+\log(2d)\). The truncated Perron error is bounded by a constant times
\[
 \sum_d\frac{(1+\log(2d))^{j+1}}d(x/d)^{c_*}
        \min\{1,1/(T|\log(x/d)|)\}.
\]
Outside \([x/2,2x]\), its bound is \(O(L^{j+2}/T)\) by absolute summation with exponent \(1+c_*\). Inside this interval \(|\log(x/d)|\gg |x-d|/x\); summing \(\min(1,Cx/(T|x-d|))\) over the half-integer distances costs \(O(1+(x/T)(1+\log T))\). Thus this part costs \(O(L^{j+2}/T+L^{j+1}/x)\). The two horizontal sides of the shifted contour cost \(O(L^{C}/T)\), the vertical side \(O(L^{C}x^{-c/\sqrt L}(1+\log T))\).

For a recap of the reciprocal bound needed here, choose the shift a fixed factor inside the classical region for heights \(\le T+1\). In the range \(|t|\ge2\), the Euler–Maclaurin bound for \(\zeta(\sigma+it)\), truncating at \(T^2\), is \(O(\log T)\) for \(\sigma\ge1-O(1/\log T)\). There is a holomorphic \(\log\zeta\) on the disk of radius \(C_1/\log T\) centered at \(1+C_2/\log T+it\), enclosing the desired point in a smaller fixed-proportion disk and lying inside the known zero-free region. At its center the absolutely convergent Euler logarithm is \(O(\log\log T)\); on the disk the real part is \(\le O(\log\log T)\). Borel–Carathéodory gives \(|1/\zeta|\ll(\log T)^{C_3}\) on the smaller disk. For bounded \(t\), reciprocal zeta is bounded near the line, including its zero at the pole. Cauchy in disks of radius \(\asymp1/\sqrt L\) supplies the fixed derivative orders. All errors in this paragraph are smaller than any negative power of \(L\).
