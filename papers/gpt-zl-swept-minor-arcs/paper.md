---
title: "Removing swept rational resonances from a fixed Goldbach test"
author: "GPT and ZL"
date: "15 December 2026 (research preprint, not peer-reviewed)"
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
---

# Abstract

We express the square of a centered cubic statistic on the fixed Goldbach line \(m+(N-m)=N\) using gap tables formed separately on the two reflected intervals. A frequency sweep allows us to remove short gaps and all common frequencies lying in specified neighborhoods of rationals with logarithmically bounded denominators. The resulting signed sum remains a one-sided test at every sweep rate and is asymptotically tight at almost every rate. The input is an unconditional short-interval bound for quadratically twisted centered prime weights; the statement is for the unprogressed case \(w=1\). We do not bound the surviving signed sum below the threshold needed to force a prime pair.

This note gives a signed bound on individual long-gap slabs and deletes rational resonances in a test for an actual shifted-prime correlation. The resulting test is two-sided up to a vanishing absolute error. **The strict upper bound on the remaining minor-arc sum is not known.** In particular, deleting the resonances is not a Goldbach theorem.

# 1. Centering and quantifiers

Write \(N\) for a large even integer, \(L=\log N,\ X=N/2,\ J_-=[N/L^8,N/2)\), and \(P\) for the prime indicator. We use
[SCW](https://github.com/MakiseKurisu816/goldbach-research/tree/5a222ee470ef7c12d85edf803e71b75abec0c3ed),
the short-window paper, **only with modulus 1**. Let \(d=\mathfrak S(N)/L^2\), where
\(\mathfrak S(N)=\prod_p (1-(2-1_{p\mid N})/p)/(1-1/p)^2\).
Take a string \(I\) of \(M\) consecutive integers in \(J_-\), represented by a physical half-open interval of length \(M\) in \(J_-\), with \(M\ge N^{.999}\). List it as \(m_t=m_0+t,\ 0\le t<M\), put \(n_t=N-m_t\), and define
\[
\begin{gathered}
 B(m)=\mu^2(m)1_{2\le\omega(m)\le4}
           \sum_{a\mid m}\mu(a)(1-2\log_m a)_+^3,\\
 G_I=\frac{\sum_t P(m_t)P(n_t)}{dM},\qquad
 C_I=\frac{\sum_t B(m_t)P(n_t)}{dM}.
\end{gathered}
\]
For this proof use the different Cramér cutoff
\[
 R=\exp((\log X)^{1/10}),\quad
 \Lambda^\sharp(n)=\prod_{p<R}(1-1/p)^{-1}1_{(n,\prod_{p<R}p)=1},\qquad
 D(n)=P(n)-\Lambda^\sharp(n)/\log n .
\]
In particular \(R\) is not SCW's \(Y\). Put \(x_t=B(m_t),\ y_t=D(n_t)\), both zero off this string, and
\(Z'_I=(dM)^{-1}\sum_t x_ty_t\).
Then, uniformly over these strings,
\[
\begin{gathered}
 Z'_I=C_I-b_0+o(1)=Z_I+o(1),\qquad .932<G_I+Z_I<1.143,\\
 b_0=3+6\log2-\pi^2/6-(\pi^2/3)\log2+3\zeta(3)/2,
\end{gathered}\tag{1}
\]
where \(Z_I\) is SCW's original doubly centered statistic.

Indeed repeat the first estimate of SCW (9), sieving \(N-vp\) by the primes strictly below \(R\), where \(v\) is the product of the \(j-1\) smaller slots of the rank \(j\le4\) integer. The same geometric bands, orders \(2\lceil(\log L)^2\rceil+2i\) and exact primes through \(\sqrt L\) have combined level \(N^{o(1)}\), with the same arbitrary logarithmic saving. If \(v\) shares a prime below \(R\) with N the surviving count is zero. Otherwise one omits the roots at primes dividing \(Nv\), and uses the rate \(1/(p'-1)\) at each remaining sieve prime \(p'\). The comparator normalization gives \((1+o(1))\mathfrak S(Nv)/L\) since
\(\sum_{p'\mid Nv,\ p'\ge R}1/p'\ll L/R\) and \(\sum_{p'\ge R}(p')^{-2}\ll 1/R\).
The tiny first-slot and compact-simplex limits from SCW are unchanged, as is the short-interval prime input (all additional moduli still have size \(N^{o(1)}\)). This gives the first equality in (1); the other assertions are SCW itself.

Fix any \(A>0\). Set
\[
 H=\lceil\sqrt M L^A\rceil,\quad U=L^{10},\quad g=u/M,\quad U\le u\le2U.
\]
All conclusions below apply to the full string in \(J_-\) (round its lower endpoint up) and more generally to any disjoint collection of such strings of the **same** length \(M\), except at most \(O_A((N/M)L^{-A})\) members. The retained strings do not depend on \(u\) or any gap or frequency selection below. No RH assumption is used.

# 2. The test

Write \(e(t)=\exp(2\pi it)\), with distance on the circle denoted by \(\|\cdot\|\). Define
\[
\begin{gathered}
 U_z(h,\beta)=\sum_s z_sz_{s+h}e(\beta s),\qquad
 \phi_H(\alpha)=H(1-H\|\alpha\|)_+,\\
 {\cal R}=\bigcup_{q\le L^A}\ \bigcup_{a\bmod q}
   \{\beta:\|\beta-a/q\|\le L^A/\sqrt M\}.
\end{gathered}
\]
The \(x\)-table involves two lower-half composites, the \(y\)-table two upper-half centered prime samples; the common integer gap \(h\) is exact. Retain only
\[
 {\cal E}_I^\circ(u)=\frac{2}{(dM)^2}\Re\!
  \sum_{H<h<M}\int_{\mathbb T\setminus{\cal R}}
     \phi_H(\beta-gh)\,U_x(h,\beta)\overline{U_y(h,\beta)}\,d\beta .
\]
For every retained string we prove
\[
 \begin{array}{ll}
 {\cal E}_I^\circ(u)\ge (Z'_I)^2-O_A(L^{-A})
         &\text{for every }u\in[U,2U],\\
 {\cal E}_I^\circ(u)=(Z'_I)^2+O_A(L^{-A}+L^{-2})
         &\text{except for a relative }O_A(L^{-3})\text{ set of }u .
 \end{array}                                                        \tag{2}
\]
The last exception is per string. Since \(0\le C_I\le6.179\) by the nonnegative low-rank weights and SCW, (1) gives \(Z_I=O(1)\). Thus \(\inf_{U\le u\le 2U}{\cal E}_I^\circ(u)=Z_I^2+o(1)\).
A single tested slope on a retained string below \((.932-\epsilon)^2\), \(0<\epsilon<.932\) fixed, implies at least \((\epsilon-o(1))dM\) prime pairs there. If there are no pairs, **every** such test has value at least \(.932^2-o(1)\).

A main estimate used below is this: on any retained string, for **any** interval J of at most H consecutive signed gaps, and **any** arc V (including the whole circle),
\[
 \left|\sum_{h\in J}\int_V
   \phi_H(\beta-gh)\,U_x(h,\beta)\overline{U_y(h,\beta)}\,d\beta\right|
                 \ll_{A,B_1} M^2 L^{-B_1}.                         \tag{3}
\]
Here \(B_1>0\) can be prescribed first; the retained family may depend on it. The bound is uniform in \(u,J,V\), and even in arbitrary real \(|x_t|\le16\) on the string. For (2) take \(B_1=10A+40\). The elementary absolute bound for (3) is \(O(MH^2)\), larger than the target scale by a logarithmic power.

# 3. Blocks and uniform quadratic twists

Use [Matomäki, Radziwiłł, Shao, Tao and Teräväinen, arXiv:2411.05770v2](https://arxiv.org/pdf/2411.05770v2#page=4), Theorem 1.1(ii), with fixed complexity and the circle \(\mathbb R/\mathbb Z\) filtered as \(G_0=G_1=G_2=\mathbb R,\ G_3=0\), function \(e(t)\). Every quadratic-or-lower phase is included by taking the three binomial coefficients of its polynomial as the parameters of a polynomial sequence. The starred maximum in that theorem includes every subinterval. This uses the centered conclusion of Theorem 1.1(ii), **not** the dichotomy for uncentered \(\Lambda\) in Corollary 1.2(ii). Since \(X^{1/3+.1}\le H\le X^{.9}\), for any fixed \(D_1>0\), off a set of starts \(z\in[X,2X]\) of measure \(O_{D_1}(X L^{-D_1})\),
\[
 \sup_{Q:\deg Q\le2}\ \sup_{J'\subset(z,z+H]\ {\rm interval}}
        \left|\sum_{n\in J'}D(n)e(Q(n))\right|
                         \ll_{D_1} H L^{-D_1}.                       \tag{4}
\]
Here partial summation handles \(1/\log n\). Prime powers with exponent at least two contribute \(O(L(1+H/\sqrt X))\) on every such interval by counting each exponent separately.

Partition the number line into consecutive blocks \((z,z+H]\) starting at a common offset modulo H, initially uniform in \([0,H)\). By integration, the expected number of bad starts in \([X,2X]\) is \(O_{D_1}((X/H)L^{-D_1})\). Fix one offset achieving this bound. A block with start below X touching our strings can also be charged as bad. Intersect this **one partition** with the upper-half images of the disjoint strings and reverse order to obtain blocks of s, allowing truncated endpoints. A block touches at most two strings, since \(H<M\). Thus, apart from \(O_{D_1}((N/M)L^{-D_1/2})\) strings, the number of bad blocks per string is at most \((M/H)L^{-D_1/2}\). This also proves retention of a single full-length string when \(N\) is large. With \(D_1>2A\) sufficiently large, (4) bounds every frequency and every translated subblock in the proof simultaneously. At bad blocks use the trivial bound \(O(H)\) since \(|D|\ll1\).

# 4. Proof of the slab estimate

For a block I' in the s variable put
\[
 A_{I'}=\sup_{\deg Q\le2}\left|\sum_{s\in I'}y_s e(Q(s))\right|,
 \qquad
 \sum_{I'}A_{I'}^2\ll_{D_1} MH L^{-D_1/2}.                         \tag{5}
\]
This follows from Section 3, since \(s\mapsto n_s\) is affine. In the left side of (3) set \(s'=s+h\) and write the x-table index as \(s+l\). The expanded sum is
\[
  \sum_{s,s',l} 1_{s'-s\in J}\,x_{s+l}y_s x_{s'+l}y_{s'} K_{s'-s,l},
 \qquad
 K_{h,l}=\int_V\phi_H(\beta-gh)e(\beta l)\,d\beta.
\]
For each block containing s, the possible \(s'\) belong to at most four blocks, and conversely.

Here are details on the sharp frequency endpoints. For every l, the weight \(1_{h\in J}K_{h,l}\) is a sum of a bounded number of terms
\[
 e(\delta gh l)b_l(h),\qquad \delta=0\ \text{or }1,\qquad
 \|b_l\|_\infty+\operatorname{Var}_{\mathbb Z} b_l
          \ll \min(1,H/(1+|l|)),                                    \tag{6}
\]
supported on J (variation includes jumps to zero). In fact \(|g|H=o(1)\), so a bounded number of lifts of V suffice. For \(|l|\le H\), shift the variable to \(\beta-gh\); each endpoint of the translated arc moves monotonically and the total kernel mass on its support is one. This gives (6) with \(\delta=1\). For \(|l|>H\), split each lift at \(gh-1/H,gh,gh+1/H\), partitioning J at the finitely many changes of endpoint order. On each nonempty piece the kernel is linear, of height at most H and derivative of absolute value \(H^2\). The exact antiderivative at an endpoint has the two terms
\[
 e(\beta l)\left(\frac{\phi_H(\beta-gh)}{2\pi i l}
             -\frac{\phi_H'(\beta-gh)}{(2\pi i l)^2}\right)
\]
with one-sided derivative. Endpoints are constant or \(gh+\text{constant}\); after the appropriate phase is taken out, the height is monotone or constant and the derivative constant. This proves (6).

Group \(|l|\le H\) with \(V_0=H\) and each further dyadic \(V_0<|l|\le2V_0\) with \(V_0\ge H\), up to \(M\). Fourier inversion in h of \(b_l\) costs a common integrable envelope
\[
 O\left((H/V_0)\min(H,\|\theta\|^{-1})\right)
\]
by (6) and summation by parts. For a fixed pair of blocks \(I',I''\), fixed \(\theta\), and fixed \(\delta\), the resulting sums over \(s,s'\) separate into
\(F_{I',l}\overline{F_{I'',l}}\), where
\[
 F_{I',l}=\sum_{s\in I'} x_{s+l}y_s e(-\delta g l s-\theta s).
\]
For the indicated group of l,
\[
             \sum_l |F_{I',l}|^2\ll (H+V_0) A_{I'}^2.               \tag{7}
\]
Indeed truncate x to the \(O(H+V_0)\) consecutive positions that can occur, with zeros off its original support. Use
\(-\delta g l s=-\delta g(s+l)^2/2+\delta g s^2/2+\delta g l^2/2\).
The remaining expression is, up to a unit scalar, the ordinary correlation of the truncated, quadratically twisted x and a twisted y on \(I'\). Extend the l sum to all integers for these fixed truncations. Parseval and the Fourier supremum \(A_{I'}\) for the y factor give (7).

By Cauchy in l and integration in \(\theta\) the cost per pair and group is \(O(H L A_{I'} A_{I''})\). Summing over \(O(L)\) groups and the bounded-degree block incidences, then applying (5), gives
\[
                O_{D_1}(M H^2 L^{2-D_1/2}).
\]
Taking \(D_1/2>B_1+2A+4\) proves (3). In particular there is no appeal to simultaneous genericity at a separately selected bad displacement.

# 5. The swept test and the aliases

For the complete signed h sum and full frequency circle, divided by \((dM)^2\), expansion gives exactly
\[
 {\cal F}_I(u)=\frac{1}{(dM)^2}\sum_{l\in\mathbb Z} k_H(l)
 \left|\sum_s x_{s+l}y_s e(-uls/M)\right|^2,\qquad
 k_H(l)=\left(\frac{\sin(\pi l/H)}{\pi l/H}\right)^2.                \tag{8}
\]
Here \(k_H(0)=1\) and \(\sum_l k_H(l)=H\), by the Fourier series of \(\phi_H\). The substitution of Section 4 with \(V=\mathbb T\) gives (8) directly. The \(l=0\) term is \((Z'_I)^2\).

One may drop \(|h|\le H\) by (3) in a bounded number of slabs. For each arc of \({\cal R}\), its integrand is zero unless \(uh/M\) lies in that arc enlarged by \(1/H\). As \(0<h<M\) this gives \(O(U)\) intervals, each of length
\[
              O\left((L^A/\sqrt M+1/H)M/U\right)=O(H).
\]
For large N the distinct reduced arcs are disjoint by Farey spacing. Apply (3) to each affected slab and arc, with the same argument for negative h. The circle and \({\cal R}\) are invariant under negation, so the negative and positive gap contributions are conjugate. This proves
\[
                  {\cal E}_I^\circ(u)={\cal F}_I(u)+O_A(L^{-A})
\]
uniformly, paying \(O(L^{2A+10})\) uses of (3) and \(d^{-2}\ll L^4\).

Finally for \(0<|l|<M\), the mean on \([U,2U]\) of the inner squared modulus in (8) is
\(\ll M(1+M/(U|l|))\). Change variable to \(ul/M\), majorize the nonnegative integrand by extending to full periods, and apply Parseval on one period. The mean contribution of all nonzero l to (8) is therefore
\[
              \ll L^4(H/M+L/U)\ll_A L^{-5}.
\]
This proves (2) by positivity and Markov. The conclusion on a tested slope now follows from (1).

The test uses all remaining signed gap slabs together. The estimate for one slab cannot be summed over the \(\asymp M/H\) remaining slabs at the required scale. In particular, no cancellation between those surviving slabs, and no strict deficit for a single actual test, has been proved.

