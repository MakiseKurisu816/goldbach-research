# A signed terminal comparison on the true prime-reflected line

This refines [QR](quarter-rough-prime-payment.md) and [QT](quarter-two-bin-addendum.md). The first bound below uses the distribution inputs in QR. The stronger optional bound in §5 cites a separate preprint proposition. No independence of the two reflected values and no prime-pair lower bound are assumed.

## 1. What the estimate compares

Use even N, $`\ell=\log N`$, $`J_-=[N/\ell^8,N/2)`$, $`J_+=N-J_-`$,
$`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series, and

~~~math
 \mathcal E_\pm F = H^{-1}\!\sum_{m\in J_\pm}P(N-m) F(m).
~~~
As in QR, $`R=\mu^2 1_{P^->N^{1/4}}=P+T_2+T_3`$ on either half; $`T_j`$ denotes the squarefree quarter-rough rows of rank j. Write $`F_c`$ for products of three **distinct** primes all at most $`N^c`$, where $`c=.400001`$. In particular $`F_c`$ is not required to be quarter-rough.

We prove on either half

~~~math
 \begin{split}
 \liminf_N\mathcal E_\pm R &>.8289,\qquad
 \liminf_N\mathcal E_\pm(P+T_2)>.3223,\\
 \boxed{\ \displaystyle\liminf_N\mathcal E_\pm(P+T_2-F_c)>.0022.\ } \tag{1}
 \end{split}
~~~
In the last line $`T_3`$ and $`F_c`$ **overlap**: both copies of the intersection must be paid when passing from R, and we pay them both.

In the right-hand test of [MP](moving-parity-crossing.md), $`F_*\le F_c`$ once $`\eta^{.6}\le10^{-6}`$. Indeed on its nonzero original rank-three value $`-2`$, the largest prime cannot exceed $`\sqrt N`$: otherwise its complementary pair lies below $`\sqrt N`$ and in fact below B by the gap, so the divisor sum is $`1-2+1=0`$. The three individual primes therefore all satisfy the gap bound $`\log_N p<.4+\eta^{.6}`$. This works for fixed sufficiently small $`\eta`$ or any $`\eta(N)\to0`$, without any uniform sieve transfer from MP. In bracket form with the left prime fixed, (1) gives

~~~math
                  [P,P+T_2-F_*]>.0022 H                       \tag{2}
~~~
eventually. This is **not** a sign for $`[P-T_Y,F_*]`$. In particular under $`[P,P]=o(H)`$, (2) forces $`[P,T_2]>[P,F_*]+.0022 H`$ eventually on that subsequence; it does not contradict that possibility.

## 2. The numerical levels and their availability

Put

~~~math
 \lambda_0=.55575,\quad b=.112,\quad a=.143,\quad
 d_0=25/128,\quad C_0=57/64,\quad \rho=19/96,\quad
 V(t)=\min(.5+.5t,C_0-1.5t).
~~~
The unmarked lower prime test uses level $`\lambda_0`$ to sift to exponent a. In removing the genuine least primes with $`a<t\le1/4`$, use QR's prescribed-prime **upper** test on fixed bins $`[t_0,t_1]`$ with

~~~math
 W=\min_{[t_0,t_1]}V-\xi,\qquad \lambda=W-t_1,\qquad u=\lambda/3 .
~~~
Here $`0<\xi<10^{-5}`$ is fixed before N. We have $`u\le(.5-.5a)/3<a`$, so this is a pointwise upper payment. In counting either triple family $`T_3,F_c`$, apply the **upper** unmarked test on $`N-m`$ to b at level $`\lambda_0`$, then on $`b<t\le\rho`$ apply **lower** prescribed-prime tests at the same $`W,\lambda`$ as above (now on these bins) to $`u=t_1`$. Use a zero lower bound if $`\lambda/u\le2`$. These are the only extra tests.

Here is the factorization verification for [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), with QR (3)'s exponent conventions. In QR §§2–4 take $`\varepsilon=\xi/10000`$, $`\kappa=\xi/1000`$, $`H_1=Ux^{-\xi/100}`$ and retain the original short-variable range. First let $`N\to\infty`$, then the small-cut exponent $`\chi\to0`$ at fixed bins and $`\xi`$, then refine the bins, then $`\xi\to0`$. There is no growing-dimensional claim. We detail the differences from QR.

* For an unmarked test take the first descending prefix reaching exponent $`.11155`$ for medium products above $`N^{.12}`$. Its exponent v is at most $`.22310`$, because the largest single slot is below $`.20`$ and in a prefix of length at least two the last slot has exponent at most $`.11155`$. With $`W=\lambda_0`$ we have

~~~math
 2W-v\le .99995,\qquad
 \vartheta+2W+3v\le 1.99955,\qquad
 (2+2\vartheta)W+(3-4\vartheta)v<1.84,\quad \vartheta=7/32.
~~~
* For the prescribed tests take the marked p with exponent v as the second group and use the indicated W. Thus the first two bounds are $`1-2\xi,2-2\xi`$, and the third is below $`1.88`$ by both pieces of V.
* If $`H_1\le N^{W-v}`$, allocate the suffix of the unmarked prefix (respectively the whole remaining medium product for a prescribed p) by QR's two square-test capacities. If $`H_1>N^{W-v}`$, use **QT's full-list allocation** into $`H_1,N^W/H_1`$ with the small part alone in the third group. This alternative is needed also for the unmarked test since $`.55575-.22310<1/3`$. There the full list satisfies all square tests by QR (2). In the upper prescribed test, p is first, $`2v\le .5<W`$ and the suffix has level $`W-t_1`$. In the lower prescribed test this alternative never occurs: $`W-v>.39`$ for sufficiently fine bins. Writing $`h=\log_N H_1`$ and $`v'=W-h<v`$ in the alternative case, the three exponents are bounded before slack by $`h+W<.94,\ \vartheta+2W+3v',\ (2+2\vartheta)W+(3-4\vartheta)v'`$. These follow from $`2h+v'=h+W`$ and $`h-v'=W-2v'`$. Thus both allocations satisfy QR (3): the slack and the auxiliary small part add less than $`.1\xi+o(1)`$ to any of the three bounds and the first capacity has slack $`\xi/100`$ in base x.

There is one point to check for the marked lower tests. The prime p is distinguished, not necessarily the largest in the progression modulus. To minorize hits with p the least prime of $`N-m`$, require $`p\mid N-m`$ and sieve $`(N-m)/p`$ by all other primes up to $`N^{t_1}`$, **except p**. This includes a possible further copy of p and is still a subset of the desired hits. Thus the remaining medium product d has $`(d,p)=1`$, and the marked modulus is $`p d`$ before attaching the small part. The second group is precisely p. The prime slots of d are ordered and the p slot separated from those of d by discarding mesh collisions as in QR §3.2. Each combined modulus has at most $`O_\chi(1)`$ choices of the marked p, even before fixing a box, which suffices in all absolute boundary estimates. Within a retained box p and all other individual slots are recovered uniquely in their assigned groups. The omission of p changes the residual principal model by $`1+o(1)`$ at fixed $`\chi`$ (the total absolute model cost is bounded relative to the sifting product at fixed $`\chi`$, and the omitted local weight is $`O(N^{-b})`$). No joint coefficient depending on sizes in different groups has been introduced. The unmarked alternative allocation likewise uses only the fixed groups on each box as in QT.

For $`F_c`$ every factor exceeds $`N^{.19999}`$ for large N, by $`m\ge N/\ell^8`$. Every factor on either triple test therefore exceeds $`\rho`$ in exponent, so all triple factors are automatically units modulo the test moduli, and primes dividing N up to the sifting limits cannot divide $`N-m`$. The triple BV step for medium products below $`N^{.12}`$ fixes the two smallest slots: the remaining prime scale $`N/(p_1p_2)`$ exceeds $`N^{1/3-o(1)}`$ on nonempty configurations. The cap on that prime is another interval cut. For larger products use the smallest prime as the short variable, still below $`N^{1/3}`$, as in QR §3.2. Boundary tuple counts there may replace $`N^{.75}`$ by $`N^{.801}`$; this remains a power saving. The products on every discarded wall are restricted to $`m<N`$ before using the divisor moment for $`\tau(N-m)`$. For either half the local product scale in QR §§3.1–3.3 may be chosen dyadically from $`N/\ell^8`$ to N, so $`N<x^{1+\varepsilon}`$ eventually and all exponent losses are $`o(1)`$. On the original prime test discard the $`O(\ell)`$ primes dividing N if needed on the shorter-prime side (their total weighted discrepancy over moduli is $`N^{o(1)}`$ by $`\tau(N-t)`$ for prime t). All other steps, including signed small-factor bounds, are as in QR.

## 3. The two sieve constants

The unmarked lower test has $`\lambda_0/a\in(2,4)`$, and the prescribed uppers have ratio 3. QR (4)–(5), the genuine least-prime partition and the negligible square repetitions give

~~~math
 \begin{split}
 \liminf\mathcal E_\pm R\ \ge A
 &=\frac{2}{\lambda_0}\log(\lambda_0/a-1)
     -\int_a^{1/4}\frac{2\,dt}{t(V(t)-t)}\\
 &=\frac{2}{\lambda_0}\log(\lambda_0/a-1)
   -4\log\frac{d_0(.5-.5a)}{a(.5-.5d_0)}
   -\frac{2}{C_0}\log\frac{.25(C_0-2.5d_0)}{d_0(C_0-2.5\cdot .25)}.
                                                               \tag{3}
 \end{split}
~~~
Both prime-side intervals have PNT mass $`(1+o(1))N/(2\ell)`$.

For each triple family let X denote the actual population before testing the other side. With $`S(t)`$ the count after sifting that other side through exponent t, the desired count is at most $`S(\rho)`$. The exact identity

~~~math
 S(\rho)=S(b)-\sum_{N^b<p\le N^\rho}
        \#\{m\text{ in the family}:P^-(N-m)=p\}
~~~
allows the preceding upper test at b and the lower tests on the subtracted terms. In the limiting bins the lower ratio is $`(V(t)-t)/t\le(.5-.5b)/b<4`$, and the contribution is zero if that ratio is at most 2. In units $`\mathfrak S(N)X/\ell`$, the upper constant is thus

~~~math
 \begin{split}
 K&=e^{-\gamma}F(\lambda_0/b)/b-\int_b^\rho G(V(t),t)\,dt\\
  &=2/\lambda_0+\int_b^{\lambda_0/3}G(\lambda_0,t)\,dt
                          -\int_b^\rho G(V(t),t)\,dt,\\
 G(W,t)&=\frac{2}{t(W-t)}
                      \log\max\!\left(1,\frac{W-2t}{t}\right).
                                                               \tag{4}
 \end{split}
~~~
Here $`F,f`$ are QR §4's upper and lower sieve functions, not actual densities. For the second equality differentiate $`F(\lambda_0/t)/t`$: its derivative is $`-f(\lambda_0/t-1)/t^2`$. On $`[b,\lambda_0/3]`$ the lower ratio $`\lambda_0/t-1`$ is in $`[2,4]`$, so QR (5) applies. QR (6) justifies the initial upper estimate at ratio $`\lambda_0/b>3`$. Thus (4) is an upper bound from a signed, one-stage Buchstab comparison, not a formula for the sifted count.

For the population of squarefree triples with all exponents between u and v write

~~~math
  B(u,v)=\int_{\max(u,1-2v)}^{1/3}
      \frac{\log((1-t-r(t))/r(t))}{t(1-t)}\,dt,\qquad
        r(t)=\max(t,1-t-v).
~~~
The population on either half is $`(B(u,v)+o(1))N/(2\ell)`$ for $`(u,v)=(1/4,1/2)`$ or $`(0,c)`$. Indeed order the slots by size, name the two smallest exponents t and s, and sum the largest prime by PNT on its product interval. Away from the bounding walls this gives $`N/(2p_1p_2\ell(1-t-s))`$, up to relative $`o(1)`$. The first two prime reciprocal sums give $`dt\,ds/(ts)`$, and $`r(t)\le s\le (1-t)/2`$. Integrating in s gives the stated formula. A vanishing-width strip at each wall has negligible normalized cost by the same upper prime count since the three exponents are bounded away from zero; equality of two factors has power saving. All $`T_3`$ factors are below $`N^{1/2}`$ as the other two exceed $`N^{1/4}`$. This proves

~~~math
 \limsup\mathcal E_\pm T_3\le K B(1/4,1/2),\qquad
 \limsup\mathcal E_\pm F_c\le K B(0,c).                            \tag{5}
~~~

## 4. A reproducible rational enclosure

All endpoints here are rational. For $`r\ge1`$ let $`z=(r-1)/(r+1)`$,

~~~math
 L_-(r)=2\sum_{j=0}^{12}\frac{z^{2j+1}}{2j+1},
 \qquad L_+(r)=L_-(r)+\frac{2z^{27}}{27(1-z^2)} .
~~~
These enclose $`\log r`$. In (3) use $`L_-`$ for the positive logarithm and $`L_+`$ for the other two, giving $`A>.82891`$. To reproduce (4), split separately the three intervals
$`[b,\lambda_0/3],[\lambda_0/3,d_0],[d_0,\rho]`$
into 4096 equal cells each. For each cell $`[x,y]`$ subtract

~~~math
 (y-x)\frac{2L_-(\max(1,(V(y)-2y)/y))}{y(V(x)-x)}
~~~
from $`2/\lambda_0`$, and on the first interval only also add

~~~math
 (y-x)\frac{2L_+((\lambda_0-2x)/x)}{x(\lambda_0-y)} .
~~~
Indeed $`V(t)-t`$ and $`V(t)/t`$ decrease throughout. The subtracted total exceeds $`1.58326`$, the added total is below $`1.42441`$, yielding $`K<3.44`$.

For either population split at $`(1-v)/2`$ if interior, using 4096 equal cells per nonempty piece. Add over cells $`[x,y]`$

~~~math
 \frac{y-x}{x(1-x)}
 \begin{cases}
 L_+(v/(1-y-v)), & y\le(1-v)/2,\\
 L_+((1-2x)/x), & x\ge(1-v)/2 .
 \end{cases}
~~~
The logarithm increases on the first piece and decreases on the second. These upper sums give $`B(1/4,1/2)<.14726`$ and $`B(0,c)<.09304`$. Finally $`.8289-3.44\cdot .14726=.3223256`$ and $`.8289-3.44(.14726+.09304)=.002268`$, proving (1).

## 5. Optional external strengthening and the shortfall

If one invokes [Wang–Zhu–Song, arXiv:2612.04863, Proposition 4.1](https://arxiv.org/pdf/2612.04863#page=16) as stated, $`K`$ in (5) can be replaced by $`6.78273257/2=3.391366285`$. This further result depends on that preprint; (1) does not require its numerical four-mark estimate. The factor of two is due to $`C(N)=\mathfrak S(N)/2`$ in its (2.1). The use of the proposition is on Cartesian boxes of three labelled prime intervals with all exponents above $`.1999`$, scales $`N/\ell^8\ll x\ll N`$, restricted by $`m<N`$. Indeed use a common geometric grid of ratio $`1+\upsilon<2`$ and take every product box meeting our ordered and capped domain. The resulting outer population differs by $`O(\upsilon N/\ell)+o_\upsilon(N/\ell)`$: product endpoints widen by $`O(\upsilon N)`$ and the PNT bound of §3 applies to the widened intervals, while the ordering and exponent walls are in strips of width $`O(\upsilon/\ell)`$, with the negligible repeated-prime cases included. Apply positivity and the summed $`o(H)`$ error in the proposition on the polylogarithmically many boxes, and then let $`\upsilon\downarrow0`$. One obtains

~~~math
 \liminf\mathcal E_\pm(P+T_2)>.3294,\qquad
 \liminf\mathcal E_\pm(P+T_2-F_c)>.0139.
~~~
Even those bounds do not give positivity of $`\mathcal E_\pm(R-2T_3)`$: they leave a shortfall of about $`.17`$ in that different comparison. Most importantly, none of them gives a positive lower bound for $`\mathcal E_\pm P`$.

