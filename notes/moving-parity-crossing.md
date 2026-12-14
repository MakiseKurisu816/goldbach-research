# A genuine parity-independent payment at the physical B wall

**Scope.** This is an estimate on true integers for every sufficiently large even N. It concerns a **coupled, moving** roughness parameter, not a substitution into a previously proved fixed-parameter limit. We construct an unbounded normalized amount of true terminal-triple hits on which the original left negative part is exactly one. The displacement of the complementary divisor at $`B^2`$, rather than any estimate for a reflected Möbius correlation, supplies the sign. We use the geometry of MF = *An actual two-sided test for the terminal triple: matched markers and the parity of the same cofactor*; the moving-parameter estimates are proved here separately.

## 1. Statement

Use $`L=\log N,\ l=\log L,\ u_d=\log_Nd,\ J_-=[N/L^8,N/2)\cap\mathbb Z,\ J_+=N-J_-`$, and

~~~math
 H=\mathfrak S(N)N/(2L^2),\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                        \prod_{p\nmid N}(1-1/(p-1)^2).
~~~
The bracket $`[A_1,A_2]`$ sums $`A_1(m)A_2(N-m)`$ on $`m\in J_-`$. Fix $`A\ge10^6`$, and set

~~~math
 B=\sqrt N/L^A,\quad \Delta_0=2Al/L,\quad
 \sigma=L^{-4/5},\quad \eta=\sigma^{1/.9995},\quad
 Y=N^\sigma,\quad U=\log(1/\sigma),\quad
 \zeta=U^{-2},\quad Z=N^\zeta.
~~~
In particular $`\eta^{.9995}=\sigma,\ \log Y=L^{1/5}`$, and $`\Delta_0=o(\sigma)`$. Let P denote primes, $`S_B`$ the products of two distinct primes both above B, and

~~~math
  M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\qquad
  T_Y(m)=1_{P^-m>Y}\,(P(m)+S_B(m)-M_B(m))_+ .
~~~
On the indicated rough support $`M_B`$ coincides with the version having the additional $`N^\eta`$-rough restriction.

Take the right terminal column $`F_*(n)`$ of [HG](../PROGRESS.md#a-two-divisor-deletion-on-the-original-high-gap-strip) and HP: $`n\in J_+`$, rank three, gap
$`\gamma(n)=.5-\max_{d\mid n,\ d\le\sqrt N}u_d>.1-\eta^{.6}`$, nonzero original right value $`-2`$. Only a stricter, fixed interior subcolumn will be needed. With

~~~math
 \nu=.74,\quad \alpha=\tfrac45\nu(1+\log(2/\nu))-1
                          =.180597\ldots,\qquad
 \beta=5/2-6\nu=-1.94,
~~~
we prove

~~~math
 \boxed{\displaystyle
       \frac1H[1_{T_Y=1},F_*]\gg L^\alpha l^\beta,\qquad
       \frac1H[P-T_Y,F_*]\le -c L^\alpha l^\beta
       \quad(c>0).
 }                                                                  \tag{1}
~~~
The first inequality will hold even if one keeps only a disjoint set of explicitly labelled hits. In particular it is a count at unit weight, not an estimate inflated by counting many markers on one row.

The sign in (1) is **negative**. Were the term $`2[P,F_*]-2[T_Y,F_*]`$ used alone, it would be a loss rather than a positive lower bound. We neither import other fixed-$`\eta`$ estimates into this limit nor infer any sign of the full Goldbach expression.

## 2. A true right subcolumn and the exact crossing

For $`R=(1.1)^j N^{.399}`$, $`j\ge0,\ 1.1R\le N^{.3995}`$, keep the integers

~~~math
  n=p_1p_2p_3,\quad R<p_3\le1.1R,\quad
   N^{.287}<p_1\le N^{.288},\quad
   .55N/R<p_1p_2\le.65N/R                                             \tag{2}
~~~
with each $`p_i`$ prime. Write $`F^\circ`$ for their indicator. The exponents of $`p_2`$ are in $`(.311,.315)`$ for large N, so the three slots are disjoint, uniquely recovered and squarefree, and the R windows are disjoint. Here

~~~math
   .55N<n\le.715N,\qquad .285N\le m=N-n<.45N .
~~~
Every prime is below B, each pair exceeds $`\sqrt N`$, and
$`\gamma(n)=.5-u_{p_3}\ge .1005>.1-\eta^{.6}`$.
The right divisor sum is $`1-3=-2`$, with no prime or $`S_B`$ correction, all prime factors above Y and hence above $`N^\eta`$. This proves $`F^\circ\le F_*`$ directly, including the moving gap test. We have

~~~math
               b_\circ=(L/N)\sum_n F^\circ(n)\asymp1.                 \tag{3}
~~~
In fact $`p_3`$ has $`\asymp R/L`$ choices in a box; for each $`p_1`$ there are $`\asymp N/(Rp_1L)`$ choices of $`p_2`$, uniformly by PNT. The reciprocal sum on $`p_1`$ is bounded above and below, and there are $`\asymp L`$ boxes.

Put $`a=U^{-3},\ M=U^2,\ k=2\lfloor\nu U/2\rfloor`$. All slots below are primes. Choose
* $`p_0`$ with $`1.1\sigma<u_{p_0}\le1.2\sigma`$;
* $`b_1`$ a product of k distinct primes, sorted, with $`M\sigma<u_i\le a/(100U)`$. For $`s_I=\sum_{j\in I}u_j`$, select an **odd-cardinality** subset I such that

~~~math
                 |s_I-s_J|>20\sigma\qquad(J\ne I).                 \tag{4}
~~~
* $`q_2,q_3,q_4`$ of respective exponents in $`(.029,.031],(.074,.076],(.001,.002]`$. Put $`Q=q_1q_2q_3q_4`$, $`b=p_0b_1,\ h=bQ`$. The prime $`q_1`$ is chosen by the **exact** condition

~~~math
   x=u_{B/Q}=s_I+u_{p_0}-e,\qquad \Delta_0/3\le e\le2\Delta_0/3 .      \tag{5}
~~~

In particular $`0<x<u_b<a`$, $`.390<u_{q_1}<.397`$, $`B<h<BN^a`$ since $`u_{h/B}=s_{I^c}+e`$. The ranges are disjoint and (4) determines I uniquely given h. Thus there is at most one label for each h. The number k grows, but no bound of the form $`O_\eta(1)`$ is needed to recover a label. All primes in b are between Y and Z; all primes in Q are above Z. All comparisons in (4) and (5) use actual product values. In particular the dyads used later for a distribution theorem do not round the wall (5). Even the independent R windows have log-exponent width $`O(1/L)=o(\Delta_0)`$.

A labelled hit is $`m=hv,\ n=N-m`$ with $`F^\circ(n)=1`$, $`P^-v>Z,\ \mu^2(m)=1,\ (m,N)=1`$. For squarefree b set $`D_b(t)=\sum_{d\mid b,\ u_d\le t}\mu(d)`$. Since $`D_{p_0}(t)=1_{[0,u_{p_0})}(t)`$, (4) and $`|I|`$ odd give

~~~math
 D_b(x)=-1,\qquad D_b((x+\Delta)^-)=0,\qquad
       \Delta=u_{m/B^2}\in[\Delta_0-\log_N4,\Delta_0-\log_N2].
                                                                    \tag{6}
~~~
Indeed on the I translate the first argument is $`u_{p_0}-e`$ and the second is $`u_{p_0}+\Delta-e`$. Eventually $`e\ge\Delta_0/3,\ \Delta-e>\Delta_0/4`$, and every other translate misses the entire contributing interval by (4). Thus the left-limit convention is harmless. Complementation, using the vanishing complete Möbius sum of b, yields the exact identity

~~~math
          D_b(u_{B/v})=D_b(u_b-x-\Delta)
                     =-\mu(b)D_b((x+\Delta)^-)=0.                   \tag{7}
~~~

Call a hit bad if for some $`1<q<Q,\ q\mid Q,\ j\mid v`$ one has $`D_b(u_{B/(qj)})\ne0`$. On a good hit expand

~~~math
                  M_B(m)=\sum_{q\mid Q,\ j\mid v}
                                      \mu(qj)D_b(u_{B/(qj)}).
~~~
When $`q=Q,\ j>1`$, $`Qj>B`$ since $`\zeta>x`$. When $`q=1,\ j<v`$, $`bj\le m/(QZ)<B`$ since $`x+\Delta<\zeta`$. The terms surviving these exclusions are $`(1,v)`$, zero by (7), and $`(Q,1)`$, equal to $`-1`$ since $`\mu(Q)=1`$. We have proved

~~~math
                         M_B(m)=-1,\qquad T_Y(m)=1                  \tag{8}
~~~
without any assumption on $`\mu(v)`$. Moreover the factors through Z recover b. Any other label on this same m would give $`Q'=qj\mid Qv`$ with nonzero step; the enumeration just made forces $`Q'=Q`$. Hence a good hit is a **unique** label on its row.

## 3. Uniform reciprocal supply

Let $`\Sigma=\sum_h1/h`$ over all labels, before testing v. Write

~~~math
  R_0=\log\frac{a}{100UM\sigma}=U-6\log U-\log100,\qquad
  \mathcal J=\int\frac{du_2\,du_3\,du_4}
             {u_2u_3u_4(.5-u_2-u_3-u_4)}
~~~
over the three fixed windows for $`q_2,q_3,q_4`$. Then

~~~math
 \Sigma=(1+o(1))\frac{\Delta_0}3\,
         \log(1.2/1.1)\,\mathcal J\,\frac{(2R_0)^k}{2\,k!},
 \qquad \frac{\Sigma}{\zeta}\asymp L^\alpha l^\beta.                \tag{9}
~~~
Here all constants are independent of the varying roughness parameters. We give details since holding rank fixed and then taking a parameter limit would not justify (9).

The reciprocal prime mass on the $`b_1`$ interval is $`R_0+O_j(L^{-j})`$ for every fixed j by PNT with classical error, since even the smallest allowed prime exceeds $`\exp(L^{1/5})`$. The same error applies to arbitrary subintervals with the usual log-ratio main term. Select k independent prime slots using their normalized reciprocal weights and mark each slot in or out independently with equal probability. Repeated primes have probability $`o(1)`$, by $`O(k^2/Y)`$.

For integer $`j\ge0`$, the expected number of coordinates of exponent at most $`2^{j+1}M\sigma`$ is at most $`.55(j+1)`$ eventually, since $`k\log 2/R_0\to\nu\log2<.55`$. Put $`C_U=\lfloor .2\log_2 U\rfloor`$. With probability $`1-o(1)`$ each such number is at most $`j+C_U`$: at exponential parameter 1 the sum of the failure probabilities is at most

~~~math
              \sum_{j\ge0}\exp(.55(e_{\rm nat}-1)(j+1)-j-C_U)
                              =o(1),
~~~
where $`e_{\rm nat}=\exp(1)`$. This estimate uses $`.55(e_{\rm nat}-1)<1`$.

If (4) fails, distinguish a largest coordinate where the two subsets differ. In the dyad starting at $`2^jM\sigma`$, fix its index, all other coordinates and all initial marks. On the count event just proved there are at most $`2^{j+C_U}`$ possible sums of the other differences, since only smaller coordinates can change and their difference signs are specified by the marks. Each excludes an interval of length $`40\sigma`$ in the distinguished coordinate. Its reciprocal probability is at most

~~~math
      \frac{1}{R_0+o(1)}
           \left(\frac{40}{2^j M}+O_D(L^{-D})\right)
~~~
by the uniform prime estimate above. If the other-coordinate count already exceeds the bound, the joint event is impossible. The $`O(U)`$ possible dyads have $`2^j\le1/\sigma`$; thus the union over indices and dyads has probability $`O(2^{C_U}/U)+o(1)=o(1)`$, taking D fixed and sufficiently large. The marked subset is odd with probability $`1/2`$; hence the distinct slots with odd isolated I have total reciprocal weight
$`(1+o(1))(2R_0)^k/(2\,k!)`$ after division by the k-slot ordering multiplicity.

The $`p_0`$ mass is $`\log(1.2/1.1)+o(1)`$. For each retained configuration the reciprocal sum on $`q_1`$ is

~~~math
       (1+o(1))\frac{\Delta_0}{3(.5-u_2-u_3-u_4)} .
~~~
Indeed its exponent window has exact width $`\Delta_0/3`$, its location differs from the displayed denominator by $`O(a+\Delta_0)`$, and the uniform reciprocal PNT error $`O_D(L^{-D})`$ is $`o(\Delta_0)`$. This estimate includes any endpoints. Summing the three fixed slots proves the first assertion of (9). Finally Stirling gives

~~~math
       \frac{(2R_0)^k}{k!}
          \asymp \exp\big(\nu(1+\log(2/\nu))U\big) U^{-6\nu-1/2}.
~~~
Use $`U=.8l,\ \Delta_0=2Al/L,\ \zeta^{-1}=U^2`$ to obtain the second assertion.

## 4. Distribution at the moving label moduli

Write $`K=\lfloor l^{5/4}\rfloor`$, and take squarefree c supported on primes $`\le Z`$ with $`\omega(c)\le K`$, including 1. Then $`c\le N^{\zeta K}=N^{O(l^{-3/4})}`$. Let $`q=hc,\ (c,h)=1,\ (q,N)=1`$. For every fixed J we have the absolute discrepancy estimate

~~~math
 \sum_{h,c}\left|
     \sum_{n\equiv N\bmod hc}F^\circ(n)
                  -\frac{\sum_n F^\circ(n)}{\varphi(hc)}
                            \right|\ll_J N L^{-J}.                 \tag{10}
~~~
The sum may be restricted by any additional admissibility test on the labels. To see the uniformity, first take only **distinct moduli**, with unit-restricted numerator. For each rectangle in (2) use [Maynard, *Primes in arithmetic progressions to large moduli III*, Proposition 5.2 and Definition 1](https://arxiv.org/pdf/2006.08250#page=9), at $`x=N`$. The first sequence is precisely the indicator of primes on $`(R,1.1R]`$, inside the dyad of size R. It has the Siegel–Walfisz condition (4.1): use prime Siegel–Walfisz at both endpoints for logarithmic q, trivial progression and principal bounds for larger q, and removing primes dividing any auxiliary integer w costs $`O(\omega(w))`$, absorbed by the allowed divisor factor. The second sequence is the indicator of the $`p_1p_2`$ slot in (2), inside a dyad of size $`.55N/R`$. Both are bounded by one. The sequence product scale is $`.55N`$; no sloping product endpoint remains.

Choose one representation per modulus and split its factors

~~~math
                 (b q_1q_4 c,\ q_2,\ q_3)
~~~
into dyads. Write their dyadic exponents $`w_1,w_2,w_3`$ with sum $`.5+\delta'`$. Uniformly on occupied boxes $`|\delta'|<.00003`$ eventually, since $`B<h<BN^a`$, $`\zeta K=o(1)`$ and dyadic exponents differ by $`O(1/L)`$. Use fixed sufficiently small $`0<\epsilon_M\le10^{-5}`$. The required inequalities have the following margins:

~~~math
 \begin{gathered}
  w_3-w_2>.042>6\delta'+5\epsilon_M,\qquad
  w_3+.6w_2\le.0946+o(1)<.1-3\delta'-5\epsilon_M,\\
  .5+3\delta'-w_2-w_3+5\epsilon_M<.3972,\qquad
  .25+w_2+w_3+6.5\delta'+5\epsilon_M<.358,\\
  .399\le \log_N R\le .3995
                <.468<.5-w_2-3\delta'-5\epsilon_M .
 \end{gathered}
~~~
In particular the two lower bounds on the sequence exponent are below $`.399`$. The source allows nonpositive $`\delta'`$ as well. Its supremum includes the actual unit class $`N\bmod hc`$. There are $`O(L^4)`$ choices of the sequence rectangle and three modulus dyads together; thus one has an arbitrary log saving on the sum of absolute discrepancies for distinct q.

To restore multiplicity, $`h\mid q`$ and h itself determines each slot, so the multiplicity is at most $`\tau(q)`$, the divisor count. If $`E(q)`$ is the distinct-modulus error, its trivial bound is $`O(N/\varphi(q))`$, since $`q<N^{.51}`$ eventually. Therefore

~~~math
     \Big(\sum_q\tau(q)|E(q)|\Big)^2
             \le\sum_q|E(q)|\sum_q\tau(q)^2|E(q)|
             \ll \sum_q |E(q)|\cdot N L^{O(1)}.
~~~
This preserves any required saving by choosing the source exponent large. Finally every prime in a counted n exceeds $`N^{.287}`$, so replacing the unit-restricted numerator costs $`O(N^{1-.287}L^{O(1)})`$ after summing reciprocal totients and multiplicities: for a prime $`p\mid n`$ sum first over multiples of p with weight $`\tau(q)/\varphi(q)\ll\tau(q)^2/q`$. This proves (10) with no parameter-dependent rank factor.

## 5. True count before removing bad crossings

For each h coprime to N sieve $`v=(N-n)/h`$ to Z, omitting the primes of hN. Use the adjacent ordinary Bonferroni orders K and $`K-1`$, taking the even index for the upper bound (or reversing the displayed order if K is odd). All resulting moduli are covered by (10). Thus, up to errors $`O_J(NL^{-J})`$ for every fixed J, the summed count is

~~~math
        \sum_n F^\circ(n)
           \sum_{h:\,(h,N)=1}\frac1{\varphi(h)}
                \prod_{\substack{p\le Z\\p\nmid hN}}
                              \left(1-\frac1{p-1}\right).           \tag{11}
~~~
Indeed 2 divides N; the sum of the elementary rates is at most $`l+O(1)`$, and the two elementary symmetric brackets differ by at most
$`(l+O(1))^K/K!`$, smaller than every fixed negative power of L. The sum of reciprocal totients of the distinct h is $`O(L^{O(1)})`$.

On the true rows primes of N through Z can never divide v, since then they divide n also and $`Z<N^{.287}`$. A prime of h repeated in v is a square exception. Any square on the sieved rows is at a prime $`>Y`$. Any failure of $`(m,N)=1`$ is at a prime $`>Y`$ as well. Before counting labels the union has $`O(NL/Y)`$ rows, by summing $`N/p^2`$ over $`p>Y`$ and $`N/p`$ over $`p\mid N,\ p>Y`$. Each m carries at most $`\tau(m)`$ labels, so Cauchy and $`\sum_{m\le N}\tau(m)^2\ll NL^3`$ make this a rapid error also after counting labels. This reasoning removes exceptions from the **true sifted sets**, not from the separate terms in an unsigned expansion.

Uniformly $`\varphi(h)^{-1}=(1+o(1))/h`$ and omitting primes of h in (11) costs a relative $`o(1)`$, since $`\sum_{p\mid h}1/p\ll L/Y`$. Likewise
$`\sum_{h:\,(h,N)>1}1/h\ll L\sum_{p\mid N,\ p>Y}1/p\ll L^2/Y`$.
The remaining product equals
$`(1+o(1))\mathfrak S(N)e^{-\gamma_E}/(\zeta L)`$ by Mertens, with the omitted singular-series tail bounded by $`O(L/Z)`$ in relative size. Consequently the number of genuine labelled hits is

~~~math
                (2e^{-\gamma_E}+o(1))\, b_\circ H
                                                 \frac{\Sigma}{\zeta}.
                                                                    \tag{12}
~~~
Every error here is along the displayed moving sequence.

## 6. Bad crossings and conclusion

Fix a proper nonempty $`q\mid Q`$. The support of $`D_b`$ lies in the union of $`2^k`$ intervals of width $`u_{p_0}\le1.2\sigma`$. Thus the possible $`u_j`$ witnessing a bad crossing lie in at most $`2^k`$ translated intervals of that width. They have

~~~math
        j>B/(bq)>N^{.0009},\qquad
             N/(4hj)>N^{.0009}.                                    \tag{13}
~~~
For the first use $`Q/q>N^{.001}`$ and $`u_b<a=o(1)`$; for the second use $`j\le B/q,\ h<BN^a,\ q>N^{.001}`$. A Z-rough j in any one interval has total reciprocal mass $`O(\sigma/\zeta)`$. Indeed there are $`O(1+\sigma L)`$ dyads, each of reciprocal mass $`O(1/\log Z)`$: extract one prime weighted by its log from a squarefree j, bound its log-weighted count by Chebyshev and the reciprocal product of remaining factors by $`O(L/\log Z)`$, then divide by the lower bound $`.0009L`$ on $`\log j`$. Only squarefree j are required.

For fixed admissible h,j write $`v=jv'`$. The remaining $`v'\le N/(hj)`$ is Z-rough and $`N-hjv'`$ is $`N^{10^{-9}}`$-rough. Since $`(hj,N)=1`$, a two-root upper sieve gives

~~~math
       \ll\frac{\mathfrak S(N)N}{hj\,\zeta L^2}                       \tag{14}
~~~
choices. Here are details of uniformity. Eventually $`Z<N^{10^{-9}}`$. Omit primes of hj, costing $`1+o(1)`$ since each exceeds Y. Through Z the two roots coalesce at primes of N, including 2, and above Z there is only the second root through $`N^{10^{-9}}`$. The survival product is at most a constant times $`\mathfrak S(N)V_0(Z)V_0(N^{10^{-9}})`$, where $`V_0(x)=\prod_{p\le x}(1-1/p)`$. For example use Selberg's upper square on divisors up to $`D_s=N^{.00002}`$. In its reciprocal Euler sum with local weight $`r_p/(p-r_p)`$ for $`r_p`$ forbidden roots, the mean log divisor is $`\sum r_p\log p/p\le(2\cdot10^{-9}+o(1))L`$, so at least half the full reciprocal product is retained. The square's rounding error $`O(D_s^2 N^{o(1)})`$ is absorbed pointwise by (13); the coefficients are at most the product of $`(1-r_p/p)^{-1}`$ over the sieving primes, a fixed log power, and CRT has at most $`2^{\omega(d)}`$ classes at d. This proves (14) without a progression theorem at level hj.

Summing (14) over j, the 14 choices of q and the **same narrow-window labels h** bounds the bad labelled count by

~~~math
          O\!\left(H\frac{\Sigma}{\zeta}
                    \frac{2^k\sigma}{\zeta}\right)
                    =o\!\left(H\frac{\Sigma}{\zeta}\right),
~~~
since $`2^k\sigma/\zeta\ll U^2 \exp(-(1-\nu\log 2)U)\to0`$. This is relative to the already clipped (12), not obtained by dividing an old absolute error by a vanishing width. It follows that the disjoint good hits of (8) have asymptotic (12) as well. Equations (3) and (9) prove the first part of (1).

Finally $`[P,F_*]\ll H`$ uniformly: both members on these rows are free of prime factors through $`N^{.01}`$. For n the two larger prime factors are at most $`N^{.4+\eta^{.6}}`$ on the terminal support, so its least prime exceeds $`N^{.18}`$ for large N. Equivalently, on a nonzero rank-three terminal row no prime can exceed $`\sqrt N`$, since then the complementary pair is below $`B`$ by the gap and the Möbius sum vanishes. The gap bound now gives the stated upper bound on every prime. Apply the same two-root upper square, e.g. with both cutoffs $`N^{10^{-9}}`$ and free length N. Since $`L^\alpha l^\beta\to\infty`$ and $`T_Y\ge0`$, this proves the second assertion of (1).

**Limitation.** The small width $`u_{m/B^2}`$ tends to zero at every fixed roughness exponent; here the number of isolated translates grows quickly enough along a different limit to compensate for it. The argument neither proves the fixed-$`\eta`$ analogue of (1) nor certifies the other errors of a full signed comparison on this moving sequence.

