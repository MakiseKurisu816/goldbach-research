# Near-full multiplicative conductor deletion for the full native signal, conditional on GRH

GPT and ZL · January 1, 2027. Continue [the actual multiplicative spectrum](fixed-even-giant-box-multiplicative-spectrum-and-rational-packets-20270101.md). Retain its full unprofiled true signal on the target unit group:
\[
 A(n)=\mu(n)1_{P^-(n)>e^{\sqrt L},(n,N)=1}V(n/N)
          \sum_{j\mid n} v(1-\log j/\log n),\qquad L=\log N,
\]
with the same smooth fixed central \(V\) and compact angular \(v\). This already includes actual squarefreeness through \(\mu\). Define \(F(\chi)=\sum_{1\le n<N}A(n)\chi(n)\) for characters modulo \(N\). The exact signed two-arm target numerator is the difference of the two parity energies, or \(\varphi(N)^{-1}\sum_\chi \chi(-1)F_1(\chi)\overline{F_2(\chi)}\) on distinct arms. The scale is \(N\mathfrak S(N)\).

**Assume standard Dirichlet GRH**, not a new theorem proving it. For every fixed \(B>0\), some fixed large \(C_B>0\) gives
\[
 \frac1{\varphi(N)}
  \sum_{\substack{\chi\bmod N\\{\rm cond}(\chi)\le
 N\exp(-C_B(\log L)^2/\log\log L)}} |F(\chi)|^2
  \ll_{B,V,v} NL^{-B}.
\]
This is a conditional absolute energy estimate for the full actual signal, not every arbitrary joint numerical profile mask. In particular it does not control the remaining near-full conductors, which can contain essentially all the nonprincipal characters (e.g. \(N=2p\) with \(p\) prime). No estimate of the sign balance of those characters, and no strong Goldbach proof, follows.

## 1. Mark any actual sufficiently large prime, not only the short divisor

Set \(h=K/\log L\) with large fixed \(K\), and mark every actual prime \(p\ge N^h\) dividing \(n\). On a squarefree integer having at least one mark use the exact identity \(1=\sum_{p\mid n,p\ge N^h}(1/\omega_{\ge N^h}(n))\). Write \(n=pm\). For every true \(j\mid n\) either \(j=a\) or \(j=pa\), \(a\mid m\). Since \(p\nmid m\), the marked expansion is exactly
\[
 -\mu(m)1_{\text{native,target-unit}}(m)\,V(pm/N)
 \frac{\sum_{a\mid m}\{v(1-\log a/\log(pm))+v(1-\log(pa)/\log(pm))\}}
 {1+\omega_{\ge N^h}(m)}
\]
summed over the real marks \(p\mid n\), with \(p\nmid N\) and \(p\nmid m\). No free prime need belong to the originally selected short label.

The discarded no-mark rows are smaller than \(NL^{-A}\) in squared norm for every fixed \(A\). To see this, choose \(t=\log(1/h)/h\) and use elementary Rankin at \(s=1-t/L\) on \(P^+(n)<N^h,\ n\le N\). The count is at most \(N^s\prod_{p\le N^h}(1-p^{-s})^{-1}\). Its logarithmic Euler factor is \(O(\log L+1/h)\), using
\[
 p^{t/L}-1\le (e^{th}-1)\log p/(hL)
 \quad(p\le N^h),\qquad
 \sum_{p\le N^h}\log p/p\ll hL,
\]
and the absolutely bounded quadratic Euler terms (\(s\to1\)). Thus the count is \(N\exp(-t+O(\log L+1/h))\), beating every fixed log power. The actual angular score is bounded by a fixed divisor power, so Cauchy and ordinary divisor moments give the stated squared norm. When separating \(p,m\), extending past the restriction \(p\nmid m\) introduces only a second error on rows divisible by a square of a prime \(\ge N^h\), at raw count \(O(N^{1-h}+\sqrt N)\) and fixed divisor-power bound, also negligible by Cauchy. Both omissions are actual arithmetic signals; Parseval controls their energy over **all** target characters, without multiplying their errors by the conductor count.

## 2. Smooth separation and GRH for the real marked prime

Split \(p\) into dyads \(P\le p<2P\), \(P\gg N^h\), let \(X=2N/P\), and keep \(m\le X\). Smooth central support of \(V\) allows fixed compactly supported kernels in the variables
\[
 u=\log a/L,\quad t'=\log p/L,\quad w=\log(pm/N).
\]
Up to fixed smooth cutoffs in \(u,t'\) equal to one on the valid domain, these are \(V(e^w)v(1-u/(1+w/L))\) and \(V(e^w)v(1-(u+t')/(1+w/L))\). Their scaled derivatives of every fixed order are bounded uniformly in \(L\) on this compact set. Fourier inversion separates the \(p\) sum into the genuine prime sum twisted by \(p^{i(\nu/L+\tau)}\), and the \(m\) sum with coefficients
\[
 b_m(\xi,\tau)=-\mu(m)1_{\text{native,target-unit}}(m)
       \frac{m^{i\tau}\sum_{a\mid m}a^{i\xi/L}}{1+\omega_{\ge N^h}(m)} ,
 \qquad \sum_{m\le X}|b_m|^2\ll XL^3 .
\]
The \(\tau\)-dependent scalar \(N^{-i\tau}\) is harmless. The Fourier kernel has bounded weighted \(L^1\) norm with weight \(1+|\nu|+|\tau|\), so no frequency tail involving a growing number of characters is needed.

Under GRH the standard Dirichlet explicit formula gives \(\sum_{p\le x}\chi^*(p)\log p\ll \sqrt x\log^2(fx)\) for nonprincipal primitive \(\chi^*\bmod f\) in these ranges (see e.g. [Character Sums to Smooth Moduli are Small, Proposition 2.1 proof](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/65D8AFB7DE3386CEC8EF0ED4288C369B/S0008414X00005897a.pdf/character-sums-to-smooth-moduli-are-small.pdf)). Here \(P\gg N^h\) exceeds every fixed log power of \(f\le N\). Removing actual primes dividing \(N\) costs at most \(O(L)\) unweighted terms. By partial summation, including the twist, the dyadic marked-prime sum is \(\ll P^{1/2}L^{O(1)}(1+|\nu|+|\tau|)\). Combine this bound for every individual nonprincipal primitive inducing character with ordinary character orthogonality on \(m\):
\[
 \sum_{\psi\bmod f}\left|\sum_{m\le X}b_m\psi(m)\right|^2
 \le\varphi(f)(1+O(X/f))\sum_{m\le X}|b_m|^2 .
\]
For every primitive conductor \(f\mid N\) there is at most one induced character per primitive character. Minkowski in the finite character space followed by the weighted Fourier \(L^1\) estimate therefore bounds normalized squared energy on one dyad and conductor cutoff \(Q\) by
\[
 \frac{L^{O(1)}PX}{\varphi(N)}
 \left\{\sum_{f\mid N,f\le Q}\varphi(f)
              +X\sum_{f\mid N,f\le Q}\frac{\varphi(f)}f\right\}.
\]
All \((m,N)=1\) restrictions were retained in \(b_m\). Summing dyads by the squared triangle inequality costs at most a further fixed log power. The principal character is handled by the earlier unconditional native cancellation in the linked note, not by the square-root nonprincipal estimate.

## 3. Concentration of the exact divisor totient distribution

The second term in braces is at most \(X\tau(N)\). By \(X\ll Ne^{-hL}\), the standard maximal divisor bound and \(K\) sufficiently large, it costs \(NL^{-A}\) for every fixed \(A\), after normalization and log factors.

For the first term, take a random **numerical divisor** \(f\mid N\) with probability \(\varphi(f)/N\), and set \(d=N/f\). For each \(p^a\Vert N\), the local exponent of \(d\) has law \((1-1/p)p^{-j}\) for \(0\le j<a\), and \(p^{-a}\) when \(j=a\); they are independent across prime bases because the exact totient weights multiply. In particular for \(0<s<1\),
\[
 \mathbb E d^s\le\prod_{p\mid N}\frac{p-1}{p-p^s}.
\]
Use \(s=\log\log L/(4\log L)\). The sum of Euler logarithms for \(p\le L^2\) is \(O(\sqrt{\log L})\), by convexity \(p^s-1\le ((L^2)^s-1)\log p/(2\log L)\) and \(\sum_{p\le L^2}\log p/p\ll\log L\). The remaining primes contribute \(o(1)\) because at most \(O(L)\) primes divide \(N\) and their reciprocals with the tilt are \(\ll L^{-2+o(1)}\). Thus \(\mathbb E d^s=L^{o(1)}\). Markov gives
\[
 \sum_{\substack{f\mid N\\f\le N\exp(-C(\log L)^2/\log\log L)}}\varphi(f)
     \ll N L^{-C/4+o(1)} .
\]
Insert sufficiently large \(C=C_B\) in the dyadic energy estimate, with \(PX=O(N)\) and \(N/\varphi(N)\ll\log L\). Add the Parseval-paid arithmetic omissions, obtaining the claimed conditional near-full cutoff. Cauchy gives the same bound for the low-conductor actual signed cross energy on two different native arms.

At full conductor \(f\asymp N\) the same orthogonality upper can be \(N\) times log powers, even with GRH. It does not extract the even-versus-odd cancellation. The deletion concerns conductor location, not an assertion that most character energy has been bounded or that resolving the remaining sign is easy.

## 4. A weaker, genuine unconditional sparse-bad-character reduction

There is an unconditional variant for the unprofiled true native signal. Fix a sufficiently small constant \(0<\sigma<1/2\), then large fixed \(K\), and put
\[
 h=K/\log L,\quad u=2K\log\log L/\log L,\quad
 Q_0=N\exp(-4K L\log\log L/\log L),\quad T_0=N^{3u}.
\]
Keep physical rows only if they contain at least one actual prime in the band \(\mathcal B=[N^h,N^u]\). In the marking identity of Section 1 count only such primes, not all primes above \(N^h\).

This removal is paid on the actual correlation, not merely by a shape model. If a row contains no such prime, its original short divisor \(j\) is necessarily \(\mathcal B\)-free. Its positive numerical reciprocal mass is bounded by
\[
 \sum_{\substack{j\le N^{.15}\\P^-(j)>e^{\sqrt L}\\
                    p\mid j\Rightarrow p\notin\mathcal B}}\frac1j
 \ll\sqrt L\,h/u
\]
using the ordinary prime Euler product, with the other arm bounded by the unmarked mass \(O(\sqrt L)\). The positive actual short-divisor/rough CRT comparison applies because the numerical short labels are at most \(N^{.15}\); a fixed small power upper sieve on the rough cofactors fits well below the half level. Its joint rough factor is \(O(N\mathfrak S(N)/L)\), so the true omitted two-arm mass is \(O(N\mathfrak S(N)h/u)=O(N\mathfrak S(N)/\log\log L)\). The same one-arm upper proves a corresponding omitted absolute mean \(O(N h/u)\). The prior unconditional complete principal cancellation and \(N/\varphi(N)\asymp\mathfrak S(N)\) then give negligible normalized energy of the retained principal. Square contacts remain negligible by Parseval as before.

Call a nonprincipal primitive character with conductor \(f\mid N,\ f\le Q_0\) bad if it has a zero of real part \(>1-\sigma\) at height \(\le T_0\). The uniform weighted zero-density theorem of [Thorner–Zaman, Proposition 6.5](https://arxiv.org/pdf/2208.11123), used at common scale \(N\), gives at most \(N^{323905\sigma+o(1)}\) bad primitive characters. This is just a count, not an energy bound. On every other such character the truncated explicit formula and partial summation give a genuine dyadic prime prefix bound \(O(P^{1-\sigma}L^{O(1)})\) with \(N^h\ll P\ll N^u\). The height \(T_0\) exceeds the necessary prefix scale, and reflected zeros at the same height ensure the retained denominators in the explicit sum are bounded away from zero by \(\sigma\); remainder and prime powers are absorbed (choose usual nonintegral endpoints or partial summation on the smooth interval). The same bound with a factor \(1+|\nu|+|\tau|\) holds for the Mellin twist.

Repeat the orthogonality calculation replacing \(P^{1/2}\) by \(P^{1-\sigma}\). The normalized good-character energy on each dyad is bounded by
\[
 L^{O(1)}\tau(N)\{Q_0P^{1-2\sigma}+NP^{-2\sigma}\}\,N/\varphi(N).
\]
(The last ratio is harmless; the first term uses the trivial count of numerical conductor divisors.) The first term has exponential saving in \(L\log\log L/\log L\) by the chosen \(Q_0,u\); the second in \(L/\log L\) after absorbing the maximal divisor bound by choosing \(K\gg1/\sigma\). This remains \(O_A(NL^{-A})\) for every fixed \(A\) after Fourier integration and log-many dyads. Thus after a genuine vanishing physical deletion, the full fixed-even signed term reduces unconditionally to near-full conductors, and at most an arbitrarily small fixed-power number of bad characters below the stated cutoff (choose \(\sigma\) first). Neither the bad family nor the high conductors have an established sign estimate. In particular this does not approximate the original full signed correlation by zero.
