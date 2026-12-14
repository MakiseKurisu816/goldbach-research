# Where the same moving labels lose their high-gap surplus

We use [MC](moving-parity-crossing.md) and [TC](moving-tag-comparison.md). This concerns the actual labels and the actual signed right divisor sum, with a stated additional right roughness gate. It is not an inference from a signed identity restricted to new rows. In particular it does not evaluate the rest of the low-gap rows or the total Goldbach expression.

## 1. Statement

Let $`N`$ be sufficiently large and even, $`L=\log N,\ l=\log L,\ B=\sqrt N/L^A,\ A\ge10^6,\ \sigma=L^{-4/5},\ \eta=\sigma^{1/.9995},\ U=\log(1/\sigma)`$, and as in MC put

~~~math
    Y=N^\sigma,\qquad \zeta=U^{-2},\quad Z=N^\zeta .
~~~
Write $`J_-=[N/L^8,N/2)\cap\mathbb Z,\ J_+=N-J_-`$, and use $`[D,G]=\sum_{m\in J_-}D(m)G(N-m)`$. Use TC's same good label indicator $`\mathcal A(m)`$, independent of the right test, on the full left half, and

~~~math
   H=\mathfrak S(N)N/(2L^2),\qquad
   \Sigma=\sum_h1/h,\qquad
   \mathcal M=e^{-\gamma_E}H\Sigma/\zeta .
~~~
Here h ranges over MC's exact narrow-window labels (4)–(5), one per eligible h, $`B<h<BN^{U^{-3}}`$, with $`k=2\lfloor.74U/2\rfloor`$ intermediate slots. In particular $`\mathcal M/H\asymp L^{.180597\ldots}l^{-1.94}`$.

Write $`M_B(n)=\mu^2(n)\sum_{d\mid n,\ d\le B}\mu(d)`$ and

~~~math
 \begin{split}
     V(n)&=1_{P^-n>N^\eta}M_B(n)-P(n)-S_B(n),\qquad
     \gamma(n)=.5-\max_{d\mid n,\ d\le\sqrt N}\log_Nd,\\
     \lambda&=\sigma^{1/5}=L^{-.16},\qquad W=N^\lambda,\qquad
     R(n)=1_{P^-n>W}.
 \end{split}
~~~
Eventually $`N^\eta<Y<W<Z`$, and $`W<N^{10^{-9}}`$. On $`J_+`$, V is the original value also of the one-sided truncation U of the older product notes. Here the letter U denotes the logarithmic parameter above. We prove, with $`\xi_0=.48-.8\cdot.74\log2=.0696568691\ldots`$,

~~~math
 \boxed{\begin{aligned}
        |[\mathcal A,R M_B]| &\ll \mathcal M L^{-\xi_0} U^2,\\
        [\mathcal A,P]+[\mathcal A,R V]&=o(\mathcal M),\\
        [\mathcal A,1_{\gamma\le.048}R V]&\le-.16\mathcal M .
 \end{aligned}}                                                     \tag{1}
~~~
The third bracket is the **signed** value on this low-gap subcolumn, after both positive and negative values there are included. Its negative amount already offsets the surplus in TC (3); the repeated full-line prime term is not a second gain.

## 2. All label occurrences before crossing deletion

For now write

~~~math
   \mathcal A^\#(m)=
      \sum_{h\mid m} 1_{\{P^-(m/h)>Z,\ \mu^2(m)=1,\ (m,N)=1\}}
~~~
over those same h, **without** excluding the bad crossings, and counting every occurrence. Denote $`O(NL^{-J})`$ for every fixed J by $`O_{\rm rap}(N)`$; all implied constants may depend on the fixed A. We prove

~~~math
 \begin{split}
   [\mathcal A^\#,R M_B]
    &= |J_-|\ \mathfrak S(N)V_0(Z)V_0(W)
          \Sigma
          \sum_{\substack{d\le B\\P^-d>W}}\frac{\mu(d)}d
                +O_{\rm rap}(N)
      =O_{\rm rap}(N),
       \qquad V_0(x)=\prod_{p\le x}(1-1/p).
 \end{split}                                                        \tag{2}
~~~

Write $`m=hv,\ n=df=N-m`$, $`d\le B,\ \mu(d)\ne0,\ P^-d>W`$, including $`d=1`$. We may begin with

~~~math
               (hd,N)=1,\qquad(h,d)=1.                             \tag{3}
~~~
Indeed $`(m,N)=1`$ implies exactly the same for n and precludes gcds between m and n. Thus these conditions remove no eligible occurrences. In the free progression (before sieving) the main count is $`|J_-|/(hd)`$.

At primes not dividing hd, impose the two sieves $`P^-v>Z,\ P^-f>W`$. On the m coordinate the forbidden roots are 0 up to Z and N up to W. Count only the first when they coincide. Omit primes of hd in these sieves. Retain no further restrictions of squarefreeness or coprimality in this count. The changes to the true sifted sets cost $`O_{\rm rap}(N)`$ in total:
* All primes of h exceed Y, and those of d exceed W. An omitted sieve condition at a prime of hd cannot conflict with the opposite progression by (3), and a repeat on its own side is a square. On the sifted rows excluding the primes of hd, all prime factors of m and n still exceed Y.
* Thus squares and common primes of N affect at most $`O(NL/Y)`$ values of m, by summing $`N/p^2`$ and $`N/p`$ for the common primes of N. Each m has weight in absolute value at most $`\tau(m)\tau(N-m)`$ over all $`h,d`$, since h determines its label. Cauchy and the fourth divisor moment yield the rapid bound. In particular no $`N^{o(1)}`$ divisor bound is used to absorb $`1/Y`$.

Take adjacent ordinary Bonferroni orders $`K=\lfloor l^{5/4}\rfloor`$ and $`K-1`$, even above and odd below, separately on the positive and negative d sets. Their auxiliary squarefree product c has

~~~math
                      c\le Z^K=N^{O(l^{-3/4})}.
~~~
For each p let $`r_p\in\{0,1,2\}`$ be the number of retained forbidden roots. On each progression the local main rates are $`r_p/p`$. The two brackets differ in the model by at most $`(2l+O(1))^K/K!`$, rapid by Stirling, since the sum of these rates is at most $`2l+O(1)`$. The total absolute harmonic mass of h and d is $`O(L^2)`$ by the ordinary integer harmonic bound. We verify next that the total rounding error in these brackets is power-saving.

### 2.1. True simultaneous rounding

Assign each auxiliary prime to its specified root, obtaining $`c=c_1c_2`$. Assign coincidences only to the first root. For a fixed assignment the moduli are

~~~math
                        a=h c_1,\qquad b=d c_2,\qquad (a,b)=1.
~~~
Conditions $`(hd,c)=1`$ and $`(hd,N)=1`$ separate on h and d. The factorization $`m\equiv0\bmod a,\ m\equiv N\bmod b`$ uses $`h\mapsto a,\ d\mapsto b`$ injectively at fixed $`c_1,c_2`$; signs may be split into separate nonnegative coefficients of size at most one. The number of assignments summed over c is $`N^{o(1)}`$, by $`c\le Z^K`$ and at most $`2^{\omega(c)}`$ choices. There is no additional enumeration of the growing prime rank of h.

For clarity, on a dyadic block of upper scales $`H_1,H_2`$ for a,b set $`P_0=H_1 H_2`$. Both scales are $`\le N^{.5+o(1)}`$. For $`P_0\le N^{.999}`$ use ordinary unit rounding for each pair. Otherwise the error at either integer endpoint X is a centered fractional-part sum with arguments

~~~math
                     X/(ab)-N\overline a_b/b ,
~~~
using as lower endpoint the first eligible integer minus one. Take $`K_f=\lfloor N^{.004}\rfloor`$. The Fejér bound of [the two-coordinate endpoint estimate](../PROGRESS.md#transferring-the-entire-mixed-term-to-a-rough-divisor-strip) has a constant error $`O(P_0 K_f^{-1/2})`$ and frequencies $`1\le f'\le K_f`$ with coefficients $`O(1/f')`$. This form also holds at integral phases by bounding intervals on both sides with their Fejér convolution after expanding or contracting by $`K_f^{-1/2}`$.

Use [Bettin–Chandee, Theorem 1, (1.2)](https://arxiv.org/pdf/1502.00769#page=2) with one frequency variable fixed at 1, parameter $`-f'N`$ and exponent error .0001. The remaining phase $`e(f'X/(ab))`$ costs $`O((1+f'N/P_0)^2)`$ by two-dimensional partial summation, since the theorem also bounds all partial rectangles by restricting the coefficients. Each frequency is thus bounded by

~~~math
 \ll (1+N^{.005})^{5/2}
       \left(P_0^{.8501}(H_1+H_2)^{1/4}
             +P_0^{.8751}(H_1+H_2)^{1/8}\right)
              \ll N^{.9876+o(1)} .
~~~
The constant term costs $`N^{.998+o(1)}`$. Summing the log weights, dyads and assignments costs $`O(N^{.999+o(1)})`$ overall. In particular we never use ordinary BV at the nearly full modulus $`h d c`$.

### 2.2. Signed model and the rough reciprocal sum

With the bracket and rounding errors just proved, the model on each $`h,d`$ in (3) uses $`\prod_p(1-r_p/p)`$. Without omitting primes of hd its exact value is

~~~math
      V_0(Z)V_0(W)
       \prod_{\substack{p\le W\\p\mid N}}(1-1/p)^{-1}
       \prod_{\substack{p\le W\\p\nmid N}}(1-1/(p-1)^2).
~~~
The relative error in replacing the last two products by $`\mathfrak S(N)`$ is $`O(L/W)`$. Omitting primes of hd costs relative $`O(L/Y)`$ by their sizes. Thus all these replacements are rapid even after summing the absolute harmonic costs; the Mertens products themselves have not been approximated in (2).

In the model only, restore the h,d excluded by (3). The reciprocal sum of h sharing a prime with N is $`\ll L\sum_{p\mid N,p>Y}1/p\ll L^2/Y`$. Likewise for d with cutoff W. At fixed h the mass of d sharing any prime with h is $`O(L^2/W)`$, since such a prime exceeds W. This proves the first identity of (2) without assuming nonunit equidistribution.

For the second, let $`S_W(B)=\sum_{d\le B,P^-d>W}\mu(d)/d`$. The convolution of $`\mu`$ with the indicator of integers having all prime factors $`\le W`$ is exactly the truncated-support Möbius function, so

~~~math
              S_W(B)=\sum_{\substack{b\le B\\P^+b\le W}}
                         \frac1b\sum_{r\le B/b}\frac{\mu(r)}r .
~~~
The part $`b\le\sqrt B`$ is $`O_J(L^{-J})`$ for every J by the classical zero-free-region Möbius PNT, since the absolute b harmonic sum is $`O(L)`$. For the rest bound the inner sum by $`O(L)`$; Rankin with exponent $`1/\log W`$ gives

~~~math
   \sum_{\substack{b>\sqrt B\\P^+b\le W}}\frac1b
        \le B^{-1/(2\log W)}
            \prod_{p\le W}(1-p^{-1+1/\log W})^{-1}
        \ll L\exp(-.24/\lambda).
~~~
The comparison with the ordinary reciprocal Euler product costs $`O(1)`$ in its logarithm by $`\sum_{p\le W}(\log p)/p\ll\log W`$. Since $`\lambda=L^{-.16}`$, this too is rapid. This completes (2). The argument up to this point did not assume that all labelled occurrences are good.

## 3. Bounding the bad windows with the true opposite weight

We now remove bad crossings. On a squarefree n with $`P^-n>W`$, the absolute value of $`M_B(n)`$ is at most $`\tau(n)`$. We need the price of this actual divisor count; using only the number of bad hits from MC would not suffice.

A violating occurrence has a proper nonempty $`q\mid Q`$ and $`j\mid v`$ with $`D_b(\log_N(B/(qj)))\ne0`$ in MC's notation. For each label and q, MC (13) and its harmonic estimate apply unchanged:

~~~math
       j>N^{.0009},\qquad X=N/(hj)>N^{.0009},\qquad
       \sum_{\text{possible }j}\frac1j\ll 2^k\sigma/\zeta.             \tag{6}
~~~
Indeed j is squarefree Z-rough; its allowed exponents lie in $`2^k`$ intervals each of width $`\le1.2\sigma`$. There are 14 choices for q and $`(hj,N)=1`$.

### 3.1. A local upper bound

Fix such $`h,j`$, and let $`D=hj,\ m=Dt,\ n=N-Dt`$. We claim

~~~math
  \sum_{\substack{1\le t<X,\ P^-t>Z,\ n=N-Dt>0\\
       (m,N)=1,\ P^-n>W,\ \mu^2(n)=1}}\tau(n)
                  \ll\frac{\mathfrak S(N)X}{\zeta\lambda^2 L^2}.     \tag{7}
~~~
Allowing all $`1\le t<X`$ is an upper bound for the true half interval. The case $`n=1`$, if present, contributes at most one and can be discarded.

Fix $`\xi=10^{-5}`$. For squarefree $`b'\le N^{2\xi}`$ made up of primes above W, the condition $`b'\mid n`$ forces $`(b',DN)=1`$, since $`(m,N)=(D,N)=1`$. It puts t in one class modulo $`b'`$. If in addition $`P^-t>Z`$ and $`P^-(n/b')>N^u`$, where $`\lambda\le u\le\xi`$, the number of such choices is at most

~~~math
            \ll\frac{\mathfrak S(N)X}{b'\zeta u L^2}.              \tag{8}
~~~
To see this use the same two-root upper sieve as MC (14) on that class. Off primes of $`Db'`$, the two forbidden roots coalesce exactly at primes of N, up to the smaller cutoff, and there is one root from then up to the larger cutoff. Their survival product is $`\ll\mathfrak S(N)V_0(Z)V_0(N^u)`$; omitting primes of $`Db'`$ costs $`1+o(1)`$ since these exceed Y. The free length $`X/b'\ge N^{.00088}`$ gives ample rounding room. For instance use divisors up to $`N^{.0002}`$ in Selberg's square, with $`O(N^{.0004+o(1)})`$ error absorbed pointwise. Eventually $`\zeta<\xi`$, so the mean log divisor of its reciprocal Euler sum is at most $`(2\xi+o(1))L`$, retaining at least half the full product as in MC. This proves (8). The case $`b'=1`$ is included.

**No overload.** If the product of all prime factors of n at most $`N^\xi`$ is $`\le N^\xi`$, then

~~~math
                 \tau(n)\le 2^{1/\xi}
                       \sum_{\substack{b'\mid n\\b'\le N^\xi}}1 .
~~~
All divisors of the small part occur, and there are at most $`1/\xi`$ larger primes. Apply (8) with $`u=\lambda`$ and sum over the rough $`b'`$. Their reciprocal cost is $`O(1/\lambda)`$ by Mertens, yielding (7) for these rows.

**First overload.** Otherwise arrange the primes of n in increasing order, and take $`b'`$ to be the unique shortest prefix exceeding $`N^\xi`$. Its last prime p is $`\le N^\xi`$, so

~~~math
                   N^\xi<b'\le N^{2\xi}.
~~~
Take the dyadic exponent band $`u=2^i\lambda`$ with $`u\le\log_N p<2u`$, including equality at the lower edge. The quotient $`n/b'`$ has no prime $`\le N^u`$ since n is squarefree, and

~~~math
                 \tau(n)\le\tau(b')\,2^{1/u}.
~~~
All factors of $`b'`$ have exponents in $`(\lambda,2u]`$. With $`C=2/\xi`$, Rankin's bound at **this same** u gives

~~~math
 \begin{split}
   \sum_{b'}\frac{\tau(b')}{b'}&
     \le \exp(-C\xi/u)
        \prod_{W<p'\le N^{2u}}
                     \left(1+\frac{2(p')^{C/(uL)}}{p'}\right)\\
     &\ll_C \exp(-2/u)(u/\lambda)^2 .
 \end{split}                                                       \tag{9}
~~~
The sum is over the possible squarefree prefixes in the band. For the product bound, the excess in its logarithm over the unweighted-exponent product is at most

~~~math
       \frac{2C e^{2C}}{uL}\sum_{p'\le N^{2u}}\frac{\log p'}{p'}
                    \ll_C 1 .
~~~
The remaining product is $`O((u/\lambda)^2)`$ uniformly. The large numerical C affects only an absolute constant. Equations (8) and (9), even after dropping all conditions on the prefixes except the size and prime window, give a total

~~~math
       \ll \frac{\mathfrak S(N)X}{\zeta \lambda^2 L^2}
                     \sum_u u\,\exp(-(2-\log2)/u)
       \ll \frac{\mathfrak S(N)X}{\zeta \lambda^2 L^2}.
~~~
This uses $`\sum_{u\le\xi}u\le 2\xi`$ on the doubling sequence. It proves (7), with no loss from an unbounded rank or varying last-prime choice.

### 3.2. Removing the bad labels

Now sum (7) with $`X=N/(hj)`$ over (6), q and the original h. Since a good row has no second label, $`\mathcal A^\#-\mathcal A`$ counts exactly the bad occurrences. Hence

~~~math
    |[\mathcal A^\#-\mathcal A,R M_B]|
            \ll\mathcal M\,\frac{2^k\sigma}{\zeta\lambda^2}
            \ll\mathcal M\,U^2 L^{.8\cdot.74\log 2-.8+.32}.
~~~
The last exponent is $`-.0696568691\ldots=-\xi_0`$, strictly negative. This and (2) establish the first line of (1).

## 4. The same prime and high-gap payments

All right primes in the interval and all $`S_B`$ have $`R=1`$, while $`W>N^\eta`$. Thus the exact column identity on $`J_+`$ is $`R V=R M_B-P-S_B`$. The $`S_B`$ cost against $`\mathcal A\le1`$ is at most

~~~math
                   O_A(Nl/L^2)=o(\mathcal M).
~~~
Indeed one prime lies between B and $`\sqrt N`$, with reciprocal mass $`O_A(l/L)`$, and Chebyshev on the other prime yields $`O(N/(pL))`$. This proves the second line of (1). Every nonzero right V of strict gap $`>.048`$ is supported at primes exceeding $`N^{.096-o(1)}`$ by TC §3, thus also has $`R=1`$. Consequently

~~~math
 \begin{split}
   [\mathcal A,1_{\gamma\le.048}R V]
     &=-[\mathcal A,P]-[\mathcal A,1_{\gamma>.048}V]+o(\mathcal M)\\
     &\le -[\mathcal A,P]+[\mathcal A,G^-]+o(\mathcal M)
                           \le -.16\mathcal M
 \end{split}
~~~
for all sufficiently large even N, using the margin $`1-.83>.16`$ from TC. This is a decomposition of the same bracket and uses each right price only once.

**Scope.** The gate $`P^-n>N^\lambda`$ is stronger than the moving original gate $`P^-n>N^\eta`$. No bound on the complementary region $`N^\eta<P^-n\le N^\lambda`$ is implicit here. In particular the last inequality is for a specified signed subcolumn; it is not by itself an inequality for the larger low-gap set.

