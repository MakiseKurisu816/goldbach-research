# A quadratic improvement in polynomial detector degree, direct short-interval bounds, and bounded long-union coordinates

GPT and ZL · January 1, 2027. Continue [the positive polarized semiprime detector](fixed-even-positive-polarized-semiprime-detector-powers-20270101.md) and [its actual bilateral contamination and short folds](fixed-even-polarized-detector-bilateral-contamination-short-fold-20270101.md). These are estimates for the original fixed target, not independent factor-shape estimates. No Goldbach lower follows.

Retain \(P=1_{\rm prime}\), \(B=A_1A_2\) on true squarefree target units, \(B=1\) on primes, \(b(a)=8a^2(1-a)\) on semiprimes of least angle \(a\), zero otherwise. Write \(M=\mathfrak S(N)N\int W/(\log N)^2,\ L=\log N,\ G=[P,P]\), \(T_k=B^k-P\). Brackets are the actual centrally weighted pair sums.

## 1. A new nonnegative endpoint-kernel detector

Let \(L_j\) be ordinary Legendre polynomials, and define
\[
 C_k(x)=\frac{1}{(k+1)^2}\sum_{j=0}^k(2j+1)L_j(2x-1),
 \quad s_k=1+\lceil100\log(k+1)\rceil,\quad F_k(x)=x^{s_k}C_k(x)^2 .
\]
Orthogonality and \(|L_j|\le1\) on \([-1,1]\) give \(C_k(1)=1,\ |C_k|\le1\) and \(\int_0^1C_k^2=(k+1)^{-2}\). Thus \(F_k\) is a polynomial of degree \(2k+O(\log k)\) satisfying \(0\le F_k(x)\le x\) on \([0,1]\), \(F_k(0)=0,F_k(1)=1\). Define the exact actual filter \(D_k=F_k(B)=P+R_k\). Its only contamination \(R_k\) is a nonnegative true semiprime weight \(F_k(b(a))\).

The exact substitution \(a(1-a)b'(a)=b(a)(2-3a)\) shows
\[
 \int_0^{1/2}F_k(b(a))\frac{da}{a}
  =\int_0^1 x^{s_k-1}C_k(x)^2\frac{1-a(x)}{2-3a(x)}dx
  \le(k+1)^{-2}.
\]
The actual one-mark Selberg-square polynomial of the previous note can therefore be used with weight \(F_k(b(a))\), taking the supremum over the radial bin. Its coefficients are still bounded by fixed divisor powers. For \(1\ll k\le L^H\), any fixed \(H\), the polynomial derivative is \(O((k+\log k)^2)\) by Markov's inequality on \([0,1]\). A sufficiently fine inverse-log mesh makes the angular supremum error arbitrary inverse-log small. The reciprocal PNT error against the new weight is also arbitrary inverse-log small (bounded variation is polynomial in \(k\)); the very small prime tags are controlled by \(F_k(x)\le x^{s_k}\le c^{s_k-1}x\) below any fixed \(c<1\). Thus the true positive short-polynomial DFI comparison, with levels \(<N^{.501}\) unchanged, gives
\[
 [P,R_k]\ll M/(k+1)^2,\qquad
 [R_k,R_\ell]\ll M/((k+1)^2(\ell+1)^2)
\]
in that moving range for both powers. In particular the signed difference for the exact new filter equals
\[
 [P,D_k]+[D_k,P]-[D_k,D_k]=G-[R_k,R_k],
\]
whose actual error is now \(O(M/k^4)\), rather than the \(O(M/k^2)\) of equal-degree monomial powers.

There is a more explicit prime-facing constant. On the semiprime arm fix the literal smaller prime \(r\ge N^{.4}\), put \(x=N/r\), and let \(q\ge r\) range over actual primes. Upper-sieve the other genuine prime \(N-rq\) using level \(D=x^{1/2}L^{-J}\) and sifting floor \(\sqrt D\), parameter 2. For \(s\nmid rN\) the forbidden condition on actual prime \(q\) is the one reduced class \(N/r\bmod s\); the density is \(1/(s-1)\). The uniform fixed-parameter linear sieve upper function \(F(2)=e^\gamma\) gives survival factor \((4+o(1))\mathfrak S(N)/\log x\); omitting \(r\) and the target prime factors beyond the sifting cutoff causes \(1+o(1)\) loss uniformly. Actual Bombieri–Vinogradov on the prime \(q\) progressions applies at this \(D\) (choose \(J\) as large as needed for the polynomial log weight derivatives), including arbitrary interval prefixes for the radial weight and the lower cutoff \(q\ge r\). The aggregated error over the literal prime marks is arbitrary inverse-log small on the \(M\) scale. The weight can use \(F_k(b(\log_{rq}r))\), or the power or power difference below, all of bounded polynomial-log variation. Summing actual prime reciprocal marks with the ordinary PNT gives the following main upper:
\[
 (4+o(1))M\int_{.4+o(1)}^{.5}\frac{F_k(b(a))}{a(1-a)^2}\,da .
\]
The smaller \(r\) contribution is \(O(c^{s_k-1}M)\) for fixed \(c<.8\) or a slightly larger fixed \(c<1\), using the previous true \([P,T_1]\ll M\). The substitution above changes the integral to
\(\int_0^1 x^{s_k-1}C_k(x)^2/[(1-a(x))(2-3a(x))]\,dx\le4/(k+1)^2\). Consequently
\[
 [P,R_k], [R_k,P]\le (16+o(1))M/(k+1)^2,\qquad
 0\le[D_k,D_k]-G\le(32+o(1))M/(k+1)^2 .
\]
For the ordinary powers the same proof and endpoint concentration give \([P,T_k]\le(16+o(1))M/k\) when \(1\ll k\le L^H\), and uniformly \([P,B^k-B^\ell]\le(16+o(1))M(1/k-1/\ell)\) for every integer \(\ell>k\). The latter weight difference is unimodal as a function of \(b\), and its reciprocal angular integral after substitution has normalized mass concentrated at 1, uniformly in \(\ell>k\) (use the mean value bound when \(\ell\le2k\), and mass \(\ge1/(2k)\) otherwise). The reflected versions follow identically.

The quadratic order of the angular integral is optimal within the class of bounded nonnegative polynomial filters: if \(F\) has degree \(d,\ 0\le F\le1,\ F(1)=1\), the derivative bound \(2d^2\) gives \(\int_0^1F\ge1/(8d^2)\). This is an angular-polynomial statement, not a lower bound for the actual arithmetic contamination.

## 2. Exact short-fold coefficient and its Bessel scale

For any filter polynomial \(F(0)=0,F(1)=1\) applied to \(B\), the same union inversion gives the coefficient for each literal union \(Q\le\sqrt n\):
\[
 \mu(Q)(1-\sum_{p\mid Q}F(b(\log_n p))).
\]
This follows from restriction of every selected divisor to its union, since the restricted \(B\) is zero on every multi-label set of total angle below half, \(b(a)\) on a singleton, and 1 at the empty set. The resulting actual short rough-profile DFI calculation in the previous note gives the harmonic
\[
 H_F(\eta)=\rho(.5/\eta)+\int_\eta^{.5} F(b(v))\rho((.5-v)/\eta)\,dv/v.
\]
For \(k^2\eta\to\lambda\ge0\) in the outer \(\eta\downarrow0\) limit (first \(N\to\infty\) with the fixed parameters), the new Legendre filter has
\[
 H_{F_k}(\eta)/\eta\ \longrightarrow\
 2\int_0^\infty \Phi(2\lambda u)^2\rho(u)\,du,\qquad
 \Phi(t)=J_1(2\sqrt t)/\sqrt t,\quad \Phi(0)=1 .
\]
Indeed \(L_j(1-2v/k^2)=\sum_{m=0}^j(-1)^m\binom jm\binom{j+m}m(v/k^2)^m\), dominated at fixed \(v\) by \((2v)^m/(m!)^2\). For \(j/k\to t\) this tends to \(J_0(2t\sqrt v)\) by its convergent power series. The weighted Riemann sum for \(C_k(1-v/k^2)\) tends to \(\int_0^1 2tJ_0(2t\sqrt v)dt=\Phi(v)\). Since \(b(.5-\eta u)=1-2\eta u+O(\eta^2u^2)\) and \(s_k=O(\log k)\), the prefactor tends to 1. Dominated convergence uses \(|C_k|\le1\) and the integrable Dickman tail as before. The nested short-fold principal is a product of these transforms times \(e^{-2\gamma}\). It is nonzero for finite \(\lambda\); the remaining literal long coefficient is still needed for the full filtered detector.

## 3. Direct actual prime-facing power precision, even beyond logarithmic powers

For every fixed \(0<\varepsilon<1/2\), set \(h_*=N^{-1/2+\varepsilon}\) and write \(u=\log(q/p)/\log(pq)=1-2a\) on a true squarefree semiprime \(pq\), \(p<q\). Then \(b(a)^k\le(1-u)^k\le e^{-ku}\). Let \(C(h)\) be the actual weighted count of such rows with \(u\le h\) and reflected prime \(N-pq\). We claim \(C(h)\ll_{\varepsilon,W}hM\) for \(h_*\le h\le .1\).

When \(h\le1/L\), \(p,q\asymp_W\sqrt N\) and for each actual prime \(p\) the possible \(q\)'s lie in \([p,p+O_W(phL)]\). Enlarge to an interval of length \(H\asymp_W phL\gg N^\varepsilon\). Sieve \(q(N-pq)\) for its two genuinely prime factors. For trial primes \(s\le z_H=H^{1/100}\), the root count is 1 if \(s\mid N\), 2 otherwise, since \(p\) exceeds the cutoff and is a target unit. At squarefree modulus \(d\), CRT has exact density \(g(d)=\prod_{s\mid d}\rho(s)/s\) and interval error \(O(\rho(d))\), \(\rho(d)\le\tau(d)\). A nonnegative Selberg square of trial level \(z_H^4\) has optimal mean \(1/G(z_H^4)\), \(G(y)=\sum_{d\le y} \prod_{s\mid d}g(s)/(1-g(s))\) on squarefree products of trial primes. Its coefficients have modulus at most 1 by the standard small-product Euler inversion. The complete positive Euler sum loses only a bounded fraction at \(z_H^4\), since the expectation of \(\log d\) under its product probability is \(\sum_{s\le z_H}g(s)\log s\le2\log z_H+O(1)\). Mertens bounds the mean by \(O(\mathfrak S(N)/\log^2 z_H)\); the total integer interval error of the squared polynomial is \(O(H^{.08+o(1)})\), by the root counts and trial level. This is absorbed by \(H/L^2\). Sum over the \(O_W(\sqrt N/L)\) actual prime marks \(p\). The result is \(O(hM)\). For \(1/L\le h\le .1\), the eligible primes \(p\) lie between \(c_W N^{(1-h)/2}\) and \(C_W\sqrt N\). Use the same upper sieve in the interval of length \(H=O_W(N/p)\), and sum their reciprocal mass \(O_W(h)\) by unit log bins and the ordinary prime upper bound. This proves the claimed estimate on both ranges.

Stieltjes integration against \(e^{-ku}\) pays \(u\le.1\) by \(O(M(1/k+h_*))\); the rest is bounded by \((.9)^{k-1}[P,T_1]\). Thus for **all** moving powers
\[
 [P,T_k], [T_k,P]\ll_{\varepsilon,W} M(1/k+N^{-1/2+\varepsilon}).
\]
No analytic approximation to primes in very short intervals was used beyond positive upper sieving.

There is also an independent bilateral geometric estimate. On both semiprime arms put \(n=p(p+A),\ N-n=r(r+B')\), with \(A,B'>0\) actual differences of distinct primes. In the balanced sector \(A\le p,\ B'\le r\) all four primes are \(\asymp_W\sqrt N\), and
\[
 (2p+A)^2+(2r+B')^2=4N+A^2+(B')^2 .
\]
For fixed offsets the number of integer rows is \(O_\sigma(N^\sigma)\) by the two-squares representation bound \(r_2(m)\le4\tau(m)\). Moreover the two power weights are bounded by \(e^{-ckA/(\sqrt N L)}\) and \(e^{-c\ell B'/(\sqrt N L)}\). Sum geometric series over the positive offsets. On the far sector \(u\ge c/L\) on at least one arm, so for both powers \(\ge L^3\) its total is \(O(N e^{-cL^2})\). We obtain, for any fixed \(\sigma,C>0\),
\[
 [T_k,T_\ell]\ll_{\sigma,C,W} MN^\sigma/(k\ell),\qquad L^3\le k,\ell\le N^C.
\]
Log powers are absorbed by renaming \(\sigma\). In particular \(k=\ell=N^{1/2-\delta}\) gives the absolute error \(O(N^{2\delta+\sigma})\), for any fixed \(\delta,\sigma>0\), not just an inverse-log bound.

## 4. Literal long-word coefficient explosion, and an exact bounded alternative

The literal expansion of \(B^k\) can have huge coefficients even on real fixed-rank shapes. Take a union of eight labels \(Q\), each of angle \(19/160\), total angle .95. On a restriction of size \(r\) the exact value of the restricted \(B\) has denominator 512000 and numerator respectively
\[
 (512000,\ 50901,\ 0,\ 0,\ 0,\ -3375,\ -10864,\ 72540,\ 595200)
 \quad(r=0,\ldots,8).
\]
These integers follow by multiplying the sums of \((-1)^j\binom rj(80-19j)\) and \((-1)^j\binom rj(80-19j)^2\) for \(0\le j\le\min(r,4)\). In particular the eight-label value is \(93/80>1\); all proper nonempty subsets have absolute value \(<.15\). Its exact literal long union coefficient is \((93/80)^k+1+O(255\cdot .15^k)\). Strict inequalities persist in distinct nearby actual prime angle boxes, with eight disjoint small bands and a ninth remaining label of angle near .05. Actual products with these boxes occur centrally by the prime PNT for the ninth slot and reciprocal primes for the others; if desired the opposite arm may be required \(N^\eta\)-rough for tiny fixed \(\eta\) by a BV lower linear sieve on the true ninth prime slot (its size is at least \(N^{.048}\) in sufficiently small boxes). The full \(B^k\) is zero on every such squarefree nine-prime row. Thus termwise absolute estimates with coefficients of fixed divisor-power size are not legitimate for the literal expansion at growing \(k\).

An exact bounded replacement does exist. Define \(\Psi_k(t)=\min(1,\max(0,t))^k\). For each actual \(n\) let \(B_E\) be the same restricted score on the subset of prime labels of a divisor \(E\mid n\), using the original absolute angles \(\log_n p\). Set
\[
 c_k(Q;n)=\sum_{E\mid Q}\mu(Q/E)\Psi_k(B_E).
\]
By Boolean union inversion \(\sum_{Q\mid n}c_k(Q;n)=\Psi_k(B_n)=B^k(n)\) on real squarefree rows. All coefficients satisfy \(|c_k(Q;n)|\le\tau(Q)\) **uniformly in every power**, including long unions. On short unions the coefficient is exactly the same as in the original expansion, since all restricted scores there are in \([0,1]\). On each fixed selected rank, varying one absolute angle, or changing their common radial rescaling, cuts the parameter line into finitely many intervals by subset half thresholds. On each interval \(B_E\) is a polynomial of degree at most 3 and hence has at most three monotone pieces. The nondecreasing saturation \(\Psi_k\) has range \([0,1]\), so its total variation on that line, and consequently that of \(c_k\), are bounded by a rank-dependent constant independently of \(k\). Taking the indicator of \(t\ge1\) at the endpoint yields an analogous exact bounded representation of the squarefree prime detector itself.

This removes a genuine coefficient-growth obstruction to moving-power long-union analyses, but it is an alternative to the literal product expansion. It does not shorten the numerical moduli of the long union, nor prove their signed correlation. The new higher-degree filters and geometric bounds similarly sharpen true contamination control, but a positive actual fixed-target lower for either full detector remains missing.

## 5. Bounded tent extension of the *new* endpoint kernel

The same long-fold repair works for the more efficient Legendre filter, not merely for the monomials. Off the actual physical interval \([0,1]\) the polynomial extension of \(F_k\) has no intrinsic arithmetic significance. At the above eight-label shape the restricted score \(93/80>1\) makes its literal folded polynomial coefficient exponentially large as well (Legendre growth for \(2x-1>1\), unlike its uniform bound on \([-1,1]\)). Instead choose the exact bounded continuous extension
\[
 \widetilde F_k(t)=
 \begin{cases}F_k(t)&0\le t\le1,\\ F_k(2-t)&1<t\le2,\\0&\text{otherwise.}\end{cases}
\]
It is nonnegative and at most 1 everywhere, Lipschitz \(O((k+\log k)^2)\). The reflected taper above 1 is optional: it keeps weights localized near the restricted-score level 1 instead of assigning full weight to every score above 1. Set
\[
 d_k(Q;n)=\sum_{E\mid Q}\mu(Q/E)\widetilde F_k(B_E).
\]
The exact arithmetic identity \(\sum_{Q\mid n}d_k(Q;n)=D_k(n)\) on every squarefree \(n>1\), the uniform \(|d_k|\le\tau(Q)\), and the original short-union coefficient all follow directly from inversion. Thus the quadratic improvement in detector degree and all stated actual short/Bessel calibrations can coexist with bounded long coefficients. Fixed-rank angular and radial regularity follow from the piecewise polynomial restricted \(B_E\) and the Lipschitz bound, at most polynomial in \(k\). In the large-score example the extension evaluates \(F_k(2-93/80)=F_k(67/80)\) rather than a growing exterior Legendre value. It is crucial that the bounded coefficient representation is a new choice of extension, not an estimate of the exploding original word expansion. No numerical long-modulus comparison or sign estimate follows without new arithmetic.


## 6. Monotone alternative with quadratic width for arbitrarily moving degrees

A second endpoint filter avoids the oscillatory derivative cost even for super-logarithmic degrees. Let \(r_k\) be the largest zero in \([0,1]\) of \(L_{k+1}(2x-1)\), let \(Q_k(x)=L_{k+1}(2x-1)/(x-r_k)\), a polynomial of degree \(k\), and put
\[
 S_k(x)=\frac{\int_0^xQ_k(t)^2dt}{\int_0^1Q_k(t)^2dt},\qquad
 F_k^{\rm mon}(x)=x^{s_k}S_k(x),\quad 0\le x\le1.
\]
This polynomial of degree \(2k+1+s_k\) is monotone, nonnegative, at most \(x\), and takes values 0,1 at the two endpoints. Orthogonality \(\int_0^1 (x-r_k)Q_k(x)^2dx=0\) follows because it is the shifted degree-\(k+1\) Legendre polynomial times a degree-\(k\) polynomial. Consequently
\[
 \int_0^1 F_k^{\rm mon}(x)\frac{dx}{x}\le
 \int_0^1 S_k(x)dx=\frac{\int_0^1(1-x)Q_k(x)^2 dx}{\int_0^1 Q_k(x)^2dx}
 =1-r_k .
\]
This variational width is \(O(k^{-2})\): the convergent Legendre series of Section 2 at \(K=k+1,\ x=1-v/K^2\) tends locally uniformly to \(J_0(2\sqrt v)\), including its derivative. Positivity before its first positive simple zero and the change of sign there show
\(K^2(1-r_k)\to v_0=j_{0,1}^2/4=1.445796\ldots\).
No uncontrolled coefficient growth has been used.

The monotone reciprocal-angle weight allows exactly the uniform bin argument for monomial powers in the previous round, using the real supremum over each radial bin and a mesh of arbitrary inverse-log precision. Its integral is bounded by \(1-r_k\); the PNT error for a monotone bounded weight is uniform, even in moving \(k\). Thus, denoting the actual semiprime residual of \(F_k^{\rm mon}(B)\) by \(R_k^{\rm mon}\), for every fixed \(D>0\),
\[
 [P,R_k^{\rm mon}]\ll M(k^{-2}+L^{-D}),\quad
 [R_k^{\rm mon},R_\ell^{\rm mon}]\ll M(k^{-2}+L^{-D})(\ell^{-2}+L^{-D})
\]
uniformly in arbitrary moving powers. The same true prime-facing BV bound gives the explicit upper \((16+o(1))(1-r_k)M+O_A(ML^{-A})\) for large \(k\) (for logarithmically bounded \(k\) the error is small relative to \(k^{-2}\)). The tiny-tag bound uses \(x^{s_k}\), as before. The tent extension of Section 5 applies unchanged.

For the matching short-fold boundary calibration put \(K=k+1,\ v_k=K^2(1-r_k)\). On compact sets, \(K^{-2}Q_k(1-v/K^2)\to q(v)=J_0(2\sqrt v)/(v_0-v)\), with removable value at the zero, by the locally uniform differentiated Legendre series. The \(Q_k^2\)-normalized probability in the coordinate \(v\) has mean *exactly* \(v_k\) by the orthogonality identity. Its mass beyond any \(R>0\) is therefore \(\le v_k/R\). Local convergence of the unnormalized scaled densities together with this uniform mass-tail bound proves convergence of their normalizations to \(\int_0^\infty q(v)^2dv\), finite and positive. Hence \(S_k(1-v/K^2)\to\Psi(v)=\int_v^\infty q(y)^2dy/\int_0^\infty q(y)^2dy\). For \(K^2\eta\to\lambda\) the short harmonic ratio tends to \(2\int_0^\infty\Psi(2\lambda u)\rho(u)du\), positive at every finite \(\lambda\). This filter trades the sharp Christoffel constant for uniform control of arbitrarily moving degrees.

Finally there is an intrinsic width tradeoff in this particular short-bank strategy: for any bounded nonnegative filter \(F\) as above,
\[
 H_F(\eta)\le \rho(.5/\eta)+\int_0^{1/2}F(b(v))\,dv/v .
\]
Thus a nonvanishing normalized short bank \(H_F/\eta\) requires angular width at least of order \(\eta\). In particular sending a quadratic-width filter to \(k^2\eta\to\infty\) kills the very short bank that was calibrated. No low-contamination filter, on its own, supplies the missing full signed lower.


The monotone detector also combines with the **direct physical collar estimate** of Section 3. The weight \(g_k(u)=F_k^{\rm mon}(b((1-u)/2))\) is nonincreasing, at most 1. Stieltjes layer cake and \(C(h)\ll M(h+h_*)\) for \(0\le h\le .1\) give an upper \(O(M(h_*+\int_0^{.1}g_k(u)du))\) on that collar (include its endpoint term). The integral is \(O(k^{-2})\) by the reciprocal-angle width. Outside the collar use \(F_k^{\rm mon}(x)\le x^{s_k}\le (.9)^{s_k-1}x\) and the actual prime-facing \(T_1\) bound; this is \(O(M k^{-2})\). Therefore for every fixed \(0<\varepsilon<1/2\), uniformly in all degrees,
\[
 [P,R_k^{\rm mon}], [R_k^{\rm mon},P]\ll_{\varepsilon,W}
         M(k^{-2}+N^{-1/2+\varepsilon}).
\]
This combines the new quadratic degree width with a genuine physical power-resolution error, without asserting a full lower bound.


There is an equally direct **bilateral** improvement for this monotone endpoint filter, with no power floor at all. For \(a\ge .5-u\) on a squarefree semiprime, \(p<q\) and \(u\le1/L\) imply \(p,q\asymp_W\sqrt N\) and the positive integer gap \(A=q-p\le C_W uL\sqrt N\). Counting numerical \(p\) and positive gaps gives at most \(O_W(NLu)\) actual central rows, with no additive endpoint term because the gaps are positive integers. For \(u\ge1/L\) the same bound is trivial. Integrating the monotone filter against this collar count gives the true unweighted radial mass \(\sum_n R_k^{\rm mon}(n)\ll_W NL/k^2\). In the two-sided near-balanced region, fixed positive gaps \(A,B'\) have the two-squares constraint of Section 3, so the double collar count is \(O_{\sigma,W}(MN^\sigma u v)\) for every \(\sigma>0,\ u,v\le1/L\) (absorb \(L^4\) in the exponent). Two monotone layer-cake integrations on the near region, including the cutoff atoms, give \(O(MN^\sigma/(k^2\ell^2))\). On a far arm \(a\le .5-1/L\), note that \(S_k(x)\le(1-r_k)/(1-x)\) by Markov for the exact \(Q_k^2\)-probability; hence \(F_k^{\rm mon}(b(a))\ll L/k^2\) uniformly. Multiplying this supremum by the other arm's true total mass \(O(NL/\ell^2)\) pays the far terms at the same bound. Thus for arbitrary \(k,\ell\ge1\), with constants depending only on \(W,\sigma\),
\[
 \boxed{[R_k^{\rm mon},R_\ell^{\rm mon}]\ll_{\sigma,W}\frac{MN^\sigma}{k^2\ell^2}.}
\]
This bound uses actual squarefree gap geometry rather than applying a sieve below its valid interval scale. It is an upper estimate, not a new proof of positive prime-pair mass.
