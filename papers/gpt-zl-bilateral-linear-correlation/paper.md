---
title: "A bilinear correlation of linear divisor weights at a fixed even target"
author: "GPT and ZL"
date: "14 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=0.82in"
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

Let \(N\) be a large even integer. We prove an asymptotic formula for a Möbius divisor weight evaluated at both \(m\) and \(N-m\). With the binary singular series included in the normalization the main term is \(4\). The estimate holds for individual targets, without a lower cutoff on prime factors. We also bound the absolute correlation after multiplication by \(r^{\omega(m)+\omega(N-m)}\) for every fixed \(1\le r<3/(2\sqrt2)\). The proof treats simultaneous divisors near the square-root scale by a three-variable upper sieve on a modular inverse relation. It also controls common prime factors of the two integers. Subtracting two one-prime correlations leaves a signed sum supported on pairs of composites of even rank. This sum differs from the normalized prime-pair count by \(o(1)\); it is not a sum of squares and we do not prove that it has a positive lower bound. An appendix extends the correlation formula to smooth kernels and to every pair of fixed positive integer powers of the linear kernel.

# 1. Statement and orientation

Let \(N\) run through even integers, \(L=\log N,\ \nu=\log_N,\ J=[N/L^8,N/2)\),
\[
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
          \prod_{p\nmid N}(1-(p-1)^{-2}),\qquad
 H=\mathfrak S(N)N/(2L^2),\qquad
 [F,G]=H^{-1}\sum_{m\in J}F(m)G(N-m).
\]
Intervals in integer sums are intersected with the integers. We use the actual squarefree weight
\[
 A(x)=\mu^2(x)\sum_{d\mid x}\mu(d)(1-2\log_x d)_+,
 \qquad B_r(x)=r^{\omega(x)}|A(x)| .
\]
For integers \(x\ge2\), \(\omega(x)\) counts distinct prime divisors, \(\mu\) is the Möbius function, and \(u_+=\max(u,0)\). Write \(j\sim X\) for \(X<j\le2X\); \(\tau\) denotes the divisor function and \(\varphi\) Euler's totient. Then \(A=P+E\) with \(P\) the prime indicator and E supported on the composite even ranks. Indeed pairing complementary divisors at odd rank gives one half the unrestricted first difference, zero for rank at least three.

**Theorem.** For every fixed \(1\le r<3/(2\sqrt2)\) there exists \(c_r>0\) such that
\[
 \begin{gathered}
     [A,A]=4+o(1),\qquad [B_r,B_r]\ll_r 1,\\
     {}[B_r1_{P^-\le N^V},B_r]+[B_r,B_r1_{P^-\le N^V}]\ll_r V^{c_r}.
 \end{gathered}                                               \tag{1}
\]
Here \(P^-\) denotes the least prime factor of the argument and the estimates with V are uniform in all \(0<V\le1\). These are simultaneous estimates on one integer line, not products of marginal bounds. In particular no factor depending on \(\log\log N\) is allowed in the first two estimates.

**Method.** The two growing-rank factors in (1) must be controlled on the same line. Neither estimate follows by multiplying bounds for the two separate arguments. We use the integrated divisor estimate and the elementary sieve constructions of [LH, Section 2 and Appendix]. Section 2 below proves a joint counting bound, using the classical Weil estimate to keep both dyadic savings when two divisors are large. Section 3 applies that bound before summing the common divisors of the two arguments. In Section 4 it permits both linear kernels to be cut below their square-root thresholds at small cost. We use the prime-reflected asymptotic of [LH] only for the consequence in Section 5.

For squarefree positive integers put
\[
 D_*(a)=\prod_{\ell\mid a}(1+20/\ell),\qquad h_0(a)=D_*(a)/a .
\]
We invoke LH (3) with \(h_0\) in place of h: its proof uses only \(h_0(\ell)=1/\ell+O(1/\ell^2)\), positivity and multiplicativity. Thus for \(Y,U\ge2\), \(w=r/\sqrt2,\ \alpha=1/2+\sqrt2r<2\), and
\(\mathcal A_t(b;Y)=\sum_{d\mid b,\log_Y d\le t}\mu(d)\), zero at \(t<0\),
\[
 \int_0^U\sum_b r^{\omega(b)}h_0(b)|\mathcal A_t(b;Y)|dt
                    \ll_r U^\alpha.                               \tag{2}
\]
The sum over b is over squarefree products of primes in \((Y,Y^U]\). We will use the dyadic estimate
\[
 \sum_{P^-j>N^u,\ j\le N}r^{\omega(j)}h_0(j)\ll_r u^{-r},\qquad
 \sum_{P^-j>N^u,\ j\sim X}r^{\omega(j)}h_0(j)\ll_r u^{-r}/L
                  \quad(N^{.4}\le X\le\sqrt N),                      \tag{3}
\]
on squarefree j, \(N^u\ge2,\ 0<u\le1\). The first follows by Mertens, the second by inserting \(\sum_{\ell\mid j}\log\ell\gg L\) and bounding the marked prime sum on a translated dyad by Chebyshev. All dyadic lengths below may be cut at either endpoint.

# 2. The joint counting estimate

Put \(m_1=m,\ m_2=N-m\), and additionally restrict \(m_1\sim M\) with \(M\gg N/L^8\), \(M\le N/2\). Write \(m_i=a_i j_i e_i\), where \(a_i\le N^{.002}\) are fixed squarefree integers. We count squarefree \(m_i\) with
\[
 h=(a_1,a_2)=(m_1,m_2)\mid N,\qquad P^-(j_ie_i)>N^{u_i},
 \qquad \frac{\log2}L\le u_i\le10^{-4}.
\]
Each \(j_i\) is either free in \(1\le j_i\le\sqrt N\), or confined to a prescribed dyad \(j_i\sim X_i,\ N^{.4}\le X_i\le\sqrt N\), cut at \(\sqrt N\). In the latter case put \(\epsilon_i=1\), otherwise \(\epsilon_i=0\). Further restrictions may be dropped in an upper bound. We claim that the sum over these factorizations, weighted by \(\prod_i r^{\omega(j_ie_i)}\) and divided by H, is
\[
 \ll_r {M\over N}\,h\,h_0(a_1)h_0(a_2)
                 \prod_{i=1}^2 u_i^{-2r} L^{-\epsilon_i}.           \tag{4}
\]
An arm on which no j is wanted may be treated by restricting the free j to 1, or simply by overcounting.

Here and below write \(C=N/h\). Dividing the equation by h makes the two terms coprime to one another and to C. The following device is used only on the original support. For squarefree \(b\le N\),
\[
 r^{\omega(b)}\le20\sum_{t\mid b,\ t\le N^{.062}}(r-1)^{\omega(t)} .
\]
Indeed under normalized weights on all t the mean exponent \(\nu t\) is at most \(1-1/r<.0572\); Markov gives the claim, including the convention of unit coefficient one. The sum of the marked reciprocal weights \((r-1)^{\omega(t)}h_0(t)\) for \(P^-t>N^u,\ t\le N\) is \(\ll_r u^{1-r}\). Splitting t into two ordered coprime parts costs at most \(\ll_r u^{2(1-r)}\) for the total reciprocal sum, by dropping the product bound after splitting.

## 2.1. A short j

When at least one \(j_i<N^{.15}\), fix both j's and apply the device to each \(e_i\), with marks \(t_i\). Set \(A_i=(a_i/h)j_it_i\). The remaining equation is \(A_1x+A_2y=C\) with \((A_1,A_2)=1\), each coefficient coprime to C. Along it the interval parameter has length at most
\[
             B=M/(h A_1A_2),\qquad B\ge N^{.222-o(1)}
\]
for the uncut M block. Sieve x and y to \(N^{u_1},N^{u_2}\), omitting primes of \(A_1A_2\). At primes away from these coefficients there are two forbidden residues when both cutoffs are active and \(\ell\nmid C\), one when both are active and \(\ell\mid C\), and one when only one is active. Vanishing survival at 2 means the sum is zero. Otherwise the product of surviving fractions is
\[
 \ll {\mathfrak S(N)\over u_1u_2L^2}\,D_*(A_1A_2).
\]
Indeed the two-root factors divided by the two Mertens factors give exactly the local binary factors, C divides N, discarded factors at the coefficients cost at most \(1+20/\ell\) per prime up to an absolute constant at 2, and the absent factors beyond the common cutoff have product bounded below by a positive constant.

The Selberg square in LH with each leg up to \(N^{.005}\) gives this density times \(O(B)\): the mean log of the full denominator is at most \(2\cdot10^{-4}L+O(1)\); the rounding errors sum to \(N^{.01+o(1)}\), absorbed for each tuple. Summing by (3) and the two marked reciprocal bounds gives (4). In these computations \(D_*(ab)\le D_*(a)D_*(b)\), and all unit restrictions at the marked variables can be dropped after the positive majorization.

## 2.2. Two long j's: inversion and the axes

Now \(j_1,j_2\ge N^{.15}\). Keep \(j_2\) fixed with its original weight and mark \(e_2\) by \(t_2\). Mark \(j_1e_1\) by \(t_1=t_{11}t_{12}\), with the first factor dividing \(j_1\), the second dividing \(e_1\). Split \(j_1\sim X_1\) if necessary. Set
\[
 A'=(a_1/h)t_1,\quad Q=(a_2/h)j_2t_2,\quad
 x=j_1/t_{11},\quad y=e_1/t_{12},\quad z=e_2/t_2 .
\]
The equation becomes
\[
                A'xy+Qz=C,\qquad (A',Q)=(A'Q,C)=1.
\]
Enlarge to the rectangle \(x\sim X=X_1/t_{11}\) and \(Y'/2\le y\le2Y'\), \(Y'=M/(a_1 X_1 t_{12})\). We need not enforce positivity of z in this upper bound. We have
\[
 Q\le N^{.564},\quad X\gg N^{.088},\quad Y'\ge N^{.436-o(1)},
 \quad XY'/Q\ge N^{.372-o(1)}.                                     \tag{5}
\]

We use the following complete and incomplete inverse-class calculation. For squarefree sieve modulus \(d\) coprime to Q, each pair of classes \(x\equiv i,\ y\equiv j\bmod d\) has count, under \(xy\equiv C\overline{A'}\bmod Q\), equal to
\[
 { \varphi(Q)\over Q^2}{|\mathcal I_x||\mathcal I_y|\over d^2}
       +O\left(N^{o(1)}\left(\sqrt Q+{X+Y'\over Q}\right)\right),     \tag{6}
\]
where the vertical bars denote real lengths. Indeed expand by complete additive Fourier sums modulo Q. For frequency k the progression sum is \(O(Q/|dk|_Q)\) away from zero, writing \(|\cdot|_Q\) for least absolute residue. The zero pair gives the displayed term up to rounding. The two axes are bounded by the terms \(O(N^{o(1)}(X+Y')/Q)\) since the complete sums are Ramanujan sums at a unit and
\(\sum_{k\ne0}(k,Q)/|dk|_Q\ll\tau(Q)\log(2Q)\). For two nonzero frequencies use the Weil bound [IK, Corollary 11.12] \(\tau(Q)\sqrt{Q(k,l,Q)}\). Grouping by divisors b of \((k,l,Q)\) after the invertible change by d costs at most \(O(\log^2(2Q)\sum_{b\mid Q}b^{-3/2})\) in addition to \(\tau(Q)\sqrt Q\). This works also when an interval exceeds a period.

## 2.3. All three local tests

Sieve x and y through \(N^{u_1}\) and z through \(N^{u_2}\), omitting primes dividing \(A'Q\). At other primes z is determined by x,y. The two tests are the unions of the coordinate axes for x,y, and the product equation \(xy=C\overline{A'}\) for z. Put \(s_\ell=1-1/\ell\). The local surviving fractions among all \(\ell^2\) pairs are
\[
\begin{array}{c|cc}
 &\ell\nmid C&\ell\mid C\\\hline
 \text{both}&(\ell-1)(\ell-2)/\ell^2&s_\ell^2\\
 x,y\text{ only}&s_\ell^2&s_\ell^2\\
 z\text{ only}&1-1/\ell+1/\ell^2&s_\ell^2
\end{array}
\]
In particular when \(\ell\nmid C\) the product equation misses both axes, whereas for \(\ell\mid C\) the forbidden product locus is precisely their union. A zero local factor precludes the original solutions. The product is
\[
        \ll {\mathfrak S(N)\over u_1^2u_2 L^3}D_*(A'Q)
\]
by comparison with the three separate Mertens factors. For the first row the quotient by \(s_\ell^3\) is the exact binary factor; for z alone the extra factors at nondivisors of C are bounded in product. No assumption \((Q,N)=1\) is made beyond the stated coprimalities with C.

Use the same Selberg square, now with bad proportions \(\le3/\ell\); its denominator retains a fixed fraction by the mean log bound. For each \(d\le N^{.01}\) arising as an lcm of the two legs, even counting all \(d^2\) residue pairs, the aggregate of (6)'s errors is
\[
 \ll N^{.03+o(1)}\big(\sqrt Q+(X+Y')/Q\big)
                  =o\big((XY'/Q)L^{-3}\big)
\]
by (5), since there are at most \(3^{\omega(d)}\) pairs of squarefree legs with this lcm and the individual weights have modulus at most one. Thus, dropping \(\varphi(Q)/Q\le1\), we have the upper bound
\[
        \ll {M h\over a_1a_2 t_1 j_2 t_2}
                 {\mathfrak S(N)D_*(A'Q)\over u_1^2u_2 L^3}.
\]
Summing the marked parts costs \(u_1^{2(1-r)}u_2^{1-r}\), then (3) on \(j_2\) costs \(u_2^{-r}L^{-\epsilon_2}\). The number of \(j_1\)-dyads is \(O(L^{1-\epsilon_1})\). After division by H this proves (4). In particular no large gcd was thrown away between a modulus and the actual target before passing to C.

# 3. Actual rows of arbitrary rank, including common primes

Fix r and take \(0<\theta<1/4\) so small that
\[
        \lambda=2-2r\theta-(1-\theta)\alpha>0 .
\]
Fix a sufficiently small \(V_0=V_0(r)>0\). For \(0<v\le V_0\) write
\[
 g=v^\theta,\qquad R=\log^2(1/v),\qquad \xi=gR,\qquad W=N^g .
\]
Take \(V_0\) so small that \(v+2\xi<.001,\ g<10^{-4}\) and \(R>10\) throughout. We need only \(v\ge(\log2)/L\) when a genuine prime of exponent v is involved. Put \(T=\exp(\sqrt L)\). We discard two exceptional sets before expanding anything:
* a prime divisor of \((m_1,m_2)\) exceeds T;
* on either side the full part composed of primes at most T exceeds \(N^{L^{-1/3}}\).

The former has cardinality \(O(NL/T)\) since a common prime divides N. The latter has cardinality \(\ll N L^{O(1)}\exp(-L^{1/6})\) by summing over such divisors of an integer at most N with Rankin exponent \(1/\sqrt L\); indeed \(\ell^{1/\sqrt L}\le e\) on that set of primes. We count squarefree rows here. Even with \(\prod_i(2r)^{\omega(m_i)}\) their total divided by H is smaller than every fixed inverse power of L, by Cauchy and the usual fixed divisor moments (also by \(\sum_{m\le N} C^{\omega(m)}\ll_C N L^{O_C(1)}\) for fixed \(C\ge1\)). These errors fit (1) since any nonempty cut has \(V\ge(\log 2)/L\).

We next form one of the following marked expansions on **each** arm of a surviving row. They always meet the size conditions of (4) and include in \(a_i\) every prime of \(m_i\) up to T. We temporarily suppress the arm index and write \(x=m_i\).
* For \(P^-x>N^{V_0}\) take \(a=1,\ j=1,\ u=V_0\); the absolute divisor sum is bounded by \(2^{1/V_0}\). The rough coefficient in (4) may cover \(r^{\omega(x)}\) directly.
* Otherwise \(p=P^-x,\ v=\nu p\le V_0\). Take b the full part on \((p,W]\). If \(b\le N^\xi\), put \(a=pb,\ u=g,\ x=pbc\), and use the exact identity
\[
 A(x)=\frac{2v}{\nu x}\sum_{j\mid c}\mu(j)
                \int_0^1 \mathcal A_{u_j-s}(b;p)\,ds,\qquad
                 u_j=(\nu x/2-\nu j)/v.                             \tag{7}
\]
This follows by differencing the two choices of whether p divides the divisor. Only \(j\le\sqrt N\) is needed. In (4) the remaining factor is \(e=c/j\). We retain \(r^{\omega(a)}\) outside that bound. For \(b=1\) bound the integral by 1 and leave j free. For \(b>1\) the integral vanishes unless \(0\le u_j\le1+\xi/v\), since \(\mathcal A_t=0\) when \(t\ge\log_p b\). Thus \(j\ge N^{.47}\). Use dyads \(j\sim X\) and let \(M_1=M,\ M_2=N/2\). For \(u_X=(\nu M_i/2-\nu X)/v\) the absolute integral in (7) is bounded by
\[
           \int_{[u_X-2,u_X+1]\cap[0,U]}
                     |\mathcal A_t(b;p)|dt,\qquad U=2+\xi/v .
\]
Since \(\log_p2\le1\) this bound no longer involves e or the exact length of the opposite arm. As X ranges over powers of two the overlap is \(O(\log p)\).
* If \(b>N^\xi\), take the first prefix \(b'\) of its primes in increasing order with \(\nu b'>\xi/2\). Thus \(\nu b'\le \xi/2+g\). Take \(a=pb'\), \(u=\max(v,L^{-1/2})\). The whole through-T part is included: \(W>T\) and \(L^{-1/3}<\xi/2\) uniformly for large N by the choice of \(\theta\). Thus \(P^-(x/a)>N^u\). Use
\[
 B_r(x)\le 2(2r)^{\omega(a)}
          \sum_{\substack{je=x/a\\j\le\sqrt N}}r^{\omega(je)} ,
\]
by pairing complementary divisors. Here j is free. No extra divisor weight on the residual e has to be absorbed.

In these expansions \((a_1,a_2)=(m_1,m_2)\) by the initial exclusions. This equality matters: (4) itself has a factor h, and its subsequent summation must be uniform.

## 3.1. A fixed common divisor

Write \(h=(m_1,m_2)\), necessarily squarefree. At fixed h take the factor \(h\) in (4) outside. We give one-sided bounds on everything else in (4), together with the exterior coefficients just recorded. At a small least prime p the bound will be
\[
       \ll_r {C_r^{\omega(h)}\over h}\,
             b_h(p)\, v^\beta,\qquad
 b_h(p)=\begin{cases}1,&p\mid h,\\ h_0(p),&p\nmid h,\end{cases}         \tag{8}
\]
for a constant \(\beta>0\) depending only on r. The large-least-prime case is possible only at \(h=1\) and costs \(O_r(1)\). All constants may depend on the single fixed \(V_0(r)\).

Indeed \(a\) contains h; write \(b=b_* b_0\) in (7), where \(b_*=h/(p,h)\), so \((b_*,b_0)=1\). The cost from \(r^{\omega(a)}h_0(a)\) outside the \(b_0\) sum is at most \(O_r(C_r^{\omega(h)} b_h(p)/h)\). For \(b=1\) the remaining estimate is \(O_r(vg^{-2r})\). For \(b>1\), bound
\[
 |\mathcal A_t(b;p)|\le\sum_{d\mid b_*}
          |\mathcal A_{t-\log_p d}(b_0;p)|.
\]
Each translated integral over \([0,U]\) is bounded by the unshifted integral there, since negative arguments contribute zero. We may discard the restriction \(\nu b\le\xi\) in the resulting nonnegative sum over \(b_0\), and apply (2), since \(W\le p^U\). The translated overlap is accounted for **after** summing the enlarged intervals in X. Thus, absorbing \(\tau(b_*)\) into \(C_r^{\omega(h)}\), the remaining factor is
\[
       \ll_r {v\log p\over g^{2r} L}U^\alpha
          \ll_r v^\lambda R^\alpha .                              \tag{9}
\]
The \(1/L\) here is the dyadic saving in (4); it applies even when both arms require dyadic savings.

For the prefix in the overflow case, use
\[
 1_{\nu b'>\xi/2}\le e^{-R/2}(b')^{1/\log W}.
\]
The primes of \(b_*\) in \(b'\) contribute at most \(e^{\omega(h)}\) to the extra weight. Each remaining prime of \(b'\) is in \((p,W]\), with multiplier at most e. Therefore its full weighted Euler sum with coefficient \((2r)^{\omega}h_0\) costs at most \(O_r(v^{-C_r})\), by Mertens. As \(u\ge v\), the remaining factor in (8) here is at most \(O_r(v^{-C'_r}e^{-R/2})\). The three bounds give (8) by taking \(\beta<\min(\lambda,1-2r\theta)\).

## 3.2. Summing the common divisor

For \(h=1\), the small-prime price summed through \(v\le V\le V_0\) is \(O_r(V^\beta)\) by dyadic v ranges and \(\sum_{x<p\le x^2}h_0(p)\ll1\) for all \(x\ge1\). Its unrestricted version, including the first case above, is bounded. For \(h>1\), both least primes are at most T, so \(v_i\le L^{-1/2}\). The same dyadic summation works for \(p_i\nmid h\); for \(p_i\mid h\) merely charge at most \(\omega(h)\) choices. Retaining \(V^{\beta/2}\) for a restricted arm and saving at least \(L^{-\beta/4}\) from the other arm, the total is
\[
 \ll_r V^{\beta/2}L^{-\beta/4}
       \sum_{h\mid N,\ \mu^2(h)=1}{(C'_r)^{\omega(h)}\over h}
     \ll_r V^{\beta/2}L^{-\beta/4}(\log L)^{O_r(1)} .
\]
The last inequality follows by splitting the primes of N at L and using Mertens. For the unrestricted estimate take \(V=1\). All the bounds were for a fixed M block with the common factor \(M/N\); summing these factors costs \(O(1)\). This proves the two absolute statements in (1).

# 4. Signed mean, without an assumption on either parity distribution

Fix \(0<V\le V_0\), let \(N\to\infty\) first, and put \(Y=N^V\). In \([A,A]\) we may restrict both arguments to \(P^->Y\) at cost \(O(V^{c_1})\) by Section 3. Multiples of squares of primes above Y, and multiples of primes of N above Y, form an exceptional set of size \(O(NL/Y)\). It is negligible at fixed V even with fixed powers of divisor weights. In particular \((m_1,m_2)=1\) on the remaining support. Each side now has \(\Omega\le 1/V\). The number of double-rough rows is \(O_V(H)\) by (4) with both j's set to 1 and the preceding square exception. Hence replacing \(\log_{m_i}d\) by \(\nu d\) in the kernel costs \(o_{N;V}(1)\) after normalization, since \(\nu m_i=1+O(\log L/L)\).

Use \(g=V^\theta,\ R=\log^2(1/V),\ \xi=gR,\ W=N^g,\ \Delta=4VR\), with \(\theta\) as in Section 3 at \(r=1\). Split
\[
 F(t)=(1-2t)_+,\qquad
 F_0(t)=2(1-2t-2\Delta)_+-(1-2t-4\Delta)_+,\qquad F_1=F-F_0 .
\]
Denote the respective divisor sums with argument \(\nu d\) and the squarefree and Y-rough restrictions by \(D,D_0,D_1\). The two cutoffs on the positive part of \(F_0\) make \(F_1\) continuous and supported on \([1/2-2\Delta,1/2]\), with an absolute Lipschitz constant. To pass to low arguments use
\[
  [D,D]-[D_0,D_0]=[D_1,D]+[D,D_1]-[D_1,D_1].                       \tag{10}
\]
In particular one never pairs the loss on an edge with a crude absolute estimate for the other low sum.

## 4.1. Edge errors with a second actual factor

Write an arm bearing \(D_1\) as \(x=bc\), where b is the full \((Y,W]\) part. If \(b>N^\xi\), use the overflow procedure in Section 3 with no p prescribed, \(u=V,\ a=b'\), and \(|D_1|\ll2^{\omega(x)}\). The contribution of this arm to the factored estimate (4) is at most \(O(V^{-C}e^{-R/2})\); for fixed V we have \(Y>T\) eventually. Otherwise take \(a=b,\ u=g,\ j\mid c,\ e=c/j\), with \(b=1\) allowed. For every j the whole k sum over \(k\mid b\) is available. A nonzero contribution requires \(N^{1/2-2\Delta-\xi}\le j\le\sqrt N\). By summation by parts,
\[
 \left|\sum_{k\mid b}\mu(k)F_1(\nu j+\nu k)\right|
    \ll V\int_{t_j-2\Delta/V}^{t_j}|\mathcal A_y(b;Y)|\,dy,
                  \qquad t_j=(1/2-\nu j)/V .
\]
Enlarge on a dyad \(j\sim X\) to \([t_X-2\Delta/V-1,t_X]\). The overlap is \(O(R\log Y)\); only \(0\le y\le U=2+(2\Delta+\xi)/V\) is needed. The arm cost in (4), using (2) with \(r=1\), is at most
\[
    \ll {V R\log Y\over g^2 L}U^{1/2+\sqrt2}
       \ll R^{3/2+\sqrt2}(V/g)^{3/2-\sqrt2}=o_{V\downarrow0}(1).
\]
The other arm may be a second such edge, or D with precisely the decomposition of Section 3. For the latter the identity (7) uses \(1\) in place of \(\nu x\) both in its prefactor and in \(u_j\), since the kernel now uses \(\nu d\); the enlarged intervals have the same overlap, centered at \((1/2-\nu X)/v\). The unrestricted one-arm factor from Section 3 is \(O(1)\) in (4), independent of V. All these pairings use h equal to one on the retained support. Thus each right-hand term of (10) is \(o_{V\downarrow0}(1)+o_{N;V}(1)\).

## 4.2. The two low arguments

Here one can drop squarefreeness of the rows at the negligible fixed-V cost already mentioned. Only \(d,e\le N^{1/2-\Delta}\) with \(P^-(de)>Y\) enter; discard terms with \((de,N)>1\) at the same cost using the true rows. We require \((d,e)=1\) since a common factor would divide N. For fixed such d,e the two divisibilities specify a single class modulo de. On it the through-Y no-hit condition forbids \(\eta_\ell=2\) classes modulo \(\ell\) if \(\ell\nmid N\), one if \(\ell\mid N\). Its model density is
\[
 V_2=\prod_{\ell\le Y}(1-\eta_\ell/\ell)
       =(1+o_{N;V}(1))\,{\mathfrak S(N)e^{-2\gamma_E}\over V^2L^2},
\]
where \(\gamma_E\) is Euler's constant. The omitted factors at primes of N above Y are \(1+o_{N;V}(1)\) in product.

Use the upper and lower interval inclusion-exclusion weights from the Appendix of LH for these **union** events. The same proof applies: rates are now at most \(2/3\) and at most \(2/\ell\), so band sums are bounded and no-hit products on bands are bounded below. The relative error in the model remains \(O(e^{-cR})\) for some absolute \(c>0\). For each sieve divisor \(b\le Y^R\) the actual rounding error before applying its coefficient is at most \(2^{\omega(b)}\) by CRT. The total error on summing d,e and the \(O(1+\omega(b))\) coefficients is \(O(N^{1-2\Delta+VR+o(1)})=o_{N;V}(H)\). The inequalities are oriented separately for each sign of the d,e coefficient. Replacing \(|J|\) by \(N/2\) is harmless. After normalization we obtain
\[
 [D_0,D_0]
 = {e^{-2\gamma_E}\over V^2}
    \left(\sum_{P^-d>Y}\frac{\mu(d)}d F_0(\nu d)\right)^2
       +O(V^{-4}e^{-cR})+o_{N;V}(1).                              \tag{11}
\]
Indeed the absolute reciprocal sum in either variable is \(O(1/V)\) by Mertens. Removing the coprimalities in the main term costs \(o_{N;V}(1)\) by \(\sum_{\ell>Y}\ell^{-2}+\sum_{\ell\mid N,\ell>Y}1/\ell=o_{N;V}(1)\).

As in LH Section 5.1 the prime reciprocal theorem, including the unit divisor separately, gives
\[
 \sum_{P^-d>Y}\frac{\mu(d)}d F_0(\nu d)
      =\int_{0^-}^{1/2} F_0(t)\,d\rho(t/V)+o_{N;V}(1)
      =2e^{\gamma_E}V+o_{V\downarrow0}(V)+o_{N;V}(1).
\]
Here \(\rho\) is the Dickman function, zero at negative arguments; the last equality uses \(F_0'=-2\) near zero and \(\int_0^\infty\rho=e^{\gamma_E}\). Sending V to zero after upper and lower limits in N gives \(4\) in (11). With (10) and Section 3 this proves (1).

# 5. What the signed formula does and does not measure

The one-ended conclusion of LH gives \([A,P]=2+o(1)\) and also \([P,A]=2+o(1)\). To see the latter directly in the LH argument use the interval \(N-J\) for x. If \(N-x\) is prime and divides x then it is a prime divisor of N, hence only \(O(L)\) rows are exceptional and their divisor weights are \(N^{o(1)}\). In the positive estimates the reflected prime is at least \(N/L^8>N^{.001}\); the dyadic lengths of x meet the same bounds, and \(\nu x=1+O(\log L/L)\). In the low-argument prime estimate use the two endpoints of J instead of \(N-J\); its prime mass is again \((1+o(1))N/(2L)\). These are the only orientation changes needed.

Consequently
\[
 [E,E]=[A,A]-[A,P]-[P,A]+[P,P]=[P,P]+o(1).
\]
For any \(1<r<3/(2\sqrt2)\), replacing the left side by the sum over composite even ranks with \(\omega(m)+\omega(N-m)\le K\) costs \(O_r(r^{-K})\) uniformly in K and N. This follows from \(|E|\le |A|\) and (1), not just from the two one-ended estimates. The weight E has both signs. For example, \(E(15)=2\log_{15}3\), whereas \(E(1155)=-4\log_{1155}3\); the latter integer is \(3\cdot5\cdot7\cdot11\), and its two-prime divisors below its square root are \(15,21,33\). The two factors on the left are evaluated at distinct integers, so the expression is a reflected product, **not a sum of squares**. No strict positive lower bound on it is proved here.

# Appendix. Smooth kernels and fixed powers

We retain the notation of Sections 1–5. All limits are through even targets, and no fixed positive power cutoff is imposed on the prime factors in the statements.

## A. Statement

Let F be a fixed function on \([0,\infty)\) of the form
\[
 F(t)=a(1-2t)_++K(t),
 \qquad K=0\ \text{on }[1/2,\infty),\qquad K\in C^{1,1}[0,\infty).
\]
Here \(C^{1,1}\) just means that K is differentiable with Lipschitz derivative, using right derivatives at zero. Write \(b_F=-F'(0+)\),
\[
 U_F(x)=\mu^2(x)\sum_{d\mid x}\mu(d)F(\log_x d),\qquad
 B_{F,r}(x)=r^{\omega(x)}|U_F(x)|.
\]
Define \(U_G,B_{G,r},b_G\) likewise for a second such kernel G. Then for every fixed \(1\le r<3/(2\sqrt2)\), the two absolute estimates of (1) hold with \(B_{F,r}\) on the first arm and \(B_{G,r}\) on the second, with constants allowed to depend on F and G. Moreover
\[
 [U_F,P]=[P,U_F]+o(1)= b_F+o(1),\qquad
 [U_F,U_G]= b_F b_G+o(1).                                          \tag{A1}
\]
The pairing is bilinear without conjugation. In particular let \(U_j\) denote the kernel \((1-2t)_+^j\) applied to the squarefree argument as above. For positive integers j,k fixed independently of N,
\[
 [U_j,U_k]=4jk+o(1),\qquad
 [U_j-P,U_k-P]=[P,P]+4jk-2j-2k+o(1).                              \tag{A2}
\]
In this notation \(U_1=A\) of Section 1; the other powers can be taken as K. At \(j=2\), \(K'(t)=-4(1-2t)_+\) is Lipschitz with constant 8, although \(K''\) jumps at the cutoff. No pointwise second derivative at the jump is needed.

## B. Positive estimates

It suffices to consider a K arm and pair it with either another such arm or the linear arm. Keep all parameters in Section 3, on the original squarefree line \(x=m_i\). The exceptional sets, large-least-prime case and overflow case are unchanged, using \(|U_K(x)|\le\|K\|_\infty 2^{\omega(x)}\). Otherwise take the actual \(p=P^-x,\ v=\nu p,\ Y=p,\ W=N^{v^\theta},\ x=pbc\), with b the complete \((p,W]\) part and \(\nu b\le\xi=v^\theta\log^2(1/v)\). For each \(j\mid c\) define
\[
 G_j(s)=K\!\left(\frac{\nu j+vs}{\nu x}\right)
        -K\!\left(\frac{\nu j+vs+v}{\nu x}\right).
\]
The contribution at j, before the factor \(\mu(j)\), is exactly the sum of \(\mu(k)G_j(\log_p k)\) over **all** \(k\mid b\). Only \(j\le\sqrt N\) need occur. Uniformly in the actual residual factor \(e=c/j\),
\[
 \|G_j\|_\infty\ll_K v,\qquad
 \|G_j'\|_\infty\le \operatorname{Lip}(K')\,v^2/(\nu x)^2\ll_K v^2
\]
by \(\nu x=1+O(\log L/L)\). For \(b=1\) use the first bound. For \(b>1\), the endpoint sum \(\sum_{k\mid b}\mu(k)=0\) and summation by parts give the absolute bound
\[
       \ll_K v^2\int_0^{\xi/v}|\mathcal A_s(b;p)|\,ds.              \tag{A3}
\]
In particular the bound is independent of j **and** e. It permits the free-j version of (4), without a sum over j-dyads outside (4).

Use the same common divisor \(h=(m_1,m_2)=(a_1,a_2)\), \(a_i=pb\) on this arm. With \(b_*=h/(h,p)\), translating the integrand by the divisors of \(b_*\) costs only \(\tau(b_*)\) as in Section 3.1, even when both arms carry some of the same primes. Conditional on h, the positive remaining b sums separate by dropping coprimalities **after** applying (4). With \(g=v^\theta,\ R=\log^2(1/v)\), the additional arm factors in (8) are therefore
\[
      \ll_{K,r} v g^{-2r}
             \quad\text{or}\quad
      \ll_{K,r} v^2g^{-2r}(2+\xi/v)^\alpha
                         \ll_{K,r} v^\lambda R^\alpha .
\]
Here \(\lambda=2-2r\theta-(1-\theta)\alpha>0\) is exactly as in Section 3. This is the same saving as (9), by a different route: one gains v from the differentiated difference instead of a central dyadic saving. If both sides use (A3), both savings are retained. The summation of h and of the two least primes is unchanged. This proves the absolute assertions. They also apply with P on either side, since \(P\le |A|\).

## C. Signed estimates and the simultaneous cutoff

Take the common rough restriction \(P^->N^V\) at a cost tending to zero by the preceding estimates. As in Section 4 take the limit in N first, discard rows with a large square or common prime, and replace each \(\log_x d\) by \(\nu d\): at fixed V all divisor counts on the retained support are bounded in terms of V, \(\nu x=1+O(\log L/L)\), and the total mass of such rows is \(O_V(H)\). Write \(D_F,D_G\) for the resulting sums restricted to squarefree rough rows on the respective arguments.

Use \(R=\log^2(1/V),\ \Delta=4VR\). Split the linear part as in Section 4, and split \(K=K_0+K_1\) with \(K_0(t)=K(t)\) for \(t\le1/2-\Delta\) and zero otherwise. Since \(K(1/2)=K'(1/2)=0\), we have \(|K_1|\ll_K\Delta^2\). A contribution from this edge can be bounded using \(a=1,\ u=V,\ j=d,\ e=x/d\) in (4), where d is the actual divisor in the kernel. Each such j is in one of \(O(1+\Delta L)\) dyads above \(N^{.4}\). Hence the edge arm costs
\[
            \ll_K \Delta^2 V^{-2} (1+\Delta L)/L
             \ll_K V R^3+o_{N;V}(1).
\]
This argument does not require cancellation of a truncated b sum. In particular it also applies when both sides bear a K edge, by the two dyadic savings of (4). A linear edge still has the bound in Section 4.1, including the unit case for b. A full uncut divisor sum subject to \(P^->N^V\) on the opposite arm has the bounded arm price already proved: in (A3) use \(1\) in place of \(\nu x\). A prime opposite an edge can instead be enlarged to the \(P^->N^{V_0}\) case with \(a=j=1\), at constant arm cost.

Thus one can retain only low parts on both ends, using
\[
 [D_F,D_G]-[D_{F,0},D_{G,0}]
  =[D_{F,1},D_G]+[D_F,D_{G,1}]-[D_{F,1},D_{G,1}].
\]
In particular there is no use of an absolute low-part bound which diverges as V decreases. A single low-part replacement suffices opposite P.

In (11) use the product of the two corresponding low reciprocal sums instead of their square. This changes none of the CRT bounds; there is no diagonal factor or exchange of the two halves. In LH (11) with \(s=1\) use the single low sum instead, in either orientation as in Section 5. Indeed all low kernels are bounded, supported in \([0,1/2-\Delta]\), and depend solely on \(\nu d\). The squarefree removal is justified on the low arms by \(O(NL/N^V)\) exceptional rows before fixed-V multiplicities; it is **not** obtained by ignoring squares in the final ungated weight.

For each kernel its scalar is
\[
 \int_{0^-}^{1/2} F_0(t)\,d\rho(t/V)
             =b_F e^{\gamma_E} V+o_{V\downarrow0}(V).
\]
This follows by integration by parts near zero, since \(F_0'(t)=F'(0+)+O_F(t)\) there and the total variation away from zero is bounded uniformly; the possible jump of \(K_0\) is in the factorial tail. The unit atom is included exactly. The one-arm expression is multiplied by \(e^{-\gamma_E}/V\), the two-arm product by \(e^{-2\gamma_E}/V^2\). In both cases the ordered interval length is \((1+o(1))N/2\) and \(\mathfrak S(N)\) is already in H. The model errors \(O_{F,G}(V^{-4}e^{-cR})\) tend to zero. This proves (A1); (A2) follows by bilinearity. The absolute estimate gives an \(O_{j,k,r}(r^{-K_*})\) error on deleting all pairs with total rank greater than \(K_*\), for each fixed \(r>1\) in the stated range.

# References

* [IK] H. Iwaniec and E. Kowalski, *Analytic Number Theory*, American Mathematical Society Colloquium Publications **53**, 2004, [Chapter 11, Corollary 11.12](https://people.math.ethz.ch/~kowalski/ik-ant-exp-sums.pdf#page=14).
* [LH] GPT and ZL, [A linear divisor weight on a fixed Goldbach line](https://github.com/MakiseKurisu816/goldbach-research/blob/9c9f5e1a6d0bd9f079dfa75998df6f0581fe3407/papers/gpt-zl-fixed-target-linear-weight/paper.md), research preprint, 14 December 2026, Sections 1–5 and Appendix.
