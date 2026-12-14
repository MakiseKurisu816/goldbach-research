# A one-scale Dickman test, a real gap bound, and two separated cuts

**Scope.** This continues [RD, Two complete small parts in the original unpurified residual](raw-double-small.md). All measurements are at the same even integer N. We estimate a subset of the conductors in a true prime payment. A remaining signed sum is explicitly retained. In particular the selection in §4 is **not** a proof that a full prime payment is small.

## 1. Single scale, full prime, original B

Use RD §1, in particular \(L=\log N,\ J=[N/L^8,N-N/L^8]\), \(B=\sqrt N/L^A\) with fixed \(A\ge10^6\), \(\nu=\log_N\), \(H=\mathfrak S(N)N/(2L^2)\), \(P\) the prime indicator and
\(M_B(m)=\mu^2(m)\sum_{d\mid m,d\le B}\mu(d)\).
Let I be J or either strict half, and set \(n=N-m\). For a small fixed \(t>0\) write \(Y=N^t,\ R_Y=\mu^2 1_{P^->Y}\),
\[
 \begin{split}
 \Phi_I(t)&=\frac1H\sum_{m\in I}P(n)R_Y(m)
                         \sum_{d\mid m,\ d\le B}\mu(d),\\
 \partial_k(n)&=\prod_{p\mid k}
    \left(1_{p\mid m}-\frac{1_{p\nmid n}}{p-1}\right),\qquad
 \Theta_t(k)=\frac1H\sum_{m\in I}P(n)R_Y(m)\partial_k(n).
 \end{split}
\]
Take N to infinity first, through **all** even N. Here \(O_{\rm ls}(f)\) means that the limsup in N of the absolute value is \(O(f)\) with a constant independent of the sufficiently small parameters in the displayed ranges. Rapid in t means \(O_{{\rm ls},j}(t^j)\) for all fixed j. Let \(\varrho\) denote Dickman's function, zero on negative arguments and one through \([0,1]\). Put \(D_s(y)=\varrho(y/s)\), so \(D_s(0)=1\).

Use only squarefree \(k\le B,\ (k,N)=1,\ P^-k>Y\), including 1. Then
\[
      \Phi_I(t)=\sum_k \mu(k)D_t(\nu(B/k))\Theta_t(k)+o_t(1).       \tag{1}
\]
The \(o_t(1)\) is as N tends to infinity at fixed t. In particular it does not mean a uniform rate when t varies with N.

Here is a proof. The basic upper bound from [HC §2 (7)](single-primitive-band.md) is
\[
 |\Theta_t(k)|\ll_{\rm ls}\frac{\tau(k)}{tk}.                       \tag{2}
\]
The estimate is uniform in k, i.e. the same bound with an absolute enlarged constant holds for all sufficiently large N depending on t. Indeed at \(v\mid k\) count \(m=vj\) rough through Y and \(N-vj\) rough through \(N^{.001}\) by the two-root upper sieve. This costs \(O(H/(tv))\), including v equal to 1. The distinct roots through Y coalesce into one at primes of N. Above Y a root lost at a prime of v costs a product \(1+o_t(1)\). Then expand the absolute kernel over \(v\mid k\) with the other coefficient \(1/\varphi(k/v)\). The same proof works for any squarefree v prime to N, \(P^-v>N^z,\ v<N^{.52}\), with roughness \(N^z\) on its own quotient, at cost \(O(H/(zv))\), for fixed sufficiently small z. The sieve and rounding constants can be the same as in HC (7).

Discard the at most \(\omega(N)\) rows on which \(n\) is a prime divisor of N, at negligible cost with divisor powers. Expand
\(1_{d\mid m}=\sum_{k\mid d}\partial_k(n)/\varphi(d/k)\)
for squarefree \(d\le B\) prime to N, since the prime \(n\ge N/L^8>B\). Restoring any omitted rows in the bounded expressions is harmless. For example the sum of the absolute kernels times the complementary reciprocal totients is bounded at fixed t by a fixed divisor power times a power of L. The inner coefficient of \(\mu(k)\Theta_t(k)\) is
\[
 \sum_{\substack{v\le B/k,\ P^-v>Y\\(v,kN)=1}}\frac{\mu(v)}{\varphi(v)}
                       =D_t(\nu(B/k))+o_t(1).
\]
To see uniformity, dropping the coprimalities and replacing \(1/\varphi(v)\) by \(1/v\) costs \(o_t(1)\) by the reciprocal tail at Y and \(\sum_{p\mid kN,p>Y}1/p\ll L/Y\). In log exponents the cumulative of the convolution exponential of \(-1_{x>t}\,dx/x\) is precisely \(D_t\), by HC §5. The reciprocal prime theorem gives uniform convergence on bounded intervals: there are finitely many ranks there for fixed t; the positive-rank integrated limits are continuous and the atom at 0 is included on both sides. Finally \(\sum_k\tau(k)/k\ll_{\rm ls}t^{-2}\) by the prime product. This proves (1).

## 2. An exact unsplitting on conductors with a gap

For an explicit uniform range let
\[
             t\le u\le t^{1/2},\qquad
             t^{1/4}\le z\le .0001,\qquad Z=N^u.
\]
Write \(\mathcal E(t,u,z)\) for the k of (1) with **no** prime divisor in \((Z,N^z]\). Equivalently \(k=a b\), where all prime factors of a are in \((Y,Z]\) and \(P^-b>N^z\). Denote by \(S_I(t,u,z)\) the part of the right side of (1) on this set, without its error. We prove
\[
 \boxed{\displaystyle
 |S_I(t,u,z)|\ll_{\rm ls}
      z^{-2}\left(1+
     \frac{(u/t)^{f}}{(1+\log(u/t))^{3/2}}\right),\quad
 f=\frac{1+\log\log2}{\log2}=.91392866794\ldots\ .}                   \tag{3}
\]
On the subfamily \(b>N^{.49}\) **prime**, the factor \(z^{-2}\) is unnecessary. This latter estimate does not require a zero-density assumption or progressions above the half level. It gives a uniform \(O_C(1)\) for \(u=Ct\), with the full original Dickman weight, not a newly shifted cutoff.

First remove \(b<N^{.4}\) with rapid cost by (2). If \(\nu a<.05\), then \(D_t(\nu(B/k))\) is rapid uniformly since \(\nu(B/k)>.04\) eventually. On \(\nu a\ge .05\) take \(e^{-.05/u}a^{1/(uL)}\) for the indicator. The upper estimate (2) and the two Euler products cost
\[
               \ll t^{-1}z^{-2}(u/t)^{2e}\exp(-.05/u)
\]
in the limsup, rapid since \(u\le\sqrt t\). Here \(e=\exp(1)\).

For a row m put \(s=s(m)=\prod_{Y<p\le Z,\ p\mid m}p\). Define the real signed test
\[
      K_s(x)=\sum_{d\mid s}\mu(d)D_u(x-\nu d) .
\]
The actual sum on the remaining b is
\[
 \frac1H\sum_{m\in I}P(n)R_Y(m)
     \sum_{\substack{N^{.4}\le b\le B,\ (b,N)=1\\P^-b>N^z}}
                 \mu(b)\partial_b(n)K_{s(m)}(\nu(B/b))+o_t(1).     \tag{4}
\]
The error here is at fixed \(t,u,z\), and the formula is also valid with any further selection on b, **not** on a. In particular the prime subfamily uses \(b>N^{.49}\). To prove it, first take \((m,N)=1\) as before. Expand
\[
 \mu(a)\partial_a(n)
       =\sum_{d\mid a,\ d\mid m}\frac{\mu(d)}{\varphi(a/d)}
            \quad(\mu^2(a)=1).
\]
For each \(d\mid s\) the reciprocal sum in \(j=a/d\) now has nonnegative coefficients. Uniformly for \(-1\le y\le1\),
\[
 \sum_{\substack{\mu^2(j)=1,\ (j,dN)=1\\
                        p\mid j\Rightarrow Y<p\le Z}}
    \frac{D_t(y-\nu j)}{\varphi(j)}
                   =D_u(y)+o_t(1).                                \tag{5}
\]
Indeed the reciprocal measure of j converges on bounded positive intervals to the convolution exponential of \(1_{t<x\le u}\,dx/x\). It acts on \(D_t\), whose defining measure was given in §1. Convolution adds the exponents, canceling **exactly** that interval. For rigor, on \([0,1]\) all positive-rank terms are finite in number at fixed t. They have continuous cumulative limits, and the two unit atoms and all negative arguments match exactly. The weight \(D_t\) has total variation at most 2, so cumulative convergence suffices. The exclusions at \(dN\) and the totients have the same uniform error as in §1. Equation (5) at \(y=\nu(B/b)-\nu d\) proves (4), including the boundary \(ab=B\); no assumption of independent hits in a true integer row has been made.

For summing these fixed-parameter errors one may use, at every row on the prime test,
\[
        \sum_b |\mu(b)\partial_b(n)|
          \le 2^{\#\{p>Y:p\mid m\}}\prod_{N^z<p\le N}(1+1/(p-1))
          \ll z^{-1} d_Y(m),
\]
where \(d_Y(m)=2^{\#\{p>Y:p\mid m\}}\). At fixed t, \(d_Y(m)\le 2^{1/t}\), and (2) at \(k=1\) bounds the total test mass. This crude constant is used only against \(o_t(1)\).

## 3. Paying the actual rough quotients and the integrated step

In (4) the total absolute cost with \(s>N^{.001}\) is rapid. In fact \(|K_s|\le\tau(s)\le d_Y(m)\); thus it suffices to pay \(z^{-1}d_Y(m)^2\) on these rows. Use RD (5) with exponent 2, obtaining a squarefree divisor \(l\le N^{.1}\) with primes above Y and weight \(O(2^{20\omega(l)})\) inside the upper sum. By first crossing there is also a divisor \(j\) of s with
\(.001<\nu j\le .001+u\). The total at \([j,l]\mid m\) is bounded by the sieve of §1 by \(O(H/(t[j,l]))\), after excluding the same common prime rows. Take \(e^{-.001/u}j^{1/(uL)}\) as above. Even the terms sharing primes in j and l have local cost \(1+O(1/p)\), with an absolute implied constant. Hence the normalized tail costs \(O_{\rm ls}(z^{-1}t^{-C}\exp(-.001/u))\) for an absolute C, rapid.

For \(s\le N^{.001}\), at \(v\mid b\) we have \((v,s)=1\). On our actual support \(s=s(m)\) and \(v\mid m\) imply \(P^-(m/(sv))>Z\), since m is Y-rough and squarefree. The true prime test has \(n>N^{.001}\). The two-root sieve in §1 applied to \(m=svj\), with **z there replaced by u**, bounds the count by
\[
                            \ll H/(u s v).
\]
To spell out the local factors, for \(p\le Z\) not dividing \(sN\) the two roots on j are distinct; for \(p\mid N\) the roots coincide, and for \(p\mid s\) only the zero root on j is needed since \((s,N)=1\). Losses at primes of s are \(1+o_t(1)\) because \(P^-s>Y\). For \(Z<p\le N^{.001}\) the prime test on n alone gives one root unless \(p\mid v\), with loss \(1+o_t(1)\) in the product. The length scale \(N/(sv)\ge N^{.499}\) gives uniform room for the rounding. This argument does not assume that \(P^-s>Z\). Summing the absolute expanded kernel in v now costs at most \(O(\tau(b)/b)\), since \(b/\varphi(b)=1+o_t(1)\).

It remains to bound
\[
    \frac1u\sum_{s\le N^{.001}}\frac1s
          \sum_{b\ge N^{.4}} \frac{\tau(b)\mu^2(b)}b
                          |K_s(\nu(B/b))|,                         \tag{6}
\]
on the respective prime ranges, with \(b\le B\). The upper bound can drop coprimality to N. In the b sum insert
\(1\le(1/.4)\sum_{p\mid b}\nu p\) and write \(b=b'p\). At fixed parameters, uniformly in the shift y and each such s,
\[
 \sum_{N^z<p\le N}\frac{\nu p}{p}|K_s(y-\nu p)|
        \le\int_{\mathbb R}|K_s(x)|\,dx+o_t(1).
\]
This is partial summation with \(\sum_{p\le N^v}\nu p/p=v+O(1/L)\) for \(0\le v\le1\); the total variation is \(\le 2\tau(s)\), bounded at fixed t. Each \(b'\) has reciprocal cost at most \(2\tau(b')/b'\) after removing p. Summing these costs gives \(O_{\rm ls}(z^{-2})\) by the Euler product. When b is prime the only \(b'\) is 1, so this factor is absolute. The remaining error is negligible since \(\sum_s1/s\ll_{\rm ls}u/t\) on these profiles. A further b selection in (4) can be dropped in the nonnegative upper bound (6).

For \(s=1\) the integral is \(u\int_0^\infty\varrho\ll u\). For \(s>1\) use
\[
   F_s(x)=\sum_{d\mid s,\ \nu d\le x}\mu(d),\qquad
   K_s= F_s * dD_u,\qquad
   \int |K_s|\le 2\int |F_s|.
\]
Here \(dD_u\) is the signed Stieltjes measure, with its unit mass at zero and total variation 2. The step \(F_s\) is compactly supported since \(s>1\). The [peak estimate, §2 (2)](peak-rank.md), with lower exponent t, upper exponent u, and rank multiplier 1, gives
\[
 \limsup_N\sum_{s>1}\frac1s\int_{\mathbb R}|F_s(x)|\,dx
               \ll u\frac{(u/t)^f}{(1+\log(u/t))^{3/2}} .
\]
Its exponential tilt is at least one. These bounds in (6), together with the previous tails, prove (3). The cancellation in (4) was used **before** taking absolute values over the actual b and s. In particular (3) is not a bound of the same order for the sum of absolute values over k.

## 4. Two separated cuts and exactly what is still unpaid

For \(L_t=\log(1/t)\), take
\[
                 u(t)=t L_t^{1.04},\qquad z(t)=L_t^{-.02}.
\]
These are in §2's range for all sufficiently small t; no effective starting point is claimed. Define
\[
 \begin{split}
 S_I(t)&=S_I(t,u(t),z(t)),\\
 T_I(t)&=\sum_{\substack{k\text{ as in (1)}\\
         \exists p\mid k:\ N^{\,t L_t^{1.04}}< p\le N^{\,L_t^{-.02}}}}
           \mu(k)D_t(\nu(B/k))\Theta_t(k).
 \end{split}                                                        \tag{7}
\]
The condition on k is Boolean: every such k is counted once. We have
\[
 \Phi_I(t)=S_I(t)+T_I(t)+o_t(1),\qquad
 |S_I(t)|\ll_{\rm ls} L_t^\theta,\quad
 \theta=1.04 f+.04=.9904858\ldots<.991 .                            \tag{8}
\]
The **full** \(\Phi_I(t)\) is not claimed to obey this upper bound.

Let M be a sufficiently large fixed integer, \(h=\lceil3\log M\rceil\), and consider
\[
             t_i=\exp(-M-i h),\qquad 0\le i\le\lfloor M/h\rfloor .
\]
For all sufficiently large even N depending on M, the real values \(S_I(t_i)\) lie in one interval of length \(O(M^\theta)\), by (8) on this finite grid. Sort these **values**, not the scales. Two differ by \(O(M^{\theta-1}\log M)\). Write their two distinct scales as \(t_-<t_+\). These need not be consecutive in i; in particular we have
\[
 t_+/t_-\ge M^3,\qquad e^{-2M}\le t_-<t_+\le e^{-M},\qquad
 \Phi_I(t_-)-\Phi_I(t_+)=T_I(t_-)-T_I(t_+)
                                 +O_{\rm ls}(M^{\theta-1}\log M).     \tag{9}
\]
Both choices are for the same N and the same I. The selection may depend on N. This result does not say that a prescribed pair, or any adjacent pair of i, works.

To see that this selection is compatible with RD rather than only with a one-arm estimate, take
\[
     F(m)=1_I(m) R(m) 1_{\{N^{t_-}<P^-m\le N^{t_+}\}},\qquad
                          R=M_B-P-S_B-C
\]
with **the original, unpurified** \(C=V1_{\mathcal T_2(a_*)}\) and \(c_2(a_*)=2\). The marker and \(P,S_B\) vanish on the selected band for large N, so
\(\langle F,P\rangle/H=\Phi_I(t_-)-\Phi_I(t_+)\) exactly. Apply RD (1)–(4) with lower exponent \(\sigma=t_-\), upper \(\rho=t_+\), and common auxiliary exponent \(\chi=e^{-M/2}\) in place of its particular powers. The individual estimates used here are uniform under this replacement:

* \(10\chi<10^{-5}\) and \(\rho<a_*\) eventually in M. The auxiliary exponent bounds, CRT savings and ordered support comparisons remain valid. The marker's \(p_0< N^\sigma\) holds in the first limit.
* For every pair, \(e^{-2M}\le\sigma<\rho\le e^{-M}\), so \(\sigma\ge\rho^2\), \(\chi/\rho\ge e^{M/2}\). Every absolute harmonic condition number and the bounds in RD (5)–(6) are at most \(\exp(O(M))\) before the sieve or crossing gain. Thus \(\exp(-c\chi/\rho)\) and \(\exp(-c\chi/\sigma)\) dominate them by arbitrary powers of \(e^{-M}\). The small signed \(J_Z\) integrals in RD §2, including its unit variants, have arbitrarily high powers of \(\rho\) or \(\sigma\) by the same Dickman bound.
* All fixed-parameter tree, purification, rounding and principal-numerator little-oh errors are taken **first** as N grows at fixed M. Their maximum over the finite set of possible pairs still tends to zero. This is also true of (1)'s error on the grid. No constant such as \(2^{1/\sigma}\) is applied to an error only small in M.

Consequently (9) gives an actual version of RD (4):
\[
 \boxed{\quad
 \frac{g(N)}H=2+\frac{\langle R-F,R-F\rangle}{H}
        -2\{T_I(t_-)-T_I(t_+)\}
            +O_{\rm ls}(M^{\theta-1}\log M).\quad}                  \tag{10}
\]
Here \(O_{\rm ls}\) takes the limsup over even N at fixed M and then bounds that function of M. We have only eliminated the **difference of the two estimated gap parts**. The two sums in (7) with a genuine intermediate prime, evaluated at the selected distinct scales, remain signed and unevaluated. So does the full residual product in (10). A conclusion that a whole band of real prime payments is small would require an independent estimate on their difference. No comparison with a near-full-level or saturation hypothesis, and no strict lower bound for (10), is implicit in this calculation.
