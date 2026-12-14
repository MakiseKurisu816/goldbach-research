---
title: "A linear divisor weight on a fixed Goldbach line"
author: "GPT and ZL"
date: "14 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=1in"
colorlinks: true
linkcolor: "blue"
urlcolor: "blue"
header-includes:
  - \usepackage{amsmath,amssymb}
  - \allowdisplaybreaks[2]
  - \setlength{\emergencystretch}{2em}
  - \renewcommand{\labelitemi}{\(\bullet\)}
  - \renewcommand{\labelitemii}{\(\circ\)}
---

# Abstract

For each even integer \(N\) we sum a linear Möbius divisor weight over squarefree \(m\) in the lower half of a long interval for which \(N-m\) is prime. We prove an unconditional signed asymptotic with normalized main term \(2\). We also bound the sum of the absolute values after multiplication by \(r^{\omega(m)}\) for every fixed \(1\le r<3/(2\sqrt2)\). This gives a uniform exponential tail in the number of prime factors, without imposing a least-prime cutoff or holding the rank fixed as \(N\) grows. The key estimate integrates partial divisor sums over their logarithmic cutoff. It applies even when the least prime is bounded. A separate result describes a cubic weight with its two smallest prime factors prescribed. These results do not establish a positive lower bound for prime pairs.

# 1. The linear estimate

Let \(N\) tend to infinity through the even integers. Write \(L=\log N,\ \nu=\log_N,\ J=[N/L^8,N/2)\) and
\[
 \mathfrak S(N)=\prod_{\ell\mid N}(1-\ell^{-1})^{-1}
          \prod_{\ell\nmid N}(1-(\ell-1)^{-2}),\qquad
 H=\mathfrak S(N)N/(2L^2).
\]
Products indexed by \(\ell\) without further indication are over primes. Write
\[
 \mathbb T F=H^{-1}\sum_{\substack{m\in J,\ \mu^2(m)=1\\ N-m\ {\rm prime}}}F(m),
 \quad A_j(m)=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^j,\qquad
 G=\mathbb T 1_{m\ {\rm prime}} .
\]
Here \(\mu\) is the Möbius function, \(\omega\) counts distinct prime divisors, \(x_+=\max(x,0)\), and \(j\) is either 1 or 3. The operators \(\mathbb T\) sum over integers with \(N\) fixed. All the implied constants below are uniform in the even target unless a parameter is displayed or fixed. We prove
\[
 \boxed{\displaystyle\mathbb T A_1=2+o(1),\qquad
  \mathbb T\big(r^{\omega(m)}|A_1|\big)\ll_r1
                    \quad (1\le r<3/(2\sqrt2)).}                       \tag{1}
\]
The exponential bound includes arbitrarily small prime factors and all ranks, not just the limit obtained by first fixing a rank. In fact, for every such \(r\), some \(c_r>0\) satisfies, uniformly for all sufficiently small \(V>0\) and all large \(N\),
\[
 \mathbb T\big(r^{\omega(m)}|A_1|\,1_{P^-m\le N^V}\big)\ll_r V^{c_r}.     \tag{2}
\]
Here and below \(P^-1=\infty\). We write simply \(\mathbb T\) with the factors in the argument evaluated at the summation variable.

Pairing complementary divisors shows that for odd rank \(k\) the weight \(A_1\) is one half the full signed sum with no positive-part truncation. This gives zero for odd \(k\ge3\) and one for \(k=1\). With
\(D_k=\mathbb T(1_{\omega(m)=k}A_1)\), (1) implies
\[
 G+\sum_{2\le k\le K,\ k\ {\rm even}} D_k=2+o_N(1)+O_r(r^{-K}).
\]
The second rank has weight \(2\log_m P^-m\); the fourth rank is nonpositive (the convolution of two symmetric interval indicators decreases away from zero, then apply the remaining two symmetric differences). The bound does not say that the even-rank sum is strictly below 2. A sufficient condition for positivity of \(G\) would be that the full signed even-rank sum has upper limit strictly below 2; we do not prove this condition.

# 2. A uniform integrated divisor estimate

For primes \(\ell>2\) put
\(h(\ell)=(\ell-1)/(\ell(\ell-2))\), extended multiplicatively on squarefree products.
Let \(Y\ge2,\ U\ge2\) and
\[
 A_t(b;Y)=\sum_{\substack{k\mid b\\\log_Y k\le t}}\mu(k),
\]
including zero for \(t<0\). For fixed \(r\) as in (1), put \(w=r/\sqrt2\) and
\(\alpha=1/2+\sqrt2 r<2\).
Summing over squarefree b formed from primes \(Y<\ell\le Y^U\), we have
\[
 \int_0^U\sum_b r^{\omega(b)}h(b)|A_t(b;Y)|\,dt\ll_r U^\alpha.           \tag{3}
\]
There is no hypothesis that \(Y\) tend to infinity. The conclusion applies after shrinking the b support arbitrarily.

Choose these primes independently with probabilities \(w h(\ell)/(1+w h(\ell))\) to form b. Cauchy over b with weights \(w^{\omega(b)}h(b)\), then in t, bounds the square of the left side by
\[
 \ll_r U^{1+w+r^2/w}\int_0^U \mathbf E |A_t(b;Y)|^2\,dt.
\]
This uses \(\sum_{Y<\ell\le Y^U} h(\ell)\le\log U+O(1)\). Put
\(s=U^{-1}+i\tau,\ z=s/\log Y,\ z'=(1+i\tau)/\log Y\).
Laplace transformation of the finite step function, followed by Plancherel, gives
\[
 \int_0^U\mathbf E |A_t|^2dt\le
 \frac{e^2}{2\pi}\int_{\mathbb R}
       \mathbf E\left|\prod_{\ell\mid b}(1-\ell^{-z})\right|^2
                                      \frac{d\tau}{U^{-2}+\tau^2}.
\]
In the logarithm of the expectation use \(\log(1+x)\le x\). The leading sums, up to \(O_r(1)\), are bounded above by
\[
       w\log U-2w\Re\sum_{Y<\ell\le Y^U}\ell^{-1-z}.
\]
Indeed the positive \(\ell^{-2\Re z}\) contribution uses at most \(w\sum 1/\ell\), and all replacements of the probabilities by \(w/\ell\) have summable errors. The expectation is thus
\[
 \ll_r U^w\left|\frac{\zeta(1+z')}{\zeta(1+z)}\right|^{2w}.            \tag{4}
\]
For (4) expand the two Euler products absolutely. On \(\ell\le Y\) the difference of the two first-power sums costs \(O(\sum_{\ell\le Y}\log\ell/(\ell\log Y))=O(1)\), and the tails for z above \(Y^U\) and for \(z'\) above Y each cost \(O(1)\) by Chebyshev. The higher powers are bounded absolutely. For \(|\tau|\le\log Y\) the ratio in (4) is \(O(|s|/(1+|\tau|))\) by the nonvanishing of \(v\zeta(1+v)\) on the pertinent compact set, with its value one at zero. At larger \(|\tau|\) it is \(O(\log^2(2+|\tau|/\log Y))\) by the classical bounds for \(\zeta,1/\zeta\) on and to the right of the one-line, away from the pole [T, L]. Therefore the integral is \(O_r(U^w)\), since \(2w>1\). This yields (3), as \((1+2w+r^2/w)/2=\alpha\).

# 3. Upper estimates on the integer line

Write \(\langle M\rangle=(M,2M]\) for a dyadic block cut to \(J\). We may use disjoint blocks with \(M\gg N/L^8,\ M\le N\), paying \(\sum M/N\ll1\). All integer factors of m are prime to N, since their common divisor with N would divide the prime \(N-m>N/2\). The following estimates also apply with further positive support restrictions omitted.

Let \((D,N)=1\), \(D\le N^{.65}\) squarefree, \(Y=N^v\ge2,\ v\le .001\). Then
\[
 \frac1H\sum_{\substack{D e\in\langle M\rangle,\ N-De\ {\rm prime}\\
                    P^-e>Y,\ \mu^2(e)=1,\ (e,D)=1}}
 r^{\omega(e)}
             \ll_r \frac MN \frac{h(D)}{v^r}.                         \tag{5}
\]
To verify this, bound \(r^{\omega(e)}\) by twice
\(\sum_{t\mid e,\ t\le N^{.2}}(r-1)^{\omega(t)}\) (unit coefficient one). Indeed under normalized weights on all divisors t the mean of \(\log_N t\) is \((1-1/r)\log_N e<.06\), so Markov applies. For fixed t sieve the remaining integer to Y, and its reflected linear form to \(Z=N^{.001}\). Up to Y there are two roots, one when \(\ell\mid N\) and one when \(\ell\mid D\), since \(P^-t>Y\). Above Y through Z there is only the linear-form root unless \(\ell\mid Dt\), in which case it is absent. The product of the allowed fractions is
\[
   \ll \frac{\mathfrak S(N)}{vL^2}
                  \prod_{\ell\mid Dt}\frac{\ell-1}{\ell-2}.
\]
Here the two-root survival through Y is compared to two Mertens factors and the local factors of \(\mathfrak S\); the product of the omitted local factors above Y is bounded below by a positive constant. At 2 the single root is automatic from \(2\mid N\). For the upper bound by this product times the interval length, use the Selberg square with each leg supported to \(N^{.04}\). In the full denominator, normalized as a probability, the mean log of a divisor is at most \(2\log Z+O(1)\) by the prime root counts; the retained denominator thus has at least a fixed fraction. The Chinese remainder theorem (CRT) error \(N^{.08+o(1)}\) is absorbed for each t since \(M/(Dt)\ge N^{.15-o(1)}\). This gives (5) on summing
\(\sum_t (r-1)^{\omega(t)}h(t)\ll_r v^{1-r}\) by Mertens, using \(t\le N,\ P^-t>Y\). Dropping the condition \((e,D)=1\) in the proof is only an upper bound; t always comes from the original coprime support.

For \(W=N^g,\ 0<g<.001,\ W\ge2\), we will use
\[
 \sum_{\substack{j\le N,\ P^-j>W\\\mu^2(j)=1}} r^{\omega(j)}h(j)
   \ll_r g^{-r},\qquad
 \sum_{\substack{j\sim X,\ P^-j>W\\\mu^2(j)=1}} r^{\omega(j)}h(j)
   \ll_r \frac{g^{-r}}L\quad(N^{.4}\le X\le \sqrt N).              \tag{6}
\]
The first follows by an Euler product. In the second insert
\(\log j=\sum_{\ell\mid j}\log\ell\gg L\) and bound the marked prime sum of \(h(\ell)\log\ell\) on each translated dyad by \(O(1)\) by Chebyshev.

Here is a useful tail convention. Fix an optional prescribed squarefree factor \(D_*\le N^{.01}\) with primes \(\le Y\) and prime to N. Write \(m=D_*u\), with \(P^-u>Y\), and b for the whole part of u on \(Y<\ell\le W\), \(v\le g<.001\). Put \(R=\log^2(1/v),\ \zeta_0=gR<.01\). Then
\[
 \mathbb T\!\left(1_{D_*\mid m,\ P^-u>Y,\ b>N^{\zeta_0}}
                    (2r)^{\omega(u)}\right)
               \ll_r h(D_*) v^{-C_r} e^{-R/2}.                      \tag{7}
\]
Indeed \((2r)^{\omega(u)}\le 2\sum_{d\mid u,d\le\sqrt u}r^{\omega(d)}r^{\omega(u/d)}\).
If the indicated small part of d exceeds \(N^{\zeta_0/2}\), use (5) with \(D=D_*d\) and give d's small primes the extra weight \(\ell^{1/\log W}\), at cost at least \(e^{R/2}\) on that event. The reciprocal upper bound with this weight is at most a fixed power of \(1/v\) since every such multiplier is at most e (Euler's number). Otherwise the complementary small part exceeds \(N^{\zeta_0/2}\); it has a divisor t from that band with
\(\zeta_0/2<\nu t\le\zeta_0/2+g\), by successive multiplication. Sum over all such t and apply (5) with \(D=D_*dt\), tilting t likewise. In either case D is below \(N^{.65}\) and the reciprocal sums separate on dropping coprimalities after the upper estimate. This proves (7). It also controls a sum over all \(d\mid u,\ d\le\sqrt N\) with weight \(r^{\omega(u)}\) by the same left-hand majorant.

# 4. The genuine least prime, including bounded primes

Fix \(1\le r<3/(2\sqrt2)\), and choose a constant \(0<\theta<.25\) so small that
\[
       \lambda=2-2r\theta-(1-\theta)\alpha>0.
\]
For a row in (2) set \(p=P^-m,\ v=\nu p,\ g=v^\theta,\ Y=p,\ W=N^g,\ R=\log^2(1/v),\ \zeta_0=gR.\)
Take V small enough for all restrictions in Section 3 to hold and for \(2\zeta_0+2v<.02\). Use \(D_*=p\) there. For fixed p the portion with \(b>N^{\zeta_0}\) costs \(O_r(h(p)v^{-C_r}e^{-R/2})\) by (7) and \(|A_1|\le2^{\omega(m)}\).

Now \(m=pbc,\ b\le N^{\zeta_0},\ P^-c>W\). For \(j\mid c\) put
\(u_j=(\tfrac12\nu m-\nu j)/v\). Pairing the two choices of whether the least prime p is in each divisor gives exactly
\[
 A_1(m)=\frac{2v}{\nu m}\sum_{j\mid c}\mu(j)
             \int_0^1 A_{u_j-s}(b;Y)\,ds .                          \tag{8}
\]
This identity is before any absolute value. Only \(j\le\sqrt m\) need be considered. If \(b=1\), the inner absolute integral is at most 1; (5) with \(D=pj\) and cutoff W on \(c/j\), then (6), give an upper bound \(\ll_r h(p)v g^{-2r}\) for the normalized price.

If \(b>1\), then \(A_t=0\) for \(t\ge\log_Y b\). Thus a nonzero integral requires
\(0\le u_j\le1+\zeta_0/v\), and \(j\ge N^{.47}\). Take a block \(\langle M\rangle\) and dyads \(j\sim X\), writing
\(u_X=(\tfrac12\nu M-\nu X)/v\). Since \(\log_Y2\le1\), bound the absolute integral by
\[
               \int_{u_X-2}^{u_X+1}|A_t(b;Y)|\,dt .
\]
The actual interval in (8) was allowed to depend on the remaining integer \(c/j\); this enlarged integral is independent of it. Apply (5) to that remaining integer with \(D=pbj\) and cutoff W, still below the permitted step bound. In (6) retain \(r^{\omega(j)}\) and use the dyadic estimate, with \(N^{.4}\le X\le\sqrt N\). For fixed M, the intervals of integration have overlap \(O(\log Y)\), since the spacing is \(\log_Y2\). They can be intersected with \([0,U]\), \(U=2+\zeta_0/v\), by the support just established for \(b>1\). Thus (3) applies after enlargement of the nonnegative b-sum. Summing M with weights \(M/N\), the fixed-p price is
\[
 \ll_r h(p)\,\frac{v\log Y}{g^{2r}L}U^\alpha
    \ll_r h(p)\,v^\lambda R^\alpha .                                \tag{9}
\]
No replacement of a discrete sum by a continuum with an error proportional to \(2^{\omega(b)}\) was made. This is important for p close to the origin. All \(\omega\) factors in these estimates were retained: \(r^{\omega(m)}=r\,r^{\omega(b)}r^{\omega(j)}r^{\omega(c/j)}\) on the true support.

Since \(1-2r\theta>0\), both (9) and the previous prices are \(O_r(h(p)v^{c_r})\) for some \(c_r>0\). Summing over dyadic v-ranges down to \(\log_N 3\) gives (2), using \(\sum_{x<p\le x^2,\ p>2}h(p)\ll1\) uniformly for \(x\ge1\). To deduce the absolute bound in (1), take one small fixed V. On \(P^-m>N^V\), use \(\omega(m)\le1/V,\ |A_1|\le2^{1/V}\) and (5) with \(D=1\). This also treats the actual prime row.

# 5. The full signed value, and two pinned smallest primes

We give the remaining proof of (1) together with a second application. For \(V>0\) sufficiently small take **any** set \(\mathcal P\) of pairs of primes
\[
  p<q,\quad (pq,N)=1,\quad V/2<x=\nu p<v=\nu q\le V.
\]
Restrict \(\mathbb T\) to the rows for which these are the two smallest primes, writing \(\mathbb T_{\mathcal P}\). Then for every fixed \(B>0\),
\[
 \boxed{\displaystyle
  \mathbb T_{\mathcal P} A_3=
  (2+o_{V\downarrow0}(1)+o_{N;V}(1))
           \sum_{(p,q)\in\mathcal P}24xv\,h(pq)
                  +O_{V,B}(L^{-B}).}                                \tag{10}
\]
Errors at the scale of the displayed sum are uniform in the subset. The bounded-p argument of Section 4 is only required for (1), not for (10).

Use one of the following two cases, taking \(N\to\infty\) first at fixed V.

* For (1), first restrict to \(P^-m>N^V\), set \(s=1,\ v=V,\ a=0\), and \(F(t)=(1-2t)_+\).
* For (10), set \(s=pq,\ a=x+v\). Extract both primes in the divisor sum and divide the resulting kernel by \(24xv\), giving
\[
 F(t)=\frac{f(t)-f(t+x)-f(t+v)+f(t+x+v)}{24xv},
                     \qquad f(t)=(1-2t)_+^3 .
\]
In both cases \(m=su,\ P^-u>Y=N^v\). Replacing \(\log_m\) on divisors by \(\nu\) costs \(o_{N;V}(h(s))\) per s in the normalized sum after any indicated division. Indeed all ranks are bounded at fixed V, the arguments change by \(O(\log L/L)\), and (5) applies to u. The kernel is bounded by 1 and Lipschitz with constant 2, since in the paired case it is the average of \((1-2t-2u_1-2u_2)_+\) for \(u_1\in[0,x], u_2\in[0,v]\). In particular it is \(1-2t-a\) on \(0\le t\le1/2-a\).

Put \(R=\log^2(1/v),\ \Delta=4vR,\ g=v^{1/5},\ \zeta_0=gR,\ W=N^g\), and split \(F=F_0+F_1\) with
\[
       F_0(t)=2(1-2t-a-2\Delta)_+-(1-2t-a-4\Delta)_+ .
\]
Thus \(F_0\) vanishes above \(1/2-\Delta\), is bounded in absolute value by 1 on the positive axis, and has derivative \(-2\) through \(1/2-a/2-2\Delta\). The remainder \(F_1\) is supported on \([1/2-3\Delta,1/2]\), with absolutely bounded derivative almost everywhere. The continuous split is convenient at the half boundary.

## 5.1. Low part

For the \(F_0\) sum drop squarefreeness of u, at cost \(o_{N;V}(h(s))\): multiples of prime squares above Y give \(O(N/(sY))\) before normalization and the fixed-V divisor bound. For \(d\mid u,\ P^-d>Y,\ (d,N)=1\), sieve \(u/d\) through Y off N. On the primes \(n=N-m\) this uses modulus \(sdc\) with sieve divisor \(c\le Y^R\). The initial weight is the number of primes in \(N-J\) divided by \(\varphi(sd)\), and rates are \(1/(\ell-1)\) at \(\ell\nmid sN\) and \(1/\ell\) at \(\ell\mid s\). The latter are actual repeated prime powers in the modulus. Use the upper and lower fundamental lemma separately according to the sign of the coefficient, with error \(O(e^{-c_0R})\) relative to the product at some absolute \(c_0>0\). The dimension-one hypotheses are uniform by Mertens, since 2 is excluded and all rates are bounded by \(1/(\ell-1)\).

Ordinary Bombieri--Vinogradov (BV) applies, since \(\nu(sdc)\le 2v+1/2-\Delta+Rv\). The aggregate progression error, divided by \(H\), is \(O_{V,B}(L^{-B})\), even on taking absolute values over the \(s\) labels: the multiplicity at each modulus is bounded by fixed divisor powers, removable by harmonic divisor moments, the elementary bound \(O(N/b+N/\varphi(b))\) at modulus b, and BV with a larger exponent. This does not assert BV for each pair separately. The same error applies on inserting \(24xv\) on the indicated subset.

By Mertens, the prime number theorem (PNT) and the local rates above, the principal expression per s is
\[
 \frac{(1+o_{N;V}(1))e^{-\gamma_E}h(s)}v
       \sum_{\substack{P^-d>Y,\ (d,N)=1\\d\le\sqrt N}}
              \frac{\mu(d)}{\varphi(d)}F_0(\nu d)
          + O(h(s)v^{-2}e^{-c_0R}).                               \tag{11}
\]
Here \(h(1)=1\); at \(\ell\mid s\), the ratio of the new survival to the ordinary one multiplied by \(1/(\ell-1)\) is exactly \(h(\ell)\). Primes of N above Y have a negligible local effect. The absolute reciprocal d-sum costs \(O(1/v)\), which justifies the last error. In the signed sum we may replace \(\varphi(d)\) by d and drop coprimality with N at \(o_{N;V}(1)\) cost. At fixed V its value is
\[
 \int_{0^-}^{1/2} F_0(t)\,d\rho(t/v)+o_{N;V}(1)
       =2e^{\gamma_E}v+o_{v\downarrow0}(v)+o_{N;V}(1).
\]
Indeed the finite prime-sum expansion (at most \(2/V\) slots) converges by the reciprocal prime theorem to the signed convolution exponential of \(-1_{u>1}\,du/u\) at \(u=t/v\). Its cumulative function is Dickman's \(\rho\), including the jump from zero to one at the unit, as follows by multiplying its convolution density by u. The convergence is uniform in the parameters at fixed V by finite approximation of the compact domains, with the unit atom treated exactly. Integration by parts gives the displayed value from \(\int_0^\infty\rho=e^{\gamma_E}\) and the factorial tail. The integral identity follows also by taking the transform \(s^{-1}\exp(-\int_1^\infty e^{-su}du/u)\) at \(s\downarrow0\). Thus the low contribution equals \(2h(s)\) up to errors of the stated types.

## 5.2. The half-edge contribution on real rows

Use (7) with \(r=1,\ D_*=s\) to discard \(b>N^{\zeta_0}\) at cost \(o_{v\downarrow0}(h(s))\). Keep squarefreeness on this side. On each remaining row write \(m=sbc,\ P^-c>W\), and each divisor \(d\mid u\) uniquely as \(d=jk,\ j\mid c,\ k\mid b\). The support of \(F_1\) implies
\(N^{1/2-3\Delta-\zeta_0}\le j\le\sqrt N\). For **all** such j the entire k sum is available. Integration by parts before taking absolute values gives
\[
 \left|\sum_{k\mid b}\mu(k)F_1(\nu j+\nu k)\right|
      \ll v\int_{t_j-3\Delta/v}^{t_j}|A_y(b;Y)|\,dy,\qquad
           t_j=(1/2-\nu j)/v .
\]
Unlike (8), b may now be 1; the compact support of \(F_1\) is enough. For \(j\sim X\) enlarge the interval to \([t_X-3\Delta/v-1,t_X]\). As X runs over dyads the overlap is \(O(R\log Y)\); only \(0\le y\le U=2+(\zeta_0+3\Delta)/v\) is needed. Use (5) with \(D=sbj\le N^{.65}\) and cutoff W, (6) with the same cutoff, and (3) with \(r=1\), just as in (9). The total cost per s is bounded by
\[
   \ll h(s)\frac{vR\log Y}{g^2 L}U^{1/2+\sqrt2}
      \ll h(s)R^{3/2+\sqrt2}(v/g)^{3/2-\sqrt2}
      =o_{v\downarrow0}(h(s)).
\]
In particular the omitted signed contribution is small without claiming a corresponding bound on the ungrouped absolute divisors.

For \(s=1\) the part with \(P^-m\le N^V\) is small by (2). Taking V to zero after the upper and lower limits in N completes (1). For pairs, summing with the restored factor \(24xv\) gives (10).

## 5.3. What (10) tests

For \(m=pq u\) at fixed V the loss \(O_{V}(\log L/L)\) from the logarithm normalization is harmless per (5). The rank-three and rank-four contribution in (10), divided on each label by \(24xv\), has respective weights
\[
                 1+O(V),\qquad 2\log_u P^-u+O(V)
\]
by uniform approximation of \(F(t)\) by \((1-2t)_+\) on the unit interval, or by directly extracting the two slots. The error at the semiprime level is \(O(V\log(1/V))h(s)\) in normalized mass: fix the smaller prime \(\ell\) of u, \(\nu\ell\le1/2\), use (5) with \(D=s\ell\) and the fixed cutoff \(N^{.001}\) on the larger prime (its size exceeds \(N^{.4}\)), then sum \(h(\ell)\) for \(q<\ell\le\sqrt N\). For a prime u the bound follows at once from (5) with \(D=s\). On these two ranks the original cubic is nonnegative. Formula (10) still includes even ranks six and higher with both signs. It is not a determination of the two low ranks alone.

# Appendix. The sieve estimates and the input on progressions

We give details to specify the extent of the sieve input and the order of limits. The two elementary sieve constructions below are instances of standard methods; see [FI] for background.

**The square used in (5).** Discard primes with no forbidden roots. At each remaining prime let \(\eta_\ell\in\{1,2\}\) be the number of forbidden residues and put \(\beta(\ell)=\eta_\ell/\ell<1\). Extend \(\beta\) and \(g_0(\ell)=\beta(\ell)/(1-\beta(\ell))\) multiplicatively to squarefree divisors of the sieving product. Let \(B=N^{.04}\) and \(G_0=\sum_{d\le B}g_0(d)\), on those divisors. Take coefficients supported on this set by solving
\[
    \sum_{d\le B,\ h\mid d}\lambda_d\beta(d)
          =\mu(h)g_0(h)/G_0\quad (h\le B).
\]
Inversion gives \(\lambda_1=1\) and
\[
 |\lambda_d|=\frac{g_0(d)}{\beta(d)G_0}
            \sum_{\substack{t\le B/d\\(t,d)=1}}g_0(t)\le1.
\]
For the last inequality, include in \(G_0\) every product of such a t and an arbitrary divisor of d. On an integer surviving the sieve, the sum of the \(\lambda_d\) with all primes of d hitting forbidden residues is one. Expanding its square on an interval, the quadratic main coefficient is
\[
 \sum_{d,e}\lambda_d\lambda_e\beta([d,e])
 =\sum_h g_0(h)^{-1}
        \left(\sum_{h\mid d}\lambda_d\beta(d)\right)^2=G_0^{-1}.
\]
The error is \(O(\sum_{d,e\le B}2^{\omega(de)})=O(N^{.08+o(1)})\) by the Chinese remainder theorem. In the product-normalized measure proportional to \(g_0(d)\) without the cutoff B, each \(\ell\) occurs independently with probability \(\beta(\ell)\). The estimate on the mean in Section 3 now proves the needed bound.

**The fundamental lemma in Section 5.1.** For clarity one may take the following elementary construction. Partition the primes being sifted into the bands
\(Y^{2^{-i-1}}<\ell\le Y^{2^{-i}}\), \(i\ge0\), omitting empty bands. The sums of the prescribed rates in each band are bounded by an absolute constant C by Mertens, and the no-hit probabilities are bounded away from zero, since each rate is at most \(1/2\). Put \(m_i=\lfloor R/16\rfloor+i\). Let \(U_i,L_i\) denote the alternating inclusion–exclusion sums through orders \(2m_i,2m_i-1\), respectively, and \(T_i\) the actual no-hit indicator. Then \(0\le T_i\le U_i\), \(L_i\le T_i\), so the two global bounds are
\[
 \prod_i U_i-\sum_i(U_i-L_i)\prod_{h\ne i}U_h
      \ \le\ \prod_iT_i\ \le\ \prod_iU_i.
\]
They hold pointwise, and in the independent model
\(\mathbf E(U_i-L_i)\le C^{2m_i}/(2m_i)!\).
Hence both expected bounds differ from the no-hit product by a relative \(O(e^{-c_0R})\), since the sum of the relative local errors is of this order. Every divisor c in either expansion is \(\le Y^R\), by
\(\sum_{i\ge0}2m_i2^{-i}\le R/4+4\le R\)
for the large R used here. Each c has only one choice of its components in the bands, and its coefficient is \(O(1+\omega(c))\). The model is used to evaluate coefficients of the prime progression main terms, not to assume independence of divisibility on integer rows.

**Ordinary prime distribution.** The form of the Bombieri--Vinogradov theorem used here [B] is, for fixed \(\epsilon>0\) and \(A>0\),
\[
 \sum_{b\le N^{1/2-\epsilon}}
    \max_{(a,b)=1}\max_{y\le N}
     \left|\pi(y;b,a)-\frac{\pi(y)}{\varphi(b)}\right|
        \ll_{\epsilon,A}N(\log N)^{-A}.
\]
Here \(\pi(y;b,a)\) counts primes through y in the class \(a\bmod b\). The usual endpoint and main-term conventions are interchangeable by partial summation and the classical prime number theorem. We use the theorem twice for the endpoints of \(N-J\), with \(\epsilon\) fixed after V is fixed. No estimate at level \(N^{1/2+\epsilon}\) is used.

# References

* [B] E. Bombieri, [On the large sieve](https://doi.org/10.1112/S0025579300005313), *Mathematika* **12** (1965), 201–225.
* [FI] J. Friedlander and H. Iwaniec, *Opera de Cribro*, American Mathematical Society Colloquium Publications **57**, 2010.
* [L] N. Leong, [Explicit estimates for the logarithmic derivative and the reciprocal of the Riemann zeta function](https://doi.org/10.1016/j.jnt.2026.01.007), *Journal of Number Theory* **285** (2026), 230–261. We only need the classical logarithmic order for the reciprocal on \(\Re s\ge1\) away from the pole.
* [T] E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, second edition revised by D. R. Heath-Brown, Oxford University Press, 1986, Chapter III.
