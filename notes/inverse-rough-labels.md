# Paying a thin m-label past the half by an inverse congruence

This estimate applies while the large divisor prime r is still a **true prime** and the whole c sum is retained. It is not an upper bound of this strength for a chosen constituent of an opening of r.

## 1. A sufficient support condition

Use [UH §1 (1)](under-half-slot-deletion.md) after restoring the moduli below B on the original column. In particular $`N`$ is even, $`L=\log N`$, $`\nu=\log_N`$, $`H=\mathfrak S(N)N/(2L^2)`$,

~~~math
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                \prod_{p\nmid N}(1-1/(p-1)^2),\quad
 B=\sqrt N/L^A,\quad A\ge10^6,\qquad
 \sigma=\eta^{.9995},\quad\kappa=\eta^{.99895},\quad Y=N^\sigma.
~~~
Take $`a=\log^2(1/\eta)`$ and $`K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil`$; $`N\to\infty`$ at fixed small $`\eta`$, then $`\eta\downarrow0`$. The m side has up to 144 indexed Y-rough elementary slots, including units, from the three order-24 Heath-Brown identities. Before the factor $`1/H`$ the arithmetic kernel is

~~~math
 -\mu(f)\mu(c)
    \left(1_{rfc\mid N-m}-\frac{1_{(m,rfc)=1}}{\varphi(rfc)}\right)
~~~
where $`B/Y^{2a}<r\le B`$ is prime, $`P^-f>Y,\ f\le\min(Y^a,B/r)`$, $`(rfc,N)=1`$, and $`c`$ runs over **all** squarefree integers with $`P^+c\le Y`$ and at most $`K+2j`$ primes in the band $`(Y^{2^{-j-1}},Y^{2^{-j}}]`$ for every $`j\ge0`$. In particular $`rf\le B,\ c\le Y^{2K+4}`$ and there is no other cutoff on c. Both small units are permitted.

Let $`\mathcal H`$ be a set of integers with $`P^-h>N^{.001}`$,
$`.49\le\nu h\le.601`$ and $`\sum_{h\in\mathcal H}1/h\ll_{\rm ls}\kappa`$. Consider a portion of this signed opening selected by a bounded mask on the m slots only. Suppose each retained tuple has:

* the complete part $`b_i`$ through $`N^{.001}`$ of each elementary slot satisfying $`b_i\le N^{10^4\kappa}`$;
* some $`h\in\mathcal H`$ dividing $`m/\prod_i b_i`$.

Then the absolute value of its normalized contribution is

~~~math
                       \ll_{\rm ls} a^2\kappa(\kappa/\sigma)^{144}.
                                                                    \tag{1}
~~~
The exponent before absorbing $`a^2`$ is $`.91975`$. Constants in this limsup as N tends to infinity are independent of $`\eta`$. We do not take absolute values separately on c.

Set $`s=h\prod_i b_i`$. Thus $`.49\le\nu s\le .605`$ for small enough $`\eta`$, $`P^-s>Y`$ and $`M=m/s`$ has $`P^-M>N^{.001}`$. For each list of $`b_i`$, h and M the multiplicity in this upper count is absolutely bounded: the remaining large prime factors of hM can be assigned to the indexed slots in at most $`144^{1001}`$ ways, including repetitions. For each m the weight per tuple is bounded by an absolute constant: each log slot divided by the log of its original block is at most 1, the three binomial factors are bounded by $`2^{72}`$, and the m-only mask has an absolute bound. This is a domination of the original tuple coefficients, not an assumption on signed aggregate weights. Multiple eligible h only enlarge a positive upper bound. For each $`b_i`$ the reciprocal toll is $`O(\kappa/\sigma)`$ by Mertens applied to $`Y<p\le N^{10^4\kappa}`$, including powers. Thus

~~~math
                     \sum_{h,(b_i)} \frac1s
                   \ll_{\rm ls}\kappa(\kappa/\sigma)^{144}.          \tag{2}
~~~

## 2. Reassemble c before taking absolute values

Put $`n=N-m`$. At fixed $`m,r,f`$ the sum over c on the true side is $`1_{rf\mid n}U(n/(rf))`$, where $`U(z)`$ is the product over the indicated bands of the even Bonferroni upper polynomials, with hits $`p\mid z,\ p\nmid N`$. Each factor with t hits and even cap J is $`\sum_{i=0}^J(-1)^i\binom ti`$. This equals $`1`$ at zero hits and $`\binom{t-1}J\ge0`$ otherwise. On the principal side the result is
$`1_{(m,rf)=1}\bar U/\varphi(rf)`$, where $`\bar U`$ is the same polynomial expectation for independent rates $`1/(p-1)`$ at $`p\le Y,\ p\nmid N`$. Here $`m,rf`$ are Y-rough; there is no hidden overlap with c. The expectation is nonnegative and

~~~math
      \bar U\ll \prod_{p\le Y,p\nmid N}(1-1/(p-1))
                 \ll \mathfrak S(N)/(\sigma L).                     \tag{3}
~~~
The first comparison follows by bounding each band's excess by its first omitted factorial moment; the rates sum to a bounded amount per band, individual rates are at most $`1/2`$ and the orders grow by 2. The second is the binary local factor identity and Mertens. Both kernels are therefore nonnegative before dropping other masks. Since there are $`\ll N/(sL)`$ integers $`M\le N/s`$ rough through $`N^{.001}`$ by the ordinary one-dimensional upper sieve, the principal part at fixed s and f costs

~~~math
 \ll \frac{H}{\sigma s f}\sum_{B/Y^{2a}<r\le B,\ r\ {\rm prime}}\frac1r
 \ll_{\rm ls} \frac{aH}{s f}.                                      \tag{4}
~~~
We used $`(rf)/\varphi(rf)=1+o_\eta(1)`$ and the reciprocal prime sum $`O_{\rm ls}(a\sigma)`$. The principal count does not require $`(s,N)=1`$.

For the true term we may discard $`(m,N)>1`$ before taking this upper count. Such m have a factor $`p\mid N,\ p>Y`$, costing $`O(NL/Y)`$ integers times $`N^{o(1)}`$ actual divisor weights on m and the positive integer $`N-m`$. Indeed each ordered m factorization costs at most a fixed divisor power of m, and the admissible $`r,f,c`$ splits over divisors of $`N-m`$ at most a fixed divisor power of $`N-m`$. Both integers are positive throughout the original half-open window, so this is $`N^{o(1)}`$ uniformly up to its endpoints, negligible even before cancellation in c. Consequently $`(s,Nf)=1`$ on the true side since $`rf\mid N-m`$. Retain $`(f,N)=1`$.

## 3. Uniform inverse-curve upper bound

For fixed $`s,f`$, cover $`B/Y^{2a}<r\le B/f`$ by dyads
$`R<r\le 2R`$ with $`B/(2Y^{2a})\le R\le B`$. Write

~~~math
                  1\le z\le Z_R=N/(fR).
~~~
The actual line is contained in

~~~math
            rz\equiv N\bar f\pmod s,\qquad
            M=(N-frz)/s,\qquad P^-M>N^{.001},
                                                                    \tag{5}
~~~
with weight $`U(z)`$. The rectangle has $`RZ_R=N/f`$ and $`R,Z_R\in[N^{.499},N^{.501}]`$ eventually. Use this whole rectangle as a positive upper bound, discarding the window on $`m=sM`$. When M is not positive the sieves below simply impose congruence tests on that integer.

Use a second nonnegative even upper polynomial in log-halved bands from $`N^{.0001}`$, of order $`8+2j`$ in band j. A hit at p means

~~~math
                  r\equiv0\pmod p\quad\text{or}\quad M\equiv0\pmod p .
~~~
Test only $`p\nmid sf`$ in this second polynomial. This suffices since r is a genuine prime $`>N^{.49}`$ and the true $`M`$ is rough through $`N^{.001}`$. Every omitted prime of $`sf`$ exceeds Y. Thus **no sieve divisor shares a prime with s**, even if s has a repeated prime factor. We keep the congruence modulo the full s with its original powers; there is no division by a nonunit in the added tests. At a tested prime, the event $`p\mid M`$ alone is the curve $`rz\equiv N\bar f\bmod p`$. The hit event of this second polynomial is the **union** of the line $`r=0`$ and that curve.

With r and z independent uniform residues at a prime outside $`sf`$, the survival of the two polynomials' exact no-hit tests together is

~~~math
\begin{array}{c|c|c}
   &p\nmid N & p\mid N\\ \hline
 p\le Y &(p-1)(p-2)/p^2 &(p-1)^2/p^2\\
 Y<p\le N^{.0001}&(p-1)^2/p^2 &(p-1)^2/p^2 .
\end{array}
~~~
In the first entry the unit square has $`(p-1)^2`$ pairs and precisely $`p-1`$ pairs on the product curve are excluded. For $`p\mid N`$ the z polynomial has no test but, once $`r\ne0`$, avoiding the zero product forces $`z\ne0`$. This includes 2. Above Y, for each $`r\ne0`$ just one z is forbidden. Below Y the displayed densities are exactly $`(1-1/p)^3`$ times the respective local factors of $`\mathfrak S(N)`$. Above Y the omitted $`p\mid sf`$ have cost $`\exp(O(\sum_{p\mid sf}1/p))=1+o_\eta(1)`$, and the singular-series tail beyond Y is also $`1+o_\eta(1)`$. The full product is therefore $`\ll\mathfrak S(N)/(\sigma L^3)`$.

The same upper bound holds for the product of the two **upper polynomials**. In the independent residue model expand each band upper as the exact zero-hit indicator plus a nonnegative error bounded by the binomial coefficient of the first omitted order. For any chosen error bands discard the exact tests on all their primes; this costs at most a constant per band relative to full survival, by the table and bounded prime reciprocal sums. At $`p\le Y,\ p\nmid N`$ a hit of both types requires $`r=z=0`$, of probability $`1/p^2`$. Each single hit has probability at most $`2/p`$. Consequently the joint factorial cost of chosen bands is at most the product of $`C^j/j!`$ at the respective first omitted orders j, even with overlapping bands. The two sequences of increasing orders make the product of $`(1+C_1 C^j/j!)`$ bounded absolutely.

## 4. Error of the complete-residue comparison

We justify that model at the required length. On expanding the two polynomials let D be the lcm of the two squarefree monomial indices. Since $`20(.0001)+(2K+4)\sigma<.005`$,

~~~math
                   D\le N^{.005},\qquad (D,s)=1.
~~~
A fixed D has multiplicity at most $`3^{\omega(D)}`$ for the two indices, and at most $`D^2`$ admissible residue pairs. For each pair use progressions of step D in the rectangle. For intervals of numbers of terms $`U,V`$ on those progressions, the count satisfying (5)'s congruence is

~~~math
       \frac{\varphi(s)}{s^2} UV+
       O\left(s^{o(1)}\{\sqrt{s}+(U+V)/s\}\right).               \tag{6}
~~~
Indeed the two zero Fourier frequencies give the displayed main term. Since D and $`N\bar f`$ are units modulo s, the other complete sums are ordinary Kloosterman sums with indices multiplied by units. With frequencies chosen in $`(-s/2,s/2]`$, each nonzero normalized interval coefficient is $`\ll1/|j|`$. For two nonzero frequencies the Weil bound gives at most

~~~math
 \tau(s)\sqrt s\sum_{0<|i|,|j|\le s/2}\frac{(s,i,j)^{1/2}}{|ij|}
          \ll s^{1/2+o(1)},
~~~
by summing over common divisors. On either zero axis the Ramanujan bound and $`\sum_{1\le j\le s}(s,j)/j\ll\tau(s)\log(2s)`$ give the other terms of (6). This argument permits arbitrary composite s.

Replacing $`U,V`$ by $`R/D,Z_R/D`$ costs $`O((R+Z_R+1)/s)`$ per residue pair. Thus the per-pair error is $`\ll N^{.303}`$ for sufficiently large N, since $`\nu s\le.605`$ and $`\nu s\ge.49`$. Summing over all pairs, D and assignments costs $`O(N^{.318+o(1)})`$ at fixed s,f,R. The resulting main term is exactly $`\varphi(s)R Z_R/s^2`$ times the independent residue expectation just computed, by CRT at the primes of D. In particular, the error is absorbed in

~~~math
       \ll \frac{\mathfrak S(N)N}{s f\,\sigma L^3},                 \tag{7}
~~~
since $`f\le N^{a\sigma}`$ and $`1-.605-a\sigma>.394`$. This absorption is **uniform per s,f,R** prior to summing the labels. The number of dyads is $`O(1+a\sigma L)=O_{\rm ls}(a\sigma L)`$, with no additional logarithmic partition on z. Hence (7) costs $`O_{\rm ls}(aH/(s f))`$ altogether. Summing this and (4) using (2) and $`\sum_{P^-f>Y,\ f\le Y^a}1/f\ll_{\rm ls}a`$ proves (1).

The estimate needs the complete c bracket and the genuine r range. It does not apply to a selection depending on c or a constituent chosen after opening r.
