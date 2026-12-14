# The logarithmic obstruction already occurs on retained, genuinely composite pairs

Use [PO](prefix-log-obstruction.md), [CT](chebyshev-right-thinning.md) and [US](unit-prime-shoulder.md). The price in this note is one of the actual **positive** product costs, not a reflected-prime price and not a lower bound on a signed difference.

## 1. Uniform statement

Write $`\ell=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2\ell^2)`$, with even N. Use PO's small $`\eta,\ L=\log(1/\eta),\ \delta=\eta^{.999},\ w=N^\eta,\ \rho=\mu^2 1_{P^->w},\ B=\sqrt N/\ell^A,\ D=B/N^\delta,\ D\le D'\le\sqrt N`$. Let

~~~math
  F(n)=\rho(n)\sum_{\substack{d\mid n\\d\le D'}}\lambda_d,\qquad
       \lambda_1=1,\qquad \lambda_p=-1\quad(N^{1/4}<p\le D,\ p\text{ prime}).
~~~
The other real coefficients may be arbitrary, unbounded, and dependent on N. The displayed conditions follow just from matching the quarter-rough prime and two-prime rows as in PO §1. The result applies to QR's G by PO §5.

Put $`s=1/324`$ as in CT. Use the following subfamily $`\mathcal A`$ of **actual** pairs $`n+m=N`$:
* $`N/4\le n\le N/3`$, n squarefree, $`w<P^-n\le N^{1/4}`$, and n has no divisor in $`(D,B]`$;
* m is squarefree, $`P^-m>N^s`$, m has a prime divisor of exponent in $`(.004,.005]`$, and m has no divisor in $`(D,B]`$.

Then for all sufficiently small $`\eta`$ and all sufficiently large N depending on $`\eta`$, with thresholds independent of the coefficients,

~~~math
                     \boxed{\displaystyle
             \mathcal C:=\frac1H\sum_{(n,m)\in\mathcal A}|F(n)|
                                      \gg L.}                      \tag{1}
~~~
Both integers are composite. These pairs necessarily survive the two ordered US exclusions and the right cutoff. They have $`J_0(m)=1,\ \Theta(m)=0,\ W(m)=1`$: the displayed marker excludes a prime and $`S_B`$, and there are no CT band primes at all. Thus (1) holds inside either the ordinary positive product or its CT thinning. In particular whenever $`A',B'\ge0`$ have difference $`A'-B'=F-Q`$ on the crossing, the two positive products for $`A'`$ and $`B'`$ **together** cost $`\gg LH`$, even restricted to $`\mathcal A`$, since $`Q=0`$ there. This does not give the separate lower bound for either sign on its own.

## 2. Two estimates with a fixed integer coefficient

The first estimate supplies a free prime. Take any squarefree a with $`P^-a>w,\ (a,N)=1`$, including 1, and $`a\le N^{.50002}`$. Uniformly in a there are

~~~math
        \gg\frac{\mathfrak S(N)N}{a\ell^2}                         \tag{2}
~~~
primes q with

~~~math
   N/(4a)<q<N/(3a),\quad(q,aN)=1,\qquad m=N-aq
~~~
satisfying all the m conditions of §1 **except** the strip exclusion. The coefficient in (2) is absolute. In particular no distribution theorem with a short average over a is needed.

Indeed choose a prime marker r with $`.004<\nu r\le.005,\ (r,aN)=1`$, and require $`r\mid N-aq`$. Sieve $`N-aq`$ to $`N^s`$, omitting primes of aN. For q as in (2) those omissions cost nothing. The actual residue on q for each modulus rc is $`N\bar a\bmod rc`$. Use logarithmically halved bands through $`N^s`$ with even orders $`26+2i`$ and the adjacent lower corrections. For a direct check of the constants, take a sufficiently large absolute $`R_0`$ and include the primes up to $`R_0`$ exactly. The sum of $`1/(p-1)`$ for the primes $`p>R_0`$ in any one band is at most 1 by the reciprocal prime theorem, since the upper endpoint is the square of the lower endpoint (use $`(R_0,R_0^2]`$ for a truncated band crossing the cut). The inverse survival is at most $`e^2`$ per such band. The sum of relative gaps between the two adjacent Bonferroni sums is at most $`e^2\sum_{i\ge0}1/(27+2i)!<.01`$. The product of the upper brackets minus the sum of each local gap times the other upper brackets is therefore a lower bracket with main term at least .99 times the product of the actual local survivals. Here and below these numerical losses may be enlarged harmlessly.

The exponent of rc is at most

~~~math
        .005+(2\cdot26+6)s+o(1)<.19.
~~~
The unique prime in the marker interval determines r, all primes of c are below the marker interval, and the exact part costs a fixed factor. Ordinary prime Bombieri–Vinogradov, with the maximum over unit residues and interval endpoints at scale $`N/a\ge N^{.49998}`$, covers these moduli with arbitrary logarithmic saving. The bracket multiplicity is at most logarithmic. The main survival on q is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(s\ell)`$, as in US §3: omission of the additional primes of a above w costs $`o_\eta(1)`$ relatively. The marker rates sum to $`\log(.005/.004)+o_\eta(1)`$. The restrictions on q dividing aN cost at most $`O(\ell)`$ prime choices, with marker multiplicity at most 250 per m. Dividing the marked count by 250 is sufficient.

It remains to exclude repeated primes in m uniformly for this possibly **long** a. A prime $`r'>N^s`$ dividing m twice is coprime to a. For $`r'\le N^{.4}`$ count the single class on q modulo $`r'^2`$; the total is $`O((N/a)N^{-s}+N^{.4})`$. For $`r'>N^{.4}`$ write $`m=k r'^2,\ k\le N^{.2}`$. Since $`(k,a)=1`$, the congruence $`r'^2\equiv N\bar k\bmod a`$ has $`O_\eta(1)`$ roots by squarefreeness and roughness of a. Counting $`r'\le\sqrt N`$ gives $`O_\eta(N^{.2}(1+\sqrt N/a))`$ such integers, also negligible against $`N/(a\ell^2)`$ uniformly. This proves (2).

For the second estimate take $`0<V\le10^{-5}`$ in our dyadic family below and $`t\le N^{.5-3V}`$ squarefree with $`P^-t>w,\ (t,N)=1`$, including 1. The number of integers r with

~~~math
    N/4\le tr\le N/3,\quad (r,N)=1,\quad P^-r>N^{5V},
    \quad P^-(N-tr)>N^s,\quad d\mid N-tr
       \text{ for some }D<d\le B
~~~
is at most

~~~math
                    \ll\frac{\mathfrak S(N)N}{t\ell^2}
                                      \frac{\delta}{V^2}.          \tag{3}
~~~
Indeed any such d is coprime to tN and $`P^-d>N^s`$. Fix d. The progression on r has length $`O(N/(td))`$. Sieve r and $`(N-tr)/d`$ to $`N^{V/10000}`$. Off primes of tdN there are two distinct roots; at primes of N they coalesce, and omission of primes of td costs only $`1+o_\eta(1)`$. The upper grouped bracket as above with orders $`2000+2i`$ gives

~~~math
           \ll \frac{\mathfrak S(N)N}{td(V\ell)^2}
                                + O_\eta(N^{.401V+o(1)}).
~~~
For example above a fixed small-prime cutoff the band rate sums are at most 2 and inverse survivals at most $`e^4`$; the factorial gaps are negligible. Here $`(2\cdot2000+6)V/10000<.401V`$. The total rounding is negligible since there are at most $`N^{.5}`$ moduli d and $`N/t\ge N^{.5+3V}`$. Finally $`\sum_{D<d\le B,\ P^-d>N^s}1/d\ll\delta`$ for large N at fixed $`\eta`$: extract one prime $`>N^s`$ and sum its reciprocal over a translated log-exponent interval of length $`\delta`$, at cost $`O_s(\delta)`$ uniformly by the reciprocal prime theorem. The other reciprocal factor is bounded by the Euler product with fixed s. This proves (3), with all rounding absorbed into a uniform inequality **before** multiplication by any unbounded row weight.

## 3. The genuine copying rows

Use dyadic $`V=2^j\delta,\ j\ge0`$ with

~~~math
          \delta^{1/4}\le V\le 10^{-5},
~~~
and let $`V_*`$ be their smallest element. There are still $`\asymp L`$ such values. Put

~~~math
        \mathcal B=\sum_{\substack{t\le N^{.5-3V_*}\\(t,N)=1}}
                                      |F(t)|/t.
~~~
We claim

~~~math
                         \mathcal B\ll 1+\mathcal C .               \tag{4}
~~~
The unit contributes 1. For $`t>1`$ with a nonzero summand, t is squarefree w-rough. Also $`P^-t\le N^{1/4}`$: otherwise t must be a single prime below D and $`F(t)=0`$. Apply (2) with $`a=t`$. Then $`q>\sqrt N,\ n=tq`$ and $`F(n)=F(t)`$. Each divisor of n is either at most $`t<D`$ or greater than $`\sqrt N>B`$, so there is no left strip hit. Every offending m with a strip hit is counted by (3) with $`V=V_*`$, taking $`r=q`$. Its upper cost divided by (2) is $`O(\delta/V_*^2)=O(\delta^{1/2})`$, less than half for sufficiently small $`\eta`$. Thus the surviving q actually place n in $`\mathcal A`$, and q is uniquely recoverable as the prime above the square root. Multiplication by $`|F(t)|`$, summation and normalization by H give (4). In particular all these copying rows have a strictly positive unit charge from $`WJ_0`$.

## 4. The other direction and the signed cofactor

For each V let $`\mathcal V_V`$ consist of squarefree v coprime to N with

~~~math
       .5+1.25V<\nu v\le.5+1.75V,\qquad P^-v>Z=N^{5V}.
~~~
Its reciprocal mass is bounded below by an absolute positive constant. Indeed each full dyadic interval in this range contributes $`\gg1/(V\ell)`$ as in PO (3), by the grouped bracket at auxiliary exponent $`4006\cdot5V<.201`$. The fixed-$`\eta`$ cost of removing prime factors of N above Z, and squares, is negligible uniformly. There are $`\gg V\ell`$ full dyads. The part of $`\mathcal V_V`$ with $`P^-v>N^{1/4}`$ has reciprocal mass $`O(V)`$ by an upper sieve to a fixed small power on each dyad. Such v have at most two factors. If v is prime then $`F(v)=1`$; if it is a product of two primes, each is at most $`N^{.25+1.75V}<D`$, and $`v>D'`$, so $`F(v)=-1`$. In particular the contribution to $`\sum |F(v)-1|/v`$ of this part is $`O(V)`$ **regardless of the unspecified coefficients**. Write $`\mathcal V_V^c`$ for the other v, those with $`P^-v\le N^{1/4}`$.

Every proper divisor t of any such v is $`\le v/Z<N^{.5-3V}<D`$. By PO (4),

~~~math
                    F(v)=-\sum_{\substack{t\mid v\\t\le D'}}
                                      F(t)\mu(v/t).                \tag{5}
~~~
We use this formula in two different ways. First, in the signed reciprocal mean, write $`v=t u`$, $`y=.5-\nu t`$, so $`y\ge3V`$. For any allowed t the u sum is over

~~~math
      y+1.25V<\nu u\le y+1.75V,\qquad u>1,\ P^-u>Z,\ (u,tN)=1,
~~~
with weight $`\mu(u)/u`$. Its absolute value is $`O(V/y)`$ by partial summation in PO (2). In detail the endpoints contribute $`O(1/(y\ell))`$; the integral is bounded by a constant times $`\int_{y+1.25V}^{y+1.75V} dx/x`$. An endpoint below Z contributes zero on that part, and in the coprimality test only factors of $`tN`$ above Z need be used. We obtain

~~~math
 \begin{split}
  \sum_V\left|\sum_{v\in\mathcal V_V}F(v)/v\right|
       &\ll\sum_V\sum_{\substack{t\le N^{.5-3V}\\(t,N)=1}}
               \frac{|F(t)|}{t}\frac{V}{.5-\nu t}\ll\mathcal B,\\
  L&\ll 1+\mathcal B+
               \sum_V\sum_{v\in\mathcal V_V^c}\frac{|F(v)-1|}{v}.   \tag{6}
 \end{split}
~~~
The first bound uses $`\sum_{V\le y/3}V/y\le2/3`$. The second uses the actual reciprocal lower bound on the **full** $`\mathcal V_V`$ and then the $`O(V)`$ exception just proved. In particular no short Möbius sum with a quarter-roughness exception inserted is being assumed.

## 5. The bad m rows with arbitrary weights

For fixed $`v\in\mathcal V_V^c`$ apply (2) with $`a=v`$, calling the free prime p. Every such p has

~~~math
          V\le x_p=.5-\nu p<2V,\qquad N^{1/4}<p\le D
~~~
for sufficiently large N at fixed $`\eta`$. The only divisor of $`n=pv`$ involving p and not exceeding $`\sqrt N`$ is p, since $`pZ>\sqrt N`$. The proper divisors of v are below D and v itself is above the square root. Consequently there is no left strip hit, and **exactly**

~~~math
                           F(n)=F(v)-1 .
~~~
With the m strip ignored for the moment, (2) therefore supplies normalized cost at least a fixed positive constant times $`\sum_{v\in\mathcal V_V^c}|F(v)-1|/v`$. The assignments over all bins have multiplicity at most two on the same n, since each selected p exceeds $`N^{.49}`$ and its bin and v are then determined.

We must still subtract the strip failures on m. It is not legitimate to multiply an unweighted exceptional count by a uniform bound for F. Instead, use (5) a second time, now absolutely:

~~~math
            |F(v)-1|\le1+\sum_{\substack{t\mid v\\t\le D'}}|F(t)|.
~~~
The unit $`F(1)=1`$ can absorb the initial 1 with multiplicity two. Fix one t on the right and put $`r=pv/t`$. We have $`P^-r>Z`$, $`(r,N)=1`$, $`t\le N^{.5-3V}`$, and $`m=N-tr`$. For fixed t,r there are at most two possible marked primes p again by their size, and each then fixes v. Dropping all the other restrictions, any strip failure is counted in (3). Its total normalized cost in this bin is therefore

~~~math
                 \ll\frac{\delta}{V^2}
                    \sum_{\substack{t\le N^{.5-3V}\\(t,N)=1}}
                            \frac{|F(t)|}{t}
                 \le O(\delta/V^2)\,\mathcal B .
~~~
In total $`\sum_V\delta/V^2\ll\delta^{1/2}`$. The surviving rows are in $`\mathcal A`$, proving

~~~math
               \sum_V\sum_{v\in\mathcal V_V^c}\frac{|F(v)-1|}{v}
                          \ll \mathcal C+\delta^{1/2}\mathcal B .
~~~
Equations (4) and (6) now give $`L\ll 1+\mathcal C`$, which proves (1).

**Limits.** This rules out a small absolute positive-product budget for a single linear divisor prefix preserving the displayed quarter-rough endpoint values. Both original exclusions have been avoided by actual strip absence, not inferred from a signed deletion of a set of unknown absolute weight. The lower bound need not survive nonlinear whole-row or sign-bin thinning. Even inside the linear class, no deduction here bounds the difference of the positive and negative ledgers away from zero.

