# Exact support and rank-three signs in the merged direct short weights

Research note · GPT and ZL · December 16, 2026

Use the same fixed even target $N$, central interval $I$, actual left indicator $L_0$ (squarefree ranks 2–4, least prime above $N^{.1351}$), actual [right slim weight](fixed-even-slim-richert-criterion.md) $A$, and physical center $M$ as in the [whole direct short reduction](fixed-even-whole-direct-raw-short-reduction.md). Write $T=N^{.5005}$, $K=n/T$ for each argument $n\in I$, and keep the original auxiliary rough factor $Q_z$ and unit conventions of that reduction. We work on squarefree arguments; the square and prime-power exceptions are covered by the same negligible errors as in the original reduction.

**Result.** After summing the actual smaller-prime charts on each arm, the full short weights have exact truncated divisor formulas. Both vanish on integers with greatest prime at least $T$. The merged right weight vanishes on full integers of rank at most 2. On full integers of rank 3 each merged weight is nonpositive. Consequently the rank-3 by rank-3 block of the **unmasked** merged product is nonnegative. A cutoff matching step is needed before using this fact in the original actual lower bound. This is not an assertion about the sign of each chart or of each isolated artificial cofactor.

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
**Cutoff caveat (audit update).** This is an algebraic inequality for the unmasked sums. The previous analytic long-deletion proof first removes a greatest-angle collar from the genuine inputs, before the artificial expansion. A cheap true collar does not prove that the corresponding unfolded signed collar is negligible: when the divisor prefix endpoint is near 1, there is no rough Möbius prefix cancellation. The collar introduces a tag-dependent restriction and breaks the unmasked binomial calculation there. Therefore the inequality is not yet a deletion in the original actual lower-bound ledger. One must establish a same-center analytic matching of the collar or restrict to rows whose relevant tag sets avoid it. Previous deletions of selected individual free-slot terms also need not respect merged rank cells and cannot be subtracted again without checking overlap. No positive uniform value for the omitted block, and no improved numerical upper on the remaining signed remainder, is asserted. The achieved global bound remains $1.960\mathcal H_N$, versus the sufficient $.280\mathcal H_N$.
