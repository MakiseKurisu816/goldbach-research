# An absolute two-sided occupation bound on lower-band failure

This is an unconditional upper-sieve estimate at each sufficiently large even N. It concerns only the lower-band failure defined below. It makes **no** assertion about the complement, or about the sign of the terms retained here.

## 1. The cutoffs, columns and bands

All prime products and band tests use actual integer prime divisors. Write $`P`$ for the prime indicator, $`P^-`$ for the least prime factor with $`P^-1=\infty`$, and use the moving cutoffs

~~~math
 L=\log N,\quad l=\log L,\quad \nu p=\log p/L,\quad
 \sigma=L^{-.8},\quad\eta=\sigma^{1/.9995},\quad
 \rho=\eta^{.9988},\quad Y=N^\sigma,\quad Z=N^\rho,\quad
 B=\sqrt N/L^A,\quad D=B/N^{\eta^{.999}}.
~~~
Here $`A\ge10^6`$ is fixed. Write

~~~math
        \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                 \prod_{p\nmid N}(1-1/(p-1)^2),\qquad
        H=\mathfrak S(N)N/(2L^2).
~~~
Fix either strict orientation $`m+n=N`$ in $`J=[N/L^8,N-N/L^8]`$, so $`m<N/2<n`$ or $`n<N/2<m`$. Use the **whole** small label and the signed squarefree prefix

~~~math
   s(m)=\prod_{p\mid m,\ p\le Z}p,\qquad
   W_s(m)=1_{s(m)=s}\mu^2(m)1_{P^-m>Y}\sum_{d\mid m,\ d\le D}\mu(d).
                                                                    \tag{1}
~~~
The two choices for the other column G are $`P`$ and $`T_h`$, where $`h=.012`$ and

~~~math
      T_h(n)=\left(P(n)+S_B(n)-
              \mu^2(n)1_{P^-n>N^h}\sum_{d\mid n,\ d\le B}\mu(d)\right)_+ .
~~~
Here $`S_B`$ is the indicator of a product of two distinct primes both above B and $`t_+=\max(t,0)`$. In either case $`|G(n)|\ll1_{P^-n>N^{.012}}`$: on this support there are at most 83 prime factors. All implied constants may depend on this fixed cap, A and the fixed integer $`k\ge1`$ below. A rapid error before normalization is $`O_C(NL^{-C})`$ for every fixed C.

Starting at $`t_0=\log Z`$, put $`t_i=2^i t_0`$ and

~~~math
 W=\exp(t_I),\quad I=\max\{i:t_i\le L^{.49}\},\qquad
 R=\exp(t_K),\quad K=\max\{i:t_i\le L^{.73}\}.
~~~
For an integer v let

~~~math
 E(v)=\{0\le i<I: \exists p\mid v,\ e^{t_i}<p\le e^{2t_i}\},\qquad
 B(v)=\{I\le i<K: \exists p\mid v,\ e^{t_i}<p\le e^{2t_i}\},
~~~
with p prime and $`p\nmid N`$; we write $`B(v)`$ for a set, not the scalar prefix B. Let $`{\cal A}(m)`$ be the event that $`E(m)`$ contains k indices with successive differences at least three. Write $`\overline{\cal A}`$ for its complement, called lower-band failure. On this event $`|E(m)|\le3(k-1)`$, by greedily choosing the first remaining index and discarding at most three successive indices at each step.

## 2. The paired occurrences and the absolute estimate

On squarefree m put $`f=\prod_{p\mid m,\ p\le W}p`$ and $`p=P^-m`$. For a nonempty s on the original support, $`Y<p\le Z`$, and there is the exact identity

~~~math
 W_s(m)=1_{s(m)=s}\mu^2(m)1_{P^-m>Y}
        \sum_{x\mid f/p}\mu(x)
          \sum_{\substack{j\mid m/f\\ D/(px)<j\le D/x}}\mu(j).        \tag{2}
~~~
This pairs each tested divisor with and without the least prime. In a term of (2) put $`v=m/(fj)`$, so both j and v have least prime above W. We retain only the occurrences with

~~~math
 \begin{gathered}
          (m,N)=1,\qquad \overline{\cal A}(m),\qquad
                   f\le\exp(L^{.49}l^2),\\
                  |B(j)|>.001\, l,\qquad |B(v)|>.001\, l .
 \end{gathered}                                                     \tag{3}
~~~
For clarity, in the following sum the notation $`\sum^{*}`$ means all occurrences of (2) with $`s(m)>1`$, $`P^-m>Y`$, squarefree m, and **lower-band failure already imposed**, in the fixed orientation, that fail at least one of the other conditions of (3). We prove

~~~math
      \boxed{\displaystyle\sum_{m+n=N}\sum_{x,j}^{*}
            |\mu(x)\mu(j)G(n)|\ll H L^{-.009}.}                     \tag{4}
~~~
This is the absolute value of each individual occurrence after the least-prime pairing. In particular the bound survives additional masks there. Both actual complementary factors j and v of $`m/f`$ in the retained terms must meet more than $`.001\log\log N`$ upper bands apiece.

## 3. The absolute price after the least-prime pairing

Nonunits among the true terms are rapid, since a prime of N above Y would divide m. The tail $`f>\exp(L^{.49}l^2)`$ likewise costs a rapid total: use Rankin with $`1/\log W`$, the reciprocal Euler bound $`\prod_{p\le W}(1+e/p)\ll L^{O(1)}`$, and then Cauchy with fixed divisor moments to pay the actual multiplicities in (2).

Fix a subset B of the upper bands of size $`b\le .001l`$. Bound the contribution on $`\overline{\cal A}`$ for which one specified side among j,v has upper hits contained in B. The other side may have arbitrary upper hits. In the following estimates omit the primes of N from the band conditions only, never from the original W-roughness. The reciprocal product for a side constrained only by W-roughness is $`O(1/t_I)`$; for the side with at most the bands B allowed above W the corresponding product is

~~~math
                  \ll 2^b/t_K .                                    \tag{5}
~~~
Indeed impose coprimality through R except on the indicated bands and the primes of N above W. The logarithmic cost per allowed band is $`\log2+o(1/l)`$ uniformly by Mertens, while $`\sum_{p\mid N,\ p>W}1/p\ll L/W`$. Denote the respective upper bounds by $`U_j,U_v`$, so $`U_jU_v\ll 2^b/(t_I t_K)`$ in either case.

For fixed f and $`x\mid f/p`$, the interval for j in (2) has logarithmic length exactly $`\log p`$ and lower endpoint above $`N^{.48}`$ eventually. Its sifted harmonic sum is

~~~math
                     \ll U_j\log p .                                \tag{6}
~~~
For example use even Bonferroni order $`2\lceil l^2\rceil`$ on the forbidden primes up to R. Their reciprocal sum is $`O(l)`$, and the lengths are $`N^{o(1)}`$. Summing reciprocals of multiples of each auxiliary divisor c on the interval gives $`(\log p)/c+O(N^{-.48})`$; the factorial tail is rapid relative even to $`1/t_K`$. This proves (6) without any assertion of an individual prime in a short interval.

At fixed f,j with $`(f j,N)=1`$, bound v by a two-condition upper sieve on $`1\le v\le N/(f j)`$. Impose its indicated forbidden primes and sieve $`N-fjv`$ through $`N^\xi`$, where $`\xi=10^{-6}`$. The latter is necessary for either G. One can omit primes of fj throughout at relative cost $`1+o(1)`$ in the survival product, since all are above Y. At a common prime of the two tests there are two roots, except at primes of N where they coincide; both tests include 2, a prime of N. The survival product is bounded by a constant times $`\mathfrak S(N)U_v/L`$, since

~~~math
        1-2/p\le (1-1/p)^2,\qquad
        \prod_{p\mid N}(1-1/p)^{-1}\ll \mathfrak S(N).
~~~
To obtain an interval bound, use even upper brackets of orders $`8+2i`$ on successive exponent-halved prime groups
$`N^{\xi/2^{i+1}}<p\le N^{\xi/2^i}`$.
Each group has bounded sum of rates and survival bounded below by an absolute positive constant. Its relative error is $`O(C^{9+2i}/(9+2i)!)`$, summable, so the product costs at most a constant. The nonnegative upper brackets multiply, auxiliary products are $`\le N^{24\xi}`$ since $`\sum_{i\ge0}(8+2i)/2^i=20`$, and each has at most $`2^{\omega(c)}`$ choices of roots. This gives

~~~math
             \ll \frac{\mathfrak S(N) N U_v}{fj\, L}
                         +O(N^{24\xi+o(1)}).                       \tag{7}
~~~
The rounding errors are negligible after summing $`f,x,j`$, of which there are $`N^{.5+o(1)}`$ possibilities, even after the band-set choices below.

It remains to sum the actual least-prime width. On failure of the lower event, all primes of f above Z are in at most $`3(k-1)`$ lower bands, since $`(f,N)=1`$. For a fixed choice of these bands the Euler factor for $`\tau(f/p)`$ on them costs $`O_k(1)`$. There are $`l^{O_k(1)}`$ choices. For the smaller primes Mertens gives

~~~math
 \begin{split}
   \sum_f \frac{\tau(f/p)\nu p}{f}
       &\ll_k l^{O_k(1)}\sum_{Y<p\le Z}
               \frac{\nu p}{p}\prod_{p<r\le Z}(1+2/r)\\
       &\ll_k l^{O_k(1)}\rho^2
                   \sum_{Y<p\le Z}\frac1{p\nu p}
        \ll_k l^{O_k(1)}\rho^2/\sigma .                            \tag{8}
 \end{split}
~~~
In the last step use dyad intervals for $`\nu p`$, whose reciprocal prime sums are bounded. In particular we have used the width of p, **not** the full width of f.

Using (6)–(8), the absolute price divided by H for one B is

~~~math
             \ll l^{O_k(1)}\,\frac{\rho^2}{\sigma}
                        \frac{L^2}{t_I t_K}\,2^b .
~~~
Here $`t_I>L^{.49}/2,\ t_K>L^{.73}/2`$, so the exponent of L before $`2^b`$ and the powers of l is

~~~math
             2+.8-1.6(.9988)/.9995-.49-.73
                                  <-.01887 .
~~~
The total number of upper bands is at most l eventually. Thus

~~~math
        \sum_{0\le b\le .001l}\binom{K-I}{b}2^b
                    \le L^{.001(1+\log 2000)+o(1)}
                    \le L^{.00861+o(1)} .
~~~
Either choice of the deficient side therefore costs $`O(H L^{-.009})`$ even with the fixed powers of l. This proves (4).

For comparison, using $`U_j,U_v\ll1/t_I`$ without upper-band tests gives the unconditional absolute estimate $`H L^{.221121+o(1)}`$ for the whole lower-event failure in (2). That estimate is still larger than H. The point of (4) is the two *simultaneously required* growing sets of genuine primes below $`\exp(L^{.73})`$; neither their signs nor the sum on those rows is settled.
