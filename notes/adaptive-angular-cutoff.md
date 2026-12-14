# An adaptive angular cutoff for the actual high-gap strip

We use [WP](two-sided-profile-erasure.md), [HG](../PROGRESS.md#a-two-divisor-deletion-on-the-original-high-gap-strip), [MT](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip), [FT](full-tenth-sector.md) and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) (L). This is a signed deletion on WP (3), **after** imposing both of its actual roughness tests. It does not follow by restricting an earlier signed estimate to new pairs.

## 1. Statement

Use even $`N`$, $`\nu(v)=\log_N v`$, $`\ell=\log N`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series, $`J=[N/\ell^8,N-N/\ell^8]`$ on integers and its two strict halves. Let

~~~math
 B=\sqrt N/\ell^A,\quad D=B/N^\delta,\quad
 \delta=\eta^{.999},\quad \sigma=\eta^{.9995},\quad Y=N^\sigma,
 \quad\theta=\eta^{.9}\ \text{or}\ \eta^{.99},\quad \epsilon=\eta^{.6}.
~~~
Take $`N\to\infty`$ first at fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$; $`O_{\rm ls}`$ denotes an absolute bound in the first limsup uniform in the second parameter. Use WP's actual

~~~math
 \begin{gathered}
 M=\mu^2 1_{P^->N^\eta}\sum_{d\mid\,\cdot,\ d\le B}\mu(d),\qquad
 V=M-P-S_B,\qquad U=V-1_{J_-}\min(V,0),\\
 \gamma(m)=.5-\max_{q\mid m,\ q\le\sqrt N}\nu(q).
 \end{gathered}
~~~
Here $`P`$ denotes primes and $`S_B`$ products of two distinct primes both above B. Choose a strict half for the high endpoint $`m`$ and use $`n=N-m`$ in the other half. Only the following tests are changed:

* For $`.048<\gamma(m)\le.1-\epsilon`$ take the actual $`U`$ in the fixed and moving HG bins. For $`\gamma(m)>.1-\epsilon`$ use **only** HG's terminal right triple, i.e. $`m>N/2,\ \Omega(m)=3,\ U(m)=-2`$. The terminal five-prime strip already omitted by WP is not restored.
* Subdivide these original bins into $`I_i`$ of width at most $`\theta`$, also cutting at $`\Gamma=25/224`$. On the stated tests we may end the grid at $`.168`$: nonzero terminal triples have $`\gamma\le1/6+O(\log\ell/\ell)`$ since each factor is below $`\sqrt N`$ there and their product lies in J. Write $`G_i`$ for the indicated column restricted to $`I_i`$ on the chosen half, splitting signs if desired, $`b_G=(\ell/N)\sum_m G(m)`$. By [HG §2](../PROGRESS.md#a-two-divisor-deletion-on-the-original-high-gap-strip), $`P^-m>N^{.09}`$, $`|G_i|\ll1`$ and $`\sum_i b_{|G_i|}\ll1`$ on these tests. We may use either sign separately; in particular all estimates below permit independent phases outside the signed sums over each bin and sign. If an endpoint is shared it is assigned once.

The original strip on n requires $`\mu^2(n)=1,\ P^-n>Y`$ and counts with weight $`\mu(d)`$ each divisor $`D<d\le B`$ subject to the original absences:

1. For $`\gamma\le.098`$, no divisor of d has exponent in $`[a_o,b_o]=[\sup I_{\rm old}+10\theta,.099]`$. In the moving bins $`.098<\gamma\le.1-\epsilon`$, with $`t\le.1-\gamma<2t`$ as in MT, use $`[a_o,b_o]=[.1-t+10\theta,.1-t/2]`$. On the terminal triple this test is empty.
2. Require $`\neg\Xi(d)`$, where $`\Xi=\mathcal P_{2s}\lor\mathcal P_s^{>g}`$, $`s=\eta^{.19},\,g=\eta^{.20}`$. Here $`\mathcal P_\lambda`$ means that two coprime divisors of d have positive exponents $`u,v`$ satisfying

~~~math
      v-u\ge\lambda,\qquad u+v\ge.1+\lambda,\qquad v+.6u\le.1-\lambda,
~~~
and the superscript requires all their prime exponents above g.

Write $`C_i^o(n)`$ for this signed sum on its stated support, zero otherwise. For $`l_i=\inf I_i`$, put

~~~math
 \begin{split}
  a_i&=\sup I_i+10\theta,\qquad
  b_i=\min\{2l_i,\ (25/32+l_i)/4\}-10\theta,\\
  B_i&=\max(b_i,b_o) \quad\text{(use $b_i$ alone on the terminal triple)} .
 \end{split}                                                        \tag{1}
~~~
These are **exponents**, not moduli. The new coefficient $`C_i^a`$ is obtained from $`C_i^o`$ by requiring that d have no divisor with exponent in $`[a_i,b_i]`$. Equivalently its one-slot exclusion is $`[a_i,B_i]`$, since the new lower endpoint is no larger than the old one and the intervals overlap whenever the old one exists. We prove

~~~math
 \boxed{\displaystyle
 \sum_i\frac1H\left|
       \sum_{m+n=N}G_i(m)\big(C_i^o(n)-C_i^a(n)\big)\right|
                            \ll_{\rm ls}\eta^{.399}.}                \tag{2}
~~~
Thus the same replacement is allowed in the **negative** mixed terms of WP (3) on both orientations, leaving unchanged its $`U(m)U(n)`$ term, left prime payment, and other bins. No statement is made about the sign of the retained mixed terms.

There is a simpler real description up through $`\Gamma`$. For those bins one may replace the new one-slot absence by

~~~math
       \boxed{\qquad d=fR,\quad
             \nu(f)<a_i,\quad P^+f\le N^{B_i},\quad P^-R>N^{B_i}.\qquad}       \tag{3}
~~~
Here f is the whole product at or below the cutoff, including the possibility $`f=1`$. This last replacement costs only $`O_{\rm ls}(\eta^{.8})`$ **absolutely**, counting actual weighted divisor occurrences. In particular the exponent in the large part is nearly $`2\gamma`$ in place of a fixed tenth. Above $`\Gamma`$ we give an exact finite test instead of assuming (3).

## 2. A separated progression estimate on these very divisors

Let $`\mathcal E_i`$ consist of squarefree $`Y`$-rough d in the strip with both original absences and at least one divisor r with $`v=\nu(r)\in[a_i,b_i]`$. For each bin one has

~~~math
 \begin{split}
 \frac1H\sum_{m+n=N}G_i(m)\big(C_i^o(n)-C_i^a(n)\big)
   &=2 b_{G_i}\ell V_0(Y)\sum_{d\in\mathcal E_i}\frac{\mu(d)}d\\
   &\quad+O_j(b_{|G_i|}\eta^j)+o_\eta(1),\qquad
 V_0(Y)=\prod_{p\le Y}(1-1/p),                                      \tag{4}
 \end{split}
~~~
for every fixed positive j. The $`O_j`$ constants are independent of i and $`\eta`$. The assertion is **not** a summed absolute discrepancy bound for arbitrary masks on the complete moduli.

In the distribution step take the short variable to be the actual divisor $`q\mid m,\ q\le\sqrt N`$ of maximal size. It has exponent $`u=.5-\gamma`$. Use the three modulus slots

~~~math
                    q_1=d/r,\qquad q_2=r,\qquad q_3=c,             \tag{5}
~~~
where c is the auxiliary sieve factor of exponent at most $`\theta`$ on primes $`\le Y`$. The short and long lengths have product $`x\asymp m=N^{1+o(1)}`$. For the residue N, write $`\vartheta=7/32`$ in L's convention. The four conditions of L, Proposition 5.2, are satisfied with small theorem parameter $`0<\varepsilon_L<\theta/1000`$ sufficiently small. In detail the short length has exponent u, and at every nonempty dyad up to $`o_\eta(1)`$ in the exponents,

~~~math
\begin{array}{ll}
 \nu(Q_1)\le.5-v\le u-10\theta,
    &2u+\nu(Q_2)+2\nu(Q_3)\le1-2\gamma+v+2\theta\le1-8\theta,\\
 \vartheta+u+\nu(Q_1)+5\nu(Q_2)+2\nu(Q_3)
    &\hspace{-1.5em}\le\vartheta+1-\gamma+4v+2\theta\le2-38\theta .
\end{array}                                                        \tag{6}
~~~
In the fourth condition the spectral exponent $`2\vartheta(u+\nu(Q_3)-\nu(Q_2))`$ is at most $`\vartheta`$ since $`u+\theta-v<.5`$. The displayed margins cover changing the base from N to x and imposing dyads, with the unit represented in $`(1/2,1]`$ if necessary. The fixed target satisfies $`0<N<x^{1+\varepsilon_L}`$ eventually.

Here are details ensuring genuine product coefficients. At fixed $`\eta`$ order all prime factors of both m and d. There are boundedly many at these fixed parameters. Partition each prime slot into disjoint intervals of multiplicative mesh $`1+\ell^{-T}`$, for a large fixed T, and use dyads for the grouped lengths. Freeze comparisons on the boxes: sorting, supports, signs, bin boundaries, the two absence tests, and a choice of q and of the **first** eligible subset of d's slots for r in a fixed order. Discard boundary boxes temporarily. All these conditions are finite Boolean combinations of linear inequalities in log coordinates. Identically constant comparisons are decided exactly. In the remaining boxes the prime ranges of different slots on the same integer are disjoint. Thus each grouped product recovers its own slots, and the resulting weights of m, $`q_1`$ and $`q_2`$ separate, with absolute size at most one after removing the bounded constant value of $`G_i`$. Take the $`\mu(d)`$ signs separately before applying the sieve. The sieve coefficients in c are independent of the other slots. Coprimality to N on the modulus side is imposed on each slot independently. No coprimality between m and d is inserted by hand into the actual progression.

For the short product every prime exceeds $`N^{.09}`$, so L's roughness requirement with $`z_0=x^{1/(\log\log x)^3}`$ holds. For its Siegel–Walfisz condition (L, Definition 2.1), fix all slots except one. For polylogarithmic modulus use ordinary prime Siegel–Walfisz on the remaining interval (including the product dyad), omitting at most $`\omega(e)`$ primes for the extra coprimality to e. Summing uses the bounded reciprocal sums of the other slots and this free prime has power size. For larger moduli use the trivial progression count of the whole product and its unit main term, choosing the log threshold for the requested accuracy. This proves the condition with the allowed divisor cost for e. The long coefficient needs no such assertion. The loss from all boxes and dyads is only a fixed power of $`\ell`$ at fixed $`\eta`$; choose L's logarithmic saving after these choices.

For completeness the boundary costs can be paid **before** using the separated discrepancy. For a changing d-comparison, fix all prime slots but one with nonzero coefficient. The sum of reciprocals of the remaining primes in the boundary region is $`O_\eta(\ell^{-T}+N^{-\sigma})`$, even by the integer estimate. Summing the other reciprocal variables costs a fixed constant at fixed $`\eta`$. This covers also equal mesh intervals for two distinct primes. The trivial progression plus principal estimate for $`dc`$ is $`O(N/(dc)+1+N/\varphi(dc))`$, and $`dc<N^{.51}`$; summing c and totient losses costs only fixed log powers. For a changing m-comparison the cardinality is $`O_\eta(N(\ell^{-T}+N^{-.09}))`$ by the same slicing argument. Before choosing r, an integer $`dc`$ specifies d and c by the split at Y. Hence on each m the actual progression costs at most the divisor count of $`N-m`$ and the principal terms cost $`O(\ell^{O(1)})`$. Apply Cauchy and the fixed divisor moment. Endpoint boxes can be confined to $`0<m<N`$ since $`T>10`$ and J is inset. Consequently all these errors may be made $`O_{\eta,K}(N\ell^{-K})`$ for any fixed K, without a factor equal to the number of boxes. This reasoning is why a choice by the complete incidence of the slots, rather than an arbitrary phase depending on d, is permitted here.

To finish (4), omit real pairs with a shared prime of N above Y and square repetitions of n on the rough support. There are $`O(N\ell/Y)`$ such pairs before divisor factors; the real pairs with $`(d,N)>1`$ are among them. The sieve now used to recover this rough support can temporarily admit repetitions, removing them only once the sifted counts are obtained. Primes through Y dividing N are automatically absent from n by the roughness of m. Use the grouped upper and lower sieve of [RC §2](../PROGRESS.md#transferring-the-entire-mixed-term-to-a-rough-divisor-strip) on $`n/d`$ at primes through Y not dividing N; d has no such prime. For example on successive logarithmic halving intervals take even orders $`2\lfloor\theta/(100\sigma)\rfloor+2j'`$ for $`j'\ge0`$ and the telescoped adjacent lower corrections. Their product moduli have exponent at most $`.04\theta+6\sigma<\theta`$. The coefficients are one-bounded in each product, and the corrections may be summed separately. The rates are $`1/(p-1)`$, with bounded sum and positive uniform group survival. The factorial remainders summed over the groups are superpower-small in $`\eta`$ since $`\theta/\sigma`$ tends to infinity by a fixed power. Use the two brackets **on each positive part separately**, not on a signed discrepancy with arbitrary modulus weights.

In the principal term the omitted m divisible by a prime of $`dc`$ cost $`O(N^{.91}\ell)`$ per modulus before its reciprocal totient, by the support on m. The sum of those reciprocal totients costs only a log power. The product at these rates equals $`(1+o_\eta(1))\mathfrak S(N)V_0(Y)`$ by the local factors, and $`\varphi(d)=(1+o_\eta(1))d`$. Restoring $`(d,N)>1`$ in the harmonic model alone costs $`o_\eta(1)`$ by $`\sum_{p\mid N,p>Y}1/p\ll\ell/Y`$. Finally $`\sum_{d\in\mathcal E_i}1/d\ll_{\rm ls}1/\sigma`$ by the rough Euler product, and $`\ell V_0(Y)\ll1/\sigma`$. The superpower relative errors thus give precisely the displayed errors of (4) with $`b_{|G_i|}`$, not a constant per bin.

## 3. The scalar with the original pair test

For each i the scalar in (4) is the difference of the signed harmonic masses with the original absence and with the new absence, **each still requiring** $`\neg\Xi(d)`$. We detail the uniformity needed to apply [HG §3](../PROGRESS.md#a-two-divisor-deletion-on-the-original-high-gap-strip). With angular interval $`[a,b]`$ and $`h\le\min(g,b-a)`$ write $`d=fR`$, f the complete product through $`N^h`$, $`z=\nu(f)`$. The exact angular absence says

~~~math
        z<a,\qquad
        \text{no nonempty subproduct of R has exponent in }[a-z,b].
                                                                        \tag{7}
~~~
Indeed one can multiply a subproduct below a by successive primes of f until reaching a, with overshoot at most h. Use $`h=g`$ on all new intervals and old fixed bins, and $`h=\min(g,t/4)`$ on the old moving ones. On the old terminal test use $`h=g`$, truncate to $`z<.05`$ and omit the subproduct test, as in HG. The truncation costs less than every power of $`\eta`$ by reciprocal Rankin after (4).

Likewise replacing $`\Xi`$ by $`\mathcal P_s^{>g}`$ here costs $`O(\sigma^{-1}\exp(-s/(3g)))`$ before the factor $`\ell V_0(Y)`$: unless the complete part through $`N^g`$ has exponent above $`s/3`$, removing it from the two witnesses of $`\mathcal P_{2s}`$ preserves $`\mathcal P_s^{>g}`$. This is a **scalar** tail only. The surviving pair test is intrinsic to R.

After reciprocal PNT let $`K(y,z)`$ be the reciprocal density for R at total exponent y with (7) and no such pair, using its sign $`\mu(R)`$. In the unordered rank k this is the integral with $`x_k=y-\sum_{i<k}x_i`$, $`x_i\ge h`$, coefficient $`(-1)^k/k!`$ and denominator $`\prod x_i`$, against $`dx_1\cdots dx_{k-1}`$. The range $`S-\delta\le y+z\le S=\nu(B),\ 0\le z\le a`$ now lies in $`.32\le y\le.51`$: $`a\le.168+10\theta`$. Throughout that enlarged y interval **both** $`b<.238`$ and the maximal pair total $`.125`$ remain strictly below y. These two facts are the endpoint requirements in HG (6), giving

~~~math
  \|K\|_\infty\ll1/h,\qquad
  \operatorname{Lip}(K)\ll h^{-2}+h^{-1}g^{-2}.
~~~
Indeed multiply by y and cancel the last denominator by symmetry. A proper subset boundary costs $`O(r/h^2)`$ under displacement r, by the two complementary groups of variables and the absolute density bounded by $`1/h`$. A changing pair using the last coordinate has a nonempty complement, whose total is restricted by a linear inequality of slope at least $`.6`$ in absolute value. This costs $`O(r/h)`$ while each of its two selected groups costs $`O(1/g)`$ by the reciprocal factorials. The single-coordinate thresholds cost $`O(r/h^2)`$. This proof works for the **absence** of a pair as well as its presence. The PNT limit is taken at fixed parameters with finite rank and nonconstant linear boundaries.

Integrate $`K(x-z,z)`$ over $`S-\delta\le x\le S`$ to get F. As in [MT (6)](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip), removing the upper prime cutoff from f replaces F by

~~~math
           \Phi(z)=F(z)+\int_0^a R_h(v-z)F(v)\,dv ,
~~~
where $`R_h`$ is the unsigned rough reciprocal density above h (zero below). The translation bound from $`\operatorname{TV} R_h\ll1/h`$ and $`\|F\|_\infty\ll\delta/h`$ gives
$`\|\Phi\|_\infty+\operatorname{Lip}\Phi\ll\delta(h^{-2}+h^{-1}g^{-2})`$.
The signed reciprocal cumulative on integers with least prime above Y is $`\varrho(z/\sigma)`$ in the limit, with $`\varrho`$ Dickman's function. Its integral through a is $`O(\sigma)`$ and its value at a is superpower-small since $`a\ge.048`$. Partial summation gives for either scalar, **including** $`\ell V_0(Y)`$, the bound

~~~math
                   \ll_{\rm ls}\delta(h^{-2}+h^{-1}g^{-2}).
~~~
All constants here remain uniform under refinement. Where $`h=g`$ this costs $`O(\delta g^{-3})`$ after summing with the actual $`b_{|G_i|}`$. For old moving bins with $`h=t/4`$ the refined masses sum to $`O(t)+o_\eta(1)`$ on each old bin by MT (2). Thus their total cost is
$`O(\delta\sum_t(t^{-1}+g^{-2}))=O(\eta^{.399})`$, since $`t\ge\epsilon`$ is dyadic. This proves (2).

## 4. The true boundary at twice the gap

Assume first $`\sup I_i\le\Gamma`$. If (3) holds the new one-slot absence follows. Otherwise multiply the prime factors through $`N^{B_i}`$ **in decreasing order** until first reaching $`a_i`$ in exponent. Absence implies that the last step was larger than $`B_i-a_i`$. The first step was below $`a_i`$ and was not the last. Thus there are two distinct prime exponents in

~~~math
                (B_i-a_i,a_i),\qquad 2a_i-B_i\le32\theta .         \tag{8}
~~~
The lower endpoint is bounded away from zero, since $`B_i\ge2l_i-10\theta`$ and $`l_i\ge.048`$. The issue in using this bound is that the small interval **moves with the actual opposite row**. We do not pay the number of bins.

Fix the d satisfying (8) and fix a divisor $`q\mid m`$ with $`P^-q>N^{.09}`$ and $`\nu(q)\in .5-I_i`$. Such a divisor exists, by the very definition of the gap on the test. Drop the other tests on m except $`P^-m>N^{.09}`$; the weight is bounded. Remove shared primes with N on the real rough support as in §2, so $`(q,d)=1`$ and $`(qd,N)=1`$. Write $`m=qk,\ n=df`$. In $`qk+df=N`$ the variable k has one class modulo d, and the free progression has length at most $`N/(dq)+1`$. Sieve k to $`N^{10^{-4}}`$ and f to Y. As in [FT (5)](full-tenth-sector.md), there are two roots off $`qdN`$ through Y, one root at primes of N there, and a single root between the thresholds off the coefficient primes. Omitting primes of q and d costs $`1+o_\eta(1)`$. The usual upper square at level $`N^{.01}`$ gives

~~~math
            \ll \frac{\mathfrak S(N)N}{dq\,\sigma\ell^2}
                                      +O(N^{.02+o(1)})
~~~
for each pair. The total rounding is negligible since $`d\le N^{.5},\ q\le N^{.452}`$, even allowing the fixed-parameter bin count.

In the limiting harmonic mass the two specified primes cost $`O(\theta^2)`$ by (8). The other part of d has exponent in a translated interval of length $`\delta`$ bounded away from zero (the two primes total at most $`.224`$); the unsigned rough reciprocal density is bounded by $`1/\sigma`$ there. The remaining harmonic mass in q on each bin is $`O(|I_i|)`$ by the same density at cutoff exponent $`.09`$, away from the unit. The bins have disjoint interiors, so in **total** the absolute normalized exception is

~~~math
               \ll_{\rm ls}\delta\theta^2/\sigma^2
                                      \le \eta^{.8}.                 \tag{9}
~~~
Here and throughout, for dyadic endpoints with a vanishing displacement one may replace reciprocal prime sums uniformly by the limiting integrals by finite mesh approximation at fixed parameters. This proves the claimed replacement by (3).

For instance, on $`\gamma\ge.063`$ up through $`\Gamma`$, $`B_i>.125`$ eventually, so the large part R in (3) has at most three prime factors. On $`\gamma\ge.084`$ it has at most two. If also $`a_i\le.1`$, $`\Xi`$ is impossible on (3), since its two disjoint factors together would have exponent in $`(.1,.125)`$ and thus violate the slot exclusion. We do **not** drop $`\Xi`$ on other tests by this argument.

When $`l_i\ge\Gamma`$ the second branch in (1) applies and the overshoot interval need not shrink. There is instead an exact finite test. Split off the complete part of d at exponent $`h_i=B_i-a_i>.069`$, writing $`d=fR`$. By (7) one keeps exactly $`\nu(f)<a_i`$ and the absence of every nonempty subset of R in $`[a_i-\nu(f),B_i]`$, still imposing $`\neg\Xi(d)`$. There are at most seven prime factors of R to test, of which at most two can exceed $`N^{B_i}`$. This is not a claim that the whole part through $`N^{B_i}`$ necessarily lies below $`N^{a_i}`$ on this terminal range.

Thus the high-gap mixed terms can be confined to the indicated configurations in the actual double-rough comparison. In particular this removes the earlier displayed occurrences with an eligible factor just above a tenth when their opposite gap is high enough; the result is a cancellation in the full signed deletion, not an absolute cancellation of the individual examples. The terminal near-half prime in d, among other cases, can still evade the test. Nothing here bounds the full remaining signed expression from below.
