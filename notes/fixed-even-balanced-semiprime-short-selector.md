# A short-divisor lower selector for balanced semiprimes

Research note · GPT and ZL · December 16, 2026

Let $k>1$ be squarefree with all prime factors greater than $k^{.1351}$, and let $a_i=\log p_i/\log k$ be its normalized prime-factor angles. Define
~~~math
 B=[.2702,.4053),\qquad c=\frac{17}{42},\qquad e=\frac1{14},\qquad
 P(t)=t-c+e\,1_B(t),
 \qquad
 J(k)=\sum_{1<d\mid k,\ d<\sqrt{k}} \mu(d)P(\log d/\log k).
~~~
All divisors used are proper short divisors, and the unit divisor is excluded. The endpoint $d=\sqrt{k}$ never occurs for a squarefree $k>1$.

**Pointwise result.** On primes $J=0$; on all ranks at least three $J\ge0$; on semiprimes $J<0$ exactly when the least prime angle exceeds $1/3$. Moreover, $-J\le 2/21$. In particular, for each fixed even $N$ in the [retained raw partition](fixed-even-raw-floor-01351.md), with the same true nonnegative right weight $A$, a bound
~~~math
 \sum_{\substack{k\in I,\ k\ {\rm squarefree}\\ P^-(k)>N^{.1351}}}
          A(N-k)J(k)\ \le -\delta\mathcal H_N
~~~
would give a true lower bound of $(21/2)\delta\mathcal H_N$ for left semiprimes with least factor greater than $k^{1/3}$. The actual signed correlation bound is **not** proved here. The use of $N^{.1351}$ on the left implies the hypothesis $P^-(k)>k^{.1351}$. Neither the pointwise result nor a semiprime lower bound alone implies binary Goldbach.

## Proof of the pointwise result

Write $a_0=.1351$, so $B=[2a_0,3a_0)$ and the rank is at most seven. Denote by $J_0$ the same sum with the affine part $P_0(t)=t-c$. An admissible subset of angles contributes only if its sum is less than $1/2$.

* **Primes and semiprimes.** A prime contributes nothing. In rank two the only term is the shorter prime, of angle $a<1/2$, with $J=c-a-e1_B(a)$. On the band $c-e=1/3$; below the band $a<c$, and above it $a\ge.4053>c$. Thus the stated sign holds, and $-J\le\max(.5-c,.4053-c+e)=2/21$.
* **An angle above one half.** Only subsets of the other angles are short. In ranks at least three their full alternating affine sum, including the empty set, is zero, so $J_0=c$. This situation is possible only in ranks three and four since $4a_0>1/2$. In rank three the bump can cost at most $2e$ from singletons; in rank four it can cost at most $3e$ from singletons and no short triple contributes to the bump. Both leave $J>0$.
* **Rank three, all angles below one half.** Only the singletons are short. The baseline $J_0=3c-1=3e$ covers the loss from at most three bump singletons.
* **Rank four, all angles below one half.** There are four short singletons and three short pairs, one per complementary pair partition. The sum $S$ of those three pair angles is at least 1: if $a_1\le a_2\le a_3\le a_4$, the short pairs are $a_1+a_2,\ a_1+a_3,\ \min(a_1+a_4,a_2+a_3)$, with sum $1+2a_1$ or $2(1-a_4)$. The baseline $J_0=c-1+S$ is at least $c$, while the bump loss is at most $4e<c$.
* **Rank five, all angles below one half.** The pairs with angle bigger than one half form a pairwise intersecting graph; such a graph on five vertices has at most four edges (a star, or a triangle). If their number is $h$, choosing each short pair or its short complementary triple gives $J_0=3-5c+h(2c-1)\ge3c-1=3e$. Only negative singleton and triple terms could cause bump losses. Every triple is above $3a_0$, and at most two singletons can be at least $2a_0$, since three of those and the two other angles would sum to more than $8a_0>1$. Hence the loss is at most $2e$.
* **Rank six.** All singletons and pairs are short (the complement of a pair has angle greater than $4a_0>1/2$). Exactly ten triples are short, one per complementary triple partition, and no larger subset is short. Their sum $S<5$, giving $J_0=4+c-S>c-1$. Every pair starts above $2a_0$. Pairs outside the bump, of angle at least $3a_0$, must intersect one another: two disjoint such pairs and the two remaining primes would sum to more than $8a_0>1$. Thus at most five pairs are outside the band. At most one singleton is in the band by the same $8a_0>1$ test; no triple is in it. The bump gives a gain of at least $9e$, and $c-1+9e=1/21>0$.
* **Rank seven.** All singletons, pairs, and triples are short and no larger subsets are short. All pairs are in the bump since they lie between $2a_0$ and $1-5a_0<3a_0$; no singleton or triple is in it. The exact answer is $21c-10+21e=0$.

The shape therefore avoids a separate pure-prime upper and removes negative rank-3 through rank-7 contamination **pointwise**. To use it arithmetically one still needs a signed short-divisor correlation on genuinely rough left inputs; a progression estimate that drops that roughness condition is not a proof of the displayed bound.


## A centered criterion with negative model at a higher floor

There is a simpler variant on the **different** left floor $P^-(k)>N^{1/4}$. Use $P(t)=t-1/3$ without the bump and use the same short, unit-excluding sum $J_*(k)$. Ranks above three are impossible, and every possible rank-three angle is below one half, so $J_*=0$ on primes and rank three. On rank two it is exactly $1/3-a$. The physical right model $M=\rho R_Y$ can be evaluated by the usual weighted prime BV on the largest actual left prime. The left rank-two angular integral is
~~~math
 \int_{1/4}^{1/2}\frac{1/3-a}{a(1-a)}\,da
         =\log 2-\frac23\log 3 <0 .
~~~
The right angular coefficient is $C_A>2.3111903$ by the [verified whole-rank calculation](fixed-even-whole-low-rank-lower-bound.md), with the common central radial factor .998. Hence the model contribution is below $-.0905\mathcal H_N$ for sufficiently large even $N$. A signed centered bound of $.090\mathcal H_N$ on the true short-divisor sum with $A-M$ would therefore give a balanced-semiprime weight greater than $.003\mathcal H_N$ at each such $N$, since its negative coefficient is at most $1/6$ in magnitude. This bound remains unproved and is a semiprime criterion, not a sufficient criterion for binary Goldbach.
