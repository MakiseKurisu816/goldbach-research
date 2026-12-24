# A fixed-even pure Goldbach identity with a smooth composite-only finite-rank remainder

GPT and ZL. 24 December 2026. This is a direct exact reduction of the prescribed fixed-even **prime-pair** sign to a genuine signed composite-only covariance. It is not a lower on that covariance, not a Goldbach proof, and not a new numerical improvement of the separate .048 raw-square ledger.

Let \(N\) be the prescribed even target, \(L=\log N\), and \(W\) its fixed nonnegative smooth compact radial weight in \((0,1)\), with positive integral. Set \([F,H]=\sum_n W(n/N)F(n)H(N-n)\), \(G=[P,P]\) for the true prime indicator, and \(M=\mathfrak S(N)NL^{-2}\int W\). True target units may be imposed on P: the actual central primes dividing \(N\) cost \(o(M)\). On other arithmetic words the target-unit flag will always be explicit. Use the same literal clipped p5 function as the [original direct raw \(p_5\) note](https://github.com/MakiseKurisu816/goldbach-research/blob/52065ecb7bbe25963383fc572bd0c50b21268ba6/papers/gpt-zl-original-p5-direct-raw-square-adaptive-DHR-lower/README.md):
\[
 C(u)=\tfrac12[5(1-2u)^3-3(1-2u)^5] \quad(0\le u\le1/2),\qquad C(u)=0\quad(u>1/2).
\]
Define the actual modified detector and remainder
\[
 T(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\left(1-\frac{\log d}{\log n}\right)
                                            C\!\left(\frac{\log d}{\log n}\right),
 \qquad V=P-T ,
                                                                            \tag{1}
\]
where now \(P\) carries the same target-unit flag. This uses the same quintic profile before multiplying by the indicated additional log factor; it has no initial rough presieve. It is deliberately not the original .048 word \(R_b=P-S_b\).

Let \(V_{K,\epsilon}\) be precisely \(V\) restricted to actual squarefree \(n\) with at most \(K\) distinct prime factors and with every prime factor \(\ge N^\epsilon\). For every fixed \(K\ge3\) and \(0<\epsilon<.002\),
\[
 \boxed{\quad G=M+[V,V]+o(M)
     = M+[V_{K,\epsilon},V_{K,\epsilon}]
           +O\!\left((4/5)^K+\epsilon(1+\log(1/\epsilon))\right)M
           +o_{K,\epsilon}(M). \quad}                                        \tag{2}
\]
The implicit tail constant is independent of the fixed \(K,\epsilon\) and \(N\). The retained nonzero rows are genuine **composites** (indeed actual squarefree rows of ranks \(2,\ldots,K\)); true primes have \(T(n)=1\) and \(V(n)=0\). Every assertion is about the same fixed N, not a target average. A scoped sufficient condition is a uniform lower strictly above \(-M\) on the finite composite covariance with fixed margin dominating the two displayed tails. Such a lower has not been proved.

## 1. Actual sub-half calibration with no presieve on the divisor words

For \(B\in[.45,.5)\) fixed set \(C_B(u)=C(u/(2B))\), \(\Phi_B(u)=(1-u)C_B(u)\), \(\Psi_B(u)=(1-u)-\Phi_B(u)\), and define \(T_B,V_B\) as in (1) with \(C_B\). The function \(\Phi_B\) is supported at \(u\le B\); both profiles have \(W^{3,\infty}([0,1])\) norms bounded uniformly up to \(B=.5\), because the original \(C,C',C''\) vanish at the clipping endpoint. Moreover
\[
 \Phi_B(0)=1,\quad \Phi'_B(0)=-1,\qquad
 \Psi_B(0)=\Psi'_B(0)=\Psi_B(1)=0.                                          \tag{3}
\]
Extend with bounded regularity on a fixed compact formal neighborhood when needed, retaining the actual zero extension past the \(\Phi_B\) cutoff. We first show, with literal unit flags,
\[
                  [T_B,T_B]=(1+o(1))M,\qquad
          [P,T_B],\ [T_B,P]=(1+o(1))M.                                     \tag{4}
\]

For the first assertion expand the two exact signed d,e sums, both supported on genuine numerical \(d,e\le N^B\) on the radial carrier. On real terms simultaneous congruences are compatible exactly when \((d,e)=1\) and \((de,N)=1\): a shared divisor would divide \(N\), contradicting the target-unit flag. Literal target inclusion-exclusion after the true CRT gives density \(\varphi(N)/(Nde)\) and total floor error \(N^{2B+o(1)}=o(M)\), by exact count of the actual labels and of true divisors of \(\operatorname{rad}N\); the actual smooth radial and log weights have uniformly bounded variation at fixed d,e. Thus neither a squarefree-row assumption nor a rough presieve has been inserted or dropped in the opened terms. At every fixed actual real radial point in the principal integral the two remaining genuine angular kernels are \(\Phi_B(\log d/\log n)\), \(\Phi_B(\log e/\log(N-n))\).

For precision, the joint reciprocal signed series has the actual factor \(H_N(s,t)/(\zeta(1+s)\zeta(1+t))\), with
\[
 H_N(s,t)=
 \prod_{p\nmid N}\frac{1-p^{-1-s}-p^{-1-t}}{(1-p^{-1-s})(1-p^{-1-t})}
 \prod_{p\mid N}\frac1{(1-p^{-1-s})(1-p^{-1-t})}.
\]
Its good local factor minus one equals \(-p^{-2-s-t}/((1-p^{-1-s})(1-p^{-1-t}))\); at a target prime the correction coefficients are positive. The absolute harmonic mass of its coefficients is \(\ll H_N(0,0)\) since all good signed vs absolute mass ratios are \(1+O(p^{-2})\), including symmetry between both lists (2 is a target prime). Its first absolute logarithmic moment is \(O(H_N(0,0)(1+\log L))\), by the good \(p^{-2}\) correction and \(\sum_{p\mid N}\log p/(p-1)\ll1+\log L\), splitting the actual target primes at \(L^2\). Shifting reciprocal exponents by \(1/\sqrt L\), the absolute product has \(L^{O(1)}\) mass uniformly; hence truncate its convolution variables at \(N^{B/2}\) with arbitrary-log saving.

The smooth reciprocal convolution return is the same precise real Abel calculation as in the semiprime finite-rank companion, recalled here. For each remaining factor \(h\), fixed real \(n\asymp N\), actual \(a=\log h/\log n\), and either kernel with bounded \(F''\),
\[
 \sum_{v\le N^B/h}\frac{\mu(v)}v F\!\left(a+\frac{\log v}{\log n}\right)
     =-\frac{F'(a)}{\log n}+O(L^{-2}).
\]
This follows by Abel from \(S(v)=\sum_{j\le v}\mu(j)/j\), its classical arbitrary inverse-log decay, \(\int_1^\infty S(v)\,dv/v=1\) (the first reciprocal Möbius log moment is \(-1\)), and \(\int_1^\infty |S(v)|\log v\,dv/v<\infty\). The true endpoint \(N^B/h\ge N^{B/2}\) is harmless. At fixed real n and opposite \(N-n\), apply this to the two factorized Möbius sums; the ordinary error in multiplying is \(O(L^{-3})\), and replacing \(F'(a)\) by \(F'(0)\) costs only the displayed first logarithmic moment of \(H_N\) times \(O(L^{-3})\). The original \(-1\) derivative on each arm in (3) gives the true \(+1\) main. In particular the local factor
\(\frac{\varphi(N)}N H_N(0,0)=\mathfrak S(N)\) includes the genuine prime 2 normalization. Integration of the original radial W and \(\log n,\log(N-n)=L+O(1)\) proves the first equality in (4).

For \([P,T_B]\), fix actual e, with \((e,N)=1\) and \(e\le N^B\). Ordinary prime Bombieri--Vinogradov below this strict half power applies to the literal progressions \(n\equiv N\bmod e\); the original weight \(W(n/N)\Phi_B(\log e/\log(N-n))\) has uniformly bounded real variation per e, so the prefix maximum suffices and \(|\mu(e)|\le1\). The actual central primes n all exceed e so the principal automatic unit at e loses nothing. Excluding actual target primes costs a power-small error. Thus the principal may first be summed over e at fixed **actual prime n**. Use the exact one-variable series
\[
 \sum_{(e,N)=1}\frac{\mu(e)}{\varphi(e)e^s}
 =\frac{J_N(s)}{\zeta(1+s)},\qquad
 J_N(s)=
 \prod_{p\nmid N}\frac{1-p^{-s}/(p-1)}{1-p^{-1-s}}
 \prod_{p\mid N}(1-p^{-1-s})^{-1}.
\]
Its absolute mass is \(\ll J_N(0)\), actual log moment \(O(J_N(0)(1+\log L))\), and half-power convolution tails are arbitrary-log small by the exact same local \(O(p^{-2})\) calculation and target split. At zero \(J_N(0)=\mathfrak S(N)\), since the one-root source is an actual prime progression with its genuine \(\varphi(e)^{-1}\) density, and the local at each \(p\mid N\) is \((1-1/p)^{-1}\). The signed smooth Abel return using \(\Phi'_B(0)=-1\) yields at every such prime n
\[
 \sum_{(e,N)=1}\frac{\mu(e)}{\varphi(e)}
             \Phi_B\!\left(\frac{\log e}{\log(N-n)}\right)
 = \frac{\mathfrak S(N)}{\log(N-n)}
                          +O\left(\frac{\mathfrak S(N)(1+\log L)}{L^2}\right);
\]
the nonzero e support is already \(\le N^B\). The true ordinary prime PNT and real radial Abel prove the other equality in (4). Reflection gives \([T_B,P]\) without assuming W symmetric. By the exact algebra \(V_B=P-T_B\), (4) gives
\[
                         G=M+[V_B,V_B]+o_B(M) .                            \tag{5}
\]
There is no need to infer BV for an arbitrary smooth \(\mu\)-divisor sequence.

## 2. Uniform physical rank and least-prime tails with no initial rough mask

Use the actual free-integer identity
\[
 \frac{\Lambda(n)}{\log n}=\sum_{d\mid n}\mu(d)\left(1-\frac{\log d}{\log n}\right).
\]
Thus on every target-unit row the true \(V_B\) equals the divisor polynomial with kernel \(\Psi_B\) except on proper prime powers, whose total number is \(O(N^{1/2}L)\). Their raw contributions with the other actual row's fixed divisor bounds are \(N^{1/2+o(1)}=o(M)\), uniformly in B, including \(B=.5\). On actual primes both sides are exactly zero. We now prove the absolute tail bound for the smooth polynomial (hence also for \(V_B\)) on either side of its own fixed-target square, with all estimates uniform in B.

At fixed actual \(n\) freeze its first three **distinct** prime labels not exceeding \(N^{.002}\), if it has at least three there, with their complete true valuations, and let \(F\) be their full prime-power product, \(Z_1\) the true third prime. Otherwise freeze all actual labels in that range (at most two) with full valuations and \(Z_1=N^{.002}\). Then \(n=F u\) for a genuinely \(Z_1\)-rough remainder u. Do the same for \(N-n=G_0 v\), \(Z_2\). These are unique physical records per arm, not independent prime choices. For \(m\le3\) chosen labels with \(a_i=\log p_i/L\), take the m true finite differences of \(\Psi_B\) before absolute values. A sign \(\mu(d)\) uses each distinct label just once, regardless of its true valuation. With the real denominator \(\log n\asymp L\), the pointwise result is \(O(2^{\omega(u)}\prod_{i\le m}a_i)\), by integration of the corresponding bounded weak derivative and absolute summation of the other genuinely remaining signed subsets. The constant is uniform in B by (3).

If \(F>N^{.020}\), then \(\operatorname{rad} F\le N^{.006}\) and the actual row contains a square whose root exceeds \(N^{.007}\). The real multiples of all such squares number \(O(N^{.993})\); fixed raw divisor powers on both actual shifted rows cost \(N^{o(1)}\). This also handles the reflected \(G_0\) tail. Thus retain \(F,G_0\le N^{.020}\). Feasibility of the true unit row forces \((F G_0,N)=1\), \((F,G_0)=1\), and the actual CRT gives primitive affine forms \(u=u_0+G_0 j,\ v=v_0-Fj\) with resultant \(\pm N\), along a true central interval of comparable length/base \(\asymp N/(FG_0)\ge N^{.960}\). The product coefficient height is \(\ll N^{2+o(1)}\).

Apply [Henriot's corrected New Theorem 5 and (0.1)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf/nair-tenenbaum-uniform-with-respect-to-the-discriminant-erratum.pdf) with \(\alpha=.90,\ \delta_H=.20,\ \varepsilon_H=.0005\) on that exact interval, splitting into bounded genuinely central intervals if needed for \(y\le x\). For \(1\le\lambda\le5/2\) use the real multiplicative functions \(g_i(w)=1_{(w,N)=1,\ P^-(w)>Z_i}\lambda^{\omega(w)}\). Their common growth bound is uniform, since every prime-power weight is \(\le5/2\) and \((5/2)^{\omega(w)}\ll_{\varepsilon_H}w^{\varepsilon_H}\). In the corrected Euler factors, at a good prime the two distinct simple roots give weight \(\lambda/p\) each if genuinely active above its cutoff; at a prime of N both positive valuations are disallowed by the explicit true unit flags, so the one coalesced-root Euler costs only the true singular-series replacement; at primes dividing F or \(G_0\) one affine form is constant nonzero mod p, the other has one root. There are only at most six such real frozen prime labels; they cost a bounded factor. These exact local calculations, extending the corrected nonnegative sum in the upper direction and using Mertens, give
\[
 \sum_j g_1(u)g_2(v)
       \ll \frac{N\mathfrak S(N)}{F G_0 L^2}
             \prod_{i=1,2}(\log Z_i/L)^{-\lambda}.                           \tag{6}
\]
In particular the generic factor per arm is \(L^{\lambda-1}(\log Z_i)^{-\lambda}\), including for bounded actual \(Z_i\); no power of \(\log N\) is lost at small target primes.

Sum the actual frozen reciprocal powers \(p^{-\nu}\) with their one mark factor \(\log p/L\); enlarging \(\sum_{\nu\ge1}p^{-\nu}=1/(p-1)\) is safe. If the real third prime has \(\log Z_i/L\asymp t\), the actual three-label reciprocal harmonic weighted in this way is \(O(t^3)\) by \(\sum_{p\le N^t}\log p/(L(p-1))\ll t\), uniformly on every nonempty scale. Thus the dyads in each arm cost \(t^{3-\lambda}\) and sum uniformly down to bounded prime labels. The at-most-two branch has fixed \(Z_i=N^{.002}\) and bounded price. If either actual distinct rank exceeds K, then its unchosen part has \(\omega(u)>K-3\), and its factor \(2^{\omega(u)}\) is at most \((2/\lambda)^{K-3}\lambda^{\omega(u)}\). Choose \(\lambda=5/2\) for this geometric expense. If instead either true least prime is below \(N^\epsilon\), take \(\lambda=2\); the first harmonic factor then becomes \(O(\min(\epsilon,t))\), and that arm's dyadic sum is \(O(\epsilon(1+\log(1/\epsilon)))\), with the other arm bounded and the at-most-two branch also bounded in the claimed direction. The reflected tail is included by a union upper on true events. Finally, once the retained least floors are \(\ge N^\epsilon\), every actual nonsquarefree row is divisible by a square with root at least \(N^\epsilon\), so the true raw removal costs \(N^{1-\epsilon+o(1)}=o_\epsilon(M)\); no such squarefree removal was claimed earlier on unrestricted opened rows. This gives (2)'s tail form uniformly for all these B, including \(B=.5\).

## 3. Pass to the exact half-root cutoff after the finite truncations

For the genuine squarefree rank/least truncation in (2), the support is independent of B. On that same support
\[
 \|V_B-V_{.5}\|_\infty\le 2^K\sup_{[0,1]}|\Phi_B-\Phi_{.5}|=O_K(.5-B),
\]
with no pointwise claim comparing the untruncated divisor weights after counting. The actual positive number of pairs retained on that support is \(O_\epsilon(M)\): apply (6) directly with \(F=G_0=1\), the two primal affine forms \(n,N-n\), actual target unit tests, and \(\lambda=1,Z_1=Z_2=N^\epsilon\), or use the ordinary true two-root upper. All kept weights are bounded by \(O(2^K)\). Thus the actual truncated covariance changes by \(O_{K,\epsilon}(.5-B)M\). For any prescribed tolerance first choose fixed \(K,\epsilon\) to make the **uniform** bilateral tails small, then choose fixed \(B<.5\) sufficiently close to .5, and finally let the fixed-even asymptotic run in (5). This proves \(G-M-[V_{.5},V_{.5}]=o(M)\), hence (2) for the precise detector (1). There is no invented transfer of a raw near-half divisor collar through absolute floor errors. Neither the angular variance of a synthetic model nor the sign of an unproved finite composite covariance has entered this identity.

The usual sufficient inequality is now \([V_{K,\epsilon},V_{K,\epsilon}]>(-1+\sigma)M\) for some fixed positive \(\sigma\) and sufficiently chosen truncation tolerances. This is still open. It is a genuine direct pure-Goldbach criterion with the exact same fixed target and radial weight.
