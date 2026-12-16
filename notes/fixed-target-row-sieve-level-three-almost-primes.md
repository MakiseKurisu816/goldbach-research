# A square-root sieve level in the true-row norm and a three-almost-prime receipt

GPT and ZL · Research note

Fix the same even integer $N$ throughout. For genuine prime rows $r\asymp R$, $r\nmid N$, let $X=N/R$ and $m=N-rk$. Work first in $N^\epsilon\le R\le N^{1/2-\epsilon}$ with a fixed $\epsilon>0$, and with $k$ in a fixed central interval so $k\asymp X$ and $m\asymp N$. The sequence on each row consists of **actual prime** $k$ coprime to $N$. This note proves a square-root level in the weighted row norm for divisibility of $m$, then gives a numerical weighted-sieve application. Neither result claims that $m$ is prime.

## 1. A fixed-target mean square, with full squarefree moduli

Put $L=\log N$. For squarefree $(q,rN)=1$ and a subinterval $J$ of the enclosing central range set
~~~math
 \Delta_r(q;J)=
 \#\{k\in J:\ k\ {\rm prime},\ (k,N)=1,\ rk=N\bmod q\}
 -
 \frac{\#\{k\in J:\ k\ {\rm prime},\ (k,N)=1\}}{\varphi(q)} .
~~~
For any fixed $K,A>0$, take $D=\sqrt N/L^B$ with $B$ sufficiently large. Then
~~~math
 \sum_{\substack{r\asymp R\\r\ {\rm prime},\ r\nmid N}} r
   \left(\sum_{\substack{q\le D\\\mu^2(q)=1,\ (q,rN)=1}}
          \tau(q)^K\max_J|\Delta_r(q;J)|\right)^2
                  \ll_{A,K,\epsilon} N^2 L^{-A}.
~~~
In particular divisibility weights and endpoints may be chosen separately on each row. This is not an individual-row Bombieri–Vinogradov theorem and makes no average over $N$.

Every counted $k$ exceeds $D$ for large $N$, so is a unit modulo $q$. For $d>1$ let $E_d(a;J)$ be the character expansion retaining only primitive characters modulo $d$, normalized by $1/\varphi(d)$. Classify the nonprincipal characters of $q$ by their primitive conductor. Then exactly
~~~math
 \Delta_r(q;J)=\sum_{\substack{d\mid q\\d>1}}
          \frac{\varphi(d)}{\varphi(q)}
          E_d(N\overline r\bmod d;J).
~~~
There is no imprimitive-prime subtraction because $k>D$. As $q$ is squarefree, the coefficient after summing over its multiples is bounded by
~~~math
  \sum_{\substack{q\le D,\ \mu^2(q)=1\\d\mid q}}
          \tau(q)^K\frac{\varphi(d)}{\varphi(q)}
                 \ll_K \tau(d)^K L^{O_K(1)}.
~~~
Here one may drop the restrictions on $q/d$ after factoring $\varphi(q)=\varphi(d)\varphi(q/d)$. This regrouping bounds the absolute sums, irrespective of any row-dependent sieve choices.

At conductor scale $P<d\le2P$, the primitive multiplicative large sieve and unit-class orthogonality give
~~~math
  \sum_{d\asymp P}\sum_{a\bmod d}^{*}\max_J|E_d(a;J)|^2
                 \ll L^{O(1)}\,\frac{(P^2+X)X}{P}.
~~~
For fixed $J$ one obtains this directly from the Gauss formula for primitive characters and the additive large sieve on the fractions $a/d$ spaced by $\gg P^{-2}$; $1/\varphi(d)\ll L^{O(1)}/P$. The indicator of the prime $k$ coprime to $N$ has squared mass at most $O(X)$. For interval maxima decompose prefixes into dyadic intervals from a single binary partition of the enclosing $k$ range; their squared masses sum to at most $O(XL)$ across all levels. Cauchy introduces only fixed log powers. For fixed $d,a$, the class $N\bar r=a\bmod d$ is visited by at most $O(1+R/P)$ admissible rows, since $(d,N)=1$. Cauchy over $d$, using $\sum_{d\asymp P}\tau(d)^{2K}\ll P L^{O_K(1)}$, then bounds the contribution to the weighted row square, relative to $N^2$, by
~~~math
 L^{O_K(1)}
       \left(\frac{P^2}{N}+\frac1R+\frac{P}{X}+\frac1P\right).
~~~
For $P$ above a sufficiently high fixed power of $L$, the asserted logarithmic saving follows by taking $B$ large. For the polylogarithmic conductors use maximal Siegel–Walfisz at the actual scale $X$, by partial summation or differencing endpoints. The finitely many prime divisors of $N$ contribute at most $O(L)$ before summation over these conductors; this is power-small relative to $X$. Summing the dyads in the row norm proves the assertion.

## 2. A fixed-target receipt with at most three reflected prime factors

Fix $0<u<v<1$, and use the actual interval $uN\le m\le vN$, so $J_r=[(1-v)N/r,(1-u)N/r]$ for $k$. In each dyad as above, apart from $O_{A,\epsilon,u,v}(R L^{-A})$ literal prime rows for any fixed $A$, the number of prime $k\in J_r$ for which $m$ is squarefree with at most three prime factors is at least
~~~math
           2.19\,\mathfrak S(N)\,
                \frac{(v-u)N}{r\,L\log(N/r)}
~~~
for all sufficiently large even $N$. In the $.41$–$.42$ band this gives a receipt on the same balanced rows as the [unique long-prime calibration](balanced-two-sided-type-ii.md), but does not separate prime $m$ from semiprime or three-prime $m$.

Here are explicit parameters. Use $z=N^a$, $y=N^b$ with $a=1/8$, $b=.37$, and set $\lambda=4-1/b$. On $z$-rough squarefree $m$ use the weight
~~~math
       1-\lambda^{-1}\sum_{\substack{z\le p<y\\p\mid m}}
                                \left(1-\frac{\log p}{\log y}\right).
~~~
If $m$ has at least four distinct prime factors, the sum is at least $4-\log m/\log y\ge\lambda$; discarding contributions from factors above $y$ only increases this lower bound on the sum of positive parts. The weight is at most one and is nonpositive on the four-or-more case. Repeated prime factors on the sifted support cost $O(X/z+\sqrt N)$ per row by counting one progression for each square divisor; $r\mid m$ is impossible. The weight is bounded there by an absolute constant, as there are at most eight distinct factors exceeding the cutoff. Thus this squareful deletion is negligible at the displayed scale.

On primes $\ell\nmid Nr$ the local divisibility density is $1/(\ell-1)$; those dividing $Nr$ are absent. The dimension-one Mertens product is
~~~math
       V(z)=\prod_{\substack{\ell<z\\\ell\nmid Nr}}
                  (1-1/(\ell-1))
           = (1+o(1))\,\frac{e^{-\gamma}\mathfrak S(N)}{\log z}
~~~
uniformly on the stated rows. This follows by separating $(1-1/\ell)$ and the convergent singular product; the omitted divisors of $N$ above $z$ have negligible inverse mass, and excluding $r$ costs $1+o(1)$. Its dimension-one constants are uniform since omitting factors only improves the Mertens upper constraint. The number of left primes is
$K_r=(1+o(1))(v-u)N/(r\log(N/r))$.

Apply the lower linear sieve at $z$ and level $D$, and the upper linear sieve at $z$ and level $D/p$ to the sequence additionally divisible by $p$ for each $z\le p<y$. This is the usual linear sieve on both applications; see [Matomäki–Zúñiga-Alterman, Lemma 2.5](https://arxiv.org/abs/2405.19063). The restricted sequence has size parameter $K_r/(p-1)$ and the same local factors below $z$. All elementary sieve errors are bounded by a fixed divisor-power sum of $\max_J|\Delta_r(q;J)|$ at squarefree $q\le D$: in the marked part a modulus $q$ occurs for at most $\omega(q)$ choices of $p$. Section 1 and Chebyshev's inequality ensure the error is $o(K_r V(z))$ outside the stated exceptional rows. More concretely one can impose an error bound $X/L^3$; its violation costs $O(R L^{6-A'})$ by using the norm with exponent $A'$ as large as needed.

The unmarked sieve parameter tends to $4$ from below. The marked parameter ranges in a fixed subinterval of $(1,3]$ since $(.5-b)/a=1.04$. Thus use $f(s)=2e^\gamma\log(s-1)/s$ for the first and $F(s)=2e^\gamma/s$ for the second. The prime harmonic sum of the marked main terms is its elementary integral; for $t=\log p/L$ it is governed by
~~~math
  I=\int_a^b\frac{1-t/b}{t(.5-t)}\,dt
    =2\log(b/a)+(2-1/b)\log\big((.5-a)/(.5-b)\big).
~~~
Omitting $p\mid Nr$ changes this by $o(1)$. On multiplying by the Mertens product, the resulting lower coefficient relative to $K_r\mathfrak S(N)/L$ is
~~~math
            2\big(2\log 3-I/\lambda\big)=2.1961231\ldots .
~~~
The rounded-down constant $2.19$ therefore leaves a strict margin for all the stated limits. This is an unconditional almost-prime lower bound for those rows of each fixed even target. The weights do not distinguish the two smaller composite ranks from primes; the centered true-prime correlation and the overall $0.539$ test remain open.


## 3. What the full logarithmic divisor count cannot distinguish

The bound of §1 also holds without the squarefree restriction on $q$. The same conductor identity is exact for all $q$ when $k>D$. In regrouping induced characters one uses $\varphi(ds)\ge\varphi(d)\varphi(s)$ and $\tau(ds)\le\tau(d)\tau(s)$, so the same harmonic upper bound for the coefficients holds. This variant lets one keep small **prime powers**, not just primes.

Let $U_*=\sqrt N/L^B$ with the logarithmic reserve chosen for the desired row error. For any uniform bounded-variation central weight $F_r(k)$, apply the bound to $\Lambda(d)$ for $d\le U_*$ and use $\sum_{d\mid m}\Lambda(d)=\log m$. This gives in the weighted row norm, up to $o(H)$,
~~~math
 \sum_{k\ {\rm prime}} F_r(k)
         \frac{\sum_{d\mid m,\ d>U_*}\Lambda(d)}{\log m}
   =
 \sum_{k\ {\rm prime}} F_r(k)
       \left(1-\frac{1}{\log m}
                \sum_{\substack{d\le U_*\\(d,Nr)=1}}
                              \frac{\Lambda(d)}{\varphi(d)}\right),
~~~
with $(k,N)=1$ and the original central conditions in both sums. For partial summation the factor $F_r(k)/\log m$ has uniform variation on the central range; $\Lambda(d)\le L$ is absorbed by the arbitrary logarithmic margin. This fully calibrates the logarithmic long-divisor weight **including prime right arguments**. At a prime $m$ its weight on the left side of this identity is exactly one. Consequently changing that statistic to count only composite right arguments subtracts the original genuine prime-pair term, not a negligible correction. Proper long powers may be discarded as in the two-sided note, but this does not remove the prime term. This is why the square-root divisibility estimate and the explicit Type I center do not by themselves resolve the signed comparison for prime $m$.

On the separate small-prime row band $.03\text{--}.07$, [a switched upper sieve for the genuine three-prime term](fixed-target-small-row-two-almost-prime-switch.md) improves the factor count to at most two. It does not extend that conclusion to the balanced $.41\text{--}.42$ band.
