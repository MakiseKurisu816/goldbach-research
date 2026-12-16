# Exact support and rank-three signs in the merged direct short weights

Research note · GPT and ZL · December 16, 2026

Use the same fixed even target $N$, central interval $I$, actual left indicator $L_0$ (squarefree ranks 2–4, least prime above $N^{.1351}$), actual [right slim weight](fixed-even-slim-richert-criterion.md) $A$, and physical center $M$ as in the [whole direct short reduction](fixed-even-whole-direct-raw-short-reduction.md). Write $T=N^{.5005}$, $K=n/T$ for each argument $n\in I$, and keep the original auxiliary rough factor $Q_z$ and unit conventions of that reduction. We work on squarefree arguments; the square and prime-power exceptions are covered by the same negligible errors as in the original reduction.

**Result.** After summing the actual smaller-prime charts on each arm, the full short weights have exact truncated divisor formulas. Both vanish on integers with greatest prime at least $T$. The merged right weight vanishes on full integers of rank at most 2. On full integers of rank 3 each merged weight is nonpositive. Consequently the rank-3 by rank-3 block of the **unmasked** merged product is nonnegative. The same rank signs survive the true-chart collar needed for the analytic long-deletion argument, as shown in Section 3. This is not an assertion about the sign of each chart or of each isolated artificial cofactor.

## 1. Merge the long divisor coefficients before estimating them

Write the original greatest-prime argument as $w=cE$ and the retained genuine tag product as $S$, so $n=ScE$. A long term has $E\ge T$, coefficient $\mu(c)$, and $d=Sc\le K$. Conversely for every such $d\mid n$ and retained set of tags $S\mid d$, $E=n/d\ge T>\sqrt n$. In particular the angular requirement that the original greatest-prime argument exceed all literal tags is automatic. The auxiliary mask is $Q_z(cE)=Q_z(n)$, because all literal tags exceed $z$. Below-cut true prime flags are included through the original actual weight; there is no long term when the original argument is below $T$.

For any divisor $d\le K$ let $j(d)$ count its prime factors above $N^{.1351}$. Then $j(d)\le3$. The left long coefficient before multiplication by $Q_z(n)$ is
~~~math
 \mu(d)\sum_{j=1}^3(-1)^j\binom{j(d)}j
   =-\mu(d)\,\mathbf{1}_{j(d)>0}.
~~~
Thus the merged left short weight is
~~~math
 S_L(n)=L_0(n)+Q_z(n)\sum_{\substack{d\mid n,\ d\le K\\j(d)>0}}\mu(d).
~~~

On the right let $a(p)$ be the clipped Richert weight on the one literal mark, zero unless $N^{.115}\le p<N^{.49}$. Let $a(p,q)$ be the clipped weight on the two distinct literal marks $p<q$, zero unless both are at least $N^{.115}$ and $pq>N^{.2865}$. The greatest prime has no Richert penalty: on genuine central rank 2 or 3 its angle exceeds .291 for large $N$, and for a long formal argument this is automatic as well. The merged right formula is
~~~math
 S_R(n)=A(n)-Q_z(n)\sum_{\substack{d\mid n\\d\le K}}\mu(d)
     \left(-\sum_{p\mid d}a(p)+\sum_{\substack{p<q\\pq\mid d}}a(p,q)\right).
~~~
These identities sum signed coefficients before taking absolute values. In particular no assumption on independent signs of the two arms is used.

## 2. Exact support and signs

* If $P=P^+(n)\ge T$, the allowed divisors $d\le K$ are exactly all divisors of $n/P$. For each fixed tag set $S\mid n/P$ the inner sum over $c\mid n/(PS)$ is zero unless $S=n/P$, in which case it is 1. The surviving long term is exactly the original actual weight, on either arm. The rough mask is 1 whenever that actual weight is nonzero. Hence $S_L(n)=S_R(n)=0$.
* If $P^+(n)<T$ and $n$ has rank 2, neither prime divides any $d>1$ with $d\le K$: each prime is $n$ divided by a factor below $T$. The right actual weight is also zero for all sufficiently large $N$, since the least prime is greater than $n/T\ge .001N^{.4995}>N^{.49}$. Rank 1 is already excluded by the preceding support calculation on $I$.
* If $P^+(n)<T$ and $n$ has rank 3, no product of two prime factors is at most $K$, since its complementary factor is below $T$. Thus $S_L$ is the actual left indicator minus $Q_z$ times the number of eligible single primes $p\le K$. If the indicator is 1, the least prime is eligible and at most $n^{1/3}<K$ for large $N$. Hence $S_L\le0$. Likewise $S_R=A-Q_z\sum_{p\mid n,\ p\le K}a(p)$. If $A>0$, its least prime qualifies for $a(p)$ and is at most $K$; clipping and the nonnegative penalty at the second mark give $a(p)\ge A$. Hence $S_R\le0$.

Applied to the full merged product at the same even $N$, these pointwise assertions give
~~~math
 \sum_{n\in I}S_L(n)S_R(N-n)
 \ \ge\
 \sum_{\substack{n\in I\\(\Omega(n),\Omega(N-n))\ne(3,3)}}
 S_L(n)S_R(N-n).
~~~
## 3. The signs survive the actual collar

The unmasked binomial formulas in Section 1 are algebraic. They cannot be substituted directly into the earlier analytic argument: that argument removes a genuine greatest-angle collar before expanding, and the resulting *synthetic* collar is not known to be small. Instead retain the original collar **on each chart**, as a gate $G(n/S)\in\{0,1\}$ which is zero near $T$ and one off the collar. It applies to the genuine term and to every formal long term for that fixed $S$. The gate does not depend on $c$. The old true collar bound and the long estimates off it therefore give the original same-center reduction with the gated weights.

* For $P^+(n)\ge T$, the per-tag Möbius delta still applies after multiplying by $G(n/S)$, so actual and long cancel exactly.
* For $P^+(n)<T$, ranks 1–2 on the right give zero just as before; there are no nontrivial long divisors to gate on the smooth rank-2 sector.
* For $P^+(n)<T$ and full rank 3, all surviving long labels are single primes, so all their long coefficients are nonnegative. If the gated actual left or right term is positive, the least prime $s$ alone still supplies the required long term: $s\le n^{1/3}<K$, and the formal greatest argument $n/s\ge n^{2/3}$ is separated from $T$ by a fixed exponent. Its gate is 1, and its one-mark weight dominates the actual term on the respective arm. If the gated actual term is zero, the short term is already nonpositive. This argument applies to the original shrinking collar, or to a sufficiently narrow fixed collar with its original true cost.

Thus the rank-3 by rank-3 block can indeed be dropped from a lower bound on the **matched full gated short product**, with the same original physical center. The unmasked coefficients are not invoked for that deletion. Previously removed individual free-slot terms must not be subtracted again without checking their overlap with the merged rank cells. No positive uniform lower on the dropped block, and no improved upper on the remaining signed remainder, is asserted. The achieved global bound remains $1.960\mathcal H_N$, versus the sufficient $.280\mathcal H_N$.


## 4. Additional matched rank-four sign chambers

The following rank-four assertions are pointwise on squarefree central $n$ and use the **same** gate $G$ as Section 3. In each chamber assume $P^+(n)<T$; integers with $P^+(n)\ge T$ already vanish. Every divisor of three prime factors exceeds $K$ here. Among the six pair divisors, at most three are at most $K$, because complementary pairs have product $n>K^2$.

**Left.** Assume every eligible single prime $p>N^{.1351}$ is at most $K$ and has $G(n/p)=1$. With $j$ such primes, the genuine term is zero for $j<4$ and at most 1 for $j=4$. A pair divisor at most $K$ with one eligible member contributes $+1$ to the short weight, and one with two eligible members contributes $2-G(n/(pq))$. If $j=2$, the two eligible primes cannot form an allowed pair: the other two have product at most $N^{.2702}$, so the eligible pair exceeds $K$. At most two of the four cross pairs are allowed, by complementary pairing. Thus the short weight is nonpositive for $j=2$ without any pair gate assumption. If $j=3$ or $4$, assume also $G(n/(pq))=1$ for every allowed pair of eligible members. Then the short weight is at most the genuine term minus $j$ plus 3, which is nonpositive. The case $j<2$ is impossible for large $N$ under $P^+(n)<T$ and central $n$.

**Right.** Assume all four prime angles are at least $.115$, the largest is at most $.4223$, and every pair divisor at most $K$ has $G(n/(pq))=1$. Single-prime gates are automatically 1, since $n/p\ge .001N^{.5777}$. The genuine term is zero, and the short weight is minus $\sum_i a(p_i)$ plus, for each allowed pair, $a(p_i)+a(p_j)-a(p_i,p_j)=\min(1,a(p_i)+a(p_j))$. The last equality holds even when the pair fails the $.2865$ gate: the sum of its two penalties is at least $.985(2-.2865/.291)>1$. If at least three angles are below $.291$, the total of the four single-prime weights is at least 3: with exactly three such angles the total penalty is at most $.985(3-(1-.4223)/.291)+o(1)<1$, and with four it is $.985(4-1/.291)+o(1)<1$. There are at most three pair terms. With exactly two angles at least $.291$, they cannot form an allowed pair, and at most two cross pairs are allowed. The two high-angle singles each have weight 1 and absorb the cross pairs; the low-low pair is at most the sum of its single weights. With at least three high angles all allowed pairs are low-high and there are at most three; the high-angle singles absorb them. Thus the short right weight is nonpositive throughout this guarded chamber.

The rank-three signs therefore also allow favorable omission of matched rank-3 by guarded rank-4 blocks (in either order), and of the product of both guarded rank-4 chambers. They are disjoint from rank-3 by rank-3 by full factor count. The guard conditions are part of the statement; neither this nor the earlier sign calculation bounds the total mass of the remaining chambers.
