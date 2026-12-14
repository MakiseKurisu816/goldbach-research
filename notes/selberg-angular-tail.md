# A logarithmic angular-rank cutoff on the actual composite remainder

This is an unconditional absolute-tail estimate on the four **actual** terms of [the two-ended high-lcm remainder](selberg-joint-lcm.md) (JL). The absolute value is taken after summing the divisor coefficients at each integer pair, but before summing different pairs. No cancellation between rows is needed. The result does not determine the sign on the remaining angular domain.

## 1. Precise cutoff

Use an even target \(N\), \(L=\log N\), \(\nu d=(\log d)/L\), a fixed smooth symmetric nonnegative \(w\) supported on \([1/4,3/4]\), and
\[
 I=\int w>0,\qquad
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
              \prod_{p\nmid N}(1-1/(p-1)^2),\qquad B=\mathfrak S NI/L^2.
\]
All pairs below are ordered and satisfy \(m+n=N\). Put \(g=\sum w(m/N)1_{m,n\ {\rm prime}}\). Choose the cutoffs in JL as follows. Fix smooth \(\chi\) between zero and one, zero through 1 and one from 2. For \(0<h<.01\), take smooth switches \(u,v,z\) increasing from zero to one over
\[
 [1/2-h/4,1/2-h/8],\qquad [.514,.515],\qquad [1.009,1.010],
\]
respectively, constant on each exterior ray. Use fixed profiles rescaled onto these intervals, in particular \(\|u^{(j)}\|_\infty\ll_j h^{-j}\). With \(a=1-y-z'\) write
\[
 \begin{aligned}
 F_{2,h}(y,z')&=a^4\chi(a/h),&
 F_{3,h}(y,z')&=-(15(y-z')^2a^4+a^6)\chi(a/h),\\
 A_i(k)&=\sum_{[d,e]=k}\mu(d)\mu(e)F_{i,h}(\nu d,\nu e),&
 H_i(m)&=1_{(m,N)=1}\sum_{k\mid m} A_i(k)u(\nu k),\\
 T_i(m)&=c_i1_{\mu^2(m)=1,\ \omega(m)=i,\ P^-m>N^h}
              \prod_{p\mid m}(\log_m p)^2,\qquad &(c_2,c_3)&=(12,720),\\
 \Psi(x,y)&=u(x)u(y)\big(1-(1-v(x))(1-v(y))\big)z(x+y),\\
 \mathcal M(m,n)&=1_{(m,N)=1}\sum_{k\mid m,l\mid n}A_2(k)A_3(l)\Psi(\nu k,\nu l).
 \end{aligned}
\]
Here \([d,e]\) means least common multiple. Let
\[
 \mathcal K=H_2(m)T_3(n)+T_2(m)H_3(n)-T_2(m)T_3(n)-\mathcal M(m,n)
\]
and let \(\mathcal A\) be the sum of the absolute values of the four separate terms, not the absolute sum of their individual divisor summands.

Set
\[
 \begin{split}
 r_h&=\lceil23\log_2(1/h)\rceil,\\
 \mathcal E_h&=\{\mu^2(mn)=1,\ P^-(mn)>N^{h^{16}},\
             \omega(mn)\le r_h,\ \min(\omega(m),\omega(n))\ge2\}.
 \end{split}
\]
On the given support of w all nonzero terms already have two composite endpoints for sufficiently large N at fixed h. We prove
\[
 \boxed{\quad \sum_{(m,n)\notin\mathcal E_h} w(m/N)\mathcal A(m,n)
             \ll\big(h^3+o_h(1)\big) B. \quad}                         \tag{1}
\]
Consequently, by JL (3),
\[
 g=2B+\sum_{(m,n)\in\mathcal E_h}w(m/N)\mathcal K(m,n)
           +\big(O(h^2)+o_h(1)\big) B.                                \tag{2}
\]
First take \(N\to\infty\) through even targets at fixed h; only afterwards let \(h\downarrow0\). The constants in the powers of h are independent of h. No claim is made for a moving h in JL.

## 2. A marked two-root sieve

Write \(R=\omega(m)+\omega(n)\), \(J_t=\#\{p\mid mn:\nu p\le t\}\). In this section restrict to \((m,N)=1\), so the two prime lists are disjoint. For any fixed positive integer T, nonnegative integer J, \(A\ge1\) and \(0<t\le\delta/(J+1)\), \(\delta=1/200\), put
\[
 f_p=T\min(4,A\nu p),\qquad F(m)=\prod_{p\mid m}f_p .
\]
We claim, uniformly also for t depending on N,
\[
 \begin{split}
 \frac1B\sum_{(m,N)=1} w(m/N)F(m)F(n)\binom{J_t}J
        &\ll_{T,J,w} A^{8T+J}t^J,\\
 \frac1B\sum_{\substack{(m,N)=1\\ \mu^2(mn)=0}}w(m/N) F(m)F(n)
        &\ll_{T,w} A^{8T+1}/L .
 \end{split}                                                         \tag{3}
\]
Multiplicity of a prime in m makes no change in \(F(m)\).

Here are details including the effects of marking. Prescribe J distinct primes through \(N^t\) and a choice of arm for each; write b for their product. Require their indicated divisibilities. For the second estimate instead prescribe one \(p^2,\ p\le N^\delta\), on one arm and take \(b=p^2\). In both cases \(b\le N^{2\delta}\). Remove all primes of b from both lists before any stopping choices. Their weights, paid once, are \(\prod_{p\mid b}f_p\).

From the remaining distinct primes of m through \(N^\delta\) take an ascending prefix of product s, stopping at the first \(s\ge N^\delta\) or taking the whole list if this does not occur. In the first case \(s\le N^{2\delta}\) and there is a unique \(d=\delta 2^{-j-1}\), \(j\ge0\), with \(d<\nu P^+(s)\le2d\). In the second case \(s<N^\delta\), set \(d=\delta\). Unselected primes not in b exceed \(N^d\) and cost at most \((4T)^{1/d}\) in total. Use \(s',d'\) for the other arm.

The coprime divisibilities at \(b,s,s'\) put m in one class modulo \(D=bss'\le N^{6\delta}\). Off D, sieve out \(0\bmod p\) through \(N^d\) and \(N\bmod p\) through \(N^{d'}\). The resulting count is
\[
 \ll\frac{\mathfrak S N}{D\,dd'L^2}\prod_{p\mid D}(1+C/p).             \tag{4}
\]
In fact, with \(\rho_p<p\) forbidden classes at p (N even), apply the elementary Selberg square at level \(N^{1/10}\) as in the proof of (5) in *A same-cutoff two-arm estimate on the exact reflected line*. The selected divisor with independent selection probabilities \(\rho_p/p\) has expected logarithm at most \(2\delta L+O(1)\); the cutoff thus retains a constant part of the full Selberg denominator. Rounding costs at most \(N^{1/5+o(1)}\) per prescribed triple, absorbed in (4). The two-root density divided by the two separate one-root densities in the overlap is \((1-1/p)^{-1}\) for \(p\mid N\) and \(1-1/(p-1)^2\) otherwise. Missing primes of D cost at most the displayed local factors. This proves (4) by Mertens, also when \(dL\) or \(d'L\) is bounded. There is no assumption that an unselected distinct prime dividing m has exponent one.

On each crossing prefix use the majorization
\[
               1\le e^{-C_T\delta/d}\prod_{p\mid s}e^{C_T\nu p/d},
               \qquad C_T\delta>\log(4T)+1 .
\]
Use 1 on a noncrossing prefix. The extra cost inside the Euler product from the prime factors of s is \(O_T(1)\) in the logarithm since
\[
 \sum_{p\le N^{2d}}(e^{C_T\nu p/d}-1)/p
 \ll_T\sum_{p\le N^{2d}}\frac{\log p}{dLp}\ll_T1.
\]
This holds down to the smallest nonempty scale. The same applies to \(s'\), and the factors \(1+C/p\) give a bounded additional logarithmic cost. After this insertion drop the product constraints but keep disjointness. The Euler sum over the two prefixes is at most
\[
 \exp\left(2\sum_{p\le N}\frac{f_p}{p}+O_T(1)\right)\ll_T A^{8T}.
\]
For the last bound split at \(N^{1/A}\); below it use \(\sum_{p\le x}(\log p)/p\ll\log x\), above it the difference of the two Mertens sums, or the whole sum when \(A>L/\log 2\). The outside factors \(d^{-1}(4T)^{1/d}e^{-C_T\delta/d}\) on crossing scales are summable, and likewise on the other arm. The noncrossing price is a fixed constant.

It remains to sum \(\prod_{p\mid b}f_p(1+C/p)/b\). With J marks and both arm choices this costs \(O_{T,J}((At)^J)\) by the same logarithmic prime sum. With \(b=p^2\) it costs \(O_T(A/L)\) by convergence of \(\sum_p(\log p)/p^2\). Larger squared primes were not prescribed: there are \(O(N^{1-\delta})\) rows containing one, with \(F(m)F(n)\ll_{T,\epsilon}N^\epsilon\) for any \(\epsilon>0\). This proves (3).

## 3. Joint lcm cancellation on each row

On the above unit rows, for real frequencies \((\alpha,\beta,\gamma)\) Fourier inversion in the three coordinates \((\nu d,\nu e,\nu[d,e])\) gives the factor
\[
 \begin{split}
 \sum_{d,e\mid m}\mu(d)\mu(e)e^{i(\alpha\nu d+\beta\nu e+\gamma\nu[d,e])}
  &=\prod_{p\mid m} \big(1-e^{i(\alpha+\gamma)\nu p}
              -e^{i(\beta+\gamma)\nu p}+e^{i(\alpha+\beta+\gamma)\nu p}\big).
 \end{split}                                                         \tag{5}
\]
This is exact on arbitrary m, including nonsquarefree m. Each local factor is bounded by \(\min(4,A\nu p)\) for \(A=10(1+|\xi|)\) where \(\xi\) is the whole frequency vector. This follows by subtracting each exponential at zero. Also
\[
 |T_i(m)|\ll \prod_{p\mid m}\min(4,A\nu p)
\]
on the support of w, since \(\log_m p\le2\nu p\) for large N, \(\log_m p\le1\), and only ranks two and three enter.

Take a fixed smooth compact extension by multiplying the formulas defining the weights by fixed smooth bumps equal to one on the coordinate cube \([0,1]^d\). Use \(F_{i,h}(y,z')u(r)\) in dimension three for each mixed term and, importantly,
\[
 F_{2,h}(y,z')F_{3,h}(\tilde y,\tilde z')\Psi(r,\tilde r)
\]
in dimension six for the actual joint kernel. There is **no** replacement of \(\Psi\) by \(u\otimes u\). Call any of these extensions G. For every nonnegative integer M,
\[
 \int (1+|\xi|)^M|\widehat G(\xi)|\,d\xi\ll_M h^{-M-4}
\]
by Cauchy–Schwarz with \((1+|\xi|)^{-4}\) and Plancherel for derivatives through \(M+4\). All derivative constants refer to the fixed profiles. Using (5) on each arm, then taking absolute values **after** the divisor sums, and applying (3), proves
\[
 \begin{aligned}
 B^{-1}\sum_{(m,N)=1} w(m/N)T^R\mathcal A(m,n)\binom{J_t}J
        &\ll_{T,J,w} h^{-8T-J-4}t^J,\\
 B^{-1}\sum_{\substack{(m,N)=1\\\mu^2(mn)=0}}w(m/N)T^R\mathcal A(m,n)
        &\ll_{T,w} h^{-8T-5}/L .
 \end{aligned}                                                       \tag{6}
\]
The pure \(T_2T_3\) term needs no Fourier inversion. In all these bounds T is an integer moment parameter, not the column \(T_i\).

For a nonunit row only \(T_2(m)T_3(n)\) can survive. It requires a shared prime dividing N and exceeding \(N^h\), hence contributes \(O(N^{1-h}L)=o_h(B)\) in total, with \(R=5\). On unit rows use (6) first with \(T=1,J=1,t=h^{16}\) and then with \(T=2,J=0\) and Markov at \(r_h\). The respective costs divided by B are
\[
     O(h^{-13}h^{16}),\qquad O(h^{-20}2^{-r_h}) ,
\]
both \(O(h^3)\). The squared-prime cost is \(O(h^{-13}/L)\). This proves (1).

In particular, for fixed h the total absolute price of rows having at least J distinct primes through \(\exp(\sqrt L)\) on the union of the two arms is \(O_{h,J}(L^{-J/2})B\) for fixed \(J\ge1\); nonunit rows with a nonzero term have no such prime for large N. Requiring these small primes as a source of collisions therefore cannot by itself supply a fixed main mass on this remainder. This says nothing about unrestricted bilinear estimates using such primes as auxiliary variables. The signed inequality still needed in (2) is a lower bound strictly above \(-2B\) by a fixed multiple of B in the two-limit regime.
