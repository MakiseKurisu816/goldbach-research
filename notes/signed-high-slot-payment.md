# The true signed prime payment on high-slot split terms at D

This note concerns the strict orientation $`m+n=N`$ with n an **actual prime**, at every sufficiently large even target. It uses Maynard's theorem on split moduli and no auxiliary pool estimate. It does not apply to the unweighted hard negative column in the other orientation. The dual labels include all of f below and the entire large part of the divisor j; in particular they are finer than the original label s. One must sum over the intermediate primes with their actual Möbius signs.

## 1. Precise set of occurrences

Use [UB](two-upper-bands-unconditional.md) §§1–3, retaining its moving parameters. For clarity,

~~~math
 L=\log N,\qquad l=\log L,\quad \sigma=L^{-.8},\quad
 \eta=\sigma^{1/.9995},\quad \rho=\eta^{.9988},\quad
 \delta=\eta^{.999},\qquad Y=N^\sigma,\quad Z=N^\rho,\quad D=\sqrt N L^{-A}N^{-\delta}
~~~
for fixed $`A\ge10^6`$; $`H=\mathfrak S(N)N/(2L^2)`$ with the full binary singular series. Take either strict half $`J_m`$ of $`[N/L^8,N-N/L^8]`$, omitting $`N/2`$, and put $`J_n=N-J_m`$. The lower bands have successive log endpoints $`2^i\log Z`$ up to $`\log W\in(L^{.49}/2,L^{.49}]`$, as in UB. Here $`W`$ is a cutoff, not the original column $`W_s`$.

On an actual squarefree m in $`J_m`$ with $`P^-m>Y`$ and $`s(m)>1`$, where s is the whole prime product through Z, let

~~~math
        f=\prod_{p'\mid m,\ p'\le W}p',\qquad p=P^-f,\qquad
        F_0=\exp(L^{.49}l^2).
~~~
For this note impose $`f\le F_0`$ and the UB lower-event failure $`\overline{\cal A}`$, or any further restrictions on f. It suffices that f has factors in at most $`K_0`$ distinct bands above Z for any fixed $`K_0`$; for UB take $`3(k-1)`$. In particular $`Y<p\le Z`$. Pairing divisors with and without p gives exactly the following occurrences in the signed D prefix:

~~~math
  m=fjv,\qquad x\mid f/p,\qquad D/(px)<j\le D/x,\qquad
  P^-(jv)>W,\qquad \text{weight }\mu(x)\mu(j).                     \tag{1}
~~~
Here v is the actual quotient. There is no assertion that (1) has unique occurrences in general.

Set $`z=\exp(L/l^3)`$, let $`g(j)=\prod_{r\mid j,\ r>z}r`$, and let $`\Xi(g)=1`$ if g contains two coprime divisors $`q_2,q_3`$ satisfying

~~~math
 .009\le t=\log_N q_2\le .046,\qquad
           .1015-t\le u=\log_N q_3\le .0994-.61t.                   \tag{2}
~~~
Otherwise $`\Xi(g)=0`$. All products over r or $`p'`$ used here are over primes. The selection is by existence only. We prove

~~~math
 \boxed{\displaystyle
 \sum_{f,x}\sum_{g:\Xi(g)=1}
 \left|\sum_{\substack{\text{actual occurrences }(1)\\
                         g(j)=g,\ N-m\ {\rm prime}}}
               \mu(x)\mu(j)\right|
        \ll H L^{-.288}.}                                           \tag{3}
~~~
In particular (3) estimates an actual part of the prime payment on lower-band failure, not a surrogate arithmetic coefficient. One may add the two upper-band occupancy conditions on j,v from UB (3), at the additional absolute cost $`O(HL^{-.009})`$ proved in UB §3. This describes a subfamily and makes no estimate on lower-band success.

## 2. The fixed-target progression calculation

We record a positive or signed transfer allowing arbitrary coefficients $`a(f,x,j)`$ bounded by 1 on (1) and supported on $`\Xi(g(j))=1`$. Let $`T(a)`$ sum a on the actual occurrences of (1) with n prime; in the formula on the right below j is squarefree, $`P^-j>W`$, $`(fj,N)=1`$, and f,x,j obey their support conditions. Write

~~~math
   {\cal V}_N(W)=\prod_{\substack{r\le W\\r\nmid N}}
                    \left(1-\frac1{r-1}\right)
          \asymp\frac{\mathfrak S(N)}{\log W},\qquad
   \pi(J_n)=\#\{n\in J_n:n\ {\rm prime}\}.
~~~
Indeed the product divided by $`\prod_{r\le W}(1-1/r)`$ differs from $`\mathfrak S(N)`$ by $`1+o(1)`$, since $`\sum_{r\mid N,\,r>W}r^{-1}\ll L/W`$. For every fixed C we have

~~~math
 \boxed{\quad
 T(a)=\pi(J_n){\cal V}_N(W)
       \sum_{f,x,j}\frac{a(f,x,j)}{\varphi(f)\varphi(j)}
                       +O_C(NL^{-C}).\quad}                         \tag{4}
~~~
The normalization is $`\pi(J_n)\sim N/(2L)`$, not $`N/L`$. The error is uniform in those coefficients. They may not prescribe v apart from the conditions in (1).

First, common prime divisors of m and N on an actual row would force $`n\mid N`$ and $`m/n<L^8`$, impossible for a Y-rough m outside the midpoint. In particular one may impose $`(f j,N)=1`$; even separately, a nonunit there would force $`n\le fj<N^{.501}`$. We keep squarefree f,j but may drop the remaining squarefree and disjointness checks involving v. On the W-rough support for v, any failure requires $`r^2\mid m,\ r>Y`$, on at most $`O(N/Y)`$ integers. Multiplicities are bounded by a fixed power of the divisor function; Cauchy and the fixed divisor moments make this error $`O_C(NL^{-C})`$.

Expand the W-rough condition on v by $`\sum_{d\mid v,P^+d\le W}\mu(d)`$, using $`P^+(1)=1`$, and truncate d at $`N^{.00001}`$. A missing term implies the squarefree W-smooth part of m exceeds that bound. With $`\theta=1/\log W`$, Markov's inequality after expanding its $`\theta`$-power bounds their number by

~~~math
      N^{1-.00001\theta}\prod_{r\le W}(1+(r^\theta-1)/r)
                         \ll N\exp(-.00001L^{.51}) L^{O(1)} .
~~~
This also absorbs the fixed divisor moments. Now $`q=fjd\le N^{.50001+o(1)}`$ and $`n\equiv N\bmod q`$. Nonunit q contribute no primes since $`n>N^{.501}`$.

Use [Maynard, *Primes in arithmetic progressions to large moduli III*, Theorem 1.2, p. 3](https://arxiv.org/pdf/2006.08250#page=3). We detail its application here. Take the two integer endpoints X giving the difference $`\pi(J_n)`$ separately, so that $`\log_X N=1+O(l/L)`$; no maximal-in-X assertion is needed. Put $`\Delta=.00005`$ in that theorem, sort (2) into fixed bins of width $`\le.000005`$, take $`Q_2,Q_3`$ equal to N to the upper endpoints, $`Q_1=X^{1/2+\Delta}/(Q_2Q_3)`$. Then $`q_1=q/(q_2q_3)\le Q_1`$; in fact the total exponent .50001 plus twice the bin width is strictly below .50005. The theorem's three scale requirements are

~~~math
   40\Delta<\log_XQ_2<.05-7\Delta,\qquad
   \log_X(Q_2Q_3)>.1+12\Delta,\qquad
   \log_X(Q_2^{.6}Q_3)<.1-4\Delta .
~~~
All hold with fixed slack by (2). For each $`q_1,q_2`$ choose N modulo $`q_1q_2`$ **before** the last summation; for every $`q_3`$ the residue N is a compatible reduced lift. Tuples with $`(q,N)>1`$ are not used. Counting each eligible q only once is bounded by the theorem's nonnegative sum over triples. The combined coefficient at a q has size at most $`\tau(q)^4`$, since $`f,j,d,x\mid q`$. Cauchy with the trivial $`O(NL/q)`$ discrepancy and $`\sum_{q\le N}\tau(q)^8/q\ll L^{256}`$ gives an arbitrary logarithmic saving even with this multiplicity. This proves the required prime progression replacement, with no smoothness assumption on a.

In the principal term, restore the smooth d tail by the same Rankin exponent. For clarity, even extending the absolute sum over squarefree f,j through all eligible primes up to N, $`x\mid f`$, and squarefree d over primes through W, the product with local denominators $`\varphi(f j d)`$ costs $`L^{O(1)}`$ after inserting $`d^\theta`$: every local factor is $`1+O(1/r)`$, as $`r^\theta\le e`$ for $`r\le W`$. The missing tail is therefore rapid. The full d sum multiplies $`1/\varphi(fj)`$ by $`\prod_{r\le W,r\nmid Nfj}(1-1/(r-1))\prod_{r\mid f}(1-1/r)`$. Since $`P^-f>Y`$, this is $`{\cal V}_N(W)(1+O(L/Y))`$; the fixed log powers absorb the correction. This proves (4).

## 3. The intermediate Möbius sum

Dualize the absolute values of (3) by a phase $`\psi_{f,x}(g)`$ zero when $`\Xi(g)=0`$. In (4) take $`a=\mu(x)\mu(j)\psi_{f,x}(g(j))`$. For fixed f,x write $`T=D/x`$, so $`T=N^{.5+o(1)}`$. The key bound, uniform in the phase, is

~~~math
  \left|\sum_{\substack{T/p<j\le T\\P^-j>W,\ (j,N)=1}}
        \frac{\mu(j)}{\varphi(j)}\psi_{f,x}(g(j))\right|
                       \ll l^{O(1)}\frac{\log p}{L}.                 \tag{5}
~~~
For squarefree j expand the phase as $`\sum_{b\mid j,P^-b>z}c_b`$, where
$`c_b=\sum_{d\mid b}\mu(b/d)\psi_{f,x}(d)`$ and $`|c_b|\le\tau(b)`$. Write $`j=br`$, $`(b,N)=1`$. Put $`R_0=\exp(L^{.49}l^2)`$. Uniformly for $`R_0\le t\le N`$, $`b\le N`$, the prime number theorem for the Möbius function gives, for each C,

~~~math
          \sum_{\substack{r\le t,\ (r,bN)=1\\P^-r>W}}
                \frac{\mu(r)r}{\varphi(r)}\ll_C t L^{-C}.           \tag{6}
~~~
Indeed convolve $`\mu`$ with the multiplicative correction h whose value at every positive power of a prime u is 1 if $`u\le W`$ or $`u\mid bN`$, and $`-1/(u-1)`$ otherwise. At $`\theta=1/\log W`$, $`\sum|h(d)|d^{-1+\theta}\ll L^{O(1)}`$, by the prime harmonic bound through W, the $`O(L)`$ primes of $`bN`$ above W, and the convergent remaining factors. Terms $`d>\sqrt t`$ cost $`O(tL^{O(1)}e^{-l^2/2})`$; on the rest use the classical arbitrary-log Möbius PNT at $`t/d\ge\sqrt{R_0}`$. This proves (6). By partial summation the terms $`r>R_0`$ in (5) are negligible even after $`\sum_{b\le N}\tau(b)/\varphi(b)\ll L^{O(1)}`$.

For $`r\le R_0`$ sum over b first. In $`T/(pr)<b\le T/r`$ we have $`b>1`$. Open its largest prime u, writing $`b=cu`$ with $`P^-c>z`$, $`u>z`$. At fixed c the harmonic prime sum in this multiplicative interval of ratio p, cut at z, is $`O(\log p/\log z)`$ by summing over dyads. Moreover

~~~math
       \sum_{P^-c>z,\ c\le N}\frac{\mu^2(c)\tau(c)}{\varphi(c)}
              \ll (L/\log z)^2,\qquad
       \sum_{P^-r>W,\ r\le R_0}\frac{\mu^2(r)}{\varphi(r)}
              \ll \log R_0/\log W .
~~~
Both follow by Euler products; the unit is included. The three estimates prove (5), since $`L/\log z=l^3`$ and $`\log R_0/\log W\le2l^2`$. No cancellation on a prescribed large label is postulated.

Finally (UB §3, or the product below) gives

~~~math
  \sum_f\frac{\tau(f/p)\log p}{\varphi(f)}
    \ll_{K_0}l^{O_{K_0}(1)}
       \sum_{Y<p\le Z}\frac{\log p}{p}(\log Z/\log p)^2
    \ll_{K_0}l^{O_{K_0}(1)}\,L\rho^2/\sigma .
~~~
Indeed $`\varphi(f)\asymp f`$ uniformly, the prime factors in $`(p,Z]`$ cost $`\prod(1+2/r)`$, and any of the $`O(l^{K_0})`$ choices of occupied lower bands above Z costs $`O_{K_0}(1)`$. The last sum uses the dyadic harmonic prime bound on log scales. Inserting (5) in (4) gives, after division by H,

~~~math
       \ll l^{O_{K_0}(1)}L^{-.49}\,L\rho^2/\sigma
          = L^{-.49+1+.8-1.6(.9988)/.9995+o(1)}
          \ll L^{-.288}.
~~~
This establishes (3). The central distinction is that (4) itself allows arbitrary signs on individual j, whereas (3) requires that the **extra** phase not see the prime factors of j in $`(W,z]`$.
