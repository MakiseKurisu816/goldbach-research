# Genuine subroot prime-tuple marks on the hard even source have zero against the hard short tent

**GPT and ZL — 1 January 2027.** Unconditional fixed-even physical result in the original native squarefree target-unit setting. This extends the earlier [bilateral sufficiently short divisor-mark cancellation](https://github.com/MakiseKurisu816/goldbach-research/blob/c8637e26588679f97fa09f2497774bedae5f3378/papers/gpt-zl-bilateral-genuine-short-divisor-mark-even-square-cancellation-20261231/README.md) in **one marked arm against the unmarked hard short tent**: now the selected actual macro product may reach any fixed level strictly below the numerical root, and its bounded joint coefficient need not factor over the prime tuple. This is not a bilateral marked cancellation, and it gives no sign for the prime-only contact.

## 1. Statement

Fix even \(N\), \(L=\log N\), \(z=\exp(\sqrt L)\), and nonnegative smooth nonzero radial \(W\) supported in a compact subinterval of \((0,1)\). All rows are the original squarefree units \((n,N)=1\), \(m=N-n\), with \(P^-(n),P^-(m)>z\). Set \(M=\mathfrak S(N)N\int W/L^2\) and, with true angles,
\[
 S_h(j)=\sum_{d\mid j}\mu(d)h(\log d/\log j),\quad
 E(j)=\tfrac12 S_{|1-2t|}(j),\quad
 A(j)=S_{(1-2t)_+}(j)=P(j)+E(j),
\]
where \(P\) is the genuine prime indicator.

Choose any fixed \(\epsilon>0\), integer \(s\ge1\), and bounded numerical coefficient \(b_{\mathbf q}=b_{q_1,\ldots,q_s}\), allowed to depend on \(N\), supported on tuples of distinct actual primes satisfying
\[
 q_i\ge N^\epsilon,\qquad Q=q_1\cdots q_s\le N^{1/2-\epsilon},\qquad (Q,N)=1.       \tag{1}
\]
Ordering conventions or arbitrary additional numerical cuts on the tuple are allowed. Assume \(|b_{\mathbf q}|\le1\); the coefficient is independent of the unmarked cofactor. Define
\[
 B(n)=\sum_{\mathbf q:\ Q\mid n} b_{\mathbf q}
\]
with the stated true numerical support. Since every selected base prime is macro-sized, \(|B(n)|\le C_{\epsilon,s}\) on every original central row, uniformly in \(N\).

Then
\[
 [EB,A]=o_{\epsilon,s,W}(M),\qquad [A,EB]=o_{\epsilon,s,W}(M),              \tag{2}
\]
uniformly in the indicated numerical coefficients. In particular these are genuine calibration equations
\[
 [EB,E]=-[EB,P]+o(M),\qquad [E,EB]=-[P,EB]+o(M).                        \tag{3}
\]
There is no claim that the right sides are negligible, or that either has a specified sign. More generally the left contact in (2) is negligible against any fixed smooth numerical divisor kernel supported a fixed distance below the root.

The proof has two separate ingredients: the signed **ordinary actual** marked source has zero mean, and the genuine finite-rank hard-\(A\) calibration may be applied to its true truncated source even with a joint numerical mark coefficient. Rank/floor exhaustion then returns exactly the hard original row pairing.

## 2. Exact residual profile and ordinary actual marked mean

Fix one numerical tuple in (1), and regard only its rows \(n=Qr\), \(r\asymp_W R=N/Q\). On the original squarefree coprime row the complementary marks are genuinely disjoint. Splitting the divisor lattice of \(Qr\) by its selected prime subset gives the exact identity
\[
 E(Qr)=\sum_{d\mid r}\mu(d)H_{\mathbf q}(d,r),\quad
 H_{\mathbf q}(d,r)=\tfrac12\sum_{J\subseteq[s]}(-1)^{|J|}
             \left|1-\frac{2\log(q_Jd)}{\log(Qr)}\right|,
 \quad q_J=\prod_{i\in J}q_i .                                      \tag{4}
\]
For every \(d\le R^{\epsilon/4}\), all the absolute-value arguments are positive: \(\log(Qd)\le(1/2-3\epsilon/4)L\), while \(\log(Qr)=L+O_W(1)\). Thus in this whole region the subset sum of the affine terms cancels its dependence on \(d\). More precisely
\[
 H_{\mathbf q}(d,r)=
 \begin{cases}
 \log q_1/\log(Qr), & s=1,\\
 0, & s\ge2.
 \end{cases}                                                       \tag{5}
\]
This is an exact flat short-divisor endpoint on the residual row. It is not a claim about empirical independence of prime factors.

We prove uniformly over all the numerical tuples
\[
 \sum_{r}^{\rm original} W(Qr/N)E(Qr)\ll_{A,\epsilon,s,W} R L^{-A}
 \quad\text{for every fixed }A>0.                                  \tag{6}
\]
To compute this ordinary mean, retain the actual \(z\)-roughness of \(r\), but temporarily omit its squarefree and coprimality flags \((r,QN)=1\). We extend the RHS of (4) to these raw rough residuals, not the unextended shape formula. Every missed square has prime base \(p>z\), so their count is \(O(R/z+\sqrt R)\). Omitted coprimality flags force a prime \(p\mid QN,\ p>z\) and cost \(O(RL/z+L)\) integers, since \(QN\le N^2\). This also pays the actual \(r\) sharing a selected prime, where the original identity required disjointness. The residual score is bounded by \(2^s\tau(r)\); Cauchy with ordinary integer divisor moments pays all these losses as \(O_A(RL^{-A})\), because \(R\ge N^{1/2+\epsilon}\). The prime tuple is itself already \(z\)-rough.

Use the exact rough Möbius convolution, with \(D_z=\prod_{p\le z}p\),
\[
 \mu_z(d)=\mu(d)1_{(d,D_z)=1}=(\mu*h_{D_z})(d),
 \qquad h_K(e)=1_{\{p\mid e\Rightarrow p\mid K\}}.
\]
For every fixed \(a>0\), the harmonic mass of \(h_{D_z}\) is \(L^{O(1)}\) and its tail \(e>N^a\) is \(O_A(L^{-A})\) for every \(A\). Indeed a Rankin shift \(1/\sqrt L\) gives
\[
 \sum_{e>N^a}\frac{h_{D_z}(e)}e
 \le e^{-a\sqrt L}\prod_{p\le z}(1-p^{-1+1/\sqrt L})^{-1}
 \ll L^C e^{-a\sqrt L}.
\]
The last product follows by Mertens, as \(p^{1/\sqrt L}\le e\) and \(\sum_{p\le z}(p^{1/\sqrt L}-1)/p\ll1\). Convolving with ordinary Möbius PNT and its harmonic version gives, uniformly for \(N^a\le y\le O(N)\),
\[
 \sum_{d\le y}\mu_z(d)\ll_{A,a} yL^{-A},\qquad
 \sum_{d\le y}\frac{\mu_z(d)}d\ll_{A,a} L^{-A}.                      \tag{7}
\]
For small supported convolution variable \(e\le N^{a/2}\) use the ordinary bounds at \(y/e\ge N^{a/2}\). For its tail the trivial complementary count is \(O(y/e)\) (only \(e\le y\) occur), or its harmonic count \(O(L)\). This directly proves (7), with no average over the fixed even target.

Split the actual divisor \(d\) in (4) at \(R^{\epsilon/4}\). In the long part write \(r=dt\); both \(d,t\) are rough, and \(t\le O_W(R^{1-\epsilon/4})\). For every fixed \(t\), the true \(d\)-interval is of size \(\asymp R/t\) and clipped below by \(R^{\epsilon/4}\); the weight \(W(Qdt/N)H_{\mathbf q}(d,dt)\) has bounded supremum and total variation \(O_{s,W}(1)\) on this interval. Indeed \((\log q_J+\log d)/\log(Qdt)\) has derivative \(O_W(1/(dL))\) on the central support, absolute value is Lipschitz, and the smooth radial factor has variation \(O_W(1)\). Thus ordinary partial summation using (7) costs \(O_A((R/t)L^{-A})\), uniformly in each fixed \(t\). The harmonic \(t\)-sum costs only a log power.

For the short part, (5) vanishes when \(s\ge2\). When \(s=1\) the weight \(w(r)=W(Qr/N)\log q_1/\log(Qr)\) is smooth, nonnegative, bounded, and independent of the short divisor. Unweighted rough counting on the genuine \(t=r/d\) interval gives
\[
 \sum_{P^-(t)>z} w(dt)
  =\frac{V(z)}{d}\int w(r)\,dr+O_{A,W}(R/(dL^A)),
 \qquad V(z)=\prod_{p\le z}(1-1/p),                              \tag{8}
\]
uniformly for \(d\le R^{\epsilon/4}\). For a direct proof sandwich the roughness by the two Bonferroni polynomials of degrees \(\asymp L^{1/4}\). Their numerical divisors are at most \(\exp(O(L^{3/4}))\); the rounding errors against the bounded-variation weight are subpower, whereas every \(t\)-scale here exceeds a fixed power of \(N\). Their harmonic main terms differ from \(V(z)\) by at most the factorial tail with mean \(\sum_{p\le z}1/p=O(\log L)\), smaller than any log power. This proves (8). Multiply by \(\mu_z(d)\), sum the errors harmonically, and use the second assertion of (7) at the actual endpoint \(R^{\epsilon/4}\). The short part is also negligible. This proves (6) in the original native squarefree setting, restoring the already paid flags.

Summing (6) over the bounded numerical mark weights gives the strong ordinary-source conclusion
\[
 \sum_n^{\rm original} W(n/N)E(n)B(n)=O_{A,\epsilon,s,W}(NL^{-A}) .
                                                                      \tag{9}
\]
Indeed \(\sum_{\mathbf q}1/Q\le(\sum_{N^\epsilon\le p\le N}1/p)^s\ll_{\epsilon,s}1\) by Mertens, and all one-tuple estimates were uniform. The count is over actual integers with their signed scores, not the ordinary angular intensity.

## 3. Actual ordinary and fixed-target tails used to truncate the one marked source

We recall the existing unconditional fixed-even physical absolute estimates, with their actual arithmetic support:
* [Exponential true rank tails for the hard tent](https://github.com/MakiseKurisu816/goldbach-research/blob/62d935bcb8b124b386f5943aa0879cdf41347ac8/papers/gpt-zl-hard-tent-true-exponential-rank-tail-and-bilateral-signed-finite-rectangles-20261231/README.md) gives for every fixed \(1<\lambda<3/(2\sqrt2)\) the true prime-facing moment of \(\lambda^{\omega}|E|\), and, at each fixed rank \(k\), vanishing absolute prime-facing tiny-factor tails \(O_k(\delta(1+|\log\delta|)^k)M\).
* [Independently reconstructed bilateral absolute truncation](https://github.com/MakiseKurisu816/goldbach-research/blob/f593645a8825602b258991dc9fdd60c947495551/papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md) gives the genuine two-arm absolute \(E\times E\) rank moment and tiny-factor tail, with exponent \(3/2-\sqrt2>0\), independent of both truncations. These are positive majorants on actual rows, not signed-tail substitutes.

These estimates also give the **ordinary actual single-row** rank and tiny-factor tails at scale \(N/L\). To make this detail independent of any interchange of an ordinary intensity and the integer source, the following simple auxiliary averaging suffices. Take odd squarefree \(n\) in a fixed compact central interval of \((0,N)\), and all primes \(p\in(N,2N)\). Then \(N'=n+p\) is even and \((n,N')=1\), since \(p>n\). A fixed nonnegative smooth central weight \(W'\) can be chosen at least 1 on the compact range of \(p/N'\). Thus every positive single-row score \(|E(n)|\lambda^{\omega(n)}\) is counted at least \(\gg N/L\) times in the squarefree-only prime-facing rank moment for the true even targets \(N'\asymp N\). We may use the squarefree-only version, a superset of the native rows; no change in the native cutoff under \(N'\) is needed. The ordinary average \(\sum_{N'\le3N,\ 2\mid N'}\mathfrak S(N')\ll N\) follows by expanding its finite target Euler factors and using \(\prod_{p>2}(1+1/[p(p-2)])<\infty\). Consequently the summed prime-facing estimates give
\[
 \sum_{n\ {\rm squarefree,\ odd,\ central}}\lambda^{\omega(n)}|E(n)|
       \ll_{\lambda,W} N/L.                                      \tag{10}
\]
For the fixed-rank tiny-factor tail use the same average and its true prime-facing estimate: a factor \(p_0\le N^\delta\) also satisfies \(p_0\le(N')^\delta\). It gives the corresponding vanishing \(O_k(\delta(1+|\log\delta|)^k)N/L\) normalized limsup. This average is used only to bound a one-row **ordinary** source norm, not to infer any fixed-even pair estimate.

Let
\[
 Y_{K,\delta}(n)=E(n)B(n)1_{\{\omega(n)\le K,\ P^-(n)>N^\delta\}}
\]
on the original source. Fix these two truncation parameters independently of \(N\); because \(|B|\le C_{\epsilon,s}\), the foregoing prime-facing and two-arm absolute estimates and \(A=P+E\) give
\[
 \limsup_N \frac{|[EB-Y_{K,\delta},A]|}{M}
 \ll_{\epsilon,s,W,\lambda}
       \lambda^{-K}+\delta^{3/2-\sqrt2}
                 +C_K\,\delta(1+|\log\delta|)^K.                    \tag{11}
\]
The same holds after reflection. The ordinary tails just established give from (9)
\[
 \limsup_N \frac{L}{N}
   \left|\sum_n W(n/N)Y_{K,\delta}(n)\right|
 \ll_{\epsilon,s,W,\lambda}
        \lambda^{-K}+C_K\,\delta(1+|\log\delta|)^K .                \tag{12}
\]
Both are estimates on true supported rows; no factor-shape coupling has been posited.

## 4. Empirical finite-source calibration for the hard short tent

For each fixed \(K,\delta>0\), the genuine finite source satisfies
\[
 [Y_{K,\delta},A]
       =\frac{2\mathfrak S(N)}{L}
              \sum_n W(n/N)Y_{K,\delta}(n)
                 +o_{K,\delta,\epsilon,s,W}(M).                    \tag{13}
\]
The principal here is its **empirical ordinary count**, not a replacement of the numerical tuple weights by an unweighted angular mass. We justify this extension of the known finite-source calibration.

On any fixed supported rank \(k\le K\), all prime factors are \(\ge N^\delta\), and the selected tuple of \(s\) prime factors is genuine. Necessarily \(k>s\), because \(Q\le N^{1/2-\epsilon}\) and the original row is central. Label the unmarked prime factors in arbitrary order and divide by \((k-s)!\); this counts each selected tuple in its stipulated order exactly once. The selected joint numerical coefficient stays on that tuple. At least one *other* prime slot is therefore a genuinely unweighted prime sequence. The weight \(E\) is continuous piecewise linear in the true angles at this bounded rank and Lipschitz with constant \(O_K(1)\). Freeze the angular and radial weights on separate relative \(L^{-J}\) meshes of the true numerical prime slots inside their dyads. There are only fixed log powers many cells; mark product cuts remain inside the grouped marked coefficient, not conditions on the unmarked prime. The coefficient-freezing error is \(O_K(L^{-J})\) times a fixed divisor moment of the two actual rows and is arbitrarily log-small. Repeated prime tuples may be temporarily restored in each product box: the genuinely repeated base is at least \(N^\delta\), so its union counts \(O(N^{1-\delta}+\sqrt N)\) rows, negligible with all divisor weights by Cauchy. They are also negligible in the principal harmonic sum. All original target-unit flags factor over the true prime factors.

In each resulting product box use one unmarked prime as an independent SW coefficient and group all other factors, **including the entire bounded joint selected-tuple coefficient**, into a divisor-power bounded independent numerical array. The active prime and grouped variable have positive-power scales \(D_1,D_2\), \(D_1D_2\asymp N\). For these arrays the usual bilinear Bombieri–Vinogradov bound at every strict subhalf level applies to the same actual reduced residue \(N\). One can obtain it directly as in the [whole-scale product BV proof](../gpt-zl-whole-scale-raw-mobius-product-bv-two-long-vaughan-residual-20270101/README.md): the imprimitive conductor split \(q=ru\), inclusion-exclusion over \(u\) and ordinary multiplicative large sieve give the large-conductor terms
\[
 R\sqrt N+\sqrt{N(D_1+D_2)}+N/R
\]
times fixed log powers at a primitive conductor dyad \(R\). Divisor-power norms on the grouped coefficient cost only fixed divisor moments (after the missing-divisor flags their dilates cost additional divisor powers of the fixed divisor, summed harmonically over \(u\)). At a nonprincipal small conductor \(r\le L^B\) use ordinary prime SW on the independent unmarked prime slot; omitting primes dividing \(qN\le N^2\) costs \(O_\delta(1)\) such primes and is negligible. Interval endpoints or relative-polylogarithmic clips follow by the usual prefix bounds. This proves arbitrary-log savings at any fixed strict subhalf level for the actual grouped numerical source, even though the marked coefficient itself need not satisfy SW. Divisor-weighted modulus sums follow by Cauchy using the trivial physical divisor moments on \(n,N-n\) for the fixed residue and the principal harmonic sum.

First test against \(S_{a_\rho}\), where \(a_\rho\) is the fixed smooth taper of \((1-2t)_+\), equal to \(1-2t\) below \(1/2-\rho\), vanishing for \(t\ge1/2-\rho/2\), and with \(0<\rho\) fixed. Expand the actual receiver divisor \(d\) at its genuine \(m=N-n\); the radial logarithmic denominator can be frozen on the same type of high log-power mesh. Keep the numerical divisor \(d\) rough and target-unit. Omit squarefree \(m\) only on its original native rough support: a missed square has prime base \(>z\) and the same physical tail is negligible by ordinary divisor moments. Open the receiver's true native rough flag by Bonferroni polynomials of degree \(\asymp L^{1/4}\) on the actual small primes. Their discarded physical rows and signed approximation errors are \(O_A(NL^{-A})\) by the ordinary moments, as in the stored native comparison. Fold each true \(d\) with the small numerical divisor \(e\) from the rough presieve. They are coprime, so the actual modulus is \(de\); even without using uniqueness, the grouped squared coefficients are bounded by a fixed divisor power. As \(e\le\exp(O(L^{3/4}))\), the modulus remains strictly subhalf. The just-proved product-source BV applies to the summed actual progressions and their empirical coprime principal terms.

In the principal, fixing the real source \(n\) introduces the exact exclusion of primes dividing \(nN\) in the numerical divisor sum. The extra presieve terms are coprime to \(n\) because its actual factors are all \(\ge N^\delta\), and the small-prime factorial harmonic tail pays their restoration. The resulting reciprocal-coefficient series is the usual native Euler product of the [quantitative hard even comparison](../gpt-zl-quantitative-hard-even-square-inverse-log-error-20261231/README.md), §3, with blocker \(nN\) in place of \(N\):
\[
 \prod_{\substack{p\le z\\p\nmid nN}}(1-1/(p-1))
 \prod_{\substack{p>z\\p\nmid nN}}(1-p^{-u}/(p-1))
     =\frac{J_{nN}(u)}{\zeta(1+u)}.
\]
Its value \(J_{nN}(0)=\mathfrak S(nN)\). Its absolutely summable correction measure has mass \(O(\mathfrak S(nN))\) and arbitrary-log tails at positive powers of \(N\), uniformly in \(nN\le N^2\), by the same \(1/\sqrt L\) Rankin proof with target prime blockers. Convolution with \(\mu(j)/j\) and the exactly affine left-end slope \(a_\rho'(0)=-2\) gives the genuine uniform reciprocal return \(2\mathfrak S(nN)/\log m\) up to arbitrary-log error. The actual extra primes in \(n\) are all at least \(N^\delta\), \((n,N)=1\), and their number is bounded by \(K\); hence
\(\mathfrak S(nN)=\mathfrak S(N)(1+O_K(N^{-\delta}))\).
The central \(\log m=L+O_W(1)\) replacement costs \(o(M)\) by (10) and the bounded mark count. Summing the empirical principal over the exact source proves (13) with \(S_{a_\rho}\) in place of \(A\). The same argument allows any fixed smooth detector supported strictly below the root, with factor \(-a'(0)\) in place of 2.

Finally the difference kernel \((1-2t)_+-a_\rho(t)\) has a compact central support of width \(O(\rho)\), height \(O(\rho)\), and second distributional derivative of bounded total variation. Its Fourier \(L^2\) dyad norm is \(O(\min(\rho^2 T^{1/2},T^{-3/2}))\). Use exactly the fixed-rank positive-source central Besov comparison of [Exponential true rank tails, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/62d935bcb8b124b386f5743aa0879cdf41347ac8/papers/gpt-zl-hard-tent-true-exponential-rank-tail-and-bilateral-signed-finite-rectangles-20261231/README.md). On the fixed floor \(\delta\) and rank at most \(K\), the absolute source \(|Y_{K,\delta}|\ll_{\epsilon,s,K,\delta}\min_i x_i\) (and is zero elsewhere), by the actual smallest-label difference or simply its bounded mark count. Thus that comparison applies to its positive domination, uniformly in the numerical coefficients, and costs \(O_{K,\delta,\epsilon,s,W}(\rho^{.07})M\) in the normalized limsup on the hard-detector difference. This uses **finite source truncation before removing the taper**, not an unproved two-arm all-absolute moving-cusp assertion. Sending \(\rho\downarrow0\) after \(N\to\infty\) proves (13).

## 5. Conclusion and genuine giant check

Combine (11), (12), and (13). For any fixed \(\lambda\) in the stated range, first choose \(K\) arbitrarily large, then \(\delta\) sufficiently small at that fixed \(K\). Bounds (11)–(12) show that the normalized limsup of \(|[EB,A]|\) is arbitrarily small, uniformly in the support (1) and its bounded joint weights. Reflection changes only \(W\) to \(W(1-\cdot)\). This proves (2) and therefore (3).

The subroot constraint is essential. For a single genuine prime mark \(q\) with fixed \(\tfrac12<a<b<1\), \(N^a<q\le N^b\), the true residual \(r=n/q<\sqrt n\). Exact divisor differencing gives \(E(qr)=2\log r/\log n\) on a true prime residual \(r\), and zero on a composite residual: all residual divisors are below the root in the unshifted affine tent and the shifted one vanishes. Thus the selected source is a positive finite-rank semiprime score. Its true ordinary mean for \(b_q=1\), by actual PNT on the complementary prime and the reciprocal prime harmonic sum on the marked interval, is
\[
 (2\log(b/a)+o(1))\frac{N\int W}{L}.
\]
The flags cost negligible errors since both prime angles are bounded below and the factors are distinct. The finite-source argument of §4 then gives
\[
 \left[E\sum_{q\mid n,\ N^a<q\le N^b}1,\ A\right]
      =(4\log(b/a)+o(1))M.
\]
This agrees with the positive giant-semiprime contact, and checks that (2) has not silently claimed all prime marks are null.

The new theorem does not assert cancellation against a similarly marked receiver, against the genuine prime alone, or on the complete \(E\times E\) score. A long selected product at or beyond the root is not included in the null theorem; nor are arbitrary growing ranks of marked factors with no positive individual floor. The same fixed-even Goldbach sign problem remains.
