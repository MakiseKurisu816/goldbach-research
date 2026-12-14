# A linear-sieve lower estimate for the full rough–small Selberg cross

This concerns an ordered pair of actual positive integers summing to each sufficiently large even $`N`$. It **does not** use a lower bound obtained by rewriting the Goldbach count. Its two inputs beyond the classical prime number theorem and large sieve are:

* the Iwaniec upper linear sieve in [Lichtman, Definition 2.1, Remark 2.9 and Theorem 2.10](https://arxiv.org/pdf/2109.02851#page=8), with the ordinary (not modified) function $`F`$;
* the convolution estimate in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), with its own Definition 2.1 and with $`\vartheta=7/32`$. In particular the residue is **allowed to vary with $`N`$**.

The estimate replaces the previous smaller rough–small bulk estimate, not adds to it.

## 1. Statement

Let $`w\ge0`$ be smooth, supported on a compact subinterval of $`(.26,.74)`$, $`w(x)=w(1-x)`$, $`I=\int w>0`$. Put $`L=\log N,\ l=\log L,\ \nu r=(\log r)/L`$,

~~~math
 D=N^{1/4}\exp(-L/\sqrt l),\quad
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
       \prod_{p\nmid N}(1-1/(p-1)^2),\quad B=\mathfrak S NI/L^2,
 \quad [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n).
~~~
All prime products indexed by $`p`$ are over primes. A star on an integer restricts it to be squarefree and coprime to $`N`$. Define $`g_p=1/(p-1),\ h_p=1/(p-2)`$ for $`p\nmid N`$, extended multiplicatively on starred integers. Write

~~~math
 G=\sum_{d\le D}^{*}h_d,\qquad
 \lambda_d=\frac{\mu(d)h_d}{g_dG}\sum_{\substack{t\le D/d\\(t,d)=1}}^{*}h_t
 \quad(d\le D\text{ starred}),\qquad A(m)=\sum_{d\mid m}\lambda_d ,
~~~
with all other coefficients zero. Put

~~~math
 W=1_{(\cdot,N)=1}A^2,\quad P_0=1_{(\cdot,N)=1}1_{\rm prime},
 \qquad J=W-P_0,\quad J_s=J1_{P^-\le D},\quad J_r=J-J_s.
~~~
On the interval used here, $`J_s\ge0`$ is supported on composites with a prime factor at most D, and $`J_r`$ is exactly the indicator of coprime-to-N composites with no such factor. For $`1/4\le u\le1/2`$ let

~~~math
 \Theta(u)=\min\left(1-u,\frac{2-\vartheta+3u}{5}\right),\qquad
 c(u)=4-\frac2{\Theta(u)}\ge0 .
~~~
Set $`\mathcal T=\{(u,v):u,v,t=1-u-v\ge1/4\}`$, where the inequality is required of all three coordinates. We prove

~~~math
 \boxed{\ \liminf_{N\to\infty,\ 2\mid N}\frac{2[J_r,J_s]}B
      \ \ge\ C_{rs}>.92514,\ }\tag{1}
~~~

~~~math
 C_{rs}=2\int_{1/4}^{1/2}\frac{c(u)\,du}{u(1-u)}
       +\frac13\int_{\mathcal T}
          \frac{\max(c(u),c(v),c(t))}{u v t}\,du\,dv.                 \tag{2}
~~~
The two orientations have disjoint support. The maximum in (2) allocates a row once, not once for each prime divisor. The comparison target from the composite Selberg reduction is $`[J,J]>8B`$ by a fixed margin. The independent part still requiring a lower estimate after (1) is $`[J_s,J_s]+[J_r,J_r]`$, with a sufficient threshold $`8-C_{rs}`$ by a fixed margin. Nothing here establishes that estimate.

## 2. A fixed short-prime interval and the ordinary moment

Fix a closed subinterval of $`(1/4,1/2)`$, or a half-open one with closure there. Divide into finitely many disjoint cells $`\mathcal I`$ of exponents. Order the cells by any fixed priority. Let $`E`$ be the union of cells of higher priority than the current one. For a given cell let $`Z(m)`$ indicate $`P^-m>D`$ with some prime divisor $`r`$ having $`\nu r\in\mathcal I`$ but none in E, and $`Z_0(m)=1_{(m,N)=1}Z(m)`$. These $`Z_0`$ are disjoint subcolumns of $`J_r`$. Put

~~~math
 b_v=\frac{1_{P^-v>D}1_{\omega_E(v)=0}}{1+\omega_{\mathcal I}(v)},\quad
 Z'(m)=\sum_{\substack{rv=m,\ r\ \mathrm{prime}\\ \nu r\in\mathcal I}} b_v,
 \quad X_\mathcal I=\sum_m w(m/N)Z'(m),                              \tag{3}
~~~
where $`\omega_S(v)`$ counts distinct prime divisors whose exponents $`\nu p`$ belong to S. On squarefree m the allocation is exact, $`Z'=Z`$, since k admissible labels receive $`1/k`$ each. On the interval $`Z'`$ is uniformly bounded. Squareful D-rough m and those sharing a prime divisor $`>D`$ with N cost $`N^{.75+o(1)}`$ even after a fixed divisor-power weight on either endpoint: use $`\sum_{p>D} N/p^2`$ and $`\sum_{p\mid N,\ p>D}N/p`$. This permits dropping the unit condition and using (3) in evaluations on the true line, **before** expanding the opposite form. On the support of $`Z_0`$ the opposite integer is a unit modulo N too; consequently

~~~math
 [Z_0,J_s]=[Z_0,W]-[Z_0,1_{P^->D}].                                  \tag{4}
~~~

The first term is

~~~math
 [Z_0,W]=X_\mathcal I/G+o(B),\qquad 1/G=(4+o(1))\mathfrak S/L.           \tag{5}
~~~
Here are details. Adjoining the divisors of d to the t-sum gives $`|\lambda_d|\le1`$; Möbius inversion gives $`\sum_{d:a\mid d}\lambda_d g_d=\mu(a)h_a/G`$ on the support. Thus $`a_k=\sum_{[d,e]=k}\lambda_d\lambda_e`$ satisfies $`|a_k|\le\tau_3(k)`$ and $`\sum_k a_k/\varphi(k)=1/G`$, by expanding $`1/g_{(d,e)}=\sum_{b\mid(d,e)}1/h_b`$. For $`G`$, factor its untruncated series as $`\zeta(1+s)H(s)`$, with local H-factor $`1-p^{-1-s}`$ at $`p\mid N`$, and $`(1+h_pp^{-s})(1-p^{-1-s})`$ otherwise. Then $`H(0)=1/\mathfrak S`$; the absolute $`1/l`$-moment of its coefficients is $`l^{O(1)}`$, by splitting the primes of N at L. The harmonic convolution gives $`G=(\log D)/\mathfrak S+O(l^{O(1)})`$.

For any modulus d coprime to N define

~~~math
 \Delta(d)=\sum_{r,v} b_v w(rv/N)
 \left(1_{rv\equiv N\bmod d}-\frac{1_{(rv,d)=1}}{\varphi(d)}\right) , \tag{6}
~~~
with r as in (3). For all moduli made of primes at most D the principal indicator equals one on this support. Trivially $`|\Delta(d)|\ll NL/d`$ for $`d\le N`$ by bounded product multiplicity. For $`d\le D^2`$ the sum of the absolute discrepancies saves arbitrary log powers. Indeed separate the two dyads $`r\sim R,\ v\sim V,\ RV\asymp N`$ by Mellin inversion of w, using phases $`r^{it},v^{it}`$; the tail $`|t|>L^2`$ costs arbitrary log savings by rapid decay and the same trivial estimate. Group nonprincipal characters by conductor f, $`d=hf`$, keeping coprimality to h on each sequence. For $`f\le L^A`$, Siegel–Walfisz and partial summation on the prime r suffice (at most $`\omega(h)`$ primes removed). For $`f\asymp T>L^A`$ Cauchy and the multiplicative large sieve at fixed h give

~~~math
 \ll\frac{\sqrt{RV}}{T\varphi(h)}
          \sqrt{(R+T^2)(V+T^2)}
 \ll\frac{N/T+N/\sqrt{\min(R,V)}+\sqrt N T}{\varphi(h)} .
~~~
Since $`T\ll D^2`$, summing all dyads and h and choosing A large suffices. Reinstate $`\tau_3`$ by Cauchy with the trivial estimate and $`\sum_{d\le N}\tau_3(d)^2/d\ll L^9`$. This proves (5). The calculation uses only that $`b_v`$ is a single bounded coefficient on the v variable; no distribution property of that coefficient was assumed.

## 3. The upper sieve on the opposite endpoint

For the fixed cell choose

~~~math
             \tfrac12<\theta<\inf_{u\in\overline{\mathcal I}}\Theta(u).
                                                                         \tag{7}
~~~
Such a choice always exists, since both endpoints of the original compact interval are interior. Put $`Y=N^\theta`$, $`z=\lfloor D\rfloor+1`$, and $`\mathcal P=\{p:p\nmid N\}`$. We claim

~~~math
 [Z_0,1_{P^->D}]\ \le\
        (2/\theta+o(1))\,\mathfrak S X_\mathcal I/L+o(B).             \tag{8}
~~~
Use the nonnegative mass $`w(m/N)Z'(m)`$ on $`n=N-m`$. Sieve n by $`p<z,\ p\in\mathcal P`$; this only enlarges the left side after the replacements at (3). Take $`g_p=1/(p-1)`$ on $`\mathcal P`$ and zero otherwise; $`2\notin\mathcal P`$. For $`2\le y\le z'`$ the dimension condition is

~~~math
 \prod_{y\le p<z',\ p\in\mathcal P}(1-g_p)^{-1}
 \le \frac{\log z'}{\log y}(1+O(1/\log y)),
~~~
uniformly, by bounding with all odd primes and using Mertens. Only this one-sided condition is required in the *ordinary* upper sieve by Remark 2.9 of the cited first source. The actual product

~~~math
 V(z)=\prod_{p<z,\ p\in\mathcal P}(1-g_p)
   =(1+o(1))\,\frac{e^{-\gamma}\mathfrak S}{\log z}
~~~
retains the primes of N in the singular series by Mertens; primes of N at least z have total reciprocal sum $`o(1)`$.

With a fixed arbitrarily small $`\epsilon_0>0`$, the upper bound of the cited Theorem 2.10 is

~~~math
 X_\mathcal I V(z)\{F(s)+O(\epsilon_0)\}
    +\sum_{d\mid\prod_{p<z,\,p\in\mathcal P}p}
                       \widetilde\lambda^+(d)\Delta(d),\qquad
 s=\log Y/\log z .
~~~
Here $`2<s<3`$ eventually, $`F(s)=2e^\gamma/s`$. The formula for the remainder uses $`1_{(rv,d)=1}=1`$ at the actual moduli. The weight is the sum of at most $`\exp(\epsilon_0^{-3})`$ well-factorable sequences of level Y. The following proof controls each such sequence uniformly, **not** a sum of absolute progression errors up to Y.

If the theorem is read for finite sets rather than nonnegative weights, divide the row weights by a fixed constant to be at most one and thin the integers n independently with those probabilities. By variance and Cauchy the expected sum of the absolute differences between divisibility counts and their weighted counterparts over $`d\le Y`$ is $`O(\sqrt{NY}+Y)`$; the error in the total times $`\sum_{d\le Y}1/\varphi(d)`$ is $`O(\sqrt N L)`$. The sifted total itself has expected absolute error $`O(\sqrt N)`$ by the same variance bound. Some realization obeys all three bounds up to a fixed factor by Markov's inequality. Each well-factorable sequence is 1-bounded by taking the first factor's support bound strictly between 1 and 2; even a divisor-power bound would suffice. The resulting difference in the theorem is $`o_{\epsilon_0}(B)`$, uniformly in the chosen weights. Rescale afterwards. This avoids requiring an auxiliary uniformity claim about which sequences the sieve selects.

### 3.1. The two factors and the squarefree restriction

Fix the dyads in §2 and a phase $`|t|\le L^2`$. A well-factorable sequence of level Y admits a convolution of two 1-bounded sequences for **every** split $`Y=Y_1Y_2`$, supported on $`q_i\le Y_i`$. The splitting may therefore be made afresh for each r dyad in the sum of errors. Write $`u=\log_N R`$, and choose

~~~math
 Y_1=N^{u-\delta},\qquad Y_2=N^{\theta-u+\delta}
~~~
for a small fixed $`\delta>0`$ chosen below. Restrict each factor to squarefree indices all of whose primes are below z and do not divide N. The final condition on the product is $`(q_1,q_2)=1`$, which is **not** automatic. Insert
$`\sum_{h\mid(q_1,q_2)}\mu(h)`$, first for $`h\le L^M`$ as separate restrictions on each variable. The remaining cost for this dyad and phase is bounded absolutely by

~~~math
 \ll NL\sum_{h>L^M}\frac1{h^2}
    \sum_{\substack{j_1\le Y_1/h\\ j_2\le Y_2/h}}\frac1{j_1j_2}
 \ll N L^{3-M}.
~~~
Indeed (6) with the smooth weight replaced by bounded phases on the dyads still has the trivial bound $`O(NL/(q_1q_2))`$; the product may now contain repeated primes. Take M large. This separation works whether or not the auxiliary sequences vanish away from squarefree products.

### 3.2. Uniform strict exponents

After dyadic subdivision $`q_i\sim Q_i`$ use the cited Proposition 5.2 with its short convolution length R, long length V, large parameter $`x=N`$, residue $`a=N`$, and $`Q_3=1/2`$ carrying only $`q_3=1`$. The two divisor tests for h have been absorbed into the two 1-bounded coefficients. The short sequence is prime r restricted to the cell times $`r^{it}`$. Its Siegel–Walfisz property with an auxiliary coprimality restriction follows by the prime theorem in progressions of log-power moduli and partial summation, losing at most $`O(1+|t|)`$; the removed prime factors are bounded by the divisor count of the auxiliary modulus. For larger moduli the trivial progression estimate suffices in that condition. All its primes exceed $`x^{1/(\log\log x)^3}`$ eventually. The long sequence is $`b_v v^{it}`$.

For $`w_i=\log_N Q_i`$, we have $`w_1\le u-\delta,\ w_2\le\theta-u+\delta`$. The two further exponents needing strict upper bounds are

~~~math
 2u+w_2+2w_3\le u+\theta+\delta,\qquad
 \vartheta+u+w_1+5w_2+2w_3
       \le\vartheta+5\theta-3u+4\delta.
~~~
They are strictly below 1 and 2 respectively for small enough fixed $`\delta`$, since any dyad meeting the cell has $`u`$ within $`O(1/L)`$ of its closure. The fourth test, with $`2\vartheta(u+w_3-w_2)`$ replacing $`\vartheta`$, is no larger for large N since $`u<1/2`$ is uniformly separated from $`1/2`$ and $`Q_2\ge1/2,\ Q_3=1/2`$. Thus a single fixed small $`\epsilon>0`$ fulfills the losses $`\epsilon,8\epsilon,15\epsilon,15\epsilon`$ of that proposition on every dyad, including the unit factors. For a finite grid take the smallest such margin over the cells. All h, dyads, and the Mellin integration are paid by the arbitrary log saving of the proposition, the Mellin tail by rapid decay as before. In particular the uniform residue range $`0<|a|<x^{1+\epsilon}`$ is essential; a fixed-residue theorem would not suffice.

The error sum is consequently $`o_{\epsilon_0}(B)`$ for each fixed grid. Taking first N large and then $`\epsilon_0\downarrow0`$ gives (8), since $`X_\mathcal I\ll N/L`$ by §4. This is an asymptotic upper bound; there is no assertion of uniformity in a grid whose size tends to infinity with N.

## 4. Priority, rank and limiting mass

In (3), $`v\asymp N/r`$ and $`D^3>N^{1-\inf\mathcal I}`$ for all sufficiently large N. Thus v is either prime or the product of two primes. Write $`H_\mathcal I(u,v,t)`$ for the indicator that at least one of $`u,v,t`$ belongs to the cell and none belongs to a higher-priority cell. Then

~~~math
 \frac{L X_\mathcal I}{NI}=
   \int_{\mathcal I}\frac{du}{u(1-u)}
   +\frac16\int_{\mathcal T}
         H_\mathcal I(u,v,t)\frac{du\,dv}{u v t}+o(1).              \tag{9}
~~~
Indeed the second prime of a semiprime with the designated factor has exponent $`>1/2`$ eventually and receives no label. In the three-prime case remove repetitions, order the factors arbitrarily and divide by six. For each ordered choice the indicator of the assigned cell is the same, because the weights (3) add to one on that cell. Apply the prime number theorem to the last prime at $`Ny/(r_1r_2)`$, integrating $`w(y)`$; its exponent is $`1-u-v+O(1/L)`$. The two other reciprocal prime measures converge to $`du/u,dv/v`$. The same proof with only one free reciprocal prime gives the first integral. All exponents stay bounded away from zero. Replacing the moving lower bound $`\nu D`$ by $`1/4`$ and ignoring the finitely many walls is justified by squeezing between fixed-width strips and then shrinking those strips: the limiting densities are bounded, Mertens handles the freely summed primes, and the last prime is counted on a bounded number of subintervals by the uniform prime number theorem. No row with four or more factors was required.

For each cell choose $`\theta`$ as in (7), and give higher priority to larger $`4-2/\theta`$, breaking ties once and for all. Summing (4), (5), (8), (9) uses disjoint $`Z_0`$ and produces the integrals in (2) with the step function $`4-2/\theta`$ on the selected cells, zero off their union, in place of c. The maximum follows from the actual priority rule. For any fixed inner compact interval, refine finite grids and let the choices in (7) approach the corresponding infima, **after** taking the liminf over N. Finally expand the inner interval to $`(1/4,1/2)`$. Bounded convergence now proves (1) with the constant (2). The symmetric doubling involves no intersection, since the opposite endpoint has a prime factor at most D.

## 5. A rational lower certificate and scope

Here is a check using only integer arithmetic. Divide $`[1/4,1/2]`$ into M equal intervals, of width $`1/H,\ H=4M`$. On an interval the smaller endpoint value of c is a lower bound: $`\Theta`$ increases and then decreases. The one-dimensional denominator $`u(1-u)`$ is largest at the right endpoint. On the plane $`u+v+t=1`$ the three interval indices $`i,j,k`$ sum to $`M-1`$ or $`M-2`$ up to null sets. Each such patch projects to area $`1/(2H^2)`$, and $`uvt`$ is at most the product of the three right endpoints. Permutations of the indices are counted with their true multiplicities.

~~~python
M = 4096
H = 4*M
K = 10**12
def value(a):
    b = min(160*(H-a), 57*H+96*a)
    return (4*b-320*H)*K//b

v = [min(value(M+i),value(M+i+1)) for i in range(M)]
S = sum(v[i]*H//((M+i+1)*(3*M-i-1)) for i in range(M))
T = 0
for i in range(M):
    for j in range(i,M):
        for d in (1,2):
            k = M-d-i-j
            if k < j:
                continue
            mult = 1 if i == k else 3 if i == j or j == k else 6
            T += (max(v[i],v[j],v[k])*H*mult //
                  (12*(M+i+1)*(M+j+1)*(M+k+1)))
assert (S,T) == (387638071482,74934536549)
assert 2*(S+T) > 92514*K//100000
~~~

The floors only decrease the lower sum. This gives $`C_{rs}\ge .925145216062`$.

This is a lower estimate for real rough–small pairs only. The previous marked interval estimate for that same cross cannot be added, nor can a row-encoding lower estimate that already includes this support. The disjoint small–small witness of [the independent mixed Selberg certificate in the omitted large-prime tail](composite-tail-gain.md) may still be used in its own block, with its own overlap correction. The unresolved total is not proved positive relative to the threshold 8 by this result.
