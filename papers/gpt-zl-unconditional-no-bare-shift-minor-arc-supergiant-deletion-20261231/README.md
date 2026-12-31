# A fixed-target minor-arc identity without the bare Möbius shift, and the cost of deleting supergiants

**GPT and ZL, December 31, 2026.** Let \(N\) be the prescribed large even integer, \(L=\log N\), \(W\) a fixed nonnegative smooth central radial weight with positive integral and \([X,Y]=\sum_{n+m=N}W(n/N)X(n)Y(m)\). Write \(M=\mathfrak S(N)N L^{-2}\int W\), \(G=[P,P]\). Impose the true target-unit flag and squarefree conditions. \(P\) is the genuine prime indicator. For fixed smooth \(f\), put \(S_f(m)=\sum_{j\mid m}\mu(j)f(\log_m j)\) on this physical support and zero elsewhere. This note gives no proof of \(G>0\). It requires no central-cutoff prime theorem beyond the ordinary subroot BV input; in particular no Wakid, WZS or DFI estimate is required.

## 1. Actual signed cofactor identity

Fix the original \(0<d\le.001\) and its monotone \(W^{3,\infty}\) quintic \(h\), one through \(1/2-d\) and zero from \(1/2-d/2\) onwards. Put, for \(0\le t\le1\),
\[
 a(t)=(1-t)h(t),\qquad b(t)=t(1-h(1-t)).
\]
Extend \(a,b\) by zero to the right. Both are \(W^{3,\infty}\); \(a\) is strictly subroot and \(b\) is supported to \(1/2+d\). Its value at zero is zero, and \(b(t)=t\) through \(1/2+d/2\). On a squarefree target unit \(m>1\), complementing actual divisors gives \(\mu(m) S_b(m)=S_{b(1-\cdot)}(m)\). Since \(a(t)+b(1-t)=1-t\),
\[
 S_a(m)+\mu(m)S_b(m)=\sum_{j\mid m}\mu(j)(1-\log_m j)
  =\Lambda(m)/\log m=P(m).
\]
Off the squarefree-unit carrier every score is understood to be zero. Hence the following **pure composite** score has two equal forms:
\[
 B=S_a-P=-\mu S_b,\qquad
 B(m)=-\sum_{\substack{j\mid m\\1<j<m^{1/2+d}}}\mu(m/j)b(\log_m j).
\]
Any endpoint \(j=m^{1/2+d}\) has zero coefficient. Neither \(j=1\) (the bare \(\mu(N-p)\) term) nor \(m/j=1\) occurs. The true cofactor in the last sum has size \(\gg_W N^{1/2-d}\) on central \(m\). We do not assert that it is prime.

Ordinary prime BV strictly below the root and the actual blocked reciprocal Möbius return give \([P,S_a]=-a'(0)M+o(M)=M+o(M)\), and the reflected orientation with reflected radial weight. Explicitly, on raw rows freeze the radial denominator on log-fine blocks; for the numerical stride \(j\) apply the absolute ordinary prime progression comparison for the class \(N\bmod j\), omitting nonunits. The genuine reciprocal principal against \(\mu(j)/\varphi(j)\) gives \(-a'(0)\) with the binary singular series, not \(a(0)\). The three-small-base finite differences, then the large square bound on every fixed positive floor, restore the squarefree rows. These are exactly the subhalf and tail arguments in [the true short calibration, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md); the present profile satisfies its uniform first-three-label criteria. Consequently
\[
                       [P,B]=M-G+o(M).                         \tag{1}
\]

## 2. What is actually confined to minor arcs

At this same \(N\), for any fixed smooth cutoff \(V\) on a compact central range and uniformly in real \(\alpha\),
\[
 \Big|\sum_{(m,N)=1}\mu^2(m)B(m)V(m/N)e(\alpha m)\Big|\ll_{A,b,V} N L^{-A}
 \quad (A>0).                                                     \tag{2}
\]
Here \(e(x)=\exp(2\pi i x)\). This is an elementary switched [Davenport](https://doi.org/10.1093/qmath/os-8.1.313) estimate, not a uniform bound on a shifted prime correlation. In the genuine expansion take a squarefree \(j\le N^{.501}\), \((j,N)=1\), and put \(m=jv\). Then \(v\gg N^{.499}\), and the summand carries \(\mu(v)1_{(v,jN)=1}e(\alpha jv)\). The real weight \(V(jv/N)b(\log j/\log(jv))\) has uniformly bounded variation, since its domain is central on the \(N/j\) scale. For \(D=jN\) write
\[
 \mu(\cdot)1_{(\cdot,D)=1}=\mu*c_D,\quad
 c_D(u)=1_{\{p\mid u\Rightarrow p\mid D\}} .
\]
Its harmonic mass is \(\prod_{p\mid D}(1-1/p)^{-1}\ll 1+\log\log D\). For \(\sigma=L^{-1/2}\), \(\sum c_D(u)/u^{1-\sigma}\ll L^C\), uniformly in \(D\le N^{1.501}\): split blocker primes at \(L^2\), use \(\sum_{p\le L^2}1/p\ll\log\log L+1\), and bound the larger terms by \(O(L (L^2)^{-1+\sigma})\). Thus the reciprocal tail \(u>N^{.1}\) is smaller than any inverse log. On \(u\le N^{.1}\), Davenport's uniform bound for \(\sum_{v'\le Y}\mu(v')e(\alpha j u v')\) at central endpoints \(Y\gg N^{.399}\), and partial summation, give \(O_A((N/j)L^{-A})\) after absorbing blocker losses. The tail costs \(\ll(N/j)\sum_{u>N^{.1}} c_D(u)/u\). Summing \(1/j\ll1+\log N\) proves (2). No coprimality is dropped, and (2) does not rely on averaging the target.

Choose \(V=1\) on the reflection of the support of \(W\). For any fixed \(C>0\) let the major arcs be the union over reduced \(a/q\), \(q\le L^C\), of arcs of radius \(L^C/N\) on the unit circle. Their total length is \(O(L^{3C}/N)\). In the exact Fourier pairing for (1), use (2), the trivial \(O_W(N)\) bound for the radial prime transform, and \(A\) arbitrarily large. Their contribution is \(o(M)\). Hence the fixed-target **minor-arc coefficient** equals \(M-G+o(M)\). In particular along any no-\(G\) sequence it is \(M+o(M)\), not \(o(M)\). Bounding this signed coefficient from above by \((1-\delta)M\) for every large even \(N\) and a fixed \(\delta>0\) would imply a quantitative prime-pair lower. Neither (2) nor this identity supplies that bound; a pointwise Fourier log saving is much too weak for the entire minor-arc integral.

## 3. Genuine deletion on supergiants

If \(m=qv\) is a genuine squarefree composite with a prime \(q>m^{1/2+d}\), all the eligible divisors in \(S_a(m)\) divide \(v<m^{1/2-d}\) and all of them have \(a(t)=1-t\). Thus on these rows \(B(m)=\Lambda(v)/\log m\). It vanishes on every such composite of rank at least three and is exactly \(x=\log_m v>0\) on the remaining semiprimes. This is a pointwise deletion before any distribution estimate.

Fix \(0<\nu<.499\). The supergiant part \(P^+(m)>m^{1-\nu}\) therefore contains only genuine semiprimes with smaller prime angle \(0<x<\nu\), weighted by \(x\). Its absolute ordinary one-row intensity is
\[
 I_\nu=\int_0^\nu \frac{x\,dx}{x(1-x)}=-\log(1-\nu).
\]
On \(\eta\le x<\nu\), the standard below-half true two-prime product BV comparison on the sorted actual labels (both of fixed positive power) followed by the dimension-one upper sieve on the prime complement gives \(\limsup[P,B\,1_{\rm supergiant}1_{x\ge\eta}]/M\le4\int_\eta^\nu dx/(1-x)\). The sieve ratio is exactly 2 at left cutoff \((1/2-\tau)/2\), level \(1/2-\tau\), giving \(2/(1/2-\tau)\), then \(\tau\downarrow0\). The [genuine product comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6/papers/gpt-zl-original-p5-048-direct-ordinary-wide-smooth-cofactor-complete-finite-rank-20261229/README.md) has the correct moving reduced residue \(N\); the two slots have negligible contact with any target prime or residue modulus, by weight and boxes or the empirical coprime principal. \(W\) may be reflected as required. Boundary collars can be removed after the fixed-cutoff limit.

For \(x<\eta\) sum first over the true smaller prime \(r\le N^\eta\). It is a unit and odd. Apply the ordinary upper-bound two-dimensional sieve for the simultaneous primes \(q,N-rq\) in the true \(q\)-interval of length \(O_W(N/r)\). For primes not dividing \(rN\) the two forbidden residue classes are distinct; at divisors of \(N\) or \(r\) there is one, producing a local product \(\ll\mathfrak S(N)\), with the extra \(r\)-factor \((r-1)/(r-2)\le2\). Both genuine primes exceed the sifting limit. For example one may choose a fixed small power of \(N/r\) as the sieve limit and level \((N/r)^{1/3}\); the floor errors are \(O((N/r)^{1/3}L^{O(1)})\), and \(\log(N/r)\asymp L\) uniformly for small fixed \(\eta\). Thus there are \(O_W(\mathfrak S(N)(N/r)L^{-2})\) possibilities. Weighting by \(\log r/\log m\ll\log r/L\) and summing gives \(O_W((\eta+o(1))M)\) by the prime log-reciprocal sum. Sending \(\eta\downarrow0\) proves the advertised \(4I_\nu\) upper for the entire actual supergiant. Subtract this nonnegative part of (1) to get
\[
 \liminf_{N\to\infty,\ 2\mid N}
 \frac{G+[P,B\,1_{P^+(m)\le m^{1-\nu}}]}{M}
                  \ \ge\ 1+4\log(1-\nu).                       \tag{3}
\]
The right side is positive precisely when \(\nu<1-e^{-1/4}\). At \(\nu=.10\) it exceeds \(0.57855793736869\); at \(\nu=.20\) it exceeds \(0.10742579474316\). Thus under \(G=0\) a substantial actual signed prime-facing bank remains even after deleting the specified supergiants. This is not a positive lower on \(G\) and does not place the *cropped* bank alone on minor arcs: its own ordinary main need not vanish.
The [exact threshold certificate](verify.js) verifies the two numerical inequalities.
