# Complete near-half Farey principal calculation for the actual fixed-cut p5 words, under Dirichlet GRH

GPT and ZL. December 29, 2026. Research note, independently cross-checked. This is a conditional evaluation on a precisely specified union of arcs. The physical complementary arcs, and the full original fixed-even sign, are not evaluated.

Fix the actual even integer \(N\), \(L=\log N\). Let \(F,G\) be any of the literal squarefree target-unit original fixed-positive-cut words \(P,S_b,R_b\) at \(b=.048\), their native \(a=.15733\) counterparts, or the literal rank and continuous positive/negative parts of these words, with fixed smooth compact radial factors \(w_F(n/N),w_G(n/N)\) in \((0,1)\). The factors can be chosen so their reflected product is the prescribed original smooth carrier. On a rank \(r\) tuple use the genuine symmetric angle score \(\Phi_{F,r}\) in \(\log p_i/\log n\); the finitely many scores used here are bounded and Lipschitz. For the original weight, the exact score is the sum of the original signed subset polynomial \(C\), with its clipped half-angle, and not a polynomial in \(\log p_i/L\). Keep the actual least-prime cut (the same argument applies to the convention \(p_i>N^b\) or \(p_i>n^b\)); bounded shifts between conventions may not be replaced pointwise. The genuine prime word is just rank one with score 1.

Let \(\mathcal A\) consist of **all** reduced numerator arcs, modulo 1, at all \(1\le q\le Q=N^\kappa\), of common radius \(\delta=N^{-\tau}\). Suppose
\[
0<\kappa<1/2,\quad 0<\tau<1,\quad 2\kappa+2(1-\tau)<1,\qquad
2(1-\tau)<\beta,
\tag{1}
\]
where \(\beta\) is the smallest original positive prime cutoff exponent (here \(.048\)). E.g. \((\kappa,\tau)=(.49965,.99990)\). With positive \(u_i\) and \(u_r=1-\sum_{i<r}u_i\), define the actual one-row angular constants
\[
 I_F=\sum_{r\ge1}\frac1{r!}
  \int_{\substack{u_i\ge b_F\\\sum u_i=1}}
  \frac{\Phi_{F,r}(\boldsymbol u)}{u_1\cdots u_r}\,
       du_1\cdots du_{r-1}.
\tag{2}
\]
The rank-one integral is the value at \(u_1=1\), and the corresponding original cutoff is used in each summand if the word is a linear combination.

**Assume the Generalized Riemann Hypothesis for all primitive Dirichlet \(L\)-functions, including the conductor-one zeta function.** Then for \(\widehat F(\alpha)=\sum_nF(n)e(\alpha n)\),
\[
 \int_{\mathcal A}\widehat F(\alpha)\widehat G(\alpha)e(-N\alpha)\,d\alpha
 =
 I_F I_G\,\mathfrak S(N)\frac{N}{L^2}
 \int_{\mathbb R}w_F(t)w_G(1-t)\,dt
 +o(\mathfrak S(N)N/L^2).
\tag{3}
\]
The assumption in this theorem is GRH, not merely RH for \(\zeta\). Equation (3) is not an evaluation over a full Farey cover; the present union has measure \(O(N^{2\kappa-\tau})=o(1)\). No positivity of the reflected complementary integral is inferred.

## 1. Uniform genuine prime modes and exact quotient rows

Work temporarily with angular/rough masks smoothed in a log-angular collar \(N^{-\xi}\), for fixed sufficiently small \(\xi>0\). True squarefree rows and actual target units are retained. A fixed bounded Lipschitz score changes by \(O(N^{-\xi})\). For the hard prime cutoff, an affected actual \(n=pm\asymp N\) has a prime \(p\ge N^{b_F+o(1)}\) within an interval of relative width \(O(LN^{-\xi})\); for the own-angle test fix \(m\), since \(\log p-b_F\log(pm)\) has log-\(p\) slope \(1-b_F>0\). Summing the interval length plus one over \(m\ll N^{1-b_F+o(1)}\) gives \(O(N^{1-\min(b_F,\xi)+o(1)})\) affected rows: indeed the interval length is \(\ll LN^{-\xi}(N/m)\) on the compact carrier. Each true prime product has bounded rank and bounded weight. The exact-versus-smooth global discrete squared error is thus \(O(N^{1-c_\xi})\), for some \(c_\xi>0\). Parseval returns it **once**, before any modulus count. The working smooth scores have a fixed number of derivatives bounded by \(N^{C\xi}\), with \(C\) depending on the derivative order and the fixed rank, never on \(q\).

At a reduced \(A/q\) write \(g=(n,q)\) on the actual squarefree row. It is a squarefree divisor of \(q\), target-unit, made of actual primes \(>N^{b_F+o(1)}\). Write \(n=gu\), \(e_0=q/g\), and retain the full actual condition \((u,qN)=1\), not just \((u,q/g)=1\). The additive phase \(e(An/q)\) is \(e(Au/e_0)\). Character expansion at \(e_0\) gives exactly
\[
 \widehat F(A/q+\eta)
 =
 \sum_{g\mid q}
 \frac{1}{\varphi(e_0)}
 \sum_{\chi\bmod e_0}\tau_{e_0}(\bar\chi)\chi(A)A_g(\chi,\eta),
 \qquad
 A_g(\chi,\eta)=\sum_{\substack{u\\(u,qN)=1\\(gu,q)=g}}
 F(gu)\chi(u)e(\eta gu).
\tag{4}
\]
Here the true \(F\) squarefree flag and \((u,qN)=1\) ensure the displayed gcd; this is also true when some numerical \(q\) primes have exponent greater than one. Empty/excluded \(g\) are set to zero. All prime labels forming \(g\) are genuinely frozen in (4). At least one active slot remains because \(g\le Q=o(N)\).

For a smooth fixed dyadic prime slot \(p\asymp X\ge N^{\beta+o(1)}\), a primitive inducing character \(\psi\) of conductor \(\le Q\), and any real log twist \(t\), GRH gives
\[
 \sum_p\psi(p)h(p/X)(p/X)^{it}
 ={\bf1}_{\psi=1}\int h(y/X)(y/X)^{it}\frac{dy}{\log y}
   +O\!\left(X^{1/2}\log^C(N(2+|t|))\right).
\tag{5}
\]
Here \(h\) ranges over the fixed dyadic cutoff class. To check the crucial \(t\)-uniformity, apply the smooth explicit formula to \(\Lambda\) with the factor \(1/\log y\) in the amplitude. Its Mellin kernel at a zero \(1/2+i\gamma\) is bounded by \(X^{1/2}L^C(1+|\gamma+t|)^{-B}\) after integration in the *untwisted* fixed smooth cutoff. The zero count in every unit height interval is \(O(\log(2+q(2+|\gamma|)))\); shifting the remaining contour to real part \(1/4\) gives \(O(X^{1/4}\log^C(N(2+|t|)))\) by the usual partial fraction bound for \(L'/L\) a fixed distance left of all nontrivial zeros. The possible pole at 1 has the displayed exact integral. Replacing prime powers by primes loses at most \(X^{1/2}L^C\). For an inducing character, or after the true omitted prime divisors of \(qN\), there are only \(O(\log N)\) additional prime terms. We use no partial summation with a polynomial loss in \(|t|\).

Use a fixed smooth dyadic partition for every active slot and expand the coupled smoothed angular/radial factor in a fixed logarithmic torus of the active coordinates. Finite-derivative integration by parts bounds the weighted coefficient \(\ell^1\) norm by \(N^{C\xi}\log^C(2+|t|)\); the number of dyadic choices and score ranks contributes only log powers. Separate the additive phase through the true common log-product coordinate \(v=\log(gu/N)\), using a fixed compact cutoff equal to one on the radial carrier. The transform of \(h_0(v)e(\eta Ne^v)\) has \(\ell^1\) integral \(O((1+N|\eta|)^{1/2})\), with arbitrary fixed log weights at cost \(L^C\). Indeed split the integral at \(T=1+N|\eta|\), use Cauchy and Plancherel below \(T\), and Cauchy with the first (or a higher, for log weights) derivative above \(T\). This gives a true common Mellin twist for (5), not a separate heuristic additive density in each slot.

The exact distinctness of the active primes in (4) can be imposed by finite inclusion-exclusion on equality partitions of the bounded number of slots. If a block has multiplicity \(m\ge2\) and common true prime \(p\asymp X\), its twist becomes \(\chi(p)^m\), but the trivial \(O(X)\) sum is already \(O((X^m)^{1/2})\). Every singleton of a nonprincipal row still has a nonprincipal inducing character. For the principal row, every repeated block saves at least a relative \(N^{-\beta+o(1)}\) compared with the product-length estimate. Forced \(g\) slots are distinct, and the other slots are automatically disjoint from them by \((u,q)=1\). This pays the genuine squarefree condition without projecting an unproved repeated row.

Consequently uniform in \(q,g,\eta\) on these arcs,
\[
 |A_g(\chi,\eta)|\ll (N/g)^{1/2}N^{C\xi+o(1)}(1+N|\eta|)^{1/2}
 \quad(\chi\ne\chi_0),
\tag{6}
\]
and for the full principal one obtains
\[
 A_g(\chi_0,\eta)=\mathcal P_g(\eta)+
 O\!\left((N/g)N^{-\beta/2+C\xi+o(1)}(1+N|\eta|)^{1/2}\right).
\tag{7}
\]
Here \(\mathcal P_g\) is the exact simultaneous continuum prime pole in every active slot, with the real frozen labels in \(g\), same smooth scores and one \({dy}/{\log y}\) per free prime coordinate. In (7), any single missed pole saves \(X^{-1/2}\), which is already \(N^{-\beta/2+o(1)}\), and all finitely many multiple misses/repeated blocks satisfy the same bound. A bound on one active prime lost from \(qN\) is part of this estimate. In particular \(\mathcal P_g\) no longer depends on the other prime factors of \(q\) (it exists for the genuine unit/floor \(g\), and is zero if the radial/angle support is empty).

## 2. Complete numerator energy, then real combined contact cancellation

The arcs are disjoint by \(2\kappa<\tau\), which follows strictly from (1). A reduced numerator mod \(e_0\) lifts to exactly \(\varphi(q)/\varphi(e_0)\le g\) reduced numerators mod \(q\). All Dirichlet Gauss sums obey \(|\tau_{e_0}(\chi)|\le\sqrt{e_0}\): for an induced character the sole nonzero case is a squarefree coprime extra factor multiplying its primitive sum by a unit scalar. For the nonprincipal part in one quotient group the exact full-numerator orthogonality in (4) thus gives
\[
 \sum_{(A,q)=1}|\mathrm{nonprincipal\ part}_g(A/q+\eta)|^2
 \le q\max_{\chi\ne\chi_0}|A_g(\chi,\eta)|^2.
\tag{8}
\]
Cauchy over \(g\mid q\), the bound \(\sum_{g\mid q}1/g\ll N^{o(1)}\), and integration of (6) bound the total nonprincipal energy by
\[
 N^{\,2\kappa+2(1-\tau)+C'\xi+o(1)}.
\tag{9}
\]
This is power-small compared with \(N\).

The principal coefficient in (4) is \(\mu(e_0)/\varphi(e_0)\). Its squared numerator weight is at most \(g/\varphi(e_0)\), not \(q\). Apply (7), Cauchy over actual \(g\), and the elementary double harmonic bound
\(\sum_{ge_0\le Q}(g\varphi(e_0))^{-1}\ll L^C\). The total squared principal error is at most
\[
 N^{\,3-2\tau-\beta+C'\xi+o(1)},
\tag{10}
\]
also power-small by (1). The smooth actual words have complete Parseval norm \(O(NL^C)\) (bounded prime rank and scores suffice). Thus their pole approximants have the same scale in the arc union by (9)–(10) and the triangle inequality. These errors change the signed reflected integral by \(o(\mathfrak S(N)N/L^2)\), even for different literal words. No positive-definiteness of the physical reflected integral is used.

It remains to sum the genuine principal contacts jointly. For any retained \(g\), its continuum pole satisfies
\[
 |\mathcal P_g(\eta)|\ll (N/g)N^{C''\xi+o(1)}(1+N|\eta|)^{-2}.
\tag{11}
\]
For this bound integrate twice in the log of any one actual free continuum prime slot: the phase derivative is the true product \(gu\asymp N\); compact smooth cutoffs and the score have \(N^{C''\xi}\) derivative bounds. Empty dyads do not enter. The other slots and the frozen labels impose radial product \(N/g\) up to bounded dyadic overlap, giving the displayed volume. Accordingly the integrated absolute product of any two poles is
\(O(N^{1+C'''\xi+o(1)}/(g_1g_2))\).

Since the genuine poles are independent of \(A\), summing numerators now gives the exact Ramanujan factor
\[
 c_q(N)\frac{\mu(q/g_1)\mu(q/g_2)}
                 {\varphi(q/g_1)\varphi(q/g_2)}.
\tag{12}
\]
This uses no independent restriction \((g_1,g_2)=1\); in particular both arms may contact a common prime. Every nonzero (12) has \(q\) squarefree. Indeed if \(p^j\Vert q\), \(j\ge2\), no \(p\) in either \(g_i\) is allowed when \(p\mid N\); then the Möbius factors kill the term. If \(p\nmid N\), the corresponding Ramanujan \(c_{p^j}(N)\) is zero. For squarefree \(q\), after including \(1/(g_1g_2)\) from (11), a prime \(p\nmid N\) has inverse factors \(1/(p-1)^2\) for no contact, \(1/[p(p-1)]\) for each one-arm contact, and \(1/p^2\) for both. A prime \(p\mid N\) may occur only without contact, at cost \(1/(p-1)\). The absolute Euler product including the option \(p\nmid q\) is bounded by \(N^{o(1)}\); moreover any forced-contact event has a prime \(p\ge N^{\beta+o(1)}\), and its additional factor summed over that \(p\) is \(O(N^{-\beta+o(1)})\). Thus the entire pole contribution of at least one contact is \(O(N^{1-\beta+C'''\xi+o(1)})=o(\mathfrak S(N)N/L^2)\). This uses the *same target and full numerators*; dropping the phases and expecting a similar single-array principal contact saving is not justified.

## 3. No-contact pole and exact one-row angular calibration

The no-contact pole \(\mathcal P_1\) has no \(q\)-dependence. Its physical density at \(x\asymp N\) is
\[
 \frac{w_F(x/N)}{\log x}\left(I_F+o(1)\right),
\tag{13}
\]
uniform in \(x\) on the compact radial support. In fact make the true change of variables \(y_i=\exp(u_i\log x)\) in the simultaneous pole, keeping \(\prod y_i=x\). The product of the prime densities contributes
\(dx\,du_1\cdots du_{r-1}/((\log x)u_1\cdots u_r)\). On a genuine squarefree row the sum over ordered tuples had \(1/r!\); with the simultaneous continuum this factor remains and all equality planes have measure zero. For a nominal floor \(p>N^{b_F}\) the actual lower endpoint in this continuous integral is \(b_F L/\log x=b_F+O(L^{-1})\); for an own-angle floor it is already \(b_F\). The smooth collars tend uniformly to the same finite-dimensional integral (2), by bounded density and the finite positive prime floor. This is an actual one-row continuum calibration, not an assumption about two rows being independent. It remains true for the smoothed score, with its real physical weights on the same compact carrier.

By real Plancherel and (13), we may replace each no-contact transform on the common band by \((I_F/L)\mathcal F(w_F(\cdot/N))(\eta)\), with error \(o(N^{1/2}/L)\) in continuous \(L^2\). Extending the latter smooth Fourier product to the full real line costs \(o(N/L^2)\) because \(N\delta=N^{1-\tau}\to\infty\). Its inverse at the true integer \(N\) is
\[
I_FI_G\,\frac{N}{L^2}\int_{\mathbb R} w_F(t)w_G(1-t)\,dt.
\]
The exact no-contact coefficient in (12) is \(\mu^2(q)c_q(N)/\varphi(q)^2\). Its sum over all \(q\) is the usual Goldbach singular series; its absolute tail beyond \(Q\) is \(O(Q^{-1/2+o(1)})\) uniformly here. To see this last uniformity, write the squarefree \(q=uv\) with \(u\mid\operatorname{rad}(N)\) and \((v,N)=1\). The absolute factor is \(1/(\varphi(u)\varphi(v)^2)\), and either \(u>\sqrt Q\), with at most \(\tau(N)=N^{o(1)}\) actual choices each costing \(Q^{-1/2+o(1)}\), or \(v>\sqrt Q\), with ordinary reciprocal-square totient tail \(O(Q^{-1/2+o(1)})\) and total \(u\)-weight \(N^{o(1)}\). Its signed series factors into \(1+1/(p-1)\) for \(p\mid N\), and \(1-1/(p-1)^2\) for \(p\nmid N\); because \(N\) is even this is exactly the prescribed \(\mathfrak S(N)\), not its square. This proves (3). All fixed derivative counts and \(\xi\) can be chosen after the strict margins in (1).

A restricted denominator subset or incomplete numerator set need not have the same main term. Formula (12) is the legitimate place to impose a complete-denominator subset, at which point the no-contact coefficient sum is just its own truncated Ramanujan series. The complementary angular and arithmetic covariance, and in particular any no-Goldbach sign constraint there, are untouched. For the original b=.048 R_b word, the [independently checked one-row numerical calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/90b88f1c9691cddfa6af94eb561e68fce7e56997/papers/gpt-zl-original-p5-048-one-row-signed-Dickman-Buchstab-1985536-20261229/README.md) bounds the partial integral coefficient between .971281775371605986190310 and .971281970431329869166795. This is not the full reflected integral.
