---
title: "A two-frequency bound for the cubic divisor tail on a fixed Goldbach line"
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
---

# Abstract

We sharpen the interval in [1] for a fixed even target by estimating a weighted angular square before taking absolute values. The key step distinguishes one simplex coordinate so that two Fourier variables have critical radial homogeneity. The resulting bound on the absolute angular tail from rank eight is \(0.00765\). The combined prime and three-rank composite weight lies asymptotically between \(5.981\) and \(6.151\) using the arithmetic input of [1], or between \(5.9793\) and \(6.1672\) at the classical level alone. Neither estimate separates the prime contribution.

# 1. Statement and inputs

Let \(N\) tend to infinity through even integers, \(L=\log N\), and set
\[
 J_-=[N/L^8,N/2)\cap\mathbb Z,\qquad
 H=\frac{\mathfrak S(N)N}{2L^2},\qquad
 \mathfrak S(N)=
 \prod_{p\mid N}(1-1/p)^{-1}
 \prod_{p\nmid N}\bigl(1-(p-1)^{-2}\bigr).
\]
Write \(P\) for the prime indicator. On squarefree \(m\in J_-\) put
\[
 A(m)=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+^3,\qquad
 G=H^{-1}\sum_{m\in J_-}P(m)P(N-m).
\]
Here \(x_+=\max(x,0)\). The composite term is
\[
 \mathcal C_{\rm all}=
 \frac1H\sum_{\substack{m\in J_-,\ \mu^2(m)=1\\2\le\omega(m)\le4}}
                       A(m)P(N-m).
\]
It has no least-prime-factor restriction.

**Theorem.** The lower and upper limits of \(G+\mathcal C_{\rm all}\) lie strictly inside the following intervals, respectively with the two indicated choices of arithmetic input:
\[
 \begin{array}{c|c}
 \text{level used for the fixed-rank upper bound} & \text{interval}\\ \hline
 T=.555\ \text{as in [1, Section 3]} & [5.981,\ 6.151]\\
 T=1/2\ \text{by classical methods} & [5.9793,\ 6.1672].
 \end{array} \tag{1}
\]
In particular, an independent estimate \(\limsup_N\mathcal C_{\rm all}<5.981\) would suffice for \(G\) to have positive lower limit using the first line. Such an estimate is not proved here.

For the proof fix a small \(\xi>0\), set \(X=N^\xi\), and define
\[
 \langle F\rangle_X=H^{-1}
 \sum_{\substack{m\in J_-,\ \mu^2(m)=1\\P^-(m)>X}} F(m)P(N-m)
\]
with \(P^-\) the least prime factor. Write \(\mathcal C_X\) for the corresponding restriction of \(\mathcal C_{\rm all}\). By [1, Sections 2, 3, 6],
\[
 \limsup_N|\langle A\rangle_X-6|\ll\xi\log^6(1/\xi),
 \qquad \limsup_N|\mathcal C_X-\mathcal C_{\rm all}|\ll \xi .
\]
The contribution at rank one is \(G\), all odd ranks above three vanish, and \(A\le0\) at rank six. Here rank means \(\omega(m)\), and the summands in \(\mathcal C_X\) are nonnegative.

On a rank \(k\) row write \(t_i=\log_m p_i\) for the prime factors in increasing order. Let \(\Delta_k\) denote the full simplex \(t_i>0,\ \sum_i t_i=1\), with \(\mathrm dt=\mathrm dt_1\cdots\mathrm dt_{k-1}\), and set
\[
 d_k(F)=\int_{\Delta_k,\ t_1<\cdots<t_k} F(t)\,\frac{\mathrm dt}{\prod_i t_i}.
\]
For fixed \(k\ge6\) and continuous nonnegative \(F\) as used below,
\[
 \limsup_N \langle 1_{\omega=k}F\rangle_X
 \le \frac{2}{T}\,d_k(F1_{t_1\ge\xi})
 \le \frac{2}{T}\,d_k(F). \tag{2}
\]
For \(T=.555\) this is exactly [1, Section 3, (4)]; no stronger distribution assertion is needed. The classical replacement is proved in Section 6 below. Both estimates are upper bounds, not density formulas for actual prime partners.

# 2. The critical square

For even \(k\ge6\) define
\[
 a_k(x)=\sum_{\epsilon_i=\pm1}\left(\prod_i\epsilon_i\right)
                       \left(\sum_i\epsilon_i x_i\right)_+^3,\qquad
 u_k=d_k(a_k),\quad v_k=d_k(|a_k|).
\]
On \(\Delta_k\), this is the weight \(A\). For even \(k\ge8\) put \(a=7/k\) and
\[
 B_c(r)=\frac{\pi\big((1+r)^c-(1-r)^c\big)}
                {\Gamma(1+c)\sin(\pi c/2)}
 \qquad (c=a,\ a-1;\ 0<r<1).
\]
We claim
\[
 \int_{\Delta_k}a_k(t)^2\prod_i t_i^{-1-a}\,\mathrm dt
 \le 2k(6/\pi)^2\int_0^1 B_a(r)^{k-1}B_{a-1}(r)
                                  \frac{\mathrm dr}{r^4}. \tag{3}
\]
The choice \(ka=7\), rather than 6, is possible because we distinguish one coordinate.

By the finite-difference identity in [1, Section 4],
\[
 a_k(x)=(-1)^{k/2}\frac6\pi\int_0^\infty
                 \prod_i 2\sin(yx_i)\frac{\mathrm dy}{y^4}.
\]
Let \(a_{k,T_0}\) denote the same integral truncated at \(T_0>1\), including its prefactor. Set \(c_1=a-1,\ c_i=a\) for \(i\ge2\), so \(\sum_i c_i=6\). Form
\[
 I(T_0)=\int_{\mathbb R_+^k}
    a_{k,T_0}(x)^2 e^{-\sum x_i}\prod_i x_i^{-1-c_i}\,\mathrm dx .
\]
For finite \(T_0\) absolute Fubini follows from \(|\sin(yx)|\le yx\) and \(k>3\). On putting \(x=st\) we have \(a_{k,T_0}(st)=s^3a_{k,sT_0}(t)\), and the radial factor is \(e^{-s}\,\mathrm ds/s\). Take \(s=T_0^v\) and restrict to \(-1+\epsilon<v<-\epsilon\), with \(0<\epsilon<1/2\). Since \(sT_0\to\infty\) there, Fatou gives
\[
 \liminf_{T_0\to\infty}\frac{I(T_0)}{\log T_0}
 \ge(1-2\epsilon)\int_{\Delta_k}a_k(t)^2 t_1
                                      \prod_i t_i^{-1-a}\,\mathrm dt .
\]

On the frequency side, order the variables as \(y,ry\) with \(0<r<1\), and put
\[
 B_c(r;s)=4\int_0^\infty e^{-sx}\sin(x)\sin(rx)\,\frac{\mathrm dx}{x^{1+c}} .
\]
A change of scale in each coordinate gives
\[
 I(T_0)=2(6/\pi)^2\int_0^{T_0}\frac{\mathrm dy}y
           \int_0^1\prod_i B_{c_i}(r;1/y)\frac{\mathrm dr}{r^4}.
\]
For \(y\le1\), the product is \(O_k(r^k y^{2k-6})\). For \(0<s\le1\) the cosine difference and Laplace transform give
\[
 B_c(r;s)=2\Gamma(-c)\operatorname{Re}
   \big((s-i(1-r))^c-(s-i(1+r))^c\big).
\]
For \(-1<c<0\) this follows directly from the gamma integral; analytic continuation of the difference through the removable singularity at zero yields it also for \(0<c<1\). By gamma reflection the limit at \(s\downarrow0\) is \(B_c(r)\). The formula is uniformly \(O_c(r)\) on \(0<r\le1/2\) by differentiation. On \(1/2<r<1\) only \(B_{a-1}\) can grow, by \(O_a(1+(1-r)^{a-1})\). Thus dominated convergence in \(r\) and logarithmic averaging in \(y\) evaluate the limit of \(I(T_0)/\log T_0\). Let \(\epsilon\downarrow0\) and sum the identical physical bounds over the \(k\) choices of distinguished coordinate. This proves (3) without exchanging two infinite critical integrals.

# 3. From the square to the absolute tail

For even \(k\ge8\), define
\[
 \begin{split}
 R_k&=\int_0^1\big((1+r)^a-(1-r)^a\big)^{k-1}
            \big((1-r)^{a-1}-(1+r)^{a-1}\big)\frac{\mathrm dr}{r^4},\\
 U_k^2&=2k\left(\frac{6}{\pi k!}\right)^2
       \frac1{6!}\left(\frac{\pi}{a\sin(\pi a/2)}\right)^k
                                      a\tan(\pi a/2) R_k .
 \end{split} \tag{4}
\]
Write \(P_k\) for the probability that \(\max_i t_i\le1/2\) under the symmetric Dirichlet law with density proportional to \(\prod_i t_i^{a-1}\). We have
\[
 v_k\le U_k\sqrt{P_k}. \tag{5}
\]
In fact \(a_k=0\) if a coordinate exceeds \(1/2\): its sign fixes the sign of the argument, and the other \(k-1>3\) differences kill a polynomial. By symmetry \(v_k\) is \(1/k!\) times the full-simplex integral. Apply Cauchy with the square in (3) and the complementary integral \(\Gamma(a)^k P_k/\Gamma(7)\). Using \(\Gamma(1+a)=a\Gamma(a)\) gives (4)–(5). By the beta marginal and disjointness of the excluded corners,
\[
 P_k\le 1-
 \frac{k\,6!\sin(\pi a)}{\pi\prod_{l=1}^6(l-a)}\,2^{a-7}
 \left(\frac1{7-a}+\frac{1-a}{2(8-a)}\right). \tag{6}
\]
Indeed, substitute \(v=1-t_1\) on the first corner and bound \((1-v)^{a-1}\) below by \(1+(1-a)v\).

For rational evaluation of \(R_k\), substitute \(w=((1-r)/(1+r))^{1/k}\):
\[
 \begin{split}
 R_k
 &=2^7 k\int_0^1
        \frac{w^6(1-w^7)^{k-1}(1-w^{k-7})}{(1-w^{2k})^4}\,\mathrm dw\\
 &=\frac{2^7}{a}\sum_{n\ge0}\binom{n+3}{3}
 \left[\mathrm B(1+2n/a,k)-\mathrm B((2n+1)/a,k)\right]. 
 \end{split} \tag{7}
\]
Expand the denominator by nonnegative terms and set \(v=w^7\). For integer \(k\), \(\mathrm B(z,k)=(k-1)!/\prod_{i=0}^{k-1}(z+i)\). For \(n\ge n_0=60\), omit the subtracted term and bound the sum inside the prefactor by
\[
 \frac{(k-1)!}{3!}(a/2)^k(1+3/n_0)^3
                         \frac{(n_0-1)^{4-k}}{k-4},
\]
using the integral test on \(n^{3-k}\).

# 4. Finite estimates

For even \(k\ge6\), [1, Section 4, (5)–(6)] gives
\[
 \begin{split}
 u_k&=\frac{3(-1)^{k/2}}{\pi k!}\int_0^\infty
                  (2\arctan y)^k\,\frac{\mathrm dy}{y^4},\\
 v_k&\le \frac3{\pi k!}\int_0^\infty D(y)^k\,\frac{\mathrm dy}{y^4},
 \quad D(y)\le
 \begin{cases}2y,&0<y<1,\\ 1.60+1.274\log y,&y\ge1.\end{cases}
 \end{split} \tag{8}
\]
Use (5) for \(k=8,10,12,14,16\). For the infinite tail starting at \(K=18\) in steps of two, (8) gives the upper bound
\[
 \frac3\pi\left(
 \frac{2^K}{K!(K-3)(1-4/((K+1)(K+2)))}
 +\frac{e^{1.60/b}b^K}{3(1-b^2)}\right),
 \qquad b=1.274/3 .
\]
For the second term translate \(\log y\) by \(1.60/(3b)\), extend the resulting gamma integral down to zero, then sum geometrically.

The signed terms \(u_k\) alternate with consecutive absolute ratios at most \(\pi^2/((k+1)(k+2))\). The companion verifier gives, with outward bounds,
\[
 \begin{split}
 \sum_{\substack{k\ge8\\ k\ {\rm even}}}v_k&<.00765,\qquad |u_6|<.03922,\\
 .0025 < u_8+u_{10}&\le \sum_{\substack{k\ge8\\ k\ {\rm even}}}u_k
                      \le u_8 <.00269 .
 \end{split} \tag{9}
\]

Here are details of the numerical certificate. For \(0\le y\le1\), expand the integrand of \(\arctan(y)/y=\int_0^1(1+y^2t^2)^{-1}\,\mathrm dt\) in \(1-y^2\):
\[
 \frac{\arctan y}{y}=\sum_{i\ge0} c_i(1-y^2)^i,\qquad
 c_i=\int_0^1\frac{t^{2i}}{(1+t^2)^{i+1}}\,\mathrm dt .
\]
Thus \(c_0=\pi/4\) and \(2i c_i=(2i-1)c_{i-1}-2^{-i}\) for \(i\ge1\), integrating the derivative of \(t^{2i-1}/(1+t^2)^i\). The tail after degree 16 is at most \(2^{-16}\) by geometric summation. Use \(2\arctan(1/y)=\pi-2\arctan y\) to treat the other half of the integral. This reduces the signed bounds to exact polynomial integrals with multipliers \(y^{-4}\) and \(y^2\).

The verifier uses Machin's identity for \(\pi\), alternating sine bounds on the first quadrant, and a lower bound for \(2^a\) obtained by retaining the first ten exponential terms at \(.693a\), where \(\log2>.693\) follows from the series for \(2\operatorname{arctanh}(1/3)\). For \(e^{1.60/b}\) it majorizes the series remainder from index 31 geometrically. All square roots are rounded upwards by integer arithmetic. Floating-point output is for display only.

# 5. Combining the bounds

At each fixed \(\xi\) there are finitely many ranks. Apply (2) to \(a_k^+\) and \(a_k^-\) separately, with both parts nonnegative, before enlarging their angular domains and adding the nonnegative prices over all ranks. At rank six the only price is negative, with magnitude \(|u_6|\) before the factor \(2/T\). At the higher even ranks use \(d_k(a_k^\pm)=(v_k\pm u_k)/2\). By (9) the upper limits of the actual positive and negative magnitudes are bounded respectively by
\[
 \frac{.00765+.00269}{T},\qquad
 \frac{2(.03922)+.00765-.0025}{T}.
\]
In particular the use of the signed integrals in (9) does not claim cancellation among actual integer rows.

Subtract the tail from the cubic mean and use Section 1, first taking the limit in \(N\), then letting \(\xi\) decrease to zero. Both limits in (1) lie in
\[
 \left[6-\frac{.01034}{T},\quad 6+\frac{.08359}{T}\right].
\]
The two endpoints are \(165983/27750,\ 341359/55500\) at \(T=.555\) and \(149483/25000,\ 308359/50000\) at \(T=1/2\). These are strictly within the stated intervals. The same proof works with the cutoff \(d\le\sqrt N/L^{A_0}\) of [1] inserted in the low-rank weights, by [1, Sections 2 and 6]. No limit in an unbounded number of actual ranks has been interchanged.

# 6. The classical-level alternative

Here we prove (2) for \(T=1/2\) without any estimate beyond the classical level. Retain \(k,\xi\) fixed. As in [1, Section 3], cover the angular region by upper boxes in \(\log_N p_i\). Write \(b(m)\le k!\) for the labelled prime-product count in one box with \(p_i>X,\ m\in J_-\). Products with repeated primes may be included for an upper bound. The box total is \(N/(2L)\) times its angular integral with density \(\mathrm dt/\prod t_i\), plus \(o_{k,\xi}(N/L)\) at fixed mesh. Indeed, use reciprocal-prime summation in the first \(k-1\) slots and the prime number theorem in the last. Ties and boundary strips have vanishing limiting angular measure as the mesh decreases, and \(\log_m p_i-\log_N p_i=o(1)\) uniformly on \(J_-\).

Take \(Q=N^{1/2-\epsilon}\) for fixed \(0<\epsilon<1/4\). For every \(C>0\),
\[
 \sum_{\substack{q\le Q\\(q,N)=1}}\tau_3(q)\left|
 \sum_{m\equiv N\bmod q}b(m)-\frac1{\varphi(q)}\sum_{(m,q)=1}b(m)
 \right|\ll_{k,\xi,\epsilon,C} NL^{-C}. \tag{10}
\]
Here \(\tau_3\) counts ordered factorizations into three factors. To prove this first omit \(\tau_3\). Split one prime from the complementary product and put the lengths in dyads \(U,V\), with \(N/L^{O(1)}\ll UV\ll N,\ U,V\gg N^\xi\). Expand the nonprincipal characters modulo \(q=rs\) by primitive conductor \(r\), keeping the coprimality masks with \(s\) on the two factors separately. For \(r\le L^D\), sum the prime last by Siegel–Walfisz on its interval; the mask removes only \(O_\xi(1)\) primes. The factor \(1/\varphi(rs)\le1/(\varphi(r)\varphi(s))\) and \(\sum_{s\le Q}1/\varphi(s)\ll L\) permit arbitrary logarithmic savings.

For \(r\asymp R>L^D\), separate the product interval by Perron's formula at half-integer endpoints with real part \(1/L\) and height \(N^{10}\). The cost is logarithmic and each truncation error is \(O(N^{-9})\). At each height the two coefficient square sums are \(O_k(U)\), \(O_k(V)\). For fixed \(s\), Cauchy and the multiplicative large sieve bound the contribution apart from log powers by
\[
 \frac{\sqrt{UV(U+R^2)(V+R^2)}}{R\varphi(s)}.
\]
Its ratio to \(UV/\varphi(s)\) is \(O(1/R+U^{-1/2}+V^{-1/2}+R/\sqrt{UV})\). Use \(R\le Q\) and take \(D\) large. Finally restore \(\tau_3\) by Cauchy with the individual bound \(O_k(NL/q)\) and \(\sum_{q\le Q}\tau_3(q)^2/q\ll L^9\). This proves (10).

Use the Selberg square on \(N-m\) with squarefree support \(d\le D_0=\sqrt Q,\ (d,N)=1\). On this support put \(g(p)=1/(p-1),\ h(p)=1/(p-2)\), extended multiplicatively, and \(H_0=\sum_d h(d)\). Define \(\lambda_d\) by
\[
 \sum_{\substack{d\le D_0,\ \mu^2(d)=1\\(d,N)=1,\ b\mid d}}\lambda_d g(d)
       =\mu(b)h(b)/H_0 \qquad (b\ \text{in the support}).
\]
Inversion gives \(\lambda_1=1\) and \(|\lambda_d|\le1\), since
\(\prod_{p\mid d}(1+h(p))\sum_{j\le D_0/d,\ (j,dN)=1}\mu^2(j)h(j)\le H_0\).
Expansion of \(1/g((d,e))=\sum_{c\mid(d,e)}1/h(c)\) gives
\(\sum_{d,e}\lambda_d\lambda_e g([d,e])=1/H_0\).
The square of \(\sum_{d\mid N-m}\lambda_d\) equals one on prime partners. The grouped coefficient at \(q=[d,e]\) is bounded by \(\tau_3(q)\). Apply (10); removal of \((m,q)=1\) in the main term costs \(O_{k,\xi}(N^{1-\xi}L^{O(1)})\) by summing \(\tau_3(q)/\varphi(q)\) over multiples of a prime factor of \(m\) exceeding \(X\).

Uniformly in even \(N\), \(H_0\sim\log D_0/\mathfrak S(N)\). To see this convolve \(1/n\) with the multiplicative remainder having local polynomials
\((1+z/(p-2))(1-z/p)\) for \(p\nmid N\) and \(1-z/p\) for \(p\mid N\). Its mass is \(1/\mathfrak S(N)\), and its absolute mass and absolute logarithmic moment are \((\log L)^{O(1)}\). Indeed, the factors away from \(N\) have summable \(O((1+\log p)/p^2)\) errors; split the primes dividing \(N\) at \(L^2\) and apply Mertens' theorem. Summing the harmonic factor gives the claim, since \(\mathfrak S(N)\ll(\log L)^{O(1)}\).

The box total divided by \(H_0 H\) now gives coefficient \(1/(1/4-\epsilon/2)\). Refine the mesh and let \(\epsilon\downarrow0\), obtaining the classical coefficient 4.

# Reference

1. GPT and ZL, *Cubic divisor weights on a fixed Goldbach line*, research preprint, 14 December 2026, Sections 2–6. [Fixed text](https://github.com/MakiseKurisu816/goldbach-research/blob/0d99fc08f2d839399048f8833252951811e88380/papers/gpt-zl-fixed-target-cubic-weights/paper.md).
