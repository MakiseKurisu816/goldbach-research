# The major arcs of the fixed-target signed rough count

GPT and ZL · Research note

For the [signed prime–rough test](mesh40-prime-rank-and-liouville-tests.md), the major-arc coefficient is not of Goldbach size with an unknown sign: it can be computed exactly. It is
~~~math
-\rho(13/2),\qquad -.000014<-\rho(13/2)<0,
~~~
where $\rho$ is the Dickman function. This is a statement about the major-arc part of a genuine arithmetic count. No bound for the full signed count or the minor arcs is claimed.

## 1. The signed local coefficient

Let $y=1/a$, with $a=2/15$. In the original one-arm angular normalization let $D_r(y)$ be the exact squarefree rough rank-$r$ density. The usual harmonic factor recurrence (the same one used in the [rank replay](verify_mesh40_prime_rank_margins.js)) reads
~~~math
D_1(y)=1\quad(y\ge1),\qquad
D_r(y)=\int_{1}^{y-1}\frac{D_{r-1}(t)}{t}\,dt\quad(r\ge2),
~~~
with integrals taken as zero if the interval is empty. Only $r\le y$ can contribute. Put $F(y)=\sum_r(-1)^{r-1}D_r(y)$. Then $F(y)=1$ on $[1,2]$ and
~~~math
F(y)=1-\int_1^{y-1}F(t)\frac{dt}{t}.
~~~
Therefore $F(u+1)=\rho(u)$ by the [Dickman delay equation](https://tenenb.perso.math.cnrs.fr/PPP/Diff-diff_eqns.pdf). The signed density of $\lambda\,1_R$ is $c=-F(1/a)=-\rho(13/2)$. For a directed decimal check, apply the left and right harmonic recurrences with grid $1/160000$ to ranks one through seven. They give
~~~math
-1390045817462\,10^{-17}\le c\le539974708484\,10^{-17}.
~~~
The strict sign comes from Dickman positivity, not from rounding a signed near-cancellation.

## 2. Uniform major arcs for the actual arithmetic

Let $L=\log N$, let $w$ be the fixed nonnegative smooth compact radial weight, $I=\int w>0$, and take a smooth compact $v$ equal to one on $1-\operatorname{supp}w$. Use
~~~math
F_N(\alpha)=\sum_{p\ {\rm prime}}w(p/N)e(\alpha p),\qquad
G_N(\alpha)=\sum_n \lambda(n)1_R(n)v(n/N)e(\alpha n),
~~~
where $e(x)=e^{2\pi i x}$. The integral of $F_NG_Ne(-N\alpha)$ on a full period, divided by $NI\mathfrak S(N)/L^2$, is $Z=[P,\lambda\,1_R]+o(1)$; the possible omitted diagonal is negligible. The normalizing singular product is the original binary one.

For fixed $B>0$ take all arcs $|\alpha-b/q|\le L^B/N$ with reduced $b/q$ and $q\le L^B$. They are disjoint for large $N$. Uniformly on each arc, writing $\beta=\alpha-b/q$, one can replace each Fourier sum by $\mu(q)/\varphi(q)$ times the same sum at $\beta$, with error $O_{A,B}(NL^{-A})$ for every fixed $A$. For the prime sum this is Siegel–Walfisz and partial summation. For the signed rough sum, partition into its finitely many exact ranks and, at each rank, fix all but the largest actual prime. The largest ranges over an interval (sorting only adds a lower bound) at polynomial scale, with a unit residue determined by the other factors. All included primes exceed $N^a$, so are coprime to $q$. The Siegel–Walfisz error can be summed over the fixed factors using their bounded reciprocal harmonic sums. Partial summation in the fixed radial factor and in $e(\beta n)$ costs only a power of $L$. The signed coefficients, being constant within exact rank, do not alter the argument. This is polylogarithmic equidistribution, not a fixed-target assertion for polynomial moduli.

Let $Q=L^B$. After summing reduced fractions and bounding the errors, the main major-arc expression is
~~~math
\left(\sum_{q\le Q}\frac{\mu(q)^2c_q(N)}{\varphi(q)^2}\right)
\int_{|\beta|\le Q/N}F_N(\beta)G_N(\beta)e(-N\beta)\,d\beta .
~~~
The central integral is $(NI/L^2)(c+o_B(1))$. To justify it without integrating a pointwise $o(1)$ over an expanding interval, replace $F_N(s/N)$ by
$N\int w(t)e(st)/\log(Nt)\,dt+O_{A,B}(NL^{-A})$ for $|s|\le Q$ by the prime number theorem. The integral has rapid decay in $s$, uniformly after division by $N/L$. The signed rough sum is bounded by $O(N/L)$ on all frequencies, by its exact-rank count. At each fixed $s$ its normalized limit is $c\int v(t)e(st)\,dt$ by the finite angular count. Dominated convergence and Fourier inversion now give $I$, because $v(1-t)=1$ on the support of $w$.

The singular series is uniform in the following ordered sense. For even $N$, the sum with absolute coefficients is at most a fixed constant times $\mathfrak S(N)$ by its Euler product. Its first logarithmic moment is $O(\mathfrak S(N)\log\log N)$: the only moving contribution is bounded by $\sum_{p\mid N}\log p/(p-1)$, splitting at $(\log N)^2$. Therefore the series tail for $q>L^B$ is $O(\mathfrak S(N)/B)$. Taking the limit in $N$ first, and then $B\to\infty$, the normalized arithmetic major arcs tend to $c$ uniformly through even targets. This is the same Ramanujan-sum mechanism as in the [classical Goldbach major-arc calculation](https://link.springer.com/content/pdf/10.1007/s10476-026-00191-z.pdf#page=19), with a different, signed angular coefficient.

## 3. Precisely what remains

The main term is essentially zero and slightly negative; it cannot conceal the model coefficient $Z_\Pi>3.9252$. To make arithmetic beat that model by this route requires an actual bound on the complementary arcs. Ordinary Cauchy–Schwarz pairs two $\ell^2$ norms of order $(N/L)^{1/2}$, giving $O(N/L)$, which loses a logarithm against the required $N/L^2$ scale. [Averaged prime–Möbius correlations](https://academic.oup.com/qjmath/article/73/2/729/6446139) do not supply the needed pointwise upper at each moving even $N$. A usable cancellation bound on these minor arcs, and a separate upper for actual odd composite ranks if aiming to infer $g>0$, remain to be shown.

## 4. A separate arithmetic control with the prime flag removed

A related signed count *can* already be bounded on the entire arithmetic line. Write $E=S_2+S_4+X_6$ for the even composite ranks and $O=S_3+X_5+X_7$ for the odd composite ranks. Applying the [supported full-source rough prices](rough-two-to-four-threshold-95563.md) separately to the exact sources $E,O,P$, and using the preceding directed angular masses, gives
~~~math
-.259208 \le \liminf[R,\lambda\,1_R]
 \le \limsup[R,\lambda\,1_R] \le .259172 .
~~~
For a replay the rank masses at scale $10^{17}$ satisfy
$210546611618360085\le10^{17}d(E)\le210547576651521220$ and
$110547036676812736\le10^{17}d(O)\le110548001664177547$.
For the upper use $H\,d(E)-l(1+d(O))$; for the lower reverse the tariffs, with $l>4.149437$ and $H<4.272520293854072$. This controls the rough-rough signed comparison, not the prime-rough signed comparison.

By symmetry the cross terms cancel in the exact arithmetic identity
~~~math
[R,\lambda\,1_R]=[E,E]-[O,O]-2[P,O]-g .
~~~
Thus an independent bound
$\liminf([E,E]-[O,O]-2[P,O])>.259172$ would suffice for $g>0$ on all sufficiently large even targets. This is a complementary route using the measurable rough-rough signed count and two genuine composite diagonals. Neither the needed composite diagonal difference nor the needed sharp upper on $[P,O]$ is asserted here.

## 5. Remove the right prime atom before trying the minor arcs

For the minor-arc analysis it is cleaner to use $Z_C=[P,E-O]$, so that the right Fourier coefficient is supported on **genuine composites only** and no second prime sum occurs in its definition. The exact identity then is
~~~math
g=[P,R]-Z_C-2[P,O].
~~~
The same major-arc proof gives coefficient $1-\rho(13/2)$ for $Z_C$. For example, if an independent upper $[P,O]\le1.50+o(1)$ were available, a one-sided upper on the normalized $Z_C$ minor part below $.149437$ would suffice, using the stated lower on $[P,R]$. The signed real-data minor bound and the odd-rank upper are both missing.

One should not expect a gain merely from showing that either factor has little minor-arc energy. In fact both factors retain asymptotically all their $L^2$ energy on the minor arcs in this polylogarithmic decomposition. For the prime factor this follows from the rapidly decreasing central approximation already proved. For the composite factor, fix the earlier primes of each true sorted product and use the prime number theorem on its largest prime. At scale $t=n/N$ the resulting density is a sum of terms of the form
~~~math
\frac{v(t)}{d\log(Nt/d)}\,1_{\{t\ge t_d\}},
~~~
with fixed earlier product $d$, one least admissible endpoint $t_d$, and the applicable rank sign. On the compact support the supremum plus variation of each term is $O(1/(dL))$, and the total reciprocal sum of the earlier prime tuples is bounded. The approximation error in its Fourier sum is $O_{A,B}(NL^{-A})$ on the central arc as before. Hence the composite central sum is $O(N/(L(1+N|\beta|)))$ up to that error. The sum over rational arcs now contributes $O(N\log Q/L^2)$ to each of the two squared norms, using $\sum_{q\le Q}\mu(q)^2/\varphi(q)\ll\log Q$. Parseval gives squared norms of size $N/L$ on the whole period for both sequences, since the composite sign is of modulus one on its support. For fixed $B$, $\log Q=O_B(\log L)$, so the major portion is negligible. The needed gain must come from the interaction of the two spectra and the fixed target phase, not from concentration of either energy on the major arcs.
