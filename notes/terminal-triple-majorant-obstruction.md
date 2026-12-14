# A pointwise single-arm obstruction on the surviving terminal triple

This result concerns the empty-profile term in HP = [the high-gap profile sign law](high-gap-profile-sign.md). It rules out a particular way to sign that term: ordinary divisor weights up to the true cutoff, with a pointwise inequality imposed before using the large-prime structure of the reflected integer. The coefficients can be target-dependent and need not be multiplicative, sign-definite or regular as functions of their indices. It is **not** a bound for the true signed term itself.

## 1. Claim

Use the even target $`N`$, $`\ell=\log N,\ l=\log\ell`$, the strict halves $`J_-,J_+`$ of
$`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, and one orientation $`m\in J_-,\,n=N-m\in J_+`$. Set

~~~math
 H=\mathfrak S(N)N/(2\ell^2),\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                     \prod_{p\nmid N}(1-1/(p-1)^2),
 \qquad [G,F]=\sum_{m\in J_-}G(m)F(N-m).
~~~
Take $`B=\sqrt N/\ell^A`$ with fixed $`A\ge10^6`$, $`\sigma=\eta^{.9995},\ Y=N^\sigma,\ \epsilon=\eta^{.6}`$. Fix sufficiently small positive $`\eta`$ first, let $`N\to\infty`$ through even numbers, then send $`\eta\downarrow0`$. Use $`P`$ for the prime indicator and $`S_B`$ for the squarefree two-prime indicator with both factors above B. The true left test from HP (3) is

~~~math
   X(m)=P(m)-T_Y(m),\qquad
   T_Y(m)=1_{P^-m>Y}
       \left(P(m)+S_B(m)-\mu^2(m)\sum_{\substack{d\mid m\\d\le B}}\mu(d)\right)_+ .
~~~
Thus $`T_Y=L_1|T|`$ there, not the negative part of a prefix at a smaller cutoff. The right test $`F_*(n)`$ in that equation is equivalently the indicator of **three distinct primes all below $`N^{.4+\epsilon}`$** in $`J_+`$. In fact a larger-than-square-root prime on the specified gap would have its nontrivial complement below B, and then the tested sum would be zero. Otherwise the gap puts every prime below $`N^{.4+\epsilon}`$, all pairs above $`\sqrt N`$, and the true value is $`-2`$. Conversely those three-prime rows have exactly the specified gap and value.

For fixed $`C\ge0`$ and fixed $`D_0\ge1000`$, put $`Z=\ell^{D_0}`$ and consider

~~~math
       \mathcal A(m)=\mu^2(m)\sum_{\substack{d\mid m\\d\le B}}a_d ,
        \qquad a_d\in\mathbb R,\quad |a_d|\le\eta^{-C}\tau_2(d)^2 ,
~~~
where $`\tau_2`$ is the number of divisors. Only squarefree indices matter. Suppose just that

~~~math
      \mathcal A(m)\ \ge\ X(m)
  \quad\text{for squarefree }m\in J_- \text{ with }P^-(N-m)>Z.      \tag{1}
~~~
In particular a pointwise upper comparison on the whole left arm satisfies this hypothesis. Then, uniformly over these choices of coefficients,

~~~math
 \boxed{\displaystyle
       \liminf_{\eta\downarrow0}\liminf_{2\mid N\to\infty}
                             [\mathcal A,F_*]/H\ \ge\ 10^{-6}.}     \tag{2}
~~~
Consequently an upper bound of $`o(H)`$ for $`[P,F_*]-[L_1|T|,F_*]`$ cannot result just from (1) followed by an accurate evaluation against the actual terminal column. Condition (1) does **not** only test rows where $`F_*(N-m)=1`$; it allows small-prime information about the reflected integer, but not the full three-prime condition as a restriction on the comparison. A further roughness projection on $`\mathcal A`$ outside the displayed divisor sum is not part of the assertion.

## 2. A positive model that is exact for these averages

Write $`V_0(z)=\prod_{p\le z}(1-1/p)`$ and set

~~~math
       W(m)=1_{P^-(N-m)>Z}/V_0(Z),\qquad
       b_*=\frac{\ell}N\sum_{n\in J_+}F_*(n),\qquad
       Q_N=\frac{\ell}{\mathfrak S(N)|J_-|}
                           \sum_{m\in J_-}\mathcal A(m)W(m).
~~~
We first prove, without (1),

~~~math
             [\mathcal A,F_*]/H=2b_* Q_N+o_\eta(1).               \tag{3}
~~~
All small-oh estimates in N are uniform in the allowed coefficients at fixed parameters. Here $`b_*\ll1`$ by fixed-rank prime counting and $`\liminf_N b_*>10^{-3}`$ uniformly for small $`\eta`$. For the latter choose the first two ordered prime exponents in $`(.30,.31]`$ and $`(.32,.33]`$; the last exponent is between $`.36-o(1)`$ and .38. Prime counting on the last interval for the product to be in $`J_+`$, then two reciprocal prime sums, gives a lower bound in the limit of $`\log(31/30)\log(33/32)/(2\cdot.38)>10^{-3}`$.

For clarity the ordinary distribution estimate needed here is

~~~math
 \sum_{v\le\sqrt N/\ell^{10^5}}\max_{(a,v)=1}
 \left|\sum_{n\equiv a\ (v)} F_*(n)
          -\frac1{\varphi(v)}\sum_{(n,v)=1} F_*(n)\right|
                                      \ll N\ell^{-1000}.            \tag{4}
~~~
It follows by the interval-tree proof of the rough critical-strip comparison (3), with a logarithmic margin. Each prime is $`>N^{.19}`$ eventually. Take the largest prime x and the ordered product y of the other two. On each dyadic box $`xy\asymp N`$, $`X_1\asymp x,X_2\asymp y`$ satisfy $`N^{.19}\ll X_i\ll N^{.81}`$. Each y corresponds to at most one ordered pair, and its x range is a single interval. On each level of the dyadic interval tree the sums of squared norms over the disjoint x intervals are $`O(X_1)`$ for the prime coefficients and $`O(X_2)`$ for their y coefficients (at most two occurrences per y). In the ordinary character expansion write $`v=kh`$ with primitive conductor $`k\asymp R`$, retaining coprimality to h in both variables. By the multiplicative large sieve and Cauchy over characters and intervals the bound for this level at fixed h, including $`1/\varphi(kh)`$, is at most a constant times

~~~math
       \frac{1}{\varphi(h)}
         \left(\frac NR+N^{.905}+R\sqrt N\right).
~~~
For $`R>\ell^{1500}`$ the h sum, levels and dyadic choices cost $`O(\ell^{10})`$ in all. At the smaller nonprincipal conductors apply prime Siegel–Walfisz to the actual intervals, for fixed y, with saving $`\ell^{-5000}`$; at most $`\omega(h)\ll\ell`$ primes per interval are removed. This suffices for (4), including induced characters. The centered coprimality is retained.

To compare the two sides of (3), expand $`\mu^2(m)=\sum_{r^2\mid m}\mu(r)`$ up to $`R_0=\ell^{80}`$. On either side the discarded sum before normalization is bounded by

~~~math
 \ll_\eta (1+l)N\ell^7\sum_{r>R_0}\tau_2(r^2)^3/r^2
                 \ll_\eta (1+l)N\ell^7 R_0^{-1/2}.
~~~
Indeed $`\sum_{d\mid m}|a_d|\le\eta^{-C}\tau_2(m)^3`$, $`W\ll_{D_0}1+l`$, and the usual divisor power averages follow, for example, from $`\tau_2^j\le\tau_{2^j}`$. On either side one may ignore nonunit moduli $`v=[d,r^2]`$ with a prime in common with N. Such a prime must exceed Z on the support at hand and divide m. Majorize all weights by $`O_\eta((1+l)\tau_2(m)^4)`$, then sum over the $`O(\ell)`$ possible primes and their multiples, at cost $`O_\eta((1+l)N\ell^{16}/Z)`$.

Truncate also to $`\tau_2(d)^2\le\ell^{100}`$. The omitted part, using $`v\ge d`$, costs at most

~~~math
 O_\eta\left((1+l)N R_0\ell^{-100}
                      \sum_{d\le B}\tau_2(d)^4/d\right)
          =O_\eta((1+l)N\ell^{-4}),
~~~
sufficient even for the actual count divided by H. The retained $`v\le B R_0^2`$ are in (4); for fixed r each v arises from at most $`\tau_2(r^2)\le r^2`$ possible d. Thus applying (4) with these coefficients costs $`o_\eta(H)`$. The centered column sum may be replaced by its full count at the same precision: a common prime factor of n and v exceeds $`N^{.19}`$, so the count lost per v is $`O(N^{.81}\ell)`$ before the reciprocal totient and the permitted logarithmic factors.

On the model side for any retained $`(v,N)=1`$ the density of $`v\mid m`$ with weight W is

~~~math
 \frac1v\prod_{\substack{p\mid v\\p\le Z}}(1-1/p)^{-1}
         \big(1+O_M(\ell^{-M})\big)+O(N^{-1+o(1)})
       =\frac{1+O(\ell/Z)+O_M(\ell^{-M})}{\varphi(v)}
                                                   +O(N^{-1+o(1)}).
~~~
Indeed on $`m=vj`$ the primes of v cannot divide $`N-m`$; all other primes through Z remove one class. Apply ordinary Bonferroni brackets to order $`2\lceil1000 l\rceil`$ and one adjacent order. Their total level is $`Z^{O(l)}=N^{o(1)}`$; the factorial tail is smaller than any fixed power of $`\ell^{-1}`$, since $`\sum_{p\le Z}1/p=O_{D_0}(1+\log l)`$. This pays for all the preceding logarithmic multiplicities. Thus the two averages have exactly the same reciprocal-totient model, establishing (3). Neither positivity of the coefficients nor a hypothesis about individual reflected primes was used.

## 3. Realizing all the needed divisor inequalities

We use the following elementary uniform prime interval estimate. For integers $`1\le c\le N^{.51}`$ with $`P^-c>Z`$ (including 1), put

~~~math
       \Pi_W(c)=\sum_{\substack{r\ {\rm prime}\\N/(4c)<r<N/(2c)}}W(cr).
~~~
Then for large N

~~~math
      \frac{\mathfrak S(N)N}{8c\ell}
                \le \Pi_W(c)\le \frac{2\mathfrak S(N)N}{c\ell}.       \tag{5}
~~~
The primes r exceed Z. Every sieve prime $`t\le Z`$ not dividing N removes one invertible residue class from r, since $`t\nmid c`$. Primes of N impose no restriction. Use the two Bonferroni orders of §2, now with rates $`1/(t-1)`$ for $`t\nmid N`$, and ordinary prime Bombieri–Vinogradov at each endpoint. The moduli are squarefree products up to $`N^{o(1)}`$, counted once per bracket, and the endpoint is at least $`N^{.49}/4`$. The residue $`N\bar c`$ on each modulus is covered by the maximum over units, uniformly in c. The survival divided by $`V_0(Z)`$ is

~~~math
          \prod_{t\mid N,\ t\le Z}(1-1/t)^{-1}
          \prod_{t\nmid N,\ t\le Z}(1-1/(t-1)^2)
             =(1+O(\ell/Z))\mathfrak S(N),
~~~
with t running over primes. This times $`N/(4c\log(N/c))`$ gives (5) with room. In particular a prime divisor common to c and N **above** Z is no obstruction to (5); there is no comparison at a nonunit small residue.

For squarefree $`c\le B`$ let

~~~math
                  g(c)=\sum_{d\mid c} a_d .
~~~
For every such c with $`P^-c>Z`$ we have

~~~math
                    g(c)\ge0,\qquad g(1)\ge1.                       \tag{6}
~~~
Indeed (5) realizes $`m=cr`$ in the strict left interval, with $`W(m)>0`$. Here $`r>N/(4B)>B\ge c`$, including for c at its largest allowed size. This m is squarefree. If $`c>1`$, all its divisors contributing at B are precisely the divisors of c, so the ordinary Möbius sum vanishes and $`X(m)=0`$. For $`c=1`$ the row is prime. Apply (1). We will need (6) only for these c, not at any small nonunit c which might have no admissible continuation.

## 4. Positivity of a rough part of the model

Split $`Q_N`$ into $`Q_N^{\rm low}`$ on $`P^-m\le Y`$ and $`Q_N^{\rm high}`$ on $`P^-m>Y`$. On the low part $`X=0`$ for large N, so $`Q_N^{\rm low}\ge0`$ by (1), including the zero squarefree projection. On the high part there is a different positivity mechanism. We have

~~~math
   Q_N^{\rm high}
     =\frac{e^{-\gamma_E}}\sigma
       \sum_{\substack{d\le B\\P^-d>Y\\\mu^2(d)=1}}\frac{a_d}{d}
                    + O_{j,C}(\eta^j)+o_\eta(1)
                      \qquad(j>0),                                 \tag{7}
~~~
where $`\gamma_E`$ is Euler's constant.

To see (7), write $`m=d f`$ with $`P^-d>Y`$. Keep d squarefree and impose $`P^-f>Y`$ together with the small forbidden roots in W. The other squarefree tests cost $`o_\eta(1)`$ by the $`O(N/Y)`$ rows with repeated prime above Y and the maximal divisor bound. Through Z there are two forbidden roots on f, coinciding for primes dividing N. For $`Z<p\le Y`$ forbid just 0. The model survival before division by $`V_0(Z)`$ is $`\mathfrak S(N)V_0(Z)V_0(Y)(1+O(\ell/Z))`$. To control the error, apply the two-root logarithmically halved group brackets of the grouped two-root sieve §2 on f for each d. The orders $`2\lfloor .01/(100\sigma)\rfloor+2i`$ have total auxiliary level at most $`N^{.01}`$, and relative model error

~~~math
                 \ll\sum_{i\ge0} C_1^{k_i+1}/(k_i+1)!
            \quad(k_i=2\lfloor .01/(100\sigma)\rfloor+2i)
~~~
with absolute $`C_1`$, since the root counts are at most two and the local survival stays bounded away from zero in each group. One may split the signs first, or apply the bounds on every d and sum absolute errors. The total rounding is $`O_\eta(N^{.51+o(1)})`$ before division by $`|J_-|`$, and the absolute reciprocal coefficient mass is

~~~math
 \sum_{\substack{d\le B,\ P^-d>Y\\\mu^2(d)=1}}\frac{|a_d|}d
    \le\eta^{-C}\prod_{Y<p\le N}(1+4/p)
                   \ll \eta^{-C}\sigma^{-4}.
~~~
Thus after the $`1/\sigma`$ normalization the relative errors still have the asserted decay. Mertens gives (7).

The coefficients $`a_d`$ need not be nonnegative. Instead invert the actual sums $`g(c)`$ on the squarefree divisor lattice:

~~~math
 \sum_{\substack{d\le B,\ P^-d>Y\\\mu^2(d)=1}}\frac{a_d}{d}
   =\sum_{\substack{c\le B,\ P^-c>Y\\\mu^2(c)=1}}\frac{g(c)}c
           \sum_{\substack{r\le B/c,\ P^-r>Y\\(r,c)=1}}\frac{\mu(r)}r .
~~~
The inner sum is $`\varrho(\log_Y(B/c))+o_\eta(1)`$ uniformly in c, where $`\varrho`$ is the Dickman function. Indeed coprimality to c costs $`O_\eta(1/Y)`$ by the reciprocal mass bound for rough integers and $`\omega(c)\le1/\sigma`$. At fixed $`\sigma`$ the unsigned reciprocal prime-simplex limits in each rank are uniform in $`0\le t\le1/\sigma`$ at $`Y^t`$, by monotonicity and continuity (the unit is kept separately). Repeating prime factors costs $`o_\eta(1)`$. The alternating limit is

~~~math
 j(t)=\sum_{k\ge0}\frac{(-1)^k}{k!}\int_{\substack{x_i>1\\\sum x_i\le t}}
                                                    \prod_i dx_i/x_i .
~~~
The sum is finite; cancellation of one denominator on the boundary gives $`t j'(t)=-j(t-1)`$ above 1 with $`j=1`$ on $`[0,1]`$. In particular $`j=\varrho`$ is nonnegative by $`t j(t)=\int_{t-1}^t j(v)\,dv`$. Uniform small errors can be summed since $`\sum |g(c)|/c\ll \eta^{-C}\prod_{Y<p\le N}(1+5/p)`$ on these c. For $`B/Y<c\le B`$ the inner sum is exactly 1. Thus (6)–(7) imply

~~~math
 Q_N^{\rm high}\ \ge\
       \frac{e^{-\gamma_E}}\sigma
            \sum_{\substack{B/Y<q\le B\\q\ {\rm prime}}}
                                     \frac{g(q)}q
                 -O_{j,C}(\eta^j)-o_\eta(1).                       \tag{8}
~~~
Here it is harmless to keep only these prime terms, since $`B/Y>Y`$ eventually. This step is why the positive model on **all rough integers**, not just their prime subset, is needed.

## 5. The forcing dichotomy

Let $`\mathcal I`$ be the primes $`Y^{1/2}<p\le Y^{3/4}`$. If $`g(p)\ge1`$ throughout $`\mathcal I`$, keep the disjoint rows $`m=pr`$ counted by (5). They are in the low part, $`r>B`$ and $`\mathcal A(m)=g(p)`$. Thus

~~~math
        Q_N^{\rm low}\ge\frac{N}{8|J_-|}\sum_{p\in\mathcal I}1/p
                     \ge .09
~~~
eventually by the reciprocal PNT. Equation (8) bounds any negative contribution from the high part.

Otherwise choose **one** $`p\in\mathcal I`$ with $`g(p)<1`$, and write $`u=\log_Np`$. Consider primes q of exponent in

~~~math
             (.5-.45u,\ .5-.40u]
~~~
and primes r in $`(N/(4pq),N/(2pq))`$. The r exponents lie strictly between $`.5-.61u`$ and $`.5-.54u`$ for sufficiently large N, uniformly over these p at fixed $`\eta`$. Thus q and r lie in disjoint subintervals of $`(B/Y,B)`$. All three primes are distinct, at most B, and every pair product exceeds B. We have $`pq,pr\le N^{.51}`$. On every such row with $`W(pqr)>0`$, condition (1) gives

~~~math
             0\le \mathcal A(pqr)=g(p)+g(q)+g(r)-2g(1),
                     \qquad g(q)+g(r)>1 .                         \tag{9}
~~~
Here $`P^-(pqr)\le Y`$, so this inequality does not use a sign conjecture about triples.

To prevent a sparse set of available r from losing the bound, sum (9) with **the same weights W** in both directions. By (5) and the reciprocal PNT the total weight is at least

~~~math
        \frac{\mathfrak S(N)N}{8p\ell}\sum_q1/q
               \ \ge\ \frac{\mathfrak S(N)N}{8p\ell}\,.09u .
~~~
Indeed $`\log((.5-.40u)/(.5-.45u))\ge .1u`$, uniformly on this compact u interval at fixed $`\eta`$. For the upper bound on the weighted sum of $`g(q)+g(r)`$, first use (5) at $`pq`$; then reverse the summation for $`g(r)`$, bounding the eligible q by the full interval in (5) at $`pr`$. Both coefficients are nonnegative by (6). Since the two prime ranges are disjoint the result is at most

~~~math
       \frac{2\mathfrak S(N)N}{p\ell}
                     \sum_{\substack{B/Y<t\le B\\t\ {\rm prime}}}
                                                \frac{g(t)}t .
~~~
Consequently the prime sum in (8) is at least $`.09u/16>.0025\sigma`$. As $`e^{-\gamma_E}>1/2`$, the high part alone now gives a lower bound $`>.001`$ after the iterated limits. The low part is nonnegative. These two alternatives apply for each target separately. By (3) and the uniform lower bound for $`b_*`$, this proves (2) with room.

The conclusion is an obstruction for **pointwise majorants under (1)**. It does not preclude a comparison using cancellation within an actual family of reflected triples, an inequality with a separately estimated exceptional set, a genuinely different coefficient class, or additional information about the reflected large factors. In particular it does not decide the sign of the true $`X`$ pairing.
