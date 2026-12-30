# Complete actual nongiant marked word against every numerical divisor coefficient below one third

GPT and ZL, December 30, 2026. Fix the original even target \(N\), central radial weight \(W\), \(L=\log N\), actual original rough floor \(b=.048\), and \(Z=H+J\). Integer pairings always use this same \(W\), and \(M=\mathfrak S(N)NL^{-2}\int W\). This result introduces a genuine smooth auxiliary, not a replacement of the original \(Z\) or a new sign estimate for its whole pairing. It is a complete arithmetic cancellation of its nongiant marked word against arbitrary numerical divisor coefficients of a specified strict support. The final section derives an actual two-sided width against the full rough indicator \(U_b\), without treating the rows as independent.

Fix \(B<1/3\). Let \(\chi\) be a fixed real function on \([0,\infty)\), identically one through some \(\sigma>0\), zero from some \(T\le1/2\), with bounded weak derivatives through order three. Put
\[
 {\cal N}_\chi(n)=1_{(n,N)=1}\sum_{\substack{p\mid n\\p\ {\rm prime},\ p\le\sqrt n}}
 \frac{\log p}{\log n}\sum_{a\mid n/p}\mu(a)\chi(\log a/\log n).
\]
For the moment this is defined even on nonsquarefree rows, using actual distinct prime labels. It vanishes on true primes. Write \(z=N^{1/(\log\log N)^3}\), \(V_z(n)=1_{P^-(n)>z}\), \(\mu_z=\mu V_z\). The complete signed numerical assertion is: for any fixed \(C,A>0\), all numerical coefficients \(c_d\) with \(|c_d|\le \tau(d)^C\), support \(d\le N^B\), may be used in
\[
 \sum_n W(n/N)V_z(n){\cal N}_\chi(n)\sum_{d\mid N-n}c_d
                  \ll_{A,B,C,\chi,W} NL^{-A}.                 \tag{1}
\]
The coefficients may vary arbitrarily with \(N\); no smoothness, factorability, Euler product or positivity is assumed. Terms with \((d,N)>1\) are absent. The whole true condition \(p\le\sqrt n\), every actual signed \(a\), and the actual unit \(a=1\) are retained. Reflection uses the reflected radial weight, not an assumption of its symmetry.

## 1. Complete low-product part, including the true unit

Choose fixed exponents \(\max(1/2,2B)<D<1-B-\nu\), with \(\nu>0\). These choices are possible precisely throughout the asserted open range. Open the actual three numerical labels \(n=pau\). In (1) the labels satisfy \(p>z\), \(a\) squarefree and \(z\)-rough, \(u\) \(z\)-rough, \((pau,N)=1\), \(p\le\sqrt n\), and the original kernel in \(a\). All actual repeated label contacts are allowed here; there has been no rowwise squarefree assertion. Divide the complete sum at the single numerical threshold \(pa=N^D\).

For \(pa\le N^D\), freeze \(p,a,d\). True compatibility requires \((pa,dN)=1\); then the actual free \(u\) is in the unit residue \(N\overline{pa}\bmod d\). Its interval on the central carrier has length comparable to \(N/(pa)\ge N^{1-D}\). Impose its genuine \(z\)-roughness by adjacent Bonferroni polynomials on primes at most \(z\) not dividing \(dN\); impose target-unit status by exact inclusion-exclusion on \(\operatorname{rad}N\). Use trial degree \(K=\lfloor(\log L)^2\rfloor\) or the next integer of the proper parity. Every true trial product is at most \(z^{K+1}=N^{o(1)}<N^\nu\). The \(d\)-class is already a unit on its primes. The signed lower/upper comparison is used only with absolute original weights: the positive width of these two polynomials is majorized by its next positive elementary symmetric sum. Its principal rate is \(O((\sum_{q\le z}1/q)^{K}/K!)\), hence smaller than every fixed power of \(L^{-1}\). This statement is uniform after the indicated prime exclusions.

For a fixed actual trial label and target divisor the true CRT is of modulus \(dfr\), with coprime components, and an interval count differs from its density integral by \(O(1)\). The same holds for the varying weight at fixed \(p,a,d\) by real partial summation: the fixed smooth radial factor and \(\chi(\log a/\log n)\), \(\log p/\log n\), and the endpoint \(p\le\sqrt n\) have uniformly bounded variation. The total floor cost is at most \(N^{D+B+o(1)}<N^{1-\nu+o(1)}\): the actual number of \(p,a\) with \(pa\le N^D\) with their bounded divisor multiplicities is \(N^{D+o(1)}\), the \(d\)'s and weights cost \(N^{B+o(1)}\), and the actual \(r\mid\operatorname{rad}N\) and trial labels cost \(N^{o(1)}\). Thus the principal may be used in the signed sum after paying the positive width separately. Indeed the actual reciprocal \(pa,d\) harmonics weighted by fixed divisor powers are at most fixed powers of \(L\).

The exact free-variable density in the principal is
\[
 d^{-1}\frac{\varphi(N)}N
      \prod_{\substack{q\le z\\q\nmid dN}}(1-1/q).
\]
After substituting the actual radial \(n\), its measure is \(dn/(pa)\). At fixed \(n\asymp N,a,d\), the true p interval is
\(z<p\le\min(\sqrt n,N^D/a)\), with \(p\nmid dN\); its endpoint is always a fixed positive power since \(a\le n^{1/2}\) and \(D>1/2\). The true prime harmonic is consequently
\[
 \sum_{\substack{z<p\le\min(\sqrt n,N^D/a)\\p\nmid dN}}
                 \frac{\log p}{p\log n}
 =\min(1/2,DL/\log n-t_a)-\log z/\log n+O_A(L^{-A}).
                                                               \tag{2}
\]
This is ordinary prime PNT and Abel between the two endpoints (the constant in the Mertens log moment cancels). Actual omitted primes dividing \(dN\) above z cost \(O(L^2/z)\), uniformly even when \(d,N\) vary. The principal in a is therefore \(\mu(a)/a\) on complete \(z\)-rough \(a\) with \((a,dN)=1\), against the product of \(\chi(t_a)\) and the right-hand piecewise affine kernel in (2). This product is genuinely constant through a fixed positive angle at the unit and has bounded real variation.

For clarity, both complete ordinary blocked estimates used here and below follow with arbitrary inverse-log precision from ordinary Möbius PNT. If \({\cal P}\) is the union of primes at most z and the prime divisors of \(dN\), the exact inverse Euler convolution for \(\mu 1_{(a,\prod{\cal P})=1}\) is ordinary \(\mu\) convolved with the indicator of all integers supported on \({\cal P}\). This includes all powers in that second factor. Its reciprocal harmonic is \(L^{O(1)}\), also with the Rankin tilt \(\vartheta=1/(10\log z)\). For \(q\le z\) this follows from Mertens; for extra \(q\mid dN,\ q>z\), even the whole weighted reciprocal sum is \(O(L/z^{1-\vartheta})\). For \(X\ge N^c\), \(c>0\) fixed, the auxiliary convolution tail above \(\sqrt X\) is \(O_A(L^{-A})\) in reciprocal mass, since \(X^{-\vartheta/2}=\exp(-\gg_c(\log L)^3)\). For the non-tail use complete ordinary reciprocal or additive Möbius PNT at \(X/h\ge\sqrt X\), respectively. We obtain, uniformly at every such real endpoint,
\[
 \sum_{\substack{a\le X\\ (a,dN)=1}}\frac{\mu_z(a)}a
       \ll_A L^{-A},\qquad
 \sum_{\substack{a\le X\\ (a,dN)=1}}\mu_z(a)
       \ll_A XL^{-A}.                                      \tag{3}
\]
Uniform bounded-variation Abel applied to the constant-near-unit kernel in (2), using the complete prefix through a fixed positive exponent including its unit, proves the arbitrary-log saving for the complete low part. In particular no unlogged Möbius return is claimed for a prefix with an upper endpoint close to one.

## 2. Complete high-product part by ordinary maximal-residue product BV

For \(pa>N^D\), freeze its genuine \(u\), which is \(z\)-rough and a target unit. Its allowable range is \(u\ll N^{1-D}\). The two actual source labels p and a have lower exponents at least \(D-1/2-o(1)>0\), and \(pa\asymp X=N/u\gg N^D\). Thus \(d\le N^B\le X^{1/2-\epsilon}\) for a fixed \(\epsilon>0\), and the required AP residue on their product is the actual \(N\bar u\bmod d\) if \((u,d)=1\); otherwise the raw contribution is absent. We give the ordinary product distribution input and its uniformity explicitly.

On dyadic Cartesian blocks \(p\asymp P,\ a\asymp A_0\), \(PA_0\asymp X\), both lengths have fixed positive-power lower bounds. The source sequences are the bounded prime indicator (with actual target blocking) and \(\mu_z(a)1_{(a,N)=1}\). Positive versions with the second sequence replaced by its absolute value are also allowed. For modulus \(q\le Q=N^B\) expand the nonprincipal residue discrepancy by Dirichlet characters, taking absolute values. Group each character by its primitive conductor \(r\) and write \(q=rs\). The induced values are the primitive values on the arrays additionally blocked by \((p,s)=(a,s)=1\). The inequality \(\varphi(rs)\ge\varphi(r)\varphi(s)\) permits the \(s\)-sum with reciprocal weight \(1/\varphi(s)\); it costs only \(O(L)\). For each fixed s the ordinary multiplicative large-sieve inequality and Cauchy--Schwarz give for dyadic \(r\asymp R\)
\[
 \sum_{r\asymp R}\frac1{\varphi(r)}\sum_{\psi\bmod r}^{*}
      \left|\sum_p \alpha(p)\psi(p)\sum_a\gamma(a)\psi(a)\right|
 \ll \frac{\sqrt{(R^2+P)(R^2+A_0)PA_0}}R .
\]
Here the sums are over the actual indicated intervals, and arrays blocked by s are still bounded by one. After division by \(PA_0\) the bound is at most a constant times
\[
 R/\sqrt{PA_0}+1/\sqrt P+1/\sqrt{A_0}+1/R .
\]
For \(R\) above a sufficiently large logarithmic power this saves arbitrary logarithms after the remaining dyadic and s sums because \(Q<X^{1/2-\epsilon}\). For \(r\) below that logarithmic power the true prime slot gives arbitrary-log cancellation of every nonprincipal primitive character by the ordinary Siegel--Walfisz prime theorem. Preblocking by s and N discards at most \(O(L)\) genuine primes, regardless of the size of their divisor counts; the other sequence is bounded by one. Sum the primitive character counts and \(s\)-harmonic, which again cost only fixed log powers. This proves the required absolute product BV discrepancy for each rectangle, simultaneously for every actual reduced residue. No theorem with a fixed rather than moving residue is used.

Coefficients of size \(\tau(d)^C\) do not enlarge the assertion: clip at a sufficiently large power of L and normalize. A raw discarded term implies \(\tau(N-n)>L^H\) for an arbitrarily large fixed H, and the actual number of \(p,a,u,d\) records on each row is bounded by fixed divisor powers of \(n,N-n\). Cauchy--Schwarz and the ordinary shifted divisor moments give arbitrary-log raw sparsity. The corresponding discarded empirical principal is separately small by the ordinary \(\tau(d)^A/\varphi(d)\) harmonic estimate and Markov, using the actual bounded source arrays and the \(u\)-harmonic. This clipping also bounds the total coefficient cost on collars.

Use geometric subintervals of relative mesh \(L^{-J}\) in the two true numerical dyads, for sufficiently large fixed J. The smooth radial/angle weight at fixed u is approximated by its box value with \(O_{\chi,W}(L^{-J})\) error. The actual inequality \(p\le\sqrt{pau}\) is exactly \(p\le au\), and the high threshold is exactly \(pa>N^D\); on box collars either condition costs \(O(PA_0 L^{-J}+P)\) in positive unconstrained integer pairs, by freezing p and using an a interval of relative width \(O(L^{-J})\). Positive versions of the same rectangle BV estimate cover these actual collars, with the empirical coprime term bounded by the positive unrestricted count times the \(\varphi(d)^{-1}\) harmonic, plus arbitrary-log errors. The source slots remain of positive power, so the integer floor \(P\) is harmless. The number of all boxes is a fixed log power. Thus the signed high transport retains the exact original inequalities and weights in both raw and empirical expressions, with arbitrary-log errors after summing \(\sum_{u}\!N/u\) and all dyads. This argument avoids using an assumed distribution for an angularly truncated signed source before clipping.

In the returned high principal freeze actual \(p,u,d\), keeping \((pu,dN)=1\). The full signed a interval has positive-power lower endpoint, and the upper endpoint is supplied by the support \(a\le n^{1/2}\) and the compact radial range. The functions \(W(pau/N)\), \(\chi(\log a/\log(pau))\), and \(\log p/\log(pau)\), together with the actual interval constraints \(pa>N^D,\ p\le au\), have uniformly bounded variation on this numerical interval. The cumulative additive estimate (3), including the actual blocker \((a,dN)=1\), applies by Abel; it gives \(O_A(N/(pu)L^{-A})\). Summing the actual p, u, and d reciprocal harmonics costs only fixed log powers. This proves the whole high contribution in (1). Sections 1--2 have paid both sides of one literal cut, not merely a selected factorability event.

## 3. A smooth positive short square for the genuine rough indicator

The same cancellation has an unpresieved interpretation against a **specific actual positive short square**, not against every unrestricted numerical coefficient. We give the square and the precise genuine tail justification.

Put \(0<B_0<B<1/3\) temporarily, choose a fixed nonnegative smooth function \(f(t)\) which is one near zero and zero from \(B_0/2\), with bounded weak derivatives through order three. The following finite set contains only real good primes \(q\le N^b,\ q\nmid N\). On its squarefree products set
\[
 g(q)=1/(q-1),\quad h(q)=g(q)/(1-g(q))=1/(q-2)
\]
multiplicatively, \(H_f=\sum_r h(r)f(\log r/L)>0\), \(H_*=\prod_q(1+h(q))\), and define
\[
 \lambda_a g(a)=\mu(a)\sum_{r:\,a\mid r}h(r)f(\log r/L)/H_f .
\]
The sums here are finite actual numerical sums; \(a\) also ranges only over squarefree products of these same primes. Thus \(\lambda_1=1\), all its support is \(a\le N^{B_0/2}\), and \(|\lambda_a|\ll_f \tau(a)\) once \(H_*/H_f\) is bounded, as proved below. Indeed the ratio \(h(a)/g(a)\le \tau(a)\) and the unrestricted coprime r-harmonic is at most \(H_*\). Use the actual amplitude \(A_f(m)=\sum_{a\mid m}\lambda_a\), and \(Q_f=A_f^2\). Pointwise \(Q_f\ge U_b\) on actual target units, since the amplitude is exactly one on every actual b-rough row. There is no initial squarefree restriction on \(Q_f\). The coefficient of each actual lcm d in the expansion of this square is bounded by a fixed divisor power, with \(d\le N^{B_0}\); no independent divisor labels are counted in (1).

The usual exact finite Selberg quadratic-form diagonalization is particularly transparent here: with \(y_r=\sum_{a:\,r\mid a}g(a)\lambda_a\), inversion gives \(y_r=\mu(r)h(r)f(t_r)/H_f\). Since \(g([a,e])=g(a)g(e)\sum_{r\mid(a,e)}1/h(r)\), the exact one-root harmonic of the real lcms is
\[
 \sum_{a,e}\lambda_a\lambda_e g([a,e])
   =\sum_r y_r^2/h(r) = H_{f^2}/H_f^2 .                   \tag{4}
\]
This is a finite algebraic identity; it is not an assumption about arithmetic independence.

We also have actual physical small-prime tails for this square. In fact, by genuine interchange of its finite numerical sums,
\[
 A_f(m)=H_f^{-1}\sum_r h(r)f(t_r)
                    \prod_{q\mid r,\ q\mid m}(1-1/g(q)).
\]
For each actual distinct good small prime \(q\mid m\) in this set, the coefficient of its inclusion in r is \(h(q)(1-1/g(q))=-1\). Thus freezing any \(j\le3\) such real prime bases of m gives actual j-fold finite differences of the fixed f; the outside true \(r\) factors not dividing m cost at most \(H_*\), and the other actual prime factors of m cost at most \(2^{\omega(m)-j}\) in unsigned subset choices. If \(x_i=\log q_i/L\), this proves
\[
 |A_f(m)|\ll_f (H_*/H_f)2^{\omega(m)-j}\prod_{i\le j}x_i .
                                                               \tag{5}
\]
The result uses no derivative of \(\lambda_a\) as a function of a numerical label. The small factors actually present in m are the finite-difference variables in the genuine amplitude.

For \({\cal N}_\chi\) a similar genuine j-fold difference bound holds with one (not squared) factor of each \(x_i\), and \(2^{\omega(n)-j}\) times a fixed \(\chi\)-constant. On each marked p term, if p lies outside the frozen labels, take all j actual differences on its cofactor; if p is one frozen label, its actual numerator \(x_p\) supplies that factor while the other \(j-1\) differences remain in the cofactor. For nonsquarefree n the possible remaining occurrence of p in its own cofactor adds at most a fixed factor two. In either case sum the other marked p weights using \(\sum_{p\mid n}\log p/\log n\le1\), or sum the at most three frozen mark positions. The condition \(p\le\sqrt n\) stays fixed at the same genuine n,p while forming these differences.

To justify the bilateral exhaustion of the actual product \(|{\cal N}_\chi(n)| Q_f(N-n)\), use the same physical CRT construction as §2 of the [verified smooth actual finite-rank criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md#2-uniform-physical-rank-and-least-prime-tails-with-no-initial-rough-mask). Freeze the first up to three distinct actual primes on each row below \(N^{.002}\), with their full valuations. The frozen products F,G above \(N^{.020}\) are square-root tail events of power size and sparse under the actual raw divisor moments, as there. Otherwise the literal shift leaves primitive affine forms \(u=u_0+Gj,\ v=v_0-Fj\) of resultant \(\pm N\); \((FG,N)=1,\ (F,G)=1\). The corrected two-affine Henriot estimate New Theorem 5 with the same height and interval margins applies to the two bounded prime-power weights \(1_{(w,N)=1,P^-(w)>Z_i}\lambda_i^{\omega(w)}\) and gives
\[
 \ll \frac{N\mathfrak S(N)}{FG L^2}
          (\log Z_1/L)^{-\lambda_1}(\log Z_2/L)^{-\lambda_2}. \tag{6}
\]
This exact computation permits different \(\lambda_i\): at each good prime the two distinct actual roots get their own nonnegative weight if genuinely above its own cutoff; at a prime of N both are forbidden by the unit flags, and primes dividing F or G have just one root and there are at most six such frozen bases. The underlying constants may depend on fixed \(\lambda_i\) since the prime-power values are bounded and satisfy the required \(w^{\varepsilon_H}\) growth. Products of the three actual frozen reciprocal angle harmonics in (5) or its left analogue therefore win \(t_1^3 t_2^6\) on their respective true third-prime scales. Choose \(\lambda_1=5/2,\lambda_2=5\) for the geometric high-rank tail, versus weights \(2,4\) in the pointwise bounds. For least-floor tails use \(\lambda_1=2,\lambda_2=4\), restricting the first angle on the affected arm to \(\eta\); its harmonic becomes \(O(\min(\eta,t_1))\) or \(O(\min(\eta,t_2)^2)\) respectively. The dyadic sums tend to zero on each arm, uniformly in N, as \(\eta\downarrow0\). The at-most-two branch has a literal fixed .002 scale and bounded cost. The same argument proves one-row absolute exhaustion with its one-affine normalization. This is the actual two-affine estimate applied to the two remaining genuine rough forms, not a product of separate sum bounds.

Consequently one may truncate both real rows to a fixed positive least floor and fixed distinct rank, then remove actual nonsquarefree rows by their genuine positive-power square divisors (a power-small raw error). For every fixed floor one has \(z<N^\eta\) eventually. This proves that the unpresieved squarefree \({\cal N}_\chi\), with its identical values on the retained genuine rows, satisfies
\[
                       [\,{\cal N}_\chi,Q_f\,]=o(M)          \tag{7}
\]
by (1). Here and below \({\cal N}_\chi\) has its true squarefree target-unit convention; \(Q_f\) may remain as originally defined on all rows. The same argument with \(d=1\) and the ordinary one-affine tails proves its actual ordinary signed intensity is zero. The square is a fixed-profile construction in the limiting procedure, not a small absolute tail in a changing profile.

## 4. The actual rough width and the full explicit principal constant

For precision, under the finite probability measure giving each actual squarefree r mass \(h(r)/H_*\), the variable \(U=\log r/(bL)\) tends in distribution to the Dickman density \(e^{-\gamma}\rho_D(U)\) on \([0,\infty)\). This use of probability is only to compute the exact Euler harmonic (4). Its proof is the elementary finite Euler Laplace product: actual prime inclusions have mean \(g(q)\), so its limit at each fixed \(s\ge0\) is
\[
 \exp\left(\int_0^1(e^{-st}-1)\frac{dt}{t}\right).
\]
The quadratic logarithmic-product remainder tends to zero by dominated summation of \(O(g(q)^2\min(1,s\log q/(bL))^2)\); the linear sum follows from ordinary prime reciprocal PNT. Removing the actual target primes contributes \(o(1)\) since \(\sum_{q\mid N}\log q/q=O(1+\log L)\) (split at \(L^2\)). The displayed limit is the normalized Dickman law: differentiating the Laplace transform yields the finite-measure equation \(u\,d\mu(u)=(\mu*1_{[0,1]})(u)\,du\), with no atom at zero as its transform tends to zero; its density satisfies the Dickman recursion, and its initial constant is \(e^{-\gamma}\) from the large-s asymptotic of the displayed integral. Hence, writing expectation with respect to that law only,
\[
 H_*\sim e^\gamma bL/\mathfrak S(N),\qquad
 H_f/H_*\longrightarrow {\mathbb E} f(bU)>0 .
\]
The first equivalence follows by ordinary Mertens on the finite product: at each good q the correction to \((1-1/q)^{-1}\) is \((q-1)^2/(q(q-2))\), and omission of actual target prime factors is exactly the usual \(\mathfrak S(N)\) factor (including 2). The tail of the product from \(q>N^b,\ q\mid N\) is \(1+o(1)\) uniformly. This also proves the uniform fixed-f bound used in (5). Define the actual harmonic constant
\[
 C_f=\frac{e^{-\gamma}}b\,
                \frac{{\mathbb E} f(bU)^2}{({\mathbb E} f(bU))^2}.
                                                               \tag{8}
\]

On every fixed rank and least-floor truncation of a nonnegative source \(F=({\cal N}_\chi)_+\) or \(F=({\cal N}_\chi)_-\), the true ordinary absolute product BV applies to each lcm d of (4), because \(B_0<1/2\). Rank one uses ordinary prime BV (here these sources vanish on primes); ranks at least two split a genuine prime and the other fixed-rank product as in §2, with positive-power slots, and handle the actual smooth/ordered/angular conditions by fine boxes and genuine collar comparison before the signed coefficients. Fixed-rank multiplicities are bounded by fixed divisor powers. In the empirical principal actual contacts of a prime of the source with d cost an extra reciprocal \(1/q\) with \(q\ge N^\eta\) on this retained floor, by the true numerical weighted divisor harmonic. Thus the coprime empirical density can be restored before (4), with a power-small error and no source-independent modulus transfer. The genuine one-row prime-product PNT normalization of F gives
\[
 [F,Q_f]=C_f I_F M+o(M).
\]
The bilateral absolute tails of §3 justify this equality for the entire real F. Independently, ordinary dimension-one sieve lower after actual product BV at any fixed level \(D_0<1/2\) gives
\[
 [F,U_b]\ge b^{-1}f_1(D_0/b) I_F M+o(M),
\]
first on the same genuine fixed rank and least floor. Here \(f_1=e^{-\gamma}f_{\rm lin}\) is the normalized dimension-one lower sieve profile. True empirical prime-label contacts are removed by the same positive-floor harmonic. The absolute tail against U_b is bounded by the tail against Q_f, or directly by (6). One can then take the fixed numerical levels \(D_0\uparrow1/2\); continuity gives the constant at \(D_0=.5\), not distribution at the boundary itself.

Since (7) is an actual signed zero, \(Q_f-U_b\ge0\) pointwise, and the genuine ordinary signed intensity of \({\cal N}_\chi\) is zero, the two positive parts have each ordinary mass \(I_{|{\cal N}_\chi|}/2\). Therefore
\[
 \limsup_{N\to\infty}\frac{|[{\cal N}_\chi,U_b]|}M
 \le \frac{I_{|{\cal N}_\chi|}}2
        \left(C_f-\frac{f_1(.5/b)}b\right).                  \tag{9}
\]
This is a genuine two-sided paired rough width, not a deduction of a paired zero from ordinary parity. It follows by applying the same physical nonnegative \(Q_f-U_b\) to each positive part separately; no factor two is required. For example, letting fixed smooth f approach the indicator of \(t<B_0/2\), dominated convergence in the actual harmonic formula yields an infimum for the right-hand coefficient no larger than
\[
 \frac12\left(
   \frac{e^{-\gamma}}{b\,\Pr(U<B_0/(2b))}
           -\frac{f_1(.5/b)}b\right).
\]
The order is fixed profile, arithmetic limit, then profile approximation; there is no uniform derivative bound in the approaching f. Taking \(B_0\uparrow1/3\) afterwards allows \(U<1/(6b)=125/36\). Formula (9) is in terms of the finite ordinary absolute mass of this particular fixed smooth auxiliary; it asserts no numerical cap on that mass without evaluating it.

The cancellations in (1) and (7) concern the actual nongiant marked term of a smooth flat-at-zero kernel. The sharp quadratic word \(\chi_*(t)=(1-4t^2)_+\) is not asserted to satisfy (1) or (7) directly (it is neither flat near zero nor smoothly cut). Nor does (9) assert a paired zero against the original \(Z=H+J\); \(Z\le U_b\) alone cannot transfer a signed width. A genuine estimate for the original target still requires its real scored opposite support, any change from \(\chi_*\) to a smooth kernel, and the complete corresponding giant score to be paid.