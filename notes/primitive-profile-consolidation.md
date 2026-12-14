# Completing the nonempty integer labels at the second roughness cutoff

This is a bookkeeping corollary of the named estimates below, on their common fixed-target domain. In particular the spectral and switching estimates in those notes are inputs, not consequences of this corollary. The conclusion is not a positive lower bound.

## 1. The three actual measured columns

Let \(N\) be even, \(L=\log N,\ \nu=\log_N,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z\), with strict halves \(J_-,J_+\) split at \(N/2\). Use \(H=\mathfrak S(N)N/(2L^2)\), where
\[
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                    \prod_{p\nmid N}(1-1/(p-1)^2).
\]
Use sufficiently small fixed \(\eta>0\), with even \(N\to\infty\) first and \(\eta\downarrow0\) second. A subscript ls bounds the first limsup. Put
\[
 B=\sqrt N/L^A,\quad A\ge10^6\text{ fixed},\quad
 \sigma=\eta^{.9995},\quad\delta=\eta^{.999},\quad
 \rho=\eta^{.9988},\quad\kappa=\eta^{.9986},\qquad
 Y=N^\sigma,\quad Z=N^\rho,\quad D=B/N^\delta .
\]
Let \(P\) indicate primality, \(s(t)=\prod_{p\mid t,\,p\le Z}p\). For \(n=N-r\) write
\[
 C_s(G)=H^{-1}\sum_{r\in J}G(r)\,1_{s(n)=s}
                 \mu^2(n)1_{P^-n>Y}\sum_{d\mid n,\,d\le D}\mu(d).
\]
On the **original** three columns \(P1_{J_-},P1_{J_+},F_{\rm last}1_{J_-}\) of [HC](single-primitive-band.md) (*One primitive conductor band for both prime terms and the hard triples*) we have
\[
                   \boxed{\displaystyle
                \sum_{s>1}|C_s(G)|\ll_{\rm ls}\eta^{.043}.}           \tag{1}
\]
Here \(F_{\rm last}\) indicates the actual product of three distinct primes \(p_1<p_2<p_3\) satisfying
\[
 \nu p_1>.012,\qquad \nu p_3<.5-100\kappa,\qquad
      .5-\nu p_3+(49/32)\nu p_1>25/64-100\kappa .
\]
The absolute value is outside the signed right-hand divisor sum and the reflected integer sum **on each label**, not outside each summand. Label 1 is not covered.

### Exhaustion of the conductor support

By HC (3)–(4) the error of replacing \(C_s(G)\) by the primitive measurement is smaller in this norm than every fixed power of \(\eta\). Write \(R=\log^2(1/\eta),\ K=2\lceil R\rceil,\ \xi=(2K+4)\sigma\). The common support is squarefree \(k=ab\) prime to \(N\), with \(a\) the entire part composed of primes in \((Y,Z]\), \(a\le N^{\rho R}\), \(P^-b>Z,\ b\le D,\ k>B/N^\xi\). Keep this support and the signs of HC (3) throughout. We do **not** impose an extra pair exclusion on k. For any part of this support the norm meant below is the left side of MD (1) with that part in place of \(\mathcal M\).

* [MD](primitive-middle-divisor.md) (*A single middle divisor on the true primitive band*), (1) and §7, takes all conductors with a divisor of exponent in the closed interval \([\alpha,\beta]=[.1+20000\kappa,1/6-20000\kappa]\), and the two thin families there, at cost \(O_{\rm ls}(\eta^{.93})\). For the others let j count prime exponents \(>\beta\) and m those in \((.066,\alpha)\). MD (14)–(15) leaves exactly the following list of possibilities.
* [TI](primitive-two-intermediates.md) (*Two intermediate primes in the residual conductor*) takes \((j,m)=(1,2),(1,3)\) at cost \(O_{\rm ls}(\eta^{.99})\). [TL1](primitive-two-large-one-intermediate.md) (*Two large primes and one intermediate prime: four independent walls*) takes \((2,1)\) at \(O_{\rm ls}(\eta^{.93})\).
* [TC](primitive-two-large-centre.md) (*Two large primes without an intermediate prime, through exponent 0.2769*) and [TO](primitive-two-large-outer.md) (*The outside two-prime part of the true primitive band*) take \((2,0)\), respectively for the larger prime exponent \(\le .2769\) and \(>.2769\), at \(O_{\rm ls}(\eta^{.93})\).
* The remaining \((1,0),(1,1)\) are precisely the union \(k=p_* h,\ p_*\) prime, \(0\le\nu h<\alpha\). Indeed MD (14) bounds the full complement even in the one-intermediate case. Conversely \(p_*\) then has exponent \(>.399\); all divisors not using it are below the forbidden interval and all others above, and h has at most one prime above \(N^{.066}\).
  For \(\nu h\le10^5\kappa\) use *Full integer labels on the small-complement single giant*, (2) with \(C_0=10^5,\ \beta_h=1\), at \(O_{\rm ls}(\eta^{.99})\). For **strictly** \(10^5\kappa<\nu h<\alpha\) use [PGC](primitive-giant-outer-completion.md) (*Completing the one-giant primitive band above the small-cofactor cutoff*) (2) at \(O_{\rm ls}(\eta^{.043})\). Its two special inputs are [GW](primitive-giant-two-walls.md) (*Two independent walls against one genuine large conductor prime*) and [PGF](primitive-giant-fold.md) (*A single large prime on the primitive band: folding at the three free slots*). PGC §3 uses the original h interval and h cutoff, not a cutoff on any inserted artificial factor. In PGF §4 all the artificial prime factors can be examined for the distribution tests without moving them into the original forced a.

The triangle inequality over this **fixed finite** partition proves (1), without summing absolute values over conductors or interchanging the limits.

## 2. Return to the original product-minus-two-strips expression

Use the original [WP](two-sided-profile-erasure.md) (*Two-sided erasure by actual small products, with the exact left prime payment*) (3) and its original two-argument signed expression \(\mathcal J(m,n)\), \(m\in J_-,\ n=N-m\in J_+\). Retain **the same** \(B,D,\ \theta=\eta^{.9}\) or \(\eta^{.99}\), the same actual gap bins, two-divisor exclusion and terminal rules. In particular this is not a substitution of a new parameter in its strip definition. On \(P^-(mn)>Y\), use
\[
 M(t)=\mu^2(t)\sum_{d\mid t,\,d\le B}\mu(d),\quad
 V=M-P-S_B,\quad T_Y(m)=(-V(m))_+,\quad U(m)=V(m)+T_Y(m)
\]
with \(S_B\) indicating two distinct prime factors both above B, and
\[
 \mathcal J(m,n)=U(m)V(n)-\widehat C(m;n)V(n)-U(m)\widehat C(n;m).
\]
Here \(\widehat C\) is exactly WP §1, including the first-argument rough squarefree test. The letter \(T_Y\) is a nonnegative magnitude, not WP's signed negative part.

Put \(\kappa_0=.0430356660\ldots\) as in WP, and \(\lambda=2(.9987)-.9995(2-\kappa_0)=.0414141481\ldots\). On \(P^-(mn)>Y\), the two singly nonempty contributions for \(s>1\) are
\[
 L_s=\sum_{s(m)=s,\ s(n)=1}\big(\mathcal J(m,n)+T_Y(m)P(n)\big),
 \qquad R_s=\sum_{s(n)=s,\ s(m)=1}\mathcal J(m,n).
\]
HC (6), using SB, SP and HT there, compares these to the primitive measurements of \(-P1_{J_+}\) and \((2F_{\rm last}-P)1_{J_-}\), respectively. Consequently (1), HC (4) and \(\lambda<.043\) give
\[
                     \sum_{s>1}(|L_s|+|R_s|)
                              \ll_{\rm ls}H\eta^\lambda.              \tag{2}
\]
For both labels nonempty there is no payment; [JD](joint-double-profile-erasure.md) (*Joint erasure beyond the physical strip width, on both nonempty small parts*) (1)–(2) costs \(O_{\rm ls}(H\eta^\lambda)\), including the two strip terms. Each payment removed in (2) is counted once only: a right prime has label 1. The only other case is \(s(m)=s(n)=1\), i.e. \(P^-(mn)>Z\). Inserting this partition in WP (3), whose earlier error is larger, yields
\[
 \boxed{\displaystyle
 \frac{g(N)}2=\sum_{\substack{m+n=N,\ m\in J_-,\ n\in J_+\\P^-m>Z}}
                         T_Y(m)P(n)
       +\sum_{\substack{m+n=N,\ m\in J_-,\ n\in J_+\\P^-(mn)>Z}}
                      \mathcal J(m,n)
       +O_{\rm ls}(H\eta^{\kappa_0-.002}).}                          \tag{3}
\]
Here \(g(N)\) is the ordered prime-pair count with WP's negligible endpoint and midpoint convention. The surviving payment is nonnegative. Nothing here proves that it dominates the possible negative contribution of the remaining signed expression, even after passing to the iterated limit.
