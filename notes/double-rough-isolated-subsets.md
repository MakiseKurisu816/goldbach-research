# Large opposite contributions with a unique strip divisor in the double-rough remainder

Use [WP](two-sided-profile-erasure.md) for the two-sided erasure, [SW](surviving-high-gap-witnesses.md) for the fixed-slot construction, [IP](isolated-subset-payments.md) for the subset isolation idea, and [HG](../PROGRESS.md) for the previously defined high-gap angular tests. We use the same strict orientation and **the already reduced double-rough domain of WP (3)**. Unlike IP, we use just one tiny prime and an odd number of additional small primes. This gives a unique actual strip divisor for **each** sign.

## 1. Actual amounts

Keep $`N`$ even, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`m\in J_-`$, $`n=N-m\in J_+`$ and

~~~math
      \delta=\eta^{.999},\quad D=B/N^\delta,\quad
      w=N^\eta,\quad Y=N^{\eta^{.9995}},\quad L=\log(1/\eta).
~~~
First fix sufficiently small $`\eta>0`$, then take even $`N\to\infty`$. A subscript ls on an upper (lower) bound indicates a limsup (liminf) in N with a constant independent of small $`\eta`$. Use SW §1's full signed summand

~~~math
    \mathcal J(m,n)=U(m)U(n)-\widehat C(m;n)U(n)-\widehat C(n;m)U(m)
~~~
on $`P^-(mn)>Y`$, with the actual angular and two-slot exclusions. Write $`M`$ for SW's squarefree $`w`$-rough Möbius prefix at B. As before $`\nu(t)=\log_N t`$.

We specify **disjoint** pairs of families $`\mathcal V_{\alpha,+},\mathcal V_{\alpha,-}`$ for

~~~math
                 \alpha=.001,\ .316,\ .330 .
~~~
In each case every pair has $`U(m)=6,\ M(n)=U(n)=0`$, a unique strip divisor on n and none on m, and
$`\mathcal J=+6`$ on the plus class and $`-6`$ on the minus class. Let $`D_{\alpha,\pm}=\#\mathcal V_{\alpha,\pm}/H`$. The following bounds hold on the actual counts:

~~~math
\begin{array}{c|c|c}
 \alpha & D_{\alpha,+},D_{\alpha,-} \text{ each at least, up to a constant}
                 & \text{upper bound, up to a constant}\\ \hline
 .001 & \eta^{-.90}
               &|D_{\alpha,+}/D_{\alpha,-}-1|\ \ll_{\rm ls}\eta^{.0005}\\
 .316 & \eta^{-.30}
               &|D_{\alpha,+}-D_{\alpha,-}|\ \ll_{\rm ls}\eta^{.009}\\
 .330 & \eta^{-.27}
               &|D_{\alpha,+}-D_{\alpha,-}|\ \ll_{\rm ls}\eta^{.050}
\end{array}                                                         \tag{1}
~~~
All lower bounds are in the ls sense. The second and third rows control the **absolute signed amount after division by H** up to the factor 6. The first only controls relative error. No lower bound for the entire remainder follows. The families also pass the original unordered exclusion pointwise when it is imposed.

## 2. Exact labels with one strip divisor

Keep SW's left indicator $`F(m)`$: $`N/4\le m<N/2`$ is a product of five primes with exponents within $`.00025`$ of $`.188,.196,.201,.205,.210`$, respectively. Thus $`U(m)=6`$, $`\gamma(m)\in[.0845,.0855]`$, m has no strip divisor, and $`\sum_m F(m)\sim c_F N/(4\ell)`$ with $`c_F>3\cdot10^{-13}`$. Choose

~~~math
    a=\eta^\alpha,\qquad \sigma=\eta^{.0005},\quad Z=N^\sigma,\qquad
    M_*=2^{4000},\quad R=\log(a/(100M_*\delta)).
~~~
The $`\sigma`$ here is **not** the profile exponent of Y. Eventually

~~~math
 \eta<\eta^{.9995}<.010\delta,\qquad M_*\delta\ll a,\qquad
           a=o(\sigma),\qquad \sigma<10^{-9}.
~~~
In the first inequality of interest, $`.010\delta/\eta^{.9995}=.010\eta^{-.0005}\to\infty`$. This is essential for the erasure threshold.

Choose the squarefree product $`b=b_0 b_1`$:
* $`b_0`$ is **one prime** of exponent $`d_0\in(.010,.011]\delta`$.
* The k prime factors of $`b_1`$ have exponents $`u_i\in(M_*\delta,a/100]`$ of total at most $`a/2`$, with

~~~math
                k\text{ odd},\qquad 1.41 R\le k\le1.43 R .
~~~
Let $`d_b=\nu(b)\le a`$. For $`I\subseteq[k]`$ let $`b_I`$ be the corresponding product and $`s_I=\nu(b_I)`$. Require I isolated, meaning $`|s_I-s_J|>5\delta`$ for every $`J\ne I`$. Choose two primes q,r with

~~~math
 \begin{gathered}
     .0992<\nu(q)\le.0996,\quad Q=q r,\quad
     x=\log_N(D/Q)=s_I+t,\quad .003\delta<t\le.005\delta ,\\
     h=bQ,\qquad n=h f,\qquad P^-f>Z,\quad \mu^2(n)=1 .
 \end{gathered}                                                        \tag{2}
~~~
Then $`0<x<d_b`$, $`.4003<\nu(r)<.4009`$ eventually and $`D/b<Q<D`$. There is no conditioning on even or odd rank of f. Impose the genuine exclusion

~~~math
        \nexists\, q'\in\{q,r\},\ j\mid f:\qquad D/b<q' j\le B.      \tag{3}
~~~
This costs a whole b window, not a separate union bound over its $`2^{k+1}`$ divisors. Define $`\mathcal V_{\alpha,+}`$ by even $`|I|`$ and $`\mathcal V_{\alpha,-}`$ by odd $`|I|`$.

To check the divisor calculation, every divisor of n is a product of a divisor of b, a divisor $`Q'`$ of Q, and $`j\mid f`$. A proper nonempty $`Q'`$ cannot contribute to the strip by (3); at the prefix at B, it either allows every divisor of b, with sum zero, or none. For $`Q'=Q`$ and $`j>1`$ the product already exceeds B, since $`\sigma>\delta+x`$. For $`Q'=1`$ and proper $`j\mid f`$, we have

~~~math
                bj\le N/(QZ)<D,\qquad
             N/(DQZ)=\ell^{2A}N^{2\delta+x-\sigma}=o_\eta(1).
~~~
For $`Q'=1,\ j=f`$ the two thresholds on divisors of b are

~~~math
     \nu(D/f)=d_b-x-2\delta+e_n,\qquad
     \nu(B/f)=d_b-x-\delta+e_n,\qquad
     e_n=\log_N(B^2/n)=o_\eta(\delta).
~~~
Both lie strictly below $`s_{I^c}`$ and within $`3\delta`$ of it, since $`d_b-x=s_{I^c}+d_0-t`$. The complement $`I^c`$ is also isolated. Therefore **no** divisor of b has exponent between these thresholds. The sum up to either threshold is zero, because each possible pair $`b_J,b_J b_0`$ is included together or excluded together.

For $`Q'=Q,\ j=1`$ the thresholds are $`x,x+\delta`$. Isolation allows precisely one divisor of b between them, namely $`b_I b_0`$. At $`x+\delta`$ the two members of every pair are again included or excluded together. We have proved

~~~math
       M(n)=U(n)=0,\qquad d_*=Q b_I b_0
             \text{ is the only divisor in }(D,B].
~~~
All factors of m and n are above Y. Every divisor of $`d_*`$ below the .099 cap is made of primes of b and therefore has exponent at most $`a<.084`$ eventually. Thus no single-slot deletion applies. In either of HG's two-factor tests both selected factors would have exponent below .100 and would have product dividing $`qb`$. But $`\nu(qb)\le.0996+a<.1`$ eventually. This excludes both alternatives in $`\Xi`$. Consequently $`\widehat C(n;m)=\mu(d_*)=(-1)^{1+|I|}`$ and $`\mathcal J(m,n)=6(-1)^{|I|}`$ on these **whole pairs**.

Uniqueness follows from n: the complete product through Z is b, which fixes $`b_0,b_1`$; the part above Z of the unique $`d_*`$ gives $`Q`$, fixing q,r, and $`d_*/(Qb_0)`$ fixes I. Across the three choices of $`\alpha`$ the k intervals are disjoint for small $`\eta`$ because $`R=(.999-\alpha)L-\log(100M_*)`$. In particular $`1.43(.999-.330)<1.41(.999-.316)`$, and both are well below $`1.41(.999-.001)`$. If the old unordered test is imposed as well, every b prime has exponent below $`\tau=10^{-8}/((K+1)(1+L))`$ eventually for fixed K, and $`k>.9 L`$ eventually in all three families. Hence the count after subtracting K exceeds $`.8 L`$; either it exceeds L or its cost exceeds $`.8(1+\log(4/.8))L>.997L`$. The count test cannot delete n, and m has no narrow witness.

## 3. Mass of the two sorts of labels

Let

~~~math
 \mathcal S=\sum_{\substack{k\ {\rm odd}\\1.41R\le k\le1.43R}}
   \frac1{k!}\int_{\substack{M_*\delta<u_i\le a/100\\\sum u_i\le a/2}}
      \#\{I\text{ isolated}\}\prod_i\frac{du_i}{u_i}.
~~~
The contribution of each parity of $`|I|`$ is exactly $`\mathcal S/2`$ by complementation, since k is odd. With $`c=1.42`$ put

~~~math
          s_-=c+1.41\log(2/c),\qquad s_+=c+1.43\log(2/c).
~~~
The bounds needed are

~~~math
                   .4 e^{s_-R}\le\mathcal S\le e^{s_+R}.             \tag{4}
~~~
For clarity, take the Poisson process of intensity $`c\,du/u`$ on this interval and put each atom independently in I with probability $`1/2`$. Its count has mean $`cR`$, so is odd with probability $`(1-e^{-2cR})/2`$ and outside the two count bounds with probability $`o(1)`$ by Chebyshev. The total-size cut fails with probability at most $`2c/100`$. The isolation proof of IP §3 is unchanged: for $`B_j=2^j M_*\delta`$ the counts through $`2B_j`$ are all at most $`1.44(j+1)\log 2+3000`$ except with probability at most

~~~math
     e^{-30}\sum_{j\ge0}2^{-(j+1)(.0144-c(e^{.01}-1))}<.01
~~~
by the exponential moment at .01. Subject to these bounds, failure of isolation has probability at most

~~~math
      \frac{10c\,2^{3000}}{M_*}\sum_{j\ge0}2^{1.44(j+1)\log 2-j}<.01.
~~~
Indeed insert the largest differing atom between I and a competing subset into its dyad $`(B_j,2B_j]`$, with density $`c\,du/u`$ (the number of choices cancels the extra factorial in the Poisson series). All other differences form a subset of the remaining small atoms with signs fixed by their I marks. Each such subset forbids length at most $`10\delta`$ of the inserted variable. These unconditional error bounds suffice even with the odd-count requirement. On the event that the count, total and isolation tests hold, the factor $`(2/c)^k`$ is between $`(2/c)^{1.41R}`$ and $`(2/c)^{1.43R}`$. Multiplying its restricted expectation by $`e^{cR}`$ proves (4).

Let $`\Sigma_\pm`$ be the limiting harmonic sums $`\sum 1/h`$ over either parity's labels in (2), before any condition on f. At fixed $`\eta`$ those limits follow from reciprocal PNT on the distinct prime slots: the rank is bounded, each endpoint is a positive power and there are only finitely many linear comparisons. Repetitions have vanishing harmonic mass, and the unordered $`b_1`$ slots give exactly $`1/k!`$. In particular the fields of exponents in (4) are limits of real label sums. A given h already recovers all labels: b is its part through Z, the two larger prime ranges are disjoint, and x determines at most one isolated I.

For fixed b, q and I the r interval has exponent length $`.002\delta`$ with density $`1/\nu(r)`$ bounded above and below and with bounded first derivative. Complementing I moves its interval by at most $`a`$. The reciprocal masses of $`b_0`$ and q are fixed positive constants. It follows that, with uniform constants,

~~~math
        \Sigma_\pm\asymp\delta\mathcal S,\qquad
        |\Sigma_+-\Sigma_-|\ll a\delta\mathcal S .                   \tag{5}
~~~
The last comparison is between **all** complementary choices, not an assumption about the signs on a typical integer.

## 4. Actual reflected products

Before imposing (3) let $`\mathcal N_\pm`$ count tuples passing all other tests with $`F(N-hf)=1`$. We claim

~~~math
     \frac{\mathcal N_\pm}{H}
          =\frac{e^{-\gamma_E}c_F}{2\sigma}\Sigma_\pm
                     (1+O_j(\eta^j))+o_\eta(1)\qquad(j>0).           \tag{6}
~~~
Here $`\gamma_E`$ is Euler's constant. The error in this formula is for each nonnegative mass. First remove actual common-prime and square exceptions, using $`O(N\ell/w)`$ rows before divisor powers, since all factors exceed w. Sieve f to Z away from primes of $`hN`$ using upper and lower grouped orders $`2\lfloor10^{-6}/(100\sigma)\rfloor+2i`$ and the adjacent lower orders on the logarithmically halved groups. The level exponent is at most $`.04\cdot10^{-6}+6\sigma<10^{-7}`$ eventually. The model error is at most a constant times the sum of $`e^{60}20^{k_i+1}/(k_i+1)!`$ with these upper orders $`k_i`$, hence $`O_j(\eta^j)`$ for all j since $`\sigma=\eta^{.0005}`$. An omitted prime of h on f gives a square; a prime of N would also divide the reflected F row. These are among the real exceptions above.

For every progression $`m\equiv N\bmod h c'`$ with this auxiliary modulus $`c'`$, use SW §3's actual application of [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) with first modulus factor $`b r c'`$ and second q. The left first sequence is the product of the two largest primes of m, of exponent in $`[.4145,.4155]`$; its Siegel–Walfisz condition, the interval subdivision, and the complementary three-slot sequence are precisely SW's. Since $`D<h\le B N^a`$, the total modulus has exponent $`.5+\Delta`$ with $`|\Delta|<10^{-6}`$ eventually even under dyadic rounding. For $`z_q`$ its second-factor exponent and sufficiently small fixed $`0<\epsilon_M\le10^{-5}`$, the three checks are

~~~math
 3.5+7\Delta+5z_q<4-10\epsilon_M,\qquad
 .5+3\Delta-z_q+\epsilon_M<.401,\qquad
 .5+z_q-\Delta-\epsilon_M>.59 .
~~~
The first residue N is independent of q. The primes of the modulus above Z determine $`q,r`$; the product b is chosen among the divisors on primes above w, with at most $`2^{1/\eta}`$ choices at fixed $`\eta`$, then $`c'`$ and I are fixed. This multiplicity is used only against the arbitrary logarithmic saving in the discrepancy, **not** in the main term or its relative error. The coprimality removal in the principal F term is unchanged from SW since every prime of F exceeds $`N^{.187}`$. Restoring labels with a prime of N above w only in the model costs $`o_\eta(1)`$ in harmonic mass. The survival including $`1/\varphi(h)`$ is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(h\sigma\ell)`$ as in SW. This proves (6) with the indicated one-orientation constant.

We next bound the actual labels failing (3). For $`q'\in\{q,r\}`$ and $`f=j l'`$ the possible j satisfy

~~~math
              D/(b q')<j\le B/q',\qquad
                    N/(2 h j)<l'\le 3N/(4 h j).
~~~
Both j and the lower endpoint for $`l'`$ exceed $`N^{.09}`$ eventually, since q and r exceed $`N^{.0992}`$ and $`h\le BN^a`$. The j range has ratio $`b N^\delta\le N^{2a}`$. At most $`7a\ell`$ dyads of Z-rough reciprocal mass at most $`32/\log Z`$ each, by the prime extraction in SW §4, give a cost at most $`300a/\sigma`$. For each fixed $`h,j`$ sieve $`l'`$ to Z and $`N-hjl'`$ to $`N^\zeta`$ with $`\zeta=.0001`$. Omitting primes of $`hj`$ on the coprime rows has relative cost $`1+o_\eta(1)`$; roots coalesce at primes of N. The same upper orders $`200+2i`$ as in SW give level $`N^{406\zeta}=N^{.0406}`$, with rounding negligible uniformly against $`N/(hj\ell^2)`$. Thus the count is at most

~~~math
          100\,\mathfrak S(N)N/(hj\sigma\zeta\ell^2)
~~~
for a fixed $`h,j`$. Including both choices of $`q'`$ and the factor 2 in the normalization, the excluded mass is

~~~math
           O\left(\frac{\Sigma_\pm}{\sigma}\frac a\sigma\right)
                         +o_\eta(1)
~~~
after division by H. All constants here are uniform; there was **no** sum over the divisors of b after fixing h. Good labels count pairs without multiplicity by §2. Combining with (6) yields

~~~math
         D_{\alpha,\pm}=
            \frac{e^{-\gamma_E}c_F}{2\sigma}\Sigma_\pm
                             (1+O(a/\sigma))+o_\eta(1).             \tag{7}
~~~

## 5. Exponents and what cancels

Equations (4)–(7) prove

~~~math
 \begin{split}
  D_{\alpha,\pm}&\gg_{\rm ls}\eta^{-d_\alpha},\qquad
     d_\alpha=(.999-\alpha)s_--.999+.0005,\\
  |D_{\alpha,+}/D_{\alpha,-}-1|&\ll_{\rm ls}\eta^{\alpha-.0005},\\
  |D_{\alpha,+}-D_{\alpha,-}|&\ll_{\rm ls}\eta^{e_\alpha},\qquad
     e_\alpha=.999-(.999-\alpha)s_++\alpha-.001.
 \end{split}
~~~
Here $`s_-=1.90291133\ldots`$ and $`s_+=1.90976114\ldots`$. In order, the three lower exponents exceed $`.90060,.30118,.27454`$; the last two absolute-error exponents exceed $`.00963,.05037`$. This proves (1). In particular the third pair of sets has signed total within WP's original error even though its two unsigned parts separately grow as a power. For each fixed $`\eta`$ all statements are about actual pairs with sum the given N, not equilibrium frequencies of an auxiliary process. The lower bound holds because the progression estimate is paid at fixed $`\eta`$ and the only deteriorating uniform errors are explicitly bounded in (6)–(7).

These are amounts within a **single** signed comparison, not extra main terms. Pointwise on all these witnesses $`U(n)=0`$; their signs come from a genuine surviving strip, and no simultaneous nonzero odd-rank assertion or lower bound on the complementary sum is implied.
