# The two singly nonempty parts reduce to bounded-rank opposite endpoints

This is a companion to [JD, joint double-profile erasure](joint-double-profile-erasure.md), using [LS](least-slot-wide-transfer.md) and [JS](joint-small-part-transfer.md). All three input estimates and the original physical strips are used at the same N. Here we account for **both** singly nonempty parts in WP (3), including the corresponding part of the left payment. We do not give a sign for the two surviving terms.

## 1. Statement with the actual prime term

Retain JD's notation and parameters, in particular

~~~math
 \rho=\eta^{.9988},\quad \epsilon=\eta^{.9987},\quad
 \beta=32\epsilon,\quad Z=N^\rho,\quad Y=N^\sigma,\quad
 \sigma=\eta^{.9995},\quad
 \lambda=2(.9987)-.9995(2-\kappa)=.0414141481\ldots .
~~~
We work in the original WP orientation $`m<n,\ m+n=N`$, on the strict halves of $`J=[N/L^8,N-N/L^8]`$, with $`L=\log N`$ and $`P^-(mn)>Y`$. Write $`s(t)`$ for the product of the primes of t through Z, $`P`$ for primality and $`S_B`$ for two distinct primes above B. Use JD's signed physical M and first-bin C and put

~~~math
  V=M-P-S_B,\quad T_Y=(-V)_+\ \text{on the left},\quad
  U(m)=V(m)+T_Y(m),\quad U(n)=V(n).
~~~
Let $`\widehat C(t;r)`$ be **the original WP strip at t determined by the gap of r**, on the Y-rough support. In particular when $`\gamma(r)\le .048`$ its low-bin parameter is $`a_i=\sup I_i+10\theta,\ b=.099`$, and on the first bin it equals C. We make no change to the higher-bin rules. Write

~~~math
   {\cal J}=U(m)V(n)-\widehat C(m;n)V(n)-U(m)\widehat C(n;m).
~~~
For $`s>1`$ set, with all the above conditions in force,

~~~math
 \begin{split}
 L_s &=\sum_{s(m)=s,\,s(n)=1} \big({\cal J}+T_Y(m)P(n)\big),\\
 R_s &=\sum_{s(n)=s,\,s(m)=1} {\cal J},\\
 L_s^\circ&=\sum_{\substack{s(m)=s\\P^-n>N^{.012}}}
                   (M(m)-\widehat C(m;n))V(n),\\
 R_s^\circ&=\sum_{\substack{s(n)=s\\P^-m>N^{.012}}}
                   U(m)(M(n)-\widehat C(n;m)).
 \end{split}
~~~
Then

~~~math
 \boxed{\displaystyle
      H^{-1}\sum_{s>1}\big(|L_s-L_s^\circ|+|R_s-R_s^\circ|\big)
                                     \ll_A\eta^\lambda .
       }                                                             \tag{1}
~~~
In particular the opposite endpoint in each remaining sum has rank at most 83, since $`84(.012)>1`$. It is the actual endpoint, **not** a strip-divisor rank. We keep the full coefficient at the small-labelled side. This does not replace $`\widehat C`$ by C on these surviving products.

To see the exact algebra, on a nonempty small label t one has $`V(t)=M(t)`$ since P and $`S_B`$ vanish. If $`V(t)\ne0`$, the opposite strip is C by JD §1. Thus for $`s(m)>1,\ s(n)=1`$,

~~~math
  {\cal J}+T_Y(m)P(n)
   =(M(m)-\widehat C(m;n))V(n)
       +T_Y(m)(P(n)+V(n))-M(m)_+ C(n).                               \tag{2}
~~~
This uses $`U(m)=M(m)+T_Y(m)`$, not an approximation of the left sign. For $`s(n)>1,\ s(m)=1`$,

~~~math
   {\cal J}=U(m)(M(n)-\widehat C(n;m))-C(m)M(n).                      \tag{3}
~~~
In (2) the prime inside $`P+V=M-S_B`$ must be retained.

## 2. Three uses of actual small-prime incidence counts

We record explicitly which estimates apply to which factors. All are on the same target N and either orientation. They also apply with the absolute values outside sums formed by partitioning the actual rows arbitrarily whenever the bound is stated as absolute.

**A. Sparse prefixes with no intermediate prime.** Let t have at least one prime at most $`N^\beta`$ and no prime in $`(N^\beta,N^{.012}]`$. Then the JD §2 absolute bound extends to

~~~math
   \sum_{t+r=N} (|M(t)|+|C(t)|)(|M(r)|+|C(r)|)
                    \ll H\eta^\lambda,                               \tag{4}
~~~
with t as specified, both endpoints Y-rough, and **no** other roughness or rank restriction on r. Indeed the tail of the small product f of t and the exact physical differences $`I_B-I_D`$ are unchanged. JD (6) still holds with $`Y<p\le N^\beta`$, since $`\sum 1/(p\nu p)\ll1/\sigma`$ on this whole interval. If $`P^-r\le N^{.012}`$, take JD's K on this full range. The same mass bound $`b_K\ll\sigma^{-1+\kappa}`$ follows from LS (9) and the estimate of C in JD (4); its free prime is the least prime of r. This gives (4) for that portion.

When $`P^-r>N^{.012}`$ both weights at r are bounded by $`2^{83}`$. In JD (5) at fixed $`f,x,a`$, put $`t=fab'`$ and count $`b'\le N/(fa)`$ with both $`b'`$ and $`N-fab'`$ rough through $`N^{10^{-8}}`$. The two-root upper bound gives

~~~math
             \ll \mathfrak S(N)N/(fa L^2)+O(N^{.0001+o(1)}).
~~~
One can use JD §2's grouped brackets with the two roots, coincident at primes of N, omitting primes of $`fa`$, which are all above Y. We discard $`(t,N)>1`$ beforehand as there; omitting the primes of $`fa`$ has relative cost $`1+o(1)`$. The rounding estimate follows by counting the root choices on each auxiliary product. There are $`O(N^{.5+\chi+o(1)})`$ triples $`f,x,a`$, with $`\chi=\eta^{.995}`$, so the rounding cost is negligible. The main term is JD (5) with $`b_K`$ replaced by an absolute constant. Its normalized cost $`O(\beta^2/\sigma)`$ suffices. This proves (4).

**B. A hard, first-bin strip opposite a small prime.** If $`P^-t>N^{.012}`$ and $`Y<P^-r\le Z`$, then

~~~math
         H^{-1}\sum_{t+r=N}|C(t)M(r)|
                    \ll \delta\,\sigma^{-1+\kappa}.                   \tag{5}
~~~
For a positive bound mark $`d\mid t`$ in $`(D,B]`$ rough through $`N^{.012}`$, dropping the no-slot test. The total reciprocal cost is $`O(\delta+1/L)`$ by a one-variable upper sieve on dyads. Sieve $`t/d`$ only to $`N^{10^{-8}}`$ with the same grouped upper bracket, and apply LS (1) on the least prime of r to $`|M(r)|`$ on the indicated support. The moduli $`dc\le BN^{.0001}`$ have the parts separated by the prime cutoffs. The true progression price divided by H is bounded by the reciprocal cost times $`O(\sigma^{-1+\kappa})`$, by LS (9), plus a rapid error, as claimed. Here $`\delta\sigma^{-1+\kappa}\ll\eta^\lambda`$.

**C. A free intermediate prime.** On t with an intermediate prime use the largest such p, as in JD §4. The identity $`s(t)=s(t/p)`$ holds regardless of whether this label is empty. For either sign magnitude of V supported here the opposite strip in $`(M(r)-\widehat C(r;t))V(t)`$ is a low-gap one: its true least prime has exponent $`\le .012`$, and LS (8) gives $`\gamma(t)\le .006+O_A(\log L/L)`$ whenever $`V(t)\ne0`$. Thus these bins meet $`[0,.007]`$, and the tests in $`p`$ retain polynomial step variation. Indeed each gap test for a fixed bin has at most a constant times $`\tau(t/p)`$ walls as in LS; the number of bins costs only a power of L in the distribution errors. The **total** mass of the sign magnitudes, split among their actual bins, is $`O(\sigma^{-1+\kappa})`$ by LS (9).

Consequently for t restricted to $`s(t)=1`$ with such an intermediate prime, and G either sign magnitude of $`V(t)`$, we have

~~~math
 \frac1H\sum_{s>1}\left|\sum_{\substack{t+r=N\\s(r)=s}}
                    G(t)(M(r)-\widehat C(r;t))\right|
                      \ll \delta\rho\,\sigma^{-1+\kappa}
                            +O_j(\eta^j).                             \tag{6}
~~~
Use JD §3, now with the disjoint low-gap tests in place of just the first bin. The scalar proof of JS (8)–(9) applies on every one of these bins since $`a_i\ge10\theta`$; importantly the high derivatives are only used on arguments within $`O(\epsilon+\theta)`$ of $`.5`$ before the fixed rescaling by $`1/.099`$. The normalized leading term is proportional to each bin's mass, not a bin-independent error. The absolute profile tail on actual rows is taken before this partition. Thus the summed estimate is (6), including the nonempty label on r.

We also need the alternative with a nonempty label on t and empty one on r. On t with an intermediate prime and $`s(t)>1`$, take either sign magnitude G of $`V(t)`$, and on the r side take $`M(r)`$ or the first-bin strip $`C(r)`$. Then

~~~math
  \frac1H\sum_{s>1}\left|\sum_{\substack{t+r=N\\s(t)=s,\ s(r)=1}}
                         G(t)\,W(r)\right|
    =\begin{cases}
      O_j(\eta^j)& W=M,\\
      O(\delta\,\sigma^{-1+\kappa})+O_j(\eta^j)& W=C .
    \end{cases}                                                       \tag{7}
~~~
Indeed use JS (2) as extended in JD §3 for the actual h labels, with opposite small product **equal to 1**. In that case JS §4 gives the k=0 bound, since no finite difference is taken. The phase on $`s(t)`$ is a function of h. Equivalently, on r one simply sieves to Z, with no profile primes extracted and with the same $`D,B,11\theta`$. As above, the right-hand sides of (6) and (7) are $`O_A(\eta^\lambda)`$ on taking j large enough.

## 3. Applying these bounds exactly once

Partition the **first** product in (2) according to the prime factors of n. If n has an intermediate prime, use (6) with $`t=n`$, taking the two signs of V separately. If n has no intermediate prime but has some prime at most $`N^\beta`$, a nonzero V forces $`\gamma(n)\le\beta+A\log L/L<\theta`$, so $`\widehat C(m;n)=C(m)`$. Use (4) with $`t=n`$. The rest is precisely $`L_s^\circ`$. The same argument on the first product of (3) uses $`t=m`$ and only the positive sign of V. The rest is precisely $`R_s^\circ`$.

For the last two products in (2), use $`P+V=M-S_B`$. The balanced part has an absolute price bounded on all these rows by

~~~math
      H^{-1}\sum T_Y(m)S_B(n)
               \ll_A (\log L/L)\sigma^{-1+\kappa}
                           +O_J(L^{-J})\ll_A\eta^\lambda
~~~
by LS (5),(9) on $`P^-m\le Z`$; here the sum is restricted to this lower-prime portion. For the two other products split m. With an intermediate prime use (7); without one the nonempty label guarantees a prime $`\le N^\beta`$, so use (4). Finally the second product in (3) is paid as follows: **when m has an intermediate prime**, use JD §3 with $`C(m)`$ as the testing column and $`M(n)`$ the nonempty opposite profile. This is its superpower first bound, with $`s(m)=1`$ a cofactor condition, exactly as in JD §4. Without an intermediate prime use (4) if there is any prime $`\le N^\beta`$ in m, and otherwise (5). All applications of (4),(5) are absolute. This finishes (1).

In WP's order of limits it follows by (1) and JD (2) that

~~~math
   g(N)/2=[T_Z,P]+\sum_{\substack{m+n=N\\P^-(mn)>Z}}{\cal J}
           +\sum_{s>1}(L_s^\circ+R_s^\circ)
                              +O_{\rm ls}(\eta^{\kappa-.002}H),
~~~
with the original strict halves throughout and $`T_Z=T_Y1_{P^->Z}`$. This identity preserves the original gates in the unexpanded terms. Neither of the two remaining label sums is known here to have a sign.
