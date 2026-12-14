# A maximal physical-prefix estimate on the small-least-prime column

This uses only [LS](least-slot-wide-transfer.md) (1), elementary positive sieving, and the rough Möbius cumulative. In particular this part does not use the conductor-fold estimates. It is complementary to the hard columns of [the moving-prefix estimate](maximal-primitive-prefix.md) (MP).

## 1. Fixed-target statement

Let \(N\) be even, \(L=\log N,\ \nu=\log_N,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z\), and write
\[
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
                  \prod_{p\nmid N}(1-1/(p-1)^2),\qquad
 H=\mathfrak S N/(2L^2),\qquad
 \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad Y=N^\sigma,\quad Z=N^\rho .
\]
Take \(N\to\infty\) first at fixed sufficiently small \(\eta\), then \(\eta\downarrow0\). A normalized error is rapid if its first absolute limsup is \(O_j(\eta^j)\) for every fixed j. Use
\[
              R=\log^2(1/\eta),\qquad K=2\lceil R\rceil,\qquad
       F_0=N^{\rho R},\quad X_*=N^{.50024}.
\]
Take a real or complex weight G supported on \(r\in J\) with
\[
                  Y<P^-r\le N^{.012}.
\]
We require \(|G(r)|\ll\tau(r)^{C_0}\) with fixed exponent and constant independent of \(\eta,N\). With \(p=P^-r,\ h=r/p\) require the zero-extended \(p\mapsto G(ph)1_{p\le P^-h}\) on primes at each h to have supremum plus variation at most \(O_\eta(L^{C_\eta}\tau(h)^{C_\eta})\) at fixed parameters. As usual this may be restricted to the units in LS (1). The weight at the same r must not change with the divisor modulus.

Put \(m=N-r,\ R_Y(m)=\mu^2(m)1_{P^-m>Y},\ s(m)=\prod_{p\le Z,\ p\mid m}p\), and
\[
 \begin{split}
 C_s(G;X)&=H^{-1}\sum_{r\in J}G(r)R_Y(m)1_{s(m)=s}
                                  \sum_{d\mid m,\,d\le X}\mu(d),\\
 b_G&=(L/N)\sum_rG(r),\qquad
 A_s(v)=\sum_{x\mid s}\mu(x)\varrho(v-\log_Z x).
 \end{split}
\]
Dickman's function \(\varrho\) is 1 on \([0,1]\), 0 on negative arguments. Sum over squarefree \(s\le N\) on primes in \((Y,Z]\), including 1. We have
\[
 \boxed{\displaystyle
     \sum_s\sup_{1\le X\le X_*}
       \left|C_s(G;X)-\frac{2e^{-\gamma_E} b_G}{\rho s}
                                  A_s(\log_Z X)\right|
                      \quad\hbox{is rapid}.}                          \tag{1}
\]
In particular the sum of the suprema of \(|C_s(G;X)|\) for \(N^{.1}\le X\le X_*\) is rapid. The cut can depend on the exact s, but not on an individual occurrence within that label. The width above \(1/2\) in this note applies to the **soft** column only.

For example on either strict half of J one may use the indicated least-prime restriction times
\(\mu^2(r)\sum_{d\mid r,\ d\le B}\mu(d)\), its positive or negative part, or its sign, where \(B=\sqrt N/L^A\). Indeed for \(p\nmid h\) the inner sum is the difference of the prefixes on h at B and \(B/p\), and changes at most \(\tau(h)\) times as p varies. The primes dividing h give at most \(\omega(h)\) additional positions. The same check applies to the original \(V,T,U\) on this soft support, since neither a prime nor a balanced semiprime has such a least prime, and to a fixed number of sums, products or Boolean comparisons of these columns. No step allows arbitrary phases as the least prime varies.

## 2. Preparations and large labels

Discard \((r,N)>1\): there are \(O(NL/Y)\) such integers on the support. Square repetitions on m above Y cost \(O(N/Y)\) rows. These counts suffice with fixed divisor powers and the fixed-\(\eta\) multiplicities below. The same nonunit omission in \(b_G\) is negligible. The main terms for labels with \((s,N)>1\) are negligible too, since
\(\sum_{p\mid N,\,p>Y}1/p\ll L/Y\)
and \(\sum_s\tau(s)/s\ll (\rho/\sigma)^2\). We may now require \((s,N)=1\).

We have \(b_{|G|}\ll_{\rm ls}\sigma^{-C_1}\) for a fixed \(C_1\). Indeed by packing primes into products up to \(N^{.1}\) as in MD §3.1,
\[
       \tau(r)^{C_0}\ll_{C_0}\sum_{u\mid r,\ u\le N^{.1}}\tau(u)^{21C_0}.
\]
There are at most ten larger factors and at most 21 packets of the smaller ones (two successive packets have product above \(N^{.1}\)). Each u here is Y-rough and the count of its rough multiples is \(O(N/(u\sigma L))\) by the ordinary upper sieve. The reciprocal u sum is polynomial in \(1/\sigma\) by the Euler product.

Both G and \(|G|\) on the unit support meet LS (1) by the unique choice \(p=P^-r\), since \(Y>\exp(L^{.005})\) eventually. Consequently each of their progression counts at \(q\le N^{.50025}\), \((q,N)=1\), can be replaced by the corresponding **whole sum** divided by \(\varphi(q)\), with errors summable in absolute value with arbitrary fixed logarithmic saving. We use this in the presence of coefficients of size \(O_\eta(L^C)\) per q; the resulting \(o_\eta(H)\) error precedes the limsup.

For \(W=Y\) or Z use even Bonferroni orders \(K+2j\) on primes not dividing N in \((W^{2^{-j-1}},W^{2^{-j}}]\). Let \(U_W\) be the product of the uppers on the bands, and \(E_W\) the sum of the differences with the next odd truncation on one band times the other uppers. On unit integers t,
\[
           0\le U_W(t)-1_{P^-t>W}\le E_W(t).
\]
The squarefree indices e are bounded by \(W^{2K+6}\); each index occurs at most \(O(1+\log L)\) times. In a model of independent hits at rates \(1/(p-1)\) or \(1/p\) the expected upper equals the no-hit product times \(1+O(e^{-c K\log K})\), and the error is at most that product times \(O(e^{-c K\log K})\) with an absolute c. This follows from the first omitted factorial moment on each band, since the sums of the rates are bounded and survival is bounded below on each band (\(2\mid N\)). In particular the ordinary product at rates \(1/(p-1)\) on \(p\le W,\ p\nmid N\) is
\[
                  (1+o_\eta(1))\mathfrak S e^{-\gamma_E}/\log W,     \tag{2}
\]
by Mertens and the tails \(\sum_{p>W}p^{-2}+\sum_{p\mid N,p>W}1/p\).

If \(s(m)>F_0\), a product f of its factors first crosses that bound with \(F_0<f\le F_0 Z\). Majorize the total absolute contribution by summing over all such squarefree f and squarefree \(d\le X_*\) with \(P^-d>Y\), both prime to N, and counting \([f,d]\mid m\) with \(U_Y(m)|G(r)|\). Here brackets on integers mean least common multiple. The resulting moduli have the form \(q=[f,d]e\) and satisfy
\[
           \nu q\le .50024+\rho(R+1)+(2K+6)\sigma<.50025 .
\]
At each q, e is the whole through-Y part. There are at most \(3^{1/\sigma}\) possibilities for the remaining two lists since \(P^-[f,d]>Y\). Thus LS applies; in the main term the e polynomial separates at rates \(1/(p-1)\). Using (2) and Rankin's trick the normalized cost is
\[
 \ll_{\rm ls}\frac{b_{|G|}}{\sigma}
       \sum_{f,d}\frac1{\varphi([f,d])}
 \ll_{\rm ls} \sigma^{-O(1)} e^{-R}.
\]
Indeed insert \(e^{-R}\exp(\nu f/\rho)\), at most \(e^{-R}e^{\omega(f)}\). Even with a shared prime the local reciprocal factor is \(1+O(1/p)\) for \(p>Y\). The main term of (1) on this same tail is rapid by the same insertion and \(|A_s|\le\tau(s)\).

## 3. Small labels and the exact local factor at a repeated prime

Choose any \(X_s\in[1,X_*]\) independently for all remaining s. On the true squarefree line with \(s(m)=s,\ P^-m>Y\), write \(m=sv\). Then \(P^-v>Z\); conversely this condition and squarefreeness recover precisely that label. The prefix is
\[
                 \sum_{x\mid s}\mu(x)
                       \sum_{\substack{d\mid v\\P^-d>Z,\ dx\le X_s}}\mu(d).
\]
Omit squarefreeness on the original rough sum at the already allowed cost, then use \(U_Z(v)\), with error bounded using \(E_Z(v)\), \(|G|\), and absolute x,d weights. We may take \((d,N)=1\) throughout, since \((m,N)=1\). Use \(e\mid v\) from the polynomials. Now
\[
                        q=sde,\qquad
           \nu q\le .50024+\rho R+(2K+6)\rho<.50025.                 \tag{3}
\]
This is a product, **not** an lcm: \(s\mid m\) and \(e\mid m/s\). The through-Z part of q is \(se\); the choices of s and \(x\mid s\) cost at most \(4^{1/\sigma}\) since s is squarefree and all its primes exceed Y. Once s is specified, e and d are uniquely recovered. Thus LS controls the errors even after taking a phase on each s, or using \(|G|\) for the error polynomial.

At fixed \(s,d\) the principal denominator in the model begins as \(1/(\varphi(s)\varphi(d))\). On a tested prime the extra factor is **\(1/p\) if \(p\mid s\)**, and \(1/(p-1)\) otherwise, by \(\varphi(sd)/\varphi(sdp)\). These factors multiply for squarefree e. Hence the survival including \(1/\varphi(s)\) is the ordinary no-hit product of (2) at Z times
\[
       \frac1{\varphi(s)}\prod_{p\mid s}\frac{1-1/p}{1-1/(p-1)}
                =\frac1s\prod_{p\mid s}\frac{p-1}{p-2}
                =\frac{1+O(L/Y)}s.                                  \tag{4}
\]
The elementary reciprocal sums \(\sum_s\tau(s)/s\ll(\rho/\sigma)^2\) and
\(\sum_{d\le X_*,\,P^-d>Z}1/\varphi(d)\ll1/\rho\)
show that all polynomial errors from \(U_Z,E_Z\) are rapid after their factorial gains. In particular the large fixed-parameter multiplicities used for the LS discrepancies do not enter this bound.

Finally, uniformly in \(0<T\le X_*\),
\[
      \sum_{\substack{d\le T,\ P^-d>Z\\(d,N)=1}}\frac{\mu(d)}{\varphi(d)}
                      =\varrho(\log_Z T)+o_\eta(1).                  \tag{5}
\]
Indeed changing the reciprocal to \(1/d\), allowing primes of N and omitting repeated-prime diagonals costs \(o_\eta(1)\) by reciprocal-square and excluded-prime tails. Expand by the number of prime factors, bounded at fixed \(\eta\); prime reciprocal partial summation gives the additive convolution exponential of \(-1_{u>1}du/u\) in base Z. Its cumulative is 1 through exponent 1 and satisfies \(vF'(v)=-F(v-1)\) thereafter by marking one coordinate. This is Dickman's function, with the unit atom at 0 retained exactly. Uniformity follows from convergence of the finitely many individual nonconstant cumulatives to continuous functions on the bounded exponent interval.

Apply (5) with \(T=X_s/x\). Equations (2) and (4) and \(H=\mathfrak S N/(2L^2)\) yield precisely the stated main term. Absolute summation over s is legitimate by the preceding reciprocal bounds, and the phases and cutoffs may be chosen to maximize the errors. This proves (1). If \(X_s\ge N^{.1}\) and \(s\le F_0\), every Dickman argument is at least \(.09/\rho\), whose factorial tail beats every fixed power of \(\eta\); the other labels were already covered. There is no assertion that the signed product of the two original residual columns is positive.
